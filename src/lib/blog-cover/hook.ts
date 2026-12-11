/**
 * The cover's hook: parsed and sized the same way for the OG image (satori)
 * and for blog cards, which set it as live HTML text over the text-free panel
 * image so it stays as sharp as the rest of the page at any size.
 */
import type { Hue } from './palette'
import type { CoverVariant } from './variants'

/** Hook box in cover pixels (1200×630); cards scale it with the card. */
export const HOOK_BOX = { left: 80, width: 540 }
export const HOOK_LINE_HEIGHT = 1.04
/** Letter spacing and the gap after each word, in em. */
export const HOOK_TRACKING = -0.045
export const HOOK_WORD_GAP = 0.24

export const hookStyles: Record<CoverVariant, { weight: 500 | 600; lowercase: boolean }> = {
  'slash-lowercase': { weight: 500, lowercase: true },
  slash: { weight: 600, lowercase: false },
  arc: { weight: 600, lowercase: false },
  straight: { weight: 600, lowercase: false },
  card: { weight: 600, lowercase: false },
}

/** One word of the hook, split where the subject marker starts or ends inside it (`*PHP2Shell*:`). */
export type HookWord = Array<{ text: string; accent: boolean }>

/** `*Cloudflare* Pages or Workers?` → words, with the starred span marked as the subject. Without a hook, the title's first clause. */
export function hookWords({ title, hook }: { title: string; hook?: string }): Array<HookWord> {
  const text = hook ?? title.split(/:\s+|\s+—\s+/)[0] ?? title
  let accent = false
  return text.split(/\s+/).filter(Boolean).map((word) => word.split('*').flatMap((part, index) => {
    if (index > 0) accent = !accent
    return part ? [{ text: part, accent }] : []
  }))
}

/** Font size in cover pixels: shorter hooks set larger. */
export function hookSize(words: Array<HookWord>) {
  const length = words.map((word) => word.map((part) => part.text).join('')).join(' ').length
  if (length <= 14) return 100
  if (length <= 22) return 92
  if (length <= 30) return 84
  if (length <= 40) return 74
  return 64
}

const HIGHLIGHT = 'linear-gradient(180deg, rgba(220,249,134,0) 58%, #DCF986 58%, #DCF986 92%, rgba(220,249,134,0) 92%)'

/** The subject word: the hue's color, or the lime highlighter for lime subjects. */
export function accentStyle(hue: Hue): { color: string } | { backgroundImage: string } {
  return hue.accent ? { color: hue.accent } : { backgroundImage: HIGHLIGHT }
}
