/**
 * Positioning review: three versions of the copy that carries the story
 * (hero, section headings, the three audiences, pricing, closing call), so
 * they can be compared on the real pages with the switcher in the corner.
 *
 * Temporary. Once one is chosen: set `DEFAULT_VARIANT` to it and
 * `POSITIONING_REVIEW` to false. Pages then render only that version as plain
 * text, with no switcher and no extra markup. After that, fold the chosen
 * strings into `src/data/*.json` and delete this file.
 */

/**
 * While true, every version is in the HTML, two of them hidden. Fine on a
 * branch preview (canonicals still point at gitcms.dev); never merge to main
 * with this on.
 */
export const POSITIONING_REVIEW = true

export const VARIANT_IDS = ['a', 'b', 'c'] as const
export type VariantId = (typeof VARIANT_IDS)[number]

/** What renders before the switcher has run, and the only version once review is off. */
export const DEFAULT_VARIANT: VariantId = 'a'

export interface VariantInfo {
  id: VariantId
  name: string
  /** Who argued for it. */
  source: string
  /** The idea in one line. */
  idea: string
  /** The canonical definition this version would use. */
  definition: string
}

export const VARIANTS: ReadonlyArray<VariantInfo> = [
  {
    id: 'a',
    name: 'Run and grow',
    source: 'Claude',
    idea: 'Build, run, grow. The current hero stays; search data is the reason to keep paying; agencies run client sites as a monthly service.',
    // The founder's pick: A's copy with the agent-first definition first written for C.
    definition: 'GitCMS is the agent-first CMS for custom-coded and AI-built websites. It gives your team, your clients, and AI agents one place to plan, edit, review, and publish website changes, guided by your own search data, while everything stays in your site’s repository.',
  },
  {
    id: 'b',
    name: 'Keep it publishing',
    source: 'Gemini',
    idea: 'A publishing workspace on top of your repository. Growth is the outcome, never the headline; agencies hear handoff.',
    definition: 'GitCMS is the CMS that lets teams, clients, and AI agents edit, review, schedule, and improve custom-coded and AI-built websites using real search data, with every file kept in Git.',
  },
  {
    id: 'c',
    name: 'Agent-first',
    source: 'Combined',
    idea: 'The agent-first way to run and grow a coded site: the agent hook from A, the publishing verb from B, and the move from Webflow, Framer and WordPress to code as the backdrop.',
    definition: 'GitCMS is the agent-first CMS for custom-coded and AI-built websites. It gives your team, your clients, and AI agents one place to plan, edit, review, and publish website changes, guided by your own search data, while everything stays in your site’s repository.',
  },
]

type Versions = Readonly<Record<VariantId, string>>

/** Every string that differs between versions. Anything not here is the same in all three. */
export const copy = {
  // Homepage hero
  'hero.headline': {
    a: 'Your agent built the site.',
    b: 'You built the site in code.',
    c: 'Your agent built the site.',
  },
  'hero.headlineMuted': {
    a: 'Now your team can run and grow it.',
    b: 'Now keep it publishing.',
    c: 'Now keep it publishing.',
  },
  'hero.subhead': {
    a: 'Building a site in code is cheap now. Running and growing it isn’t. GitCMS gives your team, clients and AI agents one place to edit, review and schedule changes, with your Google and Bing search data showing what to publish next.',
    b: 'GitCMS is the CMS for custom-coded and AI-built websites. Edit visually, schedule releases on a calendar, review AI agent drafts, and act on Google and Bing search data while every file stays in Git.',
    c: 'GitCMS is the agent-first CMS for custom-coded websites. Your team, clients and AI agents edit, review and schedule changes in one place, and your Google and Bing search data shows what to publish next. Every file stays in Git.',
  },
  'hero.subline': {
    a: 'Preview on your own site · No migration · Works with your framework and host',
    b: 'No migration · No content database · Works with your framework and host',
    c: 'Preview on your own site · No migration · Works with Astro, Next.js and your host',
  },
  'hero.cta': {
    a: 'Connect your site',
    b: 'Preview your site',
    c: 'Preview your site',
  },

  // The story section under "How it works"
  'story.title': {
    a: 'Agents build the site. Someone still has to run it, and grow it.',
    b: 'Shipping the site is Day One. Everything after it is Day Two.',
    c: 'Everyone ships in code now. Running the site is what’s left.',
  },
  'story.description': {
    a: 'Launch takes an afternoon. Then come the edits, the reviews, and the pages search is asking for. None of them should need your codebase, or you.',
    b: 'Copy goes stale because every edit needs a developer. Clients email screenshots for five-minute changes. Search Console sits in an unopened tab. Code alone handles none of it.',
    c: 'Designers who built in Webflow and Framer, agencies who built in WordPress, and startup teams now ship in Astro and Next.js, because an agent can build the idea. What code doesn’t give them is an admin: a place to edit, review, plan and publish.',
  },

  // Product tour
  'loop.title': {
    a: 'One loop, every week',
    b: 'One workspace, from idea to scheduled publish',
    c: 'People and agents, one loop',
  },
  'loop.description': {
    a: 'Search data shows what to write. People and agents draft it. Someone reviews it. It publishes on the day you planned.',
    b: 'Plan, edit, review, schedule and improve pages from real search data, with every publish landing as a commit.',
    c: 'Search data shows what to work on. Agents draft it with your skills and your voice. A person reviews it on a real preview. It publishes on the day you planned.',
  },

  // Search data
  'seo.title': {
    a: 'Know what to publish next',
    b: 'Real search data, right beside the page you are editing',
    c: 'Your search data decides what’s next',
  },
  'seo.description': {
    a: 'Connect Google Search Console and Bing Webmaster Tools. GitCMS marks the pages near page one, the ones losing clicks and the questions people search, and turns the ones you pick into ideas on your board.',
    b: 'Connect Google Search Console and Bing Webmaster Tools, or send a handoff link to a client who owns the account. GitCMS surfaces pages near page one, top-10 pages with low click-through, pages losing clicks, competing pages, missing topics and the questions people search for. Send the ones worth doing straight to your content board.',
    c: 'Connect Google Search Console and Bing Webmaster Tools, or let a client connect theirs. GitCMS marks pages near page one, pages losing clicks and the questions people search, and your agent reads the same list to draft the fix.',
  },

  // Calendar and scheduled publishing
  'calendar.title': {
    a: 'Plan the month, schedule the publish',
    b: 'Plan the month. Schedule exact releases without losing review control.',
    c: 'Plan the month. Publish on schedule.',
  },
  'calendar.description': {
    a: 'Give ideas and drafts a date on the calendar. Schedule a reviewed change to go live at a time you choose, and see what’s due on each site’s Home.',
    b: 'Drag unplanned ideas onto target days. Schedule a reviewed draft for an exact date, time and time zone. GitCMS pins that version: if anyone edits the draft later, the schedule pauses until you confirm it again.',
    c: 'People and agents put work on the calendar. A person schedules the reviewed version to go live, and the schedule pauses if the draft changes afterwards.',
  },

  // The three audiences
  'icp.title': {
    a: 'One workflow, three ways to use it',
    b: 'Built for the way your site is run',
    c: 'One loop for you, your team, or every client',
  },
  'icp.description': {
    a: 'The same loop for one person, one team, or every client you run.',
    b: 'Every paid plan has the same features. What differs is why publishing breaks for you.',
    c: 'Every plan has every feature. They differ in how many people edit and how many sites you run.',
  },
  'icp.solo.headline': {
    a: 'Get found while you build the product',
    b: 'Keep your blog, docs, and changelog publishing while you build the product',
    c: 'Keep publishing while you build the product',
  },
  'icp.solo.body': {
    a: 'Your search data picks the next post, your agent drafts it, and you approve it. The blog, docs and changelog stop being the thing you skip.',
    b: 'When you are the whole team, writing is the first thing to slip, and Search Console stays closed for months. GitCMS pulls Google and Bing opportunities into your content board and lets your agent draft while you review and schedule.',
    c: 'Search data picks the next post, your agent drafts it, and you approve it. Your blog, docs and changelog stop being the thing you skip.',
  },
  'icp.startup.headline': {
    a: 'Marketing ships without an engineering ticket',
    b: 'Stop running your marketing site through an engineering queue',
    c: 'Take the website out of the engineering queue',
  },
  'icp.startup.body': {
    a: 'Marketing plans the calendar, edits visually and reviews what agents draft. Engineering only sees real code changes.',
    b: 'Marketing, founders and connected agents get one visual editor, content calendar and approval flow on top of your existing repo. Search data sits beside each page, and engineering stays on the product.',
    c: 'Marketers and designers plan the calendar, edit visually and review what agents draft. Engineering only sees real code changes.',
  },
  'icp.agency.kicker': {
    a: 'The WordPress admin your clients miss, on the Astro or Next.js site your agent built.',
    b: 'The publishing admin WordPress gave you, built for Astro, Next.js, and AI-built sites that stay code.',
    c: 'wp-admin for websites built in code.',
  },
  'icp.agency.headline': {
    a: 'Run every client site as a monthly service',
    b: 'Hand off custom-coded client sites without becoming their copy editor',
    c: 'Run every client site after launch',
  },
  'icp.agency.body': {
    a: 'Clients edit and approve for free. You see every site, review and agent in one workspace, and bring each client the search opportunities worth acting on.',
    b: 'Every client site in one workspace with per-site access, pinned change requests, scheduled publishing and client-linked search insights. Clients get a simple visual editor, and you keep review control.',
    c: 'Clients edit and approve for free. You keep one workspace for every site, review what clients and agents change, and bring each client the search opportunities worth acting on.',
  },

  // Plan taglines in the pricing table
  'plan.solo': {
    a: 'For solo builders',
    b: 'One editor, every feature. Built for solo builders.',
    c: 'One editor, every feature. For solo builders.',
  },
  'plan.team': {
    a: 'For startup teams',
    b: 'Unlimited editors per site. Built for startup teams.',
    c: 'Unlimited editors per site. For startup teams.',
  },
  'plan.agency': {
    a: 'For agencies and their clients',
    b: 'Five client sites included, unlimited editors. Built for agencies.',
    c: 'Five client sites included. For agencies and studios.',
  },

  // Pricing heading, on the homepage and /pricing/
  'pricing.title': {
    a: 'One price per site. Reviewers and clients are free.',
    b: 'Flat per-site pricing. Reviewers and clients are always free.',
    c: 'Flat per-site pricing. Reviewers and clients are always free.',
  },
  'pricing.description': {
    a: 'Every paid plan has every feature. Bring your own AI; we don’t resell credits. If you cancel, your site and its content don’t change: they were always files in your repository.',
    b: 'Your site stays in your repository on your own hosting, so you pay for the workspace, never for traffic or bandwidth.',
    c: 'Every paid plan has every feature. Bring your own agent; we don’t sell AI credits. Cancel anytime: your site and its content stay in your repository.',
  },

  // Closing call to action
  'cta.title': {
    a: 'Run and grow the site your agent built',
    b: 'Keep your site in code. Run your content in GitCMS.',
    c: 'Your agent built it. Keep it publishing.',
  },
  'cta.description': {
    a: 'Connect the repository behind your site. Nothing is migrated, and nothing about your stack changes.',
    b: 'Connect your repository and see your own site in the editor. No migration, no content database.',
    c: 'Connect the repository behind your site and see it in GitCMS. Nothing is migrated, and nothing about your stack changes.',
  },

  // /for-agencies/, /for-startups/ and /for-solo-builders/ page openings
  'usecase.agencies.title': {
    a: 'Run every client site after launch, without WordPress',
    b: 'Hand off custom-coded client sites without becoming their copy editor',
    c: 'Run every client site after launch, without WordPress',
  },
  'usecase.agencies.description': {
    a: 'Your agent builds a custom client site in a day. GitCMS is what you run it with afterwards: a safe editor for each client, one workspace for every site, and the search data to bring each client their next improvement.',
    b: 'Coding agents let your studio ship a custom Astro or Next.js site in a day, but without a real admin you either eat unpaid edit requests or go back to patching WordPress. GitCMS puts every client site in one workspace with per-site access, pinned change requests, scheduled publishing, and client-linked Google and Bing search insights.',
    c: 'Your agent builds a custom client site in a day, whether you came from WordPress, Webflow or Framer. GitCMS is what you run it with afterwards: a safe editor for each client, one workspace for every site, and the search data to bring each client their next improvement.',
  },
  'usecase.startups.title': {
    a: 'Your website is code. Changing it shouldn’t need an engineer.',
    b: 'Stop running your marketing site through an engineering queue',
    c: 'Your website is code. Changing it shouldn’t need an engineer.',
  },
  'usecase.startups.description': {
    a: 'Marketing plans the calendar, edits visually and publishes on schedule. Agents draft through the same review. Search data from Google and Bing shows which pages to work on next.',
    b: 'Keeping your site in code gives you speed and one design system, until every copy update needs a ticket and AI agents start editing twenty pages without review. GitCMS gives marketing, founders, and connected agents one visual editor, content calendar, and approval flow on top of your existing repo.',
    c: 'Marketers and designers plan the calendar, edit visually and publish on schedule. Agents draft through the same review, and search data from Google and Bing shows which pages to work on next.',
  },
  'usecase.solo-builders.title': {
    a: 'People find your product through what you publish. Keep publishing.',
    b: 'Keep your blog, docs, and changelog publishing while you build the product',
    c: 'People find your product through what you publish. Keep publishing.',
  },
  'usecase.solo-builders.description': {
    a: 'Search results and AI answers send people to your posts, docs and changelog. GitCMS puts your search data, your agent and a content calendar on top of your repository, so content stops being the thing you skip.',
    b: 'When you are the whole team, writing is the first thing to slip, and Search Console stays closed for months. GitCMS sits on top of your repository, pulls Google and Bing opportunities into your content board, and lets your AI agent draft while you review and schedule releases on a calendar.',
    c: 'Search results and AI answers send people to your posts, docs and changelog. GitCMS puts your search data, your agent and a content calendar on top of your repository, so content stops being the thing you skip.',
  },
} as const satisfies Record<string, Versions>

export type CopyKey = keyof typeof copy

export function isCopyKey(key: string): key is CopyKey {
  return Object.hasOwn(copy, key)
}

/** A string in the version pages render when review is off. */
export function defaultCopy(key: CopyKey): string {
  return copy[key][DEFAULT_VARIANT]
}
