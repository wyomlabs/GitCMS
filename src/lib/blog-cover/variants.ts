/**
 * Cover layouts. Covers render at build time, so the layout is a setting:
 * change COVER_LAYOUT and the next build redraws every cover, card and OG
 * image. Each layout's panel shape is in render.tsx, its hook style in hook.ts.
 */
export const coverVariants = ['slash-lowercase', 'slash', 'arc', 'straight', 'card'] as const
export type CoverVariant = (typeof coverVariants)[number]

/** The layout every post's cover and OG image uses. */
export const COVER_LAYOUT: CoverVariant = 'slash-lowercase'

// `astro dev` applies `trailingSlash: 'always'` to dynamic endpoints too; builds write a real file.
const imagePath = (path: string) => (import.meta.env.DEV ? `${path}/` : path)

/** The post's full cover in COVER_LAYOUT: the OG image. */
export function coverPath(slug: string) {
  return imagePath(`/blog/${slug}/cover.png`)
}

/** The cover without its hook, for blog cards. */
export function coverPanelPath(slug: string) {
  return imagePath(`/blog/${slug}/panel.png`)
}

/** The scene and logos alone in a short landscape frame, for small slots like the Resources menu. */
export function coverArtPath(slug: string) {
  return imagePath(`/blog/${slug}/art.png`)
}
