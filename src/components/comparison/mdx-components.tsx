import type { ReactNode } from 'react'
import { Check, Minus, X } from 'lucide-react'
import defaultMdxComponents from 'fumadocs-ui/mdx'
import { cn } from '@/lib/utils'
import { gitcmsCell, gitcmsColumn } from '@/components/site/styles'
import { PRICE_SUMMARY } from '@/lib/positioning'
import { FREE_PLAN } from '@/lib/free-plan'

/**
 * Blocks marked `wide-block` use the article's whole column instead of its
 * reading width (see ComparisonBody.astro): tables and paired cards.
 */
const wideBlock = 'not-prose wide-block'

/* ─── Verdict Cards ─── */

// Bullets here, in Tradeoffs and in pick lists hang their marker in the left
// padding. A flex <li> would make each inline code span or link its own flex
// item: spaced apart, and unable to wrap as one line of text.

function VerdictCard({
  title,
  children,
  variant,
}: {
  title: string
  children: ReactNode
  variant: 'gitcms' | 'competitor'
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border p-7 sm:p-10',
        variant === 'gitcms'
          ? 'border-neutral-900 bg-neutral-950 text-white'
          : 'border-neutral-200 bg-white text-neutral-900',
      )}
    >
      <p
        className={cn(
          'text-[15px] font-semibold uppercase tracking-widest',
          variant === 'gitcms' ? 'text-neutral-400' : 'text-neutral-500',
        )}
      >
        {title}
      </p>
      <div
        className={cn(
          'mt-3 text-base leading-relaxed [&>ul]:mt-2.5 [&>ul]:list-none [&>ul]:space-y-2 [&>ul]:pl-0 [&_li]:relative [&_li]:pl-6 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:content-["→"]',
          variant === 'gitcms'
            ? '[&_li]:before:text-neutral-500'
            : '[&_li]:before:text-neutral-400',
        )}
      >
        {children}
      </div>
    </div>
  )
}

export function Verdict({ children }: { children: ReactNode }) {
  return (
    <div className={cn(wideBlock, 'grid gap-4 md:grid-cols-2')}>{children}</div>
  )
}

Verdict.GitCMS = function VerdictGitCMS({ children }: { children: ReactNode }) {
  return (
    <VerdictCard title="Choose GitCMS if" variant="gitcms">
      {children}
    </VerdictCard>
  )
}

Verdict.Competitor = function VerdictCompetitor({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <VerdictCard title={`Choose ${title} if`} variant="competitor">
      {children}
    </VerdictCard>
  )
}

/* ─── Case Study Card ─── */

export function CaseStudy({
  title,
  logo,
  source,
  sourceUrl,
  children,
  stats,
}: {
  title: string
  logo?: { src: string; alt: string }
  source: string
  sourceUrl?: string
  children: ReactNode
  stats?: Array<{ label: string; value: string }>
}) {
  return (
    <aside
      className={cn(
        'not-prose my-10 rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 md:p-10',
      )}
    >
      <div className="flex items-center gap-3">
        {logo && (
          <img src={logo.src} alt={logo.alt} className="size-7 shrink-0" />
        )}
        <p className="text-[15px] font-semibold uppercase tracking-widest text-neutral-500">
          Case study
        </p>
      </div>
      <p className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-neutral-900 sm:text-[28px]">
        {title}
      </p>
      <div className="mt-5 text-base leading-relaxed text-neutral-600 [&>p]:mt-3.5 [&>p:first-child]:mt-0">
        {children}
      </div>
      {stats && stats.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-t border-neutral-200 pt-6">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-[22px] font-semibold tracking-[-0.02em] text-neutral-900 sm:text-[28px]">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[15px] text-neutral-500">{stat.label}</p>
            </div>
          ))}
        </div>
      )}
      {sourceUrl ? (
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block text-[15px] text-neutral-400 underline underline-offset-2 transition-colors hover:text-neutral-600"
        >
          Source: {source}
        </a>
      ) : (
        <p className="mt-5 text-[15px] text-neutral-400">Source: {source}</p>
      )}
    </aside>
  )
}

/* ─── Feature Comparison Table ─── */

export type CellValue =
  | 'yes'
  | 'no'
  | 'partial'
  | 'unknown'
  | 'native'
  | 'via-plugin'
  | 'not-core'
  | string

export function CellContent({ value }: { value: CellValue }) {
  switch (value) {
    case 'yes':
    case 'native':
      return (
        <span className="inline-flex items-center gap-1.5 text-[16px] text-neutral-900">
          <Check className="size-4 shrink-0 text-emerald-600" />
          {value === 'native' ? 'Native' : 'Yes'}
        </span>
      )
    case 'no':
      return (
        <span className="inline-flex items-center gap-1.5 text-[16px] text-neutral-400">
          <X className="size-4 shrink-0" />
          No
        </span>
      )
    case 'partial':
      return (
        <span className="inline-flex items-center gap-1.5 text-[16px] text-amber-700">
          <Minus className="size-4 shrink-0" />
          Partial
        </span>
      )
    case 'via-plugin':
      return (
        <span className="inline-flex items-center gap-1.5 text-[16px] text-neutral-500">
          <Minus className="size-4 shrink-0" />
          Via plugin
        </span>
      )
    case 'unknown':
      return (
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[16px] text-neutral-400">
          <Minus className="size-4 shrink-0" />
          Not documented
        </span>
      )
    case 'not-core':
      return (
        <span className="inline-flex items-center gap-1.5 text-[16px] text-neutral-400">
          <Minus className="size-4 shrink-0" />
          Not core
        </span>
      )
    default:
      return <span className="text-[16px] text-neutral-700">{value}</span>
  }
}

export function FeatureTable({
  competitor,
  rows,
}: {
  competitor: string
  rows: Array<{
    category: string
    gitcms: CellValue
    competitor: CellValue
    note?: string
  }>
}) {
  return (
    <div className={cn(wideBlock, 'overflow-hidden rounded-2xl border border-neutral-200 bg-white')}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[580px] text-left">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50">
              <th className="px-4 py-4 align-middle leading-snug text-[15px] font-semibold uppercase tracking-widest text-neutral-500 first:pl-6 last:pr-6 sm:first:pl-8 sm:last:pr-8">
                Capability
              </th>
              <th className={`${gitcmsCell} px-4 py-4 align-middle leading-snug first:pl-6 last:pr-6 sm:first:pl-8 sm:last:pr-8`}>
                <span className="flex items-center gap-2 text-[16px] font-semibold text-neutral-900">
                  <img src="/brand/gitcms-logo.svg" alt="" className="size-5" />
                  GitCMS
                </span>
              </th>
              <th className="px-4 py-4 align-middle leading-snug text-[16px] font-semibold text-neutral-900 first:pl-6 last:pr-6 sm:first:pl-8 sm:last:pr-8">
                {competitor}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.category}
                className={cn(
                  i !== rows.length - 1 && 'border-b border-neutral-100',
                )}
              >
                <td className="px-4 py-4 align-top leading-snug first:pl-6 last:pr-6 sm:first:pl-8 sm:last:pr-8">
                  <span className="text-[16px] font-medium text-neutral-900">
                    {row.category}
                  </span>
                  {row.note && (
                    <p className="mt-0.5 text-[15px] text-neutral-400">
                      {row.note}
                    </p>
                  )}
                </td>
                <td className={`${gitcmsCell} px-4 py-4 align-top leading-snug first:pl-6 last:pr-6 sm:first:pl-8 sm:last:pr-8`}>
                  <CellContent value={row.gitcms} />
                </td>
                <td className="px-4 py-4 align-top leading-snug first:pl-6 last:pr-6 sm:first:pl-8 sm:last:pr-8">
                  <CellContent value={row.competitor} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ─── Tradeoffs ─── */

// The blog covers' orange hue (`hues.orange` in src/lib/blog-cover/palette.ts):
// its first tint as the wash, its ground as the border, its accent as the marker.
export function Tradeoffs({ children }: { children: ReactNode }) {
  return (
    <div
      className={cn(
        'not-prose my-10 rounded-2xl border border-[#F5C795] bg-[#FDEBD8]/50 p-6 sm:p-8 md:p-10',
      )}
    >
      <p className="text-[22px] font-semibold tracking-[-0.02em] text-neutral-900">
        Honest tradeoffs
      </p>
      <div className={cn('mt-4 text-base leading-relaxed text-neutral-700', "[&>p]:mt-3.5 [&>p:first-child]:mt-0 [&>ul]:mt-3.5 [&>ul]:list-none [&>ul]:space-y-2.5 [&>ul]:pl-0 [&_li]:relative [&_li]:pl-6 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:text-[#E9720F] [&_li]:before:content-['△']")}>
        {children}
      </div>
    </div>
  )
}

/* ─── Pricing Compare ─── */

export function PricingCompare({
  gitcms,
  competitor,
  competitorName,
}: {
  // GitCMS's own price comes from positioning so every page stays in sync.
  gitcms: { note?: string }
  competitor: { free: string; paid: string; note?: string }
  competitorName: string
}) {
  return (
    <div className={cn(wideBlock, 'grid gap-4 md:grid-cols-2')}>
      <div className="rounded-2xl border border-neutral-900 bg-neutral-950 p-7 sm:p-10">
        <p className="text-[15px] font-semibold uppercase tracking-widest text-neutral-400">
          GitCMS
        </p>
        <p className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-white">
          {FREE_PLAN.headline}
        </p>
        <p className="mt-1.5 text-base text-neutral-400">
          {PRICE_SUMMARY}
        </p>
        {gitcms.note && (
          <p className="mt-3 text-[15px] text-neutral-500">{gitcms.note}</p>
        )}
      </div>
      <div className="rounded-2xl border border-neutral-200 bg-white p-7 sm:p-10">
        <p className="text-[15px] font-semibold uppercase tracking-widest text-neutral-500">
          {competitorName}
        </p>
        <p className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-neutral-900">
          {competitor.free}
        </p>
        <p className="mt-1.5 text-base text-neutral-500">{competitor.paid}</p>
        {competitor.note && (
          <p className="mt-3 text-[15px] text-neutral-400">{competitor.note}</p>
        )}
      </div>
    </div>
  )
}

/* ─── Ranked alternatives (alternatives guides) ─── */

/**
 * One entry in an alternatives guide's ranked list, using the whole column:
 * rank, mark and name on the left; the write-up, its two lists side by side,
 * then best-for, price and the head-to-head link on the right. The body is
 * ordinary Markdown, with `<Strengths>` and `<Limits>` around its two lists,
 * so the `.md` copy reads the same as the page.
 */
export function AlternativePick({
  rank,
  name,
  logo,
  bestFor,
  pricing,
  pick,
  compareHref,
  children,
}: {
  rank: number
  name: string
  logo?: string
  bestFor: string
  pricing: string
  /** Badge for the recommended entry, e.g. "Our pick for code-first teams". */
  pick?: string
  compareHref?: string
  children: ReactNode
}) {
  return (
    <section
      className={cn(
        'alternative-pick not-prose overflow-hidden rounded-2xl border bg-white',
        pick ? 'border-wash-line shadow-xl shadow-neutral-900/[0.05]' : 'border-neutral-200',
      )}
    >
      {/* The pick reads as a line across the card, not a badge squeezed into the rail. */}
      {pick && (
        <p className={cn('flex items-start gap-2 border-b border-wash-line/60 px-6 py-2.5 text-[13.5px] font-medium leading-snug text-brand sm:px-10', gitcmsColumn)}>
          <span className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-brand" />
          {pick}
        </p>
      )}
      <div className="grid gap-6 p-6 sm:p-10 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
      <div className="flex items-center gap-4 md:block">
        <span className="font-heading text-[40px] leading-none tabular-nums text-neutral-400 md:block">{String(rank).padStart(2, '0')}</span>
        <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-neutral-200 bg-white md:mt-5">
          {logo
            ? <img src={logo} alt="" className="size-7 object-contain" />
            : <span className="text-[17px] font-semibold text-neutral-500">{name.charAt(0)}</span>}
        </span>
        <div className="md:mt-4">
          <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-neutral-900">{name}</h3>
        </div>
      </div>
      <div className="min-w-0">
        <div className="grid gap-x-5 text-base leading-relaxed text-neutral-700 md:grid-cols-2 [&>*]:col-span-full md:[&>.pick-list]:col-span-1 [&_a]:font-medium [&_a]:text-neutral-900 [&_a]:underline [&_a]:underline-offset-2 [&_img]:my-5 [&_img]:w-full [&_img]:rounded-lg [&_img]:border [&_img]:border-neutral-200 [&>p]:mt-3 [&>p:first-child]:mt-0">
          {children}
        </div>
        <dl className="mt-6 grid gap-x-8 gap-y-4 border-t border-neutral-100 pt-5 text-[15px] sm:grid-cols-2">
          <div>
            <dt className="text-[12px] font-semibold uppercase tracking-widest text-neutral-400">Best for</dt>
            <dd className="mt-1 text-neutral-800">{bestFor}</dd>
          </div>
          <div>
            <dt className="text-[12px] font-semibold uppercase tracking-widest text-neutral-400">Pricing</dt>
            <dd className="mt-1 text-neutral-800">{pricing}</dd>
          </div>
        </dl>
        {compareHref && (
          <a href={compareHref} className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-4 py-2 text-[14.5px] font-medium text-neutral-900 hover:border-neutral-400">
            {/* GitCMS's own entry links to its head-to-head with the tool being replaced. */}
            {name === 'GitCMS' ? 'Read the head-to-head' : `GitCMS vs ${name}`} <span aria-hidden>→</span>
          </a>
        )}
      </div>
      </div>
    </section>
  )
}

function PickList({ title, tone, children }: { title: string; tone: 'strength' | 'limit'; children: ReactNode }) {
  return (
    <div className="pick-list mt-5 rounded-xl bg-neutral-50 p-5">
      <p className="text-[15px] font-semibold text-neutral-900">{title}</p>
      <div
        className={cn(
          'mt-3 text-[15px] leading-snug [&>ul]:list-none [&>ul]:space-y-2 [&>ul]:pl-0 [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:left-0',
          tone === 'strength'
            ? "[&_li]:before:text-emerald-600 [&_li]:before:content-['✓']"
            : "[&_li]:before:text-neutral-400 [&_li]:before:content-['–']",
        )}
      >
        {children}
      </div>
    </div>
  )
}

export function Strengths({ children }: { children: ReactNode }) {
  return <PickList title="What it does well" tone="strength">{children}</PickList>
}

export function Limits({ children }: { children: ReactNode }) {
  return <PickList title="Where it falls short" tone="limit">{children}</PickList>
}

/* ─── Component map for MDX ─── */

// Section headings link to themselves with a copy button, as on the blog and
// docs. Only the headings: Fumadocs' other defaults (tables, for one) would
// wrap the blocks these pages style themselves.
export const comparisonMdxComponents = {
  h2: defaultMdxComponents.h2,
  h3: defaultMdxComponents.h3,
  h4: defaultMdxComponents.h4,
  Verdict,
  VerdictGitCMS: Verdict.GitCMS,
  VerdictCompetitor: Verdict.Competitor,
  CaseStudy,
  FeatureTable,
  Tradeoffs,
  PricingCompare,
  AlternativePick,
  Strengths,
  Limits,
}
