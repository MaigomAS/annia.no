import { MessageCircle } from 'lucide-react'
import type { SVGProps } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { copy } from '../i18n/translations'

function LinkedInLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.95v5.67H9.34V8.99h3.41v1.56h.05a3.74 3.74 0 0 1 3.36-1.85c3.6 0 4.27 2.37 4.27 5.46v6.29ZM5.34 7.42a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.03H3.56V8.99h3.56v11.46Z" />
    </svg>
  )
}

function InstagramLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="16" height="16" x="4" y="4" rx="4" />
      <circle cx="12" cy="12" r="3.2" />
      <circle cx="17" cy="7" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

const socialLinks = [
  {
    href: 'https://www.linkedin.com/company/annia-no/',
    labelKey: copy.footer.social.linkedin,
    name: 'LinkedIn',
    Icon: LinkedInLogo,
  },
  {
    href: 'https://www.instagram.com/annia.no/',
    labelKey: copy.footer.social.instagram,
    name: 'Instagram',
    Icon: InstagramLogo,
  },
]

const whatsappLink = 'https://wa.me/4741348586'

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className="border-t border-white/10 px-5 py-12 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_.8fr_.8fr]">
        <div>
          <p className="text-xl font-semibold tracking-[0.24em] text-bone">ANNIA</p>
          <p className="mt-4 max-w-md leading-7 text-steel">{t(copy.footer.description)}</p>
          <div className="mt-7 rounded-3xl border border-white/10 bg-white/[0.03] p-4 shadow-panel">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyanMist">{t(copy.footer.social.title)}</p>
            <p className="mt-2 text-sm leading-6 text-steel">{t(copy.footer.social.description)}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {socialLinks.map(({ href, labelKey, name, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t(labelKey)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-bone transition hover:border-cyanMist/60 hover:bg-cyanMist/10 hover:text-cyanMist focus:outline-none focus:ring-2 focus:ring-cyanMist/70"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {name}
                </a>
              ))}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                aria-label={t(copy.footer.social.whatsappAria)}
                className="inline-flex items-center gap-2 rounded-full border border-lichen/40 bg-lichen/15 px-4 py-2 text-sm font-semibold text-bone transition hover:border-lichen hover:bg-lichen/25 focus:outline-none focus:ring-2 focus:ring-lichen/70"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t(copy.footer.social.whatsapp)}
              </a>
            </div>
          </div>
        </div>
        <div><p className="font-semibold text-bone">{t(copy.footer.platform)}</p><div className="mt-4 grid gap-2 text-steel"><Link to="/spring-challenges">{t(copy.home.spring.eyebrow)}</Link><Link to="/ecosystem">{t(copy.footer.ecosystem)}</Link><Link to="/insights">{t(copy.insightsPage.eyebrow)}</Link></div></div>
        <div><p className="font-semibold text-bone">{t(copy.footer.activation)}</p><div className="mt-4 grid gap-2 text-steel"><Link to="/contact">{t(copy.home.collaboration.apply)}</Link><Link to="/contact">{t(copy.home.collaboration.submit)}</Link><Link to="/contact">{t(copy.home.collaboration.join)}</Link></div></div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-sm text-steel">{t(copy.footer.copyright)}</p>
    </footer>
  )
}
