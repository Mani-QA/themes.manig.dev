# Kick Search

A self-contained monochrome sneaker and streetwear search storefront theme built with plain HTML, CSS, inline SVG artwork, and vanilla JavaScript. It pairs a pitch-black header and dense footer with a crisp white catalog canvas, cyan deal accents, live multi-facet filtering, quick view modal, and a persistent cart drawer.

## Structure

- `index.html` — semantic storefront layout with sticky black header, horizontally scrollable uppercase category navigation, prominent search bar and popular search chips, filter strip, responsive product grid, dense 4-column footer, and native `<dialog>` overlays for Quick View, Shopping Bag drawer, and Member Overview.
- `style.css` — phone-first responsive stylesheet with black/white contrast, cyan deal highlights, zero external fonts or CDNs, and modal scroll containment (`overscroll-behavior: contain`).
- `script.js` — placeholder product catalog (`PRODUCTS`), bespoke inline SVG artwork renderer (`renderProductArt`), combined search/category/size/price/availability filtering, sorting, wishlist and cart `localStorage` persistence, and dialog controls.
- `img/preview.png` — rendered desktop preview screenshot (`1280×800`) used by the portfolio registry.
- `theme.json` — metadata read by `scripts/build-registry.mjs`.

## Replacing Placeholder Data

All editable catalog entries live at the top of `script.js` inside the `PRODUCTS` array. Each object follows this schema:

- `id`: unique kebab-case identifier used for Quick View lookup, wishlist persistence, and cart line keys.
- `name`: product title displayed on cards, modals, and bag rows.
- `category`: primary category (`Sneakers`, `Running`, `Apparel`, `Gadgets`, `Beauty`, `Collectibles`, `Bags`, `Gift Sets`, `Accessories`).
- `price`: integer price in Indian Rupees (`₹`), formatted automatically via `formatINR`.
- `compareAtPrice`: optional original INR price (set to `null` when not discounted).
- `badge`: optional label (`"New"`, `"Low stock"`, or `"Deal"` — `"Deal"` items automatically appear in the `Deals` category filter and get cyan styling).
- `inStock`: boolean used by the `In stock only` availability toggle.
- `instantShip`: boolean used by the `Instant Ship` category filter.
- `featuredRank`: integer controlling the default `Featured` sort order.
- `releaseDate`: ISO date string (`YYYY-MM-DD`) controlling the `Newest` sort order.
- `sizes`: array of available size labels (`"UK 6"`–`"UK 11"`, `"S"`, `"M"`, `"L"`, `"OS"`).
- `colorway`, `material`, `dispatch`, `description`: copy shown in the Quick View modal.
- `art`: artwork configuration (`type`, `primary`, `secondary`, `accent`, `sole`) consumed by `renderProductArt`, or replace `renderProductArt` with local image assets in `img/`.
- `tags`: array of lowercase keywords indexed by the live search bar.

### Updating Branding, Navigation, and Persistence

- **Storefront name**: update `KICK SEARCH` in the header and footer of `index.html`.
- **Popular search buttons**: edit the `data-query` and `data-category-shortcut` buttons inside `#popular-search-chips` in `index.html`.
- **Storage keys**: change `STORAGE_KEYS` at the top of `script.js` (`kick-search-cart-v1`, `kick-search-wishlist-v1`) if deploying multiple storefronts on the same origin.
- **Checkout action**: wire `#cart-checkout-btn` in `script.js` to your cart/order submission handler.
