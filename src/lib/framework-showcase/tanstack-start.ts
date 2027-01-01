import { gitcmsFit } from './shared'
import type { FrameworkShowcase } from './types'

export const tanstackStart: FrameworkShowcase = {
  seoDescription: 'A CMS for TanStack Start sites: edit Markdown, MDX and JSON visually, see the Google searches behind each page, and let agents draft the next fix.',
  lead: 'Your team writes in a visual editor instead of asking you for changes. GitCMS edits the Markdown, MDX and JSON your route loaders already read, every change is saved to your code, and your app gets no new dependency.',
  footerFile: 'src/data/footer.json',
  entry: { collection: 'Changelog', title: 'Bulk export' },
  collections: {
    title: 'Typed for your loaders, simple for your team',
    description: 'TanStack Start leaves the content layer to you. If you use Content Collections, setup reads your folders from its config, then suggests fields from the entries you already have.',
    names: ['Changelog', 'Blog', 'Docs'],
    folder: { line: "directory: 'content/changelog'" },
    files: [
      {
        path: 'content-collections.ts',
        lang: 'ts',
        code: `const changelog = defineCollection({
  name: 'changelog',
  directory: 'content/changelog',
  include: '*.mdx',
  schema: z.object({
    title: z.string(),
    version: z.string(),
    date: z.string(),
    area: z.array(z.string()),
    breaking: z.boolean(),
    content: z.string(),
  }),
})

export default defineConfig({ content: [changelog] })`,
      },
      {
        path: 'content/changelog/bulk-export.mdx',
        lang: 'yaml',
        code: `---
title: Bulk export
version: 3.8.0
date: "2026-12-10"
area: [Exports, API]
breaking: false
---`,
      },
    ],
    fields: [
      { label: 'Version', key: 'version', kind: 'text', value: '3.8.0', hint: 'Plain text, as your schema has it' },
      { label: 'Date', key: 'date', kind: 'date', value: 'Dec 10, 2026', hint: 'A date picker' },
      { label: 'Area', key: 'area', kind: 'chips', value: 'Exports, API', hint: 'Offers the areas other entries use' },
      { label: 'Breaking', key: 'breaking', kind: 'toggle', value: 'No', hint: 'True or false in the file' },
    ],
    note: 'Suggested from the releases you’ve already written up. Change a label or a type in Site settings.',
    points: [
      { title: 'One folder per collection', body: 'Keep content in its own folder, outside `src/routes/`. GitCMS and your agent then agree on where words live.', link: { label: 'How collections work', href: '/docs/features/collections/' } },
      { title: 'Your schema still checks', body: 'Content Collections validates every entry when the app builds, so a value it rejects stops the build and the live site stays as it was.' },
      { title: 'Works without Content Collections', body: 'Files read with `import.meta.glob` or a server function work too. Setup looks for folders of Markdown and MDX.' },
    ],
  },
  markdown: {
    title: 'Release notes your whole team can write',
    description: 'Support and product write in a document and fill in your MDX components. You check one changed line instead of writing it.',
    file: {
      path: 'content/changelog/bulk-export.mdx',
      lang: 'mdx',
      code: `## Export everything at once

Select a project and export every report in it as CSV.

<TryIt label="Open exports" to="/exports" />

- Runs in the background
- Emails you when it’s done`,
      edits: [['in it as CSV.', 'in it as CSV. Exports over 1 GB arrive as a zip file.']],
    },
    heading: 'Export everything at once',
    text: 'Select a project and export every report in it as CSV.',
    added: ' Exports over 1 GB arrive as a zip file.',
    block: { kind: 'component', name: 'TryIt', props: [['label', 'Open exports'], ['to', '/exports']] },
    list: ['Runs in the background', 'Emails you when it’s done'],
    points: [
      { title: 'Components as forms', body: 'Approve a component once in Site settings, and editors fill in its props instead of typing JSX.', link: { label: 'Custom components', href: '/docs/features/editor-compatibility/' } },
      { title: 'Files your agent can read', body: 'Content stays beside the routes that use it, so Claude Code or Cursor can change a component and the pages that use it together.' },
      { title: 'Drafts come back', body: 'If a tab closes mid-sentence, the editor offers the unsaved text next time and warns you if the file has changed since.', link: { label: 'The visual editor', href: '/features/visual-editor/' } },
    ],
  },
  data: {
    title: 'Settings your app imports, edited as a form',
    description: 'Banners, plans and links don’t need a feature flag service. Keep them in a JSON file, import it, and let the team change it.',
    file: {
      path: 'src/data/announcement.json',
      lang: 'json',
      code: `{
  "enabled": false,
  "message": "Bulk export is in beta",
  "linkLabel": "Read the changelog",
  "linkTo": "/changelog/bulk-export"
}`,
      edits: [['"enabled": false', '"enabled": true'], ['Bulk export is in beta', 'Bulk export is here']],
    },
    crumbs: ['Site data', 'Announcement'],
    fields: [
      { label: 'Enabled', toggle: 'Show the bar on every page' },
      { label: 'Message', value: 'Bulk export is in beta', edit: 'Bulk export is here' },
      { label: 'Link label', value: 'Read the changelog' },
      { label: 'Link to', value: '/changelog/bulk-export' },
    ],
    points: [
      { title: 'Typed imports keep working', body: 'A saved file has the same keys in the same order, so `import announcement from "@/data/announcement.json"` still type-checks.' },
      { title: 'Lists open as tables', body: 'A JSON array of plans, links or testimonials gets rows you can search, add and edit.', link: { label: 'How site data works', href: '/docs/features/site-data/' } },
      { title: 'Text inside route files', body: 'A CMS can’t edit text written in a route component. Have your agent move it into content files first.', link: { label: 'Get the prompt', href: '/prompts/make-site-client-editable/' } },
    ],
  },
  seo: {
    title: 'Find the pages worth another hour',
    description: 'Connect Google Search Console or Bing. GitCMS groups searches by page, marks the ones near page one or losing clicks, and puts the ones you pick on your content board.',
    points: [
      { title: 'Publish a sitemap', body: 'Serve a `sitemap.xml` with your deployed site. GitCMS reads it to suggest internal links and to match files to live pages.', link: { label: 'Internal links', href: '/docs/features/sitemaps-internal-links/' } },
      { title: 'Feed your route’s head', body: 'Pass each entry’s title and description to the route’s `head` option, and editors control what search results show.' },
      { title: 'Questions, marked', body: 'Searches phrased as questions get their own badge, so you can answer them on the page in plain words.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
    ],
  },
  start: {
    title: 'Start from your app as it is',
    description: 'TanStack Start is new, but the files it reads aren’t. Copy a prompt and paste it into your coding agent.',
    paths: [
      { title: 'Copy lives in route files', body: 'Have your agent move the text into Markdown and JSON, and load it in your routes. The design doesn’t change.', prompts: ['make-site-client-editable'] },
      { title: 'A blog on WordPress', body: 'Turn the export into Markdown with the frontmatter your schema expects.', prompts: ['convert-wordpress-posts-to-markdown'] },
      { title: 'A release to announce', body: 'Once GitCMS is connected to your assistant, it drafts the post from your release notes and leaves it for review.', prompts: ['draft-post-from-release-notes'] },
    ],
  },
  fit: {
    gitcms: gitcmsFit('Content belongs in the repository, next to the routes that load it.', 'You’d rather not add a CMS package to a framework that’s still moving fast.'),
    others: [
      { product: 'sanity', when: 'The same content also feeds a mobile app or other products over an API.' },
      { product: 'strapi', when: 'You want a self-hosted admin and API with your own database.' },
      { product: 'sveltia-cms', when: 'You want a free, open-source editor and will host its admin page yourself.' },
    ],
  },
  faqs: [
    { question: 'Is there a CMS for TanStack Start?', answer: 'Yes. GitCMS detects TanStack Start and edits the Markdown, MDX, JSON, YAML and TOML files in your repository. It doesn’t need a TanStack plugin, because your app keeps reading the same files. API-based CMSs such as Sanity or Strapi also work, by fetching content in your loaders.' },
    { question: 'Does it work with Content Collections?', answer: 'Yes. Setup reads content-collections.ts for each collection’s name and directory, then suggests fields from your entries. Your schema keeps validating them when the app builds.' },
    { question: 'Where should content live in a TanStack Start app?', answer: 'In its own folder, such as content/blog/, with one folder for each type of content. Keep it out of src/routes/, so routing and writing don’t get in each other’s way.' },
    { question: 'Do edits need a redeploy?', answer: 'If your app reads content at build time, yes: publishing saves the change to your repository, and your host deploys it as usual. Every version stays in your Git history and can be reverted.' },
    { question: 'Can AI agents edit the content too?', answer: 'Yes. A coding agent can edit the files in the repository, and assistants such as Claude or ChatGPT can draft through GitCMS, with the same fields, rules and review as everyone else.' },
    { question: 'How does GitCMS know my app uses TanStack Start?', answer: 'It looks for a Vite config together with a generated route tree (src/routeTree.gen.ts) or an app.config file. You can set the framework yourself in Site settings if your layout is different.' },
  ],
}
