---
version: alpha
name: MCP Shelf
description: "A clean full-width MCP server marketplace directory with live search, segmented runtime and auth filters, 3-column icon-tile listings, and hash-routed server detail pages with multi-app configuration tabs."
colors:
  bg: "#ffffff"
  surface: "#ffffff"
  surface-subtle: "#f4f4f6"
  surface-hover: "#ebebef"
  border: "#ececf0"
  border-strong: "#dedee4"
  text: "#111113"
  text-secondary: "#48484c"
  text-muted: "#8a8a8e"
  text-faint: "#aeaeb4"
  accent: "#f06423"
  accent-hover: "#d95417"
  primary-bg: "#111113"
  primary-hover: "#27272b"
  primary-text: "#ffffff"
  verified-bg: "#ebf3ff"
  verified-text: "#1d5bd6"
  verified-icon: "#2563eb"
typography:
  hero-title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.03em"
  detail-title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.03em"
  section-heading:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 17px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "-0.015em"
  detail-heading:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body-lg:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  row-title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body-sm:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  meta:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.35
  code:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace'
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sm: 8px
  md: 10px
  lg: 14px
  pill: 9999px
spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 20px
  space-6: 24px
  space-8: 32px
  space-11: 44px
  space-12: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary-bg}"
    textColor: "{colors.primary-text}"
    rounded: "{rounded.md}"
  search-input:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
  segmented-control:
    backgroundColor: "{colors.surface-subtle}"
    activeBackgroundColor: "{colors.bg}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.md}"
  icon-tile:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    rounded: "{rounded.md}"
  summary-panel:
    backgroundColor: "{colors.surface-subtle}"
    rounded: "{rounded.lg}"
  install-card:
    backgroundColor: "{colors.bg}"
    borderColor: "{colors.border}"
    rounded: "{rounded.lg}"
  verified-pill:
    backgroundColor: "{colors.verified-bg}"
    textColor: "{colors.verified-text}"
    rounded: "{rounded.pill}"
---

# MCP Shelf Design System

## Overview

MCP Shelf is an airy, utilitarian directory designed for scanning large registries of Model Context Protocol servers without visual clutter. It pairs a pure white full-width canvas with crisp hairline dividers, neutral light-gray interactive surfaces, colored inline SVG glyphs framed in white icon tiles, and a restrained orange brand mark. Every server listing opens a structured detail route with copyable setup blocks tailored to six AI apps.

## Colors

The palette is anchored on `#ffffff` for primary surfaces and `#111113` for high-contrast titles and primary actions. Supporting hierarchy relies on three calibrated neutral grays: `#48484c` for descriptions, navigation links, and emphasis tails in metadata lines; `#8a8a8e` for section labels, subtitles, and field captions; and `#aeaeb4` for counts and separators. Hairline rules use `#ececf0` (escalating to `#dedee4` on interactive buttons and focused inputs), and recessed controls, tracks, summary panels, and code blocks fill with `#f4f4f6`. Warm orange (`#f06423`) is reserved for the asterisk brand mark, keyboard focus outlines, and subtle row-title hover feedback. Verification badges use crisp blue (`#2563eb` icon, `#ebf3ff` pill fill, `#1d5bd6` pill text).

## Typography

All interface copy renders in the native system sans-serif stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`) for instant zero-latency rendering. Display titles tighten letter-spacing to `-0.03em` (`34px` weight `600` for the marketplace `h1` on desktop, stepping down to `28px` on mobile; `32px` desktop / `26px` mobile on server detail headers). Directory section headings sit at `17px` weight `500` in muted gray paired with tabular-numeric counts, while detail section headings use `17px` weight `600` in primary ink. Server row names use `15px` weight `600`, single-line descriptions use `14px`, and metadata lines use `13px`. Server endpoints, tool identifiers, and configuration snippets render in the system monospace stack at `13px`.

## Layout

MCP Shelf uses a full-width page layout with no centered max-width column, maintaining `32px` horizontal gutters on desktop and `16px` on mobile. The top header holds a fixed `57px` height with a bottom hairline; desktop navigation links align right and hide below `768px` so mobile keeps a clean brand bar. On the home route, the search input (`380px` desktop) sits beside the segmented filter control and stacks cleanly full-width on mobile. Server rows flow in 3 equal columns at `1024px+` (`32px` column gap), 2 columns from `640px` to `1023px`, and 1 column below `640px`. Detail views split into a fluid main column alongside a `300px` right metadata rail (`56px` gap) on desktop and stack vertically below `960px`.

## Elevation & Depth

Surface hierarchy relies primarily on `1px` hairlines (`#ececf0`) and flat tint steps (`#ffffff` vs `#f4f4f6`) rather than heavy drop shadows. Only two elements carry elevation: the active white pill inside the segmented filter control (`0 1px 2px rgba(17, 17, 19, 0.08), 0 0 0 1px rgba(17, 17, 19, 0.04)`) and the top-layer submit preview dialog (`0 20px 48px rgba(17, 17, 19, 0.16)`). All hover styles are scoped inside `@media (hover: hover)` to prevent sticky hover artifacts on touch devices.

## Shapes

Corner radii follow a compact four-step scale: `8px` (`sm`) for segmented active pills, tab pills, small `28px` icon tiles, and compact copy buttons; `10px` (`md`) for the search field, segmented track, `40px` server icon tiles, primary `Install` and share buttons, and code blocks; `14px` (`lg`) for `64px` detail icon tiles, summary metadata panels, bordered AI-app install cards, and modal dialogs; and `9999px` (`pill`) for `Verified` and `Community` status pills.

## Components

Key components include the `57px` top bar with 6-ray orange asterisk mark and desktop navigation; the toolbar combining a `380px` clearable search box with a 4-segment `aria-pressed` filter track; hairline-separated server rows pairing a `40px` bordered white icon tile with a verified checkmark, single-line ellipsis description, and three-part metadata line; the detail header with CSS-separated breadcrumbs, `64px` icon tile, share button, and black `Install` button; the `#f4f4f6` server summary panel with inline endpoint copy; the bordered multi-app install card with horizontally scrollable `role="tablist"` tabs, arrow-key focus management, and copyable monospace snippets; and the `300px` right metadata rail with verified pill, runtime, authorization, and version details.

## Do's and Don'ts

- Do keep the directory canvas full-width with `32px` desktop and `16px` mobile gutters so three columns breathe naturally across wide screens.
- Do reserve orange (`#f06423`) strictly for the brand mark, focus rings, and subtle interactive title highlights.
- Do truncate server row descriptions cleanly to a single line with ellipsis so grid rows align horizontally across all three columns.
- Do provide visible `:focus-visible` outlines, semantic landmarks, `aria-label` attributes on icon-only buttons, and clipboard fallbacks.
- Don't add external URLs, remote web fonts, CDN scripts, or third-party images anywhere in theme files.
- Don't reuse real third-party server brand names, descriptions, or logos in placeholder catalog data.
