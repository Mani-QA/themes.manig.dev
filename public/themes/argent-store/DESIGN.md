---
version: alpha
name: Argent Store
description: "A self-contained 925 sterling silver jewellery storefront theme featuring a two-row non-sticky desktop header with centered pill search, full-bleed hero/triptych/brand-story carousels, 4:5 portrait product cards, scalloped budget badges, single-review testimonials, narrowed collection grid with toolbar sorting and collapsible facet drawer, and a square-edged product detail view with ring-size pills."
colors:
  bg: "#ffffff"
  surface: "#ffffff"
  surface-soft: "#faf6f8"
  surface-muted: "#f4eff1"
  surface-gray: "#f5f5f7"
  border-gray: "#e5e5ea"
  pink-bar: "#ffd9e4"
  pink-soft: "#fde2ea"
  pink-soft-hover: "#f9cddb"
  pink-badge: "#f8c8d8"
  pink-ring: "#f2a7be"
  badge-rose: "#d63d66"
  discount-red: "#c52840"
  ink: "#17171c"
  ink-hover: "#2d2f38"
  ink-secondary: "#4a4d57"
  ink-muted: "#707380"
  border: "#ece5e8"
  border-strong: "#d4cbd0"
  footer-bg: "#242833"
  footer-surface: "#2f3442"
  footer-text: "#f3f4f7"
  footer-muted: "#b4bac8"
  star-gold: "#e5a51d"
  stock-green: "#198754"
  stock-amber: "#b45309"
  chat-green: "#25d366"
  disabled-bg: "#f6eaee"
  disabled-text: "#97858d"
typography:
  wordmark:
    fontFamily: 'Georgia, "Palatino Linotype", "Book Antiqua", "Times New Roman", serif'
    fontSize: 25px
    fontWeight: 600
    lineHeight: 1.0
    letterSpacing: "0.2em"
  hero-headline:
    fontFamily: 'Georgia, "Palatino Linotype", "Book Antiqua", "Times New Roman", serif'
    fontSize: 54px
    fontWeight: 400
    lineHeight: 1.18
  section-title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  pdp-title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 25px
    fontWeight: 400
    lineHeight: 1.28
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  card-title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 14.5px
    fontWeight: 400
    lineHeight: 1.35
  micro-label:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.14em"
rounded:
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  pill: 999px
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
  space-14: 56px
components:
  header-search-pill:
    backgroundColor: "{colors.surface-soft}"
    borderColor: "{colors.border-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  button-cart:
    backgroundColor: "{colors.pink-soft}"
    hoverBackgroundColor: "{colors.pink-soft-hover}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
  button-outline-ink:
    backgroundColor: "#ffffff"
    borderColor: "{colors.ink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
  button-primary:
    backgroundColor: "{colors.ink}"
    hoverBackgroundColor: "{colors.ink-hover}"
    textColor: "#ffffff"
    rounded: "{rounded.xs}"
  bestseller-tab:
    backgroundColor: "{colors.badge-rose}"
    textColor: "#ffffff"
    rounded: "0 0 6px 0"
  trust-pink-card:
    backgroundColor: "{colors.pink-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  budget-scallop-badge:
    backgroundColor: "{colors.pink-badge}"
    borderColor: "{colors.pink-ring}"
    textColor: "{colors.ink}"
  offers-box:
    backgroundColor: "{colors.surface-gray}"
    borderColor: "{colors.border-gray}"
    rounded: "{rounded.xs}"
  size-pill:
    backgroundColor: "#ffffff"
    selectedBackgroundColor: "{colors.ink}"
    borderColor: "{colors.border-strong}"
    rounded: "{rounded.pill}"
---

# Argent Store Design System

## Overview

Argent Store is a clean, desktop-first D2C 925 sterling silver jewellery storefront balancing airy white merchandising canvases, blush pink signature cards and scalloped seals, and restrained regular-weight typography across 390px mobile and 1280px+ desktop viewports.

## Colors

The visual palette anchors on crisp white (`#ffffff`), soft blush (`#faf6f8`), and neutral gray (`#f5f5f7` for plain product offer panels). Signature rose tones appear in the rotating announcement ribbon (`#ffd9e4`), wide rounded trust cards and home `ADD TO CART` / attached delivery `Check` buttons (`#fde2ea`), scalloped budget seals (`#f8c8d8` / `#f2a7be`), and flush top-left `BESTSELLER` corner tabs (`#d63d66`). Primary copy, `View all` buttons, selected ring-size pills, and `Buy it now` CTAs use deep charcoal ink (`#17171c`), while the footer anchors in dark slate (`#242833`). Discount readouts use crimson (`#c52840`), low-stock dots use amber (`#b45309`), and successful delivery feedback uses emerald green (`#198754`).

## Typography

Two zero-dependency system font stacks define the hierarchy: a refined serif (`Georgia`, `Palatino Linotype`) for the tracked uppercase `ARGENT` wordmark, full-bleed hero/triptych/brand headlines, scalloped badge prices, testimonial quotes, and collection banner titles; and clean system sans-serif (`-apple-system`, `Segoe UI`, `Roboto`) at regular weight (`400`) for centered section headings, product card titles, and product detail titles. All prices, savings, ring sizes, and counts use `font-variant-numeric: tabular-nums`.

## Layout

Standard page sections sit within a `1240px` container, the Home trust strip expands to a wider `1360px` container so the four rounded pink cards breathe wider than text columns, and the Collection product grid narrows to `1100px` for focused browsing. Hero, Triptych, Brand Slideshow, and Collection Banner bands span full viewport width (`100%`). The header is non-sticky: two rows on desktop (row 1: logo left, centered pill search, account/bag right; row 2: centered category navigation) and a single row on mobile (hamburger, centered logo, action icons, plus search inside the navigation drawer).

## Shapes & Elevation

Product cards use tall `4:5` portrait frames (`8px` radius) with flush top-left corner bestseller tabs (`0 0 6px 0`) and pill rating chips bottom-left. The product detail gallery uses crisp square-edged frames (`0px` radius) for both the main stage and the 5-thumbnail strip beneath. Native `<dialog>` drawers and search/info modals use `--shadow-lg` in the top layer over a subtly dimmed backdrop.

## Components

- **Product Card**: `4:5` portrait SVG studio frame, optional flush top-left `BESTSELLER` corner tab (home only; omitted on collection and related grids), bottom-left white rating pill, regular-weight truncated name, tabular compare/sale/discount price row, and optional pale-pink `ADD TO CART` button (omitted on PDP related cards).
- **Scalloped Budget Badges**: Inline 16-lobe pink rosette SVG seals (`Under ₹1999`, `Under ₹2999`, `Under ₹4999`, `Under ₹7999`) with the price label repeated cleanly below each badge.
- **Collection Toolbar & Filter Drawer**: Left `Filter` trigger + right inline `Sort by` dropdown and product count; slide-over drawer with collapsed `<details>` facet rows (`Product type`, `Availability`, `Price`) and `Clear all` / `Apply` controls.
- **PDP Buy Box & Supporting Blocks**: Selectable ring-size pills (`12`–`20`) for ring products, side-by-side quantity stepper + white-outline `Add to cart` row above full-width black `Buy it now`, plain 2x2 line-icon guarantees, estimated delivery range with attached pink `Check` pincode control, plain gray offers box, payment methods line, and three collapsed-by-default `<details>` accordions (`Description`, `Jewellery Care`, `Share`).

## Do's and Don'ts

- **Do** keep all jewellery scenes, hero/triptych/brand backdrops, scalloped badges, and icons as self-contained inline SVGs with zero external URLs.
- **Do** keep the header non-sticky and keep all product accordions and filter drawer facets collapsed by default.
- **Do** honor `@media (hover: hover)` and `@media (prefers-reduced-motion: reduce)`.
- **Don't** introduce external fonts, image URLs, or third-party libraries.
- **Don't** allow horizontal overflow at `390px` or `1280px` on any route.
