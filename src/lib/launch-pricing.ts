import type { PlanKey } from '@/lib/pricing-plans'

/**
 * GitCMS v2 launch pricing: today's prices (`pricing-plans.ts`) are lower than
 * the ones that come after. Whoever subscribes now keeps theirs (Terms,
 * section 5). The crossed-out prices are the coming ones, not past ones, so
 * the line saying they apply after launch stays with them.
 *
 * It has no end date: it ends when you turn it off here. Do that in the same
 * change that raises `pricing-plans.ts` to `LATER_PRICES`, once the app's plan
 * catalog and Dodo charge them, and update the FAQ (`homepage.json`), the
 * licensing doc and the Terms with it.
 */
export const launchPricingOpen: boolean = true

export const LATER_PRICES: Record<Exclude<PlanKey, 'preview'>, number> = { solo: 19, team: 39, agency: 99 }
