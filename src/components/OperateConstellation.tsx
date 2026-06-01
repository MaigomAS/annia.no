import { Compass, Layers3, LineChart, RefreshCw, ShieldCheck, UsersRound, type LucideIcon } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { copy } from '../i18n/translations'

const cardIcons: LucideIcon[] = [Compass, UsersRound, ShieldCheck]
const orbitIcons: LucideIcon[] = [Compass, UsersRound, LineChart, Layers3]
const orbitPositions = [
  'left-[8%] top-1/2 -translate-y-1/2 md:left-[12%] lg:left-[18%]',
  'left-1/2 top-[9%] -translate-x-1/2',
  'right-[8%] top-1/2 -translate-y-1/2 md:right-[12%] lg:right-[18%]',
  'bottom-[21rem] left-1/2 -translate-x-1/2 md:bottom-[13.5rem]',
]

export function OperateConstellation() {
  const { t } = useI18n()
  const operate = copy.home.operate

  return (
    <section className="relative overflow-hidden py-20 lg:py-24" aria-labelledby="operate-heading">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_17%_12%,rgba(178,108,255,.2),transparent_27%),radial-gradient(circle_at_83%_18%,rgba(91,168,245,.18),transparent_28%),linear-gradient(180deg,rgba(3,9,20,.94),rgba(7,21,37,.98)_42%,rgba(3,9,20,.96))]" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_at_50%_100%,rgba(178,108,255,.22),transparent_58%)]" />
      <div className="operate-wave operate-wave-one" />
      <div className="operate-wave operate-wave-two" />
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:72px_72px] opacity-[0.08]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:items-start">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.36em] text-auroraViolet">{t(operate.eyebrow)}</p>
            <h2 id="operate-heading" className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-bone md:text-5xl lg:text-6xl">
              {t(operate.title)}
            </h2>
          </div>
          <p className="border-white/12 text-base leading-8 text-steel lg:mt-8 lg:border-l lg:pl-9 lg:text-lg">{t(operate.description)}</p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {operate.cards.map((item, index) => {
            const Icon = cardIcons[index]
            return (
              <article key={t(item.title)} className="group grid gap-5 sm:grid-cols-[7.5rem_1fr] lg:grid-cols-[7.5rem_1fr]">
                <div className="operate-icon-ring relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-auroraViolet/30 bg-midnight/65 shadow-[0_0_42px_rgba(91,168,245,.16)]">
                  <Icon className="h-9 w-9 text-cyanMist transition duration-500 group-hover:scale-110 group-hover:text-auroraSky" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold tracking-[-0.025em] text-bone">{t(item.title)}</h3>
                  <p className="mt-3 text-sm leading-7 text-steel">{t(item.description)}</p>
                </div>
              </article>
            )
          })}
        </div>

        <div className="relative mt-14 min-h-[52rem] overflow-hidden rounded-[2.25rem] border border-white/[0.08] bg-midnight/25 px-4 py-16 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] lg:min-h-[54rem] lg:px-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(91,168,245,.18),transparent_34%),radial-gradient(circle_at_center,rgba(178,108,255,.16),transparent_56%)]" />
          <div className="operate-orbit operate-orbit-outer" />
          <div className="operate-orbit operate-orbit-middle" />
          <div className="operate-orbit operate-orbit-inner" />
          <div className="operate-orbit operate-orbit-dashed" />
          <div className="operate-beam operate-beam-horizontal" />
          <div className="operate-beam operate-beam-vertical" />

          <SideSignal
            align="left"
            icon={RefreshCw}
            title={t(operate.feedback.title)}
            description={t(operate.feedback.description)}
          />
          <SideSignal
            align="right"
            icon={GovernanceIcon}
            title={t(operate.governance.title)}
            description={t(operate.governance.description)}
          />

          <div className="absolute left-1/2 top-1/2 z-20 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyanMist/20 bg-midnight/85 shadow-[0_0_70px_rgba(178,108,255,.3)] lg:h-48 lg:w-48">
            <div className="absolute inset-4 rounded-full border-4 border-auroraViolet/70 shadow-[0_0_38px_rgba(178,108,255,.54)]" />
            <div className="text-center">
              <p className="text-3xl font-semibold tracking-[-0.05em] text-bone lg:text-4xl">{t(operate.core.title)}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.46em] text-auroraViolet">{t(operate.core.subtitle)}</p>
            </div>
          </div>

          {operate.diagram.map((node, index) => {
            const Icon = orbitIcons[index]
            return (
              <article key={t(node.title)} className={`absolute z-10 max-w-[14rem] ${orbitPositions[index]}`}>
                <div className="flex items-center gap-4">
                  <div className="operate-node flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-full border border-cyanMist/30 bg-inkBlue/80 shadow-[0_0_38px_rgba(91,168,245,.26)]">
                    <Icon className="h-8 w-8 text-auroraSky" aria-hidden="true" />
                  </div>
                  <div className={index === 0 ? 'hidden lg:-order-1 lg:block lg:text-right' : index === 2 ? 'hidden lg:block' : ''}>
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-bone">{t(node.title)}</h3>
                    <p className="mt-2 text-sm leading-6 text-steel">{t(node.description)}</p>
                  </div>
                </div>
              </article>
            )
          })}

          <div className="absolute inset-x-6 bottom-8 lg:inset-x-10 z-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {operate.timeline.map((item, index) => (
              <div key={t(item)} className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-4 lg:p-5 backdrop-blur-md">
                <p className="text-xs font-semibold text-auroraViolet">0{index + 1}</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-bone">{t(item)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function GovernanceIcon({ className }: { className?: string }) {
  return <span className={`block rounded-full border-4 border-dotted border-auroraViolet ${className ?? ''}`} aria-hidden="true" />
}

function SideSignal({ align, icon: Icon, title, description }: { align: 'left' | 'right'; icon: LucideIcon | typeof GovernanceIcon; title: string; description: string }) {
  const sideClass = align === 'left' ? 'left-6 text-left lg:left-12' : 'right-6 text-right lg:right-12'
  return (
    <aside className={`absolute bottom-64 z-10 hidden max-w-[14rem] ${sideClass} lg:block`}>
      <Icon className={`mb-5 h-9 w-9 text-auroraViolet ${align === 'right' ? 'ml-auto' : ''}`} />
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-auroraViolet">{title}</p>
      <p className="mt-6 text-sm font-semibold leading-7 text-steel">{description}</p>
    </aside>
  )
}
