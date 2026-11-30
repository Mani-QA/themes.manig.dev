---
version: alpha
name: Kick Search
description: "An original monochrome sneaker and streetwear search storefront theme featuring a black header, horizontally scrollable uppercase category navigation, live search and multi-facet filters, inline SVG product artwork, a native quick view modal, and a persistent cart drawer."
colors:
  bg-page: "#ffffff"
  bg-subtle: "#f6f6f6"
  bg-stage: "#f2f2f3"
  bg-dark: "#09090a"
  bg-dark-elevated: "#141416"
  bg-dark-hover: "#1f1f23"
  ink-primary: "#0a0a0b"
  ink-secondary: "#52525b"
  ink-muted: "#71717a"
  ink-inverse: "#ffffff"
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
  md: 8px
spacing:
  xs: 2px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 10px
components:
  button-primary:
    backgroundColor: "{colors.bg-page}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
---

# Kick Search Design System

## Overview

An original monochrome sneaker and streetwear search storefront theme featuring a black header, horizontally scrollable uppercase category navigation, live search and multi-facet filters, inline SVG product artwork, a native quick view modal, and a persistent cart drawer. The interface stays phone-first, self-contained, and readable at small widths, with one clear primary action per view.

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
