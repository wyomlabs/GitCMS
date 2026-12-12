import { glob } from 'astro/loaders'
import { defineCollection, reference, z } from 'astro:content'
import { coverLogoProblem, hueNames } from './lib/blog-cover/palette'
import { coverSceneNames } from './lib/blog-cover/scene-library'
import { factKeys, productCategories } from './lib/product-facts'

const dateSchema = z.preprocess(
  (value) => value instanceof Date ? value.toISOString().split('T')[0] : value,
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
)

const blogCategories = ['guides', 'engineering', 'content-strategy'] as const

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: dateSchema,
    updatedDate: dateSchema.optional(),
    category: z.enum(blogCategories),
    authors: z.array(z.string()),
    tags: z.array(z.string()).optional(),
    // Blog cover: a short hook (not the title; *stars* mark the subject word),
    // up to three logos on stickers, its color, and the scene drawn beside it.
    cover: z.object({
      hook: z.string().optional(),
      logos: z.array(z.object({ src: z.string().superRefine((path, context) => { const problem = coverLogoProblem(path); if (problem) context.addIssue({ code: 'custom', message: problem }) }) })).max(3, 'A cover shows at most 3 logos.').optional(),
      hue: z.enum(hueNames).optional(),
      scene: z.string().refine((name) => coverSceneNames().includes(name), (name) => ({ message: `No cover scene "${name}". Scenes: ${coverSceneNames().join(', ')}` })).optional(),
    }).optional(),
    draft: z.boolean().optional(),
  }),
})

const changelog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/changelog' }),
  schema: z.object({
    title: z.string(),
    version: z.string(),
    date: dateSchema,
    description: z.string().optional(),
  }),
})

const comparisons = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/comparisons' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    competitor: z.string(),
    category: z.string(),
    // Closing call-to-action line, shown in the page's CTA band.
    cta: z.string().optional(),
    lastReviewed: dateSchema,
    order: z.number().int().optional(),
  }),
})

// "X alternatives" pages: options by situation for people leaving a tool.
// The slug is the competitor's, matching `/compare/gitcms-vs-<slug>/`.
const alternatives = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/alternatives' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    competitor: z.string(),
    cta: z.string().optional(),
    lastReviewed: dateSchema,
    order: z.number().int().optional(),
  }),
})

// One entry per product that comparison tables show, GitCMS included. Facts
// are checked against the product's own docs and pricing; `checked` dates
// them and `sources` says where. Tables render every row in `factRows`.
const factSchema = z.object({ value: z.string().min(1), note: z.string().optional() })

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/products' }),
  schema: z.object({
    name: z.string(),
    logo: z.string().superRefine((path, context) => { const problem = coverLogoProblem(path, 'Product logo'); if (problem) context.addIssue({ code: 'custom', message: problem }) }),
    category: z.enum(productCategories),
    summary: z.string(),
    checked: dateSchema,
    sources: z.array(z.object({ url: z.string().url() })).min(1),
    facts: z.object(Object.fromEntries(factKeys.map((key) => [key, factSchema])) as Record<(typeof factKeys)[number], typeof factSchema>),
  }),
})

// Head-to-head pages for two other products, at `/compare/<a>-vs-<b>/`, with
// GitCMS as a third table column. The file name must be `<a>-vs-<b>`.
const pairs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/pairs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    products: z.array(reference('products')).length(2),
    cta: z.string().optional(),
    lastReviewed: dateSchema,
  }),
})

// "Best CMS for <framework>" guides, shown on `/git-based-cms-for-<framework>/`.
// The file name is the framework's slug in `framework-data.ts`.
const frameworks = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/frameworks' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    options: z.array(reference('products')).min(2),
    lastReviewed: dateSchema,
  }),
})

const glossaryCategories = [
  'building',
  'rendering',
  'content',
  'git',
  'cms',
  'agents',
  'seo',
  'deploy',
  'operations',
] as const

const glossary = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/glossary' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(glossaryCategories),
    definition: z.string(),
    description: z.string(),
    related: z.array(z.string()).optional(),
    lastReviewed: dateSchema,
  }),
})

const promptCategories = ['handoff', 'content', 'seo', 'migration'] as const

const prompts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/prompts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(promptCategories),
    agents: z.array(z.string()),
    order: z.number().int().optional(),
    lastReviewed: dateSchema,
  }),
})

// Interactive surfaces a tool page can show above its copy. Embedded tools
// are framed from the app (`/embed/v1/tools/<slug>`); `github-repo` opens a
// public repository in the app's repo viewer.
export const toolSurfaces = [
  'markdown-editor',
  'agents-md-editor',
  'claude-md-editor',
  'image-compressor',
  'github-repo',
] as const

const tools = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/tools' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tool: z.enum(toolSurfaces),
    order: z.number().int().optional(),
  }),
})

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
})

const docs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    icon: z.string().optional(),
  }),
})

const docsMeta = defineCollection({
  loader: glob({ pattern: '**/*.{json,yaml,yml}', base: './content/docs' }),
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    pages: z.array(z.string()).optional(),
    icon: z.string().optional(),
  }),
})

export const collections = {
  blog,
  changelog,
  comparisons,
  alternatives,
  products,
  pairs,
  frameworks,
  glossary,
  prompts,
  tools,
  pages,
  docs,
  docsMeta,
}
