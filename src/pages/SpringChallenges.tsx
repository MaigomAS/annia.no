import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ChallengeCard } from '../components/ChallengeCard'
import { CTAButton } from '../components/CTAButton'
import { GlassPanel } from '../components/GlassPanel'
import { SectionHeader } from '../components/SectionHeader'
import { challengeCategories, sortChallengesForExplorer, type ChallengeCategory } from '../data/challenges'
import { useI18n } from '../i18n/I18nProvider'
import { localizeChallenge } from '../i18n/localize'
import { categoryLabels, copy, localizedChallenges } from '../i18n/translations'

const visibleChallengeCount = 3

export function SpringChallenges() {
  const [active, setActive] = useState<ChallengeCategory | 'All'>('All')
  const [activeIndex, setActiveIndex] = useState(0)
  const [query, setQuery] = useState('')
  const { locale, t } = useI18n()
  const challenges = useMemo(() => sortChallengesForExplorer(localizedChallenges).map((challenge) => localizeChallenge(challenge, locale)), [locale])
  const normalizedQuery = query.trim().toLowerCase()
  const filtered = useMemo(() => {
    const categoryMatches = active === 'All' ? challenges : challenges.filter((challenge) => challenge.category === active)

    if (!normalizedQuery) {
      return categoryMatches
    }

    return categoryMatches.filter((challenge) => {
      const searchableContent = [
        challenge.title,
        challenge.imageTitle,
        challenge.summary,
        challenge.region,
        challenge.timeframe,
        challenge.category,
        challenge.status,
        ...challenge.outcomes,
        ...challenge.keywords,
      ].join(' ').toLowerCase()

      return searchableContent.includes(normalizedQuery)
    })
  }, [active, challenges, normalizedQuery])
  const canNavigate = filtered.length > visibleChallengeCount
  const visibleChallenges = useMemo(() => {
    if (filtered.length <= visibleChallengeCount) {
      return filtered
    }

    return Array.from({ length: visibleChallengeCount }, (_, offset) => filtered[(activeIndex + offset) % filtered.length])
  }, [activeIndex, filtered])

  function moveChallenges(direction: 'previous' | 'next') {
    if (!canNavigate) {
      return
    }

    setActiveIndex((currentIndex) => direction === 'next'
      ? (currentIndex + 1) % filtered.length
      : (currentIndex - 1 + filtered.length) % filtered.length)
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <SectionHeader eyebrow={t(copy.springPage.header.eyebrow)} title={t(copy.springPage.header.title)} description={t(copy.springPage.header.description)} />
      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_minmax(280px,360px)] lg:items-center">
        <div className="flex flex-wrap gap-3" aria-label={t(copy.springPage.filterAria)}>
          {(['All', ...challengeCategories] as const).map((category) => <button key={category} onClick={() => { setActive(category); setActiveIndex(0) }} className={`rounded-full border px-4 py-2 text-sm transition ${active === category ? 'border-auroraViolet bg-aurora-action bg-[length:140%_140%] text-midnight' : 'border-white/10 bg-white/5 text-steel hover:text-bone'}`}>{t(categoryLabels[category])}</button>)}
        </div>
        <label className="flex items-center gap-3 rounded-full border border-white/10 bg-slateNordic/20 px-4 py-3 text-sm text-steel focus-within:border-auroraViolet/60 focus-within:text-bone">
          <Search className="h-4 w-4 text-auroraViolet" />
          <span className="sr-only">{t(copy.springPage.searchLabel)}</span>
          <input value={query} onChange={(event) => { setQuery(event.target.value); setActiveIndex(0) }} placeholder={t(copy.springPage.searchPlaceholder)} className="w-full bg-transparent text-bone placeholder:text-steel/70 focus:outline-none" />
        </label>
      </div>
      <GlassPanel className="mt-8 overflow-hidden p-5 sm:p-6">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-auroraViolet">{t(copy.springPage.carouselEyebrow)}</p>
            <p className="mt-2 text-sm text-steel">{filtered.length ? t(copy.springPage.carouselCount).replace('{count}', String(filtered.length)) : t(copy.springPage.emptyState)}</p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => moveChallenges('previous')} disabled={!canNavigate} className="rounded-full border border-white/10 bg-slateNordic/20 p-3 text-bone transition hover:border-auroraViolet/50 hover:text-auroraViolet disabled:cursor-not-allowed disabled:opacity-35" aria-label={t(copy.springPage.previousAria)}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => moveChallenges('next')} disabled={!canNavigate} className="rounded-full border border-white/10 bg-slateNordic/20 p-3 text-bone transition hover:border-auroraViolet/50 hover:text-auroraViolet disabled:cursor-not-allowed disabled:opacity-35" aria-label={t(copy.springPage.nextAria)}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {visibleChallenges.map((challenge) => <ChallengeCard key={challenge.id} challenge={challenge} />)}
        </div>
      </GlassPanel>
      <GlassPanel className="mt-12 p-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_.7fr]">
          <div><h2 className="text-3xl font-semibold text-bone">{t(copy.springPage.submitTitle)}</h2><p className="mt-4 leading-8 text-steel">{t(copy.springPage.submitDescription)}</p></div>
          <div className="flex flex-col justify-center gap-4"><CTAButton to="/contact">{t(copy.home.collaboration.submit)}</CTAButton><CTAButton to="/contact" variant="secondary">{t(copy.home.collaboration.apply)}</CTAButton></div>
        </div>
      </GlassPanel>
    </div>
  )
}
