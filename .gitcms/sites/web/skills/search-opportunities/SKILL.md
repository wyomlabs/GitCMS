---
name: "Search opportunities"
description: "Find the pages closest to winning more search traffic and turn the best ones into ideas on the content board."
metadata:
  library: search-opportunities
  prompt: "@GitCMS on {site}: use the Search opportunities skill to find the best search wins right now and add the top ones to the board as ideas."
---

# Search opportunities

Use this when the user asks what to work on for search, why traffic dropped, or which pages to improve. The output is ideas on the content board, not edits.

## 1. Read the opportunities

Run `gitcms search opportunities /sites/<site>/ --kind all --json` in bash. It ranks five kinds of work, each with the numbers behind it:

- `striking_distance`: pages at about positions 5 to 20 with real impressions. The cheapest wins.
- `low_ctr`: pages ranking in the top 8 whose click-through is low for their position. Usually a title or description problem.
- `declining`: pages losing clicks against the previous period.
- `cannibalization`: searches where two or more of the site's pages split the impressions.
- `questions` and `uncovered_queries`: searches no page answers directly.

Ignore searches for the brand name itself; they say little about content.

## 2. Check each candidate

- Run `gitcms search page <entry path>` to see its searches, position and trend over the period.
- Read the entry. Decide what would most likely help: a clearer title (low click-through), a section that answers the top search (striking distance), a refresh (declining), or merging or retargeting one of two competing pages (cannibalization).
- If a page gets no searches at all, run `gitcms index <entry path>` to see whether it is indexed before suggesting content changes.

## 3. Record the best five

On a review site, add each as an idea: `task new /sites/<site>/ "<short title>" --brief "<searches, position, clicks, the change and why>"`. On a direct site, list them for the user instead.

## Rules

- Quote only numbers the search commands returned, and say which source (Google or Bing) and period they come from.
- Do not edit entries in this skill. The ideas are for a person or a later task to pick up.
- Prefer fewer, stronger ideas over a long list.
