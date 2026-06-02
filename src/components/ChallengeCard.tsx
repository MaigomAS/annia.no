import { MapPin } from 'lucide-react'
import type { Challenge } from '../data/challenges'
import { useI18n } from '../i18n/I18nProvider'
import { categoryLabels, statusLabels } from '../i18n/translations'
import { GlassPanel } from './GlassPanel'

export function ChallengeCard({ challenge }: { challenge: Challenge }) {
  const { t } = useI18n()

  return (
    <GlassPanel className="group overflow-hidden transition hover:-translate-y-1 hover:border-auroraViolet/35">
      <div className="relative h-48 overflow-hidden">
        <img src={challenge.image} alt={challenge.title} className="h-full w-full object-cover opacity-80 transition group-hover:scale-[1.03]" />
        <div className="absolute left-5 top-5 max-w-[calc(100%-2.5rem)] rounded-2xl border border-white/15 bg-midnight/70 px-4 py-2 text-sm font-semibold leading-snug text-bone shadow-panel backdrop-blur-md">
          {challenge.imageTitle}
        </div>
      </div>
      <div className="p-6">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
          <span className="rounded-full border border-auroraViolet/35 bg-auroraViolet/12 px-3 py-1 text-auroraViolet">{t(categoryLabels[challenge.category])}</span>
          <span className="rounded-full border border-white/10 px-3 py-1 text-steel">{t(statusLabels[challenge.status])}</span>
        </div>
        <h3 className="text-xl font-semibold text-bone">{challenge.title}</h3>
        <p className="mt-3 leading-7 text-steel">{challenge.summary}</p>
        <p className="mt-5 flex items-center gap-2 text-sm text-arctic"><MapPin className="h-4 w-4" />{challenge.region}</p>
        <ul className="mt-5 space-y-2 text-sm text-steel">
          {challenge.outcomes.map((outcome) => <li key={outcome} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-auroraViolet" />{outcome}</li>)}
        </ul>
      </div>
    </GlassPanel>
  )
}
