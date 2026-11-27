# Nutivo CMS (Strapi 5)

The Strapi backend for the Nutivo Astro theme. It holds the theme's CMS content: programs and blog posts.

Strapi 5.64, SQLite by default, Node.js 22–26.

## Quick start

```bash
npm install
cp .env.example .env        # replace every "tobemodified" secret
npm run develop             # admin panel: http://localhost:1350/admin
```

Create your admin user in the browser on first start (or `npx strapi admin:create-user`).

Port 1350 is set in `.env` (`PORT`). Change it there and in the theme's `STRAPI_URL` if you need another port.

## Content model

Two independent collection types; no relations are needed.

### Program (`api::program.program`)

| Field     | Type                       | Used for                                      |
| --------- | -------------------------- | --------------------------------------------- |
| `title`   | Text, required             | Card title, detail page title                 |
| `slug`    | UID from `title`, required | `/programs/[slug]`                            |
| `summary` | Long text                  | Card text, detail page intro and description  |
| `image`   | Media (image)              | Card image, detail page image                 |

Lists show the newest programs first (creation date).

### Blog (`api::blog.blog`)

| Field      | Type                       | Used for                                          |
| ---------- | -------------------------- | ------------------------------------------------- |
| `title`    | Text, required             | Card and post title                               |
| `slug`     | UID from `title`, required | `/blogs/[slug]`                                   |
| `date`     | Date, required             | "Published" on the post, ordering (newest first)  |
| `category` | Text                       | Journal cards on the home page                    |
| `readTime` | Text                       | Journal cards, "Reading Time" on the post         |
| `author`   | Text                       | "Author" on the post                              |
| `image`    | Media (image)              | Cards and post hero                               |
| `content`  | Rich text (Markdown)       | Post body. HTML is allowed; an image on its own line becomes a full-width figure. |

Both types use Draft & Publish. Only published entries reach the site.

Schemas live in `src/api/*/content-types/*/schema.json`.

## Connecting the Astro theme

1. Admin → **Settings → API Tokens → Create new API token**, type **Read-only**, duration **Unlimited**.
2. Put it in the theme's `.env`:

   ```
   STRAPI_URL=http://localhost:1350
   STRAPI_TOKEN=<read-only token>
   ```

3. Rebuild the theme. On a production host, add a webhook (Settings → Webhooks) that calls your host's build hook on entry publish, unpublish and update.

## Strapi MCP server

The [Strapi MCP server](https://docs.strapi.io/cms/features/strapi-mcp-server) (Strapi 5.47+) lets AI clients read and edit content through generated tools: `list_program`, `get_program`, `create_program`, `update_program`, `publish_program`, … the same for `blog`, plus `media_list_assets` and the other Media Library tools. It is enabled by `mcp.enabled` in `config/server.ts` (set from `MCP_ENABLED`) and served at `/mcp` over Streamable HTTP.

1. Admin → **Settings → Admin Tokens → Create new Admin Token**. Give it only what the client needs. For the seed: Content Manager create, read, update, delete and publish on Program and Blog, plus Media Library read.
2. Connect a client, for example Claude Code:

   ```bash
   claude mcp add strapi-mcp --transport http http://localhost:1350/mcp -H "Authorization: Bearer <admin token>"
   ```

Notes:

- The tools follow the token's permissions; a read-only token only sees `list_*` / `get_*`.
- `update_*` validates required fields, so send `title` and `slug` with every update.
- The MCP server cannot create content types or upload files: content types are defined in code here, and media is uploaded through the Media Library or the upload API.

## Demo content

`npm run seed` loads the original Nutivo demo content (6 programs, 6 blog posts and their images) from `data/seed/`:

- images are uploaded to the Media Library (skipped if a file with the same name is already there);
- every entry is created or updated by slug and published **through the MCP server** tools.

It needs Strapi running with `MCP_ENABLED=true`, plus:

| Variable                                       | Purpose                                         |
| ---------------------------------------------- | ----------------------------------------------- |
| `STRAPI_MCP_TOKEN` (or a `.mcp-token` file)    | Admin token for the MCP server                  |
| `STRAPI_ADMIN_EMAIL`, `STRAPI_ADMIN_PASSWORD` (or a `.admin-credentials` file) | Admin login, used only to upload images |
| `STRAPI_URL`                                   | Optional; defaults to `http://localhost:$PORT`  |

Running it again is safe: it updates existing entries instead of duplicating them. After seeding, run `npm run export:demo` in the theme to refresh its bundled demo content.

## Production

- Use PostgreSQL or MySQL instead of SQLite (`config/database.ts`, `DATABASE_*` variables).
- Use an upload provider (S3, Cloudinary, …) so media survives redeploys; the theme reads absolute media URLs as they are.
- Set `MCP_ENABLED=false` unless you need the MCP server in production.
