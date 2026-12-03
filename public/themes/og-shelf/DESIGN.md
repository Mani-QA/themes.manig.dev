---
version: alpha
name: OG Shelf
description: "A clean curated Open Graph image and motion preview directory theme featuring live search, count-labeled category, page-type, and media filters, brand views, native detail and recent-additions modals, and persistent light/dark chrome."
colors:
  bg: "#ffffff"
  surface: "#ffffff"
  surface-elevated: "#ffffff"
  control-bg: "#f4f4f4"
  control-hover: "#ebebeb"
  secondary-bg: "#e7e7e7"
  secondary-hover: "#dcdcdc"
  primary-bg: "#000000"
  primary-hover: "#222222"
  primary-text: "#ffffff"
  text: "#000000"
  text-secondary: "#555555"
  text-muted: "#7d7d7d"
  accent: "#ff5a1f"
  focus-ring: "#ff5a1f"
  dark-bg: "#0e0e10"
  dark-surface: "#161619"
  dark-surface-elevated: "#1b1b1f"
  dark-control-bg: "#1e1e22"
  dark-secondary-bg: "#27272d"
  dark-text: "#f5f5f7"
  dark-text-secondary: "#b4b4bc"
  dark-text-muted: "#8b8b94"
typography:
  wordmark:
    fontFamily: '"gt standard l", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  dialog-title:
    fontFamily: '"gt standard l", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body-md:
    fontFamily: '"gt standard l", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  control-label:
    fontFamily: '"gt standard l", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.3
  caption:
    fontFamily: '"gt standard l", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
  meta-mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  pill: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary-bg}"
    textColor: "{colors.primary-text}"
    rounded: "{rounded.pill}"
  button-secondary:
    backgroundColor: "{colors.secondary-bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
  filter-control:
    backgroundColor: "{colors.control-bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
  meta-pill:
    backgroundColor: "{colors.control-bg}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.pill}"
  card-thumbnail:
    backgroundColor: "{colors.control-bg}"
    rounded: "{rounded.lg}"
---

# OG Shelf Design System

## Overview

OG Shelf is a quiet, high-clarity visual directory designed to put Open Graph cards and motion previews first. A centered single-column layout on a pure white canvas minimizes chrome so the 16:9 thumbnails carry the visual weight, while rounded light-gray controls, live count-labeled selects, brand views, and native `<dialog>` inspection modals keep browsing fast and effortless.

## Colors

Light mode anchors on pure white (`#ffffff`) with crisp black primary text (`#000000`), secondary labels in `#555555`, and muted captions/metadata in `#7d7d7d`. Interactive fields, filter dropdowns, and pills use a soft neutral fill (`#f4f4f4`), secondary action buttons use `#e7e7e7`, and the primary action button uses solid black (`#000000`) with white text (`#ffffff`). Warm orange (`#ff5a1f`) is reserved strictly for the compact square logo mark, the recent-additions indicator dot, and focus rings. Dark mode shifts chrome to deep charcoal surfaces (`#0e0e10` background, `#1b1b1f` modals, `#1e1e22` controls, `#f5f5f7` text, inverted white primary button) while keeping OG card artwork vibrant and legible behind subtle hairline framing.

## Typography

All interface copy uses `"gt standard l", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` with tight optical tracking on the `17px` wordmark and `18px` modal/brand headings. Body copy and taglines sit at `15px`, filter controls at `14px` on desktop (`16px` on phones to prevent mobile zoom), and card captions and metadata pills at `12px–13px`. Route paths inside brand-view captions and detail breadcrumbs render in the native monospace stack (`12px`), and all counts, dates, and video durations apply `font-variant-numeric: tabular-nums`.

## Layout

Content sits within a centered `1120px` max-width single column with `24px` horizontal padding on desktop (`16px` on narrow phones) and generous vertical breathing room. The filter bar pairs a flexible search input with three compact rounded selects that wrap gracefully on tablets and stack cleanly into a single column on phones. Cards flow in a 3-column grid on desktop (`20px` column gap, `28px` row gap), 2 columns below `920px`, and 1 column below `620px` with zero horizontal overflow across viewports.

## Elevation & Depth

Directory cards are borderless and sit flat on the canvas with an inset `1px` hairline ring so pale thumbnails remain cleanly framed against `#ffffff` and dark thumbnails remain framed against `#0e0e10`. Pointer hover states (strictly scoped inside `@media (hover: hover)`) lift thumbnails by `2px` with a soft ambient shadow. Modal dialogs render in the browser top layer above a translucent blurred backdrop (`rgba(0, 0, 0, 0.48)` in light mode, `rgba(0, 0, 0, 0.72)` in dark mode) with `overscroll-behavior: contain` on both the modal and its backdrop.

## Shapes

Radii scale deliberately across tiers: `8px` (`sm`) for small marks, `12px` (`md`) for search inputs and dropdown filters, `16px` (`lg`) for 16:9 card thumbnails and the brand identity banner, `20px` (`xl`) for modal dialog surfaces, and `9999px` (`pill`) for buttons, attribution/metadata pills, sort selector, video duration badges, and overlapping circular recent-addition avatars.

## Components

Core components include the top bar with orange square mark, compact wordmark, and light/dark toggle; the muted tagline paired with a light-gray attribution pill; the overlapping 5-avatar recent-additions strip and modal trigger; the wide search bar with clear button and three count-labeled filter dropdowns; the results header with tabular count and Featured/Latest sort; the brand identity banner with copyable domain and `All brands` reset pill; borderless 16:9 inline-SVG thumbnail buttons with translucent video duration badges; the centered detail `<dialog>` with next-card navigation, metadata pills, local download, and clipboard URL copy; and the floating back-to-top pill button.

## Do's and Don'ts

- Do reserve warm orange (`#ff5a1f`) strictly for the logo mark, tiny status accents, and keyboard focus outlines.
- Do keep cards borderless with a subtle inset hairline ring so both light and dark OG artworks stay crisp in either theme.
- Do scope all `:hover` styles inside `@media (hover: hover)` and respect `prefers-reduced-motion`.
- Do keep native `<dialog>` elements with `closedby="any"` (plus pointer fallback) and `overscroll-behavior: contain` rather than locking root `body` scroll.
- Don't add external URLs, remote images, remote web fonts, or package/shell commands anywhere in theme files.
- Don't reuse real third-party brand names, domains, or catalogued OG assets in placeholder data.
