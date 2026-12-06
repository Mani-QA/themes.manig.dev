# Argent Store

An original, self-contained 925 sterling silver jewellery storefront theme built with semantic HTML, modern CSS custom properties, bespoke inline SVG product illustrations, and vanilla JavaScript with zero external URLs or dependencies.

## Files

- `index.html` — shared storefront shell featuring the pale-pink rotating announcement bar (`#ffd9e4`), sticky white header with serif caps `ARGENT` diamond wordmark, responsive desktop navigation and mobile left-hand drawer, dark `#242833` footer with six-item trust strip and payment chips, floating green concierge button, live search modal, cart drawer, filter drawer, gallery zoom lightbox, and toast notification region.
- `style.css` — complete design token system in `:root`, mobile-first responsive grids (`390px` phone through `1280px+` desktop) with zero horizontal overflow, native `<dialog>` drawers and modals, `<details>`/`<summary>` accordions, `:focus-visible` outlines, `@media (hover: hover)` hover scoping, and `prefers-reduced-motion` handling.
- `script.js` — hash router (`#/`, `#/collection`, `#/product/<slug>`), 18 invented sterling silver products across six categories (`Bracelets`, `Earrings`, `Toe Rings`, `Rings`, `Necklaces`, `Anklets`), multi-view inline SVG jewellery scene generator (5 studio variants per product), interactive announcement/hero/testimonial carousels, working availability/price/category/sort filtering, cart quantity management with header badge and toast feedback, pincode delivery estimator, offer code copy actions, and live search overlay.
- `img/preview.png` — rendered desktop preview screenshot for the theme registry.
- `theme.json` — registry metadata read by `scripts/build-registry.mjs`.
- `DESIGN.md` — structured design system specification and tokens.

## Routes

- `#/` — **Home**: Hero carousel, 6 category circles, Best Sellers grid, 4-item trust bar, Shop Under Budget tiles, New Arrivals grid, Brand Banner, Shop By Occasion tiles, Testimonials carousel, and SEO editorial block.
- `#/collection` — **Collection**: Filter and sort toolbar, removable active filter chips, 4-column desktop / 2-column mobile product grid, and slide-over Filter & Sort drawer (Availability counts, Price range with highest-price note, Category chips, and 8 Sort modes). Supports query filters such as `#/collection?category=rings` or `#/collection?maxPrice=1999`.
- `#/product/<slug>` — **Product Detail**: Two-column desktop layout with 5-scene SVG gallery, zoom lightbox, `< 1/5 >` counter, sterling subtitle, star summary, savings readout, stock indicator, 2x2 trust grid, quantity stepper, `ADD TO CART` and `Buy it now` actions, pincode delivery checker, 3 copyable offers, native accordions (`Description`, `Product details`, `Delivery & Returns`), rating histogram + review cards, and `You may also like` grid.

## Customizing

All editable catalog datasets live at the top of `script.js`:

- `ANNOUNCEMENTS`: rotating pale-pink top bar messages.
- `CATEGORIES`, `BUDGET_TIERS`, `OCCASIONS`: storefront merchandising tiles and filter links.
- `PRODUCTS`: 18 product records including compare/sale pricing, ratings, stock status, 5-slide studio palettes, specifications, histogram breakdowns, and customer reviews.
- `OFFERS` & `TESTIMONIALS`: promotional codes and verified buyer quotes.

Core palette, spacing, and typography tokens live in `:root` at the top of `style.css`.
