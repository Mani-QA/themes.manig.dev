---
version: alpha
name: Peak Broking
description: "A self-contained retail brokerage storefront theme featuring validated mobile onboarding forms, transparent zero-fee pricing cards, a live brokerage calculator, interactive CSS/SVG phone and trading desk mockups, accessible native modal dialogs, and scroll-triggered counters."
colors:
  blue: "#3f5bd9"
  blue-hover: "#324cc2"
  blue-soft: "#eef0ff"
  navy: "#2a394e"
  muted: "#5b6b7f"
  bg-light: "#f7f9fc"
  surface: "#ffffff"
  border: "#e3e8f0"
  border-strong: "#cbd5e1"
  green: "#15803d"
typography:
  h1:
    fontFamily: -apple-system
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.15
  body-md:
    fontFamily: -apple-system
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: -apple-system
    fontSize: 13px
    fontWeight: 600
rounded:
  sm: 1px
  md: 10px
  lg: 22px
  xl: 30px
  full: 999px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 12px
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
---

# Peak Broking Design System

## Overview

A self-contained retail brokerage storefront theme featuring validated mobile onboarding forms, transparent zero-fee pricing cards, a live brokerage calculator, interactive CSS/SVG phone and trading desk mockups, accessible native modal dialogs, and scroll-triggered counters. The interface stays phone-first, self-contained, and readable at small widths, with one clear primary action per view.

## Colors

The palette is defined by the color tokens above. Use the primary token for key actions and active states, surface tokens for cards and panels, and text tokens for body copy. Keep contrast at WCAG AA or better for text.

## Typography

Headings use the h1 token, body copy uses body-md, and compact labels use the label token. Keep body text at 16px or larger and use tabular numbers for stats and prices.

## Layout

Spacing follows the spacing scale. Content uses a centered column with generous side padding on desktop and full-width stacking on phones. Interactive regions keep a minimum 44px touch target.

## Elevation & Depth

Cards sit on the page background with a thin border and a soft shadow. Dialogs and drawers sit one level above cards with a stronger shadow and a dimmed backdrop.

## Shapes

Corner radii follow the rounded scale: small controls use the smaller steps, cards use the middle steps, and pills use the largest step.

## Components

Buttons, cards, inputs, and dialogs are built from the tokens above. The primary button uses the button-primary component tokens. Focus rings stay visible on every interactive element.

## Do's and Don'ts

- Do keep one filled primary action per view.
- Do scope hover styles behind `@media (hover: hover)`.
- Do respect `prefers-reduced-motion`.
- Don't add external fonts, images, or links; the theme is self-contained.
- Don't hard-code colors outside the token set.
