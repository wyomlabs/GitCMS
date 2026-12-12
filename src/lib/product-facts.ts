/**
 * The facts every product entry (`content/products/`) records, in the order
 * comparison tables show them. Head-to-head pages (`content/pairs/`) and
 * framework guides (`content/frameworks/`) render these rows for the products
 * they name, so one entry update fixes every table that shows the product.
 *
 * A fact's `value` is `yes`, `partial`, `no`, `unknown` (not in the product's
 * own docs when last checked), or a short text. Keep the matching GitCMS
 * collection config (`.gitcms/sites/web/collections/products.jsonc`) in step.
 */

export const factGroups = ['Setup', 'Editing', 'Workflow', 'Agents and search', 'Cost'] as const

export type FactGroup = (typeof factGroups)[number]

export const factRows = [
  { key: 'storage', label: 'Where content lives', group: 'Setup' },
  { key: 'hosting', label: 'How the editor runs', group: 'Setup' },
  { key: 'openSource', label: 'Open source', group: 'Setup' },
  { key: 'gitHosts', label: 'Git hosts', group: 'Setup' },
  { key: 'editor', label: 'Editing experience', group: 'Editing' },
  { key: 'mdx', label: 'MDX components', group: 'Editing' },
  { key: 'dataFiles', label: 'JSON and YAML data files', group: 'Editing' },
  { key: 'i18n', label: 'Localized content', group: 'Editing' },
  { key: 'nonGitUsers', label: 'Editors without a Git account', group: 'Workflow' },
  { key: 'review', label: 'Review before publish', group: 'Workflow' },
  { key: 'comments', label: 'Comments on drafts', group: 'Workflow' },
  { key: 'scheduling', label: 'Scheduled publishing', group: 'Workflow' },
  { key: 'mcp', label: 'MCP server that edits content', group: 'Agents and search' },
  { key: 'searchData', label: 'Search Console data in the editor', group: 'Agents and search' },
  { key: 'price', label: 'Price', group: 'Cost' },
] as const satisfies ReadonlyArray<{ key: string; label: string; group: FactGroup }>

export type FactKey = (typeof factRows)[number]['key']

export const factKeys = factRows.map((row) => row.key) as [FactKey, ...Array<FactKey>]

export type Fact = { value: string; note?: string }

export type ProductFacts = Record<FactKey, Fact>

export const productCategories = [
  'Git-based CMS',
  'Headless CMS',
  'Website builders and traditional CMS',
  'Docs and publishing platforms',
] as const

/** The product entry GitCMS itself is; tables highlight its column. */
export const GITCMS_PRODUCT_ID = 'gitcms'
