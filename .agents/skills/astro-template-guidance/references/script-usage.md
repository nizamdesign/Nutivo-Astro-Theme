# Scripts

Theme (`Astro/`, npm):

| Script | Purpose |
| --- | --- |
| `npm run dev` | Dev server. Content loads from Strapi when the server starts; restart it to pick up CMS changes. |
| `npm run build` | Static build to `dist/` (also writes `sitemap-index.xml` and `robots.txt`). |
| `npm run preview` | Serve `dist/`. |
| `npm run check` | `astro check` type checking. |
| `npm run export:demo` | Refresh `src/data/demo-content.json` and `public/uploads/` from a running Strapi. |

CMS (`strapi/`, npm):

| Script | Purpose |
| --- | --- |
| `npm run develop` | Strapi with admin panel and auto-reload (http://localhost:1350/admin). |
| `npm run build` / `npm run start` | Production admin build / server. |
| `npm run seed` | Load the demo content through the MCP server (see `strapi/README.md`). |

Environment: theme `.env` needs `STRAPI_URL` and `STRAPI_TOKEN` (see `.env.example`).
