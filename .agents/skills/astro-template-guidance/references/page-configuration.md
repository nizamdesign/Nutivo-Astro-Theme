# Page configuration

## `src/config/config.json`

- `site.title` — home page `<title>` and default social title
- `site.title_suffix` — appended to other page titles (`About Me | Nutivo`)
- `site.base_url` — production URL; used for canonical URLs, Open Graph image URLs and the sitemap. **Set this (or `SITE_URL`) before deploying.**
- `site.lang`, `site.favicon`, `site.apple_touch_icon`, `site.logo` (navbar), `site.footer_logo`
- `metadata.description`, `metadata.og_image` (path in `public/`), `metadata.twitter_card`
- `footer.heading`, `footer.button` (`name`, `url`), `footer.social_title`, `footer.credits[]` (`label`, `name`, `url`)

## `src/config/menu.json`

- `button` — navbar call-to-action
- `main` — three columns of full-screen menu links (`name`, `url`). The first link is also the logo link.
- `footer` — two columns of footer links

The current page's links get `w--current` and `aria-current="page"` automatically.

## `src/config/social.json`

`footer[]` — `name` (`x`, `facebook`, `instagram`, `linkedin`) and `url`.

## Per-page SEO

Pass `title`, `fullTitle`, `description`, `image`, `type`, `noindex` to `BaseLayout`. Detail pages use the entry title as the full title, and the program summary or the post's first paragraph as the description. `/404` and `/unauthorized` are `noindex` and excluded from the sitemap.
