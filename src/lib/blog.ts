export const blogCategories = [
  'guides',
  'engineering',
  'content-strategy',
] as const

export type BlogCategory = (typeof blogCategories)[number]

export const blogCategoryLabels: Record<BlogCategory, string> = {
  guides: 'Guides',
  engineering: 'Engineering',
  'content-strategy': 'Content Strategy',
}

/**
 * Whether a post is on the site: dated today or earlier, and not a draft.
 * `astro dev` shows drafts so they can be previewed.
 */
export function isPostLive(post: { date: string; draft?: boolean }, { dev = false, now = new Date() } = {}) {
  return (dev || !post.draft) && new Date(post.date) <= now
}
