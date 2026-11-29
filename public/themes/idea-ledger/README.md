# Idea Ledger

An original, self-contained startup idea browser app-shell theme built with plain HTML, CSS, inline SVG artwork, and vanilla JavaScript. Designed around a warm cream canvas, crisp white surfaces, high-contrast serif display headings, and dense market-signal rows.

## Files

- `index.html` — semantic app-shell layout containing the collapsible left sidebar, sticky top bar, Browse header and pill tabs, ranked ledger list, hash-routed full report container, floating Feedback trigger, and native modal/drawer `<dialog>` elements.
- `style.css` — warm-editorial design tokens, serif and sans system font stacks, responsive 960px and 640px breakpoints, inline brief grid, report cards, sparkline and heat-meter layout, and native `<dialog>` styling.
- `script.js` — 36 original placeholder startup ideas (`RAW_IDEAS`), 10 emerging trends (`TRENDS_DATA`), 8 scored niches (`NICHES_DATA`), inline SVG concept thumbnails and 12-point sparkline generators, live search modal, right-side multi-facet filter drawer with live chip counts, sorting, 8-per-page pagination, `localStorage` persistence for saves/votes/hidden/ratings/projects, hash routing (`#idea/<slug>`), and in-page feedback confirmation.
- `img/preview.png` — rendered desktop preview screenshot for the theme registry.
- `theme.json` — metadata consumed by the static theme registry.

## Key Features

- **App Shell & Navigation**: Fixed left sidebar with brand mark, primary workspace items (`Home`, `Browse`, `Agents`, `My Stuff` with live saved counter, `About me` indicator), customizable `Projects` list with `+` creator, and utility footer links. Collapses into a slide-over drawer on smaller viewports.
- **Multi-Tab Browse**: Switch between `Ideas`, `Trends` (rank, sparkline, searches/mo, 12-month growth), `Niches` (rank, thumbnail, audience, `PAIN` / `OPPORTUNITY` / `REVENUE` gauges), and `For You`.
- **Search, Facet Filters & Votes**: Centered search modal with shortcut pills and popular-search cards (also triggered by pressing `/`), right-side filter drawer across `MARKET`, `TYPE`, `SCORES`, `BUILD DIFFICULTY`, `HIGHLIGHTS`, and `FOUNDER FIT`, Saved-only bookmark filter, and a Votes menu (`Interested`, `Not interested`, `Building`, `Hidden`).
- **Inline Briefs & Full Reports**: Clicking any idea title or chevron expands a 3-column brief (`THE PITCH`, `WHO IT'S FOR / THE GAP / WHY NOW`, `AT A GLANCE`) and highlights the title in green. Clicking **View full report** opens the `#idea/<slug>` long-form report with stat cards, demand bars, offer ladder, 90-day plan table, and interactive 1–5 star rating.

## Reusing and Customizing

All editable placeholder content lives at the top of `script.js`:

- `RAW_IDEAS`: array of idea objects (`slug`, `title`, `summary`, `market`, `type`, `opportunity`, `pain`, `searchVolume`, `searchNum`, `revenueRange`, `heat`, `sparkline`, `sparkColor`, `difficulty`, `highlights`, `founderFit`, `createdAt`, `popularity`, `baseSaves`, `baseRating`, `motif`, and `brief`).
- `TRENDS_DATA` and `NICHES_DATA`: datasets powering the `Trends` and `Niches` tabs.
- `FILTER_GROUPS`: facet categories and options displayed in the right-side filter panel.
- `STORAGE_KEY`: browser `localStorage` key (`idea-ledger-state-v1`) storing saved bookmarks, votes, hidden items, ratings, projects, and feedback notes.

Palette and typography tokens are defined as CSS custom properties at the top of `style.css` (`:root`), making it straightforward to re-skin accent colors, corner radii, or font stacks without touching any layout rules.
