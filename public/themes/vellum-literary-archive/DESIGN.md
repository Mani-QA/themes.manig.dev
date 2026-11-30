---
version: alpha
name: Vellum Literary Archive
description: "A classical literary archive theme with warm paper tones, dark mode, an era timeline, live catalogue filtering, work verse indices, and a parallel-text poem reader."
colors:
  paper-light: "#f6f1e7"
  surface-light: "#fffdf8"
  surface-alt-light: "#ede5d6"
  surface-elevated-light: "#ffffff"
  ink-light: "#162238"
  ink-secondary-light: "#3d4d68"
  ink-muted-light: "#56657e"
  accent-light: "#b6481c"
  accent-hover-light: "#933814"
  accent-soft-light: "#f4e2d6"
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
  sm: 2px
  md: 999px
spacing:
  md: 16px
components:
  button-primary:
    backgroundColor: "{colors.paper-light}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
---

# Vellum Literary Archive Design System

## Overview

A classical literary archive theme with warm paper tones, dark mode, an era timeline, live catalogue filtering, work verse indices, and a parallel-text poem reader. The interface stays phone-first, self-contained, and readable at small widths, with one clear primary action per view.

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
