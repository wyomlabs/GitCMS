import posthog from 'posthog-js'
import { APP_ORIGIN } from './start-login'

/*
 * PostHog for gitcms.dev, in cookieless mode: nothing is stored in the
 * browser, so the site needs no consent banner. PostHog counts visitors from a
 * daily-salted hash it makes on its servers, so it can't follow a visitor into
 * the app; links to the app carry the visit's attribution instead (see
 * `attribution.ts`).
 *
 * Events go through this Worker's `/relay` (see `src/worker.ts`), which content
 * blockers leave alone. Nothing else is fetched from PostHog: no flags, remote
 * config, surveys, recordings or exception capture.
 *
 * Clicks are tracked through attributes, with no code: `data-analytics-event`
 * names the event and each `data-analytics-<name>` attribute adds the property
 * `<name>`. Every click on a link to the app is a `cta_clicked`, unless the link
 * names its own event.
 */

/** Only production counts: local, LAN and preview visits send nothing. */
const PRODUCTION_HOST = 'gitcms.dev'
const MAX_TEXT_LENGTH = 80

export function startAnalytics() {
  const key = import.meta.env.PUBLIC_POSTHOG_KEY
  if (!key || window.location.hostname !== PRODUCTION_HOST) return

  posthog.init(key, {
    api_host: '/relay',
    ui_host: 'https://eu.posthog.com',
    // Also needs "Cookieless server hash mode" on in the PostHog project, or the events are dropped.
    cookieless_mode: 'always',
    person_profiles: 'identified_only',
    capture_pageview: true,
    capture_pageleave: true,
    autocapture: false,
    capture_performance: false,
    capture_exceptions: false,
    disable_session_recording: true,
    disable_surveys: true,
    disable_product_tours: true,
    disable_conversations: true,
    advanced_disable_flags: true,
  })
  document.addEventListener('click', captureClick, { capture: true })
}

/** `data-analytics-cta-variant` becomes `cta_variant`. */
function attributeProperties(element: HTMLElement) {
  const properties: Record<string, string> = {}
  for (const [key, value] of Object.entries(element.dataset)) {
    if (!key.startsWith('analytics') || key === 'analyticsEvent' || value === undefined) continue
    const name = key.slice('analytics'.length).replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`).slice(1)
    properties[name] = value
  }
  return properties
}

function captureClick(event: MouseEvent) {
  if (!(event.target instanceof Element)) return
  const tagged = event.target.closest<HTMLElement>('[data-analytics-event]')
  const link = event.target.closest<HTMLAnchorElement>('a[href]')
  const appLink = link && new URL(link.href, window.location.href).origin === APP_ORIGIN ? link : null

  if (appLink && (!tagged || tagged === appLink)) {
    posthog.capture(appLink.dataset.analyticsEvent ?? 'cta_clicked', {
      cta_text: appLink.textContent?.trim().replace(/\s+/g, ' ').slice(0, MAX_TEXT_LENGTH),
      target_path: new URL(appLink.href).pathname,
      ...attributeProperties(appLink),
    })
    return
  }
  if (tagged?.dataset.analyticsEvent) posthog.capture(tagged.dataset.analyticsEvent, attributeProperties(tagged))
}
