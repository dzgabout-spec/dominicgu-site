import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    /** Position in the Selected Work list, lowest first. */
    order: z.number(),
    /** Card on the homepage. */
    cardTitle: z.string(),
    cardDescription: z.string(),
    cardImage: z.string(),
    /** Detail page. */
    title: z.string(),
    descriptor: z.string().optional(),
    heroImage: z.string().optional(),
    /** Set this on unfinished case studies. It shows as a large notice in place of the hero image. */
    comingSoon: z.string().optional(),
  }),
});

export const collections = { work };
