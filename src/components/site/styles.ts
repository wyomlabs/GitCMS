/**
 * Class strings for the site's section pattern: colored folders and plain
 * paper sections (`Section.astro`), with visuals in white cards.
 */
/** The colors a folder comes in; the values are in `site.css`. */
export type FolderColor = 'sky' | 'yellow' | 'lime' | 'pink' | 'purple' | 'paper'
/** The page column's width, shared by the framed column and the floating header inset to it. */
export const frame = 'mx-auto max-w-[1320px]'
/** A section's content column, inside its full-width color. */
export const column = 'relative mx-auto max-w-[1200px] px-5 py-20 sm:py-28'
export const card = 'rounded-2xl border border-neutral-200 bg-white'
export const eyebrow = 'inline-flex w-fit items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700'
// Whole-pixel height: a fractional one (13.33px from the text size) rounds
// off-center against the 16px label beside it at 1x.
/**
 * The demo customer site (Acme Roofing) inside mockups wears the site's
 * light blue (`--color-wash`), without the dots: those are the page's, not the
 * customer's. `siteSwatch` is its placeholder tiles.
 */
export const siteSurface = 'bg-wash'
export const siteSwatch = 'bg-wash-line'
/** GitCMS's column in comparison tables and cards: the homepage's light blue and dots, lightened so text reads easily over them. */
export const gitcmsColumn = 'wash-dots border-wash-line/60 [&_.text-neutral-400]:text-neutral-500 [&_.text-neutral-500]:text-neutral-600'
/** The same column's cells in a real table, with blue row lines: the row's own grey line cuts across the blue. */
export const gitcmsCell = `${gitcmsColumn} border-b [tbody>tr:last-child>&]:border-b-0`
export const badge = 'inline-flex h-3.5 items-center rounded-full bg-[#DCF986] px-1.5 text-[10px] font-semibold leading-none text-neutral-900'
/** Face, weight and tracking for a heading (Geist, like the body; the serif is only the logo's). Combine with a size. */
export const heading = 'font-semibold tracking-[-0.045em]'
export const h1 = `text-balance text-[42px] leading-[1.06] sm:text-[64px] ${heading}`
export const h2 = `text-balance text-[34px] leading-[1.08] sm:text-[50px] ${heading}`
export const sub = 'text-pretty text-[17px] leading-[1.6] text-[var(--soft)] sm:text-[19px]'
/** Inline code in a section's intro, where its usual grey pill would leave gaps. */
export const bareCode = '[&_code]:bg-transparent [&_code]:p-0'
/** The floating buttons pinned to the page's bottom corners (Try Demo, Join Discord); each adds its own position. */
export const floatingButton = 'fixed z-40 inline-flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white p-3.5 text-[16px] font-semibold text-neutral-900 shadow-lg shadow-neutral-900/10 transition-all hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-5 sm:py-3'
export const primaryButton = 'inline-flex h-10 items-center gap-2 rounded-xl bg-neutral-900 px-4 text-[14px] font-medium text-white hover:bg-neutral-800'
export const secondaryButton = 'inline-flex h-10 items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 text-[14px] font-medium text-neutral-900 hover:bg-neutral-50'
/** Long-form article body: blog posts, glossary terms, prompts, changelog, comparisons. */
export const prose = `prose prose-headings:font-semibold prose-neutral prose-lg max-w-none prose-h2:text-[28px] prose-a:text-neutral-900 prose-a:underline-offset-2 prose-img:rounded-xl [&_:is(h1,h2,h3,h4,h5,h6)_a]:no-underline`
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
