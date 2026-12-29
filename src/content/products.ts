// The Innovation page and the homepage preview both read from this list.
// Set published to false to hide a product. Only use a stage that is true today.
export type Stage = 'Concept' | 'Planned' | 'In development' | 'Demo prototype'

export type Product = {
  name: string
  purpose: string
  problem: string
  audience: string
  stage: Stage
  stageNote?: string
  nextMilestone: string
  link?: string
  published: boolean
}

const allProducts: Product[] = [
  {
    name: 'Thembeka',
    purpose: 'Helping people send money home with greater confidence.',
    problem: 'Sending money home can involve unclear costs, fraud risks and reliance on informal money carriers.',
    audience: 'People in South Africa who send money to family members in other African countries.',
    stage: 'Demo prototype',
    stageNote: 'Not a live money-transfer service.',
    nextMilestone: 'Secure support for the next phase of development.',
    link: '/work/thembeka',
    published: true,
  },
  {
    name: 'Cubed Affordability',
    purpose: 'A clear view of income, expenses and affordability.',
    problem: 'Understanding how a new financial commitment will affect your monthly budget can be difficult.',
    audience: 'People who want a clearer view of their income, expenses and financial commitments before taking on additional costs.',
    stage: 'Planned',
    nextMilestone: 'Define the initial features and how the affordability assessment will work.',
    published: true,
  },
  {
    name: 'Cubed Beauty',
    purpose: 'Booking, staff scheduling and customer record management for salons and barber shops.',
    problem: 'Managing appointments through messages and notebooks can lead to missed bookings, scheduling conflicts and scattered customer information.',
    audience: 'Salon and barber shop owners and their teams.',
    stage: 'Planned',
    nextMilestone: 'Speak with business owners to understand their booking processes and identify their priorities.',
    published: true,
  },
]

export const products = allProducts.filter((product) => product.published)
