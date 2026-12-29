# gitcms.dev

This repository is the public website for [GitCMS](https://gitcms.dev): marketing pages, blog, docs, changelog, comparisons, glossary, prompts, and free tools. It is an Astro static site served by a small Cloudflare Worker. GitCMS edits this repository as its own dogfood site, so content changes usually arrive as GitCMS commits.

## Commands

- `pnpm install`
- `pnpm dev` starts the site at http://localhost:4321.
- `pnpm type-check` and `pnpm build` must pass before a change is finished.
- `pnpm check:links` (after `pnpm build`) fails on internal links without the trailing slash, links that 404 or redirect, wrong canonicals, and sitemap or `robots.txt` gaps. `pnpm check:links --fix` adds missing slashes to source links.

Set `PUBLIC_APP_URL` to point product links and tool embeds at a local or preview GitCMS app. It defaults to `https://app.gitcms.dev`.

## Rules

- Content lives in `content/<collection>`; collection schemas are in `src/content.config.ts`. GitCMS reads the matching configuration in `.gitcms/`, so keep the two in sync when you add or change a collection or frontmatter field.
- Prefer prerendered Astro pages and hydrate React only where interaction requires it.
- This site has no auth, database, or billing. Product CTAs point at the app (`PUBLIC_APP_URL`).
- `src/worker.ts` serves static assets, redirects legacy `/:owner/:repo` links to the app, and serves `404.html` for any other miss. It also adds `noindex` and canonical headers to `.md` copies and `llms.txt`, answers `Accept: text/markdown` page requests with the page's `.md` copy, and sets the homepage's discovery `Link` header. `run_worker_first` in `wrangler.jsonc` routes everything except static asset folders through it; add new asset folders there too. Agent discovery documents (`/.well-known/api-catalog`, `ai-catalog.json`, `agent-skills/`) are built from `src/lib/agent-discovery.ts`; the MCP Server Card itself is served by the MCP Worker. `src/middleware.ts` applies the same redirect during `astro dev`, which doesn't run the worker. Keep pages asset-first, and add new top-level sections and public folders to the reserved segments in `src/lib/legacy-repo-redirect.ts`.
- Pages are served at `<path>/` (`trailingSlash: 'always'`), so write internal links with the trailing slash: `/docs/quick-start/`, `/agents/${slug}/`. Write content links with it too: `src/lib/rehype-trailing-slash.ts` adds it to rendered HTML, but `.md` copies and `llms-full.txt` ship the source as written. Canonicals come from `Astro.url`; don't pass page paths to layouts.
- Content links to an entry that isn't published yet (planned, `draft: true`, or a future `date`) render as a "coming soon" span with a build warning, and become links again in the first build after it publishes (`src/lib/content-routes.ts`, `src/lib/rehype-unpublished-links.ts`; the `.md` copies drop them to text). This covers entry paths under the content sections only; a broken link anywhere else still fails `pnpm check:links`. Never add placeholder pages for planned content. When you add a content section or route, update `SECTIONS` there.
- `astro dev` doesn't apply `public/_redirects` or run `src/worker.ts`. To check redirects, 404s and headers as production serves them, run `pnpm preview:cf` (builds, then serves the Worker at http://localhost:8799).
- Cloudflare Workers Builds deploys the `gitcms-site` Worker: `main` goes to production at gitcms.dev, and other branches get preview URLs. GitHub Actions only runs checks (`.github/workflows/ci.yml`).
- Redirects for moved pages go in `public/_redirects`, static rules above splat rules, targets with the trailing slash.
- Free tool pages are the `tools` collection. Their interactive part is framed from the app at `/embed/v1/tools/<slug>`; the slug must be one the app serves.
- Marketing and content pages use `src/layouts/MarketingLayout.astro` and compose `src/components/site` (Section, SectionHeading, FaqSection, CtaBand, CopyButton, shared classes in `styles.ts`). Product demos live in `src/components/mock`. Use-case pages (`/for-*`) share one template; their copy is `src/lib/use-cases.ts`. Framework pages (`/git-based-cms-for-*/`) share `src/components/framework`, and each framework has its own copy and demo files in `src/lib/framework-showcase/`; never copy one framework's with the name changed. Docs keep their own layout (`DocsShell`); don't move them onto MarketingLayout.
- The site looks like a drawer of folders. `<Section color="sky" tab="Setup">` draws one, and `first` makes it the rounded folder at the top of a page; a Section without a color is plain paper. Colors are `.folder-*` in `src/styles/site.css`. The top folder's color follows the part of the site: sky for features, frameworks and the glossary, purple for use cases and pricing, lime for agents, prompts and tools, yellow for comparisons, pink for site builders, the blog and the changelog. Text on a folder uses `text-[var(--soft)]` or inherits; don't pick a grey.
- Page and section headings are Geist, from `heading`, `h1` and `h2` in `src/components/site/styles.ts`; don't set heading fonts per page. The serif (`font-logo`) is only for the GitCMS name, the founder’s note and the product demos.
- `skills/gitcms` is the agent skill people install with `npx skills add wyomlabs/GitCMS --skill gitcms`. It is copied here from the app repository when `gitcms` is released, so change it there; the next copy replaces edits made here.
- Preserve the visual design unless a task asks for a redesign.
- Blog covers (one `cover.png` per post for its card and OG image, plus `art.png` for the latest post in the Resources menu) render at build time from each post's `cover` frontmatter group (`hook`, `logos`, `hue`, `scene`) (`src/lib/blog-cover/`). Scenes are SVG files in the `blog-covers` site skill (`.gitcms/sites/web/skills/blog-covers/scenes/`), which agents can read and add to through GitCMS; adding a file adds a scene. The build rejects scenes that use colors outside the skill's `palette.json`. The layout is `COVER_LAYOUT` in `src/lib/blog-cover/variants.ts`.
- See `CONTENT.md` for writing guidelines.
