import { gitcmsFit } from './shared'
import type { FrameworkShowcase } from './types'

export const nuxtjs: FrameworkShowcase = {
  seoDescription: 'A CMS for Nuxt sites: edit Nuxt Content’s Markdown and data files visually, see what people search on Google, and let agents draft what to fix next.',
  lead: 'Your clients edit their own pages in a visual editor and stop emailing you changes. GitCMS uses the Markdown and data files Nuxt Content already turns into pages. Your Vue components and queries stay in code, with no module to install.',
  footerFile: 'data/footer.yml',
  entry: { collection: 'Work', title: 'Harbour Hotel' },
  collections: {
    title: 'Nuxt Content, with an editor for everyone else',
    description: 'You define collections in `content.config.ts` and query them in Vue. GitCMS finds the same folders under `content/` and gives each front matter key a field.',
    names: ['Work', 'Journal', 'Pages'],
    folder: { line: "source: 'work/*.md'" },
    files: [
      {
        path: 'content.config.ts',
        lang: 'ts',
        code: `export default defineContentConfig({
  collections: {
    work: defineCollection({
      type: 'page',
      source: 'work/*.md',
      schema: z.object({
        client: z.string(),
        year: z.number(),
        services: z.array(z.string()),
        cover: z.string(),
      }),
    }),
  },
})`,
      },
      {
        path: 'content/work/harbour-hotel.md',
        lang: 'yaml',
        code: `---
title: Harbour Hotel
client: Harbour Hotels Group
year: 2026
services: [Identity, Signage]
cover: /images/work/harbour.jpg
---`,
      },
    ],
    fields: [
      { label: 'Client', key: 'client', kind: 'text', value: 'Harbour Hotels Group', hint: 'Plain text' },
      { label: 'Year', key: 'year', kind: 'number', value: '2026', hint: 'A number, as your schema expects' },
      { label: 'Services', key: 'services', kind: 'chips', value: 'Identity, Signage', hint: 'Offers the services other projects use' },
      { label: 'Cover', key: 'cover', kind: 'image', value: 'harbour.jpg', hint: 'Picked from public/' },
    ],
    note: 'Suggested from the projects already in the folder. Rename a label or make a field required in Site settings.',
    points: [
      { title: 'Same folders, two views', body: 'Your Vue code queries `content/work/` as a collection. Your client sees a list called Work. Neither knows about the other.', link: { label: 'How collections work', href: '/docs/features/collections/' } },
      { title: 'Numbered files keep working', body: 'GitCMS edits files where they are, so ordering prefixes such as `1.about.md` aren’t renamed behind your back.' },
      { title: 'i18n from your config', body: 'Languages declared under `i18n` in `nuxt.config` are read during setup, and matching folders are grouped as translations.', link: { label: 'Multilingual sites', href: '/docs/features/localization-i18n/' } },
    ],
  },
  markdown: {
    title: 'MDC components, safe from stray edits',
    description: 'People edit the text in a document. Each `::component` sits in its own labelled block, so its slots and props aren’t touched by accident.',
    file: {
      path: 'content/work/harbour-hotel.md',
      lang: 'md',
      code: `## The brief

Three buildings, one name, and nobody could find reception.

::quote{author="Mina Cho"}
Guests stopped asking us for directions.
::

- 140 signs across three sites
- One typeface, drawn for the hotel`,
      edits: [['could find reception.', 'could find reception. We had ten weeks before the season opened.']],
    },
    heading: 'The brief',
    text: 'Three buildings, one name, and nobody could find reception.',
    added: ' We had ten weeks before the season opened.',
    block: { kind: 'source', label: 'Nuxt', code: `::quote{author="Mina Cho"}
Guests stopped asking us for directions.
::` },
    list: ['140 signs across three sites', 'One typeface, drawn for the hotel'],
    points: [
      { title: 'Block and inline MDC', body: 'Components with props and content are recognized and saved character for character when nobody edits them.', link: { label: 'Custom syntax', href: '/docs/features/editor-compatibility/' } },
      { title: 'A document, not a code tab', body: 'Headings, tables, images and links are edited in place. Type `/` to insert one.', link: { label: 'The visual editor', href: '/features/visual-editor/' } },
      { title: 'Small changes', body: 'A paragraph nobody touched is saved as it was, so reviewing a client’s edit takes seconds.' },
    ],
  },
  data: {
    title: 'Contact details don’t belong in a .vue file',
    description: 'Put navigation, contact details and opening hours in a JSON or YAML file, import it, and let your client keep it current.',
    file: {
      path: 'data/studio.yml',
      lang: 'yaml',
      code: `# Footer and contact page
email: hello@northquay.studio
phone: 555-0164
address: 3 North Quay
taking_projects: false
next_opening: March 2027`,
      edits: [['address: 3 North Quay', 'address: 27 Foundry Lane'], ['taking_projects: false', 'taking_projects: true']],
    },
    crumbs: ['Site data', 'Studio'],
    fields: [
      { label: 'Email', value: 'hello@northquay.studio' },
      { label: 'Phone', value: '555-0164' },
      { label: 'Address', value: '3 North Quay', edit: '27 Foundry Lane' },
      { label: 'Taking projects', toggle: 'Show “Start a project” in the header' },
    ],
    points: [
      { title: 'Found in data/', body: 'Setup suggests forms for JSON, YAML and TOML files in `data/`. Add others, such as data collections inside `content/`, yourself.', link: { label: 'How site data works', href: '/docs/features/site-data/' } },
      { title: 'app.config stays in code', body: 'TypeScript files aren’t edited. Keep theme settings there and move the words people change into data files.' },
      { title: 'Text in <template>', body: 'No CMS can edit words hardcoded in a Vue component. One prompt has your agent move them out.', link: { label: 'Get the prompt', href: '/prompts/make-site-client-editable/' } },
    ],
  },
  seo: {
    title: 'See what people search before they reach you',
    description: 'Connect Google Search Console or Bing. GitCMS shows the searches behind each page in `content/` and marks the ones close to page one.',
    points: [
      { title: 'Works with @nuxtjs/sitemap', body: 'GitCMS reads your sitemap to suggest internal links and to match each Markdown file to its live page.', link: { label: 'Internal links', href: '/docs/features/sitemaps-internal-links/' } },
      { title: 'Feed useSeoMeta', body: 'Pass each page’s title and description to `useSeoMeta`, and editors control the search result from two fields.' },
      { title: 'Checks while you write', body: 'Missing alt text, long titles, heading order and broken links show up beside the page, before anyone publishes.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
    ],
  },
  start: {
    title: 'Start from your Nuxt site as it is',
    description: 'If you use Nuxt Content, the setup prompt below is enough. These help with the rest.',
    paths: [
      { title: 'Copy stuck in Vue files', body: 'Have your agent move text from `<template>` into Markdown and data files, with the design unchanged.', prompts: ['make-site-client-editable'] },
      { title: 'Coming from WordPress', body: 'Turn the export into Markdown files with the front matter your collection’s schema expects.', prompts: ['convert-wordpress-posts-to-markdown'] },
      { title: 'A page that needs polish', body: 'Once GitCMS is connected to your assistant, it tightens the copy in a draft you approve.', prompts: ['tighten-page-copy'] },
    ],
  },
  fit: {
    gitcms: gitcmsFit('Clients and writers edit a site you keep building in Vue.', 'You want content to stay in your repository, not in another service.'),
    others: [
      { product: 'storyblok', when: 'Editors need a live visual preview, and you’re happy to fetch content from an API.' },
      { product: 'sanity', when: 'The same content also feeds a mobile app or other products.' },
      { product: 'decap-cms', when: 'You want a free admin page on your own site and will set up its sign-in.' },
    ],
  },
  faqs: [
    { question: 'What is the best CMS for Nuxt?', answer: 'If you use Nuxt Content, choose a CMS that edits the files in your content folder, such as GitCMS or Decap CMS, so your queries don’t change. If editors need a live visual preview and you don’t mind fetching content from an API, look at Storyblok. If the content feeds several apps, look at Sanity.' },
    { question: 'Does GitCMS work with Nuxt Content?', answer: 'Yes. It edits the Markdown files under content/ that Nuxt Content reads. Your content.config.ts, schemas and queryCollection calls stay as they are, and no module is added.' },
    { question: 'Can clients edit MDC components?', answer: 'They can edit the text around them freely. An MDC component opens as a labelled block showing its source, so someone who knows the syntax can change it there, and everyone else can leave it alone.' },
    { question: 'Do I need Nuxt Content to use GitCMS?', answer: 'No. Any Nuxt site that reads Markdown, JSON, YAML or TOML from its repository works. Nuxt Content is the easiest way to do it.' },
    { question: 'Does it work with static and server-rendered Nuxt sites?', answer: 'Yes. GitCMS saves content to your repository, and your host builds and deploys the app as usual, with nuxt generate or nuxt build.' },
    { question: 'What happens when an edit doesn’t match my schema?', answer: 'Fields in GitCMS are typed, so a number stays a number and you can make a field required. With review before publish, you can also check the draft on your host’s preview before it goes live.' },
  ],
}
