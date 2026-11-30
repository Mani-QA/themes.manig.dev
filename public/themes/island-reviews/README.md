# Island Reviews

An original, self-contained local business directory and community review theme built with plain HTML, CSS, inline SVG artwork, and vanilla JavaScript. All assets, icons, and illustrated listing scenes are embedded locally with zero external dependencies or remote requests.

## Files

- `index.html` — semantic directory layout with sticky header, centered hero pill search, professional specialty cards, 10-category browse grid, city-driven top-rated listings section, curated best-of lists, newly added feed, three-step how-it-works section, footer disclaimer, and three native `<dialog>` modals.
- `style.css` — crisp white canvas (`#ffffff`), warm charcoal ink (`#1c1917`), muted stone secondary text (`#78716c`), primary orange accent (`#ea580c`), soft orange category icon tiles (`#fff7ed`), amber stars (`#f59e0b`), 16px form controls, tabular numerals, `@media (hover: hover)` scoped hover states, `overscroll-behavior: contain` modal scroll containment, and `prefers-reduced-motion` support.
- `script.js` — 24 fictional businesses across 6 island cities (`Colombo`, `Kandy`, `Galle`, `Negombo`, `Nuwara Eliya`, `Ella`) and 10 categories, inline SVG scene generator, live query/city/category filtering, three-way sorting (`Highest rated`, `Most reviewed`, `Newest`), interactive star distribution bars, keyboard-accessible 5-star rating pickers, and local review submission.
- `img/preview.png` — rendered desktop preview screenshot for the theme registry.
- `theme.json` — static metadata entry consumed by the theme registry.
- `DESIGN.md` — design system token specification and usage guidelines.

## Key Features

- **Hero & Header Search**: Filter all 24 listings by keyword, category, tag, or city, automatically scrolling to the listings section with a live result summary and one-click clear-filters control.
- **Trusted Professionals & Category Tiles**: Click any of the three professional cards (`Doctors`, `Lawyers`, `Tutors & tuition`) or 10 category tiles to filter listings instantly.
- **City-Driven Top-Rated Section**: Switch between island cities or all cities and sort by highest rated, most reviewed, or newest additions.
- **Listing Detail & Write-a-Review Dialogs**: Inspect each business's inline SVG scene, 5-star distribution bars, and community reviews, or submit a new review locally from either the listing detail sheet or the header button to update counts and averages immediately.
- **Best-of Lists & Newly Added**: Jump directly to curated `"Best <Category> in <City>"` pairings or open any of the 8 newest businesses.

## Reusing and Customizing

All editable directory records live at the top of `script.js`:

- `CITIES`: ordered array of island cities shown in the hero datalist, city selector, and footer.
- `CATEGORIES`: list of 10 category definitions with display names and inline SVG icons.
- `BUSINESSES`: array of listing records containing `id`, `name`, `category`, `city`, `rating`, `reviewCount`, `priceLevel`, `tags`, `addedDate`, `scene`, `summary`, and `reviews`.
- `BEST_OF_LISTS`: array of `{ category, city }` pairings rendered in the Best-of section.

Visual tokens live inside `:root` at the top of `style.css`. Adjust `--primary`, `--primary-tint`, `--text`, `--text-muted`, `--border`, or `--star` to re-skin the directory while keeping layout, accessibility, and contrast intact. Open `index.html` directly in any modern browser or host the folder as static files.
