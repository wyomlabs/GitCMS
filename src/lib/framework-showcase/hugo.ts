import { gitcmsFit } from './shared'
import type { FrameworkShowcase } from './types'

export const hugo: FrameworkShowcase = {
  seoDescription: 'A CMS for Hugo sites: edit posts, front matter and menus visually, see which pages are nearly on page one of Google, and let agents draft the fix.',
  lead: 'Writers publish posts without touching TOML, Git or a terminal. GitCMS edits the Markdown, front matter and `hugo.toml` settings your site already uses, your shortcodes stay as written, and there’s no `/admin` page to host.',
  footerFile: 'data/footer.toml',
  entry: { collection: 'Walks', title: 'Winter ridge walk' },
  collections: {
    title: 'TOML front matter, without the +++',
    description: 'Each section under `content/` becomes a collection. GitCMS reads the pages you have, suggests a field for each key, and saves in the format you already use: TOML, YAML or JSON.',
    names: ['Walks', 'News', 'Pages'],
    folder: { path: 'content/walks/' },
    files: [
      {
        path: 'content/walks/winter-ridge/index.md',
        lang: 'toml',
        code: `+++
title = 'Winter ridge walk'
date = 2027-01-16
distance = 11.5
difficulty = 'moderate'
tags = ['ridge', 'snow']
cover = 'ridge.jpg'
+++`,
      },
      {
        path: 'archetypes/walks.md',
        lang: 'toml',
        code: `+++
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
date = {{ .Date }}
distance = 0.0
difficulty = 'easy'
tags = []
cover = ''
+++`,
      },
    ],
    fields: [
      { label: 'Date', key: 'date', kind: 'date', value: 'Jan 16, 2027', hint: 'A date picker' },
      { label: 'Distance', key: 'distance', kind: 'number', value: '11.5', hint: 'A number, so it still sorts' },
      { label: 'Difficulty', key: 'difficulty', kind: 'select', value: 'moderate', hint: 'The values your walks already use' },
      { label: 'Tags', key: 'tags', kind: 'chips', value: 'ridge, snow', hint: 'Offers the tags you have' },
      { label: 'Cover', key: 'cover', kind: 'image', value: 'ridge.jpg', hint: 'Kept in the page bundle' },
    ],
    note: 'Suggested from the walks you’ve already published. Rename a label or lock the options in Site settings.',
    points: [
      { title: 'Page bundles', body: 'A leaf bundle is one entry. Images can be uploaded beside its `index.md`, where `.Resources.Get` finds them.', link: { label: 'Entries as folders', href: '/docs/features/collections/#entries-as-folders' } },
      { title: 'Section pages', body: '`_index.md` opens as the section’s own page, pinned above its entries, so nobody mistakes it for a post.' },
      { title: 'Languages', body: 'GitCMS reads `languages` from your Hugo config and groups translated folders such as `content/fr/` with the originals.', link: { label: 'Multilingual sites', href: '/docs/features/localization-i18n/' } },
    ],
  },
  markdown: {
    title: 'Shortcodes stay exactly as you wrote them',
    description: 'Writers edit the text around a shortcode in a document. The shortcode sits in its own labelled block, so it can’t be broken by accident.',
    file: {
      path: 'content/walks/winter-ridge/index.md',
      lang: 'md',
      code: `## Before you set off

We meet at the north car park at 9:00.

{{< notice warning >}}
Bring crampons if there’s been frost.
{{< /notice >}}

- Flask and a spare layer
- Head torch`,
      edits: [['north car park at 9:00.', 'north car park at 9:00. Dogs are welcome on a lead.']],
    },
    heading: 'Before you set off',
    text: 'We meet at the north car park at 9:00.',
    added: ' Dogs are welcome on a lead.',
    block: { kind: 'source', label: 'Hugo', code: `{{< notice warning >}}
Bring crampons if there’s been frost.
{{< /notice >}}` },
    list: ['Flask and a spare layer', 'Head torch'],
    points: [
      { title: 'Both kinds of shortcode', body: '`{{< >}}` and `{{% %}}` are recognized, with or without a closing tag, and saved character for character.', link: { label: 'Custom syntax', href: '/docs/features/editor-compatibility/' } },
      { title: 'Raw HTML has a preview', body: 'Top-level HTML in a `.md` file opens as a block with Code and Preview tabs.' },
      { title: 'Small changes', body: 'Paragraphs nobody touched keep their line breaks and formatting, so a review shows the sentence that changed.' },
    ],
  },
  data: {
    title: 'Menus and params, out of hugo.toml',
    description: 'Setup finds your menus and `[params]` in the Hugo config and turns them into forms. `baseURL`, modules and the rest of the file stay out of reach.',
    file: {
      path: 'hugo.toml',
      lang: 'toml',
      code: `baseURL = 'https://ridgewalkers.org/'
title = 'Ridge Walkers'

[params]
  tagline = 'Free guided walks, all year'
  meetingPoint = 'Station square'
  membersOnly = false

[[menu.main]]
  name = 'Walks'
  pageRef = '/walks'
  weight = 10`,
      edits: [["meetingPoint = 'Station square'", "meetingPoint = 'North car park'"], ['membersOnly = false', 'membersOnly = true']],
    },
    crumbs: ['Site data', 'Site settings'],
    fields: [
      { label: 'Tagline', value: 'Free guided walks, all year' },
      { label: 'Meeting point', value: 'Station square', edit: 'North car park' },
      { label: 'Members only', toggle: 'Hide the sign-up form from visitors' },
    ],
    points: [
      { title: 'Menus as tables', body: '`[[menu.main]]` opens as a list of items, each with its name, link and weight.', link: { label: 'How site data works', href: '/docs/features/site-data/' } },
      { title: 'The data folder, too', body: 'Files in `data/`, such as sponsors or opening hours, get forms during setup. Their comments and order are kept.' },
      { title: 'Text in a layout', body: 'A CMS can’t edit words inside `layouts/`. One prompt has your agent move them into content or params.', link: { label: 'Get the prompt', href: '/prompts/make-site-client-editable/' } },
    ],
  },
  seo: {
    title: 'See which Hugo pages are nearly on page one',
    description: 'Connect Google Search Console or Bing. GitCMS matches searches to the file behind each page and marks the ones worth an hour of work.',
    points: [
      { title: 'Hugo already made the sitemap', body: 'Hugo writes `sitemap.xml` on every build. GitCMS reads it to suggest internal links and flag ones that go nowhere.', link: { label: 'Internal links', href: '/docs/features/sitemaps-internal-links/' } },
      { title: 'Safe renames for old posts', body: 'Add an address to `aliases` as a field, and Hugo writes the redirect for you when a page moves.' },
      { title: 'Search data beside each page', body: 'Clicks, impressions and searches sit next to the text, along with checks for titles, alt text and headings.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
    ],
  },
  start: {
    title: 'Most Hugo sites are ready today',
    description: 'If your pages are Markdown under `content/`, skip to the setup prompt below. These help with the rest.',
    paths: [
      { title: 'Words in your layouts', body: 'Move the homepage headline, calls to action and footer text out of `layouts/` and into files people can edit.', prompts: ['make-site-client-editable'] },
      { title: 'Coming from WordPress', body: 'Turn the export into Markdown files with front matter, one for each post.', prompts: ['convert-wordpress-posts-to-markdown'] },
      { title: 'Posts that have gone stale', body: 'Once GitCMS is connected to your assistant, it finds outdated posts and drafts the updates for review.', prompts: ['refresh-outdated-posts'] },
    ],
  },
  fit: {
    gitcms: gitcmsFit('People who don’t use Git need to write for the site.', 'You don’t want to host an admin page or set up its sign-in.'),
    others: [
      { product: 'decap-cms', when: 'You want a free, open-source admin page and are happy to host it and its sign-in.' },
      { product: 'sveltia-cms', when: 'You want the same free setup, with side-by-side translation editing.' },
      { product: 'cloudcannon', when: 'Your repository is on GitLab or Bitbucket, or you want hosting included.' },
    ],
  },
  faqs: [
    { question: 'What is the best CMS for Hugo?', answer: 'For a free admin page you host yourself, Decap CMS or Sveltia CMS. For visual page editing with hosting included, CloudCannon. For a hosted editor with review, scheduling, search data and AI agents, and nothing added to your site, GitCMS. All four edit the Markdown files in your repository, so you can change your mind later.' },
    { question: 'Does GitCMS support TOML front matter?', answer: 'Yes. Setup detects whether your site uses TOML, YAML or JSON front matter, and new and edited pages are saved in that format.' },
    { question: 'What happens to my shortcodes?', answer: 'They’re kept as written. A shortcode opens as a labelled block showing its code, separate from the text around it, and is saved unchanged unless someone edits that block.' },
    { question: 'How do Hugo drafts work with GitCMS drafts?', answer: 'They’re separate. Hugo’s draft: true keeps a page out of production builds, while GitCMS’s review before publish keeps the whole change off your live branch. Most teams leave draft set to false and use review.' },
    { question: 'Can editors change Hugo menus?', answer: 'Yes. Menus and params defined in your main Hugo config file are found during setup and edited as forms. You choose which parts of the file people see.' },
    { question: 'Does it work with Hugo themes and modules?', answer: 'Yes. Themes, modules and layouts aren’t touched. GitCMS works with your content, data and static files, whatever theme renders them.' },
    { question: 'Can I use it with a multilingual Hugo site?', answer: 'Yes. Languages are read from your Hugo config, and translations in language folders are grouped. Translations by file name, such as post.fr.md, show as separate entries.' },
  ],
}
