/**
 * The blog index as static pages: /blog/ (the latest post, then the first page
 * of the rest), /blog/page/<n>/, and one paginated list per category at
 * /blog/category/<category>/ and /blog/category/<category>/<n>/.
 */
import { type BlogCategory, blogCategories } from '@/lib/blog'
import { type PostSummary, getPublishedPostSummaries } from '@/lib/content'

export const POSTS_PER_PAGE = 12

export const BLOG_DESCRIPTION = 'Guides, workflows, and deep dives on content management for developers, marketers, and writers.'

/** A list's address: every post, or one category. */
export type BlogList = { category?: BlogCategory }

export function blogListHref({ category }: BlogList, page = 1) {
  const base = category ? `/blog/category/${category}/` : '/blog/'
  if (page === 1) return base
  return category ? `${base}${page}/` : `${base}page/${page}/`
}

export type BlogListPage = BlogList & { posts: Array<PostSummary>; page: number; pages: number }

function paginate(list: BlogList, posts: Array<PostSummary>): Array<BlogListPage> {
  const pages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE))
  return Array.from({ length: pages }, (_, index) => ({ ...list, posts: posts.slice(index * POSTS_PER_PAGE, (index + 1) * POSTS_PER_PAGE), page: index + 1, pages }))
}

/** The latest post, which /blog/ features above the list, and the paginated list of the rest. */
export async function allPostPages() {
  const [latest, ...older] = await getPublishedPostSummaries()
  return { latest, pages: paginate({}, older) }
}

/** One paginated list per category that has posts; the latest post is listed here too. */
export async function categoryPages() {
  const posts = await getPublishedPostSummaries()
  return blogCategories.flatMap((category) => {
    const inCategory = posts.filter((post) => post.category === category)
    return inCategory.length ? paginate({ category }, inCategory) : []
  })
}

/** Categories with at least one published post, for the filter. */
export async function usedCategories() {
  const posts = await getPublishedPostSummaries()
  return blogCategories.filter((category) => posts.some((post) => post.category === category))
}
