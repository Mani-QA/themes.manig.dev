---
version: alpha
name: Polaroid Portfolio
description: "A warm dark editorial developer portfolio on a #181816 canvas pairing cream serif display headlines, coral (#f08a5d) handwritten and geometric accents, a 5-card interactive polaroid stack, colored-stage browser-mock project cards, expandable build notes and live mini-demos, and an oversized serif contact footer."
colors:
  bg: "#181816"
  bg-header: "rgba(24, 24, 22, 0.96)"
  surface: "#201f1d"
  surface-hover: "#272623"
  browser-bar: "#f5f2ea"
  browser-body: "#1c1c1a"
  text: "#f6f3ea"
  text-muted: "#b8b3a6"
  text-subtle: "#8c877b"
  accent: "#f08a5d"
  accent-soft: "rgba(240, 138, 93, 0.16)"
  border: "#2c2b28"
  border-panel: "#333330"
  polaroid-frame: "#f7f4ec"
  polaroid-ink: "#22211e"
  polaroid-muted: "#6c675d"
  stage-slate: "#33475c"
  stage-terracotta: "#6e4536"
  stage-brown: "#5d4633"
  stage-teal: "#2e4a42"
  stage-purple: "#44445e"
typography:
  hero-display:
    fontFamily: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, Cambria, "Times New Roman", serif'
    fontSize: 76px
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  section-heading:
    fontFamily: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, Cambria, "Times New Roman", serif'
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  project-title:
    fontFamily: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, Cambria, "Times New Roman", serif'
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  about-lead:
    fontFamily: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, Cambria, "Times New Roman", serif'
    fontSize: 28.8px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "-0.015em"
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  nav-link:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  mono-meta:
    fontFamily: 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace'
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
  hand-accent:
    fontFamily: '"Segoe Script", "Bradley Hand", "Brush Script MT", "Apple Chancery", "URW Chancery L", cursive'
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.15
rounded:
  polaroid: 4px
  sm: 8px
  panel: 12px
  card: 18px
  pill: 999px
spacing:
  xs: 8px
  sm: 12px
  md: 18px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  section: 96px
components:
  pill-button:
    backgroundColor: "{colors.text}"
    textColor: "{colors.bg}"
    rounded: "{rounded.pill}"
  polaroid-card:
    backgroundColor: "{colors.polaroid-frame}"
    textColor: "{colors.polaroid-ink}"
    rounded: "{rounded.polaroid}"
  work-stage:
    backgroundColor: "{colors.stage-slate}"
    rounded: "{rounded.card}"
  demo-panel:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border-panel}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
  build-accordion:
    borderColor: "{colors.border}"
    textColor: "{colors.text}"
  activity-bar:
    backgroundColor: "{colors.accent}"
    rounded: "3px"
---

# Polaroid Portfolio Design System

## Overview

Polaroid Portfolio is a warm, near-black editorial developer portfolio that balances structured case-study presentation with tactile personal touches. A dark charcoal-warm canvas (`#181816`) anchors high-contrast cream typography (`#f6f3ea`), muted color-blocked project stages, interactive polaroid snapshots, and coral (`#f08a5d`) visual punctuation across icons, underlines, charts, and calls to action.

## Colors

The palette avoids cold pure-black and harsh pure-white tones in favor of warm ink and paper hues:

- **Canvas & Surfaces**: Primary page background `#181816`, sticky translucent header `rgba(24, 24, 22, 0.96)`, interactive demo panels `#201f1d` (hover `#272623`), browser-mock chrome `#f5f2ea` over `#1c1c1a` bodies, and cream polaroid frames `#f7f4ec`.
- **Text & Ink**: Primary cream ink `#f6f3ea`, secondary body copy `#b8b3a6`, subtle monospace metadata `#8c877b`, dark polaroid ink `#22211e`, and polaroid caption metadata `#6c675d`.
- **Coral Accent**: Signature warm coral `#f08a5d` (with `rgba(240, 138, 93, 0.16)` soft surface tint) highlights the brand dot, sun icon, hand-drawn hero name underline, section asterisks, demo disclosure `+` marks, commit activity bars, footer `Say hello` script, email arrow, and `Copy email` action.
- **Project Stage Backdrops**: Five muted, low-saturation backdrops frame each project's browser preview—slate blue (`#33475c`), terracotta (`#6e4536`), warm brown (`#5d4633`), deep teal (`#2e4a42`), and slate purple (`#44445e`).
- **Structural Borders**: Subtle hairlines `#2c2b28` divide sections and accordions; interactive demo cards use `#333330` borders.

## Typography

Four system font stacks establish clear editorial hierarchy with zero external font requests:

- **Serif Display Stack**: `"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, Cambria, "Times New Roman", serif` powers the hero headline (`clamp(2.65rem, 6.2vw, 4.75rem)` with tight `-0.03em` tracking and italic name accent), section headings (`clamp(2rem, 4.2vw, 3rem)`), project titles (`clamp(1.65rem, 2.5vw, 2rem)`), About Me lead (`clamp(1.45rem, 2.5vw, 1.8rem)`), commit count, and viewport-scaled footer email (`clamp(1.85rem, 6.4vw, 5.2rem)`).
- **Humanist Sans Stack**: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` drives bold navigation links (`15px`), hero role copy, body paragraphs (`15.5px`–`16px` / `1.6`), buttons, accordion triggers, and photo captions.
- **Monospace Stack**: `ui-monospace, "SF Mono", SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace` frames the live IST clock, browser URL bars (`11px`), project category/year labels (`12px`), `Behind the build` specification keys, archive years, and commit chart date bounds.
- **Handwritten Script Stack**: `"Segoe Script", "Bradley Hand", "Brush Script MT", "Apple Chancery", "URW Chancery L", cursive` renders the `ar.` header/footer monogram, `Flip through` stack hint, polaroid captions, and rotated `-3deg` `Say hello` footer lead-in.

## Layout

- **Container & Spacing**: Every section aligns inside a centered `1120px` container with `24px` side padding on desktop and `20px` below `640px`.
- **Sticky Translucent Header**: `76px` desktop (`68px` mobile) sticky bar with `backdrop-filter: blur(14px)`, monogram left, bold sans links right (`Work`, `About`, `Contact ↗`), collapsing to a two-line hamburger button and full-width drawer below `640px`.
- **Hero Grid**: Two-column desktop split (`1.15fr / 0.85fr`, `48px` gap) placing the clock, headline, rotating copy, and CTA left and the five-card polaroid deck right. Below `900px`, the stack centers cleanly beneath the copy at a compact `236px`–`266px` width so tilted back cards never cause horizontal overflow.
- **Selected Work Grid**: Two equal columns (`gap: 52px 32px`) for the first four projects followed by a fifth showcase spanning `grid-column: 1 / -1`; stacks to a single column below `900px`.
- **About & Activity Strip**: Two-column editorial bio and framed talk illustration (`1fr / 1.02fr`) above a hairline-separated GitHub activity row (`0.36fr / 0.64fr`) containing a 30-column responsive CSS grid bar chart.
- **Outside Work Grid**: Asymmetric two-column media pair (`1.85fr / 1fr`, `28px` gap) pairing a wide landscape frame with a taller narrow clip card, stacking to one column below `900px`.

## Elevation & Depth

Depth is used selectively to reinforce physical metaphors while keeping editorial content flat:

- **Physical Polaroid Stack**: Stacked cream frames use layered ambient shadows (`0 18px 40px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.25)`) and staggered `z-index` rotations (`2.4deg`, `-6.5deg`, `8.2deg`, `-3.2deg`, `4.8deg`), lifting slightly on hover.
- **Inset Browser Stages**: Colored stage cards hold browser-mock frames flush to the bottom edge with a grounded shadow (`0 12px 32px rgba(0, 0, 0, 0.32)`).
- **Translucent Overlays**: The sticky header and circular clip play button use dark translucent surfaces with `backdrop-filter` blur; transient toast notifications float at `z-index: 60` with a soft drop shadow.

## Shapes

- **4px (`polaroid`)**: Crisp paper corners on the five polaroid frames (with `2px` inner photo corners).
- **8px (`sm`)**: Interactive demo inputs, code output panels, icon link hover frames, and internal build fact boxes.
- **12px (`panel`)**: Dark-surface demo accordion cards (`#201f1d` with `1px solid #333330`).
- **18px (`card`)**: Colored project stage backdrops, About Me talk frame, and Outside Work photo cards.
- **999px (`pill`)**: Hero `View my work` button, interactive filter chips, copy-email hover pill, and status toast.

## Components

- **Polaroid Deck**: Five stacked `<button>` cards with inline SVG scenes, handwritten captions, and `MM 'YY` + `0N / 05` monospace counters; activating the top card animates it off-stack to the back while announcing the new active card via an `aria-live="polite"` region.
- **Project Showcase Card**: Colored stage with browser-bar URL mock and bespoke CSS UI sketch, metadata line, serif heading with `↗`, 2–3 line description, underlined action links, a hairline `Behind the build` `<details>` accordion, and a dark-bordered interactive demo `<details>` card.
- **Interactive Demo Panels**: Five lightweight client-side widgets embedded inside project demo accordions—keyword search filter, CSS accent token previewer, English/transliterated archive switcher, four-city ownership cost comparator, and a live JSON-to-TypeScript interface converter.
- **30-Day Activity Bar Chart**: Thirty focusable `<button>` bars inside a 30-column grid rendering coral proportional bars for active days and `3px` muted dashes (`#3a3935`) for zero-commit days, updating an inline date/count readout on hover or focus.
- **Oversized Contact Footer**: Rotated coral `Say hello` script with curly SVG arrow, fluid serif email address that never overflows narrow screens, one-click `Copy email` clipboard button with feedback, wrapped social links, and a three-part copyright/back-to-top bar.

## Do's and Don'ts

- Do keep warm charcoal (`#181816`) and warm cream (`#f6f3ea`) paired with restrained coral (`#f08a5d`) accents so the page feels editorial rather than neon.
- Do use native `<details>` and `<summary>` elements (without headings inside `<summary>`) for `Behind the build`, demo rows, and `More projects (7)` so keyboard and find-in-page behaviors work reliably.
- Do keep all polaroid rotations, browser code blocks, and the oversized footer email constrained within `390px` viewports so horizontal scrolling never occurs.
- Do respect `prefers-reduced-motion: reduce` by disabling animations, smooth scroll, and card flip transitions.
- Don't load external fonts, external images, third-party CDN scripts, or external URLs anywhere in the theme.
- Don't overload project cards with extra badges or multi-accent gradients; let the single muted stage backdrop carry the color for each showcase.
