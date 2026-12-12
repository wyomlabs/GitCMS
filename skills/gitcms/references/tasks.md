# Content tasks

A task is one piece of content work, from idea to published. Its number names it: `tasks/12`.

| Stage | Meaning |
| --- | --- |
| `idea` | A title, a brief and maybe a planned date. No draft yet. |
| `draft` | It has a draft: commits on `gitcms-draft-12`, or edits saved in GitCMS. |
| `review` | Submitted and waiting for a person. |
| `published` | Live. |

Run these in the site's folder, where `.` is the site. From anywhere else, add `--site <key>`:

```bash
gitcms --site docs task list .
gitcms --site docs task show tasks/12
```

## Find and plan

```bash
gitcms task list . --stage idea --json
gitcms task list . --window all
gitcms task show tasks/12 --json
gitcms task new . "Pricing page FAQ"
gitcms task plan tasks/12 2027-03-01
gitcms task plan tasks/12 none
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
gitcms task diff tasks/12
gitcms check tasks/12/content/blog/spring-launch.md
gitcms task submit tasks/12
```

- `check` reports search and sharing problems of an entry, and checks the draft preview when there is one. Fix errors and warnings that concern your change.
- `submit` needs a draft: push your commits first. A task still at `idea` can't be submitted.
- After `submit`, tell the person it is ready for review. Publish or schedule only when they agree: `task publish` and `task schedule` without `--confirm` are a dry run to show them first.

## Rename, copy or drop

Rename or copy an entry within its collection, here inside task 12's draft:

```bash
gitcms entry mv tasks/12/content/blog/spring.md tasks/12/content/blog/spring-launch.md
gitcms entry cp tasks/12/content/blog/spring-launch.md tasks/12/content/blog/summer-launch.md
```

Pull the branch afterwards: these commit on GitCMS.

```bash
gitcms task close tasks/12
```

`close` drops a task the person no longer wants. It refuses a draft with unpublished edits: pass `--force` only when they ask for that.
