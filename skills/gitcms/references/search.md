# Search performance

Search data comes from Google Search Console or Bing Webmaster Tools, whichever the site has connected. A workspace owner or admin connects them in GitCMS, in workspace settings under SEO. Without a connection there's no data: say so rather than guessing.

## Commands

| Question | Command |
| --- | --- |
| What should we work on next? | `search opportunities` |
| How do a collection's entries compare? | `search pages` |
| What does one page rank for? | `search page` |
| How is the site or a collection trending? | `search site` |
| When did content last change? | `history` |
| Is the page indexed? | `index` |

Run these in the site's folder, where `.` is the site. From anywhere else, add `--site <key>`, as in the last line.

```bash
gitcms search opportunities . --kind all
gitcms search opportunities content/blog --kind striking_distance --period 3m --limit 10
gitcms search pages content/blog --sort decline --json
gitcms search page content/blog/spring-launch.md --period 3m
gitcms search site content/blog --by date --period 6m
gitcms history content/blog --last-updated
gitcms history content/blog/spring-launch.md --since 90d
gitcms index content/blog/spring-launch.md
gitcms --site docs search opportunities . --kind all
```

`gitcms search --help` lists every flag.

## Opportunity kinds

| Kind | What it finds | What to do |
| --- | --- | --- |
| `striking_distance` | searches where the best entry ranks 4–20 | expand that entry |
| `low_ctr` | shown often, clicked less than usual for its position | rewrite the title and description |
| `declining` | entries losing clicks | refresh them |
| `cannibalization` | several entries competing for one search | consolidate or differentiate |
| `uncovered_queries` | searches nothing ranks well for | expand the weak page it names, or write a new entry |
| `questions` | question searches | add a direct answer, or a new entry |

`all` runs every kind in one call.

## Read the numbers carefully

- Compare within one source. Google and Bing measure different search engines: never add their numbers. `--source google|bing` picks one.
- Google data ends about three days ago and leaves out rare searches, so search rows add up to less than the totals.
- Bing data is weekly, with no country or device breakdown. Its index status only says whether Bing crawled a page.
- Run `index` before rewriting an entry that gets no searches. A page that isn't indexed needs its indexing fixed, not its wording. Google allows 2,000 inspections per site per day, so use it on specific entries.
- Search data is matched to entries by their published URL. If a collection has none, a site admin can set its entry URL in site settings.

## Turn findings into tasks

One task per entry to refresh or page to write. Put the search, the numbers, the period and the intended change in the brief, then plan it:

```bash
gitcms task new . "Answer 'is there a free plan' on pricing" --brief "Question search, 1,200 impressions in 28d, no direct answer on the page"
gitcms task plan tasks/14 2027-04-05
```
