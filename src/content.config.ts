import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

// "sectors" = one post per KB sector (41 total). These feed the sector landing pages.
const sectors = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sectors' }),
  schema: z.object({
    title: z.string(),
    // Optional title for search results, when the page heading is too short or unclear there.
    seoTitle: z.string().optional(),
    description: z.string(),
    sectorId: z.string(), // S1..S41
    sectorSlug: z.string(), // e.g. "ai-ml"
    heroTagline: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('ParamAI™ Research'),
    tags: z.array(z.string()).default([]),
    // Short factual summary bullets shown as 'Key takeaways'.
    takeaways: z.array(z.string()).default([]),
    // id of the closest field in src/data/career-stats.json (for the 'At a glance' panel).
    dataField: z.string().optional(),
    draft: z.boolean().default(false),
    // If true, a rel=canonical pointing back to paramai.in equivalent is emitted.
    canonicalToApp: z.string().optional(),
  }),
})

// "posts" = general editorial (assessment science, parent guides, etc.)
const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // Optional title for search results, when the page heading is too short or unclear there.
    seoTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('ParamAI™ Research'),
    tags: z.array(z.string()).default([]),
    takeaways: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
})

export const collections = { sectors, posts }
