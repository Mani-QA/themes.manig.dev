# Sketchbook UI

An original, self-contained hand-drawn documentation theme for a UI component library. It pairs a mint dot-grid desk canvas with cream paper sheets, irregular ink outlines, pure CSS washi tape and wire paperclip accents, native interactive controls, hash-routed pages, modal search, and live display preferences.

## Structure

- `index.html` — semantic documentation shell with sticky top bar, collapsible left sidebar (slide-over drawer on mobile), hash-routed main stage, native Search and Display Settings `<dialog>` modals, and a live toast region.
- `style.css` — self-contained visual system using system font stacks only, mint desk background, cream paper sheets, 2px ink borders with hand-drawn radii, hard offset shadows, orange/yellow/green/blue accents, CSS tape/paperclip shapes, and live `data-density` / `data-motion` custom property overrides.
- `script.js` — centralized placeholder data, sidebar builder with live category counts, hash router (`#home`, `#components`, `#blocks`, `#foundations`, `#playground`, `#changelog`, and `#component/<slug>`), interactive native demos, clipboard copy helper, search filter, and display setting persistence.
- `img/preview.png` — rendered desktop preview screenshot for the themes portfolio.
- `theme.json` — registry metadata read by the static portfolio index.

## Replacing Placeholder Data

All editable placeholder datasets live near the top of `script.js`:

- `SITE_STATS`: four numeric callouts displayed in the home stats band.
- `WHY_FEATURES`: four principle cards rendered in the "Why Sketchbook UI" section.
- `HOW_STEPS`: three onboarding steps with short original usage snippets and copy buttons.
- `COMPONENT_CATEGORIES` and `COMPONENTS`: expandable sidebar categories and component entries. Each component object includes:
  - `slug`: kebab-case identifier used for `#component/<slug>` hash routes.
  - `name` and `category`: display heading and sidebar group label.
  - `summary`: concise one-sentence component description.
  - `props`: array of `{ name, type, def, desc }` rows rendered in the detail view table.
  - `snippet`: short usage markup displayed in the copyable code panel.
- `BLOCKS_DATA`: reusable page-block cards shown on `#blocks`.
- `FOUNDATIONS_SWATCHES`: color token swatches rendered on `#foundations`.
- `CHART_SERIES`, `CALENDAR_MONTHS`, and `INITIAL_CHAT`: local datasets powering the interactive bar chart/table, calendar month switcher, and studio chat demos.
- `CHANGELOG_ENTRIES`: versioned release notes rendered on `#changelog`.

To customize colors, ink thickness, or spacing, edit the CSS custom properties in `:root`, `html[data-density="compact"]`, and `html[data-motion="reduced"]` at the top of `style.css`.
