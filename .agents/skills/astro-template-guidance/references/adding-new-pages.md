# Adding pages and sections

## New static page

1. Create `src/pages/<name>.astro`:

```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro';
import Navbar from '@/components/global/Navbar.astro';
import Footer from '@/components/global/Footer.astro';
import HeroSection from '@/components/sections/<name>/HeroSection.astro';
---

<BaseLayout pageId="69833e8e7dd58c688dc3ce46" title="Page title" description="Page description">
  <Navbar />
  <div class="main-wrapper">
    <HeroSection />
  </div>
  <Footer />
</BaseLayout>
```

2. `pageId`: reuse the id of the existing page whose sections (and animations) you copied. Animations are tied to the page id plus each element's `data-w-id`; with an unknown id the page renders, but its scroll/load animations won't run, and elements with an inline `opacity:0` start state stay hidden. Either reuse a matching page id or remove those inline start styles.
3. Add the link to `src/config/menu.json` if it belongs in the navigation.

Page ids: home V1 `697ef40f02a9226422417e57`, home V2 `6986eb3c7cab858de61f948f`, about `69833e8e7dd58c688dc3ce46`, programs `698441e40a4325ef9d3967e9`, program details `698be35d4874363bcd71912b`, blog `69880523720f5e5f6110cc11`, blog details `69815cdee25e42146595c17a`, book consultation `69861c28cd631a367ded288c`, style guide `69801d1c6dfbb91e86e16c9f`, licenses `69880888720f5e5f61110e6f`, changelog `698808b6ece7ff793d3bfcc8`, 404 `6991a0436373e981e3d336f3`, 401 `6991a7c3a385e4d6c087ef3d`.

## New section

Create `src/components/sections/<page>/<Name>.astro` and paste the section markup. Reuse classes from `src/styles/nutivo.css` so it matches the design system. Use `/images/...` paths for assets in `public/images`.

## New CMS-driven page type

1. Add a content type in Strapi (`strapi/src/api/...`), see `content-management.md`.
2. Add its query to `src/lib/strapi-queries.mjs` and a collection in `src/content.config.ts` (map media with `toMedia()`).
3. Add an accessor in `src/lib/cms.ts`.
4. Create `src/pages/<route>/[slug].astro` with `getStaticPaths()` returning one path per entry (see `src/pages/blogs/[slug].astro`).
