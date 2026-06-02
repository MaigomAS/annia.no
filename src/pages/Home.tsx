import { BarChart3, Beaker, Blocks, Handshake, Hexagon, Landmark, type LucideIcon, Network, Orbit, ShieldCheck, Target, Users } from 'lucide-react'
import { ChallengeCard } from '../components/ChallengeCard'
import { CTAButton } from '../components/CTAButton'
import { EcosystemNode } from '../components/EcosystemNode'
import { GlassPanel } from '../components/GlassPanel'
import { Hero } from '../components/Hero'
import { PartnerCard } from '../components/PartnerCard'
import { SectionHeader } from '../components/SectionHeader'
import { OperateConstellation } from '../components/OperateConstellation'
import { sortChallengesForExplorer } from '../data/challenges'
import { useI18n } from '../i18n/I18nProvider'
import { localizeChallenge, localizeEcosystemNode, localizePartner } from '../i18n/localize'
import { copy, localizedChallenges, localizedEcosystemNodes, localizedPartners, type LocalizedString } from '../i18n/translations'

const platformLayerIcons = [Users, Handshake, Hexagon, Beaker, BarChart3]
const platformOutcomeIcons = [Target, Network, ShieldCheck, Landmark, Blocks]

function LayeredPlatform() {
  const { t } = useI18n()

  return (
    <GlassPanel className="relative overflow-hidden p-5 md:p-8">
      <div className="absolute inset-0 bg-grid bg-[length:30px_30px] opacity-40" />
      <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-auroraViolet/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-cyanMist/10 blur-3xl" />
      <div className="relative">
        <div className="flex flex-col gap-5 border-b border-white/10 pb-7">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.42em] text-auroraViolet">{t(copy.home.platformLayers.eyebrow)}</p>
            <p className="mt-4 max-w-4xl text-base leading-8 text-steel md:text-lg">{t(copy.home.platformLayers.description)}</p>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-xs font-bold uppercase tracking-[0.36em] text-arctic">
            <Orbit className="h-4 w-4 text-cyanMist" />
            {t(copy.home.platformLayers.badge)}
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {copy.home.platformLayers.layers.map((layer, index) => {
            const Icon = platformLayerIcons[index]
            return <PlatformLayer key={t(layer.title)} layer={layer} icon={Icon} featured={index === 2} />
          })}
        </div>

        <div className="mt-8 grid gap-3 rounded-[1.6rem] border border-white/8 bg-midnight/55 p-3 sm:grid-cols-2 lg:grid-cols-5">
          {copy.home.platformLayers.outcomes.map((outcome, index) => {
            const Icon = platformOutcomeIcons[index]
            return (
              <div key={t(outcome)} className="flex items-center gap-3 rounded-[1.2rem] bg-white/[0.045] px-4 py-3 text-sm font-semibold text-arctic">
                <Icon className="h-5 w-5 shrink-0 text-auroraViolet" />
                <span>{t(outcome)}</span>
              </div>
            )
          })}
        </div>
      </div>
    </GlassPanel>
  )
}

type PlatformLayerProps = {
  layer: {
    title: LocalizedString
    label: LocalizedString
    description: LocalizedString
  }
  icon: LucideIcon
  featured?: boolean
}

function PlatformLayer({ layer, icon: Icon, featured = false }: PlatformLayerProps) {
  const { t } = useI18n()

  return (
    <article className={`group relative overflow-hidden border px-5 py-5 transition duration-300 [clip-path:polygon(4%_0,96%_0,100%_50%,96%_100%,4%_100%,0_50%)] md:px-9 ${featured ? 'border-auroraViolet/50 bg-gradient-to-r from-auroraViolet/24 via-inkBlue/95 to-fjord/85 shadow-aurora' : 'border-cyanMist/16 bg-gradient-to-r from-midnight/92 via-inkBlue/95 to-fjord/82 hover:border-cyanMist/35'}`}>
      <div className="absolute inset-0 bg-grid bg-[length:22px_22px] opacity-20" />
      <div className={`absolute inset-y-0 left-0 w-1 ${featured ? 'bg-auroraViolet' : 'bg-cyanMist/40'}`} />
      <div className="relative flex gap-4 md:items-center md:gap-6">
        <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border ${featured ? 'border-auroraViolet/60 bg-auroraViolet/16 text-auroraViolet' : 'border-cyanMist/30 bg-cyanMist/8 text-cyanMist'}`}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h3 className="text-xl font-extrabold uppercase tracking-[0.14em] text-bone md:text-2xl">{t(layer.title)}</h3>
            <span className="text-xs font-bold uppercase tracking-[0.36em] text-auroraViolet">{t(layer.label)}</span>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-steel md:text-base">{t(layer.description)}</p>
        </div>
      </div>
    </article>
  )
}

export function Home() {
  const { locale, t } = useI18n()
  const challenges = sortChallengesForExplorer(localizedChallenges).map((challenge) => localizeChallenge(challenge, locale))
  const ecosystemNodes = localizedEcosystemNodes
    .filter((node) => node.iconKey !== 'innovation')
    .map((node) => localizeEcosystemNode(node, locale))
  const partners = localizedPartners.slice(0, 4).map((partner) => localizePartner(partner, locale))

  return (
    <>
      <Hero />
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-10">
          <SectionHeader eyebrow={t(copy.home.what.eyebrow)} title={t(copy.home.what.title)} description={t(copy.home.what.description)} />
          <LayeredPlatform />
        </div>
      </section>

      <OperateConstellation />

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <SectionHeader eyebrow={t(copy.home.spring.eyebrow)} title={t(copy.home.spring.title)} description={t(copy.home.spring.description)} />
          <div className="grid gap-5 md:grid-cols-2">{challenges.slice(0, 2).map((challenge) => <ChallengeCard key={challenge.id} challenge={challenge} />)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeader eyebrow={t(copy.home.explorer.eyebrow)} title={t(copy.home.explorer.title)} description={t(copy.home.explorer.description)} align="center" />
        <GlassPanel className="relative mt-10 grid gap-5 overflow-hidden p-5 sm:p-6 lg:min-h-[36rem] lg:block">
          <div className="absolute inset-10 rounded-full border border-auroraViolet/10" />
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyanMist/10 blur-3xl" />
          <div className="relative z-30 mx-auto w-fit rounded-full border border-cyanMist/20 bg-midnight/70 px-4 py-2 text-center text-[0.64rem] font-bold uppercase tracking-[0.26em] text-cyanMist/90 shadow-[0_0_28px_rgba(91,168,245,.14)] backdrop-blur-xl sm:tracking-[0.34em] lg:absolute lg:left-1/2 lg:top-8 lg:-translate-x-1/2">
            {t(copy.home.explorer.systemLabel)}
          </div>
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-60 lg:block" aria-hidden="true"><line x1="50%" y1="50%" x2="12%" y2="24%" stroke="#B26CFF" strokeWidth="1" /><line x1="50%" y1="50%" x2="68%" y2="26%" stroke="#6FD6FF" strokeWidth="1" /><line x1="50%" y1="50%" x2="78%" y2="62%" stroke="#6FD6FF" strokeWidth="1" /><line x1="50%" y1="50%" x2="22%" y2="70%" stroke="#B26CFF" strokeWidth="1" /><line x1="50%" y1="50%" x2="46%" y2="82%" stroke="#8AA4FF" strokeWidth="1" /></svg>
          <div className="relative z-20 mx-auto w-full max-w-[18rem] rounded-[2rem] border border-auroraViolet/45 bg-gradient-to-br from-inkBlue/95 via-midnight/95 to-fjord/90 p-6 text-center shadow-aurora backdrop-blur-xl lg:absolute lg:left-1/2 lg:top-1/2 lg:w-[min(78vw,18rem)] lg:-translate-x-1/2 lg:-translate-y-1/2">
            <Network className="mx-auto mb-3 h-8 w-8 text-auroraViolet" />
            <h3 className="text-3xl font-semibold tracking-[-0.05em] text-bone">ANNiA</h3>
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.26em] text-cyanMist">{t(copy.home.explorer.coreLabel)}</p>
            <p className="mt-4 text-sm font-semibold text-steel">{t(copy.home.explorer.coreSubLabel)}</p>
          </div>
          {ecosystemNodes.map((node) => <EcosystemNode key={node.label} node={node} />)}
        </GlassPanel>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeader eyebrow={t(copy.home.partners.eyebrow)} title={t(copy.home.partners.title)} />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{partners.map((partner) => <PartnerCard key={partner.id} partner={partner} />)}</div>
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
