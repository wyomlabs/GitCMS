---
name: "Directus"
logo: /logos/directus.svg
category: "Headless CMS"
summary: "A source-available backend that puts an admin app and REST and GraphQL APIs on top of your SQL database."
checked: '2026-12-12'
sources:
  - url: https://directus.com/pricing
  - url: https://directus.com/docs/licensing/overview
  - url: https://directus.com/docs/licensing/open-innovation-grant
  - url: https://github.com/directus/directus/blob/main/license
  - url: https://directus.com/docs/self-hosting/requirements
  - url: https://directus.com/docs/guides/content/content-versioning
  - url: https://directus.com/docs/guides/content/editor
  - url: https://directus.com/docs/guides/content/translations
  - url: https://directus.com/docs/guides/ai/mcp
  - url: https://directus.com/docs/tutorials/workflows/build-content-approval-workflows-with-custom-permissions
  - url: https://directus.com/docs/tutorials/workflows/schedule-future-content-with-directus-automate
facts:
  storage:
    value: "Your SQL database"
    note: "Postgres, MySQL, MariaDB, SQLite, SQL Server, CockroachDB or Oracle"
  hosting:
    value: "Self-hosted Node app (Docker)"
    note: "Or Directus Cloud"
  openSource:
    value: "partial"
    note: "Source-available MSCL; each release becomes GPL-3.0 after four years"
  gitHosts:
    value: "Not Git-based"
  editor:
    value: "Generated forms with a visual editor"
  mdx:
    value: "no"
    note: "Content lives in the database"
  dataFiles:
    value: "no"
    note: "Content lives in the database"
  i18n:
    value: "yes"
    note: "Translations fields; AI translations on Enterprise"
  nonGitUsers:
    value: "yes"
    note: "Studio users with roles and policies"
  review:
    value: "yes"
    note: "Draft versions; approval stages built from permissions"
  comments:
    value: "yes"
    note: "On items, with @mentions"
  scheduling:
    value: "partial"
    note: "Built yourself with a scheduled Flow"
  mcp:
    value: "yes"
    note: "Built-in MCP server since v11.12"
  searchData:
    value: "unknown"
  price:
    value: "Free core tier + hosting"
    note: "You run Node and a database; free license under $5M revenue and 50 staff; Cloud from $89/mo billed yearly"
---
