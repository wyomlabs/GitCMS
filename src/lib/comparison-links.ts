import { getCollection, getEntries, type ReferenceDataEntry } from 'astro:content'
import type { ComparisonLink } from '@/components/comparison/KeepComparing.astro'
import { competitorLogo, pairSlug, slugFromEntryId } from '@/lib/products'

const GITCMS_MARK = { name: 'GitCMS', gitcms: true }
const MAX_LINKS = 8

/**
 * Pages a reader of a comparison goes to next, for the given competitor slugs
 * (`decap-cms`, `webflow`): GitCMS against each, each one's alternatives,
 * head-to-heads that include one, then other comparisons in `category`.
 */
export async function relatedComparisonLinks({ slugs, category, currentHref }: { slugs: ReadonlyArray<string>; category?: string; currentHref: string }): Promise<Array<ComparisonLink>> {
  const [comparisons, alternatives, pairs] = await Promise.all([getCollection('comparisons'), getCollection('alternatives'), getCollection('pairs')])
  const mark = async (slug: string, name: string) => ({ name, logo: await competitorLogo(slug) })

  const links: Array<ComparisonLink> = []
  for (const slug of slugs) {
    const comparison = comparisons.find((entry) => slugFromEntryId(entry.id) === `gitcms-vs-${slug}`)
    if (comparison) links.push({ label: `GitCMS vs ${comparison.data.competitor}`, href: `/compare/gitcms-vs-${slug}/`, description: comparison.data.description, marks: [GITCMS_MARK, await mark(slug, comparison.data.competitor)] })
    const alternative = alternatives.find((entry) => slugFromEntryId(entry.id) === slug)
    if (alternative) links.push({ label: `${alternative.data.competitor} alternatives`, href: `/alternatives/${slug}/`, description: alternative.data.description, marks: [await mark(slug, alternative.data.competitor)] })
  }
  for (const pair of pairs) {
    const ids = pair.data.products.map((ref) => ref.id)
    if (!ids.some((id) => slugs.includes(id))) continue
    const products = await getEntries(pair.data.products as Array<ReferenceDataEntry<'products'>>)
    links.push({ label: products.map((product) => product.data.name).join(' vs '), href: `/compare/${pairSlug(pair)}/`, description: pair.data.description, marks: products.map((product) => ({ name: product.data.name, logo: product.data.logo })) })
  }
  if (category) {
    for (const comparison of comparisons.filter((entry) => entry.data.category === category)) {
      const slug = slugFromEntryId(comparison.id).replace(/^gitcms-vs-/, '')
      if (slugs.includes(slug)) continue
      links.push({ label: `GitCMS vs ${comparison.data.competitor}`, href: `/compare/gitcms-vs-${slug}/`, description: comparison.data.description, marks: [GITCMS_MARK, await mark(slug, comparison.data.competitor)] })
    }
  }
  const seen = new Set([currentHref])
  return links.filter((link) => !seen.has(link.href) && seen.add(link.href)).slice(0, MAX_LINKS)
}
