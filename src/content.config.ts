import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const optStr = z.string().optional().nullable();

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.coerce.string(),
    category: optStr,
    status: z.string().default('Live'),
    thumbnail: optStr,
    live: optStr,
    code: optStr,
    stack: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    archived: z.boolean().default(false),
    order: z.number().default(0),
    timeline: optStr,
    role: optStr,
    team: optStr,
    challenges: z.array(z.string()).default([]),
    learnings: z.array(z.string()).default([]),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: optStr,
    date: z.coerce.date(),
    cover: optStr,
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    start: z.string(),
    end: z.string().default('Present'),
    location: optStr,
    logo: optStr,
    url: optStr,
    linkedin: optStr,
    tech: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

export const collections = { projects, blog, experience };
