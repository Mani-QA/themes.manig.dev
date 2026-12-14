# Signal Ledger

Signal Ledger is a self-contained editorial broadsheet and weekly technology newsletter theme built with semantic HTML, CSS custom properties, inline SVG marks, and vanilla JavaScript. Designed around warm newsprint paper (`#f2efe8`), deep charcoal-navy ink (`#10141d`), and editorial vermilion accents (`#c8361f`), it requires zero external fonts, scripts, or images.

## Files

- `index.html` — Complete editorial issue layout: top navigation bar with previous-edition pill, centered geometric folded-S monogram masthead, hairline weekly synthesis bar, `2fr / 1fr` hero with CSS starfield horizon visual and "The Week in 60 Seconds" Top 7 panel, five numbered Ranked Picks with native `<details>` briefing notes, Latest Daily Edition grid, Explore cards, Earlier Daily Editions list, validated newsletter form, and multi-column footer.
- `style.css` — Light broadsheet and dark reading palettes wired through `<meta name="color-scheme">` and CSS custom properties, system serif (`"Newsreader", "Iowan Old Style", Georgia, serif`) and `system-ui` stacks, layered CSS radial-gradient starfield visual, `:user-invalid` form validation states, responsive rules down to `390px`, and `prefers-reduced-motion` safeguards.
- `script.js` — Two-state light/dark theme toggle with `localStorage` persistence and cross-tab sync, share and RSS clipboard actions with visual/screen-reader feedback, interactive Top 7 hover/active states, smooth anchor scrolling with brief target highlights, and accessible newsletter validation with static demo subscribe confirmation.
- `theme.json` — Theme registry metadata entry.
- `DESIGN.md` — YAML design token specification and system documentation.
- `img/preview.png` — Desktop theme preview capture.

## Features

- **Broadsheet Masthead & Weekly Bar**: Centered folded-S geometric monogram, large serif nameplate, italic tagline, and hairline-bounded weekly synthesis strip that wraps cleanly on mobile.
- **2fr / 1fr Hero & 60-Second Briefing**: Pairs a 76px tight-leading serif headline and pure-CSS deep-navy starfield "Aurora" visual with a thick-bordered "The Week in 60 Seconds" Top 7 ranked list.
- **Sourced Ranked Picks & Daily Edition**: Five numbered story cards with green `Confirmed` status pills and inline expandable briefing drawers, followed by a six-card daily edition band and backlist rows.
- **Dark Reading Mode & Validated Signup**: Instant palette switching via the header moon/sun toggle and interactive email validation with inline error and confirmation states.
