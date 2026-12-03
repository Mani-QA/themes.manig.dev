---
version: alpha
name: Dotfield Studio
description: "A tactile dot-matrix motion studio and documentation theme built on warm off-white paper surfaces, pure white preview cards, muted caption strips, subtle hairline borders, and a parallel dark theme."
colors:
  bg-page: "#fcfcfb"
  bg-surface: "#ffffff"
  bg-muted: "#f4f4f1"
  bg-control: "#f1f1ee"
  bg-control-hover: "#e9e9e4"
  bg-inverse: "#17181a"
  bg-inverse-hover: "#2c2e33"
  text-primary: "#17181a"
  text-secondary: "#43464d"
  text-muted: "#6b6f76"
  text-inverse: "#fcfcfb"
  border-subtle: "#e7e7e2"
  border-strong: "#d6d6cf"
  dark-bg-page: "#111214"
  dark-bg-surface: "#18191c"
  dark-bg-muted: "#1f2126"
  dark-bg-control: "#24262c"
  dark-text-primary: "#f2f2ef"
  dark-text-muted: "#9398a3"
  dark-border-subtle: "#282a30"
  dot-amber: "#d97706"
  dot-blue: "#2563eb"
  dot-teal: "#0d9488"
  dot-purple: "#7c3aed"
  dot-green: "#16a34a"
  dot-orange: "#ea580c"
  dot-red: "#dc2626"
  dot-black: "#17181a"
  focus-ring: "#2563eb"
typography:
  hero-title:
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 53px
    fontWeight: 300
    lineHeight: 1.07
    letterSpacing: "-0.035em"
  page-heading:
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 44px
    fontWeight: 350
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  section-heading:
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  card-label:
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.35
  mono-descriptor:
    fontFamily: '"SFMono-Regular", ui-monospace, "Cascadia Mono", "Menlo", "Monaco", "Consolas", monospace'
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
rounded:
  xs: 6px
  sm: 10px
  md: 14px
  lg: 20px
  xl: 24px
  pill: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 20px
  xl: 24px
  2xl: 28px
  3xl: 48px
components:
  pill-nav:
    backgroundColor: "{colors.bg-control}"
    borderColor: "{colors.border-subtle}"
    textColor: "{colors.text-muted}"
    rounded: "{rounded.pill}"
  primary-cta:
    backgroundColor: "{colors.bg-inverse}"
    textColor: "{colors.text-inverse}"
    rounded: "{rounded.pill}"
  secondary-cta:
    backgroundColor: "{colors.bg-surface}"
    borderColor: "{colors.border-subtle}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.pill}"
  gallery-card:
    backgroundColor: "{colors.bg-muted}"
    borderColor: "{colors.border-subtle}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
  gallery-footer-strip:
    backgroundColor: "{colors.bg-muted}"
    borderColor: "{colors.border-subtle}"
    textColor: "{colors.text-muted}"
  faq-container:
    backgroundColor: "{colors.bg-muted}"
    borderColor: "{colors.border-subtle}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
  callout-box:
    backgroundColor: "{colors.bg-muted}"
    borderColor: "{colors.border-subtle}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
  inspector-card:
    backgroundColor: "{colors.bg-surface}"
    borderColor: "{colors.border-subtle}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
---

# Dotfield Studio Design System

## Overview

Dotfield Studio is a calm, instrument-grade product showcase, documentation shell, and interactive dot-matrix playground. Its visual language keeps chrome quiet and geometric so animated canvas dot fields supply all chromatic energy. Warm off-white paper canvases hold pure white rounded preview cards anchored by soft gray footer strips and restrained monospace metadata.

## Colors

The light palette establishes gentle warmth without yellowing, while dark mode preserves exact hierarchy on deep charcoal surfaces:

- **Surfaces (Light)**: Warm off-white page ground (`#fcfcfb`), crisp white card canvases (`#ffffff`), muted footer strips and callout containers (`#f4f4f1`), and pill-control wells (`#f1f1ee`, hover `#e9e9e4`).
- **Surfaces (Dark)**: Deep obsidian page ground (`#111214`), lifted card surface (`#18191c`), muted strip/well (`#1f2126`), control well (`#24262c`), and hairline border (`#282a30`).
- **Ink & Borders**: Near-black primary ink (`#17181a`), secondary copy (`#43464d`), muted descriptors (`#6b6f76`), subtle hairline borders (`#e7e7e2`), and interactive borders (`#d6d6cf`).
- **Dot Swatches**: Eight calibrated accents—amber (`#d97706`), blue (`#2563eb`), teal (`#0d9488`), purple (`#7c3aed`), green (`#16a34a`), orange (`#ea580c`), red (`#dc2626`), and adaptive ink (`#17181a` on light stages, `#f2f2ef` on dark stages).

## Typography

A clean Geist-like system sans stack pairs light display weights with crisp monospace descriptors for technical clarity:

- **Home Hero H1**: `53px` desktop (`clamp(2.15rem, 4.2vw, 3.3125rem)`), light weight `300`, tight `1.07` line-height, `-0.035em` letter spacing, centered within `800px` (`34px` wrapping to three lines on mobile).
- **Page & Article Titles**: `44px` (`weight 350`) on Examples; `37px` (`weight 450`) inside Docs and Engine articles.
- **Body & Card Labels**: `15px` sans at `1.55` line-height for articles; `14px` medium (`500`) for gallery card use-case labels.
- **Monospace Metadata**: `12px` system monospace for `dot-field · pattern` descriptors, filter counts, grid dimensions, timelines, and declarative preset blocks.

## Layout

- **Header**: Sticky `68px` translucent top bar on marketing and playground routes (`28px` desktop inset, brand dot-grid mark left, centered pill navigation container, and right theme toggle, with Playground-only `Import`, `Share link`, and `Export` controls before the theme toggle). On `#/docs` and `#/engine`, the marketing header is hidden and replaced by a full-height documentation shell.
- **Home**: Centered hero with a flat light-gray announcement pill, light-weight (`300`) display H1, side-by-side pill CTAs, and 8 square render-profile buttons with varied tile fills (wrapping 4 per row on mobile), followed by a 3-column CSS masonry gallery (`column-count: 3`, `20px` gap) with muted outer frames around white preview panels, centered `760px` Questions accordion, and a 6-track footer (brand block + 5 link columns).
- **Examples**: Centered header, single filter row with segmented pills left and monospace count right, and a uniform 4-column responsive card grid (`18px` gap) using muted outer frames, inset white preview panels, and white copy pills.
- **Docs & Engine**: Full-height viewport documentation shell starting at the top of the page, with a `260px` sticky left sidebar carrying the Dotfield Studio brand at top, a sticky top bar spanning only over the article/right area with breadcrumb and single theme toggle, a fluid center article (`740px`), and a right `200px` "On this page" rail.
- **Playground**: Three-pane desktop studio grid (`288px` pattern picker left, flexible stage with floating `Active` and renderer/dot-count chips + centered bottom meta + time-labeled timeline + code bar center, `310px` inspector stack right). On mobile, a horizontal scrollable pattern-name strip and the stage render first above the fold, followed by the full pattern grid and inspector.

## Elevation & Depth

Depth is expressed primarily through stepped surface lightness (`#fcfcfb` -> `#ffffff` -> `#f4f4f1`) and `1px` borders (`#e7e7e2`). Rest shadows stay barely perceptible (`0 1px 2px rgba(23, 24, 26, 0.04)`). Pointer hover—strictly scoped inside `@media (hover: hover)`—raises cards by `2px` with a soft ambient shadow (`0 4px 14px rgba(23, 24, 26, 0.05)`) and slightly darker border (`#d6d6cf`). Active pills inside segmented wells float with a subtle `0 1px 3px` lift.

## Shapes

Generous, approachable corners soften the technical grid aesthetic:

- **22px–24px (`xl`)**: Gallery masonry cards, Examples cards, FAQ accordion container, and the Playground main stage.
- **18px–20px (`lg`)**: Inspector cards, documentation callout boxes, code panels, and Playground side panes.
- **13px–14px (`md`)**: Square toolkit profile buttons (`46px` × `46px`), Playground pattern thumbnails, and inner monospace callout wells.
- **9999px (`pill`)**: Navigation container and active item, hero CTAs, segmented filter pills, copy-preset strips, icon buttons, and color swatches.

## Components

- **Gallery Card**: Muted outer frame (`#f2f2ee` light / `#1f2127` dark) with `6px` inner padding framing a rounded (`18px`) white preview panel (`role="img"`) above footer labels resting directly on the muted frame (`use-case` left, monospace `dot-field · <type>` right).
- **Example Card**: Muted outer frame with `6px` inner padding around a uniform white rounded preview panel, pattern name + monospace spec row with circular sliders button on the muted frame, and a white pill copy strip with instant `"Copied"` feedback.
- **Documentation Callout**: Muted `#f4f4f1` container framing an inner white `#ffffff` monospace declarative preset block and Copy button.
- **Engine Demo Panel**: Accessible `tablist` toggling between a live animated canvas preview and declarative pipeline code, paired with a Replay button that resets phase to `0.00s`.
- **Playground Inspector**: Five modular cards (`Layout`, `Dots`, `Color`, `Motion`, `Renderer`) using segmented controls, range sliders, eight color swatches, and a Reset action—all persisted in `localStorage`.
- **FAQ Accordion**: Muted gray container housing heading-wrapped trigger buttons with `aria-expanded`, animated chevron indicators, and `hidden="until-found"` panels (first item open by default).

## Do's and Don'ts

- Do keep card previews pure white in light mode and deep charcoal in dark mode so dot contrast stays razor-sharp.
- Do keep inactive dot floors subtle (`10%–18%`) so matrices feel structured without competing with active highlights.
- Do persist user Playground controls and theme choice in `localStorage` and keep both themes aligned in spacing and structure.
- Do respect `prefers-reduced-motion: reduce` by freezing continuous loops on a representative frame while keeping manual scrubbing and Replay active.
- Don't introduce external URLs, remote fonts, third-party CDN libraries, or shell commands anywhere in the theme.
- Don't collapse hero CTAs vertically on small mobile screens or drop accessible labels from icon buttons and canvas previews.
