import { APP_ORIGIN } from './start-login'

/*
 * The site is cookieless (see `analytics.ts`), so it can't link a visitor to
 * the person they become in the app. Links to the app carry the visit's
 * attribution instead, and the app records it at sign-in: the campaign, the
 * outside site that sent the visitor, and the first page they read.
 *
 * Kept for the tab's session only, so a visit that started on a blog post
 * still credits it after the visitor clicks through to pricing.
 */

const attributionKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'referrer_domain', 'landing_path'] as const
const storageKey = 'gitcms.navigation.attribution'
const MAX_LENGTH = 200

function readAttribution(search: string) {
  const input = new URLSearchParams(search)
  const output = new URLSearchParams()
  for (const key of attributionKeys) {
    const value = input.get(key)
    if (value && value.length <= MAX_LENGTH) output.set(key, value)
  }
  return output
}

/** The outside site that linked here, by hostname only; null for direct visits and links within GitCMS. */
function outsideReferrer() {
  if (!document.referrer) return null
  try {
    const { hostname, origin } = new URL(document.referrer)
    if (hostname === window.location.hostname || origin === APP_ORIGIN) return null
    return hostname
  } catch {
    return null
  }
}

/** What this page view says about how the visitor arrived: campaign tags and an outside referrer. */
function arrival() {
  const arrived = readAttribution(window.location.search)
  // Only campaign tags count from the address: the other keys are ours to set.
  arrived.delete('referrer_domain')
  arrived.delete('landing_path')
  const referrer = outsideReferrer()
  if (referrer) arrived.set('referrer_domain', referrer)
  return arrived
}

function currentAttribution() {
  const arrived = arrival()
  let stored: string | null = null
  try {
    stored = window.sessionStorage.getItem(storageKey)
  } catch {
    // Storage may be disabled. Attribution must never block navigation.
  }

  // A campaign or an outside link starts a new visit; moving between our own
  // pages keeps the visit's first page.
  if (stored !== null && !arrived.size) return readAttribution(stored)

  arrived.set('landing_path', window.location.pathname.slice(0, MAX_LENGTH))
  try {
    window.sessionStorage.setItem(storageKey, arrived.toString())
  } catch {
    // As above.
  }
  return arrived
}

export function preserveAttributionOnAppLinks() {
  const attribution = currentAttribution()

  for (const anchor of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
    const url = new URL(anchor.href, window.location.href)
    if (url.origin !== APP_ORIGIN) continue
    for (const [key, value] of attribution) {
      if (!url.searchParams.has(key)) url.searchParams.set(key, value)
    }
    anchor.href = url.toString()
  }
}
