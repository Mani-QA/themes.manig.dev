# Builder Directory

Builder Directory is a self-contained static directory and maker profile showcase built with semantic HTML, CSS custom properties, inline SVG iconography and avatars, and vanilla JavaScript. Every profile, avatar, heatmap, and post is generated locally with deterministic placeholder data and zero external assets.

## Files

- `index.html` — Application shell with sticky top header, directory toolbar (search, filter popover, sort select, and Feed/Cards toggle), hash-routed profile container, five-column footer, native `<dialog>` modals for Log in / Start free and info topics, and an accessible live toast region.
- `style.css` — Crisp white surface tokens (`#ffffff`, `#0b0c10`, `#6e7078`, `rgba(11, 12, 16, 0.10)`), level ribbon palettes (`LVL 2`–`LVL 5`), responsive 3-column desktop / 2-column tablet / 1-column mobile card grid, Feed row overrides, profile overview and heatmap styles, and reduced-motion rules.
- `script.js` — Deterministic 64-builder generator, local geometric SVG avatar renderer, live search across names/handles/bios/tags, level and joined-month filtering, four sort modes, Cards/Feed persistence via `localStorage`, incremental `Load more` pagination, and `#/builder/<handle>` profile routing.
- `img/preview.png` — Desktop rendered preview screenshot of the directory grid.
- `theme.json` — Portfolio registry metadata record.
- `DESIGN.md` — Structured design token specification and layout guidelines.

## Views & Features

- **Directory (`#/`)**: Displays 64 fictional builders starting with `64 builders · Showing 1–20` and a `Load more` button revealing 20 builders at a time. Each card shows a monospace joined month, diagonal corner level ribbon (`LVL 5 Pioneer`, `LVL 4 Architect`, `LVL 3 Crafter`, `LVL 2 Explorer`), 56px local SVG avatar, name, monospace handle, two-line bio, hairline divider, and Following/Followers counts.
- **Search, Filters, Sort & Layout**: Live search filters by name, handle, bio, role, location, and tags. The `Filters` popover filters by level checkboxes (`LVL 2`–`LVL 5`) and joined month. Sort options include `Trending (this week)`, `Most followers`, `Newest joined`, and `Name A–Z`. `Cards` renders a 3-column grid; `Feed` renders single-column wide rows. Filters, sort, and view mode persist in `localStorage`.
- **Builder Profile (`#/builder/<handle>`)**: Includes a Back button, `Builder` and `Posts` primary tabs (with post count badge), `Overview` / `Details` / `Work` / `Stack` sub-tab pills, hero header with 88px avatar, bookmark and copy-link icon actions, bio with interactive tag links, joined date, follow stats, location pill, social preview button, "What I'm looking for" list with full-width Contact button (triggers a demo toast), 2×2 metrics grid, and an accessible 16-week activity heatmap. The `Posts` tab lists three build-log posts per builder with local upvote toggles.
- **Dialogs & Footer**: Header `Log in` and `Start free` buttons open a native `<dialog>` with mode switching, Escape dismissal, and demo feedback. Footer columns (`Tools`, `Features`, `About`, `Legal`, `Compare`) use local hash routes to display concise modal notes.

## Customizing

Edit color, radius, typography, and heatmap tokens in `:root` at the top of `style.css`. Adjust the name pools, archetypes, level definitions, and month cohorts at the top of `script.js`. Open `index.html` directly in a browser or serve the directory as static files.
