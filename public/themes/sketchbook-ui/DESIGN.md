---
version: alpha
name: Sketchbook UI
description: "An original hand-drawn component documentation theme with a mint drafting desk, cream paper sheets, ink outlines, CSS tape and paperclip accents, interactive native controls, hash-routed views, live search, and density/motion display settings."
colors:
  desk-bg: "#d4eee0"
  desk-dot: "rgba(27, 26, 23, 0.14)"
  paper-bg: "#fdf9ee"
  paper-soft: "#f6efdc"
  paper-tint: "#fffdf6"
  code-bg: "#f3ead3"
  ink: "#1b1a17"
  ink-muted: "#514e44"
  ink-subtle: "#6d695d"
  orange: "#ff7b3b"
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
  md: 5px
  lg: 6px
  xl: 7px
  full: 8px
spacing:
  md: 16px
components:
  button-primary:
    backgroundColor: "{colors.desk-bg}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
---

# Sketchbook UI Design System

## Overview

An original hand-drawn component documentation theme with a mint drafting desk, cream paper sheets, ink outlines, CSS tape and paperclip accents, interactive native controls, hash-routed views, live search, and density/motion display settings. The interface stays phone-first, self-contained, and readable at small widths, with one clear primary action per view.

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
