import { gitcmsFit } from './shared'
import type { FrameworkShowcase } from './types'

export const nextjs: FrameworkShowcase = {
  seoDescription: 'A CMS for Next.js sites: marketing edits MDX, pricing and menus visually, and search data shows your team and agents which page to fix next. No API.',
  lead: 'Marketing changes posts, prices and FAQs without filing a ticket. GitCMS edits the MDX and data files your Next.js app already reads, so you keep the code and there’s no database, API or `/admin` route to run.',
  footerFile: 'src/data/footer.json',
  entry: { collection: 'Blog', title: 'Usage-based billing is here' },
  collections: {
    title: 'Routes stay in app/. Words get an editor.',
    description: 'Next.js doesn’t pick a content layer for you, so GitCMS doesn’t ask for one. It finds the folders holding your Markdown or MDX and suggests fields from the posts already in them.',
    names: ['Blog', 'Customers', 'Changelog'],
    folder: { line: "'content/blog'" },
    files: [
      {
        path: 'src/lib/posts.ts',
        lang: 'ts',
        code: `const postsDir = path.join(process.cwd(), 'content/blog')

export type Post = {
  title: string
  date: string
  category: 'product' | 'engineering' | 'company'
  cover: string
  featured?: boolean
}

export async function getPost(slug: string) {
  const file = path.join(postsDir, \`\${slug}.mdx\`)
  const { data, content } = matter(await readFile(file, 'utf8'))
  return { post: data as Post, content }
}`,
      },
      {
        path: 'content/blog/usage-based-billing.mdx',
        lang: 'yaml',
        code: `---
title: Usage-based billing is here
date: 2026-12-08
category: product
cover: /images/blog/billing.webp
featured: true
---`,
      },
    ],
    fields: [
      { label: 'Date', key: 'date', kind: 'date', value: 'Dec 8, 2026', hint: 'A date picker' },
      { label: 'Category', key: 'category', kind: 'select', value: 'product', hint: 'The values your posts already use' },
      { label: 'Cover', key: 'cover', kind: 'image', value: 'billing.webp', hint: 'Picked from public/' },
      { label: 'Featured', key: 'featured', kind: 'toggle', value: 'Yes', hint: 'True or false in the file' },
    ],
    note: 'Suggested from the posts you already have. Make a field required or limit its options in Site settings.',
    points: [
      { title: 'Any content layer', body: 'It works with files read through `next-mdx-remote`, Velite, `gray-matter` or your own loader, because it edits the files and not the loader.', link: { label: 'Set up Next.js', href: '/docs/getting-started/frameworks/nextjs/' } },
      { title: 'It reads the configs it knows', body: 'With Content Collections or Fumadocs, setup takes the folders from `content-collections.ts` or `source.config.ts` instead of guessing.' },
      { title: 'App Router or Pages Router', body: 'Routing, layouts and `generateStaticParams` don’t change. An edited post is the same file your route already reads.' },
    ],
  },
  markdown: {
    title: 'Your React components, filled in like a form',
    description: 'Marketing writes the post in a document and fills in the component’s props. You get a one-line change to an `.mdx` file.',
    file: {
      path: 'content/blog/usage-based-billing.mdx',
      lang: 'mdx',
      code: `## What changes for you

You now pay for the events you send, not for seats.

<PlanNote plan="Team" href="/pricing/">
  Existing Team plans keep their price until renewal.
</PlanNote>

- Invite the whole company
- See usage by project`,
      edits: [['not for seats.', 'not for seats. Your first 100,000 events each month are included.']],
    },
    heading: 'What changes for you',
    text: 'You now pay for the events you send, not for seats.',
    added: ' Your first 100,000 events each month are included.',
    block: { kind: 'component', name: 'PlanNote', props: [['plan', 'Team'], ['href', '/pricing/']], body: 'Existing Team plans keep their price until renewal.' },
    list: ['Invite the whole company', 'See usage by project'],
    points: [
      { title: 'Props become fields', body: 'GitCMS lists the components your MDX uses and suggests a field for each prop: text, number, switch, image or a choice. An owner approves which ones editors can fill in.', link: { label: 'Custom components', href: '/docs/features/editor-compatibility/' } },
      { title: 'Broken MDX doesn’t save', body: 'An unclosed tag or a stray brace is caught in the editor, with the line it’s on, instead of in `next build`.' },
      { title: 'Fumadocs, ready to edit', body: 'Callouts, tabs, steps, cards and accordions open as visual blocks on Fumadocs sites and save in the same syntax.', link: { label: 'Set up Fumadocs', href: '/docs/getting-started/frameworks/fumadocs/' } },
    ],
  },
  data: {
    title: 'Marketing changes the price, not you',
    description: 'Keep pricing, navigation and FAQs in JSON, import them in your components, and marketing edits them in a form.',
    file: {
      path: 'src/data/pricing.json',
      lang: 'json',
      code: `{
  "headline": "Pay for what you send",
  "teamPrice": 49,
  "includedEvents": 100000,
  "annualDiscount": false,
  "faqs": [
    { "question": "Can I change plans?", "answer": "Any time." }
  ]
}`,
      edits: [['"teamPrice": 49', '"teamPrice": 59'], ['"annualDiscount": false', '"annualDiscount": true']],
    },
    crumbs: ['Site data', 'Pricing'],
    fields: [
      { label: 'Headline', value: 'Pay for what you send' },
      { label: 'Team price', value: '49', edit: '59' },
      { label: 'Included events', value: '100000' },
      { label: 'Annual discount', toggle: 'Show yearly billing with two months off' },
    ],
    points: [
      { title: 'Found during setup', body: 'JSON, YAML and TOML files in `data/` or `src/data/` are suggested as forms. Add any other file yourself.', link: { label: 'How site data works', href: '/docs/features/site-data/' } },
      { title: 'Numbers stay numbers', body: '`teamPrice` is saved as `59`, not `"59"`, so your TypeScript types still hold.' },
      { title: 'Copy inside JSX', body: 'Text hardcoded in `page.tsx` can’t be edited by any CMS. One prompt has your agent move it into content files and keep the page identical.', link: { label: 'Get the prompt', href: '/prompts/make-site-client-editable/' } },
    ],
  },
  seo: {
    title: 'Know which page marketing should fix next',
    description: 'Connect Google Search Console or Bing. GitCMS matches searches to the MDX file behind each page, marks the ones near page one, and turns the ones you pick into planned work.',
    points: [
      { title: 'Uses your sitemap', body: 'Publish one from `app/sitemap.ts` and GitCMS uses it to suggest internal links and to match each file to its live page.', link: { label: 'Internal links', href: '/docs/features/sitemaps-internal-links/' } },
      { title: 'Metadata editors can see', body: 'If `generateMetadata` reads the title and description from frontmatter, editors see the search preview change as they type.' },
      { title: 'Search data beside the post', body: 'Clicks, impressions and the searches a post shows for sit next to its text, where someone can act on them.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
    ],
  },
  start: {
    title: 'Start from the app you have',
    description: 'Your coding agent does the setup. Copy the prompt that fits and paste it in your repository.',
    paths: [
      { title: 'A new Next.js site', body: 'Have your agent keep every word marketing will change in `content/` and `src/data/` from the first commit.', prompts: ['start-client-editable-nextjs-site'] },
      { title: 'Copy stuck in components', body: 'Move headlines, prices and FAQs out of `.tsx` files. The pages look exactly the same.', prompts: ['make-site-client-editable'] },
      { title: 'A blog on WordPress', body: 'Turn the export into Markdown files with the frontmatter your loader expects.', prompts: ['convert-wordpress-posts-to-markdown'] },
    ],
  },
  fit: {
    gitcms: gitcmsFit('Marketing should change the site without opening a ticket for engineering.', 'You don’t want a database or an admin app to run beside your Next.js app.'),
    others: [
      { product: 'payload', when: 'You want the admin inside your Next.js app, with content in your own database.' },
      { product: 'sanity', when: 'The same content also feeds a mobile app or other products over an API.' },
      { product: 'tinacms', when: 'Editors need to click the page itself and watch it change.' },
    ],
  },
  faqs: [
    { question: 'What is the best CMS for Next.js?', answer: 'It depends on where the content should live. If your site reads Markdown or MDX from the repository, use a CMS that edits those files: GitCMS for teams that want review, search data and AI agents, or TinaCMS for editing on the page. If content feeds several apps, use an API-based CMS such as Sanity. If you want the admin and database inside your own app, use Payload.' },
    { question: 'Does GitCMS work with the App Router?', answer: 'Yes, and with the Pages Router. GitCMS edits content files and never touches your routes, so it doesn’t matter which router reads them.' },
    { question: 'Do I have to use Contentlayer, Velite or Content Collections?', answer: 'No. Any loader that reads Markdown or MDX files works, including a few lines of gray-matter. If you do use Content Collections or Fumadocs, setup reads their config to find your folders.' },
    { question: 'How do edits reach a deployed Next.js site?', answer: 'Publishing saves the change to your default branch, so Vercel, Cloudflare or whatever builds your site deploys it as usual. There’s no webhook or revalidation call to wire up for content that’s read at build time.' },
    { question: 'Can marketing edit the homepage?', answer: 'Yes, once its copy is in a content or data file. Text written directly in page.tsx can’t be edited by a CMS. The “make a site client-editable” prompt has a coding agent move it without changing the design.' },
    { question: 'Can GitCMS edit custom React components in MDX?', answer: 'Yes. GitCMS finds the components your pages use and suggests fields for their props. An owner or admin reviews them and makes them editable; props written as code, such as plans={plans}, stay as code.' },
    { question: 'My Next.js app is a monorepo. Does that work?', answer: 'Yes. Setup finds every website in the repository, so apps/web and apps/docs become separate sites with their own people, collections and settings.' },
  ],
}
