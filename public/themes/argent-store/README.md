# Argent Store

An original, self-contained 925 sterling silver jewellery storefront theme built with semantic HTML, modern CSS custom properties, bespoke inline SVG studio illustrations, and vanilla JavaScript with zero external URLs or dependencies.

## Files

- `index.html` — shared storefront shell featuring the pale-pink rotating announcement bar (`#ffd9e4`), non-sticky header (two rows on desktop with centered pill search and category navigation beneath; single row on mobile with hamburger, centered `ARGENT` diamond wordmark, and icons), dark `#242833` footer with six-item trust strip and payment chips, floating green concierge button, mobile navigation drawer with search, collapsible-facet filter drawer, cart drawer, live search overlay, info modal, and toast notification region.
- `style.css` — complete design token system in `:root`, responsive grids (`390px` phone through `1280px+` desktop) with zero horizontal overflow, native `<dialog>` drawers and modals, `<details>`/`<summary>` accordions and filter facets, `:focus-visible` outlines, `@media (hover: hover)` hover scoping, and `prefers-reduced-motion` handling.
- `script.js` — hash router (`#/`, `#/collection`, `#/product/<slug>`), 18 invented sterling silver products across six categories (`Bracelets`, `Earrings`, `Toe Rings`, `Rings`, `Necklaces`, `Anklets`), multi-view inline SVG jewellery scene generator (`4:5` portrait for cards, `1:1` square for product galleries), auto-advancing hero and brand slideshows, single-review testimonials carousel, toolbar sorting + collapsible facet filtering, ring-size selector (`12`–`20`), shopping bag state with header badge and toast feedback, pincode delivery estimator, offer copy actions, and live search overlay.
- `img/preview.png` — rendered desktop preview screenshot for the theme registry.
- `theme.json` — registry metadata read by `scripts/build-registry.mjs`.
- `DESIGN.md` — structured design system specification and tokens.

## Routes

- `#/` — **Home**: Full-bleed hero slider (edge arrows, short headline only), 6 rectangular portrait category tiles, Best Sellers grid (`4:5` portrait cards, flush corner tab badges, centered black `View all` button), 4 wide pink rounded trust cards, Shop Under Budget pink scalloped badges, full-bleed 3-panel triptych banner, New Arrivals grid with `View all` button, full-bleed auto-advancing brand slideshow band, Shop By Occasion tiles, single-review testimonials carousel with linked product names, and SEO editorial block.
- `#/collection` — **Collection**: Full-width offer & title banner, narrowed `1100px` product container, toolbar with left `Filter` button and right inline `Sort by` dropdown + product count, removable active filter chips, 4-column desktop / 2-column mobile grid (rating pill only, no magenta bestseller pills), and slide-over Filter drawer with collapsed `Product type`, `Availability`, and `Price` facet rows.
- `#/product/<slug>` — **Product Detail**: Two-column desktop layout (no breadcrumb) with square-edged 5-scene gallery, on-image side arrows, and always-visible thumbnail strip; regular-weight title, trusted-by line, pricing, low-stock indicator, selectable ring-size pills (`12`–`20`) for rings, side-by-side quantity stepper + white-outline `Add to cart` above full-width black `Buy it now`, plain 2x2 line-icon guarantees, estimated delivery date range with attached pink `Check` button, plain gray offers box, payment methods line, collapsed-by-default `Description` / `Jewellery Care` / `Share` accordions, and `You may also like` related cards without Add to Cart buttons.

## Customizing

All editable catalog datasets live at the top of `script.js` (`ANNOUNCEMENTS`, `CATEGORIES`, `BUDGET_TIERS`, `TRIPTYCH_PANELS`, `BRAND_SLIDES`, `OCCASIONS`, `PRODUCTS`, `OFFERS`, `TESTIMONIALS`). Core palette, spacing, container widths, and typography tokens live in `:root` at the top of `style.css`.
