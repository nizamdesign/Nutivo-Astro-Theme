# Project architecture

Nutivo is a static Astro site. The interaction runtime (`public/js/interactions.js` with jQuery and GSAP + SplitText + ScrollTrigger) drives the load, scroll and hover animations, the full-screen menu, the testimonial slider, the FAQ accordion, the background video and form states.

## Data flow

```
Strapi (REST /api/*)  or  src/data/demo-content.json (when STRAPI_URL is unset)
  └─ src/lib/strapi.ts          fetchCollection(), toMedia(): queries from strapi-queries.mjs, pagination, auth, media URLs
      └─ src/content.config.ts  collections: programs, blogs (loaded at build / dev start)
          └─ src/lib/cms.ts      getPrograms(), getBlogs() (dateLabel, contentHtml, excerpt)
              └─ section components and [slug] pages
```

- Build output is fully static. Content changes need a rebuild (Strapi webhook → host build hook).
- `STRAPI_URL` unset → bundled demo content (`npm run export:demo` refreshes it). Set but unreachable or unauthorised → the build fails on purpose.

## Routes

| Route | Page file |
| --- | --- |
| `/` (Home V1), `/home-v2`, `/about-me`, `/book-consultation` | `src/pages/*.astro` |
| `/programs`, `/programs/[slug]` | `src/pages/programs/` |
| `/blog`, `/blogs/[slug]` | `src/pages/blog.astro`, `src/pages/blogs/[slug].astro` |
| `/style-guide`, `/licenses`, `/changelog`, `/unauthorized` (401), `/404` | `src/pages/*.astro` |

## Folders

| Path | Purpose |
| --- | --- |
| `src/layouts/BaseLayout.astro` | `<html data-wf-page>`, head, SEO, CSS, runtime scripts, demo form handler, `.page-wrapper` |
| `src/components/global/` | Navbar, Footer, PrimaryButton, SeoMeta, SocialIcon |
| `src/components/sections/<page>/` | One component per original page section |
| `src/config/*.json` | Site settings, menus, social links |
| `src/styles/` | `normalize.css`, `framework.css`, `nutivo.css` |
| `public/images`, `public/videos`, `public/fonts`, `public/uploads`, `public/js` | Theme assets, demo CMS images, interaction runtime |
| `strapi/` | Strapi 5 backend (content types, seed, MCP setup) |

## Interaction runtime contract

- `BaseLayout` sets `data-wf-page` (per page) and `data-wf-site`. `interactions.js` looks up each page's animations by the page id.
- Elements with `data-w-id` are interaction targets. Inline `style="opacity:0; transform…"` on them are the animation start states.
- Headings with `.heading-h1` / `.section-title` stay hidden until the runtime adds `w-mod-ix3` to `<html>` (rule in `BaseLayout`).
- `w--current` / `aria-current` are computed with `isCurrentPath()` in `src/lib/utils.ts`.
- `compressHTML` is off in `astro.config.mjs`: inline-block elements depend on the original whitespace.
