---
version: alpha
name: Clay Portfolio
description: "An original full-stack developer portfolio theme with a warm cream base, playful clay-style CSS desk and mailbox artwork, a scroll-driven dark navy blueprint about scene, hash-routed project detail views, and an EN/ES toggleable footer."
colors:
  cream-bg: "#FBF4E6"
  cream-deep: "#F2E6D0"
  clay-white: "#FFFDF8"
  clay-sand: "#F6ECDA"
  ink: "#19233A"
  ink-soft: "#4B5771"
  ink-muted: "#6C7791"
  navy: "#142342"
  navy-deep: "#0B1428"
  navy-card: "rgba(16, 30, 58, 0.84)"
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
  sm: 3px
  md: 4px
  lg: 5px
  xl: 6px
  full: 7px
spacing:
  xs: 4px
  sm: 6px
  md: 7px
  lg: 8px
  xl: 10px
components:
  button-primary:
    backgroundColor: "{colors.cream-bg}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
---

# Clay Portfolio Design System

## Overview

An original full-stack developer portfolio theme with a warm cream base, playful clay-style CSS desk and mailbox artwork, a scroll-driven dark navy blueprint about scene, hash-routed project detail views, and an EN/ES toggleable footer. The interface stays phone-first, self-contained, and readable at small widths, with one clear primary action per view.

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
