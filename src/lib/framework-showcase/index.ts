import { astro } from './astro'
import { docusaurus } from './docusaurus'
import { eleventy } from './eleventy'
import { gatsby } from './gatsby'
import { hugo } from './hugo'
import { jekyll } from './jekyll'
import { mkdocs } from './mkdocs'
import { nextjs } from './nextjs'
import { nuxtjs } from './nuxtjs'
import { svelte } from './svelte'
import { tanstackStart } from './tanstack-start'
import { vuepress } from './vuepress'
import { zola } from './zola'

export { savedCode } from './source'
export type { CodeFile, FrameworkShowcase, ShowcaseSection } from './types'

/** By the framework's slug in `framework-data.ts`. */
export const frameworkShowcases = {
  astro,
  nextjs,
  'tanstack-start': tanstackStart,
  hugo,
  jekyll,
  gatsby,
  eleventy,
  nuxtjs,
  svelte,
  docusaurus,
  vuepress,
  mkdocs,
  zola,
}

export type FrameworkSlug = keyof typeof frameworkShowcases
