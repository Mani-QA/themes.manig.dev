---
version: alpha
name: Idea Ledger
description: "An editorial startup idea directory app shell with warm cream surfaces, serif rankings, inline SVG thumbnails and sparklines, multi-facet filter drawers, expandable briefs, and hash-routed research reports."
colors:
  bg-canvas: "#faf8f4"
  bg-sidebar: "#f6f3ec"
  bg-surface: "#ffffff"
  bg-subtle: "#f4f1ea"
  bg-beige-active: "#ebe5d8"
  bg-hover: "#f7f4ee"
  border: "#e7e2d8"
  border-subtle: "#efebe3"
  border-strong: "#d4cdc0"
  ink: "#161513"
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
  sm: 3px
  md: 6px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 12px
components:
  button-primary:
    backgroundColor: "{colors.bg-canvas}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
---

# Idea Ledger Design System

## Overview

An editorial startup idea directory app shell with warm cream surfaces, serif rankings, inline SVG thumbnails and sparklines, multi-facet filter drawers, expandable briefs, and hash-routed research reports. The interface stays phone-first, self-contained, and readable at small widths, with one clear primary action per view.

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
