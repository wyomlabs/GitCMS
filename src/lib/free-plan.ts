/**
 * GitCMS's no-cost plan as the site describes it: Free (edit one site with
 * one editor) or Preview (look around, read only), the same switch as the
 * app's FREE_PLAN_MODE. Set PUBLIC_FREE_PLAN_MODE=preview in the build
 * environment (Cloudflare Workers Builds) and rebuild to switch; unset is
 * Free. Keep it equal to the app's setting. Pages in `content/` are written to
 * be true in both modes, so only what this module feeds changes.
 */
export type FreePlanMode = 'free' | 'preview'

export const FREE_PLAN_MODE: FreePlanMode = import.meta.env.PUBLIC_FREE_PLAN_MODE === 'preview' ? 'preview' : 'free'

type Cell = string | boolean

interface FreePlanCopy {
  name: string
  tagline: string
  /** The no-cost column's button. */
  cta: string
  /** The GitCMS column's headline in comparison blocks. */
  headline: string
  priceSummary: string
  pricingDescription: string
  pricingMetaDescription: string
  ctaTitle: string
  ctaDescription: string
  glossaryCtaDescription: string
  /** Under the pricing table. */
  footnote: string
  /** The no-cost column's cell for each pricing row, by row label. */
  cells: Readonly<Record<string, Cell>>
  /** FAQ answers that depend on the plan, by question; a question key maps to its replacement question when it changes. */
  faqs: Readonly<Record<string, { question?: string; answer: string }>>
}

const PAID = 'Paid plans add MCP for AI agents, SEO checks, search insights, scheduling and more people: $15 per site a month for one person, $29 per site for a team, or $79 a month for five client sites. Reviewers and viewers are free on every paid plan, and you can cancel anytime. Every paid plan starts with a 7-day free trial.'
const TRIAL = 'Choose a paid plan and add a card at checkout. Everything in the plan is on right away, and nothing is charged for 7 days. Cancel from Billing before the trial ends and you won’t be charged; otherwise the plan carries on and billing starts. There’s one trial per customer.'

const COPY: Readonly<Record<FreePlanMode, FreePlanCopy>> = {
  free: {
    name: 'Free',
    tagline: 'One site, one editor',
    cta: 'Start free',
    headline: 'Free for one site',
    priceSummary: 'Free for one site; paid plans from $15 per site a month, $79 a month for 5 client sites; 7-day free trial',
    pricingDescription: 'Free for one site and one editor. Every paid plan has every feature: your whole team edits for one price, reviewers are free, and your AI runs on the account you already pay for.',
    pricingMetaDescription: 'Free for one site and one editor, with a 7-day free trial of every paid feature. Paid plans from $15 per site a month; $79 a month covers five client sites. Reviewers and viewers never add to the bill.',
    ctaTitle: 'Start free on your own site.',
    ctaDescription: 'Connect your repository and edit one site free, no credit card required. Every paid plan starts with a 7-day free trial. Nothing is migrated, and nothing changes in your repository until you save.',
    glossaryCtaDescription: 'Connect your repository and edit one site free, no credit card required, or try any paid plan free for 7 days.',
    footnote: 'New customers get a 7-day free trial on any paid plan: add a card at checkout, and you’re charged only if you keep the plan past the trial. Free needs no card.',
    cells: {
      'Sites': '1',
      'People who edit': '1',
      'Visual editor and media': true,
      'Save and publish': true,
      'Content board': true,
      'AI agents over MCP': false,
      'SEO checks before publish': false,
    },
    faqs: {
      'How much does GitCMS cost?': { answer: `The Free plan covers one site and one editor, with the visual editor and publishing. ${PAID}` },
      'What can I do on the Free plan?': { answer: 'Run one site with one editor: connect your repository, use the visual editor, save and publish. MCP for AI agents, SEO checks, Search Console and Bing insights, scheduled publishing, more sites and more people (extra editors, reviewers and viewers) need a paid plan.' },
      'How does the 7-day free trial work?': { answer: `${TRIAL} If you cancel, the workspace falls back to Free: one site and one editor stay writable, and the rest becomes read-only. Nothing is deleted. Rather not add a card? The Free plan needs none.` },
      'Can I cancel?': { answer: 'Anytime, from Billing. Your plan stays active until the end of the month you paid for. After that the workspace falls back to Free: one site and one editor stay writable, and the rest becomes read-only until you subscribe again. Your website and its content are untouched, because they were always files in your repository.' },
    },
  },
  preview: {
    name: 'Preview',
    tagline: 'Look around your own site',
    cta: 'Preview your site',
    headline: 'Free to try',
    priceSummary: 'Free to try on your own site; paid plans from $15 per site a month, $79 a month for 5 client sites; 7-day free trial',
    pricingDescription: 'Look around your own site free. Every paid plan has every feature: your whole team edits for one price, reviewers are free, and your AI runs on the account you already pay for.',
    pricingMetaDescription: 'Preview GitCMS on your own site free, and try any paid plan free for 7 days. Paid plans from $15 per site a month; $79 a month covers five client sites. Reviewers and viewers never add to the bill.',
    ctaTitle: 'Try it on your own site.',
    ctaDescription: 'Connect your repository and look around your site in GitCMS free, no credit card required. Saving and publishing start with any paid plan, and every paid plan starts with a 7-day free trial.',
    glossaryCtaDescription: 'Connect your repository and preview your site in GitCMS free, or try any paid plan free for 7 days.',
    footnote: 'New customers get a 7-day free trial on any paid plan: add a card at checkout, and you’re charged only if you keep the plan past the trial. Preview needs no card.',
    cells: {
      'Sites': 'Read-only',
      'People who edit': '—',
      'Visual editor and media': 'View only',
      'Save and publish': false,
      'Content board': false,
      'AI agents over MCP': 'Read only',
      'SEO checks before publish': true,
    },
    faqs: {
      'How much does GitCMS cost?': { answer: `Preview is free: connect your repository and look around your own site in GitCMS, read only. ${PAID}` },
      'What can I do on the Free plan?': { question: 'What can I do in Preview?', answer: 'Connect your repository and look around your own site in GitCMS: the visual editor, your collections and SEO checks, read only. Saving and publishing, more people, AI agents that change content, Search Console and Bing insights and scheduled publishing need a paid plan, and every paid plan starts with a 7-day free trial.' },
      'How does the 7-day free trial work?': { answer: `${TRIAL} If you cancel, the workspace goes back to Preview: your sites stay in GitCMS read only, and nothing is deleted.` },
      'Can I cancel?': { answer: 'Anytime, from Billing. Your plan stays active until the end of the month you paid for. After that the workspace goes back to Preview, read only, until you subscribe again. Your website and its content are untouched, because they were always files in your repository.' },
    },
  },
}

export const FREE_PLAN: FreePlanCopy = COPY[FREE_PLAN_MODE]

/** FAQ entries with the plan-dependent answers for the mode in force (the stored copy describes Free). */
export function withFreePlanFaqs<Faq extends { question: string; answer: string }>(faqs: ReadonlyArray<Faq>): ReadonlyArray<Faq> {
  return faqs.map((faq) => {
    const change = FREE_PLAN.faqs[faq.question]
    return change ? { ...faq, question: change.question ?? faq.question, answer: change.answer } : faq
  })
}
