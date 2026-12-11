# Doctor and config

`gitcms doctor` reads each site's `.gitcms` config the way GitCMS does and compares it with the files in your checkout. Run it at the repository root.

```bash
gitcms doctor --json
gitcms doctor --site docs
gitcms migrate
gitcms migrate --write
```

`--json` prints `{ "sites": [{ "siteKey", "ok", "problems": [{ "code", "message", "path" }], "suggestions": [{ "id", "kind", "message", "path", "fixable" }] }] }`.

## Problems

Problems make `doctor` exit 1. None is fixed by `--fix`.

| Code | Fix |
| --- | --- |
| `config_outdated` | `gitcms migrate --write` (`gitcms migrate` previews it) |
| `config_missing` | restore the site's `config.jsonc` from Git history |
| `config_invalid` | correct the field the message names |
| `component_invalid`, `snippet_invalid` | correct that component or snippet file |
| `collection_path_missing` | the content moved: update `git_path` (collection) or `file` (site data) in the file `path` names, or restore the content |

## Suggestions

Suggestions never change the exit code. Apply the ones the site wants:

```bash
gitcms doctor --fix folder:src/content/guides --dry-run
gitcms doctor --fix folder:src/content/guides
```

| Kind | Id looks like | `--fix` does |
| --- | --- | --- |
| `uncovered-folder` | `folder:src/content/guides` | adds a collection |
| `undeclared-field` | `field:blog:author` | adds the field to the collection |
| `select-candidate` | `select:blog:category` | makes a text field a select that still allows other values |
| `i18n-detected` | `i18n` | configures the languages |
| `uncovered-site-data` | `site-data:src/data/nav.json` | adds site data |
| `type-mismatch` | `mismatch:blog:date` | not fixable: correct the entries, or the field's type |
| `unconfigured-component` | `component:docs:Callout` | not fixable: add a component definition |
| `repeated-block` | `block:docs:1a2b3c` | not fixable: add a snippet, if editors would reuse it |

`--fix` needs a current config version. When two sites offer the same id, add `--site <key>`.

## What doctor doesn't see

Hand-edit `.gitcms/` for these, following `.gitcms/AGENTS.md`, then run `doctor`:

- a locale added to a site that already has `i18n` configured (add it to `i18n.locales` in `config.jsonc`)
- a renamed or removed front-matter field (the old one stays declared)
- a new field that fewer than half of a collection's entries fill
- a new folder with fewer than three Markdown files
- renaming a collection or changing its label: the collection's name is its file name

## Checking what's published

Written before the command, `--site` sends `doctor` to GitCMS, which (signed in) checks the site's production branch instead of your checkout:

```bash
gitcms --site docs doctor
```
