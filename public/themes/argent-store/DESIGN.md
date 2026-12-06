---
version: alpha
name: Argent Store
description: "A self-contained 925 sterling silver jewellery storefront theme featuring hash-routed Home, Collection, and Product Detail views, bespoke inline SVG studio scenes, interactive carousels, a live Filter & Sort drawer, shopping bag state, and verified review histograms."
colors:
  bg: "#ffffff"
  surface: "#ffffff"
  surface-soft: "#faf6f8"
  surface-muted: "#f4eff1"
  pink-bar: "#ffd9e4"
  pink-soft: "#fde2ea"
  pink-soft-hover: "#f9cddb"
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
  chat-green: "#25d366"
  disabled-bg: "#f6eaee"
  disabled-text: "#97858d"
typography:
  wordmark:
    fontFamily: 'Georgia, "Palatino Linotype", "Book Antiqua", "Times New Roman", serif'
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.0
    letterSpacing: "0.2em"
  hero-heading:
    fontFamily: 'Georgia, "Palatino Linotype", "Book Antiqua", "Times New Roman", serif'
    fontSize: 38px
    fontWeight: 600
    lineHeight: 1.18
  section-title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  pdp-title:
    fontFamily: 'Georgia, "Palatino Linotype", "Book Antiqua", "Times New Roman", serif'
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  card-title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 14.5px
    fontWeight: 600
    lineHeight: 1.35
  micro-label:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 11.5px
    fontWeight: 600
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
  button-cart:
    backgroundColor: "{colors.pink-soft}"
    hoverBackgroundColor: "{colors.pink-soft-hover}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  button-primary:
    backgroundColor: "{colors.ink}"
    hoverBackgroundColor: "{colors.ink-hover}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
  button-hero-pill:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
  bestseller-badge:
    backgroundColor: "{colors.badge-rose}"
    textColor: "#ffffff"
    rounded: "{rounded.xs}"
  announcement-bar:
    backgroundColor: "{colors.pink-bar}"
    textColor: "{colors.ink}"
  category-circle:
    borderColor: "{colors.pink-ring}"
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.pill}"
  offers-panel:
    backgroundColor: "{colors.surface-soft}"
    borderColor: "{colors.pink-ring}"
    rounded: "{rounded.md}"
---

# Argent Store Design System

## Overview

Argent Store is a modern, editorial-meets-conversion D2C jewellery storefront tailored for 925 sterling silver collections. It balances airy white product canvases and soft rose-blush merchandising accents with crisp high-contrast ink typography, giving delicate silver silhouettes room to shine on both 390px mobile viewports and 1280px desktop displays.

## Colors

The visual hierarchy pairs a pure white page background (`#ffffff`) and blush-tinted secondary bands (`#faf6f8`) with signature rose accents: `#ffd9e4` for the top announcement ribbon, `#fde2ea` for primary `ADD TO CART` buttons, `#f2a7be` for category circle borders and offer frames, and `#d63d66` for `BESTSELLER` badges. Primary typography and decisive checkout actions (`SHOP NOW`, `Buy it now`, `Apply`) use deep charcoal ink (`#17171c`), while the footer anchors the page in dark slate navy (`#242833`). Discount readouts use crimson (`#c52840`) and stock status uses emerald green (`#198754`). All foreground/background pairs maintain WCAG AA contrast or better.

## Typography

The system pairs two native font stacks with zero external font downloads: a refined serif stack (`Georgia`, `Palatino Linotype`) reserved for the uppercase tracked `ARGENT` wordmark, hero display headlines, brand banner title, and product detail titles; and a clean system sans-serif stack (`-apple-system`, `Segoe UI`, `Roboto`) for navigation, product card metadata, filters, and form inputs. Prices, discounts, review counts, and histogram figures use `font-variant-numeric: tabular-nums` so columns stay aligned.

## Layout

Content lives inside a centered `1240px` maximum-width container with `16px` mobile side gutters expanding to `24px` on tablet and desktop. Section cadence uses generous vertical rhythm (`40px` mobile, `56px` desktop). Grids adapt cleanly without horizontal overflow: category circles shift from 3 columns on phones to 6 columns on desktop; product cards, budget tiles, and occasion tiles shift from 2 columns on phones to 4 columns on desktop; and the product detail page shifts from a stacked mobile column to a sticky two-column split (`1.05fr / 0.95fr`) at `920px`.

## Elevation & Depth

Argent Store keeps surface elevation subtle and tactile. Product cards sit flush on white with `1px` hairline borders (`#ece5e8`) around square media frames, while floating elements such as rating pills, carousel arrows, and testimonial cards use soft ambient shadows (`--shadow-sm`). Hero editorial cards use medium elevation (`--shadow-md`), and native `<dialog>` drawers, search overlays, and zoom lightboxes sit in the top layer with strong shadows (`--shadow-lg`) over a dimmed blurred backdrop.

## Shapes

Corner geometry follows a soft, jewellery-box progression: `6px` (`--radius-xs`) for small tags, payment chips, and copy buttons; `8px` (`--radius-sm`) for buttons, form inputs, and gallery thumbnails; `12px` (`--radius-md`) for square product cards, review panels, and offer cards; `16px` (`--radius-lg`) for hero text cards, budget tiles, and modal frames; and `999px` (`--radius-pill`) for category circles, rating badges, hero CTAs, and icon buttons.

## Components

- **Product Card**: Square `1:1` rounded media container with top-left rose `BESTSELLER` ribbon, bottom-left white rating pill, single-line truncated title, inline compare/sale/discount pricing row, and full-width pale-pink `ADD TO CART` button (or pale disabled `SOLD OUT` state).
- **Drawers & Modals**: Implemented via native `<dialog>` elements (`mobile-drawer`, `filter-drawer`, `cart-drawer`, `search-dialog`, `zoom-dialog`, `info-dialog`) with backdrop click dismissal, Escape handling, `overscroll-behavior: contain`, and focus restoration.
- **Accordions**: Built on native `<details>` and `<summary>` elements with rotating chevron indicators for `Description`, `Product details`, and `Delivery & Returns`.
- **Toast Notifications**: Non-blocking bottom-center notifications rendered in a polite `role="region"` live container whenever items are added to the bag or offer codes are copied.

## Do's and Don'ts

- **Do** keep all product imagery, brand marks, and trust icons as self-contained inline SVGs and CSS gradients with zero external URLs.
- **Do** use `font-variant-numeric: tabular-nums` on every price, savings figure, rating, and counter.
- **Do** scope hover animations inside `@media (hover: hover)` and honor `@media (prefers-reduced-motion: reduce)`.
- **Do** maintain at least `40px–44px` hit areas on interactive icon buttons, stepper controls, and drawer triggers.
- **Don't** introduce external fonts, image CDNs, or third-party scripts.
- **Don't** allow product card price rows or 2-column mobile grids to cause horizontal overflow at `390px`.
- **Don't** hard-code un-tokenized pinks, reds, or greys outside the `:root` palette.
