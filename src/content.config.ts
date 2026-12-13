import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Arquivos seguem o padrão AAAA-MM-DD-titulo.md (gere com `npm run new`).
 * O prefixo de data só organiza a pasta: a URL usa o resto do nome
 * (src/posts/2026-12-11-meu-texto.md → /blog/meu-texto/).
 * Para forçar outra URL, defina `slug:` no frontmatter.
 */
const DATE_PREFIX = /^\d{4}-\d{2}-\d{2}-/;

function idFromFilename({ entry, data }: { entry: string; data: Record<string, unknown> }) {
  if (typeof data.slug === 'string' && data.slug) return data.slug;
  return entry
    .replace(/\.md$/, '')
    .split('/')
    .map((part) => part.replace(DATE_PREFIX, ''))
    .join('/');
}

const posts = defineCollection({
  loader: glob({ base: './src/posts', pattern: '**/[^_]*.md', generateId: idFromFilename }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    slug: z.string().optional(),
  }),
});

const notes = defineCollection({
  loader: glob({ base: './src/notes', pattern: '**/[^_]*.md', generateId: idFromFilename }),
  schema: z.object({
    title: z.string().optional(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
    slug: z.string().optional(),
  }),
});

export const collections = { posts, notes };
