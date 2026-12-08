---
version: alpha
name: Ember UGC Kit
description: "A crisp, monochrome editorial AI UGC guide page featuring a stark white canvas, near-black pill actions, a plain light-grey two-step unlock gate, an inverse black Copy-all banner, a horizontally scrollable jump-pill row, a 0:45 placeholder walkthrough player, a continuous 5-step checklist with light-grey monospace prompt boxes and plain Copy buttons, a single-column 20-hook tap-to-copy library, $10/$20 budget plans, and an unlock-revealed AI disclosure footer."
colors:
  bg: "#ffffff"
  surface: "#f2f2f2"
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
  copy-button:
    backgroundColor: "{colors.bg}"
    hoverBackgroundColor: "{colors.surface-hover}"
    borderColor: "{colors.border-strong}"
    textColor: "{colors.text}"
    rounded: "{rounded.xs}"
  unlock-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    rounded: "{rounded.lg}"
  copy-all-banner:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.text-inverse}"
    rounded: "{rounded.lg}"
  prompt-box:
    backgroundColor: "{colors.surface}"
    headerBackgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    textColor: "{colors.text}"
    rounded: "{rounded.xs}"
  walkthrough-player:
    backgroundColor: "{colors.surface-player}"
    controlBarBackgroundColor: "#171717"
    textColor: "{colors.text-inverse}"
    rounded: "{rounded.md}"
  hook-button:
    backgroundColor: "{colors.bg}"
    hoverBackgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    textColor: "{colors.text}"
    rounded: "{rounded.xs}"
  toast:
    backgroundColor: "{colors.surface-inverse}"
    borderColor: "{colors.border-inverse}"
    textColor: "{colors.text-inverse}"
    rounded: "{rounded.pill}"
---

# Ember UGC Kit Design System

## Overview

Ember UGC Kit is a high-contrast, monochrome editorial guide theme designed for fast scanning, zero visual clutter, and effortless copy-and-paste workflows. A pure white page background (`#ffffff`) pairs with near-black (`#111111`) display typography, black pill-shaped primary buttons, a plain light-grey (`#f2f2f2`) rounded unlock gate, light-grey monospace prompt boxes with plain rectangular `Copy` buttons, a bold black `Copy the whole kit` banner, and a single-column tap-to-copy hook library. Every control, icon, walkthrough placeholder player, and toast notification is built locally with semantic HTML, CSS custom properties, inline SVG, and vanilla JavaScript.

## Colors

The palette is intentionally austere and utility-first. Pure white (`#ffffff`) anchors the page canvas, plain `Copy` buttons, jump pills, and full-width hook buttons, while near-black (`#111111`) carries display titles, primary pill actions, and the `Copy the whole kit` banner. Secondary body copy softens slightly to `#383838` and supporting labels, timestamps, and disclaimers drop to muted grey (`#6b6b6b`). Structural separation relies on hairline `#e2e2e2` and `#c6c6c6` borders alongside neutral fills: `#f2f2f2` grounds the unlock card and light-grey monospace prompt boxes, `#ebebeb` provides hover tinting on plain `Copy` buttons, and `#0c0c0c` frames the walkthrough placeholder player. Semantic status colors are reserved strictly for functional feedback: green (`#146c2e` with `#e8f5ec` tint) confirms link verification and copied states, while red (`#b3261e`) flags invalid post link entries.

## Typography

Two zero-dependency system stacks establish clear hierarchy between editorial copy and actionable prompts. Geometric sans-serif (`ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`) sets tightly tracked bold headings (`clamp(2.5rem, 6.5vw, 4.1rem)` at weight `800` and `-0.04em` tracking for the hero `h1`; `clamp(1.65rem, 3.8vw, 2.25rem)` at weight `800` for section titles; `clamp(1.2rem, 2.5vw, 1.45rem)` at weight `780` for numbered step headings) and readable `16px` body copy at `1.55` line height. System monospace (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace`) signals interactive utility throughout: pill button labels, plain `Copy` buttons, the `@EmberKit` handle, jump-to-section pills, prompt box labels, `13.5px` prompt blocks (`1.65` line height), and `tabular-nums` player timestamps and step counters.

## Layout

All sections align inside a single centered editorial reading column (`--container-max: 800px`) with responsive inline gutters (`clamp(16px, 4vw, 32px)`). The page runs on a single `#/` route with smooth in-page anchor navigation (`scroll-margin-top: 24px`) across eleven ordered sections: Header, Hero, Unlock area, Copy-the-whole-kit banner, horizontally scrollable Jump-to-section pills, Watch the walkthrough, Make your first video in 5 steps (continuous divider-separated list), single-column Hook library, `$10` plan, `$20` plan, and Footer. Before unlock, sections 4–10 and the footer AI disclosure remain hidden via the native `hidden` attribute so the hero and two-step unlock gate stay focused above the fold. The jump-to-section pill row uses `overflow-x: auto` with `flex-wrap: nowrap` so pills scroll smoothly without causing document overflow at `390px` or `1280px`.

## Elevation & Depth

Hierarchy is driven primarily by contrast inversion and crisp `1px` borders rather than heavy drop shadows. The white canvas, `#f2f2f2` unlock container and prompt boxes, and `#111111` banner create clear tonal planes without visual noise. Only two shadows appear in the entire system: `--shadow-focus` (`0 0 0 3px rgba(17, 17, 17, 0.2)`) reinforces keyboard focus on the unlock URL field, and `--shadow-toast` (`0 12px 32px rgba(17, 17, 17, 0.22)`) floats the top-layer `popover="manual"` copy toast cleanly above page content.

## Shapes

The system pairs crisp rectangular utility frames with fully rounded pill controls: `9999px` (`pill`) defines the `FREE` badge, `@EmberKit` header link, URL input, `UNLOCK` and `OPEN THE KIT` buttons, `Copy all` button, jump-to-section pills, and toast container; `20px` (`lg`) rounds the unlock card and black `Copy the whole kit` banner; `16px` (`md`) shapes the walkthrough player; and `8px` (`xs`) frames light-grey prompt boxes, plain `Copy` buttons, single-column hook buttons, and compact player control buttons.

## Components

- **Header**: Minimal two-item bar with bold tracked `EMBER` wordmark left and bordered `@EmberKit` pill right.
- **Unlock Card**: Plain rounded `#f2f2f2` card split by a hairline divider into step 1 (`1 — Drop in my post link`, instructions line, X post link input, black `UNLOCK` pill button, `"Link checked. One step left."` confirmation) and step 2 (`2 — Grab your kit`, black `OPEN THE KIT` pill button disabled until unlock). No `STEP` labels, status badges, helper text, or AI disclosure appear in the gate area.
- **Copy-All Banner**: High-contrast `#111111` banner pairing `Copy the whole kit` copy with a white `Copy all` pill button and bordered `SHARE THE KIT ON X` placeholder link.
- **Jump Pills**: Horizontally scrollable single-row list (`overflow-x: auto`, non-wrapping) of nine bordered monospace anchor pills (`Video`, `Step 1`–`Step 5`, `Hooks`, `$10 plan`, `$20 plan`) with no eyebrow/heading above the row.
- **Walkthrough Placeholder Player**: 16:9 `#0c0c0c` player displaying a `0:45` badge, central play button, `"Walkthrough placeholder"` active state, time readout, timeline scrubber, mute toggle, and fullscreen toggle with zero external video files.
- **5-Step Continuous Checklist & Prompt Boxes**: Single divider-separated list tracked by a live `"N of 5 steps done"` progress header. Each step places its checkbox inline to the left of the numbered heading (`1.`–`5.`), followed by body copy and plain light-grey monospace prompt boxes with plain rectangular `Copy` buttons (`command="--copy"`). Ends with a plain `h3` `"When free credits run out"` note rather than a tip card.
- **Hook Library List**: Five category groups (`Skincare`, `Fashion`, `Food`, `Gadgets`, `Fitness`) with four single-column full-width tap-to-copy buttons per group displaying sentence-case hook text with no `COPY` label.
- **Budget Plans (`$10` & `$20`)**: Eyebrow-free plan sections with concise bullet lists (5 bullets for `$10`, 4 bullets for `$20`) and plain light-grey Claude prompt boxes with plain `Copy` buttons.
- **Footer**: Displays `© 2026 EMBER` and `FREE TO SHARE` in both states, revealing the AI disclosure paragraph only after the kit is unlocked.
- **Toast Region**: Accessible top-layer `popover="manual"` pill notification with explicit dismiss button, focus-aware auto-hide, and `ariaNotify()` / live-region screen reader announcements.

## Do's and Don'ts

- Do keep every icon, prompt, hook, and player control 100% self-contained with zero external assets, external links, or package/shell commands.
- Do maintain the exact 11-section narrative sequence, keep sections 4–10 and the footer AI disclosure hidden until unlock, and leave the gate free of badges and helper text.
- Do scope hover styles inside `@media (hover: hover)`, preserve high-contrast `:focus-visible` outlines, use `tabular-nums` for counters and timers, and honor `prefers-reduced-motion`.
- Do keep copy buttons enabled while displaying `"Copied"` feedback so keyboard focus is preserved and users can re-copy anytime.
- Don't submit real network requests, post to X, or load external media or fonts.
- Don't allow horizontal document overflow at `390px` mobile or `1280px` desktop viewports.
