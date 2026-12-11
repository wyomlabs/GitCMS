/**
 * Blog covers: one 1200×630 image per post, its OG image. Blog cards use the
 * same render without the hook (`renderBlogCoverPanel`) and set the hook in
 * HTML over it (CoverThumb.astro), so it stays sharp at card size. The left
 * side is the hook, set in Geist with the subject word in the post's hue; the
 * right side is a panel tinted with that hue, holding a scene from the library
 * and the post's logos (or the GitCMS mark) on stickers.
 *
 * The panel is one SVG (shape, clouds, ground, scene, seam) placed as an image,
 * so satori only lays out text and the stickers.
 */
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import satori from 'satori'
import { Brand, LogoSvg, OG_CACHE_DIR, asset, ogFonts } from '@/lib/og-image'
import { DEFAULT_HUE, type Hue, type HueName, INK, PAPER, hues } from './palette'
import { HOOK_BOX, HOOK_LINE_HEIGHT, HOOK_TRACKING, HOOK_WORD_GAP, accentStyle, hookSize, hookStyles, hookWords } from './hook'
import { DEFAULT_SCENE, sceneMarkup } from './scene-library'
import type { CoverVariant } from './variants'

const WIDTH = 1200
const HEIGHT = 630
const CACHE_DIR = resolve(OG_CACHE_DIR, 'blog-covers')
const SOURCES = ['render.tsx', 'hook.ts', 'scene-library.ts', 'palette.ts'].map((file) => resolve('src/lib/blog-cover', file))

/** The post's frontmatter `cover` group. */
export type CoverFields = { hook?: string; logos?: ReadonlyArray<{ src: string }>; hue?: HueName; scene?: string }

/** A post's frontmatter as the renderer takes it. */
export function coverInput({ title, cover = {} }: { title: string; cover?: CoverFields }): CoverInput {
  return { title, hook: cover.hook, logos: cover.logos?.map((logo) => logo.src), hue: cover.hue, scene: cover.scene }
}

export type CoverInput = {
  title: string
  hook?: string
  /** Media paths of up to three logos, each on a sticker; the GitCMS mark without any. */
  logos?: ReadonlyArray<string>
  hue?: HueName
  /** A file name in the scene library, without `.svg`. */
  scene?: string
}

type Frame = {
  /** Panel shape, used both as the clip and the tinted fill. */
  shape: string
  /** Drawn under the panel, e.g. a hard shadow. */
  under?: string
  /** Drawn over the panel, e.g. its outline or the seam line. */
  over?: string
  /** Fits the scene inside panels that leave it less room. */
  sceneTransform?: string
}

const frames: Record<CoverVariant, Frame> = {
  straight: { shape: '<path d="M640 0 H1200 V630 H640 Z"/>' },
  card: {
    shape: '<rect x="640" y="28" width="532" height="574" rx="30"/>',
    under: `<rect x="648" y="36" width="532" height="574" rx="30" fill="${INK}"/>`,
    over: `<rect x="640" y="28" width="532" height="574" rx="30" fill="none" stroke="${INK}" stroke-width="4"/>`,
    sceneTransform: 'translate(110 40) scale(0.9)',
  },
  arc: {
    // Bulges toward the hook like post2all's panel, with a smooth edge.
    shape: '<path d="M1200 -4 L800 -4 C630 120, 630 510, 800 634 L1200 634 Z"/>',
    sceneTransform: 'translate(96 50) scale(0.92)',
  },
  slash: {
    // The angle of the slash in the GitCMS mark.
    shape: '<path d="M770 0 H1200 V630 H630 Z"/>',
    over: `<path d="M772 -10 L628 640" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`,
  },
  'slash-lowercase': {
    shape: '<path d="M770 0 H1200 V630 H630 Z"/>',
    over: `<path d="M772 -10 L628 640" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`,
  },
}

const WOBBLE = `<filter id="cover-wobble" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="4"/>
  <feDisplacementMap in="SourceGraphic" scale="4"/>
</filter>`
const CLOUDS = [
  'M730 122 a18 18 0 0 1 30 -14 a24 24 0 0 1 44 6 a16 16 0 0 1 8 28 h-78 a12 12 0 0 1 -4 -20 z',
  'M1080 242 a14 14 0 0 1 24 -10 a20 20 0 0 1 36 6 a13 13 0 0 1 4 22 h-60 a10 10 0 0 1 -4 -18 z',
].map((d) => `<path d="${d}" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`).join('')
const ground = (d: string, hue: Hue) => `<path d="${d}" fill="${hue.ground}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`
/** The hue's top-to-bottom wash, as `<defs>` content filled with `url(#cover-tint)`. */
const tint = (hue: Hue) => `<linearGradient id="cover-tint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hue.tint[0]}"/><stop offset="1" stop-color="${hue.tint[1]}"/></linearGradient>`
/** A library scene at its place on the panel: below the stickers, standing on the ground. */
const placedScene = (name: string) => `<g transform="translate(680 240)">${sceneMarkup(name)}</g>`
const dataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`

function panelSvg(frame: Frame, hue: Hue, scene: string) {
  return dataUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
    <defs>${WOBBLE}${tint(hue)}<clipPath id="cover-panel">${frame.shape}</clipPath></defs>
    ${frame.under ?? ''}
    <g clip-path="url(#cover-panel)">
      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#cover-tint)"/>
      <g filter="url(#cover-wobble)">
        ${CLOUDS}
        ${ground('M600 585 Q 760 535 900 575 T 1220 560 V 640 H 600 Z', hue)}
        <g transform="${frame.sceneTransform ?? ''}">${placedScene(scene)}</g>
      </g>
    </g>
    ${frame.over ?? ''}
  </svg>`)
}

/**
 * The panel alone, for slots too small for the hook (the Resources menu): the
 * panel's stickers, clouds and scene scaled into a short landscape frame, so
 * a card with it stays as tall as the menu's link columns.
 */
// The scene spans about 545 cover px from sticker top to ground; 0.46 fits it
// in 280px with a margin, centered on the stickers (x 945 → 300).
const ART = { width: 600, height: 280, scale: 0.46, x: -135, y: -13 }

function artSvg(hue: Hue, scene: string) {
  return dataUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${ART.width}" height="${ART.height}" viewBox="0 0 ${ART.width} ${ART.height}">
    <defs>${WOBBLE}${tint(hue)}</defs>
    <rect width="${ART.width}" height="${ART.height}" fill="url(#cover-tint)"/>
    <g filter="url(#cover-wobble)">
      ${ground('M-10 252 Q 150 228 300 246 T 610 240 V 290 H -10 Z', hue)}
      <g transform="translate(${ART.x} ${ART.y}) scale(${ART.scale})">${CLOUDS}${placedScene(scene)}</g>
    </g>
  </svg>`)
}

/**
 * Where the stickers go, by how many logos the post names: one large tile, a
 * tilted pair, or an arc of three. Centers and sizes are in cover pixels.
 */
const STICKERS: Record<number, ReadonlyArray<{ x: number; y: number; size: number; rotate: number }>> = {
  1: [{ x: 945, y: 137, size: 150, rotate: 3 }],
  2: [{ x: 878, y: 132, size: 124, rotate: -4 }, { x: 1012, y: 112, size: 124, rotate: 5 }],
  3: [{ x: 828, y: 150, size: 108, rotate: -6 }, { x: 945, y: 98, size: 108, rotate: 2 }, { x: 1062, y: 146, size: 108, rotate: 7 }],
}

/** The post's logos on stickers, or the GitCMS mark without any. `left`, `top` and `scale` move them with the panel in the art image. */
function Stickers({ logos = [], left = 0, top = 0, scale = 1 }: { logos?: ReadonlyArray<string>; left?: number; top?: number; scale?: number }) {
  const px = (value: number) => Math.round(value * scale)
  const spots = STICKERS[Math.max(logos.length, 1)]!
  return (
    <>
      {spots.map((spot, index) => {
        const logo = logos[index]
        const mark = px(spot.size * 0.56)
        return (
          <div key={index} style={{ position: 'absolute', left: left + px(spot.x - spot.size / 2), top: top + px(spot.y - spot.size / 2), width: px(spot.size), height: px(spot.size), display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff', border: `${px(4)}px solid ${INK}`, borderRadius: px(spot.size / 5), boxShadow: `${px(7)}px ${px(7)}px 0 ${INK}`, transform: `rotate(${spot.rotate}deg)` }}>
            {logo ? <img src={asset(logo)} width={mark} height={mark} style={{ objectFit: 'contain' }} /> : <LogoSvg size={mark} />}
          </div>
        )
      })}
    </>
  )
}

function ArtTemplate({ cover }: { cover: CoverInput }) {
  return (
    <div style={{ width: ART.width, height: ART.height, display: 'flex', position: 'relative' }}>
      <img src={artSvg(hues[cover.hue ?? DEFAULT_HUE], cover.scene ?? DEFAULT_SCENE)} width={ART.width} height={ART.height} style={{ position: 'absolute', left: 0, top: 0 }} />
      <Stickers logos={cover.logos} left={ART.x} top={ART.y} scale={ART.scale} />
    </div>
  )
}

/** The cover; without `text` it is the panel alone, for cards that set the hook in HTML. */
function CoverTemplate({ cover, variant, text }: { cover: CoverInput; variant: CoverVariant; text: boolean }) {
  const frame = frames[variant]
  const style = hookStyles[variant]
  const hue = hues[cover.hue ?? DEFAULT_HUE]
  const words = hookWords(cover)
  const size = hookSize(words)

  return (
    <div style={{ width: WIDTH, height: HEIGHT, display: 'flex', position: 'relative', backgroundColor: PAPER }}>
      <img src={panelSvg(frame, hue, cover.scene ?? DEFAULT_SCENE)} width={WIDTH} height={HEIGHT} style={{ position: 'absolute', left: 0, top: 0 }} />
      <Stickers logos={cover.logos} />
      {text && (
        <div style={{ position: 'absolute', left: HOOK_BOX.left, top: 0, width: HOOK_BOX.width, height: HEIGHT, display: 'flex', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', fontFamily: 'Geist', fontSize: size, fontWeight: style.weight, lineHeight: HOOK_LINE_HEIGHT, letterSpacing: HOOK_TRACKING * size, color: INK }}>
            {words.map((word, index) => (
              <div key={index} style={{ display: 'flex', marginRight: size * HOOK_WORD_GAP }}>
                {word.map((part, partIndex) => (
                  <span key={partIndex} style={part.accent ? accentStyle(hue) : {}}>
                    {style.lowercase ? part.text.toLowerCase() : part.text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
      {text && (
        <div style={{ position: 'absolute', left: HOOK_BOX.left, bottom: 56, display: 'flex' }}>
          <Brand size={40} />
        </div>
      )}
    </div>
  )
}

type Layout = CoverVariant | `${CoverVariant}:panel` | 'art'

function cachePath(cover: CoverInput, layout: Layout, fonts: Awaited<ReturnType<typeof ogFonts>>) {
  const hash = createHash('sha256')
  for (const source of SOURCES) hash.update(readFileSync(source))
  for (const logo of cover.logos ?? []) hash.update(readFileSync(resolve('public', logo.slice(1))))
  hash.update(sceneMarkup(cover.scene ?? DEFAULT_SCENE))
  hash.update(JSON.stringify({ cover, layout }))
  for (const font of fonts) hash.update(new Uint8Array(font.data))
  return resolve(CACHE_DIR, `${hash.digest('hex')}.png`)
}

async function renderPng(cover: CoverInput, layout: Layout) {
  const fonts = await ogFonts()
  const path = cachePath(cover, layout, fonts)
  if (existsSync(path)) return readFileSync(path)

  const [variant, part] = layout.split(':') as [CoverVariant, 'panel' | undefined]
  const [element, width, height] = layout === 'art'
    ? [<ArtTemplate cover={cover} />, ART.width, ART.height]
    : [<CoverTemplate cover={cover} variant={variant} text={part !== 'panel'} />, WIDTH, HEIGHT]
  const svg = await satori(element, { width, height, fonts })
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng()
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, png)
  return png
}

export const renderBlogCover = (cover: CoverInput, variant: CoverVariant) => renderPng(cover, variant)
/** The cover without its hook and lockup; blog cards set the hook in HTML over it. */
export const renderBlogCoverPanel = (cover: CoverInput, variant: CoverVariant) => renderPng(cover, `${variant}:panel`)
export const renderBlogCoverArt = (cover: CoverInput) => renderPng(cover, 'art')
