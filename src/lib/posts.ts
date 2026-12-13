import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Posts publicados (rascunhos aparecem só no `npm run dev`), do mais novo ao mais antigo. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getNotes() {
  const notes = await getCollection('notes', ({ data }) => import.meta.env.DEV || !data.draft);
  return notes.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Minutos estimados de leitura (~220 palavras/min), ignorando blocos de código. */
export function readingTime(body = ''): number {
  const text = body.replace(/```[\s\S]*?```/g, '');
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function postUrl(post: Post) {
  return `/blog/${post.id}/`;
}

/** "Diário de Estudos" → "diario-de-estudos" */
export function slugify(value: string) {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function categoryUrl(category: string) {
  return `/categoria/${slugify(category)}/`;
}

/** Categorias usadas, da mais frequente à menos frequente. */
export function getCategories(posts: Post[]) {
  const counts = new Map<string, number>();
  for (const { data } of posts) {
    if (data.category) counts.set(data.category, (counts.get(data.category) ?? 0) + 1);
  }
  return [...counts]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt-BR'))
    .map(([name, count]) => ({ name, count, slug: slugify(name), url: categoryUrl(name) }));
}

export function monthKey(date: Date) {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
}

export function monthLabel(date: Date) {
  const month = date.toLocaleDateString('pt-BR', { month: 'long', timeZone: 'UTC' });
  return `${month} ${date.getUTCFullYear()}`;
}

/** Meses com publicação, do mais recente ao mais antigo. */
export function getMonths(posts: Post[]) {
  const months = new Map<string, string>();
  for (const { data } of posts) months.set(monthKey(data.pubDate), monthLabel(data.pubDate));
  return [...months].map(([key, label]) => ({ key, label, url: `/archive/#${key}` }));
}

/** "quarta-feira, 10 de dezembro de 2026" */
export function longDate(date: Date) {
  return date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
