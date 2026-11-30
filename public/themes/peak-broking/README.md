# Peak Broking

An original, self-contained retail brokerage storefront theme built with plain HTML, CSS, inline SVG scenes, and vanilla JavaScript with zero external URLs or dependencies.

## Files

- `index.html` — semantic landing page structure with a sticky white header (`Products`, `Pricing`, `Support`, outlined `Login`, filled `Open Demat Account`), light hero section with a white phone-onboarding card, CSS/SVG portfolio phone mockup, floating zero-commission badge, and decorative QR block; transparent pricing section with sparkle-framed uppercase heading, four `0 ₹` cards, and a live brokerage calculator; two interactive feature-tab showcases (`Seamless investing` with a timeframe-switching SVG fund chart and `Built for traders` with a candlestick desk chart and Buy/Sell toast); six-card investment product grid; three-card `Learn` section; scroll-animated legacy counters; rounded `#3f5bd9` CTA band with CSS/SVG store badges; dark `#2a394e` footer with four link columns and placeholder disclosures; and four native `<dialog>` modals (pricing schedule, product detail, article reader, and client login).
- `style.css` — design tokens in `:root` (`#3f5bd9` primary blue, `#2a394e` heading navy and dark footer, `#5b6b7f` muted copy, `#f7f9fc` light sections, `#e3e8f0` borders, and `#eef0ff` active lavender feature cards with `3px` blue left accents), uppercase `44px` desktop / `30px` mobile section headings, `36px` hero heading, `16px` form inputs, tabular numbers on stats and calculator readouts, `:focus-visible` outlines, `@media (hover: hover)` hover scoping, `overscroll-behavior: contain` on modal dialogs, and `prefers-reduced-motion` support.
- `script.js` — in-page 10-digit mobile number validation with ARIA error states across all four forms, live brokerage and statutory charge calculations synced between select, range slider, and numeric input, keyboard-operable vertical feature tablists (`ArrowUp`, `ArrowDown`, `Home`, `End`), SVG fund chart period switching (`1M`, `3M`, `1Y`, `3Y`), order draft toast feedback, native `<dialog>` orchestration with light-dismiss fallback, and `IntersectionObserver` milestone counters.
- `img/preview.png` — rendered desktop preview screenshot for the theme registry.
- `theme.json` — theme metadata entry read by the static registry builder.

## Key Features

- **In-Page Phone Validation**: Every onboarding and login form validates a 10-digit `+91` mobile number, sets `aria-invalid` and `aria-describedby` when invalid, and renders clear in-page feedback without navigating.
- **Live Brokerage Calculator**: Select `Equity delivery`, `Intraday`, or `F&O` and adjust the turnover slider or numeric field to see brokerage, statutory estimates, total charges, and breakeven percentage update in real time using the placeholder rates listed in the pricing modal.
- **Interactive Product & Desk Showcases**: Switch vertical feature tabs in `Seamless investing` and `Built for traders` with mouse or keyboard to highlight the active `#eef0ff` card and update the adjacent SVG phone or desktop candlestick scene.
- **Native Accessible Dialogs**: Click `View pricing`, any of the six investment cards, any `Learn` article, or `Login` to open a native `<dialog>` that restores focus to the triggering control upon closing.

## Reusing and Customizing

All editable placeholder datasets live at the top of `script.js`:

- `PRICING_RATES`: segment calculation formulas and statutory charge percentages for `delivery`, `intraday`, and `fno`.
- `INVESTING_FEATURES` & `CHART_PERIODS`: phone mockup copy, return figures, and SVG chart path definitions for `1M`, `3M`, `1Y`, and `3Y`.
- `TRADER_FEATURES`: desktop chart ticker, badge, caption, and moving-average curve definitions.
- `PRODUCTS` & `ARTICLES`: detail dialog bullet lists and reading modal paragraphs.

Core visual tokens (`--blue`, `--navy`, `--muted`, `--bg-light`, `--surface`, `--border`, `--blue-soft`, and type scale variables) are defined in `:root` at the top of `style.css` so you can adapt the palette without rewriting component rules.
