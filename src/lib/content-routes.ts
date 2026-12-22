// Which content entry pages this build publishes. Content links to an entry
// that isn't published yet (a planned post, a draft, a post scheduled for a
// later date) render as plain text instead of a broken link, and become links
// again in the first build after the entry publishes. No placeholder pages:
// a "coming soon" page answering 200 is a soft 404.
//
// Read from content/ on disk, not `astro:content`, because the Markdown
// pipeline (rehype plugins, loaded by astro.config) runs outside the content
// layer. Keep the sections in step with the routes in src/pages.
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { isPostLive } from './blog'

const ORIGIN = 'https://gitcms.dev'

type Section = {
  /** URL prefix the section's entries are served under. */
  prefix: string
  /** What an entry is called, for the "coming soon" note. */
  noun: string
  /** Collection folders in content/ whose entries are pages under `prefix`. */
  folders: ReadonlyArray<string>
  /** Paths under `prefix` that are listing pages, not entries. */
  listings?: ReadonlyArray<string>
  /** Whether an entry is published, from its frontmatter. Default: always. */
  isLive?: (frontmatter: string, dev: boolean) => boolean
}

const SECTIONS: ReadonlyArray<Section> = [
  {
    prefix: '/blog/',
    noun: 'post',
    folders: ['blog'],
    listings: ['category/', 'page/'],
    isLive: (frontmatter, dev) => {
      const date = /^date:\s*["']?(\d{4}-\d{2}-\d{2})/m.exec(frontmatter)?.[1] ?? ''
      return isPostLive({ date, draft: /^draft:\s*true\s*$/m.test(frontmatter) }, { dev })
    },
  },
  { prefix: '/changelog/', noun: 'release', folders: ['changelog'] },
  { prefix: '/compare/', noun: 'comparison', folders: ['comparisons', 'pairs'] },
  { prefix: '/alternatives/', noun: 'page', folders: ['alternatives'] },
  { prefix: '/docs/', noun: 'page', folders: ['docs'] },
  { prefix: '/glossary/', noun: 'term', folders: ['glossary'] },
  { prefix: '/prompts/', noun: 'prompt', folders: ['prompts'] },
  { prefix: '/tools/', noun: 'tool', folders: ['tools'] },
]

/** `/Blog/Post?x#y` → `/blog/post/`. */
const normalize = (path: string) => {
  const bare = path.replace(/[?#].*$/, '').toLowerCase()
  return bare.endsWith('/') ? bare : `${bare}/`
}

/** An entry's URL from its path in the collection folder (Fumadocs rules for docs). */
function entryPath(prefix: string, file: string) {
  const slug = file
    .split(sep)
    .filter((segment) => !/^\(.*\)$/.test(segment)) // Fumadocs `(group)` folders aren't in the URL
    .join('/')
    .replace(/\.mdx?$/, '')
    .replace(/(^|\/)index$/, '')
  return normalize(`${prefix}${slug}`)
}

function scan(root: string, dev: boolean) {
  const live = new Set<string>()
  for (const section of SECTIONS) {
    for (const folder of section.folders) {
      const base = join(root, 'content', folder)
      const files = readdirSync(base, { recursive: true, encoding: 'utf8' }).filter((file) => /\.mdx?$/.test(file))
      for (const file of files) {
        if (section.isLive) {
          const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(join(base, file), 'utf8'))?.[1] ?? ''
          if (!section.isLive(frontmatter, dev)) continue
        }
        live.add(entryPath(section.prefix, relative(base, join(base, file))))
      }
    }
  }
  return live
}

let built: Set<string> | undefined

/**
 * The published entry pages, as `/section/slug/`. `dev` (astro dev) counts
 * drafts, like the blog's own listing, and rescans on every call so entries
 * added while the server runs are picked up.
 */
export function liveContentRoutes({ dev = false, root = process.cwd() } = {}): ReadonlySet<string> {
  if (dev) return scan(root, true)
  return (built ??= scan(root, false))
}

/**
 * The normalized path, and what the entry is called, when `href` links to an
 * unpublished content entry; else null. Only entry paths under a content section count: other internal links
 * (`/pricing/`, `/for-agencies/`, listing pages) are left for the link check,
 * so a typo there still fails CI.
 */
export function unpublishedEntry(href: string, live: ReadonlySet<string>): { path: string; noun: string } | null {
  const site = href.startsWith(`${ORIGIN}/`) ? href.slice(ORIGIN.length) : href
  if (!site.startsWith('/') || site.startsWith('//')) return null
  if (/\.[a-z0-9]+$/i.test(site.replace(/[?#].*$/, ''))) return null // files: /og.png, /llms.txt
  const path = normalize(site)
  const section = SECTIONS.find(({ prefix }) => path.startsWith(prefix) && path !== prefix)
  if (!section || section.listings?.some((listing) => path.startsWith(`${section.prefix}${listing}`))) return null
  return live.has(path) ? null : { path, noun: section.noun }
}

const FENCE = /(```[\s\S]*?```|~~~[\s\S]*?~~~)/g
// [text](target "title"), but not images. Text may hold one level of brackets.
const MARKDOWN_LINK = /(?<!!)\[((?:[^[\]]|\[[^[\]]*\])*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g

/** Markdown links to unpublished entries become their text, for the `.md` copies and llms-full.txt. */
export function unwrapUnpublishedMarkdownLinks(markdown: string, live: ReadonlySet<string>) {
  return markdown
    .split(FENCE)
    .map((part, index) => (index % 2 === 1
      ? part
      : part.replace(MARKDOWN_LINK, (link, text: string, target: string) => (unpublishedEntry(target, live) ? text : link))))
    .join('')
}
