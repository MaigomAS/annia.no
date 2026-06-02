export type Partner = {
  id: string
  name: string
  type: string
  logo: string
  description: string
}

export const partners: Partner[] = [
  {
    id: 'nordic-council-studio',
    name: 'Nordic Council Studio',
    type: 'Institutional partner',
    logo: '/assets/partners/logos/nordic-council-studio.svg',
    description: 'Policy convening and cross-border collaboration design for resilient Nordic systems.',
  },
  {
    id: 'fjord-labs',
    name: 'Fjord Labs',
    type: 'Applied research',
    logo: '/assets/partners/logos/fjord-labs.svg',
    description: 'Systems research, field validation and innovation methodology for pilot teams.',
  },
  {
    id: 'arctic-university-network',
    name: 'Arctic University Network',
    type: 'Talent partner',
    logo: '/assets/partners/logos/arctic-university-network.svg',
    description: 'International researchers and graduate talent aligned to territorial transformation needs.',
  },
  {
    id: 'green-capital-port',
    name: 'Green Capital Port',
    type: 'Industry cluster',
    logo: '/assets/partners/logos/green-capital-port.svg',
    description: 'Industrial operators and port authorities building credible transition pilots.',
  },
]
