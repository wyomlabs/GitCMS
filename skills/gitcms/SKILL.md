---
name: gitcms
description: >-
  Work with GitCMS, the Git-backed CMS, through its command line. Use in a
  repository with a `.gitcms/` folder; when building or maintaining a content or
  marketing site (Astro, Next.js, Hugo, TanStack Start and others) that editors
  manage; when changing content collections, front matter, translations (i18n)
  or site data; when working on a content calendar, content tasks or planning;
  and when using search performance (Google Search Console, Bing) to decide what
  to write or refresh.
---

# GitCMS

In GitCMS, Git is the only source of truth: content is Markdown, MDX and data files in the repository, and `.gitcms/` says what editors can change. Editors work in the GitCMS app (https://app.gitcms.dev). You use the `gitcms` command line.

**Every `gitcms …` command in this skill runs as `npx @gitcms/cli …`.**

| Commands | Work on | Run them | Sign-in |
| --- | --- | --- | --- |
| `init`, `doctor`, `migrate` | your checkout | **at the repository root**; they don't look upward for it | no |
| the rest (`task`, `search`, `history`, `check` …) | GitCMS | **inside a site's folder, or with `--site <key>`** (`sites` works anywhere) | yes |

To sign in, ask the person to run `gitcms login` once (it asks for an agent token from their account settings), or to set `GITCMS_TOKEN`. Don't ask for the token in chat, write it to a file or pass it as an argument. `gitcms whoami` shows whether you're signed in.

## Setup

No `.gitcms/` folder yet? In a Git repository, preview and then write it:

```bash
gitcms init --yes --website-url https://example.com --dry-run
gitcms init --yes --website-url https://example.com
```

Use the site's real address, or leave `--website-url` out when the framework config already declares it. For several sites, map each one: `--website-url apps/docs=https://docs.example.com`. Then commit and push `.gitcms/`, and ask the person to open the link `init` prints to add the site in GitCMS.

## Naming sites and content

GitCMS finds the site from the `origin` remote and the current folder. Where a command takes a `<site path>`, `.` is that site:

```bash
gitcms task list .
```

From anywhere else, including the root of a repository with several sites, name the site (`gitcms sites` lists the keys):

```bash
gitcms --site docs task list .
```

The examples below are written for the site's folder; add `--site <key>` to use them elsewhere. `--site` also works before or after `doctor` and `migrate`, which check every site without it. `init`, `login`, `logout` and `whoami` don't take it.

Paths in commands that run on GitCMS are **GitCMS paths, not repository paths**:

- `content/blog/launch.md`: the entry `launch.md` of the collection named `blog` in `.gitcms`, wherever its folder is
- `content/blog/fr/launch.md`: in a translated collection every path starts with a locale, the default one too
- `tasks/12`: task number 12
- `tasks/12/content/blog/launch.md`: that entry as task 12's draft has it

Add `--json` to parse output. For flags, run `gitcms <group> --help` (`task`, `search`, `media`, `entry`), or `gitcms doctor --help`.

## Loop 1: after changing content structure

Run this at the repository root after adding or renaming collections, folders, front-matter fields, locales or data files.

1. See where things stand:

   ```bash
   gitcms doctor --json
   ```

2. Fix every **problem** first (`doctor` exits 1 while any remain). For `config_outdated`, run `gitcms migrate --write`. For `collection_path_missing` after a rename, point the collection's `git_path` at the new folder.
3. Run `gitcms doctor --json` again. Problems come first because they change the suggestions: after a folder rename, `doctor` also offers to add a collection for the new folder, and that offer goes away once `git_path` is fixed.
4. For each `"fixable": true` suggestion the site wants, preview it and apply it, with the id `doctor` printed in place of `<id>`:

   ```bash
   gitcms doctor --fix "<id>" --dry-run
   gitcms doctor --fix "<id>"
   ```

5. Check the result. A newly added collection brings new field suggestions.

   ```bash
   gitcms doctor
   ```

Commit the `.gitcms/` changes with the content change. A clean `doctor` doesn't prove everything is configured, translations especially: see what it can't detect in [references/doctor.md](references/doctor.md). Otherwise, don't hand-edit `.gitcms/` where `doctor` can fix the issue.

## Loop 2: content tasks

Sites that review changes (`gitcms sites` shows `review`) plan and draft content in tasks.

```bash
gitcms task list .
gitcms task new . "Spring launch post" --brief "Announce the spring release to existing users"
gitcms task show tasks/12
gitcms task plan tasks/12 2027-03-01
```

`12` stands for the number in the folder `task new` prints.

To put content you wrote into a task, push commits to its draft branch `gitcms-draft-<task number>`, created from the site's production branch (`main` here):

```bash
git fetch origin
git switch -c gitcms-draft-12 origin/main
git add src/content/blog/spring-launch.md
git commit -m "Draft the spring launch post"
git push -u origin gitcms-draft-12
```

Editors commit to that branch too. If it already exists, work on it, and merge: **never rebase or force-push it.** Then check the draft and send it for review:

```bash
gitcms task diff tasks/12
gitcms check tasks/12/content/blog/spring-launch.md
gitcms task submit tasks/12
```

**Never publish or schedule.** People do that in GitCMS. Don't merge the draft branch or its pull request either: that publishes.

Sites shown as `direct` have no tasks: whatever reaches their production branch is live, so leave that to the person. More on tasks: [references/tasks.md](references/tasks.md).

## Loop 3: plan from search performance

Needs Google Search Console or Bing Webmaster Tools connected in GitCMS.

```bash
gitcms search opportunities . --kind all
gitcms search pages content/blog --sort decline
gitcms search page content/blog/spring-launch.md
gitcms history content/blog/spring-launch.md
gitcms index content/blog/spring-launch.md
gitcms task new . "Refresh the spring launch post" --brief "Clicks are falling; update the screenshots and answer the pricing question"
gitcms task plan tasks/13 2027-03-15
```

Put the numbers behind the decision in the task's brief. How to read them: [references/search.md](references/search.md).

## Writing content

- Match the existing entries. A collection's fields are in `.gitcms/sites/<site key>/collections/<name>.jsonc`.
- Follow the site's editorial rules in `CONTENT.md` at the site's root, when there is one.
- Talk to people about entries, drafts, reviews and publishing, not branches and pull requests.
