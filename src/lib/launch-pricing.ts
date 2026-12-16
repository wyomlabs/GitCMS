import type { PlanKey } from '@/lib/pricing-plans'

/**
 * GitCMS v2 launch pricing: today's prices (`pricing-plans.ts`) are sold until
 * the last day, then go up for new subscriptions. Whoever subscribes before
 * keeps theirs (Terms, section 5). The crossed-out prices are the coming ones,
 * not past ones, so the line saying when they start stays with them.
 *
 * On February 1, raise `pricing-plans.ts` to `laterPrice` with the app's plan
 * catalog and Dodo, and delete this file. The app has its own copy of these
 * dates and prices in `apps/web/src/lib/launch-pricing.ts`.
 */
export const LAUNCH_PRICING = {
  /** The end of January 31 everywhere on Earth, so no time zone loses the last day. */
  endsAt: '2027-02-01T12:00:00Z',
  lastDayLabel: 'January 31',
  risesLabel: 'February 1',
  laterPrice: { solo: 19, team: 39, agency: 99 } satisfies Record<Exclude<PlanKey, 'preview'>, number>,
} as const

/**
 * Whether the offer is on as this page is built. Mark what it renders with
 * `data-launch-only` (and its stand-in with `data-launch-after` and `hidden`):
 * MarketingLayout swaps them if the deadline passes before the next build.
 */
export const launchPricingOpen = Date.now() < Date.parse(LAUNCH_PRICING.endsAt)
