import type { ChallengeImageKey } from './challengeMedia'

export type ChallengeCategory = 'Sustainability' | 'Industry' | 'Territory' | 'Technology' | 'Capital' | 'Talent'

export type ChallengeStatus = 'Scoping' | 'Partnering' | 'Pilot active'

export type ChallengeOrdering = {
  featured?: boolean
  priority?: number
  publishDate?: string
  updatedAt?: string
}

export type Challenge = ChallengeOrdering & {
  id: string
  title: string
  category: ChallengeCategory
  status: ChallengeStatus
  region: string
  timeframe: string
  image: string
  imageKey?: ChallengeImageKey
  imageTitle: string
  summary: string
  outcomes: string[]
  keywords: string[]
}

export const challengeCategories: ChallengeCategory[] = [
  'Sustainability',
  'Industry',
  'Territory',
  'Technology',
  'Capital',
  'Talent',
]

function dateScore(value?: string) {
  return value ? Date.parse(value) || 0 : 0
}

export function sortChallengesForExplorer<T extends ChallengeOrdering & { id: string }>(items: T[]) {
  return [...items].sort((current, next) => {
    if (current.featured !== next.featured) {
      return next.featured ? 1 : -1
    }

    const currentPriority = current.priority ?? Number.MAX_SAFE_INTEGER
    const nextPriority = next.priority ?? Number.MAX_SAFE_INTEGER

    if (currentPriority !== nextPriority) {
      return currentPriority - nextPriority
    }

    const nextDate = Math.max(dateScore(next.updatedAt), dateScore(next.publishDate))
    const currentDate = Math.max(dateScore(current.updatedAt), dateScore(current.publishDate))

    if (currentDate !== nextDate) {
      return nextDate - currentDate
    }

    return current.id.localeCompare(next.id)
  })
}
