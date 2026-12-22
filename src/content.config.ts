import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// These rules check every file in src/content. If something is missing or
// misspelled, the build stops and names the file, so a typo never goes live.

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      order: z.number(), // 1 shows first
      summary: z.array(z.string()).min(1), // paragraphs for the home page
      tech: z.string(),
      links: z.array(z.strictObject({ label: z.string(), url: z.url() })).default([]),
      image: image().optional(),
      imageAlt: z.string().optional(),
      imageShape: z.enum(['wide', 'phone']).default('wide'),
      parts: z.array(z.strictObject({ name: z.string(), done: z.boolean() })).default([]),
    }).refine((p) => !p.image || p.imageAlt, 'Add imageAlt: one line describing the image'),
});

const jobs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/jobs' }),
  schema: z.strictObject({
    title: z.string(),
    org: z.string(),
    order: z.number(),
    start: z.string(),
    end: z.string().default('now'),
  }),
});

export const collections = { projects, jobs };
