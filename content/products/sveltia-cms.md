---
name: Sveltia CMS
logo: /logos/sveltia-cms.svg
category: Git-based CMS
summary: A free, open-source Git-based CMS built from scratch as a drop-in replacement for Decap CMS.
checked: '2026-12-12'
sources:
  - url: https://github.com/sveltia/sveltia-cms
  - url: https://sveltiacms.app/features
  - url: https://sveltiacms.app/docs/additions
  - url: https://sveltiacms.app/docs/workflows
  - url: https://sveltiacms.app/docs/working-with-ai
facts:
  storage:
    value: Files in your Git repo
  hosting:
    value: Static /admin page you host
    note: Optional Additions service runs on Cloudflare Workers
  openSource:
    value: 'yes'
    note: MIT
  gitHosts:
    value: GitHub, GitLab, Gitea, Forgejo
    note: No Bitbucket or Azure DevOps
  editor:
    value: Form fields with a rich text editor
    note: Two panes with live preview
  mdx:
    value: unknown
  dataFiles:
    value: 'yes'
    note: YAML, TOML and JSON
  i18n:
    value: 'yes'
    note: Side-by-side translation editing
  nonGitUsers:
    value: partial
    note: Username sign-in needs the self-hosted Additions service
  review:
    value: 'yes'
    note: Editorial workflow with review before merge
  comments:
    value: partial
    note: Needs Additions
  scheduling:
    value: 'no'
    note: Listed as planned
  mcp:
    value: 'no'
    note: Its MCP server searches docs; it can't edit content
  searchData:
    value: 'no'
  price:
    value: Free (MIT)
    note: Additions runs on Cloudflare's free Workers plan
---
