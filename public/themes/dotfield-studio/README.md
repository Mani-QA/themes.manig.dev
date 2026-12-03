# Dotfield Studio

Dotfield Studio is a self-contained dot-matrix motion showcase, documentation shell, and interactive canvas playground built with plain HTML, CSS custom properties, inline SVG icons, and vanilla JavaScript. All patterns are rendered locally on HTML5 2D canvases with zero external assets or dependencies.

## Files

- `index.html` — single-page application shell with sticky dot-grid header, centered pill navigation, mobile drawer, FOUC-free theme initializer, multi-column footer, and accessible status toast region.
- `style.css` — warm off-white light tokens (`#fcfcfb`, `#ffffff`, `#f4f4f1`, `#e7e7e2`), full dark theme overrides, masonry gallery, uniform examples grid, three-column docs/engine shell, three-pane playground layout, and reduced-motion rules.
- `script.js` — procedural 24-pattern dot-matrix canvas engine, five-route hash router (`#/`, `#/examples`, `#/docs`, `#/engine`, `#/playground`), interactive Playground inspector with `localStorage` persistence, filterable Examples catalog, Docs/Engine interactive shells, and accessible FAQ accordion.
- `img/preview.png` — desktop screenshot preview of the rendered Dotfield Studio home page.
- `theme.json` — portfolio registry metadata record.
- `DESIGN.md` — structured design token specification and visual guidelines.

## Views & Features

- **Home (`#/`)**: Flat light-gray announcement pill, light-weight (`300`) `53px` display headline, side-by-side primary/secondary pill CTAs, 8 varied-fill square render-profile icon buttons, 21-card staggered 3-column masonry gallery using muted frames around white preview panels, Questions accordion (first item open by default), and 5-column footer.
- **Examples (`#/examples`)**: Segmented category filters (`All`, `Loaders`, `Progress`, `Results`, `Effects`, `Simulations`) with live monospace count, 24 uniform muted-frame pattern cards with inset white previews, direct Playground launch via sliders button, and white pill one-click declarative preset copy with feedback.
- **Docs (`#/docs`)**: Full-height viewport documentation shell replacing the marketing header, with the Dotfield Studio brand at the top of the full-height left sidebar, a sticky top bar spanning only over the article/right area (sidebar toggle, breadcrumb trail, and single theme toggle), center article with Copy Page action, gray callout with inner white monospace preset block, previous/next pagination, and right "On this page" rail.
- **Engine (`#/engine`)**: Shared full-height documentation shell featuring a live Preview/Code tabbed panel with a Replay button, numbered frame evaluation steps, inline code styling, and parameter/renderer reference tables.
- **Playground (`#/playground`)**: Three-pane desktop studio with Playground-only header actions (`Import`, `Share link`, `Export`), searchable pattern picker and 3-column thumbnail grid, stage toolbar (Play/Pause, Replay, Page/Dark/Light background switcher, zoom stepper), floating stage `Active` and renderer/dot-count chips with centered bottom metadata, time-labeled timeline scrubber (`0.00s` / `4.00s`) and Loop toggle, bottom Preset/Notes/Share output tabs with Copy, and five right-hand Inspector cards (`Layout`, `Dots`, `Color`, `Motion`, `Renderer`) plus Reset. On mobile, a horizontal pattern-name strip and the stage render first above the fold ahead of the full pattern picker and inspector.
- **Theme & Persistence**: Light/dark toggle synced to `<meta name="color-scheme">` and persisted in `localStorage` (`dotfield-studio-theme-v1`), alongside saved Playground settings (`dotfield-studio-playground-v1`).

## Customizing

Pattern definitions live in the `PATTERNS` array at the top of `script.js`, and all color, spacing, radius, and typography tokens live in `:root` at the top of `style.css`. Open `index.html` directly in a browser or serve the directory as static files.
