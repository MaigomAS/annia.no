import { useMemo, useState, type FormEvent } from 'react'
import { Mail, Send } from 'lucide-react'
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

export function Contact() {
  const { locale, t } = useI18n()
  const intentOptions = useMemo(() => copy.contactPage.options.map((option) => t(option)), [t])
  const [form, setForm] = useState<ContactFormState>(() => ({ ...initialFormState, intent: intentOptions[0] ?? '' }))
  const [formStartedAt, setFormStartedAt] = useState(() => Date.now())
  const [status, setStatus] = useState<FormStatus>('idle')
  const [feedback, setFeedback] = useState('')

  const selectedIntent = intentOptions.includes(form.intent) ? form.intent : intentOptions[0] ?? ''

  const updateField = (field: keyof ContactFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('sending')
    setFeedback(t(copy.contactPage.sending))

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          intent: selectedIntent,
          language: locale,
          submittedAt: new Date().toISOString(),
          formStartedAt,
        }),
      })

      const result = await response.json().catch(() => null) as { ok?: boolean; error?: string; user_confirmation_sent?: boolean } | null

      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || t(copy.contactPage.error))
      }

      const message = result.user_confirmation_sent
        ? t(copy.contactPage.successWithConfirmation)
        : t(copy.contactPage.successNoConfirmation)

      setStatus('success')
      setFeedback(message)
      setForm({ ...initialFormState, intent: intentOptions[0] ?? '' })
      setFormStartedAt(Date.now())
    } catch (error) {
      setStatus('error')
      setFeedback(error instanceof Error ? error.message : t(copy.contactPage.error))
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <SectionHeader eyebrow={t(copy.contactPage.eyebrow)} title={t(copy.contactPage.title)} description={t(copy.contactPage.description)} />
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
              <Send className="h-4 w-4" /> {status === 'sending' ? t(copy.contactPage.sending) : t(copy.contactPage.send)}
            </button>
            {feedback !== '' && (
              <p className={`rounded-2xl border px-4 py-3 text-sm ${status === 'error' ? 'border-red-300/40 bg-red-950/30 text-red-100' : 'border-white/10 bg-white/10 text-bone'}`} role="status">
                {feedback}
              </p>
            )}
          </form>
        </GlassPanel>
      </div>
      <GlassPanel className="mt-10 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div className="flex items-center gap-3"><Mail className="text-auroraViolet" /><span className="text-bone">{t(copy.contactPage.newsletter)}</span></div><div className="flex flex-1 gap-3 md:max-w-xl"><input className="min-w-0 flex-1 rounded-full border border-white/10 bg-slateNordic/20 px-4 py-3 text-bone outline-none" placeholder={t(copy.contactPage.emailPlaceholder)} /><button className="rounded-full bg-aurora-action bg-[length:140%_140%] px-5 py-3 font-semibold text-midnight">{t(copy.contactPage.subscribe)}</button></div></div>
      </GlassPanel>
    </div>
  )
}
