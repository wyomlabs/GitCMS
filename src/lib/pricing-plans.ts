/**
 * The plans GitCMS sells, as the pricing sections show them. Display-only:
 * the amounts charged live in the billing provider and in the product's plan
 * catalog. Change all three together.
 */
export type PlanKey = 'preview' | 'solo' | 'team' | 'agency'

export interface Plan {
  key: PlanKey
  name: string
  /** Monthly price in dollars; 0 for Preview. */
  monthlyPrice: number
  /** Short price label, e.g. "$15/site/mo". */
  priceLabel: string
  tagline: string
  /** Sites covered by the base price (Agency only). */
  includedSites?: number
  /** Monthly price of each site beyond the included ones. */
  extraSitePrice?: number
}

export const PLANS: ReadonlyArray<Plan> = [
  {
    key: 'preview',
    name: 'Preview',
    monthlyPrice: 0,
    priceLabel: '$0',
    tagline: 'Try GitCMS on your own site',
  },
  {
    key: 'solo',
    name: 'Solo',
    monthlyPrice: 15,
    priceLabel: '$15/site/mo',
    tagline: 'For solo builders',
  },
  {
    key: 'team',
    name: 'Team',
    monthlyPrice: 29,
    priceLabel: '$29/site/mo',
    tagline: 'For startup teams',
  },
  {
    key: 'agency',
    name: 'Agency',
    monthlyPrice: 79,
    priceLabel: '$79/mo',
    tagline: 'For agencies and their clients',
    includedSites: 5,
    extraSitePrice: 10,
  },
]

export function monthlyCost(plan: Plan, sites: number): number {
  if (plan.includedSites !== undefined && plan.extraSitePrice !== undefined) {
    return (
      plan.monthlyPrice +
      Math.max(0, sites - plan.includedSites) * plan.extraSitePrice
    )
  }
  return plan.monthlyPrice * sites
}

/** What each included site works out to on the Agency plan, in whole dollars a month. */
export function agencyPricePerSite(): { plan: Plan; includedSites: number; perSite: number } {
  const plan = PLANS.find((candidate) => candidate.key === 'agency')
  if (!plan?.includedSites) throw new Error('The Agency plan and its included sites are required')
  return { plan, includedSites: plan.includedSites, perSite: Math.round(plan.monthlyPrice / plan.includedSites) }
}
