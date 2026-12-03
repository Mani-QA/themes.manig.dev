# Guide 101

Guide 101 is a self-contained editorial guide directory theme built with plain HTML, CSS custom properties, inline SVG marks, and vanilla JavaScript. It pairs a serene parchment hero and alternating full-width level bands (`#f5f4ed`, `#f1e4d3`, `#f5f4ed`, and `#141413`) with editorial serif display typography, clean system sans body copy, pill-shaped level and reading-time chips, and native modal dialogs for reading starter steps.

## Files

- `index.html` — semantic page shell containing the scroll-revealed fixed top bar, centered hero with original coral asterisk mark, four full-width level sections (`Level 1:` through `Level 4:`), a native `<dialog>` element for guide details.
- `style.css` — warm editorial color tokens, system serif and sans font stacks, responsive 3/2/1-column guide card grids, dark-band Level 4 cards with light chip tones, `@media (hover: hover)` scoped card elevation and arrow reveal, visible `:focus-visible` outlines, top-layer `<dialog>` scroll containment, and `prefers-reduced-motion` support.
- `script.js` — 24 original placeholder AI assistant playbooks (six per level with reading times from 5 to 12 minutes), DOM card rendering, `IntersectionObserver`-driven fixed top bar visibility, native modal dialog management with light-dismiss fallback, and `localStorage` save-toggle persistence (`guide-101-saved-v1`).
- `img/preview.png` — 1280x720 desktop preview screenshot showing the hero and first level band.
- `theme.json` — metadata record consumed by the portfolio registry.
- `DESIGN.md` — structured design token specification and usage guidelines.

## Features

- **Uncluttered Initial View**: Opens directly onto the centered coral asterisk mark, `72px` serif display title, concise subheading with two emphasized words, and four full-width progressive level bands with zero top header clutter, search bars, or filter stacks.
- **Scroll-Revealed Top Bar**: Once the reader scrolls past the hero, a translucent parchment top bar glides into view displaying the centered serif `"Guide 101"` wordmark linking smoothly back to the top.
- **Four Progressive Bands**: Alternates parchment (`Level 1`), warm peach (`Level 2`), parchment (`Level 3`), and near-black obsidian (`Level 4`) with dark charcoal cards and light rose, cream, and peach pills.
- **Accessible Guide Dialogs**: Every card is a keyboard-accessible `<button>` that opens a native `<dialog>` (`showModal()`, `closedby="any"`) displaying the guide's level and duration chips, serif title, short summary, three numbered starter steps, and a persistent `Save guide` / `Saved` toggle inside the dialog only.

## Customizing

All 24 guides live in the `GUIDES` array at the top of `script.js`, where each record defines `id`, `level`, `title`, `description`, `minutes`, `summary`, and `steps`. Surface bands, chip tones, typography stacks, spacing, and corner radii are configured in `:root` at the top of `style.css`. Open `index.html` directly in a browser or serve the folder as static files.
