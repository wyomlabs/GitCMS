import { gitcmsFit } from './shared'
import type { FrameworkShowcase } from './types'

export const svelte: FrameworkShowcase = {
  seoDescription: 'A CMS for SvelteKit sites: edit Markdown, mdsvex and JSON visually, see which pages are close to page one of Google, and let agents draft the fix.',
  lead: 'Hand the site to whoever runs it. They edit in a visual editor and never open a `.svelte` file. GitCMS uses the Markdown and JSON your SvelteKit app already loads, so the app gains no dependency, API call or admin route.',
  footerFile: 'src/data/footer.json',
  entry: { collection: 'Recipes', title: 'Rye sourdough' },
  collections: {
    title: 'A glob import is all the content layer you need',
    description: 'SvelteKit has no content collections, and it doesn’t need them here. Keep Markdown in one folder, load it with `import.meta.glob`, and GitCMS finds the folder and suggests the fields.',
    names: ['Recipes', 'Journal', 'Pages'],
    folder: { line: '/src/content/recipes/*.md' },
    files: [
      {
        path: 'src/lib/recipes.ts',
        lang: 'ts',
        code: `export type Recipe = {
  title: string
  baked: string
  hours: number
  diet: string[]
  photo: string
}

const files = import.meta.glob<{ metadata: Recipe }>(
  '/src/content/recipes/*.md',
  { eager: true },
)

export const recipes = Object.values(files)
  .map((file) => file.metadata)`,
      },
      {
        path: 'src/content/recipes/rye-sourdough.md',
        lang: 'yaml',
        code: `---
title: Rye sourdough
baked: 2026-11-29
hours: 18
diet: [vegan, dairy-free]
photo: /images/rye.jpg
---`,
      },
    ],
    fields: [
      { label: 'Baked', key: 'baked', kind: 'date', value: 'Nov 29, 2026', hint: 'A date picker' },
      { label: 'Hours', key: 'hours', kind: 'number', value: '18', hint: 'A number, so it still sorts' },
      { label: 'Diet', key: 'diet', kind: 'chips', value: 'vegan, dairy-free', hint: 'Offers the labels you already use' },
      { label: 'Photo', key: 'photo', kind: 'image', value: 'rye.jpg', hint: 'Picked from static/' },
    ],
    note: 'Suggested from the recipes already in the folder. Keep them in step with your TypeScript type.',
    points: [
      { title: 'Out of src/routes', body: 'Pages scattered as `+page.md` files are hard to list or filter. One folder per type gives editors a tidy collection.', link: { label: 'How collections work', href: '/docs/features/collections/' } },
      { title: 'mdsvex, Velite or your own', body: 'GitCMS edits the files, not the loader, so any way of reading Markdown works.' },
      { title: 'Uploads in static/', body: 'Images go to `static/` and are linked from the site root, the way SvelteKit serves them.', link: { label: 'Media library', href: '/docs/features/media-management/' } },
    ],
  },
  markdown: {
    title: 'Svelte components stay in one piece',
    description: 'Writers change the text in a document. An mdsvex component sits in a labelled block beside it and is saved as you wrote it.',
    file: {
      path: 'src/content/recipes/rye-sourdough.md',
      lang: 'md',
      code: `## The night before

Mix the starter, rye flour and warm water, then cover the bowl.

<Tip title="No scale?">Use a 240 ml cup for the flour.</Tip>

- 100 g active starter
- 250 g dark rye flour`,
      edits: [['then cover the bowl.', 'then cover the bowl. It should smell sour by morning.']],
    },
    heading: 'The night before',
    text: 'Mix the starter, rye flour and warm water, then cover the bowl.',
    added: ' It should smell sour by morning.',
    block: { kind: 'source', label: 'SvelteKit', code: '<Tip title="No scale?">Use a 240 ml cup for the flour.</Tip>' },
    list: ['100 g active starter', '250 g dark rye flour'],
    points: [
      { title: 'Scripts are kept, too', body: 'A `<script>` block that imports components at the top of an mdsvex page isn’t flattened or moved.', link: { label: 'Custom syntax', href: '/docs/features/editor-compatibility/' } },
      { title: 'Use the .md extension', body: 'GitCMS opens `.md` and `.mdx` files. If your pages end in `.svx`, add `.md` to mdsvex’s `extensions` and rename them.' },
      { title: 'One line changed', body: 'Blocks nobody edits keep their formatting, so the history shows just the sentence someone added.' },
    ],
  },
  data: {
    title: 'The shop closes early on Friday. Let them say so.',
    description: 'Small facts change more often than pages do. Keep them in a JSON file, import it, and give the owner a form.',
    file: {
      path: 'src/data/shop.json',
      lang: 'json',
      code: `{
  "orderBy": "Thursday, 6pm",
  "collectFrom": "8am",
  "soldOut": false,
  "instagram": "https://instagram.example/crumb",
  "phone": "555-0127"
}`,
      edits: [['Thursday, 6pm', 'Wednesday, noon'], ['"soldOut": false', '"soldOut": true']],
    },
    crumbs: ['Site data', 'Shop'],
    fields: [
      { label: 'Order by', value: 'Thursday, 6pm', edit: 'Wednesday, noon' },
      { label: 'Collect from', value: '8am' },
      { label: 'Sold out', toggle: 'Replace the order form with a waiting list' },
      { label: 'Phone', value: '555-0127' },
    ],
    points: [
      { title: 'Import it like any module', body: '`import shop from "../data/shop.json"` keeps working, because saving doesn’t change the file’s shape.', link: { label: 'How site data works', href: '/docs/features/site-data/' } },
      { title: 'Found in src/data/', body: 'Setup suggests forms for data files there and in `data/`. Files elsewhere, such as `src/lib/`, can be added by hand.' },
      { title: 'Words inside .svelte files', body: 'No CMS can edit those. One prompt has your agent move them into Markdown or JSON, with the page unchanged.', link: { label: 'Get the prompt', href: '/prompts/make-site-client-editable/' } },
    ],
  },
  seo: {
    title: 'Small sites can rank. See where you’re close.',
    description: 'Connect Google Search Console or Bing. GitCMS lists the searches each page shows up for and marks the ones near page one.',
    points: [
      { title: 'Add a sitemap route', body: 'A `sitemap.xml/+server.ts` route is enough. GitCMS reads it to suggest internal links and match files to pages.', link: { label: 'Internal links', href: '/docs/features/sitemaps-internal-links/' } },
      { title: 'Fill <svelte:head>', body: 'Render the title and description from front matter, and the person writing the page controls the search result.' },
      { title: 'An idea list that isn’t guesswork', body: 'Pick searches you have no page for and they land on your content board as ideas, with the numbers attached.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
    ],
  },
  start: {
    title: 'Start from what you’ve built',
    description: 'Your coding agent does the setup. Copy the prompt that fits and paste it in your repository.',
    paths: [
      { title: 'Copy inside .svelte files', body: 'Move headlines, prices and opening hours into Markdown and JSON. The pages look exactly the same.', prompts: ['make-site-client-editable'] },
      { title: 'Coming from WordPress', body: 'Turn the export into Markdown files your glob import can load.', prompts: ['convert-wordpress-posts-to-markdown'] },
      { title: 'Handing over to a client', body: 'Write the email that tells them where to log in and what they can change.', prompts: ['write-client-handoff-email'] },
    ],
  },
  fit: {
    gitcms: gitcmsFit('You built the site in Svelte, and someone else will keep it current.', 'You don’t want an editor’s code in your bundle or your routes.'),
    others: [
      { product: 'storyblok', when: 'Editors need a live visual preview, and you’re happy to fetch content from an API.' },
      { product: 'sanity', when: 'The same content also feeds a mobile app or other products.' },
      { product: 'sveltia-cms', when: 'You want a free, open-source editor and will host its admin page yourself.' },
    ],
  },
  faqs: [
    { question: 'What is the best CMS for SvelteKit?', answer: 'For content that lives in the repository as Markdown or JSON, use a CMS that edits those files: GitCMS for a hosted editor with review and search data, or Sveltia CMS for a free admin page you host. For content served to several apps, use an API-based CMS such as Sanity or Storyblok and fetch it in your load functions.' },
    { question: 'Does GitCMS work with mdsvex?', answer: 'Yes, for pages with the .md extension. Svelte components and script blocks in them are kept as written. Pages ending in .svx need renaming, with .md added to the extensions option in your mdsvex config.' },
    { question: 'Does it work with plain Svelte, without SvelteKit?', answer: 'Yes, if the site reads content from files in a GitHub repository. GitCMS recognizes a project by its svelte.config file, and you can also set the framework in Site settings.' },
    { question: 'Do I have to prerender the site?', answer: 'No. Files loaded with import.meta.glob are bundled when the app builds, so prerendered and server-rendered pages both show the new content after your host deploys the change.' },
    { question: 'Can my client break the site?', answer: 'They can’t reach your components, routes or config. They see the collections and data files you’ve chosen, as fields. With review before publish, their change waits for you as a draft.' },
    { question: 'Does GitCMS add anything to my SvelteKit project?', answer: 'Only a .gitcms folder with its configuration. There’s no package, hook or admin route.' },
  ],
}
