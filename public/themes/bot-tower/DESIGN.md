---
version: alpha
name: Bot Tower
description: "A twelve-floor trading bot directory theme with a lift floor picker, sticky floor and mode filters, saved desks in local storage, inline SVG emblems, native desk dialogs, and a copyable plain-text manifest."
colors:
  bg: "#f6f7f4"
  bg-elevated: "#fbfcf9"
  surface: "#ffffff"
  surface-subtle: "#eff2ec"
  ink: "#17261f"
  ink-secondary: "#41544a"
  ink-muted: "#5f7268"
  border: "#dbe1d7"
  border-strong: "#c5cfc0"
  accent: "#1d6b4c"
typography:
  h1:
    fontFamily: system-ui
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.15
  body-md:
    fontFamily: system-ui
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: system-ui
    fontSize: 13px
    fontWeight: 600
rounded:
  sm: 6px
  md: 10px
  lg: 12px
spacing:
  xs: 2px
  sm: 5px
  md: 6px
  lg: 7px
  xl: 8px
components:
  button-primary:
    backgroundColor: "{colors.bg}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
---

# Bot Tower Design System

## Overview

A twelve-floor trading bot directory theme with a lift floor picker, sticky floor and mode filters, saved desks in local storage, inline SVG emblems, native desk dialogs, and a copyable plain-text manifest. The interface stays phone-first, self-contained, and readable at small widths, with one clear primary action per view.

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
