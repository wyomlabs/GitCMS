---
name: "Questions to pages"
description: "Turn searches the site does not answer yet into new entries or new sections, without competing with existing pages."
metadata:
  library: questions-to-pages
  prompt: "@GitCMS on {site}: use the Questions to pages skill to find questions we rank for but don't answer, and plan pages for the best ones."
---

# Questions to pages

People increasingly search in full questions, and AI assistants split a question into several narrow searches. A site that answers those narrow questions directly gets found and quoted.

## 1. Find the questions

Run `gitcms search opportunities /sites/<site>/ --kind questions --json` and `--kind uncovered_queries --json`. Keep searches with real impressions; drop brand searches and one-offs.

## 2. Check the site first

For each, grep `/sites/<site>/content/` for the topic. Decide:

- **Already answered well:** skip it, or note that the existing page needs a clearer heading.
- **Partly answered:** a new section (a question heading with a direct two-sentence answer) in the existing entry.
- **Not answered:** a new entry, only if no existing page would end up competing for the same search.

## 3. Check the intent

Search the web for the question. Note what ranks: format, depth, and the questions people also ask. Match that intent.

## 4. Record ideas

On a review site, add up to five ideas with `task new /sites/<site>/ "<title>" --brief "<the question, impressions, new entry or section, where it goes, what it must answer>"`. On a direct site, list them for the user.

## Rules

- Quote only the numbers the search commands returned, with their source and period.
- One search, one page. Never plan two pages for the same intent.
