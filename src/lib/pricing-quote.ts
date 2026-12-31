/**
 * The bill for a number of sites and people who edit: the cheapest GitCMS
 * plan that allows them, what it will cost after launch, and what the same
 * setup costs on the builders in `competitor-costs.ts`. Shared by the pricing
 * calculator's build-time render and its script, so both say the same thing.
 */
import { COMPETITOR_COSTS, competitorMonthly } from '@/lib/competitor-costs'
import { LATER_PRICES } from '@/lib/launch-pricing'
import { PLANS, monthlyCost } from '@/lib/pricing-plans'

export interface Quote {
  plan: string
  total: number
  /** The same plan at the prices after launch; Agency's extra sites stay the same. */
  later: number
  terms: string
  others: ReadonlyArray<{ key: string; name: string; logo: string; total: number }>
}

export function quote(sites: number, editors: number): Quote {
  const best = PLANS.filter((plan) => plan.key !== 'preview' && (editors === 1 || plan.key !== 'solo'))
    .map((plan) => ({ plan, total: monthlyCost(plan, sites) }))
    .reduce((cheapest, next) => (next.total < cheapest.total ? next : cheapest))
  const { plan, total } = best
  const later = plan.key === 'preview' ? total : monthlyCost({ ...plan, monthlyPrice: LATER_PRICES[plan.key] }, sites)
  return {
    plan: plan.name,
    total,
    later,
    terms: plan.includedSites ? `${plan.includedSites} sites included, then $${plan.extraSitePrice} each` : `$${plan.monthlyPrice} per site`,
    others: COMPETITOR_COSTS.map((cost) => ({ key: cost.key, name: cost.name, logo: cost.logo, total: competitorMonthly(cost, sites, editors) })),
  }
}
