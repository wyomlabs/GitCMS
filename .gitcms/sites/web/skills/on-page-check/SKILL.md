---
name: "On-page check"
description: "Check one page's structure against its main search and fix what matters: title, H1, opening answer, headings, a table and a short FAQ."
metadata:
  library: on-page-check
  prompt: "@GitCMS on {site}: use the On-page check skill on our most important page and fix what it finds."
---

# On-page check

Structural changes move clicks; light rewording does not. Check one page against its main search, then fix only what fails.

## 1. Inspect

Read the entry and, when search data is connected, run `gitcms search page <entry path>` for its main searches. Run `gitcms check <entry path>` for what GitCMS already flags (missing description, broken links, images without alt text).

## 2. Score it (pass or fail, one line each)

- **Title:** 40 to 55 characters, main search near the front, unique on the site.
- **H1:** exactly one, matching the title's topic. No stray `#` headings inside the body.
- **Opening:** the first 80 to 120 words answer the main search plainly, before any backstory.
- **Headings:** subheadings phrased as the questions readers ask (`What is…`, `How much does…`, `How to…`), not `Overview` or `Conclusion`.
- **Table:** specs, prices, plans or comparisons are in a real Markdown table, near the top half.
- **FAQ:** 3 to 5 short, factual answers to the questions buyers ask, if the page lacks them.
- **Links:** links to related pages on the site with descriptive anchor text.

## 3. Fix or stop

If everything passes, say so and stop. Otherwise make the structural fixes. Keep the voice. Do not make small wording tweaks just to touch the file.
- Never invent numbers, prices, quotes, customers or test results. If a fact is missing, ask the user or leave the claim out, and say so in your summary.

## Making the change

- On a review site, start a content task with the gitcms tool (`task new /sites/<site>/ "<title>" --brief "<why>"`) and write inside its `content/` folder. On a direct site, saves go live at once: show the change and wait for a yes before writing.
- Edit with exact replacements. Keep the entry's URL, its frontmatter fields and the author's voice unless the skill says otherwise.
- Run `gitcms check <entry path>` in bash on every entry you changed and fix what your change caused. Then `task submit` the task and say what changed and why, in a few lines.
