import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['streamers', 'sports', 'self-improvement', 'tech-life']),
    tags: z.array(z.string()).default([]),
    ogImage: z.string().optional(),
    affiliateProducts: z
      .array(
        z.object({
          name: z.string(),
          store: z.enum(['amazon-sa', 'amazon-ae', 'noon', 'iherb', 'jarir', 'other']),
          url: z.string().url(),
          price: z.string().optional(),
        }),
      )
      .default([]),
  }),
});

export const collections = { blog };
