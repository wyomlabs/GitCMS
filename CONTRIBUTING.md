# Contributing to gitcms.dev

Thanks for helping. Typos, outdated docs, and broken links are all welcome as issues or pull requests. Content changes usually arrive as GitCMS commits, so you'll see both kinds in the history.

## Run it locally

```sh
pnpm install
pnpm dev
```

The site runs at http://localhost:4321. Before a change is done:

```sh
pnpm type-check
pnpm build
pnpm check:links   # internal links, redirects, canonicals, and sitemaps
```

`pnpm preview:cf` builds the site and serves it through the Worker at http://localhost:8799, with redirects, 404s, and headers as production serves them. Set `PUBLIC_APP_URL` to point product links and tool embeds at a local GitCMS app.

## Project layout

```text
content/      pages, posts, docs, and the rest, as Markdown and MDX
.gitcms/      GitCMS setup for this site, and its agent skills
src/pages/    Astro routes
src/layouts/  page layouts
src/components/
src/worker.ts the Cloudflare Worker that serves the static build
public/       images, videos, fonts, and _redirects
```

`main` deploys to gitcms.dev through Cloudflare Workers Builds, and every other branch gets a preview URL.

## Writing

Follow [`CONTENT.md`](CONTENT.md) for voice, terminology, and claims. Write internal links with the trailing slash (`/docs/quick-start/`).
