# Vellum Literary Archive

A self-contained static theme for classical literature archives, bilingual reading rooms, and digital humanities editions. All entries, poems, glosses, and editorial notes are original placeholder data ready to replace with your own corpus.

## Files

- `index.html` — semantic HTML shell for all four views (`Home`, `Collections`, `Work Index`, and `Poem Reader`).
- `style.css` — full design system with light/dark `color-scheme` support, responsive popover navigation, timeline, tables, and reader panels. No external fonts or CDNs.
- `script.js` — placeholder `ARCHIVE_DATA` corpus, hash router, live search/status filtering, work index rendering, poem reader navigation, and theme persistence.
- `img/preview.png` — preview screenshot used by the themes portfolio.
- `theme.json` — metadata consumed by `scripts/build-registry.mjs`.

## Views & Navigation

Hash routing switches views in place without page reloads:

- `#home` — hero search, archive stats, curated anthologies, quote band, seven-era timeline, and cultural notes.
- `#collections` (or `#collections/<era-id>`) — filterable catalogue grouped by era and subcollection.
- `#work/<work-id>` — work metadata banner, section filter, and verse index table.
- `#reader/<work-id>/<poem-no>` — parallel-text reader with original script, transliteration, phrase meanings, translation status, commentary, and next/previous navigation.

## Replacing Placeholder Content

All sample content lives in the `ARCHIVE_DATA` object near the top of `script.js`:

- `ARCHIVE_DATA.featuredCollections`: six featured anthology cards on the home view.
- `ARCHIVE_DATA.eras`: seven eras with `id`, `name`, `dates`, `nativeLabel`, `totalWorks`, and `subcollections`.
- `ARCHIVE_DATA.poemsByWork`: detailed poem entries keyed by work `id` (works without entries automatically receive generated fallback poems).

Keep work `id` values unique and stable, as catalogue links, work indices, and poem reader routes all key off them.
