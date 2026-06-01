import { BarChart3, Compass, FlaskConical, Handshake, Hexagon, ShieldCheck, Target, Users, Workflow } from 'lucide-react'
import { ChallengeCard } from '../components/ChallengeCard'
import { CTAButton } from '../components/CTAButton'
import { EcosystemNode } from '../components/EcosystemNode'
import { FeatureCard } from '../components/FeatureCard'
import { GlassPanel } from '../components/GlassPanel'
import { Hero } from '../components/Hero'
import { PartnerCard } from '../components/PartnerCard'
import { SectionHeader } from '../components/SectionHeader'
import { useI18n } from '../i18n/I18nProvider'
import { localizeChallenge, localizeEcosystemNode, localizePartner } from '../i18n/localize'
import { copy, localizedChallenges, localizedEcosystemNodes, localizedPartners } from '../i18n/translations'

const operateIcons = [Compass, Workflow, ShieldCheck]
const stackIcons = [Users, Handshake, Hexagon, FlaskConical, BarChart3]
const outcomeIcons = [Target, Users, ShieldCheck, BarChart3, Workflow]

export function Home() {
  const { locale, t } = useI18n()
  const challenges = localizedChallenges.map((challenge) => localizeChallenge(challenge, locale))
  const ecosystemNodes = localizedEcosystemNodes.map((node) => localizeEcosystemNode(node, locale))
  const partners = localizedPartners.slice(0, 4).map((partner) => localizePartner(partner, locale))

  return (
    <>
      <Hero />
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[.82fr_1.18fr]">
          <SectionHeader eyebrow={t(copy.home.what.eyebrow)} title={t(copy.home.what.title)} description={t(copy.home.what.description)} />
          <GlassPanel className="relative overflow-hidden p-5 md:p-7">
            <div className="absolute -right-24 top-8 h-56 w-56 rounded-full bg-cyanMist/10 blur-3xl" aria-hidden="true" />
            <div className="absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-auroraViolet/10 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-auroraViolet">{t(copy.home.stack.eyebrow)}</p>
                  <p className="mt-2 text-sm leading-6 text-steel">{t(copy.home.stack.description)}</p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-arctic">{t(copy.home.stack.systemLabel)}</span>
              </div>

              <div className="space-y-3" aria-label={t(copy.home.stack.ariaLabel)}>
                {copy.home.stack.layers.map((layer, index) => {
                  const Icon = stackIcons[index]
                  const isCore = layer.kind === 'core'

                  return (
                    <div key={t(layer.title)} className={`platform-stack-layer ${isCore ? 'platform-stack-layer-core' : ''}`}>
                      <div className="platform-stack-inner">
                        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${isCore ? 'border-auroraViolet/45 bg-auroraViolet/15 text-auroraViolet' : 'border-cyanMist/20 bg-cyanMist/10 text-cyanMist'}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <h3 className="text-base font-semibold uppercase tracking-[0.08em] text-bone md:text-lg">{t(layer.title)}</h3>
                            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-auroraViolet/80">{t(layer.tag)}</span>
                          </div>
                          <p className="mt-1 max-w-2xl text-sm leading-6 text-steel">{t(layer.description)}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-6 grid gap-3 rounded-[1.5rem] border border-white/10 bg-midnight/55 p-3 sm:grid-cols-5">
                {copy.home.stack.outcomes.map((outcome, index) => {
                  const Icon = outcomeIcons[index]

                  return (
                    <div key={t(outcome)} className="flex items-center gap-2 rounded-2xl bg-white/[0.04] px-3 py-3 text-sm font-medium text-arctic">
                      <Icon className="h-4 w-4 shrink-0 text-auroraViolet" />
                      <span>{t(outcome)}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </GlassPanel>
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
        <SectionHeader eyebrow={t(copy.home.partners.eyebrow)} title={t(copy.home.partners.title)} />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{partners.map((partner) => <PartnerCard key={partner.name} partner={partner} />)}</div>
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
