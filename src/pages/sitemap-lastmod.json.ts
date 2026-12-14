import type { APIRoute } from 'astro'
import { getPublicResources, pageUrlPath } from '@/lib/public-resources'

/**
 * Build-time only: page address → last content change, read by the sitemap
 * integration for `<lastmod>` (astro.config.mjs), which then deletes this file.
 * Pages without a dated source get no `<lastmod>` rather than a guessed one.
 */
export const GET: APIRoute = async () => {
  const resources = await getPublicResources()
  return Response.json(Object.fromEntries(
    resources.filter((resource) => resource.updatedAt).map((resource) => [pageUrlPath(resource.htmlPath), resource.updatedAt]),
  ))
}
