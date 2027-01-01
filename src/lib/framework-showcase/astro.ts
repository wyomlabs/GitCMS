import { gitcmsFit } from './shared'
import type { FrameworkShowcase } from './types'

export const astro: FrameworkShowcase = {
  seoDescription: 'A CMS for Astro sites: clients edit content collections and MDX visually, and Google and Bing search data shows you and your agents what to fix next.',
  lead: 'Your clients edit pages, prices and photos in a visual editor, and stop sending the changes to you. GitCMS uses the content collections, MDX and data files your Astro site already builds from, so there’s no package to install or `/admin` route to host.',
  footerFile: 'src/data/footer.json',
  entry: { collection: 'Services', title: 'Emergency roof repair' },
  collections: {
    title: 'Your content collections become forms',
    description: 'Setup finds your collections in `src/content.config.ts` and suggests fields from the entries you already have. Your client sees a price, a photo and a list of areas, not frontmatter.',
    names: ['Pages', 'Services', 'Blog'],
    folder: { line: 'base:' },
    files: [
      {
        path: 'src/content.config.ts',
        lang: 'ts',
        code: `const team = defineCollection({
  loader: file('src/data/team.json'),
  schema: z.object({ name: z.string() }),
})

const services = defineCollection({
  loader: glob({
    base: './src/content/services',
    pattern: '**/*.mdx',
  }),
  schema: ({ image }) => z.object({
    title: z.string(),
    priceFrom: z.number(),
    areas: z.array(z.string()),
    photo: image(),
    lead: reference('team'),
  }),
})`,
      },
      {
        path: 'src/content/services/emergency-roof-repair/index.mdx',
        lang: 'yaml',
        code: `---
title: Emergency roof repair
priceFrom: 249
areas: [Austin, Round Rock, Cedar Park]
photo: ./crew-on-roof.jpg
lead: sam-ortiz
---`,
      },
    ],
    fields: [
      { label: 'Price from', key: 'priceFrom', kind: 'number', value: '249', hint: 'A number, so nobody types “from $249”' },
      { label: 'Areas', key: 'areas', kind: 'chips', value: 'Austin, Round Rock, Cedar Park', hint: 'Offers the areas other services use' },
      { label: 'Photo', key: 'photo', kind: 'image', value: 'crew-on-roof.jpg', hint: 'Uploaded next to the entry' },
      { label: 'Lead', key: 'lead', kind: 'reference', value: 'Sam Ortiz', hint: 'Picked by name from your team' },
    ],
    note: 'Suggested from the services you already have. Rename a label, add help text or lock the options in Site settings.',
    points: [
      { title: 'It follows your config', body: 'Setup reads the `glob()` folders, `file()` data and `reference()` links in your content config, without running your code.', link: { label: 'How collections work', href: '/docs/features/collections/' } },
      { title: 'It keeps your field names', body: 'If your schema expects `pubDate`, GitCMS writes `pubDate`. Field types come from your existing entries, and you can change any of them.', link: { label: 'Every field type', href: '/docs/features/field-reference/' } },
      { title: '`image()` and `reference()` fit', body: 'When each entry is a folder, uploads can go beside it and save as `./photo.jpg`, the path `image()` expects. References save the id Astro looks up.' },
    ],
  },
  markdown: {
    title: 'Write in Markdown and MDX without seeing it',
    description: 'Your client writes in a document. You get a readable change to one `.mdx` file, with your components still in place.',
    file: {
      path: 'src/content/services/emergency-roof-repair/index.mdx',
      lang: 'mdx',
      code: `import Callout from '@/components/Callout.astro'

## When to call us

A leak after a storm can’t wait for Monday.

<Callout type="warning" title="Smell gas?">
  Leave the house first, then call us.
</Callout>

- Emergency tarping
- Photos for your insurer`,
      edits: [['can’t wait for Monday.', 'can’t wait for Monday. Crews are on site within 90 minutes, 24/7.']],
    },
    heading: 'When to call us',
    text: 'A leak after a storm can’t wait for Monday.',
    added: ' Crews are on site within 90 minutes, 24/7.',
    block: { kind: 'component', name: 'Callout', props: [['type', 'warning'], ['title', 'Smell gas?']], body: 'Leave the house first, then call us.' },
    list: ['Emergency tarping', 'Photos for your insurer'],
    points: [
      { title: 'Your own components', body: 'GitCMS lists the components your pages use and suggests fields for their props. Approve one, and editors fill it in like a form.', link: { label: 'Custom components', href: '/docs/features/editor-compatibility/' } },
      { title: 'Starlight docs', body: 'Asides, tabs, steps, cards and file trees open as visual blocks and save in Starlight’s own syntax.', link: { label: 'Set up Starlight', href: '/docs/getting-started/frameworks/starlight/' } },
      { title: 'Small changes', body: 'Blocks nobody touched keep their original formatting, so reviewing a client’s edit means reading one sentence, not a reformatted file.' },
    ],
  },
  data: {
    title: 'Menus, footers and prices, too',
    description: 'Clients don’t only edit posts. They want a new phone number in the footer, and that lives in a JSON file. GitCMS turns those files into forms.',
    file: {
      path: 'src/data/footer.json',
      lang: 'json',
      code: `{
  "company": "Acme Roofing",
  "phone": "(512) 555-0142",
  "email": "hello@acme-roofing.com",
  "stormBanner": false,
  "links": [
    { "label": "Services", "href": "/services/" },
    { "label": "Our team", "href": "/team/" }
  ]
}`,
      edits: [['555-0142', '555-0199'], ['"stormBanner": false', '"stormBanner": true']],
    },
    crumbs: ['Site data', 'Footer'],
    fields: [
      { label: 'Company', value: 'Acme Roofing' },
      { label: 'Phone', value: '(512) 555-0142', edit: '(512) 555-0199' },
      { label: 'Email', value: 'hello@acme-roofing.com' },
      { label: 'Storm banner', toggle: 'Show “24/7 emergency repairs” on every page' },
    ],
    points: [
      { title: 'Lists open as tables', body: 'A `file()` collection of team members, FAQs or reviews gets a table: search it, add a row, edit one in a side panel.', link: { label: 'How site data works', href: '/docs/features/site-data/' } },
      { title: 'Only the parts you choose', body: 'Point a form at one section of a file and the rest stays out of reach. JSON, YAML and TOML all work.' },
      { title: 'Copy stuck in components', body: 'No CMS can edit text hardcoded in an `.astro` file. One prompt has your agent move it into content files without changing the design.', link: { label: 'Get the prompt', href: '/prompts/make-site-client-editable/' } },
    ],
  },
  seo: {
    title: 'See which Astro page to fix next',
    description: 'Connect Google Search Console or Bing. GitCMS matches searches to the file behind each page, marks the ones near page one, and turns the ones you pick into planned work.',
    points: [
      { title: 'Links from your sitemap', body: 'If you use `@astrojs/sitemap`, GitCMS reads it to suggest internal links while you write, and underlines links to pages that don’t exist.', link: { label: 'Internal links', href: '/docs/features/sitemaps-internal-links/' } },
      { title: 'Search data beside the entry', body: 'Clicks, impressions and the searches a page shows for sit next to its title and description, where you can act on them.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
      { title: 'Checks before it ships', body: 'Title and description length, missing alt text, heading order and broken links. They advise; they never block publishing.' },
    ],
  },
  start: {
    title: 'Start from the site you have',
    description: 'Whichever one is yours, your coding agent does the setup. Copy the prompt and paste it in your repository.',
    paths: [
      { title: 'A new Astro site', body: 'Have your agent build it with every word your client will edit in content collections from day one.', prompts: ['start-client-editable-astro-site'] },
      { title: 'An Astro site that’s already live', body: 'Move the copy stuck in `.astro` components into collections. The pages look exactly the same.', prompts: ['make-site-client-editable'] },
      { title: 'A site on another platform', body: 'Rebuild it in Astro page by page, checked against the original, with its URLs and redirects kept.', prompts: ['migrate-wordpress-to-astro', 'migrate-webflow-to-astro', 'migrate-framer-to-astro'] },
    ],
  },
  fit: {
    gitcms: gitcmsFit('Clients, marketers and agents keep changing the site after launch.', 'You don’t want to host or maintain the editor yourself.'),
    others: [
      { product: 'keystatic', when: 'Developers do all the editing and want the schema in TypeScript.' },
      { product: 'tinacms', when: 'Editors need to click the page itself and watch it change.' },
      { product: 'cloudcannon', when: 'Your repository is on GitLab or Bitbucket, or you want hosting included.' },
    ],
  },
  faqs: [
    {
      question: 'Does GitCMS work with Astro content collections?',
      answer: 'Yes. Setup finds the collections in your content config, and each one becomes a GitCMS collection editing the same Markdown or MDX files Astro builds from. It keeps your field names, so if your schema expects pubDate, GitCMS writes pubDate.',
    },
    {
      question: 'Do I have to add anything to my Astro project?',
      answer: 'Only a small .gitcms folder with the configuration, which gitcms init writes. There’s no package, integration, adapter or /admin route, and your site can stay fully static, because the editor is a hosted app.',
    },
    {
      question: 'Can GitCMS use images with Astro’s image() helper?',
      answer: 'Yes, when each entry is a folder, like services/roof-repair/index.mdx. Set the collection’s images to the entry’s folder, and uploads are saved beside the entry and written as ./photo.jpg, the relative path image() expects. Other collections use a media folder such as public/.',
    },
    {
      question: 'What happens if an edit doesn’t match my Zod schema?',
      answer: 'Astro still validates every entry when it builds, so a value your schema rejects fails the build. With review before publish you see that on the draft’s preview, before it reaches the live site. Required fields and select options in GitCMS catch many of these earlier.',
    },
    {
      question: 'How do I let a client edit an Astro site?',
      answer: 'Keep the copy your client should edit in content collections or data files instead of .astro components, connect the repository to GitCMS, and invite the client to that site only. They sign in with Google and edit visually; every change is saved to your code, and Astro builds and deploys it as usual.',
    },
    {
      question: 'Does it work with Astro Starlight?',
      answer: 'Yes. GitCMS detects Starlight and opens its asides, tabs, steps, cards and file trees as visual blocks. Translated docs in Starlight’s locale folders are recognized too.',
    },
    {
      question: 'My Astro site was built with Claude Code, Codex or Cursor. Will GitCMS work?',
      answer: 'Yes, if the site is in a GitHub repository. Agents often hardcode copy inside .astro components, which no CMS can edit, so run the “make a site client-editable” prompt first. It moves the copy into content files and leaves the design alone.',
    },
    {
      question: 'Can I replace WordPress with Astro and GitCMS?',
      answer: 'For marketing sites, blogs and docs, yes. Astro gives you a fast site with little to maintain, and GitCMS gives the client back an admin for editing pages and publishing posts. Stay on WordPress if the site depends on WooCommerce, memberships or a plugin with no equivalent.',
    },
  ],
}
