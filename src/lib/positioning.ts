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
export const PRICE_SUMMARY = 'From $15 per site a month; $79 a month covers 5 client sites'

/** The pricing sections' heading and the line under it, on the homepage and /pricing/. */
export const PRICING_HEADING = 'One price per site. Reviewers and clients are free.'
export const PRICING_DESCRIPTION = 'Every paid plan has every feature. Bring your own AI; we don’t resell credits. If you cancel, your site and its content don’t change: they were always files in your repository.'

/** How a paid plan is billed, said the same way wherever a price is shown. */
export const BILLING_TERMS = 'Billed monthly. Cancel anytime.'
