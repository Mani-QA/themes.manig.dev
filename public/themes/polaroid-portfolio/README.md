# Polaroid Portfolio

Polaroid Portfolio is a warm, near-black editorial developer portfolio built with semantic HTML, CSS custom properties, inline SVG illustrations, and vanilla JavaScript. It pairs serif display typography and handwritten accents with an interactive tilted polaroid card stack, colored-stage project showcases, expandable build notes and live micro-demos, a 30-day commit bar chart, and an oversized contact footer.

## Files

- `index.html` — Complete page markup with sticky translucent header, mobile menu drawer, two-column hero with live clock and five-card polaroid stack, five Selected Work project cards (four in a 2-column grid plus a full-width fifth showcase), a seven-item More Projects accordion, About Me section with commit activity chart, asymmetric Outside Work cards, and the contact footer.
- `style.css` — Warm near-black design tokens (`#181816` canvas, `#f6f3ea` cream ink, `#f08a5d` coral accent), system font stacks approximating serif, humanist sans, monospace, and cursive script, responsive breakpoints at `900px` and `640px`, modern `<details>` disclosure transitions, and reduced-motion rules.
- `script.js` — Live `Asia/Kolkata` (IST) clock with time-of-day greeting, rotating hero one-liners, polaroid card deck cycling, five interactive project demo panels (vault search, token badge composer, bilingual field notes switcher, regional cost comparator, and live JSON-to-TypeScript converter), 30-day commit bar chart renderer, clip preview toggle, clipboard email copy, and mobile navigation menu.
- `theme.json` — Static theme registry metadata entry.
- `DESIGN.md` — Structured YAML design token specification and system documentation.
- `img/preview.png` — Desktop theme preview thumbnail.

## Features

- **Live Clock & Time-Aware Greeting**: Displays the current IST time alongside the location label and updates the hero greeting automatically (`Morning!`, `Afternoon!`, `Evening!`, `Late night!`).
- **Interactive Polaroid Stack**: Clicking or activating the tilted five-card polaroid deck animates the top card to the back of the stack while updating screen-reader status text.
- **Behind the Build & Live Mini-Demos**: Every Selected Work card pairs a `Behind the build` specification accordion (platform, access, problem, approach, trade-off) with a dark-panel interactive demo row that works entirely offline.
- **More Projects Archive**: A hairline-framed expandable drawer reveals seven additional compact project entries with one-line descriptions and years.
- **Commit Activity Chart & Contact Footer**: Generates 30 daily bars (107 commits total) with zero-commit dashes and interactive day tooltips, followed by a viewport-scaled email headline with one-click clipboard copy.

## Customizing

- **Persona & Copy**: Edit the monogram (`ar.`), hero name, role copy, About Me narrative, and `hello@example.com` contact string directly in `index.html` and the `EMAIL_ADDRESS` constant at the top of `script.js`.
- **Rotating One-Liners & Demos**: Update `ONE_LINERS`, `SLIPBOX_ITEMS`, `ATLAS_ENTRIES`, `WATT_CITIES`, `SCHEMA_PRESETS`, and `DAILY_COMMITS` in `script.js`.
- **Palette & Stage Colors**: Adjust the root custom properties in `style.css` (`--bg`, `--surface`, `--text`, `--accent`, and `--stage-*`) to retune the warm dark canvas and colored project backdrops.
