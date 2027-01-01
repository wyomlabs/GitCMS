import type { FrameworkShowcase } from './types'

/** Why GitCMS suits a site: the framework's own first and last reasons around the ones every site shares. */
export function gitcmsFit(first: string, last: string): FrameworkShowcase['fit']['gitcms'] {
  return [
    { when: first },
    { when: 'You want Google and Bing search data beside each page, so you know what to fix next.' },
    { when: 'You want to find the questions people search, and answer them for search results and AI assistants.', link: { label: 'SEO and AI search in GitCMS', href: '/features/seo/' } },
    { when: 'Someone should approve a change before it goes live.' },
    { when: last },
  ]
}
