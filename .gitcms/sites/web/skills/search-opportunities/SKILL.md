---
name: search-opportunities
description: "Turn pages that rank just outside the top results into ideas on the content board."
metadata:
  library: search-opportunities
  prompt: "On {site}, use the search-opportunities skill to find pages ranking around positions 5 to 20 and add the best ones to the content board as ideas."
---

1. Run `gitcms search opportunities /sites/<site>/ --kind all` and `gitcms search pages` for each collection. Use `--json` with `jq` to filter.
2. Keep pages with an average position from about 5 to 20 and enough impressions to matter. Check each with `gitcms search page` and read the entry.
3. Pick at most five. For each, note the searches, the current position, and the one change most likely to help.
4. On a review site, add each to the content board with the gitcms tool: `task new /sites/<site>/ "<title>" --brief "<searches, position, change>"` creates an idea. A direct site has no board, so list them for the user. Do not edit entries.

Report only numbers the search commands returned, from one source at a time.
