<p align="center">
  <a href="https://gitcms.dev/"><img src="public/brand/gitcms-logo.svg" alt="GitCMS logo" width="96"></a>
</p>

<h1 align="center">GitCMS</h1>

<p align="center"><strong>Your agent built the site. Now your team can run and grow it.</strong></p>

<p align="center">
  <a href="https://gitcms.dev/"><img alt="Website" src="https://img.shields.io/badge/website-gitcms.dev-DCF986?style=flat-square&labelColor=000000"></a>
  <a href="https://gitcms.dev/docs/"><img alt="Docs" src="https://img.shields.io/badge/docs-read-DCF986?style=flat-square&labelColor=000000"></a>
  <a href="https://astro.build/"><img alt="Built with Astro" src="https://img.shields.io/badge/built%20with-Astro-BC52EE?style=flat-square&logo=astro&logoColor=white"></a>
  <a href="https://workers.cloudflare.com/"><img alt="Served by Cloudflare Workers" src="https://img.shields.io/badge/served%20by-Cloudflare%20Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white"></a>
</p>

![The gitcms.dev Home in GitCMS: the week ahead, work in progress, recently published changes, and search data](public/images/docs/screenshots/site-home.webp)

GitCMS is the agent-first CMS for custom-coded and AI-built websites. It gives your team, your clients, and AI agents one place to plan, edit, review, and publish website changes, guided by your own search data, while everything stays in your site's repository.

- **Search data decides what's next.** Google Search Console and Bing beside every page, with the opportunities worth acting on turned into planned work.
- **People edit.** Clients and marketers change pages, posts, navigation, and images in a visual editor, without Git or an IDE.
- **Agents propose.** ChatGPT, Claude, Gemini, and coding agents draft changes over MCP, following your writing guidance and skills.
- **Nothing ships unreviewed.** Drafts, review, approvals, and scheduled publishing, with every published change landing in your repository.

Works with Astro, Next.js, Hugo, Docusaurus, Starlight, Fumadocs, and sites built with Claude Code, Lovable, Bolt, or v0. No migration, and your content stays yours if you leave.

**[Connect your site →](https://app.gitcms.dev/login?next=%2F)** · [Docs](https://gitcms.dev/docs/) · [Changelog](https://gitcms.dev/changelog/) · [Pricing](https://gitcms.dev/pricing/)

## This repository is gitcms.dev

This is the source of [gitcms.dev](https://gitcms.dev/), and the site runs on GitCMS. Ideas come from its search data, agents draft them as content tasks, and a person reviews and publishes each one. Every published change is a commit here, so the [history](https://github.com/wyomlabs/GitCMS/commits/main/) shows the workflow on a real site.

![The gitcms.dev content board: ideas, drafts, and a task in review, each planned for a day, beside recently published tasks](public/images/docs/screenshots/content-tasks-board.webp)

Look around:

- [`CONTENT.md`](CONTENT.md): the writing guidance every agent follows on this site.
- [`.gitcms/sites/web/skills/`](.gitcms/sites/web/skills/): the skills our agents use, such as refreshing a slipping post or turning searches into pages.
- [`.gitcms/`](.gitcms/): the site's GitCMS setup: collections, site data, and components.
- [`content/`](content/): every page, as Markdown and MDX.

The whole site (docs, blog, changelog, comparisons, glossary, and free tools) is static: Astro prerenders every page and a small Cloudflare Worker serves them.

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

## Contributing

Found a typo, an outdated doc, or a broken link? Open an issue or a pull request. Content changes usually arrive as GitCMS commits, so you'll see both kinds in the history.
