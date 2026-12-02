import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog posts migrated from WordPress (scripts/migrate-blog.py). One Markdown
// file per post in src/content/blog/; the file name is the URL (/<slug>/).
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default('OC Integrative Health'),
    categories: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageWidth: z.number().optional(),
    imageHeight: z.number().optional(),
    wpId: z.number().optional(),
  }),
});

export const collections = { blog };
