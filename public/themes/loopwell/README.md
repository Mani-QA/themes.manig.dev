# Loopwell

An original, self-contained product-agent landing page theme built with semantic HTML, CSS custom properties, inline SVG artwork and charts, and vanilla JavaScript with zero external URLs or dependencies.

## Files

- `index.html` — single long landing page (`#/`) structured across ten sections: sticky pill header, centered hero with four-step workflow, outlined `Loopwell` SVG wordmark with gradient orb and waitlist CTA, four-card Meet your Loops grid with inline SVG charts, interactive seven-example Make your own Loop switcher, three-step Proactive by default row, interactive mock GitHub PR review card, three-stage Learns from every loop timeline, three-surface Built to fit your workflow showcase (WebUI, Slack, CLI), three-group integrations stack, pale grey-to-mint gradient footer, native waitlist `<dialog>`, and native `popover="manual"` toast region.
- `style.css` — complete design token system in `:root` (`#f5f4f2` warm off-white page background, `#ffffff` 20px-radius cards, `#14161a` primary ink, `#4f46e5` indigo accent, `#ece9fb` lavender pills, `#1a9e54` positive metric green, lavender-blue-teal CTA gradient, pale grey-to-mint footer wash), responsive layouts (`390px` mobile to `1280px+` desktop) with zero horizontal overflow, `:focus-visible` outlines, `@media (hover: hover)` hover scoping, and `prefers-reduced-motion` support.
- `script.js` — single-route `#/` hash normalization, native modal waitlist form validation with `"You're on the list"` demo success state and light-dismiss fallback, seven-tab example switcher with roving keyboard navigation, interactive PR review actions (`Approve` and `Request changes`) with inline status updates and `"Review noted (demo)"` toast notifications, CLI copy buttons with clipboard fallback, and screen-reader announcements via `ariaNotify()` with ARIA live region fallback.
- `img/preview.png` — rendered `1280x720` desktop hero screenshot for the theme registry.
- `theme.json` — registry metadata consumed by the static registry builder.
- `DESIGN.md` — structured design system tokens and usage specification.

## Sections

1. **Header** — Sticky floating white pill header with two-dot black pill logo, `Loopwell` wordmark, and outlined `Experiment` badge.
2. **Hero** — Centered eyebrow (`FIND WHAT MOVES THE NEEDLE`), display headline (`Loop until it does.`), four-step workflow list, large outlined white `Loopwell` SVG wordmark housing a multicoloured orb inside the second `o`, and gradient `Join the waitlist` pill CTA opening the local demo modal.
3. **Meet your Loops** — Four-column desktop / stacked mobile loop cards (`Security`, `Latency`, `Accessibility`, `Pick your own loop`) with inline SVG charts, model tags, and metric chips.
4. **Make your own Loop** — Seven selectable loop examples (`Cut support tickets` default through `Ship community asks`) swapping evidence panels, proposed fixes, PR/merged status lines, and weekly outcome metrics.
5. **Proactive by default** — Three-stage cards covering Proactive Inspection, Implement Solution, and Monitor Progress.
6. **Pull Request Review** — Interactive mock pull request card with diff preview, status indicator, and `Approve` / `Request changes` controls.
7. **Learns from every loop** — Three-step connected timeline illustrating Run 1, Reflect, and Run 2 goal completion.
8. **Built to fit your workflow** — WebUI mini-dashboard, Slack `#loop-digest` channel preview, and four-step CLI panel with per-line copy actions.
9. **Whole-stack integrations** — Text-only wordmark chips across Code & Coding Agents, Analytics & Web Standards, and Errors, Support & Docs, plus `+200 INTEGRATIONS`.
10. **Footer** — Pale grey-to-mint gradient footer with brand lockup, Loopwell Labs attribution, Community links, and Legal links.

## Customizing

All seven example scenarios live in the `EXAMPLES` array at the top of `script.js`. Palette colors, radii, elevation shadows, spacing, and typography tokens live in `:root` at the top of `style.css`.
