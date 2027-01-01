import { gitcmsFit } from './shared'
import type { FrameworkShowcase } from './types'

export const docusaurus: FrameworkShowcase = {
  seoDescription: 'A CMS for Docusaurus: edit docs, blog posts and authors.yml visually, see the questions people search, and let agents draft the answers for review.',
  lead: 'Support and product fix a docs page themselves, and engineers approve it. GitCMS edits the docs, blog and `authors.yml` you already have, while your sidebars, versions and plugins stay in code.',
  footerFile: 'data/footer.json',
  entry: { collection: 'Docs', title: 'Rate limits' },
  collections: {
    title: 'Docs and blog, found from your config',
    description: 'Setup reads the `docs` and `blog` paths from `docusaurus.config.ts`, then suggests a field for each front matter key your pages use.',
    names: ['Docs', 'Blog'],
    folder: { line: "path: 'docs'" },
    files: [
      {
        path: 'docusaurus.config.ts',
        lang: 'ts',
        code: `const config: Config = {
  title: 'Parcel API',
  url: 'https://docs.parcelapi.dev',
  baseUrl: '/',
  presets: [
    [
      'classic',
      {
        docs: { path: 'docs', sidebarPath: './sidebars.ts' },
        blog: { path: 'blog', showReadingTime: true },
      } satisfies Preset.Options,
    ],
  ],
}`,
      },
      {
        path: 'docs/guides/rate-limits.md',
        lang: 'yaml',
        code: `---
title: Rate limits
sidebar_label: Rate limits
sidebar_position: 4
description: How many requests you can make, and what happens after.
tags: [api, errors]
---`,
      },
    ],
    fields: [
      { label: 'Sidebar label', key: 'sidebar_label', kind: 'text', value: 'Rate limits', hint: 'The name in the sidebar' },
      { label: 'Sidebar position', key: 'sidebar_position', kind: 'number', value: '4', hint: 'A number' },
      { label: 'Description', key: 'description', kind: 'text', value: 'How many requests you can make, and what happens after.', hint: 'Used in search results' },
      { label: 'Tags', key: 'tags', kind: 'chips', value: 'api, errors', hint: 'Offers the tags you have' },
    ],
    note: 'Suggested from the pages already in docs. Fields writers shouldn’t touch, such as slug or id, can be left off the form.',
    points: [
      { title: '.md or .mdx, read correctly', body: 'Docusaurus compiles `.md` as MDX unless told otherwise. GitCMS follows your `markdown.format` setting and each page’s own `format`.', link: { label: 'Set up Docusaurus', href: '/docs/getting-started/frameworks/docusaurus/' } },
      { title: 'Folders with an index', body: 'An `index.md` opens as its folder’s own page, so the structure in GitCMS matches the one in your sidebar.' },
      { title: 'Versioned docs', body: 'Each folder in `versioned_docs/` can be its own collection. Add the versions people still edit and leave out the rest.' },
    ],
  },
  markdown: {
    title: 'Admonitions and tabs, as blocks',
    description: 'Writers pick a type from a menu and edit the text. The file keeps `:::warning` and `<Tabs>` the way Docusaurus wants them.',
    file: {
      path: 'docs/guides/rate-limits.md',
      lang: 'md',
      code: `## When you hit the limit

The API returns 429 with a Retry-After header.

:::warning[Don’t retry in a loop]

Wait for the number of seconds in the header.

:::

- 100 requests a minute on Starter
- 1,000 requests a minute on Scale`,
      edits: [['Retry-After header.', 'Retry-After header. Limits reset every minute.']],
    },
    heading: 'When you hit the limit',
    text: 'The API returns 429 with a Retry-After header.',
    added: ' Limits reset every minute.',
    block: { kind: 'component', name: 'Callout', props: [['Type', 'warning'], ['Title', 'Don’t retry in a loop']], body: 'Wait for the number of seconds in the header.' },
    list: ['100 requests a minute on Starter', '1,000 requests a minute on Scale'],
    points: [
      { title: 'Tabs that stay in sync', body: 'Rename, add or reorder tabs. A renamed tab keeps its `value`, so `defaultValue` and `groupId` still match.', link: { label: 'What you can edit', href: '/docs/features/editor-compatibility/' } },
      { title: 'Heading ids', body: 'Anchors such as `{#errors}` and HTML comments are understood, so deep links into your docs keep working.' },
      { title: 'Your own components', body: 'Approve a React component once, and writers fill in its props instead of typing JSX.' },
    ],
  },
  data: {
    title: 'Let people update their own author bio',
    description: 'Setup finds `blog/authors.yml` and opens it as a table of people, so a new job title doesn’t wait for an engineer.',
    file: {
      path: 'blog/authors.yml',
      lang: 'yaml',
      code: `priya:
  name: Priya Nair
  title: Support engineer
  url: https://github.com/priya-example
  image_url: /img/authors/priya.jpg

tom:
  name: Tom Okafor
  title: Head of developer relations
  url: https://github.com/tom-example
  image_url: /img/authors/tom.jpg`,
      edits: [['title: Support engineer', 'title: Docs lead'], ['priya.jpg', 'priya-2027.jpg']],
    },
    crumbs: ['Authors', 'Priya Nair'],
    fields: [
      { label: 'Name', value: 'Priya Nair' },
      { label: 'Title', value: 'Support engineer', edit: 'Docs lead' },
      { label: 'Url', value: 'https://github.com/priya-example' },
      { label: 'Image url', value: '/img/authors/priya.jpg', edit: '/img/authors/priya-2027.jpg' },
    ],
    points: [
      { title: 'One person, one row', body: 'Search, add, duplicate or remove authors. Each one’s key is its id, and two can’t share one.', link: { label: 'Lists and maps', href: '/docs/features/site-data/#lists-and-maps-of-items' } },
      { title: 'Posts pick a name', body: 'Make `authors` a reference field, and writers pick people by name. The key is what’s saved, so `authors: [priya]` is never a typo.' },
      { title: 'Sidebars stay in code', body: '`sidebars.ts` and `_category_.json` aren’t forms by default. You can add a JSON file if you want writers to change it.' },
    ],
  },
  seo: {
    title: 'Your docs get searched. See for what.',
    description: 'Connect Google Search Console or Bing. GitCMS shows the questions that lead to each page, and the ones where nothing ranks well yet.',
    points: [
      { title: 'Uses the sitemap you have', body: 'The classic preset already builds `sitemap.xml`. GitCMS reads it to suggest internal links between docs, posts and pages.', link: { label: 'Internal links', href: '/docs/features/sitemaps-internal-links/' } },
      { title: 'Questions become docs', body: 'Searches phrased as questions are marked. Pick a few and they become ideas on your content board.' },
      { title: 'Search data beside the page', body: 'Whoever edits a page sees the searches it shows for, so the heading can use the reader’s own words.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
    ],
  },
  start: {
    title: 'Docs fall behind. Give an agent the first draft.',
    description: 'After setup, connect Claude, ChatGPT or another assistant to GitCMS and use these prompts. Each one ends in a draft for you to review.',
    paths: [
      { title: 'A release to write up', body: 'Paste your release notes and get a blog post that follows your site’s structure.', prompts: ['draft-post-from-release-notes'] },
      { title: 'Pages that went out of date', body: 'Find old names, prices and steps across a folder, and fix them in one reviewable task.', prompts: ['refresh-outdated-posts'] },
      { title: 'Answers buried in the page', body: 'Put a direct answer at the top of each page, where readers and AI assistants look first.', prompts: ['add-direct-answer-intros'] },
    ],
  },
  fit: {
    gitcms: gitcmsFit('Support, product and marketing should fix docs without waiting on engineering.', 'You want to keep your own Docusaurus site, theme and plugins.'),
    others: [
      { product: 'gitbook', when: 'You’d rather use a hosted docs platform than run a Docusaurus site.' },
      { product: 'mintlify', when: 'You want hosted docs that stay as MDX in your repository, including on GitLab or Bitbucket.' },
      { product: 'decap-cms', when: 'You want a free admin page on your own site and will set up its sign-in.' },
    ],
  },
  faqs: [
    { question: 'Is there a CMS for Docusaurus?', answer: 'Yes. GitCMS detects Docusaurus and edits its docs, blog posts and authors file in your GitHub repository, with admonitions and tabs as visual blocks. Docusaurus itself doesn’t include an editor, only an “Edit this page” link to the file on GitHub.' },
    { question: 'Can non-developers edit Docusaurus docs?', answer: 'Yes. They sign in with Google, edit the page in a visual editor and send it for review. They don’t need a GitHub account, and they never see a branch or a pull request.' },
    { question: 'Does GitCMS support Docusaurus admonitions?', answer: 'Yes. Blocks such as :::note, :::tip and :::warning open as callouts with a type menu, an editable title and a body, and are saved in the same syntax.' },
    { question: 'Can I keep docs as code?', answer: 'Yes, that’s the idea. The Markdown stays in your repository, engineers keep editing it in their own tools, and changes made in GitCMS land in the same history, or wait there as drafts for review.' },
    { question: 'How does it handle versioned docs?', answer: 'Docusaurus keeps each version in its own folder. Add the versions people still edit as separate collections, and leave older ones out so nobody changes them by mistake.' },
    { question: 'Can AI agents update our docs through GitCMS?', answer: 'Yes. Assistants such as Claude or ChatGPT, once connected to GitCMS, can read your docs and draft changes. With review before publish, a person approves them before they ship.' },
    { question: 'Should I move to GitBook or Mintlify instead?', answer: 'Move if you don’t want to run a docs site at all, because both host it for you. Stay on Docusaurus if you rely on its plugins, React components or versioning, and add an editor on top.' },
  ],
}
