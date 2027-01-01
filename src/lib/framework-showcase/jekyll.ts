import { gitcmsFit } from './shared'
import type { FrameworkShowcase } from './types'

export const jekyll: FrameworkShowcase = {
  seoDescription: 'A CMS for Jekyll sites: edit _posts and _data visually, and see which old posts are losing Google clicks so you can refresh them. Works with GitHub Pages.',
  lead: 'Anyone on your team can publish a post without learning dated filenames, front matter or Git. GitCMS edits the `_posts`, collections and `_data` files you already have, and GitHub Pages builds the site as usual.',
  footerFile: '_data/footer.yml',
  entry: { collection: 'Posts', title: 'Winter opening hours' },
  collections: {
    title: 'A post without the filename ritual',
    description: 'Jekyll ignores a post unless its file is named `YYYY-MM-DD-title.md`. GitCMS names it from the date and slug, and turns the front matter into a form.',
    names: ['Posts', 'Events', 'Pages'],
    folder: { path: '_posts/' },
    files: [
      {
        path: '_posts/2026-12-08-winter-opening-hours.md',
        lang: 'yaml',
        code: `---
layout: post
title: Winter opening hours
date: 2026-12-08
category: notices
tags: [hours, holidays]
image: /assets/images/snow.jpg
---`,
      },
      {
        path: '_config.yml',
        lang: 'yaml',
        code: `title: Elm Street Library
url: https://elmstreetlibrary.org
permalink: /:categories/:title/

collections:
  events:
    output: true

plugins:
  - jekyll-feed
  - jekyll-sitemap`,
      },
    ],
    fields: [
      { label: 'Date', key: 'date', kind: 'date', value: 'Dec 8, 2026', hint: 'Names a new file, too' },
      { label: 'Category', key: 'category', kind: 'select', value: 'notices', hint: 'The categories you already use' },
      { label: 'Tags', key: 'tags', kind: 'chips', value: 'hours, holidays', hint: 'Offers the tags you have' },
      { label: 'Image', key: 'image', kind: 'image', value: 'snow.jpg', hint: 'Picked from assets/images' },
    ],
    note: 'Suggested from the posts you already have. Fields nobody should change, such as layout, can be left off the form.',
    points: [
      { title: 'Dated filenames', body: 'Set the pattern to `{date.isoDate}-{slug}` once, and every new post gets a name Jekyll accepts.', link: { label: 'Filename patterns', href: '/docs/features/collections/#filename-patterns' } },
      { title: 'Your collections', body: 'Setup reads `collections` and `collections_dir` from `_config.yml`, so `_events` or `_recipes` show up by name.' },
      { title: 'Old sites welcome', body: 'There’s no gem or plugin to add and no Jekyll version to reach. If it builds now, it builds after.' },
    ],
  },
  markdown: {
    title: 'Writers see the page. Liquid stays put.',
    description: 'Text is edited in a document. Includes and Liquid tags sit in their own labelled blocks and are saved as they were.',
    file: {
      path: '_posts/2026-12-08-winter-opening-hours.md',
      lang: 'md',
      code: `## Over the holidays

We close at noon on the 24th and reopen on the 2nd.

{% include notice.html text="The book drop stays open." %}

- Loans renew automatically
- E-books work as usual`,
      edits: [['reopen on the 2nd.', 'reopen on the 2nd. Holds are kept a week longer.']],
    },
    heading: 'Over the holidays',
    text: 'We close at noon on the 24th and reopen on the 2nd.',
    added: ' Holds are kept a week longer.',
    block: { kind: 'source', label: 'Jekyll', code: '{% include notice.html text="The book drop stays open." %}' },
    list: ['Loans renew automatically', 'E-books work as usual'],
    points: [
      { title: 'Includes and tags', body: '`{% include %}`, `{% highlight %}` and tags from plugins are kept character for character.', link: { label: 'Custom syntax', href: '/docs/features/editor-compatibility/' } },
      { title: 'Images without paths', body: 'Drop a photo into the post. It’s saved in your media folder and linked for you.', link: { label: 'Media library', href: '/docs/features/media-management/' } },
      { title: 'Nothing reformatted', body: 'Paragraphs you don’t touch keep their original formatting, which matters in a repository with ten years of posts.' },
    ],
  },
  data: {
    title: 'Opening hours shouldn’t need a developer',
    description: 'Files in `_data/` and the settings in `_config.yml` become forms: hours, navigation, staff, contact details.',
    file: {
      path: '_data/hours.yml',
      lang: 'yaml',
      code: `# Shown in the footer and on the visit page
weekdays: 9am to 8pm
saturday: 10am to 5pm
sunday: Closed
holiday_notice: false
phone: 555-0118`,
      edits: [['10am to 5pm', '10am to 2pm'], ['holiday_notice: false', 'holiday_notice: true']],
    },
    crumbs: ['Site data', 'Hours'],
    fields: [
      { label: 'Weekdays', value: '9am to 8pm' },
      { label: 'Saturday', value: '10am to 5pm', edit: '10am to 2pm' },
      { label: 'Sunday', value: 'Closed' },
      { label: 'Holiday notice', toggle: 'Show holiday hours on every page' },
    ],
    points: [
      { title: 'Comments survive', body: 'Saving a data file changes the values someone edited. Comments, order and quoting stay.', link: { label: 'How site data works', href: '/docs/features/site-data/' } },
      { title: 'Site settings, safely', body: 'Your title, description and social links from `_config.yml` get a form. Plugins, permalinks and other build settings are left out.' },
      { title: 'Text in an include', body: 'If words are written in `_includes` or `_layouts`, one prompt has your agent move them into `_data`.', link: { label: 'Get the prompt', href: '/prompts/make-site-client-editable/' } },
    ],
  },
  seo: {
    title: 'Ten years of posts. See which still earn visits.',
    description: 'Connect Google Search Console or Bing. GitCMS shows which old posts are losing clicks and which are close to page one, then opens the file behind each.',
    points: [
      { title: 'Works with jekyll-sitemap', body: 'GitHub Pages supports the plugin. GitCMS reads the sitemap to suggest internal links and match posts to live pages.', link: { label: 'Internal links', href: '/docs/features/sitemaps-internal-links/' } },
      { title: 'Fields jekyll-seo-tag reads', body: 'Edit `title`, `description` and `image` as fields, and see the search result preview as you type.' },
      { title: 'Refresh, don’t rewrite', body: 'Pages that lost at least 30% of their clicks are marked “Losing clicks”, so you know where an update might pay off.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
    ],
  },
  start: {
    title: 'No upgrade needed first',
    description: 'If your posts are in `_posts`, the setup prompt below is all you need. These help with the rest.',
    paths: [
      { title: 'Words in _includes', body: 'Have an agent move headlines, notices and contact details into `_data` and pages, with the design unchanged.', prompts: ['make-site-client-editable'] },
      { title: 'Coming from WordPress', body: 'Turn the export into Markdown files with front matter. Ask for Jekyll’s dated filenames.', prompts: ['convert-wordpress-posts-to-markdown'] },
      { title: 'Posts that have gone stale', body: 'Once GitCMS is connected to your assistant, it finds outdated posts and drafts the updates for review.', prompts: ['refresh-outdated-posts'] },
    ],
  },
  fit: {
    gitcms: gitcmsFit('People who’ve never used GitHub write for the site.', 'You’d rather not add an admin page to an old Jekyll site.'),
    others: [
      { product: 'pages-cms', when: 'You want a free, open-source editor and don’t need review before publish.' },
      { product: 'decap-cms', when: 'You want a free admin page on your own site and will set up its sign-in.' },
      { product: 'cloudcannon', when: 'You want visual editing on the page, or hosting included.' },
    ],
  },
  faqs: [
    { question: 'What is the best CMS for Jekyll?', answer: 'For a free editor without review, Pages CMS. For a free admin page you host yourself, Decap CMS. For visual editing on the page with hosting, CloudCannon. For a hosted editor with review before publish, scheduling and search data, GitCMS. All of them edit the files already in your repository, so switching later doesn’t mean migrating.' },
    { question: 'Does GitCMS work with GitHub Pages?', answer: 'Yes. Publishing in GitCMS saves the change to your repository, and GitHub Pages rebuilds the site as usual. GitHub Pages doesn’t build a preview for each draft, so if you want previews, connect the repository to Cloudflare, Vercel or Netlify.' },
    { question: 'Do I need to install a gem or plugin?', answer: 'No. GitCMS is a hosted app that reads and writes files in your GitHub repository. It adds a small .gitcms folder with its configuration and nothing else.' },
    { question: 'How are new posts named?', answer: 'With the pattern you choose. For Jekyll that’s {date.isoDate}-{slug}, which gives names like 2026-12-08-winter-opening-hours.md.' },
    { question: 'Can it edit Jekyll collections and _data files?', answer: 'Yes. Collections declared in _config.yml are found during setup, and YAML, JSON and TOML files in _data open as forms or tables.' },
    { question: 'Will Liquid tags break?', answer: 'No. Liquid tags open as labelled blocks with their code and are saved unchanged unless someone edits that block.' },
    { question: 'Is it worth keeping a Jekyll site in 2027?', answer: 'If it builds and people can update it, yes. Most old Jekyll sites don’t have a Jekyll problem, they have an editing problem. If you move to another framework later, your Markdown and front matter go with you.' },
  ],
}
