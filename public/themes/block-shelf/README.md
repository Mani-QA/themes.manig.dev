# Block Shelf

An original, self-contained storefront theme for a coding-agent UI component marketplace. Built with plain HTML, CSS, inline SVG artwork, and vanilla JavaScript with zero external URLs or dependencies.

## Files

- `index.html` — semantic landing and catalog structure featuring the full-width header bar with search pill, theme toggle, and mobile menu, centered hero with inline icon chips and placeholder sponsor row, three-step workflow section, interactive component catalog with slim inline statistics strip, quality-bar trust cards, four entry-surface cards, exclusive five-item FAQ accordion, closing band, disclaimer footer, and three native `<dialog>` modals (Connect your agent, Command palette, and Component detail).
- `style.css` — near-white canvas (`#fafafa`), pure black (`#000`) headings at weight 400 and muted (`#525252`) secondary copy, white cards with `#e2e2e2` borders, 16px radii, and soft shadows, brand gold accents (`#f5c922`, `#e6b800`, `#a67f00`), named type-scale roles, tabular numbers on counts, `@media (hover: hover)` hover scoping, `prefers-reduced-motion` support, modal `overscroll-behavior: contain`, responsive breakpoints, and styles for all 24 live CSS/SVG mini-previews.
- `script.js` — 24 fictional component entries across 8 categories (`Text effects`, `Cards`, `Buttons`, `Backgrounds`, `Navigation`, `Forms`, `Feedback`, `Data display`), live computed hero stats, search, category chips with counts, sorting (`downloads`, `rating`, `name`), `localStorage` saved bookmarks with a `Saved` toggle, `Cmd/Ctrl+K` command palette with keyboard navigation and card jump highlighting, detail dialog with snippet copy feedback, and progressive enhancement fallbacks.
- `img/preview.png` — rendered desktop preview screenshot for the theme registry.
- `theme.json` — theme metadata entry read by the registry builder.

## Key Features

- **Live CSS/SVG Mini-Previews**: Every catalog card renders a real CSS and inline SVG interface preview rather than static raster images.
- **Command Palette (`Cmd/Ctrl+K`)**: Press the keyboard shortcut or click the shortcut pill inside the search bar to filter blocks by name or category, navigate with arrow keys, and jump straight to the selected card.
- **Filtering, Sorting & Bookmarks**: Combine live text search, category filter chips with counts, three sort orders (`Most downloaded`, `Highest rated`, `Name`), and a `Saved` toggle persisted in `localStorage`.
- **Native Detail & Setup Dialogs**: Click any card to inspect a scaled preview, three-step review checklist (`Scanned`, `Rendered`, `Human checked`), copyable placeholder snippet with in-page confirmation, and licence note. Click `Connect your agent` to view the placeholder setup guide.
- **Exclusive FAQ Accordion**: Native `<details name="block-shelf-faq">` items open one at a time and remain fully keyboard operable.

## Reusing and Customizing

All editable catalog entries live at the top of `script.js`:

- `CATEGORIES`: ordered list of the 8 catalog categories rendered as filter chips.
- `COMPONENTS`: array of component records with `id`, `name`, `description`, `category`, `author`, `downloads`, `rating`, `reviewed`, `preview`, and `code`.
- `STORAGE_KEY`: `localStorage` key (`block-shelf-saved-v1`) storing saved component IDs.

Design tokens—including `--bg`, `--surface`, `--ink`, `--accent`, and named typography roles (`--text-display` through `--text-code`)—are defined in `:root` at the top of `style.css`. Update those custom properties to adapt the palette or scale without rewriting layout rules.
