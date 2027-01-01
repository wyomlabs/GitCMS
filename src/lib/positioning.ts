/**
 * Single source for how GitCMS describes itself on public surfaces: SEO
 * defaults, structured data, llms.txt, and pricing copy. Editorial copy lives
 * in `src/data/positioning.json` so it can be edited as GitCMS Site Data,
 * while billing amounts and canonical site constants stay in TypeScript.
 * Answer engines quote whichever description they find, so every page should
 * reuse these strings instead of paraphrasing them. See CONTENT.md for the
 * full message house.
 */
import positioningData from '@/data/positioning.json'

export const SITE_URL = 'https://gitcms.dev'
export const PRODUCT_NAME = 'GitCMS'

export const PRODUCT_CATEGORY: string = positioningData.product.category

/** Compact category eyebrow used above homepage positioning sections. */
export const EYEBROW_CATEGORY: string = positioningData.product.eyebrowCategory

/** The canonical one-sentence definition. Repeat it verbatim. */
export const PRODUCT_DEFINITION: string = positioningData.product.definition

export const DEFAULT_SEO_TITLE: string = positioningData.seo.title

export const DEFAULT_SEO_DESCRIPTION: string = positioningData.seo.description

/**
 * Pricing in one line, for comparison blocks and machine-readable copies.
 * Display-only: the plans themselves are in `pricing-plans.ts`.
 */
export const PRICE_SUMMARY = 'Free for one site; paid plans from $15 per site a month, $79 a month for 5 client sites; 7-day free trial'

/** The pricing sections' heading and the line under it, on the homepage and /pricing/. */
export const PRICING_HEADING = 'Pay per site, not per person'
export const PRICING_DESCRIPTION = 'Free for one site and one editor. Every paid plan has every feature: your whole team edits for one price, reviewers are free, and your AI runs on the account you already pay for.'

/** How a paid plan is billed, said the same way wherever a price is shown. */
export const BILLING_TERMS = 'Billed monthly. Cancel anytime.'
