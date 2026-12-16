export type HomeHeroVariant = 'growth' | 'built'

/**
 * The hero the homepage is built with. Change this word and deploy to switch:
 *
 * - `growth`: "The CMS built for growth", over the search growth chart.
 * - `built`: "Your AI agent built the site. Now run and grow it", over the editor.
 *
 * Only the headline, text and app screen differ; every other section is shared.
 * Clicks in the hero carry the name as `variant`.
 */
export const HOME_HERO: HomeHeroVariant = 'growth'
