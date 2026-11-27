# Components

## Global (`src/components/global/`)

| Component | Props | Notes |
| --- | --- | --- |
| `Navbar` | – | Logo, menu button and full-screen menu. Links from `menu.json` (`main` = three menu columns, `button`). |
| `Footer` | – | Heading, button and credits from `config.json`, link columns from `menu.json` (`footer`), icons from `social.json`. |
| `PrimaryButton` | `href`, `label`, `variant?: 'base' \| 'nav' \| 'transparent' \| 'transparent-black-border'` | The rolling-text button. |
| `SeoMeta` | `title`, `fullTitle`, `description`, `image`, `type`, `noindex` | Rendered by `BaseLayout`; pass these props to `BaseLayout`. |
| `SocialIcon` | `name: 'x' \| 'facebook' \| 'instagram' \| 'linkedin'` | Original footer SVGs. |

## Layout

`BaseLayout` props: `pageId` (required) plus all `SeoMeta` props. Slots: default, `head`. It renders `.page-wrapper`; pages put `<Navbar />`, the `main-wrapper` element and `<Footer />` inside.

## Sections (`src/components/sections/<page>/`)

One file per section of each original page, e.g. `home-v1/HeroSection.astro`. Sections that show CMS data load it themselves:

| Section | Data |
| --- | --- |
| `home-v1/ProgramSection` | 3 newest programs |
| `home-v1/JournalSection` | 3 newest blog posts |
| `home-v2/GuideSection`, `programs/GoalSection` | 3 newest programs, one per column |
| `blog/HeroSection` | newest blog post |
| `blog/BlogSection` | all blog posts |
| `program-details/HeroSection` | `program` prop |
| `blog-details/HeroSection` | `blog` prop |

```astro
---
import { getPrograms } from '@/lib/cms';
const programs = (await getPrograms()).slice(0, 3);
---
<div class="collection-list-wrapper w-dyn-list">
  {programs.length > 0 ? (
    <div role="list" class="collection-list w-dyn-items">
      {programs.map((program) => ( <div role="listitem" class="collection-item w-dyn-item">…</div> ))}
    </div>
  ) : (
    <div class="w-dyn-empty"><div>No items found.</div></div>
  )}
</div>
```

The item markup inside each list is the theme's original item markup; keep its classes, `data-w-id`s and inline start styles.

## Images from Strapi

Media objects are `{ url, alt, width?, height?, srcset? }` (see `toMedia()`):

```astro
<img src={program.image?.url} srcset={program.image?.srcset} sizes="100vw" alt={program.image?.alt || 'Program Card Image'} class="program-card-image" loading="lazy">
```
