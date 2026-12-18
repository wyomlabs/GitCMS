import { relative } from 'node:path'
import type { Element, ElementContent, Root, RootContent } from 'hast'
import { liveContentRoutes, unpublishedEntry } from './content-routes'

// MDX keeps a JSX `<a href="...">` as an MDX node, not a hast element.
type JsxLink = { type: 'mdxJsxFlowElement' | 'mdxJsxTextElement'; name: string | null; attributes: Array<{ type: string; name?: string; value?: unknown }> }
type Parent = { children: Array<RootContent> }

function hrefOf(node: RootContent): string | null {
  if (node.type === 'element') return node.tagName === 'a' && typeof node.properties.href === 'string' ? node.properties.href : null
  const jsx = node as unknown as JsxLink
  if ((jsx.type === 'mdxJsxFlowElement' || jsx.type === 'mdxJsxTextElement') && jsx.name === 'a') {
    const href = jsx.attributes.find((attribute) => attribute.type === 'mdxJsxAttribute' && attribute.name === 'href')?.value
    return typeof href === 'string' ? href : null
  }
  return null
}

/**
 * Renders links to content entries that aren't published yet as a "coming
 * soon" span (styled with a hover card in site.css), with a build warning
 * naming the file and target. Not a link, so nothing points at a page that
 * 404s, and no placeholder page is needed. The next build after the entry
 * publishes renders the link again. See src/lib/content-routes.ts.
 */
export function rehypeUnpublishedLinks({ dev = false }: { dev?: boolean } = {}) {
  return (tree: Root, file: { path?: string }) => {
    const live = liveContentRoutes({ dev })
    const source = file.path ? relative(process.cwd(), file.path) : 'Markdown'

    const visit = (parent: Parent) => {
      parent.children = parent.children.map((child) => {
        if ('children' in child) visit(child as Parent)
        const href = hrefOf(child)
        const entry = href === null ? null : unpublishedEntry(href, live)
        if (!entry) return child
        console.warn(`[unpublished-link] ${entry.path} in ${source}: rendered as "coming soon" text until it's published`)
        const note = `Coming soon. This ${entry.noun} isn't published yet.`
        const comingSoon: Element = {
          type: 'element',
          tagName: 'span',
          // Focusable so keyboard and touch users can open the note too.
          properties: { className: ['coming-soon'], tabIndex: 0, 'data-note': note, 'aria-description': note },
          children: (child as unknown as { children: Array<ElementContent> }).children,
        }
        return comingSoon
      })
    }
    visit(tree)
  }
}
