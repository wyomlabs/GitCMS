import { gitcmsFit } from './shared'
import type { FrameworkShowcase } from './types'

export const vuepress: FrameworkShowcase = {
  seoDescription: 'A CMS for VuePress docs: edit Markdown and front matter visually, see the searches your docs don’t answer yet, and let agents draft them for review.',
  lead: 'Writers fix a page themselves, without a code editor or a terminal. GitCMS edits the Markdown in your VuePress `docs/` folder, and your theme, sidebar and Vue components stay in `.vuepress`.',
  footerFile: 'data/footer.json',
  entry: { collection: 'Guide', title: 'Webhooks' },
  collections: {
    title: 'Pages for writers, .vuepress for you',
    description: 'VuePress keeps content and configuration apart by folder. GitCMS follows that line: pages under `docs/` become collections, and nothing in `.vuepress` is offered for editing.',
    names: ['Guide', 'Reference'],
    folder: { path: 'docs/guide/' },
    files: [
      {
        path: 'docs/guide/webhooks.md',
        lang: 'yaml',
        code: `---
title: Webhooks
description: Get a request when an order changes.
date: 2026-11-18
editLink: false
sidebarDepth: 1
---`,
      },
      {
        path: 'docs/.vuepress/config.ts',
        lang: 'ts',
        code: `export default defineUserConfig({
  title: 'Orderly docs',
  theme: defaultTheme({
    sidebar: {
      '/guide/': ['README.md', 'webhooks.md', 'retries.md'],
    },
  }),
})`,
      },
    ],
    fields: [
      { label: 'Description', key: 'description', kind: 'text', value: 'Get a request when an order changes.', hint: 'Used in search results' },
      { label: 'Date', key: 'date', kind: 'date', value: 'Nov 18, 2026', hint: 'A date picker' },
      { label: 'Edit link', key: 'editLink', kind: 'toggle', value: 'No', hint: 'Show the link to GitHub' },
      { label: 'Sidebar depth', key: 'sidebarDepth', kind: 'number', value: '1', hint: 'A number' },
    ],
    note: 'Suggested from the pages already in the folder. Theme options writers shouldn’t change can be left off the form.',
    points: [
      { title: 'Detected from .vuepress', body: 'Setup looks for `.vuepress/config` at the root or inside `docs/`, so a docs folder in a larger repository is found too.', link: { label: 'How collections work', href: '/docs/features/collections/' } },
      { title: 'Uploads go to public', body: 'Images are saved in `.vuepress/public` and linked from the site root, which is how VuePress serves them.', link: { label: 'Media library', href: '/docs/features/media-management/' } },
      { title: 'New pages and the sidebar', body: 'A new page is a new file. If your sidebar lists pages by hand, add it to the config as well.' },
    ],
  },
  markdown: {
    title: 'Vue in Markdown, left alone',
    description: 'People edit the prose in a document. A Vue component sits in its own labelled block and is saved as you wrote it.',
    file: {
      path: 'docs/guide/webhooks.md',
      lang: 'md',
      code: `## Verify the signature

Every request carries a signature in the X-Orderly header.

<SignatureDemo event="order.paid" />

- Compare it before you read the body
- Reject anything older than five minutes`,
      edits: [['in the X-Orderly header.', 'in the X-Orderly header. Rotate the secret once a year.']],
    },
    heading: 'Verify the signature',
    text: 'Every request carries a signature in the X-Orderly header.',
    added: ' Rotate the secret once a year.',
    block: { kind: 'source', label: 'VuePress', code: '<SignatureDemo event="order.paid" />' },
    list: ['Compare it before you read the body', 'Reject anything older than five minutes'],
    points: [
      { title: 'Components as written', body: 'Self-closing and paired Vue tags are recognized and kept, props and all.', link: { label: 'Custom syntax', href: '/docs/features/editor-compatibility/' } },
      { title: 'Containers are plain text', body: '`::: tip` and `::: warning` aren’t visual callouts yet. They show as text in the page and are saved untouched if nobody edits them.' },
      { title: 'Code blocks, highlighted', body: 'Samples open in a code block with a language menu, and paragraphs around them stay a normal document.' },
    ],
  },
  data: {
    title: 'One place for the version number',
    description: 'Facts repeated across docs go stale first. Keep them in a data file your pages and config import, and let the release manager change it in a form.',
    file: {
      path: 'data/release.json',
      lang: 'json',
      code: `{
  "current": "2.8.0",
  "node": "20 or later",
  "betaOpen": false,
  "statusPage": "https://status.orderly.example",
  "support": "support@orderly.example"
}`,
      edits: [['"current": "2.8.0"', '"current": "2.9.0"'], ['"betaOpen": false', '"betaOpen": true']],
    },
    crumbs: ['Site data', 'Release'],
    fields: [
      { label: 'Current', value: '2.8.0', edit: '2.9.0' },
      { label: 'Node', value: '20 or later' },
      { label: 'Beta open', toggle: 'Show how to join the beta' },
      { label: 'Support', value: 'support@orderly.example' },
    ],
    points: [
      { title: 'Found in data/', body: 'Setup suggests forms for JSON, YAML and TOML files in a `data/` folder. You can add any other file by hand.', link: { label: 'How site data works', href: '/docs/features/site-data/' } },
      { title: 'Use it in a page', body: 'Import the file in a client component or in `config.ts`, and every mention updates with the next build.' },
      { title: 'Only what you choose', body: 'People see the files you’ve added and nothing else. `config.ts` is TypeScript, so it’s never a form.' },
    ],
  },
  seo: {
    title: 'Find the questions your docs don’t answer yet',
    description: 'Connect Google Search Console or Bing. GitCMS shows the searches behind each guide, and the ones where no page of yours ranks well.',
    points: [
      { title: 'Add the sitemap plugin', body: 'With `@vuepress/plugin-sitemap`, GitCMS can suggest links between your pages and match each file to its live address.', link: { label: 'Internal links', href: '/docs/features/sitemaps-internal-links/' } },
      { title: 'Titles and descriptions', body: 'VuePress puts `title` and `description` in the page’s head. Both are fields, with a search preview beside them.' },
      { title: 'From search to draft', body: 'Select a search with no good page and it becomes an idea on your board, with its numbers in the notes.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
    ],
  },
  start: {
    title: 'Keep docs current with less typing',
    description: 'After setup, connect Claude, ChatGPT or another assistant to GitCMS and use these prompts. Each one ends in a draft for you to review.',
    paths: [
      { title: 'Pages that went out of date', body: 'Find old version numbers and steps across a folder, and fix them in one reviewable task.', prompts: ['refresh-outdated-posts'] },
      { title: 'The same wording in ten places', body: 'Rename a feature or change a price everywhere it’s mentioned.', prompts: ['update-copy-across-pages'] },
      { title: 'Pages that don’t link to each other', body: 'Add links between related guides, using pages that really exist.', prompts: ['add-internal-links'] },
    ],
  },
  fit: {
    gitcms: gitcmsFit('People who don’t write Vue keep your docs up to date.', 'You want to keep your theme, or move to VitePress later with the same Markdown.'),
    others: [
      { product: 'gitbook', when: 'You’d rather use a hosted docs platform than run your own site.' },
      { product: 'mintlify', when: 'You want hosted docs that stay as MDX in your repository, including on GitLab or Bitbucket.' },
      { product: 'decap-cms', when: 'You want a free admin page on your own site and will set up its sign-in.' },
    ],
  },
  faqs: [
    { question: 'Is there a CMS for VuePress?', answer: 'Yes. GitCMS detects a .vuepress config and edits the Markdown pages in your GitHub repository. Any CMS that edits Markdown files, such as Decap CMS, can work with VuePress too, because VuePress only needs the files.' },
    { question: 'Does GitCMS support ::: tip containers?', answer: 'They’re kept, but not shown as callouts. A container appears as plain text in the editor and is saved exactly as written if nobody edits it. If someone does edit it, they should leave the ::: markers in place.' },
    { question: 'Does it work with VitePress?', answer: 'Yes. VitePress isn’t detected by name, so choose the content folder yourself during setup. GitHub-style alerts, which VitePress renders, open as visual callouts.' },
    { question: 'Can editors change the sidebar?', answer: 'Not in config.ts, because it’s code. If you move the sidebar into a JSON file and import it, you can add that file as site data and edit it as a form.' },
    { question: 'Do writers need Node.js or a local copy?', answer: 'No. They edit in the browser. Your host runs the VuePress build when a change is published.' },
    { question: 'Should I move from VuePress to VitePress first?', answer: 'You don’t have to. GitCMS works with what you have now, and the Markdown and front matter carry over if you move later.' },
  ],
}
