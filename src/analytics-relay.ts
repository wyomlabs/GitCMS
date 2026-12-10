/*
 * Browsers send analytics to `/relay/*` on gitcms.dev, so content blockers
 * that drop requests to PostHog's hosts leave them alone. Ported from the app's
 * relay (`apps/web/src/middleware/analytics-relay.ts` in the GitCMS repository).
 *
 * Only the requests posthog-js makes with the site's settings (see
 * `src/lib/analytics.ts`) are relayed, always to PostHog's fixed origins:
 * event batches (POST) and, should a setting ever need one, a script from
 * `/static/` (GET). Only what PostHog needs crosses: path, query, body, content
 * type and user agent, plus the visitor's IP, which cookieless mode hashes into
 * the day's visitor id and GeoIP reads. Cookies stay here, and PostHog can't
 * set any on this origin.
 */

export const ANALYTICS_RELAY_PATH = '/relay'

const POSTHOG_HOST = 'https://eu.i.posthog.com'
const POSTHOG_ASSET_HOST = 'https://eu-assets.i.posthog.com'
const INGEST_PATHS = new Set(['/e/', '/i/v0/e/', '/batch/'])
const STATIC_SCRIPT = /^\/static\/[a-z0-9-]+\.js$/
const FORWARDED_HEADERS = ['content-type', 'user-agent'] as const
/** posthog-js batches a few seconds of events; a megabyte is far beyond one. */
const MAX_BODY_BYTES = 1024 * 1024
const UPSTREAM_TIMEOUT_MS = 10_000

export interface RateLimit {
  limit(options: { key: string }): Promise<{ success: boolean }>
}

/** Where a relay path goes, or null when posthog-js never asks for it. */
function upstreamFor(method: string, path: string) {
  if (method === 'POST' && INGEST_PATHS.has(path)) return { origin: POSTHOG_HOST, ingest: true }
  if (method === 'GET' && STATIC_SCRIPT.test(path)) return { origin: POSTHOG_ASSET_HOST, ingest: false }
  return null
}

export async function relayAnalytics(request: Request, url: URL, rateLimit: RateLimit | undefined) {
  const path = url.pathname.slice(ANALYTICS_RELAY_PATH.length)
  const target = upstreamFor(request.method, path)
  if (target === null) return new Response(null, { status: 404 })

  const ip = request.headers.get('CF-Connecting-IP')
  // Unbound in preview deployments, which then relay without a cap.
  const allowed = await rateLimit?.limit({ key: ip ?? 'unknown' })
  if (allowed && !allowed.success) return new Response(null, { status: 429 })

  const body = target.ingest ? await readCapped(request) : null
  if (body === 'too large') return new Response(null, { status: 413 })

  // A fixed origin with only the path and query assigned: nothing in the
  // request can choose the host.
  const upstream = new URL(target.origin)
  upstream.pathname = path
  upstream.search = url.search

  const headers = new Headers()
  for (const name of FORWARDED_HEADERS) {
    const value = request.headers.get(name)
    if (value !== null) headers.set(name, value)
  }
  if (ip !== null) headers.set('X-Forwarded-For', ip)

  let answer: Response
  try {
    answer = await fetch(upstream, {
      method: request.method,
      headers,
      body,
      redirect: 'manual',
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    })
  } catch {
    return new Response(null, { status: 502 })
  }
  if (answer.status >= 300 && answer.status < 400) {
    await answer.body?.cancel()
    return new Response(null, { status: 502 })
  }
  const response = new Response(answer.body, answer)
  response.headers.delete('Set-Cookie')
  return response
}

/** The request body, read until it passes `MAX_BODY_BYTES` whether or not Content-Length says so. */
async function readCapped(request: Request): Promise<Uint8Array<ArrayBuffer> | 'too large'> {
  const declared = Number(request.headers.get('content-length') ?? '0')
  if (declared > MAX_BODY_BYTES) return 'too large'
  if (request.body === null) return new Uint8Array(new ArrayBuffer(0))

  const reader = request.body.getReader()
  const chunks: Array<Uint8Array> = []
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > MAX_BODY_BYTES) {
      await reader.cancel()
      return 'too large'
    }
    chunks.push(value)
  }
  const body = new Uint8Array(new ArrayBuffer(size))
  let offset = 0
  for (const chunk of chunks) {
    body.set(chunk, offset)
    offset += chunk.byteLength
  }
  return body
}
