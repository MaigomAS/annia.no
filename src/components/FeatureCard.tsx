import type { LucideIcon } from 'lucide-react'
import { GlassPanel } from './GlassPanel'

type FeatureCardDensity = 'default' | 'compact'

export function FeatureCard({
  icon: Icon,
  title,
  description,
  density = 'default',
}: {
  icon: LucideIcon
  title: string
  description: string
  density?: FeatureCardDensity
}) {
  const isCompact = density === 'compact'

  return (
    <GlassPanel
      className={`group transition hover:-translate-y-1 hover:border-auroraViolet/35 ${
        isCompact ? 'p-5 md:p-6' : 'p-6'
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-2xl border border-white/10 bg-slateNordic/20 text-cyanMist ${
          isCompact ? 'mb-4 h-10 w-10' : 'mb-6 h-12 w-12'
        }`}
      >
        <Icon className={isCompact ? 'h-4 w-4' : 'h-5 w-5'} />
      </div>
      <h3 className={isCompact ? 'text-lg font-semibold leading-snug text-bone' : 'text-xl font-semibold text-bone'}>
        {title}
      </h3>
      <p className={isCompact ? 'mt-2 text-sm leading-6 text-steel md:text-base' : 'mt-3 leading-7 text-steel'}>
        {description}
      </p>
    </GlassPanel>
  )
}
