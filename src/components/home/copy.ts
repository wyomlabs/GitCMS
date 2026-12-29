/**
 * The homepage’s words, shown by `src/pages/index.astro`.
 *
 * Written for developers and agencies running coded sites in GitHub whose
 * teams or clients need a visual editor.
 */
import { CalendarDays, Check, PenLine, Search, Sparkles } from 'lucide-react'
import { publishedTestimonials } from '@/lib/testimonials'

export type DemoName = 'editor' | 'site-data' | 'search' | 'growth' | 'agent' | 'review' | 'calendar'
export type VisualName = 'near-page-one' | 'no-page' | 'publish-chart' | 'fields' | 'rules' | 'draft' | 'price' | 'comment' | 'schedule'

const testimonial = (id: string) => {
  const found = publishedTestimonials.find((item) => item.id === id)
  if (!found) throw new Error(`No approved testimonial: ${id}`)
  // Quotes are shown inside “ ”, so speech within them takes single marks.
  const inner = (text: string) => text.replaceAll('“', '‘').replaceAll('”', '’')
  return { ...found, highlight: inner(found.highlight), quote: inner(found.quote) }
}

/** The hero's five views of the product. The first is the page's own headline. */
export const HERO_TABS = [
  { key: 'edit', label: 'Visual editor', icon: PenLine, color: 'sky', demo: 'editor', title: ['A visual CMS for sites', 'that live in GitHub'], body: 'Let your marketing team or clients update pages without touching GitHub. Your content stays in your repo, and you can connect Claude or ChatGPT to help draft new posts.' },
  { key: 'search', label: 'Search data', icon: Search, color: 'yellow', demo: 'growth', title: ['See which pages', 'need an update'], body: 'Connect Google Search Console and Bing so every page shows its own search numbers. GitCMS flags pages near page one and marks every publish on your clicks chart.' },
  { key: 'agents', label: 'AI agents', icon: Sparkles, color: 'lime', demo: 'agent', title: ['Ask Claude or ChatGPT', 'to draft your updates'], body: 'Plug in the ChatGPT, Claude or Cursor account you already pay for. Ask it to write a post or update a page, and you can edit the result right inside GitCMS.' },
  { key: 'review', label: 'Reviews', icon: Check, color: 'pink', demo: 'review', title: ['Review drafts before', 'anything goes live'], body: 'Need a safety net on a client or marketing site? Turn on required review for that site, and no edit goes live until you look it over and hit approve.' },
  { key: 'calendar', label: 'Calendar', icon: CalendarDays, color: 'purple', demo: 'calendar', title: ['Plan your posts and', 'publish on schedule'], body: 'Put upcoming posts on a calendar and pick the date and time you want finished drafts to publish. You don’t need to be at your laptop for a morning launch.' },
] as const

/** What each customer did, taken from their approved quote. */
export const CUSTOMER_FACTS = [
  { ...testimonial('belleau'), fact: 'Runs three sites on GitCMS' },
  { ...testimonial('nicole'), fact: 'Moved from WordPress to Astro' },
  { ...testimonial('bhavik'), fact: 'Client runs their own Astro blog' },
  { ...testimonial('phil'), fact: 'Colleagues edit without Markdown' },
  { ...testimonial('sandra'), fact: 'A simpler way to edit' },
] as const

export const SECTIONS = {
  search: {
    tab: 'Search data',
    title: 'Search Console is a tab you never open',
    body: 'Google and Bing already tell you which pages are sitting on page two and what searches you haven’t covered. GitCMS pulls that data in right beside your pages.',
    cta: { label: 'How search data works', href: '/features/seo/' },
    demo: 'search',
    cards: [
      { visual: 'near-page-one', title: 'Spot pages close to page one', body: 'GitCMS flags pages getting impressions just off page one, so you don’t have to hunt through reports.' },
      { visual: 'no-page', title: 'Turn missing topics into drafts', body: 'See what people search for that your site doesn’t cover yet, and add it to your ideas.' },
      { visual: 'publish-chart', title: 'Check clicks after you publish', body: 'Every publish leaves a marker on your clicks chart, so you can check back later and see how it did.' },
    ],
  },
  agents: {
    tab: 'AI agents',
    title: 'Use Claude or ChatGPT without copy-pasting',
    body: 'Connect ChatGPT, Claude or Cursor directly to your repo’s content. There’s no extra AI subscription or credit pack because it runs on the account you already have.',
    cta: { label: 'See how AI agents work', href: '/agents/' },
    demo: 'agent',
    cards: [
      { visual: 'fields', title: 'Edits the same fields you do', body: 'Your agent updates titles, prices, hours and images using the same fields your team edits.' },
      { visual: 'rules', title: 'Save your writing rules once', body: 'Write down your tone, preferred terms and things to avoid. Every agent you connect can read them.' },
      { visual: 'draft', title: 'Require review when you want', body: 'Turn on approval for a site and edits wait for your sign-off. Approve them, or send them back with a note.' },
    ],
  },
  editor: {
    tab: 'Visual editor',
    title: 'Let clients and marketers edit on their own',
    body: 'They can update copy, swap photos and either publish directly or send drafts for review. Nobody needs a GitHub account, and you stop fielding five-minute text tweaks.',
    cta: { label: 'See the visual editor', href: '/features/visual-editor/' },
    demo: 'site-data',
    cards: [
      { visual: 'price', title: 'Edit prices and hours in forms', body: 'Phone numbers, pricing and hours show up as simple form fields, even when they live in a JSON or YAML file.' },
      { visual: 'comment', title: 'Pin comments right to the text', body: 'Highlight a line and leave a note right on the draft. Much clearer than sending screenshots with arrows.' },
      { visual: 'schedule', title: 'Schedule a publish time', body: 'A coded site has no “publish at 9 a.m.” button. Pick a day and time, and GitCMS publishes it for you.' },
    ],
  },
  integrations: {
    tab: 'Works with',
    title: 'Use the framework and host you already like',
    body: 'GitCMS connects to Astro, Next.js, Hugo and any other site built from files in GitHub. Keep your hosting on Vercel, Netlify or Cloudflare, and bring whichever AI tools you prefer.',
    cta: { label: 'See supported frameworks', href: '/docs/getting-started/frameworks/' },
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
    secondary: { label: 'Compare with WordPress', href: '/compare/gitcms-vs-wordpress/' },
    quote: testimonial('nicole'),
    quoteText: 'Installation was easy, and the visual editor makes managing Markdown content simple.',
  },
} as const

export const PRICING_COPY = {
  title: ['Monthly plans,', 'starting at $15'],
  body: 'Plans are billed per site. Pick Solo for one editor, or Team and Agency for unlimited editors. Reviewers and viewers cost $0, and there’s no AI fee since you use your own ChatGPT or Claude.',
} as const

export const FAQ_TITLE = ['What developers', 'and agencies ask']
export const FAQS_BEFORE = [
  { question: 'Can I try it on my own site before paying?', answer: 'Yes. The $0 Preview plan lets you open your repo in GitCMS and click around the editor. It’s read-only, so saving and publishing need a paid plan.' },
  { question: 'Do I need to move my content or set up a database?', answer: 'No. GitCMS reads the Markdown, MDX, JSON and YAML files already in your GitHub repo. Connect the repo, pick your content folders, and your existing pages show up.' },
  { question: 'Why not just stick with Claude Code and GitHub?', answer: 'If you’re the only one updating the site and you’re happy working in your terminal, that might be all you need. GitCMS helps when a marketer or client needs to make edits too, or when you’d rather read an agent’s draft on the page than in a diff.' },
  { question: 'Do my clients or marketing team need GitHub accounts?', answer: 'No. They sign in to GitCMS and see pages, drafts and a Publish button. Everything still saves to your GitHub repo, without them ever dealing with branches or commits.' },
  { question: 'Can an AI agent publish changes without asking me?', answer: 'Only if you allow it. Turn on required review for a site, and every agent edit waits until you approve it. If review is off, an agent can only publish when your account has permission to publish, and GitCMS tells it to show you the change and ask first.' },
  { question: 'Does it work with my framework and hosting setup?', answer: 'Yes, as long as your site builds from files in a GitHub repo. That includes Astro, Next.js, Nuxt, SvelteKit, Hugo and Eleventy, hosted on Vercel, Netlify, Cloudflare or your own server.' },
  { question: 'Can I manage multiple client sites from one account?', answer: 'Yes. You can keep every client site in one workspace, each with its own content and review settings, and choose which sites each client or teammate can open.' },
  { question: 'What happens to my site if I cancel?', answer: 'It keeps running as usual. All your content lives as plain files in your own GitHub repo, with the full history of every edit already saved there.' },
] as const

export const CLOSING = {
  title: ['Try GitCMS on', 'your own site'],
  body: 'Drop in a public GitHub repo link to explore your pages in the editor. Preview is $0 and read-only.',
} as const
