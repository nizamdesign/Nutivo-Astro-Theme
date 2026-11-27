# Content management (Strapi)

All CMS content lives in Strapi (`strapi/`). There is no Markdown content in the theme.

| Strapi type | Theme collection | Pages |
| --- | --- | --- |
| Program | `programs` | Home V1 (3 newest), Home V2 and `/programs` (3 newest, one per column), `/programs/[slug]` |
| Blog | `blogs` | Home V1 journal (3 newest), `/blog` (newest featured + all), `/blogs/[slug]` |

Programs are ordered newest first (creation date). Blog posts are ordered by `date`, newest first.

## Editing

1. Strapi admin → Content Manager → pick the type → edit → **Publish**. Drafts never reach the site.
2. Rebuild the site (locally `npm run build`; in production a Strapi webhook triggers the host build).

Field guide:

- **Program:** `title`, `slug` (`/programs/[slug]`), `summary` (card text and detail intro), `image` (card and detail image).
- **Blog:** `title`, `slug` (`/blogs/[slug]`), `date` ("Published", ordering), `category`, `readTime`, `author`, `image`, `content` (Markdown; HTML allowed; an image on its own line becomes a full-width figure).

The program detail page sections below the hero ("Designed for", "What you get", "Structure") are shared by all programs and live in `src/components/sections/program-details/`.

## Adding a field

1. Edit `strapi/src/api/<type>/content-types/<type>/schema.json` (or use the Content-Type Builder in development) and restart Strapi.
2. Add it to `fields`/`populate` in `src/lib/strapi-queries.mjs`, to the loader and `schema` in `src/content.config.ts`.
3. Render it in the relevant section component, then run `npm run export:demo` to refresh the demo content.

## Demo content and MCP

`cd strapi && npm run seed` restores the demo content through the Strapi MCP server. AI clients can manage entries through the same server (`/mcp`, Admin token). MCP `update_*` tools validate required fields, so send `title` and `slug` with every update. See `strapi/README.md`.
