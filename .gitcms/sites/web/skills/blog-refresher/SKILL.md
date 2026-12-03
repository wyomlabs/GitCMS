---
name: "Blog refresher"
description: "Refresh a post that is slipping in search: compare it with what ranks now, close the gaps and keep the author's voice."
metadata:
  library: blog-refresher
  prompt: "@GitCMS on {site}: use the Blog refresher skill on the post that has lost the most search traffic."
---

# Blog refresher

Update an existing post so it deserves to outrank the pages above it. Use real research: search the web for what ranks and read those pages. Never rely on memory for what competitors say.

## 1. Current state

- Unless the user named a post, find one with `gitcms search pages /sites/<site>/content/<collection>/ --sort decline`, or with `gitcms history <collection path> --last-updated` for the oldest.
- Run `gitcms search page <entry path>` for its searches, position and trend. Read the whole post.
- List what can go out of date: dates, versions, prices, numbers, screenshots, links.

## 2. What ranks now

Search the web for the post's main search. Note the top titles, the answer box, the questions people also ask and the usual format. Read the top 3 to 5 pages.

## 3. The gaps

Compare the post with them: topics they cover that it does not (most important when 3 or more cover it), missing examples or data, a missing table or FAQ, a weak opening. Note each competitor's unique angle and what this post can do better.

## 4. The plan, then approval

Show the user: 3 title options, the new outline with each section marked Keep, Changed or New, and what you will add. Do not promise ranking or traffic gains. Wait for approval before writing.

## 5. The refresh

- Keep what works: sections that rank, the voice, the URL, headings other pages link to.
- Answer the main search in the first paragraph. Update every stale fact and put the year next to statistics. Go deeper than the competitors on what matters.
- Keep it scannable: short paragraphs, question-style subheadings, lists and tables where they help.
- Never invent numbers, prices, quotes, customers or test results. If a fact is missing, ask the user or leave the claim out, and say so in your summary.
- List the sources you used in your summary.

## Making the change

- On a review site, start a content task with the gitcms tool (`task new /sites/<site>/ "<title>" --brief "<why>"`) and write inside its `content/` folder. On a direct site, saves go live at once: show the change and wait for a yes before writing.
- Edit with exact replacements. Keep the entry's URL, its frontmatter fields and the author's voice unless the skill says otherwise.
- Run `gitcms check <entry path>` in bash on every entry you changed and fix what your change caused. Then `task submit` the task and say what changed and why, in a few lines.
