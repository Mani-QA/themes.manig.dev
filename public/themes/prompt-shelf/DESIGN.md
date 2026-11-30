---
version: alpha
name: Prompt Shelf
description: "A quiet light-mode app-shell directory for coding-agent prompts with a collapsible sidebar, copyable starter rules, live search, topic and agent filtering, saved bookmarks, and a native detail modal."
colors:
  bg: "#f8f8f6"
  sidebar-bg: "#f3f3f0"
  surface: "#ffffff"
  surface-subtle: "#f5f5f2"
  surface-hover: "#f0f0ec"
  border: "#e5e4df"
  border-strong: "#d0cfc8"
  ink: "#141413"
  ink-secondary: "#4c4b47"
  ink-muted: "#706f69"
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
  sm: 4px
  md: 5px
  lg: 8px
  xl: 999px
spacing:
  xs: 1px
  sm: 2px
  md: 6px
  lg: 8px
  xl: 10px
components:
  button-primary:
    backgroundColor: "{colors.bg}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
---

# Prompt Shelf Design System

## Overview

A quiet light-mode app-shell directory for coding-agent prompts with a collapsible sidebar, copyable starter rules, live search, topic and agent filtering, saved bookmarks, and a native detail modal. The interface stays phone-first, self-contained, and readable at small widths, with one clear primary action per view.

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
