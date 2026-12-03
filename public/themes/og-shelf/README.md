# OG Shelf

OG Shelf is a self-contained directory theme for browsing curated Open Graph images and motion previews. Built with plain HTML, CSS custom properties, inline SVG card art, and vanilla JavaScript, it pairs a crisp white single-column canvas (`#ffffff`) and warm orange micro-accents (`#ff5a1f`) with rounded light-gray controls, brand-scoped views, and keyboard-accessible native modal dialogs.

## Files

- `index.html` — semantic shell containing the top bar with orange square mark and theme toggle, tagline with attribution pill, recent-additions avatar strip, search and filter bar, results header, card grid, back-to-top button, and native `<dialog>` modals for card inspection and recent additions.
- `style.css` — light and dark CSS custom property tokens, responsive 3/2/1-column borderless card grid, rounded `#f4f4f4` controls, `@media (hover: hover)` scoped pointer interactions, visible `:focus-visible` outlines, top-layer `<dialog>` scroll containment, and `prefers-reduced-motion` support.
- `script.js` — deterministic inline SVG generator across 8 visual OG card scene templates, dataset of 24 original cards across 8 fictional brands, live search and count-labeled dropdown filters, Featured/Latest sorting, hash router (`#/`, `#brand/<slug>`, `#card/<id>`), local placeholder asset download, clipboard URL copying, and `localStorage` theme persistence (`og-shelf-theme-v1`).
- `img/preview.png` — rendered desktop preview image for the theme registry.
- `theme.json` — metadata entry consumed by the portfolio registry.
- `DESIGN.md` — structured design token specification and usage guidelines.

## Views and Features

- **Home (`#/`)**: Top bar, muted tagline with attribution pill, 5-avatar recent additions strip, search field with Category / Page type / Media type dropdowns, Featured/Latest sort, and a 3-column borderless 16:9 card grid with video duration badges and brand caption links.
- **Brand View (`#brand/<slug>`)**: Displays a brand identity row above the filter controls showing the brand mark, brand name, copyable domain link, item count, and an `All brands` reset pill; card captions switch to show card title and muted path line.
- **Detail Modal (`#card/<id>`)**: Centered native `<dialog>` over a dimmed backdrop with title, clickable brand breadcrumb, large 16:9 preview stage, next-card arrow (plus Left/Right keyboard navigation), metadata pills (format, dimensions, file size, category, page type), local placeholder `Download` action, and `Copy OG URL` with copied confirmation state.
- **Recent Additions Modal**: Compact dialog listing the latest 5 catalogued cards with mini previews and dates; selecting any entry jumps directly to its detail modal.
- **Light & Dark Chrome**: Header toggle switches between light and dark chrome while keeping OG thumbnails legible via crisp hairline framing, persisted under `og-shelf-theme-v1`.

## Customizing

All catalogue entries live at the top of `script.js` inside `BRANDS` and `CARDS`. Each card record specifies `id`, `brand`, `brandSlug`, `title`, `path`, `category`, `pageType`, `media`, `format`, `dimensions`, `size`, `date`, `featuredRank`, `duration`, `scene`, `kicker`, and `seed`. Color, typography, radius, and spacing tokens are defined in `:root` and `:root[data-theme="dark"]` at the top of `style.css`. Open `index.html` directly in a browser or serve the directory as static files.
