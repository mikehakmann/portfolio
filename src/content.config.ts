import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './lib/categories';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One sentence shown on cards and used as the meta description. */
      summary: z.string().max(160),
      category: z.enum(CATEGORIES),
      /** Position in the project list (lower comes first). */
      order: z.number().int(),
      /** Shown large in the home page hero. Exactly one project should set this. */
      featured: z.boolean().default(false),
      year: z.number().int().min(2015).max(2100).optional(),
      team: z.string().optional(),
      tools: z.array(z.string()).default([]),
      /** The question the project set out to answer. */
      question: z.string(),
      approach: z.string(),
      /** What Mike personally did. Shown as "My contribution" when present. */
      contribution: z.string().optional(),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      media: z
        .array(
          z.discriminatedUnion('type', [
            z.object({ type: z.literal('image'), src: image(), alt: z.string().min(1) }),
            z.object({
              type: z.literal('youtube'),
              id: z.string().regex(/^[\w-]{11}$/, 'YouTube ids are 11 characters'),
              title: z.string(),
            }),
            z.object({
              type: z.literal('video'),
              src: z.string().startsWith('/'),
              poster: image(),
              title: z.string(),
            }),
          ]),
        )
        .min(1),
    }),
});

export const collections = { projects };
