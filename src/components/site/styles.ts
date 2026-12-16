/**
 * Class strings for the site's one section pattern: headings on the grey page
 * background, visuals in white cards, sections divided by hairlines inside
 * the framed column (see MarketingLayout).
 */
/** The page column's width, shared by the framed column and the floating header inset to it. */
export const frame = 'mx-auto max-w-[1320px]'
export const section = 'border-t border-neutral-200 px-6 py-24 sm:py-32 lg:px-16'
export const card = 'rounded-2xl border border-neutral-200 bg-white'
export const eyebrow = 'inline-flex w-fit items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700'
// Whole-pixel height: a fractional one (13.33px from the text size) rounds
// off-center against the 16px label beside it at 1x.
/**
 * The demo customer site (Acme Roofing) inside mockups wears the blog covers'
 * blue wash (src/lib/blog-cover/palette.ts, `hues.blue`), so the product art
 * and the covers share one palette. `siteSwatch` is its placeholder tiles.
 */
export const siteSurface = 'bg-gradient-to-b from-[#E1EDFD] to-[#CADDFB]'
export const siteSwatch = 'bg-[#B5D0F8]'
/** GitCMS's column in comparison tables and cards: the same blue wash, lighter so it reads as a tint, not a block. */
export const gitcmsColumn = 'bg-[#E1EDFD]/70'
export const badge = 'inline-flex h-3.5 items-center rounded-full bg-[#DCF986] px-1.5 text-[10px] font-semibold leading-none text-neutral-900'
/**
 * Typeface for page and section headings: 'brand' is the GitCMS serif
 * (Source Serif 4, the logo face), 'sans' is Geist like the body. Flip it here;
 * every heading built from `heading`, `h1`, `h2` and `prose` follows. Card
 * titles and UI labels stay sans either way.
 */
const HEADING_FONT: 'brand' | 'sans' = 'brand'
/** Face, weight and tracking for a heading; combine with a size. */
export const heading = HEADING_FONT === 'brand' ? 'font-heading font-medium tracking-[-0.025em]' : 'font-semibold tracking-[-0.04em]'
export const h1 = `text-balance text-[42px] leading-[1.06] text-[#242424] sm:text-[64px] ${heading}`
export const h2 = `text-balance text-[34px] leading-[1.08] sm:text-[50px] ${heading}`
export const sub = 'text-pretty text-[17px] leading-[1.6] text-[#898989] sm:text-[19px]'
/** Inline code on the grey page background, where its usual grey pill is invisible and only leaves gaps. */
export const bareCode = '[&_code]:bg-transparent [&_code]:p-0'
/** The floating buttons pinned to the page's bottom corners (Try Demo, Join Discord); each adds its own position. */
export const floatingButton = 'fixed z-40 inline-flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white p-3.5 text-[16px] font-semibold text-neutral-900 shadow-lg shadow-neutral-900/10 transition-all hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-5 sm:py-3'
export const primaryButton = 'inline-flex h-10 items-center gap-2 rounded-xl bg-neutral-900 px-4 text-[14px] font-medium text-white hover:bg-neutral-800'
export const secondaryButton = 'inline-flex h-10 items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 text-[14px] font-medium text-neutral-900 hover:bg-neutral-50'
/** Long-form article body: blog posts, glossary terms, prompts, changelog, comparisons. */
export const prose = `${HEADING_FONT === 'brand' ? 'prose-headings:font-medium' : 'site-prose prose-headings:font-semibold'} prose prose-neutral prose-lg max-w-none prose-h2:text-[28px] prose-a:text-neutral-900 prose-a:underline-offset-2 prose-img:rounded-xl [&_:is(h1,h2,h3,h4,h5,h6)_a]:no-underline`
export type Stage = 'ideas' | 'draft' | 'review' | 'published'
/**
 * The app's stage colours (packages/ui `base.css`) for a task on a calendar: filled
 * with its stage's surface, ringed in its border colour (`--ring`) and written in
 * its foreground.
 */
export const stageTone: Record<Stage, string> = {
  ideas: 'bg-[oklch(0.975_0.048_92)] text-[oklch(0.36_0.095_66)] [--ring:oklch(0.87_0.12_88)]',
  draft: 'bg-[oklch(0.968_0.032_232)] text-[oklch(0.34_0.095_240)] [--ring:oklch(0.84_0.095_232)]',
  review: 'bg-[oklch(0.962_0.032_294)] text-[oklch(0.35_0.125_292)] [--ring:oklch(0.84_0.105_294)]',
  published: 'bg-[oklch(0.965_0.042_162)] text-[oklch(0.34_0.095_162)] [--ring:oklch(0.84_0.105_162)]',
}
/** Backdrops for product pictures (`Halftone.astro`): the app's blue, the logo's lime, and an orange beside them. */
export const halftone = {
  blue: { color: '#2b7fff', dots: '#6ea8ff' },
  lime: { color: '#DCF986', dots: '#b3d24f' },
  orange: { color: '#ff8a3d', dots: '#ffb685' },
} as const
