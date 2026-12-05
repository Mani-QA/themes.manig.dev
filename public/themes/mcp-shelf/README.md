# MCP Shelf

MCP Shelf is a self-contained marketplace directory theme for browsing Model Context Protocol servers and ready-to-paste AI app configuration snippets. Built with semantic HTML, CSS custom properties, inline SVG marks, and vanilla JavaScript, it pairs a pure white full-width canvas (`#ffffff`) and warm orange brand accent (`#f06423`) with light-gray search and segmented filter controls, a 3-column hairline-divided server grid, and hash-routed detail pages.

## Files

- `index.html` — semantic shell with the 57px top header, orange asterisk brand mark, desktop navigation links, full-width directory view (`Popular MCP servers` and `All MCP servers`), detail view container, footer, and a local submission preview `<dialog>`.
- `style.css` — design tokens in `:root`, full-width responsive 3/2/1-column server grid, rounded `#f4f4f6` toolbar controls, two-column detail layout with a 300px metadata rail, `@media (hover: hover)` scoped pointer interactions, visible `:focus-visible` outlines, and `prefers-reduced-motion` support.
- `script.js` — 24 invented MCP servers with custom inline SVG glyphs, live search across name/description/publisher, segmented filters (`All`, `Remote`, `Runs locally`, `No key needed`), hash router (`#/` and `#/server/<slug>`) preserving list state on return, multi-app configuration tabs (`Claude Code`, `Cursor`, `Claude Desktop`, `VS Code`, `Codex`, `Windsurf`) with keyboard arrow navigation, and clipboard copy with fallback feedback.
- `img/preview.png` — rendered desktop preview image for the theme registry.
- `theme.json` — metadata entry consumed by the portfolio registry.
- `DESIGN.md` — structured design token specification and usage guidelines.

## Views and Features

- **Marketplace Home (`#/`)**: Full-width header with orange asterisk logo mark and desktop navigation (`Servers`, `Remote`, `No key needed`, `Submit`), H1 title (`MCP Marketplace`), one-line registry subheading, toolbar with 380px search field and 4-segment filter pill track, `Popular MCP servers` section (first 9 entries), and `All MCP servers` section (all 24 entries) with live updating counts and an empty state reset panel.
- **Server Detail (`#/server/<slug>`)**: Breadcrumb trail (`MCP servers / Name`), 64px icon tile header with Share link copy and black `Install` jump button, two-column desktop layout (main content and 300px right rail), summary metadata panel with copyable server URL, bordered multi-app configuration card with 6 app tabs and one-click `Copy`, structured `Tools` list, `Questions about <Name>` FAQ list, and right-rail publisher, runtime, authorization, and version details.
- **Submit Preview Dialog**: Accessible native `<dialog>` accessible from the desktop `Submit` navigation control to preview server manifest entry locally.

## Customizing

All 24 servers, inline SVG glyphs, and per-app configuration templates live at the top of `script.js` inside `APP_TABS`, `GLYPHS`, and `SERVERS`. Visual tokens for colors, radii, spacing, shadows, and typography live in `:root` at the top of `style.css`. Open `index.html` directly in a browser or serve the directory as static files.
