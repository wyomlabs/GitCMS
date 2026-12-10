import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { rehypeCode } from 'fumadocs-core/mdx-plugins'
import { rehypeTrailingSlash } from './src/lib/rehype-trailing-slash'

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
      },
    }),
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
