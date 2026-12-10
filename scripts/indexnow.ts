// IndexNow: tells Bing, Yandex, Seznam, Naver and Yep which pages a deploy
// changed, so they recrawl those now instead of on their next visit. Google
// doesn't take part; it reads the sitemap.
//
//   node scripts/indexnow.ts plan          before deploy: compare dist/ with the live site
//   node scripts/indexnow.ts submit        after deploy: send the planned URLs
//   node scripts/indexnow.ts submit --all  send every sitemap URL (first setup, or by hand)
//
// `pnpm deploy:prod` runs plan → wrangler deploy → submit. A page counts as
// changed when it is new, gone from the sitemap, or its Markdown copy (the
// page's content without the template) differs from the live one, so a style
// or footer change doesn't resubmit every page. Plan and submit only warn on
// failure: a missed ping must never fail a deploy.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const ORIGIN = 'https://gitcms.dev'
// Public by design: the key file at /<key>.txt proves we own the host.
const KEY = '3d68c0080c1d44069cebb5910ca9d02b'
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const BATCH = 10_000

const ROOT = join(import.meta.dirname, '..')
const DIST = join(ROOT, 'dist')
const PLAN = join(ROOT, 'node_modules/.cache/indexnow-plan.json')

const locs = (xml: string) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())

/** Every page URL in the built sitemaps. */
function builtUrls() {
  return readdirSync(DIST)
    .filter((name) => /^sitemap-(?:[a-z-]+-)?\d+\.xml$/.test(name))
    .flatMap((name) => locs(readFileSync(join(DIST, name), 'utf8')))
}

async function fetchText(url: string) {
  const response = await fetch(url, { signal: AbortSignal.timeout(10_000) })
  return { ok: response.ok, text: response.ok ? await response.text() : '' }
}

/** Every page URL in the live sitemap index's child sitemaps. */
async function liveUrls() {
  const index = await fetchText(`${ORIGIN}/sitemap-index.xml`)
  if (!index.ok) throw new Error('live sitemap index is unavailable')
  const children = await Promise.all(locs(index.text).map(fetchText))
  return children.flatMap((child) => locs(child.text))
}

/** `/` → `/index.md`, `/blog/post/` → `/blog/post.md` (see src/worker.ts). */
const markdownPath = (url: string) => {
  const path = new URL(url).pathname
  return path === '/' ? '/index.md' : `${path.slice(0, -1)}.md`
}

/** Runs `task` over `items` with at most `limit` in flight. */
async function eachLimited<T>(items: Array<T>, limit: number, task: (item: T) => Promise<void>) {
  const queue = [...items]
  await Promise.all(Array.from({ length: limit }, async () => {
    for (let item = queue.shift(); item !== undefined; item = queue.shift()) await task(item)
  }))
}

async function plan() {
  const built = builtUrls()
  if (built.length === 0) throw new Error('no sitemap in dist/; run `pnpm build` first')
  const live = new Set(await liveUrls())
  const builtSet = new Set(built)

  const added = built.filter((url) => !live.has(url))
  const removed = [...live].filter((url) => !builtSet.has(url))
  const changed: Array<string> = []
  await eachLimited(built.filter((url) => live.has(url)), 8, async (url) => {
    const file = join(DIST, markdownPath(url))
    if (!existsSync(file)) return
    try {
      const current = await fetchText(`${ORIGIN}${markdownPath(url)}`)
      if (!current.ok || current.text !== readFileSync(file, 'utf8')) changed.push(url)
    } catch {
      // Unreachable now; the page keeps its place in the sitemap either way.
    }
  })

  const urls = [...added, ...changed, ...removed].sort()
  mkdirSync(dirname(PLAN), { recursive: true })
  writeFileSync(PLAN, JSON.stringify(urls, null, 2))
  console.log(`IndexNow plan: ${added.length} added, ${changed.length} changed, ${removed.length} removed.`)
  for (const url of urls) console.log(`  ${url}`)
}

async function submit(all: boolean) {
  const urls: Array<string> = all
    ? builtUrls()
    : existsSync(PLAN) ? JSON.parse(readFileSync(PLAN, 'utf8')) : []
  if (urls.length === 0) {
    console.log('IndexNow: nothing to submit.')
    return
  }
  for (let start = 0; start < urls.length; start += BATCH) {
    const urlList = urls.slice(start, start + BATCH)
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(ORIGIN).host, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList }),
      signal: AbortSignal.timeout(30_000),
    })
    // 200 accepted; 202 accepted while the key is still being validated.
    if (response.status !== 200 && response.status !== 202) {
      throw new Error(`IndexNow answered ${response.status}: ${await response.text()}`)
    }
    console.log(`IndexNow: submitted ${urlList.length} URLs (${response.status}).`)
  }
}

const [command, ...flags] = process.argv.slice(2)
const all = flags.includes('--all')
try {
  if (command === 'plan') await plan()
  else if (command === 'submit') await submit(all)
  else throw new Error('usage: node scripts/indexnow.ts plan | submit [--all]')
} catch (error) {
  console.warn(`IndexNow ${command ?? ''} skipped: ${error instanceof Error ? error.message : error}`)
  // A manual full submit should say it failed; a deploy should carry on.
  if (all || (command !== 'plan' && command !== 'submit')) process.exitCode = 1
  // A failed plan must not leave an older plan for submit to resend.
  if (command === 'plan') {
    mkdirSync(dirname(PLAN), { recursive: true })
    writeFileSync(PLAN, '[]')
  }
}
