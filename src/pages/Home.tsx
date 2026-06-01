import { useState } from 'react'
import { motion } from 'framer-motion'
import { Blocks, Compass, Handshake, Layers3, ShieldCheck, Workflow } from 'lucide-react'
import { ChallengeCard } from '../components/ChallengeCard'
import { CTAButton } from '../components/CTAButton'
import { EcosystemNode } from '../components/EcosystemNode'
import { FeatureCard } from '../components/FeatureCard'
import { GlassPanel } from '../components/GlassPanel'
import { Hero } from '../components/Hero'
import { PartnerCard } from '../components/PartnerCard'
import { SectionHeader } from '../components/SectionHeader'
import { StatCard } from '../components/StatCard'
import { useI18n } from '../i18n/I18nProvider'
import { localizeChallenge, localizeEcosystemNode, localizeInsight, localizePartner, localizeText } from '../i18n/localize'
import { copy, localizedChallenges, localizedEcosystemNodes, localizedInsights, localizedPartners, localizedStats } from '../i18n/translations'

const operateIcons = [Compass, Workflow, ShieldCheck]
const featureIcons = [Layers3, Handshake, Blocks]
const featureNodePositions = [
  'lg:left-0 lg:top-8 lg:h-52 lg:w-52 xl:h-56 xl:w-56',
  'lg:right-4 lg:top-0 lg:h-56 lg:w-56 xl:h-60 xl:w-60',
  'lg:bottom-4 lg:left-[32%] lg:h-56 lg:w-56 xl:h-60 xl:w-60',
]

export function Home() {
  const { locale, t } = useI18n()
  const [selectedFeatureIndex, setSelectedFeatureIndex] = useState<number | null>(null)
  const challenges = localizedChallenges.map((challenge) => localizeChallenge(challenge, locale))
  const ecosystemNodes = localizedEcosystemNodes.map((node) => localizeEcosystemNode(node, locale))
  const insights = localizedInsights.map((insight) => localizeInsight(insight, locale))
  const partners = localizedPartners.map((partner) => localizePartner(partner, locale))

  return (
    <>
      <Hero />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-18">
        <div className="grid items-center gap-10 lg:grid-cols-[.82fr_1.18fr]">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold normal-case tracking-[0.32em] text-auroraViolet">{t(copy.home.what.eyebrow)}</p>
            <h2 className="text-3xl font-semibold leading-[1.02] tracking-[-0.045em] text-bone md:text-5xl">{t(copy.home.what.title)}</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-steel md:text-lg">{t(copy.home.what.description)}</p>
          </div>

          <div className="relative min-h-[34rem] overflow-hidden rounded-[2.5rem] border border-white/10 bg-grid bg-[length:26px_26px] px-4 py-6 shadow-panel sm:px-6 lg:min-h-[30rem] lg:px-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(91,168,245,.20),transparent_28%),radial-gradient(circle_at_78%_20%,rgba(178,108,255,.18),transparent_24%),linear-gradient(135deg,rgba(11,34,54,.44),rgba(3,9,20,.08))]" />
            <svg className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-50 lg:block" aria-hidden="true">
              <line x1="24%" y1="31%" x2="72%" y2="27%" stroke="#6FD6FF" strokeDasharray="5 8" strokeWidth="1" />
              <line x1="72%" y1="27%" x2="50%" y2="70%" stroke="#B26CFF" strokeDasharray="5 8" strokeWidth="1" />
              <line x1="50%" y1="70%" x2="24%" y2="31%" stroke="#6FD6FF" strokeDasharray="5 8" strokeWidth="1" />
            </svg>
            <div className="relative grid gap-4 sm:grid-cols-3 lg:block">
              {copy.home.features.map((feature, index) => {
                const Icon = featureIcons[index]
                const isSelected = selectedFeatureIndex === index

                return (
                  <motion.button
                    key={t(feature.title)}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedFeatureIndex(isSelected ? null : index)}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape') {
                        setSelectedFeatureIndex(null)
                      }
                    }}
                    animate={{ scale: isSelected ? 1.08 : 1 }}
                    whileHover={{ y: -5, scale: isSelected ? 1.08 : 1.02 }}
                    className={`flex aspect-square cursor-pointer flex-col justify-center rounded-full border p-5 text-center shadow-glow backdrop-blur-xl transition focus:outline-none focus:ring-2 focus:ring-auroraViolet/70 sm:p-4 lg:absolute lg:p-6 ${featureNodePositions[index]} ${
                      isSelected
                        ? 'z-30 border-auroraViolet/60 bg-white/[0.11] lg:!h-[19rem] lg:!w-[19rem] xl:!h-[20rem] xl:!w-[20rem]'
                        : 'z-10 border-cyanMist/20 bg-white/[0.065] hover:border-auroraViolet/40'
                    }`}
                  >
                    {isSelected ? (
                      <span className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-midnight/70 text-sm text-steel">
                        ×
                      </span>
                    ) : null}
                    <div
                      className={`mx-auto flex items-center justify-center rounded-full border border-white/10 bg-midnight/50 text-cyanMist ${
                        isSelected ? 'mb-4 h-12 w-12' : 'mb-3 h-10 w-10'
                      }`}
                    >
                      <Icon className={isSelected ? 'h-5 w-5' : 'h-4 w-4'} />
                    </div>
                    <h3 className={`${isSelected ? 'text-lg md:text-xl' : 'text-sm md:text-base'} font-semibold leading-snug text-bone`}>
                      {t(feature.title)}
                    </h3>
                    <p
                      className={`mx-auto mt-2 text-steel ${
                        isSelected ? 'max-w-[15rem] text-sm leading-6' : 'max-w-[11rem] text-xs leading-5 line-clamp-2'
                      }`}
                    >
                      {t(feature.description)}
                    </p>
                  </motion.button>
                )
              })}
            </div>
            <div className="absolute left-1/2 top-1/2 hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-auroraViolet/30 bg-midnight/70 text-xs font-semibold tracking-[0.28em] text-auroraSky shadow-aurora lg:flex">
              ANNiA
            </div>
            <div className="relative mt-5 rounded-full border border-white/10 bg-midnight/55 px-5 py-4 backdrop-blur-xl sm:mt-6 lg:absolute lg:bottom-8 lg:right-8 lg:mt-0 lg:max-w-md">
              <p className="text-[0.65rem] uppercase tracking-[0.32em] text-auroraViolet">{t(copy.home.imageCard.eyebrow)}</p>
              <p className="mt-1 text-sm font-semibold leading-6 text-bone md:text-base">{t(copy.home.imageCard.title)}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeader eyebrow={t(copy.home.operate.eyebrow)} title={t(copy.home.operate.title)} description={t(copy.home.operate.description)} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">{copy.home.operate.cards.map((item, index) => <FeatureCard key={t(item.title)} icon={operateIcons[index]} title={t(item.title)} description={t(item.description)} />)}</div>
        <GlassPanel className="mt-8 p-6">
          <div className="grid gap-4 md:grid-cols-5">{copy.home.operate.timeline.map((item, index) => <div key={t(item)} className="relative rounded-2xl border border-white/10 bg-slateNordic/20 p-4"><p className="text-sm text-auroraViolet">0{index + 1}</p><p className="mt-2 font-semibold text-bone">{t(item)}</p></div>)}</div>
        </GlassPanel>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <SectionHeader eyebrow={t(copy.home.spring.eyebrow)} title={t(copy.home.spring.title)} description={t(copy.home.spring.description)} />
          <div className="grid gap-5 md:grid-cols-2">{challenges.slice(0, 2).map((challenge) => <ChallengeCard key={challenge.id} challenge={challenge} />)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeader eyebrow={t(copy.home.explorer.eyebrow)} title={t(copy.home.explorer.title)} align="center" />
        <GlassPanel className="relative mt-10 min-h-[36rem] overflow-hidden p-6">
          <div className="absolute inset-10 rounded-full border border-auroraViolet/10" />
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyanMist/10 blur-3xl" />
          <svg className="absolute inset-0 h-full w-full opacity-50" aria-hidden="true"><line x1="46%" y1="40%" x2="12%" y2="24%" stroke="#B26CFF" strokeWidth="1" /><line x1="46%" y1="40%" x2="68%" y2="16%" stroke="#B26CFF" strokeWidth="1" /><line x1="46%" y1="40%" x2="78%" y2="62%" stroke="#B26CFF" strokeWidth="1" /><line x1="46%" y1="40%" x2="22%" y2="70%" stroke="#B26CFF" strokeWidth="1" /><line x1="46%" y1="40%" x2="46%" y2="82%" stroke="#B26CFF" strokeWidth="1" /></svg>
          {ecosystemNodes.map((node) => <EcosystemNode key={node.label} node={node} />)}
        </GlassPanel>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeader eyebrow={t(copy.home.preview.eyebrow)} title={t(copy.home.preview.title)} description={t(copy.home.preview.description)} />
        <div className="mt-10 grid gap-5 md:grid-cols-4">{localizedStats.map((stat) => <StatCard key={stat.value} value={stat.value} label={localizeText(stat.label, locale)} />)}</div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeader eyebrow={t(copy.home.partners.eyebrow)} title={t(copy.home.partners.title)} />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{partners.map((partner) => <PartnerCard key={partner.name} partner={partner} />)}</div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {insights.map((insight) => <motion.article key={insight.title} whileHover={{ y: -6 }} className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055]"><img src={insight.image} alt="" className="h-48 w-full object-cover opacity-80" /><div className="p-6"><p className="text-xs uppercase tracking-[0.24em] text-auroraViolet">{insight.eyebrow}</p><h3 className="mt-3 text-xl font-semibold text-bone">{insight.title}</h3><p className="mt-3 leading-7 text-steel">{insight.excerpt}</p></div></motion.article>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <GlassPanel className="p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_.8fr]">
            <SectionHeader eyebrow={t(copy.home.collaboration.eyebrow)} title={t(copy.home.collaboration.title)} description={t(copy.home.collaboration.description)} />
            <div className="flex flex-col justify-center gap-4 sm:flex-row lg:flex-col"><CTAButton to="/contact">{t(copy.home.collaboration.apply)}</CTAButton><CTAButton to="/contact" variant="secondary">{t(copy.home.collaboration.submit)}</CTAButton><CTAButton to="/contact" variant="ghost">{t(copy.home.collaboration.join)}</CTAButton></div>
          </div>
        </GlassPanel>
      </section>
    </>
  )
}
