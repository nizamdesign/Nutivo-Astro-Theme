/**
 * Strapi REST queries for the theme's collections. Shared by the content
 * loaders (src/content.config.ts) and scripts/export-demo-content.mjs, so the
 * bundled demo content always has the same shape as live Strapi responses.
 */

/** Plural API id → query params (fields, populate, sort). */
export const COLLECTION_QUERIES = {
  programs: {
    sort: ['createdAt:desc'],
    fields: ['title', 'slug', 'summary', 'createdAt'],
    populate: { image: true },
  },
  blogs: {
    sort: ['date:desc', 'createdAt:desc'],
    fields: ['title', 'slug', 'date', 'category', 'readTime', 'author', 'content', 'createdAt'],
    populate: { image: true },
  },
};

/**
 * Serialise a nested object into Strapi's bracket query syntax.
 * @param {unknown} value
 * @param {string} [prefix]
 * @returns {string[]}
 */
export function toQuery(value, prefix = '') {
  if (value === undefined || value === null) return [];
  if (Array.isArray(value)) return value.flatMap((v, i) => toQuery(v, `${prefix}[${i}]`));
  if (typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => toQuery(v, prefix ? `${prefix}[${k}]` : k));
  }
  return [`${encodeURIComponent(prefix)}=${encodeURIComponent(String(value))}`];
}
