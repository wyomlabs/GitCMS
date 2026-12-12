import { Fragment } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { gitcmsColumn } from '@/components/site/styles'
import { formatDate } from '@/lib/format-date'
import { factGroups, factRows, GITCMS_PRODUCT_ID, type ProductFacts } from '@/lib/product-facts'
import { CellContent } from './mdx-components'

export type MatrixProduct = {
  id: string
  name: string
  logo: string
  checked: string
  /** The pages the facts were checked against. */
  sources: ReadonlyArray<string>
  facts: ProductFacts
}

const cell = 'px-4 py-4 align-top leading-snug first:pl-6 last:pr-6 sm:first:pl-8 sm:last:pr-8'
// The first column stays in view while a wide table scrolls sideways.
const stickyLabel = 'sticky left-0 z-10 bg-white'

const RANK: Record<string, number> = { yes: 2, partial: 1, no: 0 }

/**
 * Facts where `product` does more than `other`. Only facts both answer with
 * yes, partial or no count: an unknown or a text answer isn't a win for anyone.
 */
function leadsOn(product: MatrixProduct, other: MatrixProduct) {
  return factRows.filter((row) => {
    const mine = RANK[product.facts[row.key].value]
    const theirs = RANK[other.facts[row.key].value]
    return mine !== undefined && theirs !== undefined && mine > theirs
  }).map((row) => row.label)
}

/** The two products a page is about: a pair's two, or GitCMS and its competitor. */
function subjects(products: ReadonlyArray<MatrixProduct>) {
  const others = products.filter((product) => product.id !== GITCMS_PRODUCT_ID)
  if (others.length === 2) return others
  if (products.length === 2) return products
  return []
}

/**
 * Every fact row for the given products, one column each, with GitCMS's column
 * tinted. For a head-to-head it opens with what each side leads on. The caption
 * says where the columns come from: a vendor's own table is only worth what it
 * discloses.
 */
export function ProductMatrix({ products }: { products: ReadonlyArray<MatrixProduct> }) {
  const others = products.filter((product) => product.id !== GITCMS_PRODUCT_ID)
  const includesGitCMS = others.length < products.length
  const [first, second] = subjects(products)
  const leads = first && second ? [{ product: first, labels: leadsOn(first, second) }, { product: second, labels: leadsOn(second, first) }].filter((lead) => lead.labels.length > 0) : []
  return (
    <figure className="not-prose wide-block">
      {leads.length > 0 && (
        <div className={cn('mb-5 grid gap-4', leads.length === 2 && 'md:grid-cols-2')}>
          {leads.map(({ product, labels }) => (
            <div key={product.id} className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
              <p className="flex items-center gap-2.5 text-[17px] font-semibold text-neutral-900">
                <img src={product.logo} alt="" className="size-6 object-contain" />
                {product.name} leads on
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {labels.map((label) => (
                  <li key={label} className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-[14px] text-neutral-800">
                    <Check className="size-3.5 text-emerald-600" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left" style={{ minWidth: `${220 + products.length * 170}px` }}>
            <thead>
              <tr className="border-b border-neutral-200">
                <th className={cn(cell, stickyLabel, 'align-middle text-[13px] font-semibold uppercase tracking-widest text-neutral-400')}>Feature</th>
                {products.map((product) => (
                  <th key={product.id} scope="col" className={cn(cell, 'align-middle', product.id === GITCMS_PRODUCT_ID && gitcmsColumn)}>
                    <span className="flex items-center gap-2">
                      <img src={product.logo} alt="" className="size-6 shrink-0 object-contain" />
                      <span className="text-[16px] font-semibold text-neutral-900">{product.name}</span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {factGroups.map((group) => (
                <Fragment key={group}>
                  {/* A cell per column, so GitCMS's tint runs unbroken through group headings. */}
                  <tr className="border-b border-neutral-100">
                    <th scope="colgroup" className={cn(cell, stickyLabel, 'whitespace-nowrap pb-2 pt-7 text-[12px] font-semibold uppercase tracking-widest text-neutral-400')}>{group}</th>
                    {products.map((product) => <td key={product.id} className={cn(cell, product.id === GITCMS_PRODUCT_ID && gitcmsColumn)} />)}
                  </tr>
                  {factRows.filter((row) => row.group === group).map((row) => (
                    <tr key={row.key} className="border-b border-neutral-100 last:border-b-0">
                      <th scope="row" className={cn(cell, stickyLabel, 'text-[15px] font-medium text-neutral-900')}>{row.label}</th>
                      {products.map((product) => {
                        const fact = product.facts[row.key]
                        return (
                          <td key={product.id} className={cn(cell, product.id === GITCMS_PRODUCT_ID && gitcmsColumn)}>
                            <CellContent value={fact.value} />
                            {fact.note && <p className="mt-1 text-[13.5px] leading-snug text-neutral-500">{fact.note}</p>}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <figcaption className="mx-auto mt-4 max-w-3xl text-center text-[14px] leading-relaxed text-neutral-500">
        {others.map((product) => `${product.name} checked ${formatDate(product.checked, 'long')}`).join('; ')}, against each product’s own docs and pricing pages. “Not documented” means we couldn’t find it there.
        {includesGitCMS && ' GitCMS is our product, so its column is our own claim.'}{' '}
        <a href="/how-we-compare/" className="font-medium text-neutral-700 underline underline-offset-2">How we compare</a>
      </figcaption>
    </figure>
  )
}
