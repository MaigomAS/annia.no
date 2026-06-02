import { GitBranch, Network, Sparkles, Target } from 'lucide-react'
import { GlassPanel } from '../components/GlassPanel'
import { SectionHeader } from '../components/SectionHeader'
import { useI18n } from '../i18n/I18nProvider'
import { localizeEcosystemNode } from '../i18n/localize'
import { copy, localizedEcosystemNodes } from '../i18n/translations'

const platformSignals = [
  {
    icon: Target,
    label: { es: 'Conectamos', en: 'We connect' },
    description: { es: 'actores y capacidades complementarias.', en: 'actors and complementary capabilities.' },
  },
  {
    icon: GitBranch,
    label: { es: 'Alineamos', en: 'We align' },
    description: { es: 'intereses y agendas estratégicas.', en: 'interests and strategic agendas.' },
  },
  {
    icon: Sparkles,
    label: { es: 'Movilizamos', en: 'We mobilize' },
    description: { es: 'oportunidades hacia impacto real.', en: 'opportunities toward real impact.' },
  },
]

export function Ecosystem() {
  const { locale, t } = useI18n()
  const satelliteNodes = localizedEcosystemNodes
    .filter((node) => node.iconKey !== 'innovation')
    .map((node) => localizeEcosystemNode(node, locale))

  return (
    <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
        <SectionHeader eyebrow={t(copy.ecosystemPage.eyebrow)} title={t(copy.ecosystemPage.title)} description={t(copy.ecosystemPage.description)} />

        <div className="grid gap-4 sm:grid-cols-3">
          {platformSignals.map((signal, index) => {
            const Icon = signal.icon
            return (
              <div key={signal.label.en} className="border-white/10 sm:border-l sm:pl-7">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl border border-cyanMist/25 bg-cyanMist/10 text-cyanMist shadow-[0_0_42px_rgba(91,168,245,.16)]">
                  <Icon className={`h-7 w-7 ${index === 1 ? 'text-auroraViolet' : index === 2 ? 'text-auroraPink' : ''}`} />
                </div>
                <p className="text-base font-semibold text-bone">{t(signal.label)}</p>
                <p className="mt-2 text-sm leading-6 text-steel">{t(signal.description)}</p>
              </div>
            )
          })}
        </div>
      </div>

      <GlassPanel className="ecosystem-platform relative mt-12 overflow-hidden px-4 py-8 sm:px-6 lg:min-h-[43rem] lg:p-8">
        <div className="ecosystem-grid" />
        <div className="ecosystem-wave ecosystem-wave-a" />
        <div className="ecosystem-wave ecosystem-wave-b" />
        <div className="ecosystem-orbit ecosystem-orbit-a" />
        <div className="ecosystem-orbit ecosystem-orbit-b" />
        <div className="ecosystem-orbit ecosystem-orbit-c" />
        <div className="relative z-30 mx-auto w-fit rounded-full border border-cyanMist/20 bg-midnight/70 px-4 py-2 text-center text-[0.64rem] font-bold uppercase tracking-[0.26em] text-cyanMist/90 shadow-[0_0_28px_rgba(91,168,245,.14)] backdrop-blur-xl sm:tracking-[0.34em] lg:absolute lg:left-1/2 lg:top-7 lg:-translate-x-1/2">
          {t(copy.ecosystemPage.systemLabel)}
        </div>

        <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1200 660" aria-hidden="true">
          <defs>
            <linearGradient id="ecosystemLineBlue" x1="0" x2="1" y1="0" y2="0">
              <stop stopColor="#B26CFF" stopOpacity="0.1" />
              <stop offset="0.5" stopColor="#6FD6FF" stopOpacity="0.9" />
              <stop offset="1" stopColor="#5BA8F5" stopOpacity="0.16" />
            </linearGradient>
            <linearGradient id="ecosystemLineViolet" x1="0" x2="1" y1="0" y2="0">
              <stop stopColor="#D77BFF" stopOpacity="0.1" />
              <stop offset="0.5" stopColor="#B26CFF" stopOpacity="0.9" />
              <stop offset="1" stopColor="#6FD6FF" stopOpacity="0.18" />
            </linearGradient>
            <filter id="ecosystemGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path className="ecosystem-dash" d="M58 245 C250 240 292 285 430 330" stroke="url(#ecosystemLineViolet)" strokeWidth="2" fill="none" />
          <path className="ecosystem-dash ecosystem-delay" d="M165 550 C280 440 340 430 520 410" stroke="url(#ecosystemLineViolet)" strokeWidth="2" fill="none" />
          <path className="ecosystem-dash" d="M595 326 C700 260 750 190 820 172" stroke="url(#ecosystemLineBlue)" strokeWidth="2" fill="none" />
          <path className="ecosystem-dash ecosystem-delay" d="M600 360 C770 430 860 405 1045 385" stroke="url(#ecosystemLineBlue)" strokeWidth="2" fill="none" />
          <path className="ecosystem-dash" d="M560 432 C560 510 578 560 606 628" stroke="url(#ecosystemLineBlue)" strokeWidth="2" fill="none" />
          <circle className="ecosystem-spark" cx="430" cy="330" r="5" fill="#B26CFF" filter="url(#ecosystemGlow)" />
          <circle className="ecosystem-spark ecosystem-delay" cx="520" cy="410" r="5" fill="#D77BFF" filter="url(#ecosystemGlow)" />
          <circle className="ecosystem-spark" cx="820" cy="172" r="5" fill="#6FD6FF" filter="url(#ecosystemGlow)" />
          <circle className="ecosystem-spark ecosystem-delay" cx="1045" cy="385" r="5" fill="#5BA8F5" filter="url(#ecosystemGlow)" />
          <circle className="ecosystem-spark" cx="606" cy="628" r="5" fill="#8AA4FF" filter="url(#ecosystemGlow)" />
        </svg>

        <div className="relative z-10 mx-auto mt-6 grid max-w-5xl gap-5 lg:mt-0 lg:block lg:min-h-[37rem]">
          {satelliteNodes.map((node, index) => {
            const Icon = node.icon
            const isCool = index === 1 || index === 2
            return (
              <article
                key={node.label}
                className="ecosystem-card lg:absolute lg:max-w-[18rem]"
                style={{ left: node.x, top: node.y }}
              >
                <div className={`ecosystem-icon ${isCool ? 'ecosystem-icon-blue' : 'ecosystem-icon-violet'}`}>
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.03em] text-bone">{node.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-steel">{node.description}</p>
                </div>
              </article>
            )
          })}

          <div className="ecosystem-core lg:absolute lg:left-[46%] lg:top-[43%] lg:-translate-x-1/2 lg:-translate-y-1/2">
            <div className="ecosystem-core-face">
              <Network className="mx-auto mb-4 h-10 w-10 text-auroraViolet" />
              <h3 className="text-center text-3xl font-semibold leading-tight tracking-[-0.05em] text-bone sm:text-4xl">
                ANNiA
              </h3>
              <p className="mt-3 text-center text-xs font-bold uppercase tracking-[0.22em] text-cyanMist">
                {t(copy.ecosystemPage.coreLabel)}
              </p>
              <p className="mx-auto mt-4 max-w-xs text-center text-sm font-semibold leading-6 text-steel">{t(copy.ecosystemPage.coreSubLabel)}</p>
            </div>
          </div>
        </div>
      </GlassPanel>
    </div>
  )
}
