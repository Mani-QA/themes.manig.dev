---
version: alpha
name: Block Shelf
description: "A light-mode UI component marketplace theme for coding agents with 24 live CSS/SVG component previews, Cmd/Ctrl+K command palette, category filters, sorting, saved bookmarks in localStorage, native modal detail sheets, and an exclusive FAQ accordion."
colors:
  bg: "#fafafa"
  surface: "#ffffff"
  surface-subtle: "#f3f3f3"
  surface-stage: "#f5f5f4"
  frame-bg: "#fbfbfb"
  frame-border: "#e7e7e7"
  surface-pill: "rgba(0, 0, 0, 0.05)"
  surface-pill-hover: "rgba(0, 0, 0, 0.08)"
  ink: "#000000"
  ink-secondary: "#525252"
typography:
  h1:
    fontFamily: ui-sans-serif
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.15
  body-md:
    fontFamily: ui-sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: ui-sans-serif
    fontSize: 13px
    fontWeight: 600
rounded:
  sm: 3px
  md: 4px
  lg: 5px
  xl: 6px
  full: 7px
spacing:
  xs: 2px
  sm: 4px
  md: 6px
  lg: 7px
  xl: 8px
components:
  button-primary:
    backgroundColor: "{colors.bg}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
---

# Block Shelf Design System

## Overview

A light-mode UI component marketplace theme for coding agents with 24 live CSS/SVG component previews, Cmd/Ctrl+K command palette, category filters, sorting, saved bookmarks in localStorage, native modal detail sheets, and an exclusive FAQ accordion. The interface stays phone-first, self-contained, and readable at small widths, with one clear primary action per view.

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
