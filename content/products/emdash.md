---
name: "EmDash"
logo: /logos/emdash.svg
category: "Website builders and traditional CMS"
summary: "An open-source Astro CMS from Cloudflare, with an admin, MCP server and editorial comments."
checked: '2026-12-12'
sources:
  - url: https://emdashcms.com/
  - url: https://emdashcms.com/blog/emdash-1-7
  - url: https://docs.emdashcms.com/reference/mcp-server/
  - url: https://github.com/emdash-cms/emdash
facts:
  storage:
    value: "SQL database"
    note: "D1, SQLite or PostgreSQL"
  hosting:
    value: "Admin inside your Astro app"
  openSource:
    value: "yes"
    note: "MIT"
  gitHosts:
    value: "Not Git-based"
  editor:
    value: "Visual block editor"
    note: "Portable Text, inline editing"
  mdx:
    value: "no"
    note: "Stores Portable Text"
  dataFiles:
    value: "no"
    note: "Content lives in the database"
  i18n:
    value: "yes"
  nonGitUsers:
    value: "yes"
    note: "Passkey, OAuth or magic link"
  review:
    value: "partial"
    note: "Drafts and revisions; no approval step found"
  comments:
    value: "yes"
    note: "Editorial threads on entries"
  scheduling:
    value: "yes"
  mcp:
    value: "yes"
    note: "Drafts, publishes and schedules, within the token's role"
  searchData:
    value: "unknown"
  price:
    value: "Free (MIT) + hosting"
    note: "You run a server, a SQL database and media storage"
---
