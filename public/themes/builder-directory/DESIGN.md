---
version: alpha
name: Builder Directory
description: "A crisp white-canvas makers directory built on hairline borders, monospace metadata, diagonal level ribbons, pill controls, and structured builder profile views with activity heatmaps."
colors:
  bg-page: "#ffffff"
  bg-surface: "#ffffff"
  bg-subtle: "#f7f8fa"
  bg-muted: "#f3f4f6"
  text-primary: "#0b0c10"
  text-secondary: "#374151"
  text-muted: "#6e7078"
  border-hairline: "rgba(11, 12, 16, 0.10)"
  border-solid: "#e5e7eb"
  border-strong: "rgba(11, 12, 16, 0.20)"
  btn-black: "#0b0c10"
  btn-black-hover: "#24262e"
  btn-search: "#737373"
  btn-search-hover: "#5c5c5c"
  accent-blue: "#1d9bf0"
  accent-sky: "#38bdf8"
  focus-ring: "#1d9bf0"
  lvl-5-bg: "#059669"
  lvl-4-bg: "#0284c7"
  lvl-3-bg: "#0891b2"
  lvl-2-bg: "#6b7280"
  heat-0: "#eef0f3"
  heat-1: "#bae6fd"
  heat-2: "#38bdf8"
  heat-3: "#0284c7"
  heat-4: "#0b0c10"
typography:
  profile-name:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 26px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  brand-wordmark:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  card-name:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.3
  card-bio:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 12px
    fontWeight: 400
    lineHeight: 20px
  stat-number:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.3
  control-label:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.2
  mono-handle:
    fontFamily: 'ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, "Liberation Mono", monospace'
    fontSize: 10px
    fontWeight: 500
    lineHeight: 1.3
  mono-ribbon:
    fontFamily: 'ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, "Liberation Mono", monospace'
    fontSize: 8.5px
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "0.06em"
rounded:
  xs: 6px
  sm: 8px
  md: 10px
  lg: 14px
  card: 18px
  pill: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 44px
components:
  primary-pill-btn:
    backgroundColor: "{colors.btn-black}"
    borderColor: "{colors.btn-black}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
  outline-pill-btn:
    backgroundColor: "{colors.bg-surface}"
    borderColor: "{colors.border-hairline}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.pill}"
  search-input:
    backgroundColor: "{colors.bg-surface}"
    borderColor: "{colors.border-hairline}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
  search-button:
    backgroundColor: "{colors.btn-search}"
    borderColor: "{colors.btn-search}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
  filters-button:
    backgroundColor: "{colors.bg-surface}"
    borderColor: "{colors.border-hairline}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
  builder-card:
    backgroundColor: "{colors.bg-surface}"
    borderColor: "{colors.border-hairline}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.card}"
  metric-card:
    backgroundColor: "{colors.bg-surface}"
    borderColor: "{colors.border-hairline}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
---

# Builder Directory Design System

## Overview

Builder Directory is a high-signal, pure-white directory and maker profile interface designed for rapid scanning across dozens of independent builders. Quiet monochrome surfaces and thin hairlines frame vibrant geometric monogram avatars, diagonal corner level ribbons, and structured profile metrics without visual clutter.

## Colors

The palette relies on high-contrast black ink on pure white surfaces, reserving color strictly for semantic level ribbons, interactive profile links, focus rings, and heatmap intensity:

- **Canvas & Surfaces**: Pure white page and card surfaces (`#ffffff`), soft subtle wells (`#f7f8fa`), and light neutral chips (`#f3f4f6`).
- **Ink & Hairlines**: Primary obsidian ink (`#0b0c10`), secondary body copy (`#374151`), muted metadata (`#6e7078`), hairline borders (`rgba(11, 12, 16, 0.10)` / `#e5e7eb`), and interactive border states (`rgba(11, 12, 16, 0.20)`).
- **Controls & Accents**: Solid black primary actions (`#0b0c10`, hover `#24262e`), neutral gray search action (`#737373`, hover `#5c5c5c`), and sky-blue link/tab accents (`#1d9bf0` and `#38bdf8`).
- **Level Ribbons**: Emerald (`#059669`) for `LVL 5 Pioneer`, sky (`#0284c7`) for `LVL 4 Architect`, cyan (`#0891b2`) for `LVL 3 Crafter`, and slate gray (`#6b7280`) for `LVL 2 Explorer`.
- **Heatmap Ramp**: Five-step sequence from cool gray (`#eef0f3`) through sky blues (`#bae6fd`, `#38bdf8`, `#0284c7`) to deep obsidian (`#0b0c10`).

## Typography

A crisp system sans-serif stack anchors names, bios, and controls while monospace type distinguishes handles, join cohorts, level ribbons, and compact metrics:

- **Brand Wordmark**: `15px` bold italic sans (`-0.025em` tracking) paired with a `28px` black rounded-square mark.
- **Directory Card Type**: `13px` semibold (`600`) builder name, `10px` monospace handle and uppercase `JOINED OCT 2026` label, `12px` / `20px` muted two-line bio, and `14px` bold tabular-numeral follower stats.
- **Toolbar & Controls**: `13px` input text and placeholders, `13px` semibold pill controls, and `13px` count line pairing bold totals with muted range text.
- **Profile Header**: `26px` bold (`-0.025em` tracking) name (`22px` on mobile), `13px` monospace handle, `14px` bio with `#1d9bf0` links, and `22px` bold tabular metric values.

## Layout

- **Header**: Sticky `56px` white bar on desktop (`64px` on mobile for larger `40px` pill touch targets) with a thin bottom hairline, brand left, and `Log in` + `Start free` pills right.
- **Directory Column**: Centered `1044px` content track (`x = 118px` on a `1280px` desktop viewport), keeping the toolbar, count bar, and 3-column card grid locked to one vertical rail.
- **Toolbar**: Row 1 pairs a full-flex `44px` search input with `Filters` and `Search` buttons; Row 2 right-aligns the `40px` sort pill with `Feed` and `Cards` pills; below sits the count line and hairline divider. On mobile (`< 768px`), search spans full width above a 2-column `Filters` + `Search` row, followed by a full-flex sort pill alongside icon-only `Feed` and `Cards` buttons.
- **Cards & Feed Grid**: Desktop `Cards` uses 3 equal columns (`340px` each, `12px` gap) collapsing to 2 columns on tablet and 1 column on mobile. `Feed` switches to single-column wide rows with tags and a right-hand stats/location rail on desktop.
- **Profile Detail (`#/builder/<handle>`)**: Top bar with Back pill and `Builder` / `Posts` tabs, sub-tab pills (`Overview`, `Details`, `Work`, `Stack`), left-avatar hero section, hairline divider, and a two-column lower grid pairing the "What I'm looking for" list and full-width Contact button on the left with a 2×2 metric grid and 16-week activity heatmap on the right.
- **Footer**: White surface with top hairline, left brand/tagline/social/chips column, five uppercase navigation columns (`Tools`, `Features`, `About`, `Legal`, `Compare`), and a bottom copyright bar.

## Elevation & Depth

Cards sit cleanly on the white page via `1px` hairline borders (`rgba(11, 12, 16, 0.10)`) and a whisper-light rest shadow (`0 1px 2px rgba(11, 12, 16, 0.04)`). Pointer hover—strictly scoped inside `@media (hover: hover)`—darkens the border (`rgba(11, 12, 16, 0.20)`), raises the card by `1px`, and adds a soft ambient lift (`0 8px 20px rgba(11, 12, 16, 0.07)`). Popovers (`0 12px 32px rgba(11, 12, 16, 0.12)`) and native modal dialogs (`0 20px 56px rgba(11, 12, 16, 0.22)` with translucent backdrop blur) establish clear top-layer separation.

## Shapes

- **18px (`card`)**: Builder cards, post cards, empty states, and modal dialog frames.
- **14px (`lg`)**: Filter popover panel, profile metric cards, heatmap container, and project/stack cards.
- **10px (`md`)**: Search input, modal inputs, full-width Contact button, and status toasts.
- **8px (`sm`)**: `Filters` button, gray `Search` button, and brand logo square.
- **999px (`pill`)**: Header CTAs, sort select, `Feed`/`Cards` toggles, profile sub-tabs, level and location badges, and circular `56px`/`88px` avatars.

## Components

- **Builder Card**: Interactive anchor (`#/builder/<handle>`) with `13px 54px 13px 14px` top padding to clear the `45deg` corner level ribbon, monospace `JOINED` header, `56px` local SVG geometric avatar, truncated name/handle, 2-line clamped bio, hairline divider, and tabular Following/Followers footer.
- **Filters Popover**: Anchored panel beneath `Filters` containing level checkboxes with colored dot indicators, a joined-month select, and Reset/Apply actions; closes on Apply, Close, outside click, or Escape.
- **Profile Tabs & Sub-Tabs**: Accessible `tablist` controls separating `Builder` and `Posts (3)` with a `#1d9bf0` active underline, plus monochrome pill sub-tabs (`Overview` black active) switching lower content views.
- **Activity Heatmap**: Seven-row, sixteen-column grid of `12px` rounded squares (`4px` gap) rendered from deterministic builder logs, exposed via `role="img"` with a descriptive `aria-label` summary and a five-swatch `Less`–`More` legend.
- **Auth & Info Dialogs**: Native `<dialog closedby="any">` modals opened with `showModal()`, styled with `overscroll-behavior: contain` on modal and backdrop, and paired with accessible close buttons and Escape dismissal.

## Do's and Don'ts

- Do keep extra right padding (`54px`) on builder cards so diagonal level ribbons never collide with names, handles, or joined dates.
- Do render all avatars locally as deterministic inline SVG monograms and geometric motifs without external image URLs.
- Do preserve tabular numerals (`font-variant-numeric: tabular-nums`) on follower counts, stats cards, and post upvote controls.
- Do label every icon-only control (mobile Feed/Cards toggles, close buttons, bookmark/copy actions) and summarize the heatmap with `aria-label`.
- Don't introduce external URLs, remote fonts, third-party CDN scripts, or unlabelled interactive divs.
- Don't hide header `Log in` and `Start free` pills on mobile or shrink their touch targets below `40px`.
