---
version: alpha
name: Island Reviews
description: "A self-contained local business directory and community review theme with 24 original island listings, pill search, category tiles, city-driven top-rated rankings, inline SVG scenes, and accessible review dialogs."
colors:
  bg: "#ffffff"
  bg-subtle: "#fafaf9"
  surface: "#ffffff"
  text: "#1c1917"
  text-secondary: "#44403c"
  text-muted: "#78716c"
  primary: "#ea580c"
  primary-hover: "#c2410c"
  primary-tint: "#fff7ed"
  primary-tint-border: "#fed7aa"
  dark: "#1c1917"
  border: "#e7e5e4"
  border-strong: "#d6d3d1"
  star: "#f59e0b"
typography:
  h1-desktop:
    fontFamily: system-ui
    fontSize: 60px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  h1-mobile:
    fontFamily: system-ui
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  subtitle:
    fontFamily: system-ui
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: system-ui
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: system-ui
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.25
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  pill: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
  button-dark:
    backgroundColor: "{colors.dark}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
  button-outline:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    borderColor: "{colors.border}"
    rounded: "{rounded.sm}"
  card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    rounded: "{rounded.md}"
  category-icon-tile:
    backgroundColor: "{colors.primary-tint}"
    iconColor: "{colors.primary}"
    rounded: "{rounded.md}"
  pill-search:
    backgroundColor: "{colors.bg}"
    borderColor: "{colors.border}"
    rounded: "{rounded.pill}"
---

# Island Reviews Design System

## Overview

Island Reviews is a bright, high-trust local business directory and community review theme built with plain HTML, CSS, inline SVG artwork, and vanilla JavaScript. The interface pairs a clean white canvas with warm charcoal typography, energetic orange accents, and clear card hierarchies that work seamlessly from 390px phones to 1280px desktops.

## Colors

The palette centers on a pure white page background (`#ffffff`) and warm stone ink (`#1c1917`), supported by muted stone secondary text (`#78716c`) and hairline borders (`#e7e5e4`). Primary orange (`#ea580c`) highlights the brand wordmark accent, the hero emphasis word, primary submit buttons, and active filter states, while soft orange tint (`#fff7ed`) grounds category icon tiles and chips. Star ratings consistently use amber (`#f59e0b`).

## Typography

All type uses the native system sans-serif stack for instant rendering with zero external font requests. The centered hero headline scales from `36px` on phones to `60px` on desktop with bold weight (`700`) and tight tracking (`-0.03em`), paired with a `20px` muted subheading. Body copy and all form inputs stay at `16px` (`1rem`), and all ratings, counts, percentages, and dates apply `font-variant-numeric: tabular-nums`.

## Layout

Content lives inside a centered `1200px` container with `16px` horizontal padding on mobile and `24px` on tablet and desktop. Grids adapt cleanly without horizontal overflow: category tiles flow from 2 to 3 to 5 columns, listing cards flow from 1 to 2 to 3 columns, and best-of and newly added rows stack on mobile and split into 2 columns on wider viewports. Interactive buttons and form controls keep a minimum `44px` touch target height.

## Elevation & Depth

Surfaces rely primarily on `1px` borders (`#e7e5e4`) and gentle warm-stone shadows rather than heavy drop shadows. Listing cards and professional cards sit slightly elevated above the canvas with subtle pointer hover lift, the hero pill search bar carries a medium ambient shadow to anchor the top of the page, and native `<dialog>` modals occupy the top layer above a translucent charcoal backdrop.

## Shapes

Corner radii follow a clean step scale: `2px` for the small rectangular hero badge; `8px` (`sm`) for standard buttons, inputs, selects, and category icon boxes; `12px` (`md`) for listing cards, horizontal category tiles, and dialog sub-panels; `16px` (`lg`) for modal dialog frames and mobile search containers; and `9999px` (`pill`) for the desktop hero search bar, category chips, and rating bar tracks.

## Components

Core components include the sticky white header with logo mark and action trio, the small rectangular hero badge and pill-shaped dual-field hero search bar, three professional specialty cards with orange outline icons, ten horizontal category tiles with soft-orange icon boxes, illustrated listing cards with inline SVG scenes, and three native `<dialog>` modals (listing detail with 5-star distribution bars, global review composer, and placeholder account preview) featuring keyboard-accessible radio star pickers and visible `:focus-visible` outlines.

## Do's and Don'ts

- Do keep one clear filled orange primary action per view or modal form.
- Do scope every `:hover` rule inside `@media (hover: hover)`.
- Do keep `overscroll-behavior: contain` on modal dialogs and their backdrops, and respect `prefers-reduced-motion`.
- Do maintain `16px` font sizing on all text inputs, selects, and textareas, and tabular numerals on ratings and counts.
- Don't add external URLs, remote fonts, third-party images, or package/shell commands inside the theme folder.
- Don't introduce real authentication or real business branding; keep all listings and reviews self-contained placeholder content.
