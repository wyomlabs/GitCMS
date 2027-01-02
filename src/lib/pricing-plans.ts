/**
 * The plans GitCMS sells, as the pricing sections show them. Display-only:
 * the amounts charged live in the billing provider and in the product's plan
 * catalog. Change all three together.
 */
import { FREE_PLAN } from '@/lib/free-plan'

export type PlanKey = 'free' | 'solo' | 'team' | 'agency'

export interface Plan {
  key: PlanKey
  name: string
  /** Monthly price in dollars; 0 for Free. */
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
    key: 'free',
    // Free or Preview, by PUBLIC_FREE_PLAN_MODE.
    name: FREE_PLAN.name,
    monthlyPrice: 0,
    priceLabel: '$0',
    tagline: FREE_PLAN.tagline,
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
