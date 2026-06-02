import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import net from 'node:net'
import tls from 'node:tls'

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000
const RATE_LIMIT_MAX = 5

const defaultSmtpConfig = {
  host: process.env.SMTP_HOST || 'send.one.com',
  port: Number(process.env.SMTP_PORT || 587),
  secure: (process.env.SMTP_SECURE || '').toLowerCase() === 'true' || process.env.SMTP_PORT === '465',
  user: process.env.SMTP_USER || '',
  pass: process.env.SMTP_PASS || '',
}

const contactTo = process.env.CONTACT_TO || 'info@annia.no'
const contactFrom = process.env.CONTACT_FROM || `ANNiA <${defaultSmtpConfig.user || 'info@annia.no'}>`
const siteUrl = process.env.SITE_URL || 'https://annia.no'

function json(res, status, payload) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(payload))
}

function pick(data, keys, fallback = '') {
  for (const key of keys) {
    const value = data?.[key]
    if (value !== undefined && value !== null) {
      const normalized = String(value).trim()
      if (normalized !== '') return normalized
    }
  }
  return fallback
}

function limit(value, max) {
  return String(value || '').slice(0, max)
}

function cleanHeader(value) {
  return String(value || '').replace(/[\r\n]/g, '').trim()
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function localized(language, es, en) {
  return language === 'en' ? en : es
}

function getIp(req) {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded !== '') return forwarded.split(',')[0].trim()
  return req.socket?.remoteAddress || 'unknown'
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body)
    } catch {
      return {}
    }
  }

  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  const raw = Buffer.concat(chunks).toString('utf8')
  if (!raw) return {}
  try {
    return JSON.parse(raw)
  } catch {
    return Object.fromEntries(new URLSearchParams(raw))
  }
}

async function checkRateLimit(ip) {
  const rateFile = `/tmp/annia_contact_${crypto.createHash('sha1').update(ip || 'unknown').digest('hex')}.json`
  const now = Date.now()
  let timestamps = []

  try {
    timestamps = JSON.parse(await fs.readFile(rateFile, 'utf8'))
    if (!Array.isArray(timestamps)) timestamps = []
  } catch {
    timestamps = []
  }

  timestamps = timestamps.filter((timestamp) => Number.isFinite(timestamp) && now - timestamp < RATE_LIMIT_WINDOW_MS)
  if (timestamps.length >= RATE_LIMIT_MAX) return false

  timestamps.push(now)
  await fs.writeFile(rateFile, JSON.stringify(timestamps), 'utf8').catch(() => undefined)
  return true
}

function encodeSubject(subject) {
  return `=?UTF-8?B?${Buffer.from(subject, 'utf8').toString('base64')}?=`
}

function normalizeAddress(address) {
  return cleanHeader(address)
}

function buildMessage({ to, from, replyTo, subject, body }) {
  const headers = [
    `From: ${normalizeAddress(from)}`,
    `To: ${normalizeAddress(to)}`,
    `Subject: ${encodeSubject(subject)}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
  ]

  if (replyTo) headers.push(`Reply-To: ${normalizeAddress(replyTo)}`)

  return `${headers.join('\r\n')}\r\n\r\n${body}`
}

function readLine(socket) {
  return new Promise((resolve, reject) => {
    let buffer = ''

    const onData = (chunk) => {
      buffer += chunk.toString('utf8')
      const lines = buffer.split(/\r?\n/).filter(Boolean)
      const lastLine = lines[lines.length - 1] || ''

      if (/^\d{3} /.test(lastLine)) {
        cleanup()
        resolve(lines.join('\n'))
      }
    }

    const onError = (error) => {
      cleanup()
      reject(error)
    }

    const cleanup = () => {
      socket.off('data', onData)
      socket.off('error', onError)
    }

    socket.on('data', onData)
    socket.on('error', onError)
  })
}

async function command(socket, line, expectedCodes) {
  socket.write(`${line}\r\n`)
  const response = await readLine(socket)
  const code = Number(response.slice(0, 3))
  const expected = Array.isArray(expectedCodes) ? expectedCodes : [expectedCodes]
  if (!expected.includes(code)) throw new Error(`SMTP command failed (${line}): ${response}`)
  return response
}

function connectSmtp({ host, port, secure }) {
  return new Promise((resolve, reject) => {
    const socket = secure
      ? tls.connect({ host, port, servername: host })
      : net.connect({ host, port })

    socket.once('error', reject)
    socket.once('connect', () => {
      socket.off('error', reject)
      resolve(socket)
    })
  })
}

async function upgradeToTls(socket, host) {
  return new Promise((resolve, reject) => {
    const secureSocket = tls.connect({ socket, servername: host }, () => resolve(secureSocket))
    secureSocket.once('error', reject)
  })
}

async function sendMail({ to, subject, body, replyTo = '' }) {
  const smtp = defaultSmtpConfig
  if (!smtp.user || !smtp.pass) {
    throw new Error('SMTP credentials are missing. Set SMTP_USER and SMTP_PASS in Vercel environment variables.')
  }

  let socket = await connectSmtp(smtp)

  try {
    await readLine(socket)
    await command(socket, `EHLO ${process.env.SMTP_EHLO_DOMAIN || 'annia.no'}`, 250)

    if (!smtp.secure) {
      await command(socket, 'STARTTLS', 220)
      socket = await upgradeToTls(socket, smtp.host)
      await command(socket, `EHLO ${process.env.SMTP_EHLO_DOMAIN || 'annia.no'}`, 250)
    }

    await command(socket, 'AUTH LOGIN', 334)
    await command(socket, Buffer.from(smtp.user).toString('base64'), 334)
    await command(socket, Buffer.from(smtp.pass).toString('base64'), 235)
    await command(socket, `MAIL FROM:<${smtp.user}>`, 250)
    await command(socket, `RCPT TO:<${to}>`, [250, 251])
    await command(socket, 'DATA', 354)
    socket.write(`${buildMessage({ to, from: contactFrom, replyTo, subject, body })}\r\n.\r\n`)

    const dataResponse = await readLine(socket)
    if (!dataResponse.startsWith('250')) throw new Error(`SMTP DATA failed: ${dataResponse}`)

    await command(socket, 'QUIT', 221).catch(() => undefined)
  } finally {
    socket.end()
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return json(res, 405, { ok: false, error: 'Method not allowed' })
  }

  const data = await readJsonBody(req)
  const languageCandidate = pick(data, ['language', 'lang'], 'es').toLowerCase()
  const language = ['es', 'en'].includes(languageCandidate) ? languageCandidate : 'es'
  const name = limit(pick(data, ['name', 'nombre', 'fullName']), 120)
  const email = limit(pick(data, ['email', 'correo', 'mail']), 180)
  const intent = limit(pick(data, ['intent', 'interest', 'quiero', 'tipoInteres', 'interestType']), 160)
  const message = limit(pick(data, ['message', 'mensaje', 'notes', 'comentarios']), 4000)
  const honeypot = pick(data, ['website', 'url', 'company_website'])
  const formStartedAt = Number(pick(data, ['formStartedAt'], '0'))
  const ip = getIp(req)
  const userAgent = req.headers['user-agent'] || ''

  if (honeypot !== '') return json(res, 400, { ok: false, error: localized(language, 'No se pudo enviar', 'Could not send') })

  if (formStartedAt > 0 && Date.now() - formStartedAt < 3000) {
    return json(res, 429, { ok: false, error: localized(language, 'Por favor espera unos segundos antes de enviar.', 'Please wait a few seconds before sending.') })
  }

  if (!(await checkRateLimit(ip))) {
    return json(res, 429, { ok: false, error: localized(language, 'Demasiados envíos recientes. Intenta de nuevo más tarde.', 'Too many recent submissions. Please try again later.') })
  }

  if (name === '') return json(res, 400, { ok: false, error: localized(language, 'El nombre es obligatorio.', 'Name is required.') })
  if (!isEmail(email)) return json(res, 400, { ok: false, error: localized(language, 'Email inválido.', 'Invalid email.') })
  if (message === '') return json(res, 400, { ok: false, error: localized(language, 'El mensaje es obligatorio.', 'Message is required.') })

  const adminSubject = language === 'en' ? 'New contact request — ANNiA' : 'Nueva solicitud de contacto — ANNiA'
  const adminBody = `${language === 'en' ? 'New contact request' : 'Nueva solicitud de contacto'}\n\n${language === 'en' ? 'Name' : 'Nombre'}: ${name}\nEmail: ${email}\n${intent !== '' ? `${language === 'en' ? 'Intent' : 'Quiero'}: ${intent}\n` : ''}${language === 'en' ? 'Message' : 'Mensaje'}:\n${message}\n\n---- Metadata ----\nLanguage: ${language}\nIP: ${ip}\nUser-Agent: ${userAgent}\nSubmitted at: ${new Date().toISOString()}\n`

  try {
    await sendMail({ to: contactTo, subject: adminSubject, body: adminBody, replyTo: cleanHeader(email) })
  } catch (error) {
    console.error('Could not send admin email:', error)
    return json(res, 500, { ok: false, error: localized(language, 'No se pudo enviar. Revisa la configuración SMTP en Vercel o escríbenos a info@annia.no.', 'Could not send. Check the SMTP configuration in Vercel or email us at info@annia.no.') })
  }

  const userSubject = language === 'en' ? 'ANNiA — We received your message' : 'ANNiA — Recibimos tu mensaje'
  const userBody = language === 'en'
    ? `Hi ${name},\n\nThank you for contacting ANNiA. We received your message and will reply shortly.\n\n${intent !== '' ? `Interest: ${intent}\n` : ''}\nYou can reply to this email if you want to add more context.\n\n— ANNiA\n${siteUrl}\n`
    : `Hola ${name},\n\nGracias por contactar a ANNiA. Recibimos tu mensaje y te contestaremos en breve.\n\n${intent !== '' ? `Interés: ${intent}\n` : ''}\nPuedes responder a este correo si quieres agregar más contexto.\n\n— ANNiA\n${siteUrl}\n`

  let userSent = false
  try {
    await sendMail({ to: email, subject: userSubject, body: userBody, replyTo: contactTo })
    userSent = true
  } catch (error) {
    console.error('Could not send confirmation email:', error)
  }

  return json(res, 200, { ok: true, user_confirmation_sent: userSent })
}
