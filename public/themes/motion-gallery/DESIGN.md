---
version: alpha
name: Motion Gallery
description: "A pitch-dark curated motion design gallery and marketplace theme pairing a #0A0A0A obsidian ground, #161616-#1F1F1F elevated panels, 8% white hairline rules, crisp white primary ink, #A3A3A3 secondary copy, a peach-to-pink-to-lavender shimmer headline accent, gold Pro crown badges, animated 4:3 WebP card previews, and a dark-violet countdown promo bar."
colors:
  bg: "#0A0A0A"
  surface-1: "#141414"
  surface-2: "#161616"
  surface-3: "#1F1F1F"
  surface-hover: "#262626"
  text-primary: "#FFFFFF"
  text-secondary: "#A3A3A3"
  text-muted: "#737373"
  text-inverse: "#0A0A0A"
  border-hairline: "rgba(255, 255, 255, 0.08)"
  border-medium: "rgba(255, 255, 255, 0.14)"
  border-strong: "rgba(255, 255, 255, 0.24)"
  accent-peach: "#FFB088"
  accent-pink: "#F472B6"
  accent-lavender: "#A78BFA"
  accent-glow: "rgba(244, 114, 182, 0.36)"
  gold: "#F5C451"
  gold-bg: "rgba(20, 17, 10, 0.78)"
  gold-border: "rgba(245, 196, 81, 0.42)"
  badge-top-bg: "rgba(244, 114, 182, 0.16)"
  badge-top-text: "#F9A8D4"
  badge-new-bg: "rgba(167, 139, 250, 0.18)"
  badge-new-text: "#C4B5FD"
  promo-bg-start: "#180F2E"
  promo-bg-mid: "#2C1654"
  promo-bg-end: "#190F30"
  promo-border: "rgba(167, 139, 250, 0.32)"
  focus-ring: "#FFB088"
typography:
  hero-title:
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    fontSize: 71.2px
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  hero-subtext:
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    fontSize: 16.5px
    fontWeight: 400
    lineHeight: 1.55
  footer-heading:
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  brand-wordmark:
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  card-name:
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    fontSize: 13.5px
    fontWeight: 600
    lineHeight: 1.4
  ui-pill:
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.35
  micro-badge:
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    fontSize: 11px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.12em"
  countdown:
    fontFamily: 'ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace'
    fontSize: 12.5px
    fontWeight: 700
    lineHeight: 1.2
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  pill: 9999px
spacing:
  gutter: 12px
  side-pad: 24px
  nav-height: 64px
  row-gap: 18px
  section-pad: 40px
  footer-top: 60px
components:
  eyebrow-pill:
    backgroundColor: "#121215"
    borderColor: "{colors.accent-pink}"
    textColor: "#F2EBF8"
    rounded: "{rounded.pill}"
  hero-cta:
    backgroundColor: "#FFFFFF"
    borderColor: "rgba(255, 255, 255, 0.45)"
    textColor: "{colors.text-inverse}"
    rounded: "{rounded.pill}"
  sort-group:
    backgroundColor: "{colors.surface-2}"
    borderColor: "{colors.border-hairline}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.pill}"
  category-pill:
    backgroundColor: "{colors.surface-2}"
    borderColor: "{colors.border-hairline}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.pill}"
  gallery-card-media:
    backgroundColor: "{colors.surface-2}"
    borderColor: "{colors.border-hairline}"
    rounded: "{rounded.lg}"
  badge-pro:
    backgroundColor: "{colors.gold-bg}"
    borderColor: "{colors.gold-border}"
    textColor: "{colors.gold}"
    rounded: "{rounded.pill}"
  promo-bar:
    backgroundColor: "{colors.promo-bg-mid}"
    borderColor: "{colors.promo-border}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
---

# Motion Gallery Design System

## Overview

Motion Gallery is a dark-first visual showcase built to put moving web interfaces at center stage without chrome distraction. A near-black canvas (`#0A0A0A`) and quiet `#161616`–`#1F1F1F` controls framed by 8% white hairlines let vibrant 4:3 animated WebP previews carry color and kinetic energy. Brand warmth arrives selectively through a peach (`#FFB088`) → pink (`#F472B6`) → lavender (`#A78BFA`) gradient reserved for the aperture logo mark, hero eyebrow border, shimmering display keyword, and active heart interactions, while gold (`#F5C451`) denotes Pro drops and deep violet (`#180F2E` → `#2C1654`) anchors the dismissible bottom countdown bar.

## Colors

The palette separates obsidian surfaces, crisp neutral typography, and targeted spectral signals:

- **Canvas & Surfaces**: Ground `--bg: #0A0A0A`, subtle utility container `--surface-1: #141414`, primary pill and card frame `--surface-2: #161616`, active segmented state `--surface-3: #1F1F1F`, and interactive hover lift `--surface-hover: #262626`.
- **Ink Hierarchy**: High-contrast primary white `--text-primary: #FFFFFF`, calm secondary metadata `--text-secondary: #A3A3A3`, subdued placeholder/copyright ink `--text-muted: #737373`, and obsidian inverse text `--text-inverse: #0A0A0A` for light pills.
- **Hairline Structure**: Default borders stay ultra-subtle at `--border-hairline: rgba(255, 255, 255, 0.08)`, stepping up to `0.14` (`--border-medium`) for interactive menus and `0.24` (`--border-strong`) on card hover and active states.
- **Signature Spectrum**: `--accent-peach: #FFB088`, `--accent-pink: #F472B6`, and `--accent-lavender: #A78BFA` power the brand mark, gradient eyebrow pill, shimmering hero word with `--accent-glow`, and liked heart highlights.
- **Premium & Promo Signals**: Pro badges use `--gold: #F5C451` over `--gold-bg: rgba(20, 17, 10, 0.78)` with `--gold-border: rgba(245, 196, 81, 0.42)`. Micro-badges tint pink (`TOP`) and lavender (`NEW`). The fixed bottom bar uses a dark violet gradient (`#180F2E` → `#2C1654` → `#190F30`) with `--promo-border: rgba(167, 139, 250, 0.32)`.

## Typography

Zero-dependency system font stacks deliver sharp geometric legibility and tabular alignment:

- **Display & UI Sans (`--font-sans`)**: `"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` styles every heading, control, and caption. The uppercase two-line hero H1 scales smoothly via `clamp(2.15rem, 4.1vw, 4.45rem)` at `1.02` leading and `-0.035em` tracking (~71px on 1920px desktop, ~34px on 390px mobile). Card names sit at `13.5px` semibold with right-aligned `12px` secondary categories.
- **Tabular Monospace (`--font-mono`)**: `ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace` paired with `font-variant-numeric: tabular-nums` keeps the live bottom-bar countdown timer (`HH:MM:SS`) and like counts free of horizontal jitter as digits tick.

## Layout

- **Sticky 64px Navigation Bar**: Full-bleed translucent bar (`rgba(10, 10, 10, 0.84)` with `14px` backdrop blur and bottom hairline) aligned to `24px` side padding. Desktop pairs brand + `Sites` / `Dashboards` / search trigger left with `MCP`, `Backgrounds` (`TOP`), `Academy`, `Studio` (`NEW`), `3D`, `Affiliate`, `Submit`, `Contact`, and `Sign up` right; viewports `<= 1180px` collapse cleanly into search + hamburger controls opening an accessible mobile drawer.
- **Compact Centered Hero**: Centered vertical stack (`min-block-size: 332px`, `padding: 46px 24px 38px`) beneath an ambient radial glow, keeping the filter toolbar and the top row of animated gallery cards visible above the fold on desktop.
- **Single-Row Filter Toolbar**: Combines the left `Featured` / `Popular` / `Recent` segmented pill, a `flex: 1 1 0%` horizontally scrolling 16-pill category rail with left/right fade masks and chevron buttons, and the right-aligned `Pricing` dropdown pill. Below `1024px`, the category rail wraps smoothly onto its own full-width row.
- **5-Column to 2-Column Gallery Grid**: Uses `padding-inline: 24px` and `12px` horizontal gutters across `5` columns (`> 1440px`), `4` columns (`<= 1440px`), `3` columns (`<= 1024px`), and `2` columns (`<= 680px`, including `390px` mobile). Body `overflow-x: clip` prevents accidental sideways scroll.
- **Footer & Floating Promo Bar**: Centered stack footer carries extra bottom clearance (`120px` desktop, `136px` mobile) that tightens automatically (`body.promo-dismissed`) once the fixed bottom promo bar is closed.

## Components

- **Gallery Card (`.gallery-card`)**: Combines a `4 / 3` media frame (`border-radius: 16px`, `1px solid var(--border-hairline)`) displaying `<img src="img/preview-XX.webp">` with a top-left frosted gold `PRO` crown pill on premium items, a top-right heart like pill (revealed on hover, `:focus-within`, `.is-liked`, and touch devices), and a clean `name / category` caption row below.
- **Hero Shimmer Lockup (`.hero-shimmer`)**: Clips a `220%`-wide peach-pink-lavender gradient to the final headline word with soft pink drop-shadow glow and a continuous `5.4s` horizontal flow animation that pauses immediately under `@media (prefers-reduced-motion: reduce)`.
- **Scrollable Category Rail (`.category-rail-wrap`)**: Native swipeable horizontal flex scroller with `scroll-snap-type: x proximity`, dynamic edge fade gradients, and previous/next chevron buttons that auto-hide at rail boundaries.
- **Pricing Menu (`.pricing-dropdown`)**: Accessible `role="menu"` / `role="menuitemradio"` dropdown pill supporting pointer and `Escape` dismissal, updating both the pill label and live gallery filtering.
- **Dismissible Countdown Bar (`.promo-bar`)**: Floating bottom bar (`max-inline-size: 860px`) housing the `PRO PASS · 40% OFF` pill, ticking `HH:MM:SS` `<time>` element, white-gradient `Claim Pro` CTA, and close button.
- **Native Lightbox & Form Dialogs (`.modal-dialog`)**: Uses `<dialog>` `.showModal()` for full-size animated WebP inspection (with synced like button) and offline account/submission forms with `:user-invalid` styling.

## Do's and Don'ts

- Do keep card previews strictly `4 / 3` with `16px` border radius and local animated/static WebP `<img>` assets so grids stay fast and layout-shift free.
- Do reveal hover-only card controls (like pills) on `:focus-within` and `@media (hover: none)` so keyboard and touch users always have full access.
- Do pause the hero shimmer gradient and collapse transitions when `prefers-reduced-motion: reduce` is enabled.
- Do reserve the peach-pink-lavender spectrum and gold crown accents for focal points so the `#0A0A0A` dark gallery remains calm and scannable.
- Don't introduce MP4/WebM videos, external image/font URLs, or third-party scripts into the theme directory.
- Don't let the fixed bottom promo bar cover footer links or crowd the `390px` mobile viewport into horizontal overflow.
