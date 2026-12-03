---
version: alpha
name: Guide 101
description: "A warm editorial guide directory organized into four full-width bands across parchment, peach, and near-black surfaces, with 24 original AI assistant playbooks, pill-shaped level and reading-time chips, a scroll-revealed top bar, and accessible native detail dialogs with persistent local saving."
colors:
  bg-parchment: "#f5f4ed"
  bg-peach: "#f1e4d3"
  bg-obsidian: "#141413"
  surface-card-light: "#ffffff"
  surface-card-light-hover: "#fcf8f2"
  surface-card-dark: "#2b2b29"
  surface-card-dark-hover: "#353430"
  surface-dialog: "#ffffff"
  surface-step: "#f8f6f0"
  accent-coral: "#d97757"
  accent-coral-dark: "#c46242"
  accent-coral-soft: "#f8e7df"
  border-card-light: "#e5b89c"
  border-card-dark: "#3f3d39"
  text-primary: "#141413"
  text-muted: "#5e5d59"
  text-dark-primary: "#f5f4ed"
  text-dark-muted: "#a8a29e"
  chip-beginner-bg: "#dde4cc"
  chip-beginner-text: "#6b7a4a"
  chip-intermediate-bg: "#eed9b4"
  chip-intermediate-text: "#8a6d2f"
  chip-advanced-bg: "#f4cdb4"
  chip-advanced-text: "#b85c38"
  chip-expert-bg: "#f3c6bd"
  chip-expert-text: "#8a2f23"
  chip-expert-dark-bg: "#f3c6bd"
  chip-expert-dark-text: "#8a2f23"
  chip-short-bg: "#f5ecd2"
  chip-short-text: "#8a7333"
  chip-medium-bg: "#f4ddcb"
  chip-medium-text: "#b86236"
  chip-short-dark-bg: "#f5ecd2"
  chip-short-dark-text: "#8a7333"
  chip-medium-dark-bg: "#f4ddcb"
  chip-medium-dark-text: "#b86236"
typography:
  hero-title:
    fontFamily: 'Georgia, "Iowan Old Style", "Palatino Linotype", "Liberation Serif", "Times New Roman", serif'
    fontSize: 72px
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  level-heading:
    fontFamily: 'Georgia, "Iowan Old Style", "Palatino Linotype", "Liberation Serif", "Times New Roman", serif'
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  dialog-title:
    fontFamily: 'Georgia, "Iowan Old Style", "Palatino Linotype", "Liberation Serif", "Times New Roman", serif'
    fontSize: 30px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  card-title:
    fontFamily: 'Georgia, "Iowan Old Style", "Palatino Linotype", "Liberation Serif", "Times New Roman", serif'
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  wordmark:
    fontFamily: 'Georgia, "Iowan Old Style", "Palatino Linotype", "Liberation Serif", "Times New Roman", serif'
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  hero-subtitle:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Liberation Sans", "Helvetica Neue", Arial, sans-serif'
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  card-description:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Liberation Sans", "Helvetica Neue", Arial, sans-serif'
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  chip-label:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Liberation Sans", "Helvetica Neue", Arial, sans-serif'
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.25
rounded:
  sm: 10px
  md: 12px
  lg: 16px
  xl: 20px
  pill: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 20px
  xl: 24px
  2xl: 40px
  3xl: 48px
components:
  guide-card-light:
    backgroundColor: "{colors.surface-card-light}"
    borderColor: "{colors.border-card-light}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
  guide-card-dark:
    backgroundColor: "{colors.surface-card-dark}"
    borderColor: "{colors.border-card-dark}"
    textColor: "{colors.text-dark-primary}"
    rounded: "{rounded.lg}"
  chip-beginner:
    backgroundColor: "{colors.chip-beginner-bg}"
    textColor: "{colors.chip-beginner-text}"
    rounded: "{rounded.pill}"
  chip-intermediate:
    backgroundColor: "{colors.chip-intermediate-bg}"
    textColor: "{colors.chip-intermediate-text}"
    rounded: "{rounded.pill}"
  chip-advanced:
    backgroundColor: "{colors.chip-advanced-bg}"
    textColor: "{colors.chip-advanced-text}"
    rounded: "{rounded.pill}"
  chip-expert-dark:
    backgroundColor: "{colors.chip-expert-dark-bg}"
    textColor: "{colors.chip-expert-dark-text}"
    rounded: "{rounded.pill}"
  chip-minutes-short:
    backgroundColor: "{colors.chip-short-bg}"
    textColor: "{colors.chip-short-text}"
    rounded: "{rounded.pill}"
  chip-minutes-medium:
    backgroundColor: "{colors.chip-medium-bg}"
    textColor: "{colors.chip-medium-text}"
    rounded: "{rounded.pill}"
  dialog-panel:
    backgroundColor: "{colors.surface-dialog}"
    borderColor: "{colors.border-card-light}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
  save-toggle-active:
    backgroundColor: "{colors.accent-coral}"
    textColor: "{colors.surface-dialog}"
    rounded: "{rounded.pill}"
---

# Guide 101 Design System

## Overview

Guide 101 is a calm, bookish directory designed for browsing structured learning playbooks without navigation clutter. The page opens directly onto a centered coral asterisk mark, a tall serif title, and a muted subheading, then steps smoothly through four full-width skill bands. Visual rhythm comes from alternating paper-like warm bands and a dark obsidian finale rather than chrome, filters, or heavy drop shadows.

## Colors

The palette pairs warm editorial paper tones with terracotta coral accents and a grounded obsidian closing band:

- **Section bands**: Parchment (`#f5f4ed`) grounds the hero, Level 1, and Level 3; warm peach (`#f1e4d3`) separates Level 2; near-black obsidian (`#141413`) anchors Level 4.
- **Cards and borders**: Light-band cards sit on crisp white (`#ffffff`) framed by a `1px` peach border (`#e5b89c`) that warms to `#fcf8f2` with a coral border (`#d97757`) on hover or keyboard focus. Dark-band cards sit on charcoal (`#2b2b29`) with a `#3f3d39` border warming to `#353430`.
- **Text hierarchy**: Primary ink (`#141413`) and muted stone (`#5e5d59`) maintain clear contrast on light sections; parchment off-white (`#f5f4ed`) and warm gray (`#a8a29e`) carry Level 4.
- **Coral accent**: `#d97757` (hover `#c46242`) is reserved for the original asterisk marks, top-right card arrows, focus outlines, dialog step badges, and the active saved state.
- **Semantic pills**: Level chips use sage (`Beginner`), tan (`Intermediate`), peach (`Advanced`), and rose (`Expert`, kept in the same light rose tone on dark cards). Duration chips use soft cream for 5–7 minute reads and pale peach for 8–12 minute reads, kept in the same light tones on Level 4.

## Typography

Display hierarchy relies on a Georgia-led editorial system serif stack (`Georgia, "Iowan Old Style", "Palatino Linotype", "Liberation Serif", "Times New Roman", serif`) paired with a crisp system sans stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Liberation Sans", "Helvetica Neue", Arial, sans-serif`) for descriptions, steps, and chips:

- **Hero H1**: `72px` (`48px` mobile), weight `500`, `1.06` line-height, `-0.025em` tracking.
- **Level H2**: `48px` (`36px` mobile), weight `500`, `1.15` line-height, `-0.02em` tracking.
- **Card Title (H3)**: `22px`, weight `500`, `1.25` line-height, `-0.01em` tracking.
- **Dialog Title (H1)**: `30px` (`24px` mobile), weight `500`, `1.2` line-height.
- **Body & Descriptions**: `15px` sans at `1.5` line-height (`18px` desktop / `16px` mobile for the hero subheading with two bold words in `#141413`).
- **Chips**: `13px` medium (`500`) sans at `1.25` line-height.

## Layout

Each band spans 100% viewport width while using full-width inner content with `24px` desktop gutters. Vertical section padding is `48px` with `24px` horizontal gutters on desktop, tightening to `40px` vertical and `16px` horizontal on mobile (`<= 640px`). Every level displays six cards in a `3x2` CSS Grid (`20px` gap) on desktop, shifting to 2 columns below `960px` and 1 column (`16px` gap) below `640px`. `scroll-padding-top` reserves space for the `56px` scroll-revealed top bar so anchor jumps never sit underneath it.

## Elevation & Depth

At rest, cards rely on crisp `1px` borders and surface contrast rather than drop shadows. On pointer hover (strictly scoped inside `@media (hover: hover)`) or `:focus-visible`, cards lift by `2px` (`translateY(-2px)`), warm their background fill, shift their border to coral, and reveal the top-right coral arrow with a soft ambient shadow (`0 8px 22px rgba(20, 20, 19, 0.07)` on light cards, `0 10px 24px rgba(0, 0, 0, 0.36)` on dark cards). Native modal dialogs render in the browser top layer over a dimmed, blurred backdrop (`rgba(20, 20, 19, 0.56)` with `blur(3px)`) using `overscroll-behavior: contain` on both `dialog:modal` and `dialog::backdrop`.

## Shapes

Corner radii follow a restrained four-tier scale: `10px` (`sm`) for focused wordmark links, `12px` (`md`) for numbered starter-step rows inside the dialog, `16px` (`lg`) for all 24 guide cards, `20px` (`xl`) for the modal dialog sheet, and `9999px` (`pill`) for level chips, minutes chips, dialog action buttons, close icon button, and step number badges.

## Components

- **Hero Block**: Centered original twelve-ray coral inline SVG starburst (`64px`), `72px` serif `"Guide 101"` title, and single-sentence muted subheading with two `<strong>` words.
- **Scroll-Revealed Sticky Bar**: Hidden at page load (`aria-hidden="true"`, non-tabbable); slides in once the hero scrolls above the viewport with a centered `20px` serif `"Guide 101"` link back to `#top`.
- **Level Heading**: Left-aligned `48px` serif heading prefixed by a `24px` inline SVG coral asterisk mark.
- **Guide Card Button**: Full-surface `<button type="button">` (`min-height: 170px`, `20px` padding, `16px` radius) with top-right hover/focus coral diagonal arrow, serif title, one-to-two-line muted description, and bottom-aligned level + minutes pill row.
- **Guide Detail Dialog**: Native `<dialog closedby="any">` containing level and minutes chips, serif guide title, short summary, three numbered starter steps in `#f8f6f0` cards, a persistent `Save guide` / `Saved` toggle button (`aria-pressed`), and a `<form method="dialog">` `Done` button plus top-right close button.

## Do's and Don'ts

- Do keep the initial viewport free of navigation bars, search inputs, filter chips, or visible save toggles on the card grid.
- Do reserve coral (`#d97757`) for the editorial asterisk marks, card hover/focus arrows, keyboard focus outlines, step counters, and the active save state inside the dialog.
- Do keep Level 4 chips in their light rose, cream, and peach tones against `#2b2b29` charcoal cards on the `#141413` band.
- Do scope hover animations inside `@media (hover: hover)` and neutralize transforms and transitions under `@media (prefers-reduced-motion: reduce)`.
- Do use native `<dialog>` top-layer behavior (`showModal()`, `closedby="any"` with pointer fallback, and `overscroll-behavior: contain`) without locking `body` scroll.
- Don't include external URLs, remote web fonts, CDN scripts, or third-party branding anywhere inside the theme directory.
