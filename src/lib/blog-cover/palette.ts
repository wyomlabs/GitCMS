/**
 * Colors for blog covers. Each post picks a hue by name (`hue` in its
 * frontmatter); match the brand it's about, such as orange for Cloudflare or
 * teal for Netlify, and lime for GitCMS itself or brands whose logo is black.
 * Lime draws the hook's subject word with a highlighter instead of in color.
 */
import { existsSync } from 'node:fs'
import { extname, resolve } from 'node:path'

export const INK = '#141414'
export const PAPER = '#F7F6F1'

export type Hue = {
  /** Color of the hook's subject word; null means the lime highlighter. */
  accent: string | null
  /** Panel background, top to bottom, like the landing page's audience-card backdrops. */
  tint: readonly [string, string]
  /** Ground the scene stands on. */
  ground: string
}

// Lime, blue and orange are the audience-card backdrops on the landing page
// (AudienceCards.astro); keep them in step. The other tints match their lightness.
export const hues = {
  orange: { accent: '#E9720F', tint: ['#FDEBD8', '#F9D9B5'], ground: '#F5C795' },
  teal: { accent: '#0A9E92', tint: ['#D7F2EE', '#BEE9E1'], ground: '#A6E0D7' },
  blue: { accent: '#1F6FE5', tint: ['#E1EDFD', '#CADDFB'], ground: '#B5D0F8' },
  indigo: { accent: '#4A63F0', tint: ['#E3E8FD', '#CDD5FB'], ground: '#BAC6F9' },
  violet: { accent: '#9246DB', tint: ['#F0E5FB', '#E2CFF7'], ground: '#D5BCF2' },
  pink: { accent: '#E2367A', tint: ['#FDE4EE', '#FACFE0'], ground: '#F8BCD3' },
  lime: { accent: null, tint: ['#EEF5D2', '#DCEDA8'], ground: '#CDE38A' },
} as const satisfies Record<string, Hue>

export type HueName = keyof typeof hues

/** The cover color when a post names none: GitCMS's own lime. */
export const DEFAULT_HUE: HueName = 'lime'

export const hueNames = Object.keys(hues) as [HueName, ...HueName[]]

/** File types the sticker can show; satori draws these. */
const LOGO_EXTENSIONS = ['svg', 'png', 'jpg', 'jpeg']

/**
 * Why `path` can't be a logo satori draws (blog covers, OG images), or
 * undefined when it can: a root-relative path to an image in `public/`.
 */
export function coverLogoProblem(path: string, label = 'Cover logo'): string | undefined {
  if (!path.startsWith('/') || path.split('/').includes('..')) return `${label} "${path}" must be a media path such as /logos/cloudflare.svg.`
  if (!LOGO_EXTENSIONS.includes(extname(path).slice(1).toLowerCase())) return `${label} "${path}" must be ${LOGO_EXTENSIONS.join(', ')}.`
  if (!existsSync(resolve('public', path.slice(1)))) return `No media file at "${path}".`
}
