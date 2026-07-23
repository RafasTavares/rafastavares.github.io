import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    lang: z.enum(['pt', 'en']),
    translationKey: z.string(),
    tags: z.array(z.string()).default([]),
  }),
});

const talks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/talks' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(['pt', 'en']),
    translationKey: z.string(),
  }),
});

const events = defineCollection({
  loader: file('./src/content/events/participations.yaml'),
  schema: z.object({
    id: z.string(),
    lang: z.enum(['pt', 'en']),
    translationKey: z.string(),
    title: z.string(),
    url: z.string().optional(),
    date: z.coerce.date(),
    location: z.string(),
    role: z.string(),
  }),
});

export const collections = { blog, talks, events };
