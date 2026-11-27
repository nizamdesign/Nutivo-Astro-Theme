# Nutivo — Astro theme for wellness and nutrition coaches

Nutivo is a static Astro theme for health, wellness and nutrition coaches: two home pages, about, programs, blog, consultation booking, style guide and utility pages. Programs and blog posts come from **Strapi 5**.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home V1 |
| `/home-v2` | Home V2 |
| `/about-me` | About me |
| `/programs` · `/programs/[slug]` | Programs · Program details (Strapi) |
| `/blog` · `/blogs/[slug]` | Blog · Blog post (Strapi) |
| `/book-consultation` | Consultation form |
| `/style-guide`, `/licenses`, `/changelog` | Utility pages |
| `/unauthorized`, `/404` | 401 and 404 pages |

## Quick start

Requires Node.js 22.12+.

```bash
npm install
npm run dev          # http://localhost:4321
```

Without a `.env` the theme uses the bundled demo content (`src/data/demo-content.json` and `public/uploads/`), so it runs and builds with no CMS.

### Connect Strapi

```bash
cd strapi
npm install
cp .env.example .env     # replace every "tobemodified" value
npm run develop          # http://localhost:1350/admin, create the admin user
```

Then in Strapi create a **Read-only API token** (Settings → API Tokens) and add it to the theme:

```bash
cp .env.example .env     # in Astro/
# STRAPI_URL=http://localhost:1350
# STRAPI_TOKEN=<read-only token>
```

To load the demo programs and posts into an empty Strapi, run `npm run seed` in `strapi/` (see `strapi/README.md`; it uses the Strapi MCP server).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Dev server. CMS content loads when the server starts. |
| `npm run build` | Static build to `dist/`, with sitemap and robots.txt. |
| `npm run preview` | Serve `dist/`. |
| `npm run check` | Type-check the project. |
| `npm run export:demo` | Refresh the bundled demo content from a running Strapi. |

## Deploying

1. Set `site.base_url` in `src/config/config.json` (or `SITE_URL`) to your domain.
2. Set `STRAPI_URL` and `STRAPI_TOKEN` in your host's environment.
3. Build command `npm run build`, output directory `dist`.
4. In Strapi, add a webhook (Settings → Webhooks) that calls your host's build hook on entry publish, unpublish and update, so content changes trigger a rebuild.

If `STRAPI_URL` is set but Strapi can't be reached or the token is refused, the build fails instead of publishing empty CMS sections.

## Customising

- Site name, SEO defaults, logos, footer text: `src/config/config.json`
- Menu and footer links: `src/config/menu.json`
- Social links: `src/config/social.json`
- Styles: `src/styles/nutivo.css` (design tokens at the top)
- Forms: forms without an `action` show the success message (demo). Add an `action` (Formspree, Netlify Forms, your API) to submit for real.

The full handbook is in `.agents/skills/astro-template-guidance/` (architecture, components, content, configuration, styling).

## Credits

Design by [Glimix Studio](https://glimix.studio/). Images and video from Freepik, Pexels and Lummi; icons from Hugeicons; fonts Geist (Google Fonts) and Eighties Comeback. See `/licenses`.
