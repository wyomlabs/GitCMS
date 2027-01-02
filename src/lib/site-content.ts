// Copy for the homepage and its demo mockups. Editorial copy lives in
// `src/data/homepage.json` and `src/data/positioning.json` (GitCMS Site Data);
// interactive mockup fixtures stay in TypeScript.
// B and C (pages/redesign/_b, _c) still read a few of these until deleted.
import homepageData from '@/data/homepage.json'
import { FREE_PLAN, withFreePlanFaqs } from '@/lib/free-plan'
import { EYEBROW_CATEGORY } from '@/lib/positioning'
import { PLANS } from '@/lib/pricing-plans'

export const CATEGORY = EYEBROW_CATEGORY

export const HERO_COPY = homepageData.hero

export const SUBHEAD: string = homepageData.hero.subhead

export const PROOF_POINTS: ReadonlyArray<string> = homepageData.proofPoints.map(
  (item) => item.label,
)

export const DAY_TWO_REQUESTS = [
  { who: 'Marketing', avatar: 'M', tone: 'amber', ask: 'Update pricing for Q4' },
  { who: 'Client', avatar: 'C', tone: 'sky', ask: 'Swap the hero photo' },
  { who: 'Founder', avatar: 'F', tone: 'emerald', ask: 'Publish the case study' },
  { who: 'Claude', avatar: 'agent', tone: 'orange', ask: 'Refresh 20 location pages' },
] as const

export const PILLARS: ReadonlyArray<{ title: string; body: string }> = homepageData.pillars

export const WORDPRESS_SWAP: ReadonlyArray<{ kept: string; left: string }> =
  homepageData.wordpressSwap

/**
 * Demo data for the SEO mocks, in the app's own words: the Page tab in the
 * editor's side panel and the site's SEO page (opportunities grouped by page).
 * Opportunity labels are the app's badge labels.
 */
export const PAGE_SEARCHES = [
  { query: 'emergency roof repair austin', clicks: 412, impressions: '8.1k', position: '3.2' },
  { query: 'roof leak repair near me', clicks: 96, impressions: '2.2k', position: '5.1' },
  { query: '24 hour roofer austin', clicks: 31, impressions: '1.4k', position: '8.7' },
] as const

export const PAGE_STATS = [
  { label: 'Clicks', value: '539', change: '+38' },
  { label: 'Impressions', value: '11.7k', change: '+1.2k' },
  { label: 'Click-through', value: '4.6%', change: '+0.4 pts' },
  { label: 'Average position', value: '4.1', change: '+0.6' },
] as const

export const SEO_OPPORTUNITY_FILTERS = [
  ['All', 5],
  ['Near page one', 2],
  ['Few clicks', 1],
  ['Question', 1],
  ['No page', 1],
] as const

export const SEO_OPPORTUNITIES = [
  {
    page: 'Metal roof cost guide',
    path: '/blog/metal-roof-cost/',
    rows: [
      { query: 'metal roof cost texas', problem: 'Near page one', position: '11.4', impressions: '5,900', clicks: '21' },
      { query: 'The whole page', problem: 'Few clicks', position: '6.2', impressions: '3,100', clicks: '18' },
    ],
  },
  {
    page: 'Emergency roof repair',
    path: '/services/emergency-roof-repair/',
    rows: [
      { query: '24 hour roofer austin', problem: 'Near page one', position: '8.7', impressions: '1,400', clicks: '31' },
      { query: 'how fast can a roof be repaired', problem: 'Question', position: '12.3', impressions: '640', clicks: '4' },
    ],
  },
  {
    page: 'New page: “roof insurance claim texas”',
    path: '',
    rows: [
      { query: 'roof insurance claim texas', problem: 'No page', position: '14.8', impressions: '2,300', clicks: '6' },
    ],
  },
] as const

export const FLEET = [
  { site: 'acme-roofing.com', status: 'Live', note: 'Client editing', tone: 'emerald' },
  { site: 'northstar.dental', status: 'Review', note: '2 changes waiting', tone: 'violet' },
  { site: 'paperco.studio', status: 'Live', note: 'Claude connected', tone: 'emerald' },
  { site: 'linearlabs.dev', status: 'Draft', note: 'Pricing page update', tone: 'sky' },
  { site: 'harborcafe.co', status: 'Live', note: 'Updated 2h ago', tone: 'emerald' },
] as const

export const AGENTS = [
  { name: 'Claude', logo: '/ai-logos/claude-orange.svg' },
  { name: 'ChatGPT', logo: '/ai-logos/openai-bw.svg' },
  { name: 'Codex', logo: '/brand-logos/openai.svg' },
  { name: 'Cursor', logo: '/ai-logos/cursor.svg' },
  { name: 'OpenCode', logo: '/ai-logos/opencode.svg' },
  { name: 'Gemini', logo: '/ai-logos/gemini.svg' },
] as const

export const FRAMEWORKS = [
  { name: 'Astro', logo: '/ssg-logos/astro.svg' },
  { name: 'Next.js', logo: '/ssg-logos/nextjs.svg' },
  { name: 'Nuxt', logo: '/ssg-logos/nuxtjs.svg' },
  { name: 'SvelteKit', logo: '/ssg-logos/svelte.svg' },
  { name: 'Hugo', logo: '/ssg-logos/hugo.svg' },
  { name: 'Eleventy', logo: '/ssg-logos/eleventy.svg' },
  { name: 'Docusaurus', logo: '/ssg-logos/docusaurus.svg' },
  { name: 'TanStack Start', logo: '/ssg-logos/tanstack-start.svg' },
] as const

type PlanCell = string | boolean

export const PRICING_PLANS = PLANS

/** What each plan has, as the product's plan catalog says: Free is one site, one editor and the web editor; every paid plan adds every other feature and differs in sites and in who edits. */
const PAID_ROWS: ReadonlyArray<{ label: string; cells: readonly [PlanCell, PlanCell, PlanCell, PlanCell] }> = [
  { label: 'Sites', cells: ['1', '$15 each', '$29 each', '5 included, then $10 each'] },
  { label: 'People who edit', cells: ['1', '1', 'Unlimited', 'Unlimited'] },
  { label: 'Reviewers and viewers', cells: [false, 'Free', 'Free', 'Free'] },
  { label: 'Visual editor and media', cells: [true, true, true, true] },
  { label: 'Save and publish', cells: [true, true, true, true] },
  { label: 'Content board', cells: [true, true, true, true] },
  { label: 'Reviews with teammates and clients', cells: [false, true, true, true] },
  { label: 'Change requests (alpha)', cells: [false, true, true, true] },
  { label: 'Scheduled publishing', cells: [false, true, true, true] },
  { label: 'AI agents over MCP', cells: [false, true, true, true] },
  { label: 'SEO checks before publish', cells: [false, true, true, true] },
  { label: 'Search Console and Bing insights', cells: [false, true, true, true] },
]

/** The rows, with the no-cost column as the mode in force says it (Free or Preview, `free-plan.ts`). */
export const PRICING_ROWS: ReadonlyArray<{ label: string; cells: readonly [PlanCell, PlanCell, PlanCell, PlanCell] }> = PAID_ROWS.map((row) => {
  const noCost = FREE_PLAN.cells[row.label]
  return noCost === undefined ? row : { ...row, cells: [noCost, row.cells[1], row.cells[2], row.cells[3]] as const }
})

// The stored FAQ copy (GitCMS Site Data) describes Free; Preview's answers replace the plan-dependent ones.
export const FAQS: ReadonlyArray<{ question: string; answer: string }> = withFreePlanFaqs(homepageData.faqs)

/** Questions the pricing page answers. */
export const PRICING_FAQS: ReadonlyArray<{ question: string; answer: string }> = withFreePlanFaqs(homepageData.pricingFaqs)
