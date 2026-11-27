import { getCollection, type CollectionEntry } from 'astro:content';
import { marked } from 'marked';
import { absoluteMediaUrl } from '@/lib/strapi';

export type ProgramEntry = CollectionEntry<'programs'>['data'];
export type BlogEntry = CollectionEntry<'blogs'>['data'] & { dateLabel: string; contentHtml: string; excerpt: string };

const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** Programs, newest first (the order of the original program lists). */
export async function getPrograms(): Promise<ProgramEntry[]> {
  const entries = await getCollection('programs');
  return entries.map((e) => e.data).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

/**
 * Rich text is Markdown (raw HTML is passed through). An image on its own line
 * becomes the template's full-width rich-text figure, like the original posts.
 */
function renderRichText(source: string): string {
  const html = marked.parse(source, { async: false, gfm: true }) as string;
  return html
    .replace(/(src|href)="(\/uploads\/[^"]+)"/g, (_, attr, url) => `${attr}="${absoluteMediaUrl(url)}"`)
    .replace(
      /<p>\s*(<img [^>]+>)\s*<\/p>/g,
      (_, img: string) =>
        `<figure class="w-richtext-figure-type-image w-richtext-align-fullwidth" data-rt-type="image" data-rt-align="fullwidth"><div>${img.replace('<img ', '<img loading="lazy" ')}</div></figure>`,
    )
    .replace(/<ul>/g, '<ul role="list">')
    .replace(/<ol>/g, '<ol role="list">');
}

function excerptOf(html: string, max = 160): string {
  const text = (html.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.length > max ? `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…` : text;
}

/** Blog posts, newest first. */
export async function getBlogs(): Promise<BlogEntry[]> {
  const entries = await getCollection('blogs');
  return entries
    .map((e) => {
      const contentHtml = renderRichText(e.data.content);
      return { ...e.data, dateLabel: dateFormat.format(e.data.date), contentHtml, excerpt: excerptOf(contentHtml) };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime() || b.createdAt.getTime() - a.createdAt.getTime());
}
