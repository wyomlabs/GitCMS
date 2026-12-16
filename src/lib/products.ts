import { getCollection, getEntries, type CollectionEntry, type ReferenceDataEntry } from 'astro:content'
import type { MatrixProduct } from '@/components/comparison/ProductMatrix'
import { PLANS } from '@/lib/pricing-plans'
import type { UseCase } from '@/lib/use-cases'
import { factRows, GITCMS_PRODUCT_ID, productCategories, type FactKey } from '@/lib/product-facts'

export type Product = CollectionEntry<'products'>
export type Pair = CollectionEntry<'pairs'>

export const slugFromEntryId = (id: string) => id.replace(/\.mdx?$/, '')

export const pairSlug = (pair: Pair) => slugFromEntryId(pair.id)

/**
 * A pair's two products. Its file name must be `<a>-vs-<b>` and neither may
 * be GitCMS: GitCMS is the third column, and GitCMS-vs pages are comparisons.
 */
export async function pairProducts(pair: Pair): Promise<[Product, Product]> {
  const [a, b] = await getEntries(pair.data.products as Array<ReferenceDataEntry<'products'>>)
  const expected = `${a.id}-vs-${b.id}`
  if (pairSlug(pair) !== expected) throw new Error(`content/pairs/${pair.id}: name it ${expected}.mdx, after the products it compares.`)
  if (a.id === GITCMS_PRODUCT_ID || b.id === GITCMS_PRODUCT_ID) throw new Error(`content/pairs/${pair.id}: GitCMS is added as the third column; compare two other products.`)
  return [a, b]
}

export async function getGitCMSProduct(): Promise<Product> {
  const product = (await getCollection('products')).find((entry) => entry.id === GITCMS_PRODUCT_ID)
  if (!product) throw new Error(`content/products/${GITCMS_PRODUCT_ID}.md is missing.`)
  return product
}

export async function getPairs() {
  return (await getCollection('pairs')).sort((a, b) => a.data.title.localeCompare(b.data.title))
}

// GitCMS's price comes from the plans, never from content (CONTENT.md).
function gitcmsPrice() {
  const solo = PLANS.find((plan) => plan.key === 'solo')
  const agency = PLANS.find((plan) => plan.key === 'agency')
  if (!solo || !agency) throw new Error('pricing-plans.ts needs the solo and agency plans.')
  return {
    value: `From ${solo.priceLabel}`,
    note: `Agency ${agency.priceLabel} covers ${agency.includedSites} sites; Preview costs $0`,
  }
}

export function toMatrixProduct(product: Product): MatrixProduct {
  const facts = product.id === GITCMS_PRODUCT_ID ? { ...product.data.facts, price: gitcmsPrice() } : product.data.facts
  return { id: product.id, name: product.data.name, logo: product.data.logo, checked: product.data.checked, sources: product.data.sources.map((source) => source.url), facts }
}

/** An audience page's columns: GitCMS at that audience's plan, then what they'd use instead. */
export async function useCaseProducts(useCase: UseCase): Promise<[MatrixProduct, ...Array<MatrixProduct>]> {
  const plan = PLANS.find((item) => item.key === useCase.plan)
  if (!plan) throw new Error(`No ${useCase.plan} plan for ${useCase.slug}.`)
  const oneSite = PLANS.find((item) => item.key === useCase.comparison.oneSitePlan)
  const gitcms = toMatrixProduct(await getGitCMSProduct())
  const note = plan.includedSites ? `${plan.name} plan: ${plan.includedSites} sites included, $${plan.extraSitePrice} for each one after` : `${plan.name} plan; your site’s hosting is separate`
  const price = oneSite ? { value: oneSite.priceLabel, note: `${oneSite.name} plan. ${plan.name} at ${plan.priceLabel} covers ${plan.includedSites} sites` } : { value: plan.priceLabel, note }
  const others = await Promise.all(useCase.comparison.others.map(async ({ product: id }) => {
    const product = await findProduct(id)
    if (!product) throw new Error(`use-cases: no product named ${id} in content/products/.`)
    return toMatrixProduct(product)
  }))
  return [{ ...gitcms, facts: { ...gitcms.facts, price } }, ...others]
}

const FACT_TEXT: Record<string, string> = { yes: 'Yes', no: 'No', partial: 'Partial', unknown: 'Not documented' }

/**
 * The facts table as Markdown, for a page's `.md` copy and `llms-full.txt`,
 * which answer engines read instead of the rendered table.
 */
export function factsMarkdownTable(products: ReadonlyArray<MatrixProduct>, rows: ReadonlyArray<{ key: FactKey; label: string }> = factRows) {
  const escape = (text: string) => text.replaceAll('|', '\\|')
  const cell = (fact: { value: string; note?: string }) => escape([FACT_TEXT[fact.value] ?? fact.value, fact.note].filter(Boolean).join(': '))
  return [
    `| What matters | ${products.map((product) => product.name).join(' | ')} |`,
    `| --- | ${products.map(() => '---').join(' | ')} |`,
    ...rows.map((row) => `| ${row.label} | ${products.map((product) => cell(product.facts[row.key])).join(' | ')} |`),
    '',
    `Checked against each product's own docs and pricing pages: ${products.filter((product) => product.id !== GITCMS_PRODUCT_ID).map((product) => `${product.name} on ${product.checked}`).join(', ')}. GitCMS's column is our own claim. How these comparisons are made: https://gitcms.dev/how-we-compare/`,
    '',
    'Sources:',
    '',
    ...products.filter((product) => product.id !== GITCMS_PRODUCT_ID).map((product) => `- ${product.name}: ${product.sources.join(', ')}`),
  ].join('\n')
}

/** An entry body with its `<FactsTable />` written out as a Markdown table. */
export function withFactsTable(body: string, products: ReadonlyArray<MatrixProduct>) {
  return body.replace(/<FactsTable\s*\/>/g, factsMarkdownTable(products))
}

/** The product entry for a competitor slug (`/compare/gitcms-vs-<slug>/`), when it has one. */
export async function findProduct(slug: string): Promise<Product | undefined> {
  return (await getCollection('products')).find((product) => product.id === slug)
}

export async function competitorLogo(slug: string): Promise<string | undefined> {
  return (await findProduct(slug))?.data.logo
}

/**
 * The facts a hero card and an OG image show as marks: yes/partial/no answers
 * read at a glance, where text facts don't.
 */
export const HEADLINE_FACTS = [
  { key: 'review', label: 'Review before publish' },
  { key: 'nonGitUsers', label: 'Editors without Git' },
  { key: 'scheduling', label: 'Scheduled publishing' },
  { key: 'mcp', label: 'MCP server for content' },
] as const satisfies ReadonlyArray<{ key: FactKey; label: string }>

/** Short text facts the hero card shows above the marks: where products differ most. */
export const HEADLINE_TEXT_FACTS = [
  { key: 'storage', label: 'Where content lives' },
  { key: 'price', label: 'Price' },
] as const satisfies ReadonlyArray<{ key: FactKey; label: string }>

/** `unknown` is its own mark: a fact missing from a product's docs is never shown as a no. */
export type FactMark = 'yes' | 'partial' | 'no' | 'unknown'

export function factMark(value: string): FactMark {
  return value === 'yes' || value === 'partial' || value === 'no' ? value : 'unknown'
}

export function headlineRows(products: ReadonlyArray<Pick<MatrixProduct, 'facts'>>) {
  return HEADLINE_FACTS.map((row) => ({ label: row.label, marks: products.map((product) => factMark(product.facts[row.key].value)) }))
}

export function headlineTextRows(products: ReadonlyArray<Pick<MatrixProduct, 'facts'>>) {
  return HEADLINE_TEXT_FACTS.map((row) => ({
    label: row.label,
    values: products.map((product) => {
      const value = product.facts[row.key].value
      return value === 'unknown' ? null : value
    }),
  }))
}

/**
 * The options an alternatives guide covers, read from its own <AlternativePick>
 * entries so the hero, the OG image and the ranked list can't drift apart.
 * Each takes its product entry's logo when the names match.
 */
export async function alternativeOptions(body: string) {
  const logosByName = new Map((await getCollection('products')).map((product) => [product.data.name, product.data.logo]))
  // A pick's own `logo` wins, for tools without a product entry (Docusaurus, Starlight).
  return [...body.matchAll(/<AlternativePick\b[^>]*>/g)].flatMap(([tag]) => {
    const name = tag.match(/\bname="([^"]+)"/)?.[1]
    return name ? [{ name, logo: tag.match(/\blogo="([^"]+)"/)?.[1] ?? logosByName.get(name) }] : []
  })
}

/** The hubs' "Other" group: items whose product has no entry yet, so a new guide never fails the build. */
export const OTHER_CATEGORY = 'Other tools'

/**
 * Hub directory groups: items by product category in `productCategories`
 * order, each with an anchor id, then any uncategorized items, empty groups
 * dropped.
 */
export function groupByCategory<T>(items: ReadonlyArray<T>, categoryOf: (item: T) => string | undefined) {
  return [...productCategories, OTHER_CATEGORY].flatMap((category) => {
    const groupItems = items.filter((item) => (categoryOf(item) ?? OTHER_CATEGORY) === category)
    const id = category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    return groupItems.length > 0 ? [{ category, id, items: groupItems }] : []
  })
}
