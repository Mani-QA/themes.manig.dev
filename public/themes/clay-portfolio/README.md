# Clay Portfolio

An original, self-contained full-stack developer portfolio theme built with plain HTML, CSS shapes, inline SVG, and vanilla JavaScript. It combines a warm cream canvas, sculpted clay-style isometric artwork, a dark navy scroll-driven blueprint about section, hash-routed project case studies, and an English/Spanish UI switcher with zero external assets or dependencies.

## Structure

- `index.html` — semantic single-page layout including the brief CSS cube loading overlay, fixed segmented top bar, full-viewport hero with CSS/SVG isometric desk scene, sticky scroll-driven dark navy About blueprint stage, Projects grid mount, hash-routed Project Detail view, Contact section with five circular SVG social links and central clay mailbox scene, and Footer controls.
- `style.css` — self-contained stylesheet using system font stacks only, warm cream and dark navy color palettes, claymorphic inset/outer shadow tokens, responsive phone-first layout, and `prefers-reduced-motion` safeguards.
- `script.js` — centralized `TRANSLATIONS` and `PROJECTS` datasets, loader dismissal, `requestAnimationFrame`-throttled scroll tracking (topbar logo reveal, active nav pill colors, `000`–`100` About scan counter, and threshold-based HUD panel reveals), `#project/<slug>` hash router with back/next navigation, visual-only sound icon toggle, EN/ES language switcher, and smooth back-to-top scrolling.
- `img/preview.png` — rendered `1280x800` desktop preview screenshot for the static themes portfolio.
- `theme.json` — registry metadata read by `scripts/build-registry.mjs`.

## Replacing Placeholder Data

1. **Persona, Hero, About, and Footer Copy (`index.html` & `script.js`)**
   - Update the hero display heading (`MATEO` / `SOLAR`), location, skills rows, email address (`hello@mateosolar.example`), and copyright name in `index.html`.
   - Edit both `TRANSLATIONS.en` and `TRANSLATIONS.es` at the top of `script.js` to keep English and Spanish labels synchronized.

2. **Projects & Case Studies (`script.js`)**
   - Modify the `PROJECTS` array near the top of `script.js`. Each project object supports:
     - `slug`: lowercase kebab-case identifier used for `#project/<slug>` hash routes.
     - `indexLabel`: counter displayed in the detail header (e.g., `"01 / 04"`).
     - `title`, `tag`, `summary`: card and detail headings.
     - `role`, `tools`, `year`: metadata row fields in the detail view.
     - `coverClass` and `heroSvg`: card and hero cover background class plus inline SVG artwork.
     - `paragraphs`: two-element array of narrative paragraphs.
     - `secondBg` and `secondSvg`: background gradient and inline SVG for the secondary detail visual block.

3. **Social Links (`index.html`)**
   - Replace the placeholder `href` attributes on the five `.social-circle` links inside `#contact` with real profile URLs or contact URIs, and remove `data-placeholder-link="true"` once wired to live destinations.

4. **Visual Tokens (`style.css`)**
   - Adjust colors, clay shadow depths, border radii, and font stacks inside `:root` at the top of `style.css`.
