import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['keamanan', 'devops', 'iot', 'web', 'jaringan']),
    categoryLabel: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    year: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    role: z.string(),
    status: z.string(),
    isDummy: z.boolean().default(false),
    repoUrl: z.string().optional(),
    demoUrl: z.string().optional(),
    diagramSteps: z.array(z.string()).optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    topic: z.string(),
    summary: z.string(),
    isDummy: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
