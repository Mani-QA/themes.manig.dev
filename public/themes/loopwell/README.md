# Loopwell

An original, self-contained product-agent landing page theme built with semantic HTML, CSS custom properties, inline SVG artwork and charts, and vanilla JavaScript with zero external URLs or dependencies.

## Files

- `index.html` — single long landing page (`#/`) structured across ten sections: plain centred header row, centered hero (eyebrow, H1, waitlist CTA, subhead, four-step workflow list, and huge viewport-overflowing hollow `Loopwell` SVG wordmark with gradient orb), Meet your Loops wide-plus-three grid with inline SVG charts, horizontal scroll-snap Make your own Loop seven-card carousel, three alternating single grey feature bands (Proactive steps, interactive mock PR review, and Learns entries), three mock-on-top Built to fit your workflow cards (WebUI, Slack, CLI), three separate grey integration group cards plus a 20-name text-only wordmark strip and `+200 INTEGRATIONS`, pale grey-to-mint gradient footer with huge `Loopwell` display wordmark, native waitlist `<dialog>`, and native `popover="manual"` toast region.
- `style.css` — complete design token system in `:root` (`#f5f4f2` warm off-white page background, `#ffffff` cards, `#ebeae6` warm grey feature bands and integration cards, `#14161a` primary ink, `#4f46e5` indigo accent, `#ece9fb` lavender pills, `#1a9e54` positive metric green, lavender-blue-teal CTA gradient, pale grey-to-mint footer wash), responsive layouts (`390px` mobile to `1280px` and `1920px` desktop) with zero horizontal overflow, `:focus-visible` outlines, `@media (hover: hover)` hover scoping, and `prefers-reduced-motion` support.
- `script.js` — single-route `#/` hash normalization, native modal waitlist form validation with `"You're on the list"` demo success state and light-dismiss fallback, accessible horizontal scroll-snap carousel controller (prev/next buttons, marker buttons, keyboard ArrowLeft/ArrowRight/Home/End navigation, `scrollend` with debounced fallback, and polite status announcements), interactive PR review actions (`Approve` and `Request changes`) with inline status updates and `"Review noted (demo)"` toast notifications, CLI copy buttons with clipboard fallback, and screen-reader announcements via `ariaNotify()` with ARIA live region fallback.
- `img/preview.png` — rendered `1280x720` desktop hero screenshot for the theme registry.
- `theme.json` — registry metadata consumed by the static registry builder.
- `DESIGN.md` — structured design system tokens and usage specification.

## Sections

1. **Header** — Plain centred header row with two-dot black pill logo, `Loopwell` wordmark, and outlined `Experiment` badge.
2. **Hero** — Centered eyebrow (`FIND WHAT MOVES THE NEEDLE`), display headline (`Loop until it does.`), gradient `Join the waitlist` pill CTA opening the local demo modal, subhead, four-step workflow list, and huge hollow outlined `Loopwell` SVG wordmark overflowing and clipped cleanly at viewport edges with a multicoloured orb inside the second `o`.
3. **Meet your Loops** — One full-width horizontal top card (`Security`) above three equal cards (`Latency`, `Accessibility`, `Pick your own loop`) with inline SVG charts, model tags, and metric chips.
4. **Make your own Loop** — Horizontally scrollable scroll-snap carousel of all seven complete example cards (`Cut support tickets` through `Ship community asks`) with prev/next arrows, keyboard support, markers, evidence panels, proposed fixes, PR/merged status lines, and weekly outcome metrics.
5. **Proactive by default** — Single wide grey rounded card (copy left, three proactive inspection/implementation/monitoring steps listed inside on the right).
6. **Pull Request Review** — Single wide grey rounded card (interactive mock pull request card left with diff preview and `Approve` / `Request changes` controls, section copy right).
7. **Learns from every loop** — Single wide grey rounded card (copy left, three clean Run 1 / Reflect / Run 2 entries listed inside on the right).
8. **Built to fit your workflow** — Three cards with mock panels on top (WebUI mini-dashboard, Slack `#loop-digest` channel preview, and four-step CLI panel with per-line copy actions) and headings below.
9. **Whole-stack integrations** — Three separate grey category cards (`CODE & CODING AGENTS`, `ANALYTICS & WEB STANDARDS`, `ERRORS, SUPPORT & DOCS`), a 20-item text-only fictional wordmark strip below, and `+200 INTEGRATIONS`.
10. **Footer** — Pale grey-to-mint gradient footer with brand lockup, Loopwell Labs attribution, Community and Legal link groups, and a huge `Loopwell` display wordmark spanning the width.

## Customizing

Palette colors, radii, elevation shadows, spacing, and typography tokens live in `:root` at the top of `style.css`. All seven carousel example cards live directly in `index.html` inside `#example-carousel-track`.
