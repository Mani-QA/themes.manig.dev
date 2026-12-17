# Motion Gallery

Motion Gallery is a self-contained dark showcase directory and marketplace theme built with semantic HTML, CSS custom properties, inline SVG icons, locally generated animated and static WebP card previews, and vanilla JavaScript. Designed around a near-black canvas (`#0A0A0A`), elevated charcoal panels (`#161616`–`#1F1F1F`), hairline 8% white borders, and a peach-to-pink-to-lavender shimmer accent, it uses zero external URLs, web fonts, or third-party scripts.

## Files

- `index.html` — Complete showcase layout: sticky 64px navigation bar with gradient mark, `Sites` / `Dashboards` tabs, expandable search panel, right-side directory links with `TOP` and `NEW` micro-badges, mobile hamburger drawer, compact centered hero with gradient-bordered eyebrow pill and shimmering two-line headline, filter toolbar (sort pills, horizontally scrolling category rail with fade masks and chevron buttons, and Pricing dropdown), 5-column responsive gallery grid, load-more pagination, centered stack footer, fixed dark-violet countdown promo bar, and native `<dialog>` lightbox and account modals.
- `style.css` — Dark surface hierarchy (`#0A0A0A` ground, `#161616`–`#1F1F1F` panels, `rgba(255, 255, 255, 0.08)` hairlines), system sans/mono typography stacks, hero shimmer keyframes with `prefers-reduced-motion` pause safeguards, 5-col desktop to 2-col mobile responsive grid with `12px` gutters and `24px` side padding, accessible `:focus-visible` outlines, and touch-friendly card controls.
- `script.js` — Client-side gallery state managing 20 initial drops (14 animated WebP loops + 6 static WebP previews) and a 15-item second batch via Load More, live category filtering across all 15 categories, `Featured` / `Popular` / `Recent` sorting, `Pricing` (`All` / `Free` / `Pro`) dropdown filtering, instant name search, persistent heart like toggles, horizontal category rail scroll arrows, live 1-second promo countdown timer with dismiss action, and native modal dialogs.
- `img/preview-01.webp` to `img/preview-14.webp` — 14 seamless `480x360` animated WebP motion previews rendered in standard `<img>` tags.
- `img/preview-15.webp` to `img/preview-20.webp` — 6 static `480x360` WebP showcase previews.
- `img/preview.png` — Desktop `1280x720` theme preview capture.
- `theme.json` — Theme registry metadata entry.
- `DESIGN.md` — YAML design token specification and canonical design system documentation.

## Features

- **Animated WebP Card Loops**: Fourteen `480x360` animated WebP loops and six static WebP previews play natively inside `<img src="img/preview-XX.webp">` elements with eager above-the-fold loading and lazy below-the-fold loading.
- **Full Interactive Filtering & Sorting**: Combine `Featured`, `Popular`, or `Recent` sort modes with any of 16 category pills, `All` / `Free` / `Pro` pricing tiers, `Sites` / `Dashboards` views, and live name search.
- **Tactile Card Controls & Lightbox**: Each 4:3 card carries `16px` rounded corners, optional top-left gold `PRO` crown badges, top-right hover/focus like pills with live counters, and a native `<dialog>` preview inspector.
- **Dismissible Countdown Promo Bar**: Fixed dark-violet gradient banner with a live ticking `HH:MM:SS` timer, offer pill, CTA trigger, and accessible close button.
