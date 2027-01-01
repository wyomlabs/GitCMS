import { gitcmsFit } from './shared'
import type { FrameworkShowcase } from './types'

export const mkdocs: FrameworkShowcase = {
  seoDescription: 'A CMS for MkDocs and Material: edit Markdown docs visually, see what readers search on Google, and let agents draft the missing answers for review.',
  lead: 'The people who know the answer can fix the page themselves, in a visual editor. GitCMS edits the Markdown in your MkDocs `docs/` folder. `mkdocs.yml` stays with you, and there’s nothing to install in your Python environment.',
  footerFile: 'data/footer.yml',
  entry: { collection: 'How to', title: 'Rotate an API key' },
  collections: {
    title: 'Your docs folder, as a list people can use',
    description: 'GitCMS finds the Markdown under `docs/` and turns page metadata into fields: the title, description, tags and status that Material for MkDocs reads.',
    names: ['How to', 'Reference', 'Runbooks'],
    folder: { path: 'docs/how-to/' },
    files: [
      {
        path: 'docs/how-to/rotate-api-key.md',
        lang: 'yaml',
        code: `---
title: Rotate an API key
description: Replace a key without downtime.
status: new
tags:
  - security
  - api
---`,
      },
      {
        path: 'mkdocs.yml',
        lang: 'yaml',
        code: `site_name: Platform handbook
site_url: https://handbook.example.org
theme:
  name: material
plugins:
  - search
  - tags
  - macros
nav:
  - Home: index.md
  - How-to guides: how-to/`,
      },
    ],
    fields: [
      { label: 'Description', key: 'description', kind: 'text', value: 'Replace a key without downtime.', hint: 'Used in search results' },
      { label: 'Status', key: 'status', kind: 'select', value: 'new', hint: 'The values your pages already use' },
      { label: 'Tags', key: 'tags', kind: 'chips', value: 'security, api', hint: 'Offers the tags you have' },
    ],
    note: 'Suggested from the pages already in docs. Pages with no metadata work too: their title comes from the file.',
    points: [
      { title: 'One folder, or many', body: 'Keep all of `docs/` as one collection, or split guides, reference and runbooks so each team sees its own.', link: { label: 'How collections work', href: '/docs/features/collections/' } },
      { title: 'No Node.js, no plugin', body: 'GitCMS is a hosted app. Your `requirements.txt`, theme and CI don’t change.' },
      { title: 'New pages and nav', body: 'A new page is a new file. If `nav` in `mkdocs.yml` lists pages one by one, add it there too.' },
    ],
  },
  markdown: {
    title: 'A page is text. Macros stay macros.',
    description: 'People edit the steps in a document. Jinja macros sit in their own labelled blocks and are saved as you wrote them.',
    file: {
      path: 'docs/how-to/rotate-api-key.md',
      lang: 'md',
      code: `## Create the new key

Open the console and create a second key for the same service.

{{ support_contact(team="platform") }}

- Deploy with the new key
- Wait for the old one to go quiet`,
      edits: [['for the same service.', 'for the same service. Keep the old key active for now.']],
    },
    heading: 'Create the new key',
    text: 'Open the console and create a second key for the same service.',
    added: ' Keep the old key active for now.',
    block: { kind: 'source', label: 'MkDocs', code: '{{ support_contact(team="platform") }}' },
    list: ['Deploy with the new key', 'Wait for the old one to go quiet'],
    points: [
      { title: 'mkdocs-macros', body: 'Macro calls and `{% if %}` or `{% for %}` blocks are recognized and kept character for character.', link: { label: 'Custom syntax', href: '/docs/features/editor-compatibility/' } },
      { title: 'Admonitions are plain text', body: '`!!! note` and `??? tip` aren’t visual callouts yet. They show as text in the page and are saved untouched if nobody edits them.' },
      { title: 'Paste a screenshot', body: 'Images go into your media folder and are linked for you, which is usually the step that stops people updating a runbook.', link: { label: 'Media library', href: '/docs/features/media-management/' } },
    ],
  },
  data: {
    title: 'Let the team update who’s on call',
    description: 'With the macros plugin, `include_yaml` loads a data file into your pages. GitCMS gives that file a form, and every page that uses it updates on the next build.',
    file: {
      path: 'data/oncall.yml',
      lang: 'yaml',
      code: `# Shown on every runbook
team: Platform
primary: Dana Reyes
channel: "#platform-help"
freeze: false
escalate_after: 30 minutes`,
      edits: [['primary: Dana Reyes', 'primary: Yusuf Demir'], ['freeze: false', 'freeze: true']],
    },
    crumbs: ['Site data', 'Oncall'],
    fields: [
      { label: 'Team', value: 'Platform' },
      { label: 'Primary', value: 'Dana Reyes', edit: 'Yusuf Demir' },
      { label: 'Channel', value: '#platform-help' },
      { label: 'Freeze', toggle: 'Warn readers about the deploy freeze' },
    ],
    points: [
      { title: 'Found in data/', body: 'Setup suggests forms for YAML, JSON and TOML files in a `data/` folder.', link: { label: 'How site data works', href: '/docs/features/site-data/' } },
      { title: 'Comments survive', body: 'Saving changes the values someone edited. The comments and order in your YAML stay.' },
      { title: 'mkdocs.yml stays yours', body: 'The theme, plugins and nav aren’t offered for editing, so a typo can’t take the whole site down.' },
    ],
  },
  seo: {
    title: 'See what readers of your public docs were looking for',
    description: 'Connect Google Search Console or Bing. GitCMS shows the searches each page appears for, and the questions where nothing of yours ranks well.',
    points: [
      { title: 'The sitemap is built in', body: 'MkDocs writes `sitemap.xml` when `site_url` is set. GitCMS reads it to suggest links between your pages.', link: { label: 'Internal links', href: '/docs/features/sitemaps-internal-links/' } },
      { title: 'Descriptions that help', body: 'Material uses each page’s `description` for search results. It’s a field, with a preview beside it.' },
      { title: 'Internal handbooks', body: 'Skip this part. Everything else works for docs that only your company can open.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
    ],
  },
  start: {
    title: 'Get the docs back up to date',
    description: 'After setup, connect Claude, ChatGPT or another assistant to GitCMS and use these prompts. Each one ends in a draft for you to review.',
    paths: [
      { title: 'Pages that went out of date', body: 'Find old names, versions and steps across a folder, and fix them in one reviewable task.', prompts: ['refresh-outdated-posts'] },
      { title: 'A service that changed its name', body: 'Update the wording on every page that mentions it.', prompts: ['update-copy-across-pages'] },
      { title: 'Long pages, buried answers', body: 'Put a direct answer at the top of each page, where readers and AI assistants look first.', prompts: ['add-direct-answer-intros'] },
    ],
  },
  fit: {
    gitcms: gitcmsFit('The people who know the answer aren’t the people who use Git.', 'You want to keep MkDocs, your theme and your Python tooling.'),
    others: [
      { product: 'gitbook', when: 'You’d rather use a hosted docs platform than build and host a site.' },
      { product: 'mintlify', when: 'You want hosted docs that stay as Markdown in your repository, including on GitLab or Bitbucket.' },
      { product: 'decap-cms', when: 'You want a free admin page on your own site and will set up its sign-in.' },
    ],
  },
  faqs: [
    { question: 'How do I move a Markdown docs site into a CMS so my team can edit it?', answer: 'You don’t have to move it. Connect the GitHub repository to a CMS that edits Markdown files in place, choose the docs folder, and invite your team. With GitCMS that takes one setup command, the files stay where they are, and MkDocs keeps building the site from them.' },
    { question: 'Is there a visual editor for MkDocs?', answer: 'Yes. GitCMS opens the Markdown files in your docs folder in a visual editor, with page metadata as fields. MkDocs itself only builds the site and has no editor.' },
    { question: 'Does it work with Material for MkDocs?', answer: 'Yes. Material is a theme, so your content is the same Markdown. Metadata it reads, such as description, tags and status, becomes fields. Admonitions and content tabs show as plain text in the editor and are kept as written.' },
    { question: 'Do editors need Python or a local build?', answer: 'No. They edit in the browser and sign in with Google. Your existing build runs when a change is published.' },
    { question: 'Can I require approval for changes to our docs?', answer: 'Yes. With review before publish, every edit waits as a draft with comments until someone approves it. You can also let trusted sites publish directly.' },
    { question: 'Does it work with GitHub Pages and mkdocs gh-deploy?', answer: 'Yes, if a workflow builds the site when your default branch changes. GitCMS saves changes to that branch and leaves the gh-pages branch to MkDocs. If you run gh-deploy by hand, you’ll still need to run it after a change.' },
    { question: 'Can it be used for a private internal handbook?', answer: 'Yes. Private GitHub repositories work, and people only see the sites you invite them to.' },
  ],
}
