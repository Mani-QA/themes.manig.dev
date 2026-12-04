# Maker Profile

Maker Profile is a self-contained, minimal single-column developer portfolio built with semantic HTML, CSS custom properties, inline SVG artwork, and vanilla JavaScript. It pairs a bordered 990px center column with hatched section dividers, double-framed project preview cards, a geometric tech-stack grid, a deterministic 53-week contributions heatmap, and hash-routed project detail pages.

## Files

- `index.html` — Page shell with sticky top header, hero profile, About section, Projects grid container, Tech Stack grid container, Contributions heatmap card, detail view container, footer, and accessible toast notification region.
- `style.css` — Light and dark mode CSS custom properties, 990px bordered column layout, 45-degree hatched section dividers, responsive breakpoints (900px, 640px, and 560px), heatmap grid and legend styles, and reduced-motion rules.
- `script.js` — Data arrays for the six projects and nine tech-stack items, inline SVG browser-mock generator, deterministic 371-cell contributions heatmap renderer, More/Less toggle, hash router (`#/` and `#/project/<slug>`), persisted dark mode toggle (`maker-profile-theme-v1`), and toast notifications for placeholder links.
- `theme.json` — Theme registry metadata entry.
- `DESIGN.md` — Structured design token specification and layout guidelines.
- `img/` — Preview asset directory reserved for `preview.png`.

## Features

- **Hash-Routed Views**: Switches cleanly between the portfolio home (`#/`) and individual project detail pages (`#/project/<slug>`) while updating the document title, scrolling to the top, and moving keyboard focus to the page heading. Header navigation links scroll to sections on home or return home from a detail page before scrolling.
- **More / Less Project Toggle**: Displays the first two projects by default and expands or collapses all six projects via a native button with `aria-expanded` state and animated chevron.
- **Dark Mode**: Header moon/sun toggle follows `prefers-color-scheme` on first visit and persists manual overrides in `localStorage` under `maker-profile-theme-v1` with cross-tab synchronization and no flash on reload.
- **Deterministic Contributions Heatmap**: Generates a 53 × 7 (371-cell) contribution grid with month headers (`Dec`–`Nov`), weekday labels (`Mon`, `Wed`, `Fri`), per-cell contribution tooltips, a five-swatch `Less`–`More` legend, and horizontal overflow containment on narrow screens.

## Customizing

- **Projects**: Edit the `PROJECTS` array near the top of `script.js` to change project slugs, titles, descriptions, technology chips, `previewTheme` (`"dark"` or `"light"`), `mockVariant`, and the five detail `features` bullets.
- **Tech Stack**: Edit the `TECH_STACK` array in `script.js` to add, remove, or reorder skills and their 24px inline SVG geometric marks.
- **Profile & About Copy**: Update the hero name, role tagline, About list items, contributions summary, and footer text directly in `index.html`.
- **Palette & Tokens**: Adjust light and dark theme variables at the top of `style.css`.
