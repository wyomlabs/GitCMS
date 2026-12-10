---
name: "Internal linking"
description: "Send readers and ranking signals from the posts that get traffic to the pages that matter, with descriptive links in the body."
metadata:
  library: internal-linking
  prompt: "@GitCMS on {site}: use the Internal linking skill to link our most-read posts to the pages that matter most."
---

# Internal linking

Informational posts earn most of a site's visits; the pages that matter (pricing, product, use cases, comparisons, tools) often get one footer link each. Route readers and ranking signals to them with links in the body text.

## 1. Map the links

- List the important target pages: ask the user, or take pricing, product, use-case, comparison and tool pages from `gitcms sitemap /sites/<site>/`.
- Count body links into each with `grep -rn "](/<path>" /sites/<site>/content/` (match the site's link style). Navigation and footer links do not count.
- Pick source posts: the most-visited ones from `gitcms search pages <collection path> --sort clicks` when search data exists, otherwise the longest relevant posts.

## 2. Add links

- Link each source post to 1 to 3 targets whose topic it already discusses. Never link to an unrelated page to reach a number.
- Put at least one new link in the first 40% of the body; readers drop off as they scroll.
- One link per target per post. 2 to 4 new links per post at most.
- Anchor text is 3 to 7 words saying what the target does (`compare plans and prices`, `check your DMARC record`). Never `click here` or `learn more`. Vary anchors across posts.
- Edit minimally: wrap an existing phrase where it fits; otherwise add one useful sentence. Do not rewrite paragraphs.
- Use the site's own link format and check each link resolves to a real page.

## Making the change

- On a review site, start a content task with the gitcms tool (`task new /sites/<site>/ "<title>" --brief "<why>"`) and write inside its `content/` folder. On a direct site, saves go live at once: show the change and wait for a yes before writing.
- Edit with exact replacements. Keep the entry's URL, its frontmatter fields and the author's voice unless the skill says otherwise.
- Run `gitcms check <entry path>` in bash on every entry you changed and fix what your change caused. Then `task submit` the task and say what changed and why, in a few lines.

End with a short table: target page, body links before, body links after.
