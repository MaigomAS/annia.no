export const challengeImageCatalog = {
  circularIndustry: '/assets/hub/challenges/circular-industry.svg',
  territorialResilience: '/assets/hub/challenges/territorial-resilience.svg',
  blueEnergy: '/assets/hub/challenges/blue-energy.svg',
  aiTerritorialIntelligence: '/assets/hub/challenges/ai-territorial-intelligence.svg',
  transitionCapital: '/assets/hub/challenges/transition-capital.svg',
  talentResidency: '/assets/hub/challenges/talent-residency.svg',
} as const

export type ChallengeImageKey = keyof typeof challengeImageCatalog

type ChallengeImageReference = {
  image?: string
  imageKey?: ChallengeImageKey
}

const fallbackChallengeImageKey: ChallengeImageKey = 'aiTerritorialIntelligence'

export function resolveChallengeImage({ image, imageKey }: ChallengeImageReference) {
  if (imageKey) {
    return challengeImageCatalog[imageKey]
  }

  return image ?? challengeImageCatalog[fallbackChallengeImageKey]
}
