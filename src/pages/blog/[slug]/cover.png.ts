import type { APIRoute, GetStaticPaths } from 'astro'
import { getPublishedPosts } from '@/lib/content'
import { renderBlogCover, coverInput } from '@/lib/blog-cover/render'
import { COVER_LAYOUT } from '@/lib/blog-cover/variants'

export const getStaticPaths: GetStaticPaths = async () =>
  (await getPublishedPosts()).map((post) => ({
    params: { slug: post.id.replace(/\.mdx?$/, '') },
    props: { cover: coverInput(post.data) },
  }))

export const GET: APIRoute = async ({ props }) => {
  const png = await renderBlogCover(props.cover, COVER_LAYOUT)
  return new Response(Uint8Array.from(png).buffer, { headers: { 'Content-Type': 'image/png' } })
}
