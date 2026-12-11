// Internal link and indexing check. Pages are served at `<path>/`, so a link
// without the slash costs a redirect hop and weakens the canonical signal.
//
//   node scripts/check-links.ts           source links + the built site (run after `pnpm build`)
//   node scripts/check-links.ts --source  source links only
//   node scripts/check-links.ts --fix     add missing trailing slashes to source links
//
// Source: Markdown/MDX/JSON content and hardcoded `href`s in src/. Code blocks
// and inline code in Markdown are left alone.
// Built site (dist/): every internal link in HTML pages, `.md` copies and
// llms.txt resolves to a page or file without a redirect; every page's share
// image (og:image, twitter:image) is a built file; every indexable page has a
// self-referencing canonical and is in the sitemap; robots.txt blocks none of
// them.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { withTrailingSlash } from '../src/lib/trailing-slash.ts'

const ROOT = join(import.meta.dirname, '..')
const DIST = join(ROOT, 'dist')
const ORIGIN = 'https://gitcms.dev'

const args = new Set(process.argv.slice(2))
const fix = args.has('--fix')
const sourceOnly = args.has('--source') || fix

const problems: Array<string> = []
const report = (kind: string, where: string, detail: string) => problems.push(`${kind.padEnd(13)} ${where}  ${detail}`)

function walk(dir: string, keep: (path: string) => boolean): Array<string> {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))
    .filter(keep)
    .sort()
}

const rel = (path: string) => relative(ROOT, path).split(sep).join('/')

// --- Markdown code masking -------------------------------------------------

/** Blanks fenced code and inline code so links inside examples are ignored; offsets are kept. */
function maskCode(text: string) {
  const blank = (s: string) => s.replace(/[^\n]/g, ' ')
  let out = ''
  let fence: string | null = null
  for (const line of text.split(/(?<=\n)/)) {
    const marker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1]
    if (fence) {
      out += blank(line)
      if (marker && marker[0] === fence[0] && marker.length >= fence.length) fence = null
    } else if (marker) {
      fence = marker
      out += blank(line)
    } else {
      out += line
    }
  }
  return out.replace(/(`+)[^`\n][\s\S]*?\1(?!`)|(`+)\2/g, blank)
}

// --- Link extraction -------------------------------------------------------

const LINK_PATTERNS = [
  /\]\(\s*<?([^)\s>]+)/g, // [text](target)
  /^[ \t]*\[[^\]\n]+\]:[ \t]*<?([^\s>]+)/gm, // [ref]: target
  /\bhref\s*=\s*\{?\s*["'`]([^"'`{}$]+)["'`]/g, // href="target", href={'target'}
  /["']?\b(?:href|to|url|link)["']?\s*:\s*["'`]([^"'`{}$]+)["'`]/g, // { href: 'target' }
  /(https:\/\/gitcms\.dev\/[^\s)"'`<>\]]*?)[.,;:!?]*(?=[\s)"'`<>\]]|$)/gm, // absolute URL in prose
]

type Link = { index: number; target: string }

function findLinks(text: string): Array<Link> {
  const byIndex = new Map<number, string>()
  for (const pattern of LINK_PATTERNS) {
    for (const match of text.matchAll(pattern)) {
      const target = match[1]!
      const index = match.index! + match[0].indexOf(target)
      if (!byIndex.has(index)) byIndex.set(index, target)
    }
  }
  return [...byIndex].map(([index, target]) => ({ index, target })).sort((a, b) => a.index - b.index)
}

/** The site path a link points at, or null for external, protocol and hash-only links. */
function sitePath(target: string) {
  const path = target.startsWith(`${ORIGIN}/`) ? target.slice(ORIGIN.length) : target
  return path.startsWith('/') && !path.startsWith('//') ? path : null
}

/** The link with its trailing slash added, or null if it already has one or isn't a page link. */
function slashFix(target: string) {
  const path = sitePath(target)
  if (!path || path.startsWith('/api/')) return null
  const fixed = withTrailingSlash(path)
  return fixed === path ? null : target.slice(0, target.length - path.length) + fixed
}

const lineOf = (text: string, index: number) => text.slice(0, index).split('\n').length

// --- Source ------------------------------------------------------------------

function checkSource() {
  const files = [
    ...walk(join(ROOT, 'content'), (p) => /\.(md|mdx|json)$/.test(p)),
    ...walk(join(ROOT, 'src'), (p) => /\.(astro|ts|tsx|json|md|mdx)$/.test(p)),
  ]
  let fixedCount = 0
  for (const file of files) {
    const original = readFileSync(file, 'utf8')
    const scanned = /\.mdx?$/.test(file) ? maskCode(original) : original
    let updated = original
    // Right to left so earlier offsets stay valid.
    for (const { index, target } of findLinks(scanned).reverse()) {
      const fixed = slashFix(target)
      if (!fixed) continue
      if (fix) {
        updated = updated.slice(0, index) + fixed + updated.slice(index + target.length)
        fixedCount++
      } else {
        report('missing-slash', `${rel(file)}:${lineOf(original, index)}`, `${target} → ${fixed}`)
      }
    }
    if (updated !== original) writeFileSync(file, updated)
  }
  if (fix) console.log(`Added trailing slashes to ${fixedCount} source link(s).`)
}

// --- Built site ------------------------------------------------------------

type Redirect = { from: RegExp; to: string }

function readRedirects(): Array<Redirect> {
  const file = join(DIST, '_redirects')
  if (!existsSync(file)) return []
  return readFileSync(file, 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const [from = '', to = ''] = line.split(/\s+/)
      const source = from
        .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
        .replace(/:\w+/g, '[^/]+')
        .replace(/\*/g, '.*')
      return { from: new RegExp(`^${source}$`), to }
    })
}

function checkBuild() {
  if (!existsSync(join(DIST, 'index.html'))) {
    console.error('dist/ has no build. Run `pnpm build` first, or pass --source.')
    process.exit(1)
  }

  const htmlFiles = walk(DIST, (p) => p.endsWith('.html'))
  const routeOf = (file: string) => `/${rel(file).replace(/^dist\//, '').replace(/(^|\/)index\.html$/, '$1')}`
  const pageFiles = htmlFiles.filter((file) => file.endsWith(`${sep}index.html`) || file === join(DIST, 'index.html'))
  const pages = new Set(pageFiles.map(routeOf))
  const files = new Set(walk(DIST, () => true).map((file) => `/${relative(DIST, file).split(sep).join('/')}`))
  const redirects = readRedirects()

  function checkLink(where: string, target: string) {
    const site = sitePath(target)
    if (!site) return
    const path = decodeURI(site.replace(/[?#].*$/, ''))
    const redirect = redirects.find((rule) => rule.from.test(path))
    if (path.endsWith('/')) {
      if (pages.has(path)) return
      if (redirect) return report('redirects', where, `${target} → ${redirect.to}`)
      return report('broken', where, target)
    }
    if (files.has(path)) return
    if (redirect) return report('redirects', where, `${target} → ${redirect.to}`)
    const fixed = slashFix(target)
    if (fixed && pages.has(`${path}/`)) return report('missing-slash', where, `${target} → ${fixed}`)
    report('broken', where, target)
  }

  const noindex = new Set<string>()
  for (const file of htmlFiles) {
    const html = readFileSync(file, 'utf8')
    const where = rel(file)
    for (const match of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
      checkLink(where, match[1]!.replace(/&amp;/g, '&'))
    }

    if (!pageFiles.includes(file)) continue
    const route = routeOf(file)
    for (const match of html.matchAll(/<meta\s+(?:property|name)="(?:og|twitter):image"\s+content="([^"]*)"/g)) {
      const image = match[1]!
      if (image.startsWith(`${ORIGIN}/`) && !files.has(decodeURI(image.slice(ORIGIN.length)))) report('share-image', where, image)
    }
    if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) {
      noindex.add(route)
      continue
    }
    const canonicals = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]*)"/g)].map((m) => m[1])
    const expected = `${ORIGIN}${route}`
    if (canonicals.length !== 1 || canonicals[0] !== expected) {
      report('canonical', where, `expected ${expected}, found ${canonicals.join(', ') || 'none'}`)
    }
  }

  // Text copies for agents: links there are followed too.
  for (const file of walk(DIST, (p) => /\.(md|txt)$/.test(p) && !p.includes(`${sep}.well-known${sep}`))) {
    const text = readFileSync(file, 'utf8')
    const masked = maskCode(text)
    for (const { index, target } of findLinks(masked)) checkLink(`${rel(file)}:${lineOf(text, index)}`, target)
  }

  const sitemap = walk(DIST, (p) => /sitemap-(?:[a-z-]+-)?\d+\.xml$/.test(p))
    .flatMap((file) => [...readFileSync(file, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!))
  const listed = new Set<string>()
  for (const loc of sitemap) {
    const path = loc.slice(ORIGIN.length)
    listed.add(path)
    if (!loc.startsWith(`${ORIGIN}/`) || !path.endsWith('/')) report('sitemap', loc, 'not a trailing-slash gitcms.dev URL')
    else if (!pages.has(path)) report('sitemap', loc, 'no such page')
    else if (noindex.has(path)) report('sitemap', loc, 'page is noindex')
  }
  for (const page of pages) {
    if (!noindex.has(page) && !listed.has(page)) report('sitemap', page, 'indexable page missing from sitemap')
  }

  const robots = existsSync(join(DIST, 'robots.txt')) ? readFileSync(join(DIST, 'robots.txt'), 'utf8') : ''
  const disallowed = [...robots.matchAll(/^Disallow:\s*(\S+)/gim)].map((m) => m[1]!)
  for (const path of listed) {
    const rule = disallowed.find((prefix) => path.startsWith(prefix))
    if (rule) report('robots', path, `blocked by Disallow: ${rule}`)
  }

  console.log(`Checked ${pages.size} pages (${noindex.size} noindex), ${sitemap.length} sitemap URLs.`)
}

checkSource()
if (!sourceOnly) checkBuild()

if (problems.length) {
  console.error(problems.sort().join('\n'))
  console.error(`\n${problems.length} link/indexing problem(s). Source links can be fixed with \`pnpm check:links --fix\`.`)
  process.exit(1)
}
console.log('Internal links and indexing signals OK.')
