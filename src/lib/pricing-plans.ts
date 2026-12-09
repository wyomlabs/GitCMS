/**
 * The plans GitCMS sells, as the pricing sections show them. Display-only:
 * the amounts charged live in the billing provider and in the product's plan
 * catalog. Change all three together.
 */
import { defaultCopy, type CopyKey } from '@/lib/positioning-variants'

export type PlanKey = 'preview' | 'solo' | 'team' | 'agency'

export interface Plan {
  key: PlanKey
  name: string
  /** Monthly price in dollars; 0 for Preview. */
  monthlyPrice: number
  /** Short price label, e.g. "$15/site/mo". */
  priceLabel: string
  tagline: string
  /** The tagline's positioning-review string, shown in place of `tagline` while the review is on. */
  taglineKey?: CopyKey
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
    tagline: 'See your own site in GitCMS before you choose a plan',
  },
  {
    key: 'solo',
    name: 'Solo',
    monthlyPrice: 15,
    priceLabel: '$15/site/mo',
    tagline: defaultCopy('plan.solo'),
    taglineKey: 'plan.solo',
  },
  {
    key: 'team',
    name: 'Team',
    monthlyPrice: 29,
    priceLabel: '$29/site/mo',
    tagline: defaultCopy('plan.team'),
    taglineKey: 'plan.team',
  },
  {
    key: 'agency',
    name: 'Agency',
    monthlyPrice: 79,
    priceLabel: '$79/mo',
    tagline: defaultCopy('plan.agency'),
    taglineKey: 'plan.agency',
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
