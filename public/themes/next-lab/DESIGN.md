---
version: alpha
name: Next Lab
description: "A serene editorial research studio and portfolio theme with a pastel sky hero, masonry serif-and-sans article cards, tall gradient project showcases, hash-routed views, and a persistent dark mode toggle."
colors:
  bg: "#f4f4f1"
  bg-subtle: "#ecece7"
  surface: "#ffffff"
  text: "#2a302b"
  text-strong: "#1e241f"
  text-muted: "#6b7268"
  hero-heading: "#4a594f"
  hero-sub: "#424d45"
  accent: "#3d5a4c"
  accent-soft: "#e6ece8"
  focus-ring: "#2f5c4a"
  dark-bg: "#151816"
  dark-surface: "#1e2320"
  dark-text: "#e7ebe6"
  dark-text-muted: "#9aa399"
  pastel-sky: "#bad7ee"
  pastel-blush: "#ecd2df"
  pastel-yellow: "#f5e9bd"
  pastel-green: "#c3dfc4"
  pastel-mint: "#bce5df"
  pastel-coral: "#f3cabd"
typography:
  hero-h1:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: 54px
    fontWeight: 500
    lineHeight: 1.09
    letterSpacing: "-0.03em"
  page-h1:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.032em"
  card-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.26
    letterSpacing: "-0.02em"
  body-prose:
    fontFamily: "Georgia, Times New Roman, Times, serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.64
  body-md:
    fontFamily: "Georgia, Times New Roman, Times, serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  nav-label:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.25
rounded:
  sm: 4px
  md: 6px
  lg: 10px
  pill: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
components:
  post-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    mutedColor: "{colors.text-muted}"
    rounded: "{rounded.md}"
  project-card:
    backgroundColor: "{colors.pastel-sky}"
    textColor: "{colors.text-strong}"
    rounded: "{rounded.md}"
  filter-pill-active:
    backgroundColor: "{colors.text-strong}"
    textColor: "{colors.bg}"
    rounded: "{rounded.pill}"
  stage-pill:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
  share-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-strong}"
    rounded: "{rounded.pill}"
  search-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-strong}"
    rounded: "{rounded.pill}"
---

# Next Lab Design System

## Overview

Next Lab is an editorial research lab and portfolio theme that balances quiet reading comfort with soft atmospheric color. Built entirely with native HTML, CSS custom properties, layered CSS gradients, inline SVG graphics, and vanilla JavaScript, it presents projects, technical articles, ideas, and team profiles across five hash-routed views with light and dark modes.

## Colors

Light mode anchors on a warm stone page background (`#f4f4f1`) with pure white borderless cards (`#ffffff`), deep charcoal-green text (`#2a302b`), and muted sage secondary text (`#6b7268`). The home hero stretches a full-bleed pastel sky gradient from cool blue (`#bad7ee`) through blush pink (`#ecd2df`) to warm butter yellow (`#f5e9bd`) with soft radial cloud highlights, topped by muted gray-green display typography (`#4a594f`). Project showcases use distinct pastel gradients (`sky`, `green`, `mint`, `coral`, `lavender`, and `amber`). Dark mode shifts seamlessly to deep forest-charcoal surfaces (`#151816` canvas, `#1e2320` cards, `#e7ebe6` text) and dusk-toned atmospheric gradients via CSS variables persisted in `localStorage`.

## Typography

Type pairs two native system stacks with zero remote web fonts: clean system sans-serif for headings, navigation, post card summaries, dates, tags, and buttons, and classic Georgia serif for page subheadings and long-form prose. The home hero `<h1>` renders at `54px` (`weight 500`, `-0.03em` tracking), while inner page titles (`Projects`, `People`, `Research & ideas`, and project detail titles) use `56px` (`weight 700`, `-0.032em` tracking). Card titles sit at `20px` bold sans, and project detail essays flow at `19px / 1.64` Georgia serif. All dates and project/post counts apply `font-variant-numeric: tabular-nums`.

## Layout

Content aligns within a centered `1120px` container (`24px` side padding on desktop, `16px` on phones) with zero horizontal overflow from `390px` to `1280px`. The header floats transparently over the home hero and sits cleanly on the page background for inner routes. Article lists use a responsive CSS multi-column masonry grid (`3` columns on desktop, `2` on tablet, `1` on mobile), project showcases use a `3`-column tall-card grid (`2` columns for related projects), project detail metadata splits into a `2`-column grid above a narrow `64ch` reading column, and the People page pairs a left-aligned intro with a plain centered `480px` single-column roster.

## Elevation & Depth

Cards avoid heavy borders, relying instead on crisp tonal contrast against `#f4f4f1` and a whisper-light ambient shadow. Pointer hover states (strictly scoped inside `@media (hover: hover)`) lift cards by `2px` to `3px` with a softly expanded shadow. The native `<dialog>` article reader sits in the browser top layer above a translucent dimmed backdrop with subtle blur and `overscroll-behavior: contain`.

## Shapes

Corner radii follow a restrained four-step scale: `4px` (`sm`) for focus outlines and small graphic details, `6px` (`md`) for white article cards, idea cards, and tall gradient project cards, `10px` (`lg`) for the reader modal dialog, and `9999px` (`pill`) for stage filter buttons, share controls, stage pills, search input, circular icon badges, and initial avatars.

## Components

Key components include the minimal header with orbit SVG logo mark, small sans navigation links, and moon/sun theme toggle; the atmospheric full-bleed sky hero; borderless white masonry post cards with optional inline SVG gradient header scenes, sans-serif summaries, and initial avatar rows; compact `"Links and little ideas"` cards; tall gradient project cards with inline asterisk stage labels and tabular dates (`* Prototype  Sep 2026`), circular top-right badges, and overlapping initial avatar stacks; project detail toolbars with clipboard `"Share"` confirmation; a plain centered single-column people roster with large circular avatars; and a keyboard-accessible native `<dialog>` reader.

## Do's and Don'ts

- Do keep white cards borderless with a `6px` radius on the `#f4f4f1` stone canvas.
- Do scope all `:hover` styles inside `@media (hover: hover)` and respect `prefers-reduced-motion`.
- Do apply `font-variant-numeric: tabular-nums` to every date and item count, and keep form inputs at `16px` minimum.
- Do maintain visible `:focus-visible` rings and native `<button>`/`<a>` semantics across every route and dialog.
- Don't introduce external URLs, remote fonts, remote images, or shell/package commands anywhere in the theme.
- Don't copy real organizations, real project names, or real people into the placeholder dataset.
