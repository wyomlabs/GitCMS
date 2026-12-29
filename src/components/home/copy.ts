/**
 * The homepage’s words, shown by `src/pages/index.astro`.
 *
 * Written for startup teams and agencies who moved a site from WordPress,
 * Webflow or Framer to Astro, and lost the editor their team or clients used.
 */
import { CalendarDays, Check, PenLine } from 'lucide-react'
import { PLANS } from '@/lib/pricing-plans'
import { publishedTestimonials } from '@/lib/testimonials'

export type DemoName = 'editor' | 'site-data' | 'search' | 'review' | 'calendar'
export type VisualName = 'near-page-one' | 'publish-chart' | 'fields' | 'draft' | 'price' | 'comment' | 'schedule'

const testimonial = (id: string) => {
  const found = publishedTestimonials.find((item) => item.id === id)
  if (!found) throw new Error(`No approved testimonial: ${id}`)
  // Quotes are shown inside “ ”, so speech within them takes single marks.
  const inner = (text: string) => text.replaceAll('“', '‘').replaceAll('”', '’')
  return { ...found, highlight: inner(found.highlight), quote: inner(found.quote) }
}

const price = (key: 'team' | 'agency') => {
  const plan = PLANS.find((item) => item.key === key)
  if (!plan) throw new Error(`No ${key} plan`)
  return plan
}
const team = price('team')
const agency = price('agency')

/** The hero's three views of the product. The first is the page's own headline. */
export const HERO_TABS = [
  { key: 'edit', label: 'Edit', icon: PenLine, color: 'sky', demo: 'editor', title: ['You moved to Astro.', 'Your team needs an editor'], body: 'GitCMS is a visual CMS for sites in GitHub. Marketers and clients update pages without pinging a developer, and your content stays in your repo.' },
  { key: 'review', label: 'Review', icon: Check, color: 'pink', demo: 'review', title: ['Let them edit, and keep', 'the final publish button'], body: 'Turn on review for a site and edits wait until someone you trust to publish sends them live. You read each one right on the page, with comments beside it.' },
  { key: 'schedule', label: 'Schedule', icon: CalendarDays, color: 'purple', demo: 'calendar', title: ['Pick a time and it', 'publishes itself'], body: 'WordPress and Webflow had a publish date, and Astro doesn’t. Schedule a finished draft in GitCMS and it goes live at the time you picked.' },
] as const

/** What each customer did, taken from their approved quote. */
export const CUSTOMER_FACTS = [
  { ...testimonial('belleau'), fact: 'Runs three sites on GitCMS' },
  { ...testimonial('nicole'), fact: 'Moved from WordPress to Astro' },
  { ...testimonial('bhavik'), fact: 'Client runs their own Astro blog' },
  { ...testimonial('phil'), fact: 'Colleagues edit without Markdown' },
  { ...testimonial('sandra'), fact: 'A simpler editing process' },
] as const

/** One job per row: how it went in the old CMS, in Astro with only GitHub, and in GitCMS. The old CMS's column names a product when only that one has the feature (`content/products/`). */
export const BEFORE = {
  title: 'What changed when you moved to Astro',
  body: 'Astro gave you a faster site and code you own. It also took away the login your marketing team or client used every week.',
  columns: ['Your old CMS', 'Astro and GitHub', 'Astro and GitCMS'],
  rows: [
    { job: 'Fix a price', cells: ['Log in and change it', 'Ask a developer, wait for a pull request', 'Open the page and change it'] },
    { job: 'Swap a photo', cells: ['Upload it in the editor', 'Add the file to the repo and fix the path', 'Upload it in the editor'] },
    { job: 'Publish at 9 a.m.', cells: ['Pick a date in WordPress or Webflow', 'Someone merges at 9 a.m.', 'Pick a day and time'] },
    { job: 'Approve a change', cells: ['Submit for review in WordPress', 'Read a diff on GitHub', 'Read it on the page and approve'] },
    { job: 'Let a client in', cells: ['Send them a login', 'Get them a GitHub account', 'Send an invite link for Google sign-in'] },
    { job: 'Own the content', cells: ['It sits in the CMS’s database', 'Files in your repo', 'Files in your repo'] },
  ],
} as const

/** The two teams GitCMS is priced for. */
export const AUDIENCES = {
  title: 'Who we built it for',
  items: [
    { key: 'startups', color: 'lime', tab: 'Startups', title: 'Marketing ships without waiting on engineering', body: 'Your site is in Astro because your engineers wanted it there. Now a new headline waits behind product work. With GitCMS, marketing changes the page and engineering keeps the repo.', price: `$${team.monthlyPrice} a month per site, unlimited editors`, cta: { label: 'GitCMS for startups', href: '/for-startups/' } },
    { key: 'agencies', color: 'purple', tab: 'Agencies', title: 'Hand off the site without becoming support', body: 'Build in Astro, then give each client an editor for their own site. You see every client site in one workspace, and they stop emailing you to fix a phone number.', price: `$${agency.monthlyPrice} a month for ${agency.includedSites} client sites, then $${agency.extraSitePrice} each`, cta: { label: 'GitCMS for agencies', href: '/for-agencies/' } },
  ],
} as const

export const SECTIONS = {
  editor: {
    tab: 'Visual editor',
    title: 'An editor your marketer or client already knows how to use',
    body: 'It looks like a document with plain fields on top. They update the copy, swap a photo and hit save without ever opening GitHub.',
    cta: { label: 'See the visual editor', href: '/features/visual-editor/' },
    demo: 'site-data',
    cards: [
      { visual: 'price', title: 'Prices and hours are form fields', body: 'Data in JSON or YAML shows up as a plain form, so your team can change a phone number without touching code.' },
      { visual: 'comment', title: 'Comments sit on the text', body: 'Highlight a line and leave a note on it. Nobody has to send a screenshot with an arrow.' },
      { visual: 'schedule', title: 'Launches go out on time', body: 'Pick a day and time for a finished draft, and it goes live without anyone at a laptop.' },
    ],
  },
  approve: {
    tab: 'Reviews',
    title: 'A review step for the sites that need one',
    body: 'Turn review on for the client who worries you, and leave it off for the team you trust. Here’s how one price change goes through when it’s on.',
    cta: { label: 'How reviews work', href: '/features/editorial-workflow/' },
    demo: 'review',
    steps: [
      { title: 'Jess changes the price', body: 'She opens the pricing page, types $249 and sends it for review.' },
      { title: 'You see what changed', body: 'The old line is struck through and the new one is highlighted, right on the page.' },
      { title: 'You ask a question', body: 'Leave a comment on the line, or tweak it yourself.' },
      { title: 'You approve and publish', body: 'It goes live and saves to your GitHub history, so you can undo it anytime.' },
    ],
  },
  next: {
    tab: 'What’s next',
    title: 'Figure out what to update next',
    body: 'Connect Google Search Console and Bing to see what each page shows up for. When a page needs attention, ask Claude or ChatGPT to draft it using the account you already pay for.',
    cta: { label: 'How search data works', href: '/features/seo/' },
    second: { label: 'How AI agents work', href: '/agents/' },
    demo: 'search',
    cards: [
      { visual: 'near-page-one', title: 'Find pages close to page one', body: 'GitCMS flags pages that sit just off the top results, so you don’t have to hunt for them in Search Console.' },
      { visual: 'fields', title: 'Let your agent draft the update', body: 'Claude, ChatGPT and Cursor fill in the same fields your team uses.' },
      { visual: 'publish-chart', title: 'Look back after you publish', body: 'GitCMS marks each publish on your clicks chart, so you can see what happened after.' },
    ],
  },
  integrations: {
    tab: 'Works with',
    title: 'Built for Astro, works with the rest',
    body: 'GitCMS reads your Astro content collections. It also works with Next.js, Hugo and other sites built from files in GitHub, wherever you host them.',
    cta: { label: 'GitCMS for Astro', href: '/git-based-cms-for-astro/' },
  },
  customers: {
    tab: 'Customers',
    title: 'How agencies and teams run sites on GitCMS',
    lead: testimonial('bhavik'),
    more: [testimonial('belleau'), testimonial('nicole'), testimonial('phil')],
  },
  setup: {
    tab: 'Setup',
    title: 'Connect your repo with one prompt',
    body: 'Paste our setup prompt into Claude Code, Codex or Cursor. It reads the content folders already in your repo and configures the editor for your team. Your files stay right where they are.',
    secondary: { label: 'Read the Astro guide', href: '/docs/getting-started/frameworks/astro/' },
    quote: testimonial('nicole'),
    quoteText: 'Installation was easy, and the visual editor makes managing Markdown content simple.',
  },
} as const

export const PRICING_COPY = {
  title: [`$${team.monthlyPrice} for a team site`, `$${agency.monthlyPrice} for ${agency.includedSites} client sites`],
  body: 'Both are billed monthly with unlimited editors, and Solo costs less if you’re running a site on your own. Reviewers and viewers are free on every plan.',
} as const

export const FAQ_TITLE = ['What teams ask', 'before they start']
export const FAQS_BEFORE = [
  { question: 'We’re still on WordPress, Webflow or Framer. Will GitCMS move our site?', answer: 'No. You or your coding agent build the Astro site and bring the content over as files first. GitCMS comes in once your site is in a GitHub repo.' },
  { question: 'Our site is already in Astro. Do we have to move the content?', answer: 'No. GitCMS reads the Markdown, MDX, JSON and YAML files already in your repo. Connect it, pick your content folders, and your pages show up.' },
  { question: 'Can a client or marketer break the site?', answer: 'They can only edit text, images and fields, and the editor never touches your components or layout. If you want to check their work first, turn on review for that site.' },
  { question: 'Do they need GitHub accounts?', answer: 'No. You send them an invite link and they sign in with Google. Everything they save goes to your GitHub repo.' },
  { question: 'Can we keep every client site in one account?', answer: 'Yes. Each site has its own content and review settings, and you choose which sites each client can open.' },
  { question: 'Can an AI agent publish without asking us?', answer: 'That’s up to you, site by site. Require approval, and nothing an agent writes goes live until someone approves it. With review on but approval optional, an agent can publish only if your account can, and GitCMS tells it to ask you first. If a site publishes directly, an agent’s edits can go live as soon as they’re saved.' },
  { question: 'Can we try it before paying?', answer: 'Yes. Preview is $0 and opens your own repo in the editor. It’s read-only, so you’ll need a paid plan to save or publish.' },
  { question: 'What happens if we cancel?', answer: 'Your site keeps running. All your content stays as files in your GitHub repo, along with the full edit history.' },
] as const

export const CLOSING = {
  title: ['See your own site', 'in the editor'],
  body: 'Paste a public GitHub repo link and your pages open in GitCMS. Preview is $0 and read-only.',
} as const
