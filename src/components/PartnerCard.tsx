import type { Partner } from '../data/partners'
import { GlassPanel } from './GlassPanel'

export function PartnerCard({ partner }: { partner: Partner }) {
  return (
    <GlassPanel className="p-5 transition hover:border-auroraViolet/30" data-partner-id={partner.id}>
      <img
        src={partner.logo}
        alt={`${partner.name} logo`}
        className="h-16 w-full object-contain object-left"
        data-partner-logo={partner.id}
      />
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-auroraViolet">{partner.type}</p>
      <h3 className="mt-2 text-lg font-semibold text-bone">{partner.name}</h3>
      <p className="mt-3 text-sm leading-6 text-steel">{partner.description}</p>
    </GlassPanel>
  )
}
