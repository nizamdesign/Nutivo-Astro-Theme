import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { fetchCollection, strapiUrl, toMedia } from '@/lib/strapi';

/*
 * CMS collections, loaded from Strapi at build time (and when the dev server starts).
 *
 *   programs  ← api::program.program
 *   blogs     ← api::blog.blog
 *
 * Set STRAPI_URL (and STRAPI_TOKEN) in .env. Without STRAPI_URL the bundled
 * demo content is used (src/data/demo-content.json, see `npm run export:demo`).
 */

const media = z
  .object({
    url: z.string(),
    alt: z.string(),
    width: z.number().optional(),
    height: z.number().optional(),
    srcset: z.string().optional(),
  })
  .nullable();

let warned = false;
function warnIfUnconfigured() {
  if (!strapiUrl() && !warned) {
    warned = true;
    console.info('[strapi] STRAPI_URL is not set: using the bundled demo content. Copy .env.example to .env to connect Strapi.');
  }
}

const programs = defineCollection({
  loader: async () => {
    warnIfUnconfigured();
    const rows = await fetchCollection<Record<string, any>>('programs');
    return rows.map((p) => ({
      id: p.slug,
      slug: p.slug,
      title: p.title,
      summary: p.summary ?? null,
      image: toMedia(p.image),
      createdAt: p.createdAt,
    }));
  },
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    summary: z.string().nullable(),
    image: media,
    createdAt: z.coerce.date(),
  }),
});

const blogs = defineCollection({
  loader: async () => {
    warnIfUnconfigured();
    const rows = await fetchCollection<Record<string, any>>('blogs');
    return rows.map((b) => ({
      id: b.slug,
      slug: b.slug,
      title: b.title,
      date: b.date,
      category: b.category ?? null,
      readTime: b.readTime ?? null,
      author: b.author ?? null,
      image: toMedia(b.image),
      content: b.content ?? '',
      createdAt: b.createdAt,
    }));
  },
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    date: z.coerce.date(),
    category: z.string().nullable(),
    readTime: z.string().nullable(),
    author: z.string().nullable(),
    image: media,
    content: z.string(),
    createdAt: z.coerce.date(),
  }),
});

export const collections = { programs, blogs };
