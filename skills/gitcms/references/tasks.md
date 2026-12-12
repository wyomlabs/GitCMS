# Content tasks

A task is one piece of content work, from idea to published. Its number names it: `12`, or `#12` (quoted in a shell).

| Stage | Meaning |
| --- | --- |
| `idea` | A title, a brief and maybe a planned date. No draft yet. |
| `draft` | It has a draft: commits on `gitcms-draft-12`, or edits saved in GitCMS. |
| `review` | Submitted and waiting for a person. |
| `published` | Live. |

Run these in the site's folder, which picks the site. From anywhere else, add `--site <key>`:

```bash
gitcms --site docs task list
gitcms --site docs task show 12
```

## Find and plan

```bash
gitcms task list --stage idea --json
gitcms task list --window all
gitcms task show 12 --json
gitcms task new "Pricing page FAQ"
gitcms task plan 12 2027-03-01
gitcms task plan 12 none
```

- A content calendar is the tasks and their planned dates: `task list --json` gives `plannedOn`.
- A planned date is a target. Nothing happens on it.
- `task list` leaves out tasks published more than 30 days ago unless you pass `--window 90d` or `--window all`.
- `task new` with the title of an open task returns that task instead of making a second one.

## Draft in a task

The production branch is `default_branch` in `.gitcms/sites/<site key>/config.jsonc`, or the repository's default branch when that isn't set. The examples use `main`.

Check whether the task already has a draft before creating one:

```bash
git fetch origin
git ls-remote --heads origin gitcms-draft-12
```

If it does, work on it:

```bash
git switch gitcms-draft-12
git pull --no-rebase
```

To bring in what has been published since, merge the production branch:

```bash
git merge origin/main
```

- Never rebase, amend pushed commits or force-push: editors commit to the same branch, and their work would be lost.
- If a push is rejected, `git pull --no-rebase`, resolve, and push again.
- Commit only that site's content, media and data in the branch. Code changes belong in an ordinary branch.
- Don't add commits to a published or closed task. Start a new one.
- A scheduled task publishes only the version that was scheduled. Ask the person before pushing to one: they would have to schedule it again.

## Check and submit

```bash
gitcms task diff 12
gitcms task publish 12
gitcms task submit 12
```

- `task diff` lists each changed entry by its file. The `task publish` dry run (it changes nothing) checks them for search and sharing problems; fix errors and warnings that concern your change. `gitcms check src/content/blog/spring-launch.md` checks a published entry.
- `submit` needs a draft: push your commits first. A task still at `idea` can't be submitted.
- After `submit`, tell the person it is ready for review. Publish or schedule only when they agree: `task publish` and `task schedule` without `--confirm` are a dry run to show them first.

## Rename, copy or drop

On a site without review (`direct` in `gitcms sites`), rename or copy an entry within its collection; these commit on GitCMS, so pull afterwards:

```bash
gitcms entry mv src/content/blog/spring.md src/content/blog/spring-launch.md
gitcms entry cp src/content/blog/spring-launch.md src/content/blog/summer-launch.md
```

On a review site, rename or copy the file with `git mv` or `cp` on the task's draft branch instead.

```bash
gitcms task close 12
```

`close` drops a task the person no longer wants. It refuses a draft with unpublished edits: pass `--force` only when they ask for that.
