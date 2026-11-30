# Concept Atlas

An original, self-contained interactive documentation and courseware theme built with plain HTML, CSS, inline SVG diagrams, and vanilla JavaScript with zero external URLs or third-party dependencies.

## Files

- `index.html` — semantic single-page structure containing the centered document-style home overview (`#/`), the three-column lesson workspace (`#/lesson/<id>`) with sticky top bar, breadcrumb trail, searchable `Course` sidebar, near-black animated SVG scene stage with latency/cost overlay chips, tabbed explain panel, and two native `<dialog>` modals (Prompt Playground and Completion Tracker).
- `style.css` — design tokens in `:root` (`#f4f8fc` page canvas, `#13202f` body ink, `#0f172a` heading navy, `#2563eb` primary blue, `#64748b` muted ink, `#e2e8f0` card borders, `16px` card radius, lavender Key Idea card tokens, and track pastel badge tokens), a dark-theme token override scoped to `.lesson-view[data-theme="dark"]` and dialogs, `@media (hover: hover)` hover scoping, `@media (prefers-reduced-motion: no-preference)` opt-in diagram motion, tabular numerals on progress and telemetry readouts, `16px` form inputs, visible `:focus-visible` outlines, and responsive stacking with a collapsible mobile sidebar drawer.
- `script.js` — hash router (`#/` and `#/lesson/<id>`), full original placeholder curriculum (`COURSE_DATA` with 4 tracks, 13 named modules, and 36 lessons of 5 scenes each), live sidebar title filtering and module expand/collapse controls, keyboard-operable scene timeline and stepper with 3-second auto-advance Play/Pause, `aria-live` scene announcements, `localStorage` persistence under `concept-atlas-progress-v1`, local simulated token counter in the Playground dialog, and completion percentage tracking in the Certificate dialog.
- `img/preview.png` — rendered desktop preview screenshot for the theme registry.
- `theme.json` — metadata entry read by the static registry builder.

## Key Features

- **Home Overview & Deep Links**: Displays the `Concept Atlas presents` header, intro copy, inline `Start learning · Course outline` links, muted lesson progress count, and all 4 tracks as plain document sections with `Module NN · Name` headings and 36 clickable lesson summaries that display completion checkmarks as you finish lessons.
- **Three-Column Interactive Lesson Workspace**: Pairs a collapsible searchable `Course` sidebar, a center stage with changing per-scene `INPUT TOKENS` / `OUTPUT TOKENS` stat boxes plus a near-black animated SVG Prompt/Model/Tools diagram with `LATENCY` and `COST / CALL` overlay chips, beige scene label chips, and a right-hand panel with `Explain` and `Scenes · 5` tabs, a lavender Key Idea callout, and 4 numbered learning outcomes.
- **Accessible Controls & Motion Sensitivity**: Native buttons, inputs, tabs, and `<dialog>` modals with light-dismiss fallback, visible focus rings, keyboard arrow navigation on the scene timeline and tablist, polite live-region scene announcements, and static SVG diagram states when reduced motion is preferred.
- **Local Persistence & Dark Lesson Appearance**: Saves completed lessons, last visited lesson and scene, and light/dark lesson appearance inside `localStorage` key `concept-atlas-progress-v1`.

## Reusing and Customizing

All editable curriculum content lives in `COURSE_DATA` near the top of `script.js`:

- **Tracks & Modules**: Edit track titles, module codes (`M01` through `M13`), and module names to adapt the outline to any documentation domain.
- **Lessons & Scenes**: Each lesson uses `buildLesson(...)` with `id`, `title`, `summary`, `minutes`, `level`, `outcomes` (4 items), and 5 `scenes` (`label`, `heading`, `explanation`, `keyIdea`, `diagramVariant`, `tokens`, `latency`, and `caption`).
- **Diagram Variants**: Five built-in SVG states (`prompt-ingest`, `model-reason`, `tool-dispatch`, `tool-return`, and `final-synthesis`) map cleanly to node highlights, token motion paths, and status captions defined in `DIAGRAM_META` and `style.css`.
- **Palette & Typography**: Update CSS custom properties inside `:root` and `.lesson-view[data-theme="dark"]` at the top of `style.css` to reskin both light and dark views without touching component rules.
