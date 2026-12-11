/**
 * The scene library: the drawing on a cover's right panel, one SVG file per
 * scene, named by the post's `scene` field. The files live in the
 * `blog-covers` site skill, so agents working through GitCMS can browse and
 * copy them; adding a file adds a scene, with no code change.
 *
 * The rules a scene must follow are in that skill's SKILL.md. This module
 * enforces the ones a build can check: nothing that would break the render
 * or reach outside the scene, and only colors from the skill's palette.json.
 * Line widths stay a drawing choice (a magnifier's handle is thicker).
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const SKILL_DIR = resolve('.gitcms/sites/web/skills/blog-covers')
export const SCENES_DIR = resolve(SKILL_DIR, 'scenes')
/** A scene's drawing box; the renderer places it on the panel below the logo stickers. */
export const SCENE_BOX = { width: 480, height: 360 }
export const DEFAULT_SCENE = 'editor'

export function coverSceneNames() {
  if (!existsSync(SCENES_DIR)) return []
  return readdirSync(SCENES_DIR).filter((file) => file.endsWith('.svg')).map((file) => file.slice(0, -4)).sort()
}

const FORBIDDEN: Array<[RegExp, string]> = [
  [/<(text|tspan|textPath)\b/i, 'text (draw letters and digits as paths; the renderer has no fonts for scenes)'],
  [/<(script|foreignObject|image|iframe|style)\b/i, 'scripts, styles, embedded HTML or images'],
  [/\sstyle\s*=/i, 'style attributes (set colors with fill and stroke)'],
  [/<(linearGradient|radialGradient|pattern|filter|mask)\b/i, 'gradients, patterns, filters or masks (flat fills only; the renderer adds the hand-drawn look)'],
  [/\s(href|xlink:href)\s*=/i, 'links or references to other files'],
  [/\son[a-z]+\s*=/i, 'event handlers'],
  [/url\(\s*(?!#)/i, 'url() other than a reference to an id in the scene'],
  [/\sid\s*=\s*"cover-/i, 'ids starting with "cover-" (the renderer uses them)'],
]

type Palette = { ink: string; fills: Record<string, string>; soft: Record<string, string> }

let palette: { colors: Set<string>; list: string } | undefined

/** The colors a scene may use, from the skill's palette.json, and how to name them in an error. */
function sceneColors() {
  if (palette) return palette
  const { ink, fills, soft } = JSON.parse(readFileSync(resolve(SKILL_DIR, 'palette.json'), 'utf8')) as Palette
  const named = { ink, ...fills, ...soft }
  palette = {
    colors: new Set(Object.values(named).map((color) => color.toUpperCase())),
    list: Object.entries(named).map(([name, color]) => `${name} ${color}`).join(', '),
  }
  return palette
}

/** Every fill, stroke, stop or flood color in the scene that isn't `none` or a palette color. */
function offPaletteColors(source: string) {
  const { colors } = sceneColors()
  const found = [...source.matchAll(/\s(fill|stroke|stop-color|flood-color|color)\s*=\s*"([^"]*)"/gi)]
    .filter(([, , value]) => value!.toLowerCase() !== 'none' && !colors.has(value!.trim().toUpperCase()))
    .map(([, attribute, value]) => `${attribute}="${value}"`)
  return [...new Set(found)]
}

const cache = new Map<string, string>()

/** The scene's drawing, without its <svg> root, in a 480×360 box. Throws with the broken rule when the file is unusable. */
export function sceneMarkup(name: string) {
  const cached = cache.get(name)
  if (cached !== undefined) return cached
  const path = resolve(SCENES_DIR, `${name}.svg`)
  if (!coverSceneNames().includes(name)) throw new Error(`Cover scene "${name}" not found: add ${path}`)
  const source = readFileSync(path, 'utf8')
  const root = source.match(/<svg\b[^>]*>/i)?.[0]
  if (!root || !/viewBox="0 0 480 360"/.test(root)) throw new Error(`Cover scene "${name}": the root <svg> needs viewBox="0 0 480 360"`)
  for (const [pattern, rule] of FORBIDDEN) {
    if (pattern.test(source)) throw new Error(`Cover scene "${name}" can't contain ${rule}`)
  }
  const offPalette = offPaletteColors(source)
  if (offPalette.length) throw new Error(`Cover scene "${name}" uses ${offPalette.join(', ')}; use a color from palette.json: ${sceneColors().list}`)
  const markup = source
    .slice(source.indexOf(root) + root.length, source.lastIndexOf('</svg>'))
    .replace(/<title>[\s\S]*?<\/title>|<desc>[\s\S]*?<\/desc>/gi, '')
  cache.set(name, markup)
  return markup
}
