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
 * Founding site license, sold for the last time until the Black Friday sale
 * ends (`BLACK_FRIDAY` in promo.ts). Display-only:
 * checkout amounts live in the billing provider, and the product's billing
 * panel keeps its own copy. Change all three together.
 */
export const LICENSE_PRICING = {
  sitePrice: 89,
  seatPrice: 9,
} as const

export const LICENSE_PRICE_SUMMARY = `$${LICENSE_PRICING.sitePrice} one-time per site + $${LICENSE_PRICING.seatPrice} per extra seat`
