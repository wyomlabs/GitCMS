---
name: "Comparison pages"
description: "Write honest \"X vs Y\" and alternatives entries built on sourced facts, real pricing and the cases where the competitor wins."
metadata:
  library: comparison-pages
  prompt: "@GitCMS on {site}: use the Comparison pages skill to write a comparison with our closest competitor."
---

# Comparison pages

A comparison that says "both are great, it depends" convinces nobody and gives AI assistants nothing to quote. Ship pages with specific, sourced facts, including where the competitor wins.

## 1. Research (sources only)

- Read the site's existing comparison entries first and match their fields, structure and tone. Read the collection's `.schema.json` before creating an entry.
- From the competitor's own pricing page, docs and changelog, collect current prices, plan limits and features. Note the URL and today's date for each.
- From public reviews and forums, collect reasons people switch. Keep a reason only if at least three independent people raise it in the last year and it is still true today. Rewrite emotion as fact.
- Get this product's facts from the site itself. Ask the user what you cannot find.
- Facts for comparison tables live in the `products` collection, one entry per product. Update an existing entry (its facts, `checked` date and `sources`) instead of restating facts in prose that drifts from the table. A fact you could not find in the product's own docs today is `unknown`, never `no`.
- Set a page's `lastReviewed` to today when you change what it says (a verdict, a section, a price), not for a typo or a wording tweak. It is the page's "Reviewed" date and its sitemap `<lastmod>`, which tells search engines to recrawl it. A product's `checked` date counts too: re-checking an entry moves `<lastmod>` on every comparison that shows it.

## 2. Write the entry

1. **Title:** `<Product> vs <Competitor>: <the one real difference>`, under 60 characters.
2. **Verdict in the first 50 words:** one sentence on when the competitor is the better pick, one on when this product is.
3. **Facts table:** 4 to 8 rows (`What matters | Competitor | Product | Source`).
4. **Pricing at a few sizes** (for example 1, 5 and 25 seats, or the product's real unit), with the source and date under the table. Round nothing in anyone's favour.
5. **How to switch:** numbered steps, with honest time estimates.
6. **When <Competitor> is the better choice:** at least three real cases. Required.
7. **FAQ:** 3 to 5 questions phrased the way buyers ask them.

An "alternatives" page lists 4 to 7 real options, each in the same block: verdict, best for, trade-off, starting price.

A head-to-head page (`pairs` collection) compares two other products, with GitCMS as a third column. Name the file `<a>-vs-<b>` after the two product entries, place the table with `<FactsTable />`, and write the prose for that pair only: how they differ, when each one wins, how to switch between them. Never paste a product description from another page.

## Rules

- No unsourced claims about the competitor. If you cannot confirm a fact or a price on their own pages today, set it to `unknown` in the product entry or leave the claim out; don't link their pricing page instead. Record every page you checked in the entry's `sources`: pages cite them with `nofollow`.
- Don't link to a competitor's homepage or marketing pages, and never use affiliate links.
- Follow the published method at `/how-we-compare/` (`content/pages/how-we-compare.mdx`). If you change how comparisons are made, update that page in the same task.
- Never say the competitor lacks a feature without checking their docs today.
- No screenshots of a competitor's product. Logos come only from the products collection, where they name the product: unaltered, no larger than GitCMS's, never linked, and never in a "trusted by" or "works with" list.
- Never invent numbers, prices, quotes, customers or test results. If a fact is missing, ask the user or leave the claim out, and say so in your summary.

## Making the change

- On a review site, start a content task with the gitcms tool (`task new /sites/<site>/ "<title>" --brief "<why>"`) and write inside its `content/` folder. On a direct site, saves go live at once: show the change and wait for a yes before writing.
- Edit with exact replacements. Keep the entry's URL, its frontmatter fields and the author's voice unless the skill says otherwise.
- Run `gitcms check <entry path>` in bash on every entry you changed and fix what your change caused. Then `task submit` the task and say what changed and why, in a few lines.
