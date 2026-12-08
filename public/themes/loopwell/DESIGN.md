---
version: alpha
name: Loopwell
description: "A self-contained product-agent landing page featuring a plain centred header row, viewport-overflowing hollow geometric wordmark with gradient orb, wide-plus-three SVG metric loops, horizontal scroll-snap seven-example carousel, alternating single grey feature bands (Proactive, PR review, Learning log), mock-on-top workflow cards, three grey integration cards with wordmark strip, and a pale grey-to-mint footer with display wordmark."
colors:
  bg: "#f5f4f2"
  surface: "#ffffff"
  surface-subtle: "#f8f7f5"
  surface-grey: "#ebeae6"
  surface-code: "#14161a"
  surface-code-row: "#1d2026"
  border: "#e7e5e0"
  border-grey: "#dfddd6"
  border-strong: "#d7d4cc"
  wordmark-stroke: "#c8c4bc"
  text: "#14161a"
  text-secondary: "#3f434a"
  text-muted: "#6b6f76"
  accent: "#4f46e5"
  accent-hover: "#4338ca"
  accent-soft: "#ece9fb"
  accent-border: "#d8d2f8"
  grad-lavender: "#8b7cf6"
  grad-blue: "#4f6ef2"
  grad-teal: "#1fb8a6"
  positive: "#1a9e54"
  positive-soft: "#e7f6ee"
  negative: "#c93b44"
  negative-soft: "#fdecee"
  warn: "#b4690e"
  warn-soft: "#fef4e6"
  footer-start: "#f5f4f2"
  footer-mid: "#edf5f1"
  footer-end: "#dcf0e7"
typography:
  hero-title:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 66px
    fontWeight: 750
    lineHeight: 1.06
    letterSpacing: "-0.038em"
  section-title:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 44px
    fontWeight: 720
    lineHeight: 1.12
    letterSpacing: "-0.032em"
  card-title:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  eyebrow:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace'
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.12em"
  code:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace'
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.65
  footer-wordmark:
    fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: 352px
    fontWeight: 760
    lineHeight: 0.84
    letterSpacing: "-0.055em"
rounded:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  2xl: 28px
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
  space-20: 80px
components:
  site-header:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
  cta-pill:
    backgroundGradient: "linear-gradient(120deg, #8b7cf6 0%, #4f6ef2 52%, #1fb8a6 100%)"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
  surface-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    rounded: "{rounded.lg}"
  feature-band:
    backgroundColor: "{colors.surface-grey}"
    borderColor: "{colors.border-grey}"
    rounded: "{rounded.2xl}"
  stack-group-card:
    backgroundColor: "{colors.surface-grey}"
    borderColor: "{colors.border-grey}"
    rounded: "{rounded.lg}"
  eyebrow-pill:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
  delta-positive:
    backgroundColor: "{colors.positive-soft}"
    textColor: "{colors.positive}"
    rounded: "{rounded.pill}"
  carousel-btn:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border-strong}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
  cli-panel:
    backgroundColor: "{colors.surface-code}"
    rowBackgroundColor: "{colors.surface-code-row}"
    textColor: "#e9ecf5"
    rounded: "{rounded.md}"
  waitlist-dialog:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    rounded: "{rounded.xl}"
---

# Loopwell Design System

## Overview

Loopwell is a crisp, light-mode product-agent landing page balancing warm off-white gallery canvas space, elevated white 20px-radius cards, wide warm-grey 28px-radius feature bands, hollow oversized display wordmarks, technical monospace micro-labels, indigo-lavender accent pills, and luminous lavender-to-blue-to-teal hero accents. Every data visualization, wordmark, and interactive mock surface is rendered locally with semantic HTML, CSS custom properties, inline SVG, and vanilla JavaScript.

## Colors

The page canvas uses pale warm off-white (`#f5f4f2`) paired with two distinct card surfaces: crisp white (`#ffffff`) for loop cards, carousel example cards, workflow cards, and nested interactive mocks, and soft warm grey (`#ebeae6` with `#dfddd6` borders) for the alternating single-card feature bands (Proactive, PR review, Learns) and the three integration group cards. Subtle inner trays use `#f8f7f5` and the hollow hero wordmark strokes in `#c8c4bc`. Primary headings and body ink sit at near-black (`#14161a`), secondary copy at `#3f434a`, and metadata captions at muted grey (`#6b6f76`), framed by warm `#e7e5e0` and `#d7d4cc` borders. Indigo (`#4f46e5`) drives eyebrow labels, active carousel markers, chart strokes, and links, paired with lavender pill fills (`#ece9fb` / `#d8d2f8`). The hero CTA and gradient orb blend lavender (`#8b7cf6`), blue (`#4f6ef2`), and teal (`#1fb8a6`). Positive outcome metrics use `#1a9e54` on `#e7f6ee` tints, reflection states use amber (`#b4690e` on `#fef4e6`), diff removals use muted crimson (`#c93b44` on `#fdecee`), and the CLI surface drops to dark slate (`#14161a` / `#1d2026`). The footer transitions smoothly from warm grey (`#f5f4f2`) through `#edf5f1` to pale mint (`#dcf0e7`).

## Typography

Two zero-dependency system font stacks establish the typographic rhythm. Geometric sans-serif (`ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`) sets tightly tracked bold display titles (`clamp(2.5rem, 5.4vw, 4.15rem)` at weight `750` and `-0.038em` tracking for the hero `h1`; `clamp(1.85rem, 3.6vw, 2.75rem)` at weight `720` for section `h2` headings; `clamp(4.75rem, 20.5vw, 22rem)` at weight `760` for the full-width footer display wordmark), `20px` card titles, and `16px` body prose. System monospace (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace`) sets uppercase `12px` weight `600` eyebrow labels (`0.12em` tracking), integration chips, diff previews, CLI lines, carousel counters, and metric deltas. All numeric stats, PR diff counts, and percentages apply `font-variant-numeric: tabular-nums`.

## Layout

Content aligns inside a centered `1160px` container with responsive horizontal gutters (`clamp(16px, 3vw, 32px)`). The single landing page (`#/`) opens with a plain centred header row and flows sequentially across ten sections with generous vertical rhythm (`clamp(40px, 6vw, 76px)`). Multi-column showcases adapt cleanly without horizontal overflow from `390px` mobile to `1280px+` and `1920px` desktop:

- **Hero**: Centered column ordering eyebrow, `h1`, gradient CTA button, subhead, and four-step workflow list above a full-bleed `120vw` (`148vw` on mobile) hollow SVG wordmark clipped by `overflow: hidden` on `.hero-section`.
- **Meet your Loops**: 1 full-width top card (`Security`) arranged horizontally on desktop above a 3-column row (`Latency`, `Accessibility`, `Pick your own loop`), collapsing to 2 columns below `900px` and 1 column below `760px`.
- **Make your own Loop**: Full-width horizontally scrollable `scroll-snap-type: x mandatory` carousel strip with prev/next arrow buttons, keyboard navigation, and active slide markers.
- **Proactive / PR / Learns**: Three alternating single grey rounded cards (`copy left / visual right`, `PR mock left / copy right`, `copy left / entries right`), stacking cleanly below `900px`.
- **Built to fit your workflow**: 3-column grid with mock panels (WebUI, Slack, CLI) positioned on top and headings below.
- **Integrations**: 3 separate grey group cards above a wrapped text-only wordmark strip and `+200 INTEGRATIONS` badge.
- **Footer**: Brand and Community/Legal link columns above a full-width display `Loopwell` wordmark clipped cleanly inside the gradient footer.

## Elevation & Depth

Depth is communicated through quiet tonal layering (`#f5f4f2` canvas, `#ebeae6` grey feature bands and integration cards, `#ffffff` primary and nested cards, `#f8f7f5` inner trays) reinforced by subtle multi-stop ambient shadows: `--shadow-card` grounds resting white cards and steps to `--shadow-card-hover` on pointer hover inside `@media (hover: hover)`, `--shadow-cta` casts an indigo-teal glow beneath the gradient waitlist button, and `--shadow-dialog` anchors the top-layer waitlist `<dialog>` above a dimmed blurred backdrop.

## Shapes

Generous pill and card radii create an approachable technical silhouette: `28px` (`2xl`) frames the wide single grey feature bands; `24px` (`xl`) frames the modal dialog and mobile feature bands; `20px` (`lg`) defines loop cards, carousel example cards, nested mock panels, workflow cards, and grey integration cards; `16px` (`md`) shapes evidence trays, diff boxes, and mock WebUI/Slack/CLI windows; `12px` (`sm`) rounds form inputs and status lines; `8px` (`xs`) frames compact buttons and task rows; and `9999px` (`pill`) defines the hero CTA, workflow step chips, eyebrow pills, carousel arrow buttons, metric badges, and integration chips.

## Components

- **Plain Centred Header**: Minimal centered header row without a pill container or sticky shadow, holding the two-dot black pill mark, `Loopwell` brand label, and outlined `Experiment` badge.
- **Hero Hollow Wordmark & Orb**: Custom inline SVG hollow outlined (`fill="none"`, stroked `#c8c4bc`) geometric `Loopwell` wordmark sized wider than the viewport and clipped at the section edges, with a glowing lavender/blue/teal orb inside the second `o`.
- **Meet your Loops Grid**: Full-width horizontal `Security` card (copy and model chips left, wider vulnerability curve right) atop three vertical cards (`Latency`, `Accessibility`, `Pick your own loop`) with open hairline-divided SVG charts.
- **Example Carousel**: Horizontally scrollable scroll-snap strip of all 7 complete example cards (title, description, evidence panel, fix, PR line, outcome, `SUGGESTION` tag, metric) controlled by prev/next arrow buttons, keyboard arrows/Home/End, swipe gestures, and elongated pill markers.
- **Alternating Grey Feature Bands**: Three single rounded warm-grey cards alternating copy and visual sides—Proactive (steps list inside), Pull Requests (interactive PR mock with `Approve` / `Request changes` controls and toast), and Learns (three clean run/reflect/next-pick entries without a timeline rail).
- **Workflow Surface Cards**: Three cards placing the WebUI dashboard, Slack `#loop-digest` preview, and dark four-step CLI panel (with working copy buttons) on top and the eyebrow/heading/description below.
- **Integrations Stack & Wordmark Strip**: Three separate grey category cards plus a 20-item text-only fictional wordmark strip and `+200 INTEGRATIONS` badge.
- **Footer Display Wordmark**: Pale grey-to-mint gradient footer retaining brand lockup, Experiment label, Community links, and Legal links above a full-width translucent `Loopwell` display wordmark.
- **Waitlist Dialog & Toast Region**: Native `<dialog closedby="any">` waitlist form with client-side email validation and `"You're on the list"` state, plus an accessible `popover="manual"` toast with dismiss control and `ariaNotify()` / live-region announcements.

## Do's and Don'ts

- Do keep all illustrations, wordmarks, charts, and interface icons self-contained with zero external URLs or third-party scripts.
- Do maintain the single `#/` landing route and clip oversized hero/footer wordmarks on their enclosing sections so `390px`, `1280px`, and `1920px` viewports never horizontally overflow.
- Do preserve `:focus-visible` indigo focus rings, `@media (hover: hover)` hover scoping, `tabular-nums` alignment, and `prefers-reduced-motion` safeguards.
- Do represent integrations strictly as clean text chips and text-only wordmarks without external brand logos or images.
- Don't submit real network requests from the waitlist form, PR review controls, or placeholder footer links.
- Don't use `overflow: hidden` on `html` or `body` to lock modal scroll, and don't include real install/package/shell commands in theme files.
