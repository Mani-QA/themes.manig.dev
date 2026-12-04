---
version: alpha
name: Maker Profile
description: "A minimal single-column developer portfolio framed inside a bordered 990px center column with hatched section dividers, browser-mock project previews, a geometric tech-stack grid, a 53-week contributions heatmap, and light/dark themes."
colors:
  bg-light: "#ffffff"
  bg-dark: "#0a0a0a"
  text-light: "#0a0a0a"
  text-dark: "#fafafa"
  heading-light: "#171717"
  heading-dark: "#fafafa"
  section-heading-light: "rgba(23, 23, 23, 0.9)"
  section-heading-dark: "rgba(250, 250, 250, 0.92)"
  card-title-light: "rgba(23, 23, 23, 0.95)"
  body-light: "#262626"
  body-dark: "#d4d4d4"
  muted-light: "#737373"
  muted-dark: "#a3a3a3"
  border-light: "#e5e5e5"
  border-dark: "#262626"
  preview-panel-light: "#f7f7f7"
  preview-panel-dark: "#171717"
  chip-bg-light: "#fafafa"
  chip-bg-dark: "#171717"
  contrib-border-light: "rgba(229, 229, 229, 0.8)"
  contrib-bg-light: "rgba(250, 250, 250, 0.4)"
  contrib-bg-dark: "rgba(23, 23, 23, 0.4)"
  hatch-line-light: "#eeeeee"
  hatch-line-dark: "#1f1f1f"
  verified-blue: "#1d9bf0"
  accent-emerald: "#10b981"
  focus-ring: "#1d9bf0"
  heat-0-light: "#ebedf0"
  heat-0-dark: "#262626"
  heat-1: "#a7f3d0"
  heat-2: "#6ee7b7"
  heat-3: "#34d399"
  heat-4: "#059669"
typography:
  brand:
    fontFamily: '"Geist", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  hero-name:
    fontFamily: '"Geist", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  section-heading:
    fontFamily: '"Geist", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  body:
    fontFamily: '"Geist", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  project-title:
    fontFamily: '"Geist", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.35
  project-description:
    fontFamily: '"Geist", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  detail-description:
    fontFamily: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace'
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  chip:
    fontFamily: '"Geist", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.3
  footer:
    fontFamily: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace'
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: 0px
  cell: 2px
  chip: 6px
  button: 8px
  panel: 10px
  card: 12px
  frame: 14px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 28px
  hero-top: 40px
components:
  preview-frame:
    backgroundColor: "{colors.bg-light}"
    borderColor: "{colors.border-light}"
    rounded: "{rounded.frame}"
  preview-panel:
    backgroundColor: "{colors.preview-panel-light}"
    textColor: "{colors.muted-light}"
    rounded: "{rounded.panel}"
  chip:
    backgroundColor: "{colors.chip-bg-light}"
    borderColor: "{colors.border-light}"
    textColor: "{colors.muted-light}"
    rounded: "{rounded.chip}"
  more-button:
    backgroundColor: "{colors.bg-light}"
    borderColor: "{colors.border-light}"
    textColor: "{colors.heading-light}"
    rounded: "{rounded.button}"
  contributions-card:
    backgroundColor: "{colors.contrib-bg-light}"
    borderColor: "{colors.contrib-border-light}"
    textColor: "{colors.heading-light}"
    rounded: "{rounded.card}"
  detail-link-card:
    backgroundColor: "{colors.bg-light}"
    borderColor: "{colors.border-light}"
    textColor: "{colors.heading-light}"
    rounded: "{rounded.panel}"
---

# Maker Profile Design System

## Overview

Maker Profile is an architectural, content-first developer portfolio built around a single centered 990px vertical rail bounded by crisp 1px borders. Visual hierarchy comes from clean horizontal rules, 28px diagonal-hatched section dividers, restrained monochrome surfaces, and compact browser-mock previews rather than gradients or heavy shadows.

## Colors

The system pairs a high-contrast neutral monochrome base with focused semantic accents for verification, contribution activity, and keyboard focus:

- **Light Canvas & Surfaces**: Pure white page background (`#ffffff`), soft gray preview panels (`#f7f7f7`), off-white tag chips (`#fafafa`), and translucent contributions card fill (`rgba(250, 250, 250, 0.4)`).
- **Light Ink & Borders**: Primary text (`#0a0a0a`), strong headings (`#171717`, section headings `rgba(23, 23, 23, 0.9)`), body copy (`#262626`), secondary muted labels (`#737373`), 1px structural borders (`#e5e5e5`), and subtle diagonal hatch lines (`#eeeeee`).
- **Dark Mode Palette**: Deep charcoal canvas (`#0a0a0a`), near-white text (`#fafafa`), headings (`rgba(250, 250, 250, 0.92)`), body copy (`#d4d4d4`), muted text (`#a3a3a3`), 1px borders (`#262626`), dark panels and chips (`#171717`), translucent contributions surface (`rgba(23, 23, 23, 0.4)`), and low-contrast hatch lines (`#1f1f1f`).
- **Accents & Heatmap**: Verified badge and focus ring blue (`#1d9bf0`), contribution count emerald (`#10b981`), and a five-step heatmap scale from `#ebedf0` (light) / `#262626` (dark) through `#a7f3d0`, `#6ee7b7`, `#34d399`, and `#059669`.

## Typography

Two system font stacks separate editorial prose from technical metadata without external webfont requests:

- **Sans-Serif Stack**: `"Geist", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif` drives navigation (`14px`), hero name (`24px` bold desktop, `20px` mobile), section headers (`24px` bold desktop, `20px` mobile with `-0.025em` tracking), About bullets (`16px` / `1.55`), project card titles (`16px` medium) and descriptions (`14px` / `1.5`), tech-stack labels (`15px`), and chips (`11px`).
- **Monospace Stack**: `ui-monospace, "SF Mono", Menlo, Consolas, monospace` distinguishes the project detail overview (`15px` / `1.6`) and centered footer credit (`12px`, underlined name).

## Layout

- **Sticky Header**: Full-width `48px` bar pinned at the top with a `1px` bottom rule and an inner `990px` container continuing the left/right column borders. Desktop places the brand left and `About` / `Projects` / `Tech Stack` links plus the theme toggle right; mobile (`<= 640px`) hides the navigation links while retaining the brand and theme toggle.
- **Bordered Center Column**: A single `990px` centered column carries every section from hero to footer, separated by `28px` full-column hatched dividers. Anchor sections set `scroll-margin-top: 56px` so jumps clear the sticky header.
- **Hero**: Desktop left-aligns the `112px` square portrait, name + verified check, and single-line role/tagline inside `40px 16px 24px` padding. At `<= 640px`, the hero centers and splits the tagline into two lines without the pipe separator.
- **Responsive Grids**: Projects use 2 equal columns (`24px` gap) on desktop and 1 column below `640px`. Tech Stack uses 5 columns (`28px` row gap, `16px` column gap) on desktop, 3 columns at `<= 900px`, and 2 columns at `<= 560px`. Project detail link cards sit in 2 equal columns on desktop and stack on mobile.
- **Heatmap Overflow Containment**: The `53 × 7` contributions grid renders inside a dedicated `overflow-x: auto` wrapper inside the card so mobile viewports (`390px`) scroll the heatmap horizontally without causing document-level overflow.

## Elevation & Depth

Depth is communicated almost entirely through structural borders and tonal layering rather than drop shadows:

- **Flat Rail Architecture**: Header, column rails, section headers, and hatched dividers sit flush on the canvas with `1px` rules.
- **Double-Framed Previews**: Project previews create subtle inset depth through a `1px` outer border (`14px` radius, `4px` padding) enclosing a tinted inner panel (`10px` radius) and a flush-bottom browser-mock window.
- **Top-Layer Toast**: Only transient placeholder-link toast notifications use a soft ambient shadow (`0 10px 28px rgba(0, 0, 0, 0.18)`) over the page via `popover="manual"`.

## Shapes

- **0px (`none`)**: Square `112px × 112px` hero avatar portrait.
- **2px (`cell`)**: Individual `10px × 10px` heatmap contribution squares.
- **6px (`chip`)**: Technology chips and skip-link control.
- **8px (`button`)**: `More`/`Less` toggle button and header theme toggle hover frame.
- **10px (`panel`)**: Inner project preview panel, dashed detail link cards, and toast notifications.
- **12px (`card`)**: Contributions heatmap card container.
- **14px (`frame`)**: Outer project preview frame.

## Components

- **Hatched Divider**: Full-width `28px` band with `1px` top and bottom rules and a `45deg` repeating linear-gradient hatch at `8px` intervals (`#eeeeee` light, `#1f1f1f` dark).
- **Project Card**: Double-framed inline SVG browser-mock preview (dark `#111111` or light `#ffffff` chrome), title, two-line description, up to three chips plus `+N` overflow text, two `16px` muted placeholder icon links, and a `View Project` link to `#/project/<slug>`.
- **More / Less Toggle**: Centered native `<button>` below the project grid (`13px`, `4px 10px` padding, `8px` radius) updating `aria-expanded` and rotating its chevron icon while toggling between 2 and 6 visible cards.
- **Tech Stack Item**: Borderless left-aligned flex row pairing a `24px` muted geometric SVG mark with a `15px` label.
- **Contributions Heatmap Card**: Summary header pairing an emerald contribution total (`214`) with a handle badge (`@dev-arora`), followed by a `53 × 7` cell grid (`371` cells) with `Dec`–`Nov` month headers, `Mon`/`Wed`/`Fri` row labels, per-cell `title` attributes, and a 5-swatch `Less`–`More` legend.
- **Project Detail View**: Flush hatched dividers framing a `← Projects` back link, enlarged preview (`84%` width mock), dashed `GitHub` and `Live` placeholder link cards triggering a demo toast, monospace overview, five round-bulleted feature items with semibold lead-ins, and the complete chip list.

## Do's and Don'ts

- Do keep every section inside the `990px` bordered center column and separate major sections with `28px` hatched dividers.
- Do use inline SVGs for the hero portrait, verified badge, browser-mock previews, tech-stack geometric marks, and UI icons with zero external URLs.
- Do preserve `aria-labelledby` on sections, `aria-label` on icon-only controls and the heatmap summary, visible `:focus-visible` outlines, and focus management on hash route transitions.
- Do keep the muted `#737373` tone restricted to secondary metadata and labels at `12px`+ while maintaining `#262626` (light) and `#d4d4d4` (dark) for primary body copy.
- Don't let the 53-column contributions heatmap expand the page width on mobile; always isolate horizontal scrolling inside `.heatmap-scroll`.
- Don't add external fonts, third-party scripts, real brand trademark logos, or unlabelled clickable containers.
