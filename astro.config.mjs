import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import { readFileSync, rmSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import { rehypeCode } from 'fumadocs-core/mdx-plugins'
import { rehypeTrailingSlash } from './src/lib/rehype-trailing-slash'
import { rehypeUnpublishedLinks } from './src/lib/rehype-unpublished-links'

/**
 * `<lastmod>` per page comes from `/sitemap-lastmod.json`, which the build
 * renders from each page's own dates (src/pages/sitemap-lastmod.json.ts).
 * The sitemap reads it once it exists, and the file is removed after, so it
 * never ships.
 */
const LASTMOD_FILE = 'sitemap-lastmod.json'
let outDir
let lastmods

function lastmodFor(url) {
  lastmods ??= JSON.parse(readFileSync(new URL(LASTMOD_FILE, outDir), 'utf8'))
  return lastmods[new URL(url).pathname]
}

const dropLastmodFile = {
  name: 'drop-sitemap-lastmod',
  hooks: {
    'astro:config:done': ({ config }) => { outDir = config.outDir },
    // Runs after the sitemap's own build:done, which is listed before it.
    'astro:build:done': ({ dir }) => rmSync(new URL(LASTMOD_FILE, dir), { force: true }),
  },
}

/**
 * Content links to entries that aren't published yet render as text (see
 * src/lib/content-routes.ts). Added from an integration because `astro dev`
 * counts drafts as published and the build doesn't. MDX reads the Markdown
 * config after setup, so it gets the plugin too.
 */
const unpublishedLinks = {
  name: 'unpublished-links',
  hooks: {
    'astro:config:setup': ({ command, updateConfig }) => updateConfig({
      markdown: { rehypePlugins: [[rehypeUnpublishedLinks, { dev: command === 'dev' }]] },
    }),
  },
}

/** Sitemap chunk name → path prefix. Each becomes `sitemap-<name>-0.xml`. */
const SITEMAP_CHUNKS = {
  blog: '/blog/',
  changelog: '/changelog/',
  docs: '/docs/',
  compare: '/compare/',
  alternatives: '/alternatives/',
  glossary: '/glossary/',
  prompts: '/prompts/',
  tools: '/tools/',
  agents: '/agents/',
  features: '/features/',
  frameworks: '/git-based-cms-for-',
  builders: '/cms-for-',
}

export default defineConfig({
  site: 'https://gitcms.dev',
  output: 'static',
  // Pages build to `<path>/index.html`, which Cloudflare serves at `<path>/`.
  // Canonicals, the sitemap and internal links all use that address.
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    // Shared by Markdown and MDX (`extendMarkdownConfig`). Fumadocs' Shiki
    // highlighter emits the line markup its CodeBlock styles and copies;
    // Astro's own highlighter is off so code isn't highlighted twice.
    syntaxHighlight: false,
    rehypePlugins: [rehypeCode, rehypeTrailingSlash],
  },
  integrations: [
    sitemap({
      // One sitemap per page type: Search Console's Page indexing report
      // filters by sitemap, so each type gets its own indexed ratio instead
      // of one blended number. Pages that match no chunk go to `pages`.
      chunks: Object.fromEntries(
        Object.entries(SITEMAP_CHUNKS).map(([name, prefix]) => [
          name,
          (item) => (new URL(item.url).pathname.startsWith(prefix) ? item : undefined),
        ]),
      ),
      filter: (page) => {
        const pathname = new URL(page).pathname.replace(/\/$/, '')
        return !pathname.startsWith('/redesign')
          && !pathname.endsWith('.md')
          && !pathname.endsWith('.txt')
          && !pathname.endsWith('.png')
          && !pathname.endsWith('.json')
      },
      serialize: (item) => {
        const lastmod = lastmodFor(item.url)
        return lastmod ? { ...item, lastmod } : item
      },
    }),
    dropLastmodFile,
    unpublishedLinks,
    react(),
    mdx({
      extendMarkdownConfig: true,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // The OG image renderer is a native addon; esbuild cannot bundle `.node`
    // files, so dev must load it from node_modules like the build does.
    optimizeDeps: {
      exclude: ['@resvg/resvg-js'],
    },
    ssr: {
      external: ['@resvg/resvg-js'],
    },
    server: {
      allowedHosts: ['local.gitcms.dev'],
    },
    preview: {
      allowedHosts: ['local.gitcms.dev'],
    },
    resolve: {
      alias: {
        '@': new URL('./src', import.meta.url).pathname,
      },
    },
  },
})
