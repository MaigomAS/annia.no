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
    href: 'https://www.instagram.com/annia.no/',
    labelKey: copy.footer.social.instagram,
    name: 'Instagram',
    Icon: InstagramLogo,
    hoverClass: 'hover:border-pink-300/70 hover:bg-pink-400/20 hover:text-pink-100',
  },
  {
    href: 'https://www.linkedin.com/company/annia-no/',
    labelKey: copy.footer.social.linkedin,
    name: 'LinkedIn',
    Icon: LinkedInLogo,
    hoverClass: 'hover:border-sky-300/70 hover:bg-sky-500/20 hover:text-sky-100',
  },
  {
    href: 'https://wa.me/4741348586',
    labelKey: copy.footer.social.whatsappAria,
    name: 'WhatsApp',
    Icon: MessageCircle,
    hoverClass: 'hover:border-emerald-300/70 hover:bg-emerald-400/20 hover:text-emerald-100',
  },
]

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className="border-t border-white/10 px-5 py-12 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-start gap-8 md:grid-cols-[1.2fr_.8fr_.8fr] lg:grid-cols-[1.2fr_.7fr_.7fr_auto]">
        <div>
          <p className="text-xl font-semibold tracking-[0.24em] text-bone">ANNIA</p>
          <p className="mt-4 max-w-md leading-7 text-steel">{t(copy.footer.description)}</p>
        </div>
        <div><p className="font-semibold text-bone">{t(copy.footer.platform)}</p><div className="mt-4 grid gap-2 text-steel"><Link to="/spring-challenges">{t(copy.home.spring.eyebrow)}</Link><Link to="/ecosystem">{t(copy.footer.ecosystem)}</Link><Link to="/insights">{t(copy.insightsPage.eyebrow)}</Link></div></div>
        <div><p className="font-semibold text-bone">{t(copy.footer.activation)}</p><div className="mt-4 grid gap-2 text-steel"><Link to="/contact">{t(copy.home.collaboration.apply)}</Link><Link to="/contact">{t(copy.home.collaboration.submit)}</Link><Link to="/contact">{t(copy.home.collaboration.join)}</Link></div></div>
        <div className="flex rounded-full border border-white/10 bg-gradient-to-r from-cyanMist/10 via-white/[0.06] to-lichen/10 p-2 shadow-glow lg:justify-self-end" role="group" aria-label={t(copy.footer.social.groupAria)}>
          {socialLinks.map(({ href, labelKey, name, Icon, hoverClass }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={t(labelKey)}
              title={name}
              className={`mx-1 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-steel shadow-panel transition duration-200 hover:-translate-y-0.5 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyanMist/70 ${hoverClass}`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-sm text-steel">{t(copy.footer.copyright)}</p>
    </footer>
  )
}
