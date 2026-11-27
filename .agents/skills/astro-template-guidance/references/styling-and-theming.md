# Styling and theming

The theme uses plain CSS, not Tailwind:

- `src/styles/normalize.css`, `src/styles/framework.css` — base and component framework styles (`w-*` classes); don't edit.
- `src/styles/nutivo.css` — all theme styles. Design tokens are CSS variables at the top (`:root { --_color---…; --_font-family---…; --_typography---…; --_gap---… }`).

Imported once in `BaseLayout.astro`, bundled by Astro into one stylesheet.

## Changing colours and fonts

- Colours: edit the colour variables in `:root` of `nutivo.css`.
- Fonts: Geist (body) loads from Google Fonts in `BaseLayout.astro`; Eighties Comeback (headings) is self-hosted in `public/fonts` and declared with `@font-face` in `nutivo.css`. Change the `<link>` / `@font-face` and the `font-family` rules together.

## Breakpoints

Desktop (default), with large-screen steps at `min-width: 1280px`, `1440px` and `1920px`; then `max-width: 991px` (tablet), `767px` (mobile landscape), `479px` (mobile portrait). Add overrides in the matching `@media` blocks of `nutivo.css`.

## Animations

Animations come from the interaction runtime in `public/js/interactions.js` (with GSAP), bound to `data-w-id` attributes and the page id. Keep those attributes when editing markup. Removing an element's inline start style (`opacity:0; transform…`) makes it visible without animating.

## Dark mode

The original design has no dark mode, and the theme doesn't add one.
