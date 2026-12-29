/**
 * Homepage copy for the three landing page previews (/redesign/folders/,
 * /redesign/panels/, /redesign/words/). They share these words and differ in
 * how much of the visual design changes. Delete the two that lose.
 *
 * Style: the heading is the result or the chore that goes away, one or two
 * plain sentences say how, and the button names what it opens.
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
  { key: 'edit', label: 'Visual editor', icon: PenLine, color: 'sky', demo: 'editor', title: ['Your coded website,', 'ready for the whole team'], body: 'Get a visual editor, a content calendar and your Google search data for the site already in your GitHub repo. Connect ChatGPT, Claude or any other agent to work on it with you.' },
  { key: 'search', label: 'Search data', icon: Search, color: 'yellow', demo: 'growth', title: ['Know which page', 'to fix next'], body: 'Your Google and Bing numbers sit beside your pages. GitCMS marks the ones worth working on and shows what happened after each publish.' },
  { key: 'agents', label: 'Works with your agent', icon: Sparkles, color: 'lime', demo: 'agent', title: ['Ask Claude for it,', 'then read the draft'], body: 'Your agent finds the pages, makes the change and leaves you a draft. Use the ChatGPT or Claude you already pay for.' },
  { key: 'review', label: 'Reviews', icon: Check, color: 'pink', demo: 'review', title: ['See every change', 'before your visitors do'], body: 'Turn on review and nothing goes live until you approve it, whether a client, a teammate or an agent wrote it.' },
  { key: 'calendar', label: 'Calendar', icon: CalendarDays, color: 'purple', demo: 'calendar', title: ['Publish on Thursday', 'while you’re on a plane'], body: 'Give every post a day, see the month at a glance and schedule finished work to go live by itself.' },
] as const

/** What each customer did, taken from their approved quote. */
export const CUSTOMER_FACTS = [
  { ...testimonial('belleau'), fact: 'Runs three sites on GitCMS' },
  { ...testimonial('nicole'), fact: 'Moved from WordPress to Astro' },
  { ...testimonial('bhavik'), fact: 'Client runs their own blog' },
  { ...testimonial('phil'), fact: 'Colleagues write without Markdown' },
  { ...testimonial('sandra'), fact: 'A simpler way to edit' },
] as const

export const SECTIONS = {
  search: {
    tab: 'Search data',
    title: 'Know what to write next',
    body: 'Google already shows which pages are almost on page one and which searches you have no page for. GitCMS puts that list next to your content.',
    cta: { label: 'See how search data works', href: '/features/seo/' },
    demo: 'search',
    cards: [
      { visual: 'near-page-one', title: 'Find pages that are nearly there', body: 'GitCMS marks the pages sitting just off page one, so you know where to start.' },
      { visual: 'no-page', title: 'Turn searches into drafts', body: 'See what people look for that your site doesn’t answer, then add it to your ideas.' },
      { visual: 'publish-chart', title: 'See what each publish did', body: 'Every publish is marked on your clicks chart, so you can check back a few weeks later.' },
    ],
  },
  agents: {
    tab: 'Works with your agent',
    title: 'Stop pasting drafts out of ChatGPT',
    body: 'Connect ChatGPT, Claude or Cursor and it writes the draft straight into your site. $0 for AI, because you use the one you already pay for.',
    cta: { label: 'Connect your agent', href: '/agents/' },
    demo: 'agent',
    cards: [
      { visual: 'fields', title: 'It fills in the right fields', body: 'Your agent works with the same titles, prices and photos your team sees in the editor.' },
      { visual: 'rules', title: 'Write your rules down once', body: 'Save your tone, your terms and what never to say. Every agent you connect can read them.' },
      { visual: 'draft', title: 'You read it before it’s live', body: 'Turn on review and a draft waits until you approve it or send it back with a note.' },
    ],
  },
  editor: {
    tab: 'Visual editor',
    title: 'Never get asked to fix a typo again',
    body: 'Your team and clients open the page, change the words and send it to you. They never see GitHub, and you don’t have to open your code.',
    cta: { label: 'Explore the editor', href: '/features/visual-editor/' },
    demo: 'site-data',
    cards: [
      { visual: 'price', title: 'Change a price like a form', body: 'Prices, hours and phone numbers are fields to fill in, even when they live in a data file.' },
      { visual: 'comment', title: 'Comment beside the sentence', body: 'Leave a note on the draft instead of sending a screenshot with arrows.' },
      { visual: 'schedule', title: 'Publish at 9 a.m.', body: 'A coded site has no button for that. Pick the day and time and GitCMS does it for you.' },
    ],
  },
  integrations: {
    tab: 'Integrations',
    title: 'Keep your framework, host and agent',
    body: 'GitCMS works with Astro, Next.js, Hugo and any other site that builds from files in GitHub. You don’t have to rebuild anything or move your hosting.',
    cta: { label: 'Check your framework', href: '/docs/getting-started/frameworks/' },
  },
  customers: {
    tab: 'Customers',
    title: 'Hand over the site and only get called for real work',
    lead: testimonial('bhavik'),
    more: [testimonial('belleau'), testimonial('nicole'), testimonial('phil')],
  },
  setup: {
    tab: 'Setup',
    title: 'Set up your site with one prompt',
    body: 'Paste it into Claude Code, Codex or Cursor. It finds the content already in your repo and gives your team an editor for it. Your files stay where they are.',
    secondary: { label: 'Coming from WordPress?', href: '/compare/gitcms-vs-wordpress/' },
    quote: testimonial('nicole'),
    quoteText: 'Installation was easy, and the visual editor makes managing Markdown content simple.',
  },
} as const

export const PRICING_COPY = {
  title: ['$0 per reviewer.', '$0 for AI.'],
  body: 'From $15 a month per site. Clients who only comment and approve are free, and you bring the ChatGPT or Claude you already pay for.',
} as const

export const FAQ_TITLE = ['Before you', 'connect your site']
export const FAQS_BEFORE = [
  { question: 'Can I look around before I pay?', answer: 'Yes. The Preview plan opens your own site in GitCMS for $0. It’s read-only, so saving and publishing need a paid plan.' },
  { question: 'Do I have to move my content?', answer: 'No. GitCMS reads the Markdown, MDX, JSON and YAML already in your repository. Connect the repo, pick the folders, and your existing pages show up.' },
  { question: 'Why not just use Claude Code and GitHub?', answer: 'If you’re the only one who edits, that may be all you need. GitCMS helps when a client or teammate has to change something too, or when you’d rather read an agent’s draft on the page than in a diff.' },
  { question: 'Does my team need GitHub accounts?', answer: 'No. They see pages, drafts and a Publish button, never branches or commits.' },
  { question: 'Can Claude publish without asking me?', answer: 'You decide. Turn on required approval and no agent can skip it. Without it, an agent can publish only if your own account can, and GitCMS tells it to show you the change and ask first.' },
  { question: 'Will it work with my framework and host?', answer: 'If your site builds from files in a GitHub repository, yes. That covers Astro, Next.js, Nuxt, SvelteKit, Hugo, Eleventy and more, on Vercel, Netlify, Cloudflare or your own server.' },
  { question: 'Can I manage all my client sites in one place?', answer: 'Yes. Every client site sits in one workspace with its own content and reviews, and you choose which sites each person can open.' },
  { question: 'What happens to my site if I cancel?', answer: 'It keeps running. Your content was always files in your own repository, and every change is already in its history.' },
] as const

export const CLOSING = {
  title: ['Open your own site', 'in GitCMS'],
  body: 'Paste the link to a public repo and look around. You don’t need an account.',
} as const
