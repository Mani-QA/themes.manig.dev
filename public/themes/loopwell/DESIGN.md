---
version: alpha
name: Loopwell
description: "A self-contained product-agent landing page featuring a sticky floating pill header, outlined geometric wordmark with gradient orb, four-card SVG metric loops, interactive seven-example switcher, mock pull request review, three-stage learning timeline, multi-surface workflow cards, wordmark integration chips, and a pale grey-to-mint footer."
colors:
  bg: "#f5f4f2"
  surface: "#ffffff"
  surface-subtle: "#f8f7f5"
  surface-code: "#14161a"
  surface-code-row: "#1d2026"
  border: "#e7e5e0"
  border-strong: "#d7d4cc"
  text: "#14161a"
  text-secondary: "#3f434a"
  text-muted: "#6b6f76"
  accent: "#4f46e5"
  accent-hover: "#4338ca"
  accent-soft: "#ece9fb"
  accent-border: "#d8d2f8"
  grad-lavender: "#8b7cf6"
  grad-blue: "#4f6ef2"
  grad-teal: "#1fb8a6"
  positive: "#1a9e54"
  positive-soft: "#e7f6ee"
  negative: "#c93b44"
  negative-soft: "#fdecee"
  warn: "#b4690e"
  warn-soft: "#fef4e6"
  footer-start: "#f5f4f2"
  footer-mid: "#edf5f1"
  footer-end: "#dcf0e7"
typography:
  hero-title:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 66px
    fontWeight: 750
    lineHeight: 1.06
    letterSpacing: "-0.038em"
  section-title:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 44px
    fontWeight: 720
    lineHeight: 1.12
    letterSpacing: "-0.032em"
  card-title:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  eyebrow:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace'
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.12em"
  code:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace'
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 1.65
rounded:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  pill: 9999px
spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 20px
  space-6: 24px
  space-8: 32px
  space-10: 40px
  space-12: 48px
  space-16: 64px
  space-20: 80px
components:
  sticky-header:
    backgroundColor: "rgba(255, 255, 255, 0.94)"
    borderColor: "{colors.border}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
  cta-pill:
    backgroundGradient: "linear-gradient(120deg, #8b7cf6 0%, #4f6ef2 52%, #1fb8a6 100%)"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
  surface-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    rounded: "{rounded.lg}"
  eyebrow-pill:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
  delta-positive:
    backgroundColor: "{colors.positive-soft}"
    textColor: "{colors.positive}"
    rounded: "{rounded.pill}"
  example-tab:
    backgroundColor: "{colors.surface}"
    activeBackgroundColor: "{colors.accent}"
    borderColor: "{colors.border}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.pill}"
  cli-panel:
    backgroundColor: "{colors.surface-code}"
    rowBackgroundColor: "{colors.surface-code-row}"
    textColor: "#e9ecf5"
    rounded: "{rounded.md}"
  waitlist-dialog:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    rounded: "{rounded.xl}"
---

# Loopwell Design System

## Overview

Loopwell is a crisp, light-mode product-agent landing page balancing warm off-white gallery canvas space, elevated white 20px-radius cards, technical monospace micro-labels, indigo-lavender accent pills, and luminous lavender-to-blue-to-teal hero accents. Every data visualization, wordmark, and interactive mock surface is rendered locally with semantic HTML, CSS custom properties, inline SVG, and vanilla JavaScript.

## Colors

The page canvas uses pale warm off-white (`#f5f4f2`) so crisp white (`#ffffff`) cards and nested `#f8f7f5` telemetry trays stand out softly without heavy dividers. Primary headings and body ink sit at near-black (`#14161a`), secondary copy at `#3f434a`, and metadata captions at muted grey (`#6b6f76`), framed by warm `#e7e5e0` and `#d7d4cc` borders. Indigo (`#4f46e5`) drives eyebrow labels, active selector tabs, chart strokes, and links, paired with lavender pill fills (`#ece9fb` / `#d8d2f8`). The hero CTA and gradient orb blend lavender (`#8b7cf6`), blue (`#4f6ef2`), and teal (`#1fb8a6`). Positive outcome metrics use `#1a9e54` on `#e7f6ee` tints, reflection states use amber (`#b4690e` on `#fef4e6`), diff removals use muted crimson (`#c93b44` on `#fdecee`), and the CLI surface drops to dark slate (`#14161a` / `#1d2026`). The footer transitions smoothly from warm grey (`#f5f4f2`) through `#edf5f1` to pale mint (`#dcf0e7`).

## Typography

Two zero-dependency system font stacks establish the typographic rhythm. Geometric sans-serif (`ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`) sets tightly tracked bold display titles (`clamp(2.5rem, 5.4vw, 4.15rem)` at weight `750` and `-0.038em` tracking for the hero `h1`; `clamp(1.85rem, 3.6vw, 2.75rem)` at weight `720` for section `h2` headings), `20px` card titles, and `16px` body prose. System monospace (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace`) sets uppercase `12px` weight `600` eyebrow labels (`0.12em` tracking), integration wordmark chips, diff previews, CLI lines, and metric deltas. All numeric stats, PR diff counts, and percentages apply `font-variant-numeric: tabular-nums`.

## Layout

Content aligns inside a centered `1160px` container with responsive horizontal gutters (`clamp(16px, 3vw, 32px)`). The single landing page (`#/`) flows sequentially across ten sections with generous vertical rhythm (`clamp(44px, 6.5vw, 84px)`). The sticky floating pill header pins `14px` from the top edge. Multi-column showcases adapt cleanly without horizontal overflow from `390px` mobile to `1280px+` desktop: Meet your Loops runs 4 columns on desktop, 2 columns below `1080px`, and 1 column below `760px`; Make your own Loop splits evidence and fix panels 2-up on desktop and stacks on mobile; Proactive by default, Built to fit your workflow, and whole-stack integrations run 3-up on desktop and collapse cleanly to single column on narrow phones.

## Elevation & Depth

Depth is communicated through quiet tonal layering (`#f5f4f2` canvas, `#ffffff` cards, `#f8f7f5` inner boxes) reinforced by subtle multi-stop ambient shadows: `--shadow-header` lifts the translucent blurred sticky pill header, `--shadow-card` grounds resting cards and steps to `--shadow-card-hover` on pointer hover inside `@media (hover: hover)`, `--shadow-cta` casts an indigo-teal glow beneath the gradient waitlist button, and `--shadow-dialog` anchors the top-layer waitlist `<dialog>` above a dimmed blurred backdrop.

## Shapes

Generous pill and card radii create an approachable technical silhouette: `20px` (`lg`) defines primary feature cards, the example panel, the PR review card, timeline items, workflow cards, and the integrations card; `16px` (`md`) shapes nested chart trays, evidence panels, diff boxes, and mock WebUI/Slack/CLI windows; `12px` (`sm`) rounds form inputs and status lines; `8px` (`xs`) frames compact buttons and task rows; `24px` (`xl`) frames the modal dialog; and `9999px` (`pill`) defines the sticky header bar, hero CTA, workflow step chips, eyebrow pills, metric badges, example selector tabs, and integration chips.

## Components

- **Sticky Pill Header**: Full-container rounded white bar containing only the two-dot black pill mark, `Loopwell` brand label, and outlined `Experiment` badge.
- **Hero Wordmark & Orb**: Custom inline SVG white outlined geometric `Loopwell` wordmark with a glowing radial-linear lavender/blue/teal orb seated inside the counter of the second `o`.
- **Loop Cards**: Four uniform cards combining an uppercase eyebrow pill, heading, description, optional model chips, and a nested `#f8f7f5` telemetry tray with an inline SVG chart and green delta badge.
- **Example Switcher**: Seven pill tabs (`role="tablist"`) with roving arrow-key navigation driving a shared panel with evidence source chip, fix summary, PR/merged status rows, `SUGGESTION` badge, and weekly metric readout.
- **Mock Pull Request Card**: Repo header, branch pills, `+`/`−` diff stats, scrollable diff preview, inline review status line, and `Approve` / `Request changes` buttons firing a `popover="manual"` toast.
- **Learning Timeline**: Vertically connected three-step rail showing `RUN 1 · MERGED`, `REFLECT`, and `RUN 2 · NEXT PICK` with color-coded milestone nodes.
- **Workflow Surface Cards**: Mini WebUI dashboard with SVG curve and active tasks, `#loop-digest` Slack message preview, and dark four-step CLI panel with per-command copy buttons.
- **Waitlist Dialog & Toast Region**: Native `<dialog closedby="any">` waitlist form with client-side email validation and `"You're on the list"` state, plus an accessible `popover="manual"` toast with dismiss control and `ariaNotify()` / live-region announcements.

## Do's and Don'ts

- Do keep all illustrations, wordmarks, charts, and interface icons self-contained with zero external URLs or third-party scripts.
- Do maintain the single `#/` landing route and keep all ten sections in their defined narrative order.
- Do preserve `:focus-visible` indigo focus rings, `@media (hover: hover)` hover scoping, `tabular-nums` alignment, and `prefers-reduced-motion` safeguards.
- Do represent integrations strictly as clean uppercase monospace text chips without external brand logos.
- Don't submit real network requests from the waitlist form, PR review controls, or placeholder footer links.
- Don't introduce horizontal overflow at `390px` or `1280px`, or rely on `overflow: hidden` on `html` or `body` to lock modal scroll.
