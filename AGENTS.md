## Theme handbook

Read `.agents/skills/astro-template-guidance/SKILL.md` before changing pages, components, content, configuration or styles. It routes to the right reference file.

Rules that apply everywhere:

- Keep `data-w-id` attributes and the inline `style` start states next to them: the interaction runtime (`public/js/interactions.js`) animates those elements.
- Keep each page's `pageId` on `BaseLayout`.
- CMS content (programs, blog posts) comes from Strapi (`strapi/`), or from `src/data/demo-content.json` when `STRAPI_URL` is unset.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
- [Strapi MCP server](https://docs.strapi.io/cms/features/strapi-mcp-server)
