import { gitcmsFit } from './shared'
import type { FrameworkShowcase } from './types'

export const eleventy: FrameworkShowcase = {
  seoDescription: 'A CMS for Eleventy (11ty) sites: edit Markdown and _data files visually, see the Google searches behind each page, and let agents draft the next fix.',
  lead: 'The people you built the site for can change words, dates and venues themselves. GitCMS edits the Markdown, front matter and `_data` files in your Eleventy input folder. Your templates, filters and data cascade stay yours, and nothing is added to the build.',
  footerFile: 'src/_data/footer.json',
  entry: { collection: 'Talks', title: 'Designing for print' },
  collections: {
    title: 'Editors fill in fields. The cascade does the rest.',
    description: 'Defaults such as layout and permalink belong in a directory data file. What’s left in front matter is what people should change, and GitCMS turns exactly that into a form.',
    names: ['Talks', 'News', 'Pages'],
    folder: { path: 'src/talks/' },
    files: [
      {
        path: 'src/talks/designing-for-print.md',
        lang: 'yaml',
        code: `---
title: Designing for print
speaker: Ines Duarte
starts: 2027-03-12T10:30
room: Main hall
level: beginner
seats: 120
---`,
      },
      {
        path: 'src/talks/talks.json',
        lang: 'json',
        code: `{
  "layout": "talk.njk",
  "tags": "talks",
  "permalink": "/talks/{{ page.fileSlug }}/"
}`,
      },
    ],
    fields: [
      { label: 'Speaker', key: 'speaker', kind: 'text', value: 'Ines Duarte', hint: 'Plain text' },
      { label: 'Starts', key: 'starts', kind: 'date', value: 'Mar 12, 2027, 10:30', hint: 'Date and time' },
      { label: 'Room', key: 'room', kind: 'select', value: 'Main hall', hint: 'The rooms other talks use' },
      { label: 'Level', key: 'level', kind: 'select', value: 'beginner', hint: 'One of a few values' },
      { label: 'Seats', key: 'seats', kind: 'number', value: '120', hint: 'A number' },
    ],
    note: 'Suggested from the talks already in the folder. The directory data file stays in code.',
    points: [
      { title: 'Your input folder, as it is', body: 'Eleventy lets you put content anywhere, so GitCMS looks for folders of Markdown and suggests a collection for each.', link: { label: 'How collections work', href: '/docs/features/collections/' } },
      { title: 'Directory data respected', body: 'A value set in `talks.json` doesn’t need to be in each entry, so editors never see `layout` or `permalink`.' },
      { title: 'Uploads that get copied', body: 'Point the media folder at a path your `addPassthroughCopy` covers, and images reach the built site.', link: { label: 'Media library', href: '/docs/features/media-management/' } },
    ],
  },
  markdown: {
    title: 'Nunjucks stays Nunjucks',
    description: 'The words around a shortcode are edited in a document. The shortcode itself sits in a labelled block, saved as you wrote it.',
    file: {
      path: 'src/talks/designing-for-print.md',
      lang: 'md',
      code: `## What you’ll learn

How to prepare a poster that looks the same on paper.

{% callout "note" %}
Bring a laptop with your own file.
{% endcallout %}

- Bleed, trim and margins
- Choosing paper`,
      edits: [['the same on paper.', 'the same on paper. We’ll print three of them live.']],
    },
    heading: 'What you’ll learn',
    text: 'How to prepare a poster that looks the same on paper.',
    added: ' We’ll print three of them live.',
    block: { kind: 'source', label: 'Eleventy', code: `{% callout "note" %}
Bring a laptop with your own file.
{% endcallout %}` },
    list: ['Bleed, trim and margins', 'Choosing paper'],
    points: [
      { title: 'Paired shortcodes and macros', body: '`{% callout %}…{% endcallout %}`, `{{ card.render() }}` and `{{ site.title }}` are all recognized and kept.', link: { label: 'Custom syntax', href: '/docs/features/editor-compatibility/' } },
      { title: 'HTML in Markdown', body: 'A top-level `<figure>` or `<table>` opens as a block with Code and Preview tabs.' },
      { title: 'Clean history', body: 'Only the edited paragraph changes, so your Git history reads like someone wrote it by hand.' },
    ],
  },
  data: {
    title: 'Global data people can change',
    description: 'Venue, sponsors, navigation, ticket links: if it’s a JSON, YAML or TOML file in `_data`, GitCMS gives it a form.',
    file: {
      path: 'src/_data/venue.json',
      lang: 'json',
      code: `{
  "name": "The Old Print Works",
  "address": "14 Canal Street",
  "doors": "09:00",
  "ticketsOpen": false,
  "map": "https://maps.example.org/print-works"
}`,
      edits: [['"doors": "09:00"', '"doors": "08:30"'], ['"ticketsOpen": false', '"ticketsOpen": true']],
    },
    crumbs: ['Site data', 'Venue'],
    fields: [
      { label: 'Name', value: 'The Old Print Works' },
      { label: 'Address', value: '14 Canal Street' },
      { label: 'Doors', value: '09:00', edit: '08:30' },
      { label: 'Tickets open', toggle: 'Show the “Get tickets” button' },
    ],
    points: [
      { title: '_data and src/_data', body: 'Setup checks both and suggests a form for each file that suits one.', link: { label: 'How site data works', href: '/docs/features/site-data/' } },
      { title: 'JavaScript data stays code', body: 'Files such as `_data/site.js` can’t be edited as a form. Move the values people change into JSON and import them.' },
      { title: 'Words in templates', body: 'Text inside `.njk` files is out of reach for any CMS. One prompt has your agent move it into data or Markdown.', link: { label: 'Get the prompt', href: '/prompts/make-site-client-editable/' } },
    ],
  },
  seo: {
    title: 'A fast site still needs finding',
    description: 'Connect Google Search Console or Bing. GitCMS shows the searches behind each Markdown file and marks the pages worth improving.',
    points: [
      { title: 'Bring a sitemap', body: 'Eleventy doesn’t make one by default. Add a `sitemap.njk` template or a plugin, and GitCMS uses it for link suggestions and page matching.', link: { label: 'Internal links', href: '/docs/features/sitemaps-internal-links/' } },
      { title: 'Titles you can check', body: 'Title and description length, duplicates, missing alt text and heading order are checked while someone writes.' },
      { title: 'Questions, marked', body: 'Searches phrased as questions get a badge, so you can add a direct answer to the page.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
    ],
  },
  start: {
    title: 'Start from the folders you have',
    description: 'If your pages are Markdown, the setup prompt below is enough. These help with the rest.',
    paths: [
      { title: 'Words in .njk files', body: 'Move headlines, buttons and footer text into Markdown and `_data`. The built pages look the same.', prompts: ['make-site-client-editable'] },
      { title: 'Coming from WordPress', body: 'Turn the export into Markdown files with front matter, ready for your input folder.', prompts: ['convert-wordpress-posts-to-markdown'] },
      { title: 'Posts that have gone stale', body: 'Once GitCMS is connected to your assistant, it finds outdated posts and drafts the updates for review.', prompts: ['refresh-outdated-posts'] },
    ],
  },
  fit: {
    gitcms: gitcmsFit('You hand sites to people who shouldn’t need to know what front matter is.', 'You want the build to stay as small as it is now.'),
    others: [
      { product: 'decap-cms', when: 'You want a free admin page on your own site and will set up its sign-in.' },
      { product: 'pages-cms', when: 'You want a free, open-source editor and don’t need review before publish.' },
      { product: 'cloudcannon', when: 'You want visual editing on the page, or hosting included.' },
    ],
  },
  faqs: [
    { question: 'What CMS can I use with Eleventy?', answer: 'Any CMS that edits Markdown and data files in your repository works without changing Eleventy: GitCMS, Decap CMS, Pages CMS or CloudCannon. An API-based CMS works too, but you write a JavaScript data file to fetch the content on every build.' },
    { question: 'Does GitCMS understand directory data files?', answer: 'It leaves them alone, which is what you want. Values in a file such as talks.json still apply to every entry when Eleventy builds. Editors only see the front matter that’s in the entries themselves.' },
    { question: 'Which template languages does it support?', answer: 'GitCMS edits Markdown content, with Nunjucks and Liquid tags in it kept as written. Layouts and templates in .njk, .liquid, .webc or .11ty.js stay in code.' },
    { question: 'Can editors change global data?', answer: 'Yes, if it’s in a JSON, YAML or TOML file. Setup finds the ones in _data and src/_data. JavaScript data files stay in code.' },
    { question: 'How does GitCMS recognize an Eleventy site?', answer: 'From its config file: .eleventy.js or eleventy.config.js, .mjs, .cjs or .ts. If your site runs without one, choose Eleventy under Framework in Site settings.' },
    { question: 'Does it add anything to my build?', answer: 'No. There’s no plugin or dependency. GitCMS saves content changes to your GitHub repository, and your existing build runs on them.' },
  ],
}
