---
version: alpha
name: Ember UGC Kit
description: "A crisp, monochrome editorial AI UGC guide page featuring a stark white canvas, near-black pill actions, a light-grey two-step unlock card, an inverse black Copy-all banner, a 0:45 placeholder walkthrough player, bordered monospace prompt boxes, a 5-step completion tracker, a 20-hook tap-to-copy library, and $10/$20 budget plan blocks."
colors:
  bg: "#ffffff"
  surface: "#f2f2f2"
  surface-subtle: "#fafafa"
  surface-hover: "#ebebeb"
  surface-inverse: "#111111"
  surface-inverse-hover: "#2b2b2b"
  surface-player: "#0c0c0c"
  text: "#111111"
  text-secondary: "#383838"
  text-muted: "#6b6b6b"
  text-inverse: "#ffffff"
  text-inverse-muted: "#bdbdbd"
  border: "#e2e2e2"
  border-strong: "#c6c6c6"
  border-inverse: "#2e2e2e"
  success: "#146c2e"
  success-bg: "#e8f5ec"
  error: "#b3261e"
  error-bg: "#fce8e6"
typography:
  hero-title:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 65.6px
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  section-title:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 36px
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  step-title:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 23.2px
    fontWeight: 780
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  eyebrow:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace'
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.1em"
  prompt-code:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace'
    fontSize: 13.5px
    fontWeight: 400
    lineHeight: 1.65
  button-label:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace'
    fontSize: 13px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.06em"
rounded:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  pill: 9999px
spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 20px
  space-6: 24px
  space-8: 32px
  space-10: 40px
  space-12: 48px
  space-16: 64px
components:
  handle-pill:
    backgroundColor: "{colors.bg}"
    borderColor: "{colors.border-strong}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
  primary-button:
    backgroundColor: "{colors.surface-inverse}"
    hoverBackgroundColor: "{colors.surface-inverse-hover}"
    textColor: "{colors.text-inverse}"
    rounded: "{rounded.pill}"
  inverse-button:
    backgroundColor: "{colors.bg}"
    hoverBackgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
  unlock-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    rounded: "{rounded.lg}"
  copy-all-banner:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.text-inverse}"
    rounded: "{rounded.lg}"
  prompt-box:
    backgroundColor: "{colors.surface-subtle}"
    headerBackgroundColor: "{colors.bg}"
    borderColor: "{colors.border-strong}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
  walkthrough-player:
    backgroundColor: "{colors.surface-player}"
    controlBarBackgroundColor: "#171717"
    textColor: "{colors.text-inverse}"
    rounded: "{rounded.md}"
  hook-button:
    backgroundColor: "{colors.bg}"
    hoverBackgroundColor: "{colors.surface}"
    borderColor: "{colors.border-strong}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
  toast:
    backgroundColor: "{colors.surface-inverse}"
    borderColor: "{colors.border-inverse}"
    textColor: "{colors.text-inverse}"
    rounded: "{rounded.pill}"
---

# Ember UGC Kit Design System

## Overview

Ember UGC Kit is a high-contrast, monochrome editorial guide theme designed for fast scanning, zero visual clutter, and effortless copy-and-paste workflows. A pure white page background (`#ffffff`) pairs with near-black (`#111111`) display typography, black pill-shaped primary buttons, a light-grey (`#f2f2f2`) rounded unlock card, bordered monospace prompt boxes, and a bold black `Copy the whole kit` banner. Every control, icon, walkthrough placeholder player, and toast notification is built locally with semantic HTML, CSS custom properties, inline SVG, and vanilla JavaScript.

## Colors

The palette is intentionally austere and utility-first. Pure white (`#ffffff`) anchors the page canvas, step cards, hook cards, and prompt headers, while near-black (`#111111`) carries display titles, primary pill actions, and the `Copy the whole kit` banner. Secondary body copy softens slightly to `#383838` and supporting labels, timestamps, and disclaimers drop to muted grey (`#6b6b6b`). Structural separation relies on hairline `#e2e2e2` and `#c6c6c6` borders alongside subtle neutral fills: `#f2f2f2` grounds the unlock card and credit-exhaustion note card, `#fafafa` tints prompt code areas and completed step cards, and `#0c0c0c` frames the walkthrough placeholder player. Semantic status colors are reserved strictly for functional feedback: green (`#146c2e` on `#e8f5ec`) confirms verified unlock status and copied buttons, while red (`#b3261e` on `#fce8e6`) flags invalid post link entries.

## Typography

Two zero-dependency system stacks establish clear hierarchy between editorial copy and actionable prompts. Geometric sans-serif (`ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`) sets tightly tracked bold headings (`clamp(2.5rem, 6.5vw, 4.1rem)` at weight `800` and `-0.04em` tracking for the hero `h1`; `clamp(1.65rem, 3.8vw, 2.25rem)` at weight `800` for section titles; `clamp(1.2rem, 2.5vw, 1.45rem)` at weight `780` for step headings) and readable `16px` body copy at `1.55` line height. System monospace (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace`) signals interactive utility throughout: uppercase `12px` kickers (`0.1em` tracking), pill button labels, the `@EmberKit` handle, jump-to-section pills, prompt box headers, `13.5px` prompt blocks (`1.65` line height), and `tabular-nums` player timestamps and step counters.

## Layout

All sections align inside a single centered editorial reading column (`--container-max: 800px`) with responsive inline gutters (`clamp(16px, 4vw, 32px)`). The page runs on a single `#/` route with smooth in-page anchor navigation (`scroll-margin-top: 24px`) across eleven ordered sections: Header, Hero, Unlock area, Copy-the-whole-kit banner, Jump-to-section pills, Watch the walkthrough, Make your first video in 5 steps, Hook library, `$10` plan, `$20` plan, and Footer. Before unlock, sections 4–10 remain hidden via the native `hidden` attribute so the hero and two-step unlock gate stay focused above the fold. Below `640px`, the two-column hook grid collapses to a single column and form inputs stack cleanly above full-width pill buttons with zero horizontal overflow at `390px` and `1280px`.

## Elevation & Depth

Hierarchy is driven primarily by contrast inversion and crisp `1px` borders rather than heavy drop shadows. The white canvas, `#f2f2f2` unlock container, `#fafafa` prompt boxes, and `#111111` banner create clear tonal planes without visual noise. Only two shadows appear in the entire system: `--shadow-focus` (`0 0 0 3px rgba(17, 17, 17, 0.2)`) reinforces keyboard focus on the unlock URL field, and `--shadow-toast` (`0 12px 32px rgba(17, 17, 17, 0.22)`) floats the top-layer `popover="manual"` copy toast cleanly above page content.

## Shapes

The system pairs crisp rectangular utility frames with fully rounded pill controls: `9999px` (`pill`) defines the `FREE` badge, `@EmberKit` header link, URL input, `UNLOCK` and `OPEN THE KIT` buttons, `Copy all` and `Copy` buttons, jump-to-section pills, and toast container; `20px` (`lg`) rounds the unlock card and black `Copy the whole kit` banner; `16px` (`md`) shapes the walkthrough player, step cards, and tip note card; `12px` (`sm`) frames bordered prompt boxes and tap-to-copy hook buttons; and `8px` (`xs`) softens compact player control buttons.

## Components

- **Header**: Minimal two-item bar with bold tracked `EMBER` wordmark left and bordered `@EmberKit` pill right.
- **Unlock Card**: Rounded `#f2f2f2` card split by a hairline divider into Step 1 (X status URL input, `UNLOCK` pill button, live validation status `"Link checked. One step left."`) and Step 2 (`OPEN THE KIT` pill button, disabled until verified).
- **Copy-All Banner**: High-contrast `#111111` banner pairing `Copy the whole kit` copy with a white `Copy all` pill button and bordered `SHARE THE KIT ON X` placeholder link.
- **Jump Pills**: Wrapping row of nine bordered monospace anchor pills (`Video`, `Step 1`–`Step 5`, `Hooks`, `$10 plan`, `$20 plan`) that invert to black on pointer hover.
- **Walkthrough Placeholder Player**: 16:9 `#0c0c0c` player displaying a `0:45` badge, central play button, `"Walkthrough placeholder"` active state, time readout, timeline scrubber, mute toggle, and fullscreen toggle with zero external video files.
- **Step Cards & Prompt Boxes**: Numbered workflow cards tracked by a live `"N of 5 steps done"` progress header, each containing explanatory copy, bordered monospace prompt boxes with `command="--copy"` copy buttons, and a `"Mark step N done"` checkbox.
- **Hook Library Grid**: Five category sections (`Skincare`, `Fashion`, `Food`, `Gadgets`, `Fitness`) with four full-card tap-to-copy hook buttons per group.
- **Toast Region**: Accessible top-layer `popover="manual"` pill notification with explicit dismiss button, focus-aware auto-hide, and `ariaNotify()` / live-region screen reader announcements.

## Do's and Don'ts

- Do keep every icon, prompt, hook, and player control 100% self-contained with zero external assets, external links, or package/shell commands.
- Do maintain the exact 11-section narrative sequence and keep sections 4–10 hidden until the two-step unlock flow completes.
- Do scope hover styles inside `@media (hover: hover)`, preserve high-contrast `:focus-visible` outlines, use `tabular-nums` for counters and timers, and honor `prefers-reduced-motion`.
- Do keep copy buttons enabled while displaying `"Copied"` feedback so keyboard focus is preserved and users can re-copy anytime.
- Don't submit real network requests, post to X, or load external media or fonts.
- Don't allow horizontal overflow at `390px` mobile or `1280px` desktop viewports.
