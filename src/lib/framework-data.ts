import { frameworkShowcases, type FrameworkSlug } from './framework-showcase'

/** The frameworks with a page at `/git-based-cms-for-<slug>/`. What each page says is in `framework-showcase/<slug>.ts`. */
export type FrameworkInfo = {
  slug: FrameworkSlug
  name: string
  logo: string
}

export type FrameworkFaq = {
  question: string
  answer: string
}

export const frameworkList: Array<FrameworkInfo> = [
  { slug: 'astro', name: 'Astro', logo: '/ssg-logos/astro.svg' },
  { slug: 'nextjs', name: 'Next.js', logo: '/ssg-logos/nextjs.svg' },
  { slug: 'tanstack-start', name: 'TanStack Start', logo: '/ssg-logos/tanstack-start.png' },
  { slug: 'hugo', name: 'Hugo', logo: '/ssg-logos/hugo.svg' },
  { slug: 'jekyll', name: 'Jekyll', logo: '/ssg-logos/jekyll.svg' },
  { slug: 'gatsby', name: 'Gatsby', logo: '/ssg-logos/gatsby.svg' },
  { slug: 'eleventy', name: 'Eleventy', logo: '/ssg-logos/eleventy.svg' },
  { slug: 'nuxtjs', name: 'Nuxt.js', logo: '/ssg-logos/nuxtjs.svg' },
  { slug: 'svelte', name: 'SvelteKit', logo: '/ssg-logos/svelte.svg' },
  { slug: 'docusaurus', name: 'Docusaurus', logo: '/ssg-logos/docusaurus.svg' },
  { slug: 'vuepress', name: 'VuePress', logo: '/ssg-logos/vuepress.svg' },
  { slug: 'mkdocs', name: 'MkDocs', logo: '/ssg-logos/mkdocs.svg' },
  { slug: 'zola', name: 'Zola', logo: '/ssg-logos/zola.png' },
]

/** What `gitcms init` prints as this site's framework. Zola's `config.toml` is also a Hugo file name, which is how it's read. */
export function cliFrameworkId(framework: FrameworkInfo) {
  return framework.slug === 'zola' ? 'hugo' : framework.slug
}

export function getFrameworkShowcase(framework: FrameworkInfo) {
  return frameworkShowcases[framework.slug]
}

export function getFrameworkLandingTitle(framework: FrameworkInfo) {
  return `${framework.name} CMS for Teams, Clients, and AI Agents`
}
