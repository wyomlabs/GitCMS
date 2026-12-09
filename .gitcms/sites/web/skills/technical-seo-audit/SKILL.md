---
name: "Technical SEO audit"
description: "Find what stops search engines and AI crawlers from reading the site, fix the content side, and hand the code side to a developer."
metadata:
  library: technical-seo-audit
  prompt: "@GitCMS on {site}: use the Technical SEO audit skill to find what stops our pages from being crawled or indexed, fix what's in the content, and write up what needs a developer."
---

# Technical SEO audit

Nothing on a page counts if crawlers cannot fetch, render or index it. This audit runs in any agent connected to GitCMS. Content problems are fixed here; problems in the site's code (templates, robots rules, redirects, server settings) are written up for a developer, because GitCMS edits content, not code.

## 1. What is not indexed

`gitcms sitemap /sites/<site>/` lists the live pages. Run `gitcms index <entry path>` on the most important pages and the recently published ones: whether each is indexed and, if not, why.

## 2. Read the live pages

Fetch the pages with web access (the important ones and any that are not indexed), plus `/robots.txt` and the sitemap. Check:

- **Bots allowed:** robots.txt and meta robots don't block public pages, and Googlebot, Bingbot (which feeds ChatGPT search), OAI-SearchBot and PerplexityBot are allowed unless the user decided otherwise.
- **Content in the HTML:** the page's H1, main text and links are in what the server sends, not only added later by scripts.
- **One address per page:** the canonical points to the page itself; redirects take one hop.
- **Reachable:** important pages are linked from the navigation or other pages, within three clicks of the home page.
- **Entry basics:** run `gitcms check <entry path>` for titles, descriptions, headings, image alt text and broken links.

## 3. Fix the content side

Titles, descriptions, headings, alt text, internal links and broken links live in entries: fix them.

## Making the change

- On a review site, start a content task with the gitcms tool (`task new /sites/<site>/ "<title>" --brief "<why>"`) and write inside its `content/` folder. On a direct site, saves go live at once: show the change and wait for a yes before writing.
- Edit with exact replacements. Keep the entry's URL, its frontmatter fields and the author's voice unless the skill says otherwise.
- Run `gitcms check <entry path>` in bash on every entry you changed and fix what your change caused. Then `task submit` the task and say what changed and why, in a few lines.

## 4. Hand the code side to a developer

For everything in templates, robots rules, redirects or server settings, don't guess at a fix. On a review site, add one idea for it: `task new /sites/<site>/ "Technical SEO fixes for developers" --brief "<each problem: the page, what you saw, why it matters, the likely fix>"`. On a direct site, give the user the same list to pass on. A developer, or their coding agent, picks it up from there.

## Report

Pages checked, what you fixed in content, and what you handed off.
