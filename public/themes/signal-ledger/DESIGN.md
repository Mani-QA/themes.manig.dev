---
version: alpha
name: Signal Ledger
description: "A warm cream editorial newsletter and weekly technology digest theme pairing system serif broadsheet typography (#10141d ink on #f2efe8 paper), vermilion red (#c8361f) editorial accents, muted hairline rules (#ddd6c8), ivory cards (#faf4ee), a pure-CSS deep navy starfield hero frame, and a full dark reading mode."
colors:
  bg: "#f2efe8"
  ink: "#10141d"
  ink-muted: "#3d4350"
  ink-subtle: "#686d78"
  accent: "#c8361f"
  accent-hover: "#a72a16"
  accent-ink: "#ffffff"
  accent-soft: "rgba(200, 54, 31, 0.1)"
  line: "#ddd6c8"
  line-strong: "#10141d"
  card: "#faf4ee"
  card-hover: "#fffbf7"
  input-bg: "#ffffff"
  input-border: "#cfc7b7"
  error-bg: "#fdf1ef"
  confirmed-bg: "#e2f1e8"
  confirmed-ink: "#165c37"
  confirmed-border: "#b8dcc7"
  hero-sky-top: "#050914"
  hero-sky-mid: "#091329"
  hero-sky-horizon: "#0e1e3f"
  dark-bg: "#11151d"
  dark-ink: "#ede8de"
  dark-ink-muted: "#c0bbb0"
  dark-ink-subtle: "#9296a0"
  dark-accent: "#e0523a"
  dark-line: "#282e3b"
  dark-card: "#181d27"
  dark-confirmed-bg: "#163324"
  dark-confirmed-ink: "#84dfa9"
typography:
  hero-headline:
    fontFamily: '"Newsreader", "Iowan Old Style", Georgia, serif'
    fontSize: 76px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: "-0.028em"
  masthead-wordmark:
    fontFamily: '"Newsreader", "Iowan Old Style", Georgia, serif'
    fontSize: 57.6px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  section-heading:
    fontFamily: '"Newsreader", "Iowan Old Style", Georgia, serif'
    fontSize: 37.6px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  story-headline:
    fontFamily: '"Newsreader", "Iowan Old Style", Georgia, serif'
    fontSize: 28.8px
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: "-0.018em"
  hero-standfirst:
    fontFamily: '"Newsreader", "Iowan Old Style", Georgia, serif'
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.48
  body:
    fontFamily: '"Newsreader", "Iowan Old Style", Georgia, serif'
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  ui-label:
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.2
  micro-kicker:
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    fontSize: 11.2px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.13em"
rounded:
  sm: 4px
  md: 8px
  pill: 999px
spacing:
  xs: 8px
  sm: 12px
  md: 20px
  lg: 32px
  xl: 48px
  2xl: 72px
components:
  pill-outline:
    backgroundColor: "transparent"
    borderColor: "{colors.line}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  pill-accent:
    backgroundColor: "{colors.accent}"
    borderColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.pill}"
  briefing-panel:
    backgroundColor: "{colors.card}"
    borderTopColor: "{colors.line-strong}"
    borderBottomColor: "{colors.line}"
    textColor: "{colors.ink}"
  story-card:
    backgroundColor: "{colors.card}"
    borderColor: "{colors.line}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  status-confirmed:
    backgroundColor: "{colors.confirmed-bg}"
    borderColor: "{colors.confirmed-border}"
    textColor: "{colors.confirmed-ink}"
    rounded: "{rounded.pill}"
  newsletter-panel:
    backgroundColor: "{colors.card}"
    borderColor: "{colors.line}"
    borderTopColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
---

# Signal Ledger Design System

## Overview

Signal Ledger is a calm, print-inspired weekly technology digest built for rapid scanning and sustained reading. Warm cream newsprint (`#f2efe8`) and ivory briefing cards (`#faf4ee`) establish a tactile broadsheet atmosphere, while deep charcoal-navy ink (`#10141d`), crisp hairlines (`#ddd6c8`), and restrained vermilion accents (`#c8361f`) direct attention to weekly synthesis metadata, ranked launches, and subscription calls to action. Every visual element—from the folded-S monogram to the deep navy "Aurora" starfield horizon—is rendered purely with HTML, CSS, and inline SVG.

## Colors

The color system separates paper grounds, editorial ink hierarchy, and semantic status signals across light and dark reading modes:

- **Paper & Surfaces (Light)**: Primary canvas `--bg: #f2efe8`, elevated ivory card surfaces `--card: #faf4ee` (hover `#fffbf7`), white form inputs `--input-bg: #ffffff`, and warm hairline dividers `--line: #ddd6c8` paired with `#10141d` heavy top rules (`--line-strong`).
- **Ink Hierarchy (Light)**: Primary broadsheet ink `--ink: #10141d`, secondary reading prose `--ink-muted: #3d4350`, and quiet metadata/captions `--ink-subtle: #686d78`.
- **Editorial Vermilion Accent**: `--accent: #c8361f` (hover `#a72a16`, soft tint `rgba(200, 54, 31, 0.1)`) marks the `Join list` CTA, `WEEKLY · 1 TO 5 DEC` badge, `THE WEEK IN 60 SECONDS` kicker, ranked pick numerals, active Top 7 indicator, and newsletter top border.
- **Verification Status**: Confirmed releases use soft sage `--confirmed-bg: #e2f1e8`, border `#b8dcc7`, and high-contrast forest ink `--confirmed-ink: #165c37`.
- **Dark Reading Mode**: Triggered via `<meta name="color-scheme">` and `prefers-color-scheme: dark`, shifting to deep slate-navy `--bg: #11151d`, elevated card `#181d27`, warm cream ink `#ede8de`, muted copy `#c0bbb0`, hairline `#282e3b`, and legible vermilion `#e0523a`.
- **Hero Artwork Frame**: The "Aurora" feature panel stays intentionally nocturnal across both themes using deep navy stops (`#050914`, `#091329`, `#0e1e3f`) with pale-ice horizon glow and `#f6f3ec` serif lettering.

## Typography

Two zero-dependency system font stacks establish broadsheet authority alongside crisp UI utility:

- **Editorial Serif Stack (`--font-serif`)**: `"Newsreader", "Iowan Old Style", Georgia, serif` carries all publication identity and reading copy—centered masthead (`clamp(2.4rem, 4.4vw, 3.6rem)`), 3-line hero display headline (`clamp(2.45rem, 5.95vw, 4.75rem)` at `1.03` leading and `-0.028em` tracking), hero standfirst (`clamp(1.12rem, 1.75vw, 1.375rem)` / `1.48`), section headings (`clamp(1.75rem, 3vw, 2.35rem)`), story headlines, Top 7 summaries, and body prose (`17px` / `1.6`).
- **UI Sans Stack (`--font-sans`)**: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` styles navigation links, pill buttons, uppercase tracked kickers (`0.68rem`–`0.72rem`, `0.1em`–`0.13em` letter-spacing), `Confirmed` status pills, source attributions, launch counts (`font-variant-numeric: tabular-nums`), and form controls.

## Layout

- **Container**: Centered `1180px` max width (`--container-max`) with `28px` desktop horizontal padding (`18px` at `<= 768px`) and `overflow-x: clip` on `body` to guarantee zero horizontal scrolling.
- **Top Bar & Masthead**: Single-row top utility bar placing the `"← 23 to 27 Nov"` outline pill left and `Weekly`, `Archive`, `About`, red `"Join list"`, RSS circle, and moon circle right. On mobile (`<= 768px`), the back pill collapses to an arrow-only circle while keeping `Archive`, `Join list`, and the theme toggle cleanly spaced. Below it sits the centered folded-S monogram, serif nameplate, italic tagline, and full-width hairline weekly synthesis strip (which stacks the CTA pill beneath the metadata on mobile).
- **Hero Grid**: Desktop `2fr / 1fr` CSS grid (`gap: 48px`, `minmax(0, ...)` tracks) pairing the lead package left with the right-aligned `Share` pill and thick-bordered briefing panel right; collapses to `1.55fr / 1fr` at `1024px` and a single column at `768px`.
- **Editorial Cadence**: Full-width Ranked Picks list (`60px / 1fr` row cards), full-bleed warm ivory Latest Daily Edition band (`3-col` grid), 3-column Explore cards, tabular Earlier Daily Editions rows (`165px / 1fr / auto / 20px`), two-column Newsletter briefing card, and a four-track Footer (`1.45fr` colophon + `Read`, `About`, `Follow`).

## Components

- **Top 7 Briefing Panel (`.briefing-panel`)**: Anchored by a `3.5px solid var(--line-strong)` top border, red uppercase `"THE WEEK IN 60 SECONDS"` header with `"74 launches"` count, `"TOP 7 LAUNCHES OF THE WEEK"` subhead, and hairline-separated `01`–`07` rows. Hovering, focusing, or clicking highlights the active row with an inset vermilion bar and jumps smoothly to the linked story or daily card.
- **Ranked Story Card (`.story-card`)**: Combines an oversized vermilion rank numeral, category/company metadata, green `Confirmed` pill, serif headline, summary, native `<details>` `"Read full story (2 min)"` drawer with structured specification `<dl>` metrics, and primary source attribution.
- **Daily Launch & Explore Cards**: Compact `4px`-radius cards with subtle `1px solid var(--line)` framing, gentle `-2px` hover lift, and bold top-rule emphasis on Explore cards.
- **Validated Briefing Form (`.newsletter-form`)**: Pairs a visible label and format hint above the pill input with `:user-invalid` and JavaScript `aria-invalid` / `aria-describedby` synchronization, polite screen-reader announcements, and an offline confirmation state with one-click reset.
- **Theme Toggle & Clipboard Controls**: Two-state moon/sun toggle backed by `<meta name="color-scheme">` and `localStorage`, plus `Share` and `RSS` triggers with inline confirmation labels and a floating pill toast.

## Do's and Don'ts

- Do preserve the warm newsprint ground (`#f2efe8`) and ivory card distinction (`#faf4ee`) so panels feel printed rather than stark pure white.
- Do reserve vermilion red (`#c8361f`) strictly for high-signal editorial signposts: primary CTAs, weekly tags, rank numerals, and active indicators.
- Do keep all numeric indices (`01`–`07`, launch counts, dates) set with `font-variant-numeric: tabular-nums` for crisp vertical alignment.
- Do use native `<details>` disclosures and `:user-invalid` validation patterns so keyboard navigation and screen readers work reliably without heavy scripting.
- Don't introduce external font stylesheets, remote images, or third-party scripts; keep the theme 100% self-contained.
- Don't crowd the mobile top bar with desktop-only navigation items or wrap the weekly headline above `390px` into overflowing unbroken strings.
