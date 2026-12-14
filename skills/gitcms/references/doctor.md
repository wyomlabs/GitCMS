# Doctor and config

`gitcms doctor` reads each site's `.gitcms` config the way GitCMS does and compares it with the files in your checkout. Run it, and `migrate`, at the repository root. Both check every site unless you name one with `--site <key>`, before or after the command:

```bash
gitcms doctor --json
gitcms --site docs doctor --json
gitcms doctor --site docs
gitcms migrate
gitcms --site docs migrate --write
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

Suggestions never change the exit code. Fix problems first, then apply the ones the site wants:

```bash
gitcms doctor --fix "<id>" --dry-run
gitcms doctor --fix "<id>"
gitcms doctor --site docs --fix "<id>" --dry-run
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

`doctor` can exit 0 with these still to do. Edit `.gitcms/` by hand, following `.gitcms/AGENTS.md`, then run `doctor`.

- **A first locale it can't recognise.** When the framework's config declares the languages (Astro, Next.js or Nuxt `i18n`, Starlight or Hugo languages), `doctor` finds their folders whatever the files are called. Otherwise it recognises `src/content/blog/fr/` only when at least half of its files reuse the default-language filenames (`fr/launch.md` beside `launch.md`) or another language folder's, or when the collection holds only language folders. With translated filenames it says nothing: configure the languages yourself (below).
- **Later locales.** Once `i18n` is configured, add each new locale to `i18n.locales` yourself, and add `i18n` to any collection that becomes translated.
- a renamed or removed front-matter field (the old one stays declared)
- a new field that fewer than half of a collection's entries fill
- a new folder with fewer than three Markdown files
- renaming a collection or changing its label: the collection's name is its file name

### Configuring languages by hand

Two files need it. In `.gitcms/sites/<site key>/config.jsonc`:

```jsonc
"i18n": { "enabled": true, "locales": ["en", "fr"], "default_locale": "en", "prefix_default_locale": false }
```

In each translated collection's `.gitcms/sites/<site key>/collections/<name>.jsonc`:

```jsonc
"i18n": { "enabled": true, "strategy": "path" }
```

`prefix_default_locale` is `false` when default-language files sit directly in the collection's folder, and `true` when they have their own (`blog/en/`).
