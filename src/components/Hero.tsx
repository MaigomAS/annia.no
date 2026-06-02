import { motion } from 'framer-motion'
import { Activity, FlaskConical, Link2, Network, Sprout, Users } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { copy } from '../i18n/translations'
import { CTAButton } from './CTAButton'
import { GlassPanel } from './GlassPanel'

const signalIcons = { Activity, FlaskConical, Link2, Network }
const principleIcons = { Users, Link2, Sprout, Activity }

export function Hero() {
  const { t } = useI18n()

  return (
    <section className="relative isolate overflow-hidden px-5 py-20 lg:px-8 lg:py-28">
      <div className="absolute inset-0 bg-[url('/assets/hero/fjord-network.svg')] bg-cover bg-center opacity-10 mix-blend-screen" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_22%,rgba(91,168,245,0.18),transparent_28%),radial-gradient(circle_at_70%_22%,rgba(178,108,255,0.2),transparent_26%),linear-gradient(180deg,rgba(3,9,20,0.7),#030914_82%)]" />
      <div className="absolute left-[4%] top-28 h-72 w-72 rounded-full bg-cyanMist/14 blur-3xl" />
      <div className="absolute right-[7%] top-20 h-72 w-72 rounded-full bg-auroraViolet/16 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 xl:grid-cols-[0.92fr_1.08fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 shadow-panel backdrop-blur-xl">
            <span className="h-2.5 w-2.5 rounded-full bg-auroraViolet shadow-aurora" />
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-arctic">{t(copy.hero.eyebrow)}</p>
          </div>
          <h1 className="max-w-5xl text-5xl font-semibold tracking-[-0.06em] text-bone md:text-7xl lg:text-8xl">
            {t(copy.hero.title)}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-steel md:text-xl">{t(copy.hero.description)}</p>
          <div className="mt-5 flex max-w-2xl flex-wrap gap-2 text-xs font-bold uppercase tracking-[0.26em] text-arctic/80">
            {copy.hero.routes.map((route) => (
              <span key={t(route)} className="rounded-full border border-white/10 bg-white/[0.045] px-3 py-2">
                {t(route)}
              </span>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <CTAButton to="/ecosystem">{t(copy.hero.primaryCta)}</CTAButton>
            <CTAButton to="/spring-challenges" variant="secondary">{t(copy.hero.secondaryCta)}</CTAButton>
          </div>
          <div className="mt-12 grid max-w-3xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.hero.principles.map(({ label, description, icon }) => {
              const Icon = principleIcons[icon as keyof typeof principleIcons]
              return (
                <div key={t(label)} className="border-l border-white/12 pl-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-auroraViolet/40 bg-auroraViolet/10 text-auroraViolet">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="text-sm font-semibold text-bone">{t(label)}</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-steel">{t(description)}</p>
                </div>
              )
            })}
          </div>
        </motion.div>

        <motion.div className="relative min-h-[42rem]" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <div className="hero-migration-field absolute inset-y-6 left-0 right-[30%] hidden lg:block" aria-hidden="true">
            <div className="hero-pole hero-pole-nordic">
              <span className="hero-pole-image" />
            </div>
            <div className="hero-pole hero-pole-latam">
              <span className="hero-pole-image" />
            </div>
            <span className="hero-portrait hero-portrait-a" />
            <span className="hero-portrait hero-portrait-b" />
            <span className="hero-portrait hero-portrait-c" />
            <span className="hero-flow hero-flow-a" />
            <span className="hero-flow hero-flow-b" />
            <span className="hero-flow hero-flow-c" />
            <span className="hero-flow hero-flow-d" />
            <div className="absolute left-[48%] top-[16%] max-w-[12rem]">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-auroraViolet">{t(copy.hero.poles[0].label)}</p>
              <p className="mt-2 text-sm leading-6 text-steel">{t(copy.hero.poles[0].description)}</p>
            </div>
            <div className="absolute bottom-[8%] right-[3%] max-w-[13rem]">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-emerald-300">{t(copy.hero.poles[1].label)}</p>
              <p className="mt-2 text-sm leading-6 text-steel">{t(copy.hero.poles[1].description)}</p>
            </div>
          </div>

          <GlassPanel className="relative ml-auto w-full max-w-2xl p-5 xl:translate-y-12">
            <div className="rounded-[1.5rem] border border-white/10 bg-nordic-panel p-5 shadow-glow">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-sm font-semibold text-bone">{t(copy.hero.panelTitle)}</span>
                <span className="rounded-full border border-auroraViolet/30 bg-auroraViolet/15 px-3 py-1 text-xs font-semibold text-auroraViolet">{t(copy.hero.live)}</span>
              </div>
              <div className="grid gap-4 py-5 sm:grid-cols-3">
                {copy.hero.metrics.map(({ value, label }) => (
                  <div key={value} className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                    <p className="text-3xl font-semibold text-bone">{value}</p>
                    <p className="mt-2 text-xs uppercase tracking-widest text-steel">{t(label)}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                {copy.hero.signals.map(({ label, detail, icon }, index) => {
                  const Icon = signalIcons[icon as keyof typeof signalIcons]
                  const accent = index === 1 ? 'text-auroraViolet' : index === 3 ? 'text-emerald-300' : 'text-cyanMist'
                  return (
                    <div key={t(label)} className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-midnight/55">
                          <Icon className={`h-5 w-5 ${accent}`} />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-bone">{t(label)}</span>
                          <span className="mt-1 block text-xs text-steel">{t(detail)}</span>
                        </span>
                      </div>
                      <span className="shrink-0 text-xs text-steel">{t(copy.hero.matching)}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </GlassPanel>
        </motion.div>
      </div>
    </section>
  )
}
