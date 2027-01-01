import { gitcmsFit } from './shared'
import type { FrameworkShowcase } from './types'

export const gatsby: FrameworkShowcase = {
  seoDescription: 'A CMS for Gatsby sites: edit Markdown, MDX and JSON visually, see which pages are losing Google clicks, and let agents draft the refresh. No plugin.',
  lead: 'Your team or client updates posts and campaign pages themselves. GitCMS edits the Markdown, MDX and JSON that `gatsby-source-filesystem` already reads. Your queries and templates stay as they are, with no source plugin, API key or webhook to maintain.',
  footerFile: 'src/data/footer.json',
  entry: { collection: 'Blog', title: 'Winter appeal' },
  collections: {
    title: 'The fields your GraphQL queries expect',
    description: 'Gatsby builds its schema from frontmatter, so one post with a text date can break a query. GitCMS gives each key a typed field, suggested from the posts you already have.',
    names: ['Blog', 'Projects', 'Pages'],
    folder: { line: '/content/blog' },
    files: [
      {
        path: 'gatsby-config.js',
        lang: 'js',
        code: `module.exports = {
  plugins: [
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
    'gatsby-plugin-mdx',
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'blog',
        path: \`\${__dirname}/content/blog\`,
      },
    },
  ],
}`,
      },
      {
        path: 'content/blog/winter-appeal/index.mdx',
        lang: 'yaml',
        code: `---
title: Winter appeal
date: "2026-12-01"
description: Help us keep the night shelter open until March.
featured: true
hero: ./volunteers.jpg
---`,
      },
    ],
    fields: [
      { label: 'Date', key: 'date', kind: 'date', value: 'Dec 1, 2026', hint: 'Always a date, never “early Dec”' },
      { label: 'Description', key: 'description', kind: 'text', value: 'Help us keep the night shelter open until March.', hint: 'Used in search results' },
      { label: 'Featured', key: 'featured', kind: 'toggle', value: 'Yes', hint: 'True or false in the file' },
      { label: 'Hero', key: 'hero', kind: 'image', value: 'volunteers.jpg', hint: 'Kept beside the post' },
    ],
    note: 'Suggested from the posts you already have. Mark a field required if your template can’t render without it.',
    points: [
      { title: 'Images Sharp can process', body: 'When each post is a folder, uploads can go beside `index.mdx` and save as `./volunteers.jpg`, the relative path `gatsby-plugin-image` needs.', link: { label: 'Entries as folders', href: '/docs/features/collections/#entries-as-folders' } },
      { title: 'One collection per source', body: 'Each folder `gatsby-source-filesystem` reads maps to a GitCMS collection, with its own fields.' },
      { title: 'No new dependencies', body: 'An older Gatsby site is hard enough to upgrade. GitCMS is a hosted app and adds nothing to `package.json`.' },
    ],
  },
  markdown: {
    title: 'MDX your fundraisers can edit',
    description: 'They write in a document and fill in your component’s props, without asking you. Gatsby sees one changed line in one file.',
    file: {
      path: 'content/blog/winter-appeal/index.mdx',
      lang: 'mdx',
      code: `## Where your money goes

£25 pays for a bed, a meal and a shower for one night.

<DonateButton campaign="winter" amount={25} />

- Open every night until March
- Run by 60 volunteers`,
      edits: [['for one night.', 'for one night. Last winter we ran out of beds twice.']],
    },
    heading: 'Where your money goes',
    text: '£25 pays for a bed, a meal and a shower for one night.',
    added: ' Last winter we ran out of beds twice.',
    block: { kind: 'component', name: 'DonateButton', props: [['campaign', 'winter'], ['amount', '25']] },
    list: ['Open every night until March', 'Run by 60 volunteers'],
    points: [
      { title: 'Your components, as forms', body: 'GitCMS finds the components your MDX uses and suggests a field for each prop. You approve which ones people can edit.', link: { label: 'Custom components', href: '/docs/features/editor-compatibility/' } },
      { title: 'Plain Markdown, too', body: 'Sites on `gatsby-transformer-remark` work the same way. The editor follows the file’s extension.' },
      { title: 'A broken tag can’t save', body: 'Invalid MDX is refused in the editor, so it doesn’t surface halfway through a build.' },
    ],
  },
  data: {
    title: 'Campaign numbers, updated by the campaign team',
    description: 'Targets, totals and links often sit in JSON beside your components. GitCMS gives them a form.',
    file: {
      path: 'src/data/appeal.json',
      lang: 'json',
      code: `{
  "name": "Winter appeal",
  "target": 40000,
  "raised": 18250,
  "matched": false,
  "ends": "2027-02-28"
}`,
      edits: [['"raised": 18250', '"raised": 23900'], ['"matched": false', '"matched": true']],
    },
    crumbs: ['Site data', 'Appeal'],
    fields: [
      { label: 'Name', value: 'Winter appeal' },
      { label: 'Target', value: '40000' },
      { label: 'Raised', value: '18250', edit: '23900' },
      { label: 'Matched', toggle: 'Say that every gift is doubled' },
    ],
    points: [
      { title: 'For JSON imports and GraphQL', body: 'It makes no difference whether you import the file or query it through `gatsby-transformer-json`. The shape doesn’t change.', link: { label: 'How site data works', href: '/docs/features/site-data/' } },
      { title: 'Found during setup', body: 'JSON, YAML and TOML files in `data/` and `src/data/` are suggested as forms.' },
      { title: 'Config stays in code', body: '`siteMetadata` lives in a JavaScript file, so it isn’t editable. Move the parts people change into a JSON file and import it.', link: { label: 'Ask your agent to do it', href: '/prompts/make-site-client-editable/' } },
    ],
  },
  seo: {
    title: 'Keep the traffic your Gatsby site has earned',
    description: 'Connect Google Search Console or Bing. GitCMS shows which pages are losing clicks, which are close to page one, and the file behind each.',
    points: [
      { title: 'Reads your sitemap', body: 'With `gatsby-plugin-sitemap`, GitCMS suggests internal links from your real pages and matches files to their live addresses.', link: { label: 'Internal links', href: '/docs/features/sitemaps-internal-links/' } },
      { title: 'Titles and descriptions', body: 'If your `Head` export reads them from frontmatter, editors can fix a weak one and preview the search result.' },
      { title: 'Before a migration', body: 'Moving off Gatsby? See which pages bring in searches first, so you know which addresses you can’t afford to lose.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
    ],
  },
  start: {
    title: 'Stay on Gatsby, or leave on your own schedule',
    description: 'Your content is Markdown either way. Copy the prompt that fits and paste it into your coding agent.',
    paths: [
      { title: 'Copy stuck in components', body: 'Move text out of `src/pages` and into content files, so people can edit it and your queries can read it.', prompts: ['make-site-client-editable'] },
      { title: 'Coming from WordPress', body: 'Replace `gatsby-source-wordpress` with Markdown files in your repository, one for each post.', prompts: ['convert-wordpress-posts-to-markdown'] },
      { title: 'Posts that have gone stale', body: 'Once GitCMS is connected to your assistant, it finds outdated posts and drafts the updates for review.', prompts: ['refresh-outdated-posts'] },
    ],
  },
  fit: {
    gitcms: gitcmsFit('You want editors on an existing Gatsby site without changing how it builds.', 'You might move framework later and want to take the content with you.'),
    others: [
      { product: 'contentful', when: 'Several apps and teams share one hosted content database.' },
      { product: 'sanity', when: 'Content also feeds a mobile app, and you want a customizable editing studio.' },
      { product: 'decap-cms', when: 'You want a free admin page on your own site and will set up its sign-in.' },
    ],
  },
  faqs: [
    { question: 'Can I add a CMS to an existing Gatsby site without changing its code?', answer: 'Yes, if the site already reads Markdown or MDX files. GitCMS edits those files in your GitHub repository, so your plugins, queries and templates stay as they are. The only thing added is a .gitcms folder with its configuration.' },
    { question: 'Does GitCMS need a Gatsby source plugin?', answer: 'No. Gatsby keeps reading content through gatsby-source-filesystem. A source plugin is only needed for CMSs that store content outside your repository.' },
    { question: 'Should I still use Gatsby in 2027?', answer: 'If the site works and builds in a reasonable time, there’s no rush to leave. The risk is content that’s hard to move. With Markdown and MDX in your repository, a later move to Astro or Next.js is mostly a template rewrite.' },
    { question: 'Will edits break my GraphQL queries?', answer: 'They’re less likely to. Each frontmatter key has a typed field, so a date stays a date and a number stays a number. You can also mark fields as required, so a template never gets an empty value it can’t handle.' },
    { question: 'Does it work with gatsby-plugin-image?', answer: 'Yes. For posts kept as folders, uploads can be stored beside the entry and written as a relative path, which Gatsby resolves to a file node that Sharp can process.' },
    { question: 'Where do my builds run?', answer: 'Wherever they run now. Publishing saves the change to your repository, so Netlify, Cloudflare, Vercel or your own pipeline picks it up as usual.' },
  ],
}
