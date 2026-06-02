import { useMemo, useState, type FormEvent } from 'react'
import { MessageCircle, Send } from 'lucide-react'
import { GlassPanel } from '../components/GlassPanel'
import { SectionHeader } from '../components/SectionHeader'
import { useI18n } from '../i18n/I18nProvider'
import { copy } from '../i18n/translations'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

type ContactFormState = {
  name: string
  email: string
  intent: string
  message: string
  website: string
}

const initialFormState: ContactFormState = {
  name: '',
  email: '',
  intent: '',
  message: '',
  website: '',
}


type ContactApiResponse = {
  ok?: boolean
  error?: string
  user_confirmation_sent?: boolean
}

async function postContactForm(payload: ContactFormState & { intent: string; language: string; submittedAt: string; formStartedAt: number }) {
  const endpoints = ['/api/contact', '/api/contact.php']
  let lastError: Error | null = null

  for (const endpoint of endpoints) {
    let response: Response

    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    } catch (error) {
      lastError = error instanceof Error ? error : new Error('Could not send')
      continue
    }

    const result = await response.json().catch(() => null) as ContactApiResponse | null

    if (response.ok && result?.ok) return result

    lastError = new Error(result?.error || response.statusText || 'Could not send')
    if ([404, 405].includes(response.status) || result === null) continue

    throw lastError
  }

  throw lastError || new Error('Could not send')
}

const WHATSAPP_NUMBER = '4741348586'

const contactFormCopy = {
  description: {
    es: 'Usa este formulario para expresar interés. Recibiremos tu mensaje en info@annia.no y te enviaremos una confirmación automática.',
    en: 'Use this form to express interest. We will receive your message at info@annia.no and send you an automatic confirmation.',
  },
  sending: { es: 'Enviando…', en: 'Sending…' },
  successWithConfirmation: {
    es: 'Gracias. Tu mensaje fue enviado y también te mandamos una confirmación por correo. Te contestaremos en breve.',
    en: 'Thank you. Your message was sent and we also emailed you a confirmation. We will reply shortly.',
  },
  successNoConfirmation: {
    es: 'Gracias. Tu mensaje fue enviado a ANNiA. No pudimos confirmar el envío automático a tu correo, pero te contestaremos en breve.',
    en: 'Thank you. Your message was sent to ANNiA. We could not confirm the automatic email to you, but we will reply shortly.',
  },
  error: {
    es: 'No se pudo enviar el mensaje. Por favor intenta de nuevo o escríbenos a info@annia.no.',
    en: 'Could not send the message. Please try again or email us at info@annia.no.',
  },
}

export function Contact() {
  const { locale, t } = useI18n()
  const intentOptions = useMemo(() => copy.contactPage.options.map((option) => t(option)), [t])
  const [form, setForm] = useState<ContactFormState>(() => ({ ...initialFormState, intent: intentOptions[0] ?? '' }))
  const [formStartedAt, setFormStartedAt] = useState(() => Date.now())
  const [status, setStatus] = useState<FormStatus>('idle')
  const [feedback, setFeedback] = useState('')
  const defaultWhatsappMessage = useMemo(() => locale === 'en'
    ? 'Hi, I am coming from the ANNiA contact page and would like to talk with the team.'
    : 'Hola, vengo desde la página de contacto de ANNiA y quiero conversar con el equipo.', [locale])
  const [isWhatsappComposerOpen, setIsWhatsappComposerOpen] = useState(false)
  const [whatsappDrafts, setWhatsappDrafts] = useState<Record<string, string>>({})

  const selectedIntent = intentOptions.includes(form.intent) ? form.intent : intentOptions[0] ?? ''
  const whatsappDraft = whatsappDrafts[locale] ?? defaultWhatsappMessage
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappDraft)}`

  const updateField = (field: keyof ContactFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('sending')
    setFeedback(t(contactFormCopy.sending))

    try {
      const result = await postContactForm({
        ...form,
        intent: selectedIntent,
        language: locale,
        submittedAt: new Date().toISOString(),
        formStartedAt,
      })

      const message = result.user_confirmation_sent
        ? t(contactFormCopy.successWithConfirmation)
        : t(contactFormCopy.successNoConfirmation)

      setStatus('success')
      setFeedback(message)
      setForm({ ...initialFormState, intent: intentOptions[0] ?? '' })
      setFormStartedAt(Date.now())
    } catch (error) {
      setStatus('error')
      setFeedback(error instanceof Error ? error.message : t(contactFormCopy.error))
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <SectionHeader eyebrow={t(copy.contactPage.eyebrow)} title={t(copy.contactPage.title)} description={t(contactFormCopy.description)} />
        <GlassPanel className="p-6 md:p-8">
          <form className="grid gap-5" onSubmit={handleSubmit}>
            <input
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              name="website"
              value={form.website}
              onChange={(event) => updateField('website', event.target.value)}
            />
            <label className="grid gap-2 text-sm text-bone">
              {t(copy.contactPage.name)}
              <input
                className="rounded-2xl border border-white/10 bg-slateNordic/20 px-4 py-3 text-bone outline-none focus:border-auroraViolet"
                name="name"
                placeholder={t(copy.contactPage.namePlaceholder)}
                required
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
              />
            </label>
            <label className="grid gap-2 text-sm text-bone">
              {t(copy.contactPage.email)}
              <input
                type="email"
                className="rounded-2xl border border-white/10 bg-slateNordic/20 px-4 py-3 text-bone outline-none focus:border-auroraViolet"
                name="email"
                placeholder="name@organization.com"
                required
                value={form.email}
                onChange={(event) => updateField('email', event.target.value)}
              />
            </label>
            <label className="grid gap-2 text-sm text-bone">
              {t(copy.contactPage.intent)}
              <select
                className="rounded-2xl border border-white/10 bg-fjord px-4 py-3 text-bone outline-none focus:border-auroraViolet"
                name="intent"
                value={selectedIntent}
                onChange={(event) => updateField('intent', event.target.value)}
              >
                {intentOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
            <label className="grid gap-2 text-sm text-bone">
              {t(copy.contactPage.message)}
              <textarea
                className="min-h-36 rounded-2xl border border-white/10 bg-slateNordic/20 px-4 py-3 text-bone outline-none focus:border-auroraViolet"
                name="message"
                placeholder={t(copy.contactPage.messagePlaceholder)}
                required
                value={form.message}
                onChange={(event) => updateField('message', event.target.value)}
              />
            </label>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-auroraViolet/70 bg-aurora-action bg-[length:140%_140%] px-5 py-3 font-semibold text-midnight transition hover:bg-[position:100%_50%] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Send className="h-4 w-4" /> {status === 'sending' ? t(contactFormCopy.sending) : t(copy.contactPage.send)}
            </button>
            {feedback !== '' && (
              <p className={`rounded-2xl border px-4 py-3 text-sm ${status === 'error' ? 'border-red-300/40 bg-red-950/30 text-red-100' : 'border-white/10 bg-white/10 text-bone'}`} role="status">
                {feedback}
              </p>
            )}
          </form>
        </GlassPanel>
      </div>
      <GlassPanel className="mt-10 overflow-hidden p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-2xl gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-auroraViolet/40 bg-auroraViolet/15 text-auroraViolet shadow-glow">
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-lg font-semibold text-bone">{t(copy.contactPage.newsletter)}</p>
              <p className="mt-2 text-sm leading-6 text-steel">{t(copy.contactPage.newsletterDescription)}</p>
              <p className="mt-2 text-xs text-cyanMist/80">{t(copy.contactPage.whatsappNote)}</p>
            </div>
          </div>

          <div className="grid gap-3 lg:min-w-[34rem]">
            <button
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cyanMist/40 bg-aurora-action bg-[length:140%_140%] px-5 py-3 font-semibold text-midnight shadow-glow transition hover:-translate-y-0.5 hover:bg-[position:100%_50%]"
              type="button"
              aria-expanded={isWhatsappComposerOpen}
              onClick={() => setIsWhatsappComposerOpen((isOpen) => !isOpen)}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t(copy.contactPage.whatsappCta)}
            </button>

            {isWhatsappComposerOpen && (
              <div className="rounded-[1.75rem] border border-cyanMist/20 bg-midnight/70 p-4 shadow-panel">
                <div className="mb-4 flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-aurora-action text-midnight">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-bone">{t(copy.contactPage.whatsappPanelTitle)}</p>
                    <p className="text-xs text-cyanMist/80">{t(copy.contactPage.whatsappPanelStatus)}</p>
                  </div>
                </div>
                <div className="mb-4 max-w-[85%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/10 px-4 py-3 text-sm leading-6 text-bone">
                  {t(copy.contactPage.whatsappPanelIntro)}
                </div>
                <label className="grid gap-2 text-sm text-bone">
                  {t(copy.contactPage.whatsappInputLabel)}
                  <textarea
                    className="min-h-28 rounded-2xl border border-white/10 bg-slateNordic/30 px-4 py-3 text-bone outline-none transition focus:border-auroraViolet"
                    value={whatsappDraft}
                    onChange={(event) => setWhatsappDrafts((drafts) => ({ ...drafts, [locale]: event.target.value }))}
                  />
                </label>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-cyanMist/40 bg-aurora-action bg-[length:140%_140%] px-5 py-3 font-semibold text-midnight transition hover:bg-[position:100%_50%]"
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {t(copy.contactPage.whatsappSend)}
                  </a>
                  <p className="text-xs leading-5 text-steel">{t(copy.contactPage.whatsappPrivacy)}</p>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                className="min-w-0 flex-1 rounded-full border border-white/10 bg-slateNordic/20 px-4 py-3 text-bone outline-none transition focus:border-auroraViolet"
                placeholder={t(copy.contactPage.emailPlaceholder)}
                type="email"
              />
              <button className="rounded-full border border-white/10 bg-white/10 px-5 py-3 font-semibold text-bone transition hover:border-auroraViolet/60 hover:bg-auroraViolet/20">
                {t(copy.contactPage.subscribe)}
              </button>
            </div>
          </div>
        </div>
      </GlassPanel>
    </div>
  )
}
