import { gitcmsFit } from './shared'
import type { FrameworkShowcase } from './types'

export const zola: FrameworkShowcase = {
  seoDescription: 'A CMS for Zola sites: edit pages, TOML front matter and data files visually, see the searches behind each post, and let agents draft the next fix.',
  lead: 'Write from any browser, or hand that job to someone who doesn’t code. GitCMS edits the Markdown, TOML front matter and data files already in your Zola site, which is still one binary and a folder of files.',
  footerFile: 'data/footer.toml',
  entry: { collection: 'Notes', title: 'A quieter home server' },
  collections: {
    title: 'TOML front matter, typed and tidy',
    description: 'Every section under `content/` can be a collection. GitCMS reads the pages you have, gives each key a field, and writes TOML back between the same `+++` lines.',
    names: ['Notes', 'Projects'],
    folder: { path: 'content/notes/' },
    files: [
      {
        path: 'content/notes/quieter-home-server/index.md',
        lang: 'toml',
        code: `+++
title = "A quieter home server"
date = 2026-11-22
description = "Swapping two fans and a drive."
draft = false

[taxonomies]
tags = ["hardware", "self-hosting"]

[extra]
cover = "fans.jpg"
+++`,
      },
      {
        path: 'content/notes/_index.md',
        lang: 'toml',
        code: `+++
title = "Notes"
sort_by = "date"
paginate_by = 10
+++`,
      },
    ],
    fields: [
      { label: 'Date', key: 'date', kind: 'date', value: 'Nov 22, 2026', hint: 'A date picker' },
      { label: 'Description', key: 'description', kind: 'text', value: 'Swapping two fans and a drive.', hint: 'Used in search results' },
      { label: 'Draft', key: 'draft', kind: 'toggle', value: 'No', hint: 'Zola’s own draft flag' },
      { label: 'Taxonomies › Tags', key: 'tags', kind: 'chips', value: 'hardware, self-hosting', hint: 'Grouped, as in the file' },
      { label: 'Extra › Cover', key: 'cover', kind: 'image', value: 'fans.jpg', hint: 'Kept beside the page' },
    ],
    note: 'Suggested from the pages you already have. Tables such as [taxonomies] and [extra] become groups of fields.',
    points: [
      { title: 'Pages with assets', body: 'When a page is a folder with an `index.md`, images can be uploaded beside it, where Zola copies them along with the page.', link: { label: 'Entries as folders', href: '/docs/features/collections/#entries-as-folders' } },
      { title: 'Sections have their own page', body: '`_index.md` opens as the section’s page, pinned above its entries, so `sort_by` and friends aren’t mixed in with posts.' },
      { title: 'Choose “Other” as the framework', body: 'Zola and Hugo can both use a file called `config.toml`, so setup may say Hugo. Pick Other in Site settings, and Zola’s shortcodes are read correctly.' },
    ],
  },
  markdown: {
    title: 'Shortcodes survive the edit',
    description: 'Write in a document. Zola’s `{{ name() }}` and `{% name() %}` shortcodes sit in labelled blocks and are saved as they were.',
    file: {
      path: 'content/notes/quieter-home-server/index.md',
      lang: 'md',
      code: `## What made the noise

Two 40 mm fans did most of it, and the old drive did the rest.

{{ figure(src="fans.jpg", caption="Before and after") }}

- 52 dB before
- 31 dB after`,
      edits: [['did the rest.', 'did the rest. Both were cheap to replace.']],
    },
    heading: 'What made the noise',
    text: 'Two 40 mm fans did most of it, and the old drive did the rest.',
    added: ' Both were cheap to replace.',
    block: { kind: 'source', label: 'SSG Component', code: '{{ figure(src="fans.jpg", caption="Before and after") }}' },
    list: ['52 dB before', '31 dB after'],
    points: [
      { title: 'Inline and paired', body: '`{{ youtube(id="…") }}` and `{% quote() %}…{% end %}` are both recognized.', link: { label: 'Custom syntax', href: '/docs/features/editor-compatibility/' } },
      { title: 'Internal links that resolve', body: 'GitCMS links to a page’s public address. Links you wrote as `@/notes/page.md` are left as they are.' },
      { title: 'A plain change', body: 'Paragraphs you don’t touch aren’t rewrapped, so `git log` stays readable.' },
    ],
  },
  data: {
    title: 'load_data, with a form on top',
    description: 'A links page, a reading list, a set of projects: keep it in a data file, load it in a template, and edit it without hunting for a bracket.',
    file: {
      path: 'data/now.toml',
      lang: 'toml',
      code: `# Shown on the homepage
reading = "The Soul of a New Machine"
building = "A weather station"
city = "Porto"
open_to_work = false`,
      edits: [['A weather station', 'A split keyboard'], ['open_to_work = false', 'open_to_work = true']],
    },
    crumbs: ['Site data', 'Now'],
    fields: [
      { label: 'Reading', value: 'The Soul of a New Machine' },
      { label: 'Building', value: 'A weather station', edit: 'A split keyboard' },
      { label: 'City', value: 'Porto' },
      { label: 'Open to work', toggle: 'Add a contact link to the homepage' },
    ],
    points: [
      { title: 'TOML, JSON or YAML', body: 'Setup suggests forms for files in `data/`. Comments and key order are kept when you save.', link: { label: 'How site data works', href: '/docs/features/site-data/' } },
      { title: 'Part of config.toml', body: 'You can add just the `[extra]` section of your config as a form and leave the rest of the file alone.' },
      { title: 'Words in a template', body: 'Text inside `templates/` can’t be edited by a CMS. One prompt has an agent move it into content or data.', link: { label: 'Get the prompt', href: '/prompts/make-site-client-editable/' } },
    ],
  },
  seo: {
    title: 'Find out which posts people actually want',
    description: 'Connect Google Search Console or Bing. GitCMS shows the searches behind each page, which is a better guide to your next post than a blank file.',
    points: [
      { title: 'Zola already made the sitemap', body: 'It writes `sitemap.xml` on every build. GitCMS reads it to suggest links between your pages.', link: { label: 'Internal links', href: '/docs/features/sitemaps-internal-links/' } },
      { title: 'Old posts, new life', body: 'Pages ranking between 4 and 20 are marked “Near page one”. Improving one is often easier than writing something new.' },
      { title: 'Titles and descriptions', body: 'Both are fields, with a preview of the search result that changes as you type.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
    ],
  },
  start: {
    title: 'Start from your content folder',
    description: 'If your pages are in `content/`, the setup prompt below is enough. These help with the rest.',
    paths: [
      { title: 'Words in your templates', body: 'Have an agent move the bio, links and headlines out of `templates/` and into files you can edit.', prompts: ['make-site-client-editable'] },
      { title: 'Coming from WordPress', body: 'Turn the export into Markdown files. Ask for TOML front matter with tags under `[taxonomies]`.', prompts: ['convert-wordpress-posts-to-markdown'] },
      { title: 'Posts that need a description', body: 'Once GitCMS is connected to your assistant, it drafts the missing ones for your review.', prompts: ['write-meta-descriptions'] },
    ],
  },
  fit: {
    gitcms: gitcmsFit('You want to write from any browser, without cloning the repository.', 'You’d rather not add an admin page and its sign-in to a static site.'),
    others: [
      { product: 'pages-cms', when: 'You want a free, open-source editor and don’t need review before publish.' },
      { product: 'sveltia-cms', when: 'You want a free, open-source admin page and will host it yourself.' },
      { product: 'decap-cms', when: 'Your repository is on Bitbucket or Azure DevOps.' },
    ],
  },
  faqs: [
    { question: 'Is there a CMS for Zola?', answer: 'Yes. Zola builds from Markdown files with TOML front matter, so any CMS that edits those files in your repository can work. GitCMS does it as a hosted app. Decap CMS, Sveltia CMS and Pages CMS are free alternatives you configure by hand.' },
    { question: 'Does GitCMS support TOML front matter?', answer: 'Yes. Pages are read and saved as TOML between +++ lines, including tables such as [taxonomies] and [extra], which become groups of fields.' },
    { question: 'Why does setup say my Zola site is Hugo?', answer: 'Both can use a file called config.toml, so GitCMS may read it as Hugo. Open Site settings and set Framework to Other. Your content isn’t changed by this; it only affects how shortcodes are shown.' },
    { question: 'What happens to Zola shortcodes?', answer: 'They’re kept as written. A shortcode on its own line opens as a labelled block with its code, apart from the text around it.' },
    { question: 'Can I edit config.toml?', answer: 'You can add one section of it, such as [extra], as a form. The rest of the file stays out of sight and isn’t changed when you save.' },
    { question: 'Where does the site build?', answer: 'Where it builds now. Publishing saves the change to your default branch, and Cloudflare, Netlify, Vercel or your own workflow runs zola build.' },
  ],
}
