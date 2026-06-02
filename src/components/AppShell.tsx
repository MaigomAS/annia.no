import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { LanguageSwitch } from './LanguageSwitch'
import { useI18n } from '../i18n/I18nProvider'

function PresentationHeader() {
  const { locale } = useI18n()
  const visitLabel = locale === 'es' ? 'Visita www.annia.no' : 'Visit www.annia.no'

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-midnight/75 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <a className="flex items-center gap-3" href="https://www.annia.no" aria-label={visitLabel}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-auroraViolet/45 bg-auroraViolet/12 text-sm font-bold text-auroraViolet shadow-aurora">A</span>
          <span className="hidden text-sm font-semibold tracking-[0.22em] text-bone sm:inline">{visitLabel}</span>
          <span className="text-sm font-semibold tracking-[0.22em] text-bone sm:hidden">ANNiA</span>
        </a>
        <LanguageSwitch />
      </div>
    </header>
  )
}

export function AppShell() {
  const { pathname } = useLocation()
  const isPresentation = pathname === '/presentacion'

  return (
    <div className="min-h-screen bg-radial-fjord font-body text-bone">
      <div className="fixed inset-0 -z-10 bg-grid bg-[size:48px_48px] opacity-45" />
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-1 old-annia-accent opacity-80" />
      <div className="pointer-events-none fixed -left-28 top-16 -z-10 h-[28rem] w-[28rem] rounded-full annia-orb blur-3xl" />
      <div className="pointer-events-none fixed -right-24 bottom-0 -z-10 h-[24rem] w-[24rem] rounded-full bg-slateNordic/25 blur-3xl" />
      {isPresentation ? <PresentationHeader /> : <Navbar />}
      <main><Outlet /></main>
      {isPresentation ? null : <Footer />}
    </div>
  )
}
