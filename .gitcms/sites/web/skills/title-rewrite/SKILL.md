---
name: "Title & H1 rewrite"
description: "Rewrite titles and H1s that are vague, cut off in search results, or rarely clicked."
metadata:
  library: title-rewrite
  prompt: "@GitCMS on {site}: use the Title & H1 rewrite skill to fix the titles that cost us the most clicks."
---

# Title & H1 rewrite

A title earns the click. Treat what people search as the brief, then write the clearest title that matches the page.

## 1. Pick the pages

- When search data is connected, start from `gitcms search opportunities /sites/<site>/ --kind low_ctr` and `--kind striking_distance`: pages people see but rarely click.
- Otherwise, or as well, grep the collections' titles for ones that are vague (`Home`, `Overview`, `Untitled`), over 60 characters, or duplicated.

## 2. Work out what the page is for

Find the main search from `gitcms search page <entry path>`, or infer it from the slug, H1 and body. Name the intent: how-to, definition, list, comparison, pricing, guide, docs or product.

## 3. Write the title

- Put the main search words near the front. Aim for 40 to 55 characters so nothing important is cut off.
- Match the page type: `How to <task>`, `What is <term>?`, `<N> best <things> for <audience>`, `<A> vs <B>: <the difference>`, `<Topic> checklist`.
- Add one concrete modifier when it is true: a number, a year, a price, an audience.
- Make every title on the site unique. No hype words (`ultimate`, `game-changing`, `shocking`).
- Keep the H1 consistent with the title. Keep the description (if the collection has one) about 140 to 160 characters and saying what the reader gets.
- Do not change slugs or URLs.

## 4. Ask before applying

Draft 3 options per page, choose one, and show a table: page, current title, new title, why. Apply only what the user approves.

## Making the change

- On a review site, start a content task with the gitcms tool (`task new /sites/<site>/ "<title>" --brief "<why>"`) and write inside its `content/` folder. On a direct site, saves go live at once: show the change and wait for a yes before writing.
- Edit with exact replacements. Keep the entry's URL, its frontmatter fields and the author's voice unless the skill says otherwise.
- Run `gitcms check <entry path>` in bash on every entry you changed and fix what your change caused. Then `task submit` the task and say what changed and why, in a few lines.
