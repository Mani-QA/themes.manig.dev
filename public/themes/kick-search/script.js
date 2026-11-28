(() => {
  "use strict";

  const STORAGE_KEYS = {
    cart: "kick-search-cart-v1",
    wishlist: "kick-search-wishlist-v1",
  };

  /**
   * Editable placeholder product catalog.
   * Replace names, prices (in INR), descriptions, sizes, and palette colors
   * with your own inventory data.
   */
  const PRODUCTS = [
    {
      id: "aero-court-01-low",
      name: "Aero Court 01 Low — Chalk / Obsidian",
      category: "Sneakers",
      price: 11499,
      compareAtPrice: null,
      badge: "New",
      inStock: true,
      instantShip: true,
      featuredRank: 1,
      releaseDate: "2026-11-24",
      sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
      colorway: "Chalk White / Obsidian Black",
      material: "Full-grain tumbled synthetic leather & cupsole",
      dispatch: "Instant Ship (24h)",
      description:
        "Minimalist low-top court silhouette with perforated vamp panels, tonal stitching, and a dual-density rubber cupsole tuned for daily wear.",
      art: { type: "low-top", primary: "#ffffff", secondary: "#18181b", accent: "#00d8f5", sole: "#e4e4e7" },
      tags: ["court", "low-top", "leather", "monochrome", "daily"],
    },
    {
      id: "stride-carbon-pro",
      name: "Stride Carbon Pro Runner — Cyan Pulse",
      category: "Running",
      price: 14999,
      compareAtPrice: 17499,
      badge: "Deal",
      inStock: true,
      instantShip: true,
      featuredRank: 2,
      releaseDate: "2026-11-20",
      sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
      colorway: "Graphite / Cyan Pulse",
      material: "Engineered monomesh & full-length carbon plate",
      dispatch: "Instant Ship (24h)",
      description:
        "Featherweight tempo trainer pairing a responsive supercritical foam stack with a forked propulsion plate and high-abrasion heel rubber.",
      art: { type: "runner", primary: "#27272a", secondary: "#111113", accent: "#00d8f5", sole: "#ffffff" },
      tags: ["carbon", "runner", "marathon", "mesh", "lightweight"],
    },
    {
      id: "monolith-high-canvas",
      name: "Monolith High 88 — Pitch Black",
      category: "Sneakers",
      price: 12999,
      compareAtPrice: null,
      badge: "Low stock",
      inStock: true,
      instantShip: true,
      featuredRank: 3,
      releaseDate: "2026-11-16",
      sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
      colorway: "Pitch Black / Raw Bone",
      material: "16oz waxed canvas & vulcanized foxing tape",
      dispatch: "Instant Ship (24h)",
      description:
        "Structured high-top with reinforced ankle collar, matte metal eyelets, and a stacked bone midsole engineered for crisp street styling.",
      art: { type: "high-top", primary: "#18181b", secondary: "#3f3f46", accent: "#e4e4e7", sole: "#f4f4f5" },
      tags: ["high-top", "canvas", "black", "streetwear"],
    },
    {
      id: "gridline-boxy-hoodie",
      name: "Gridline 480gsm Boxy Hoodie — Onyx",
      category: "Apparel",
      price: 6499,
      compareAtPrice: 7999,
      badge: "Deal",
      inStock: true,
      instantShip: true,
      featuredRank: 4,
      releaseDate: "2026-11-22",
      sizes: ["S", "M", "L"],
      colorway: "Washed Onyx / Cyan Stitch",
      material: "480gsm combed French terry cotton",
      dispatch: "Instant Ship (24h)",
      description:
        "Drop-shoulder boxy hoodie cut from heavyweight dry-hand fleece with double-lined hood, concealed welt pocket, and dense rib cuffs.",
      art: { type: "hoodie", primary: "#18181b", secondary: "#27272a", accent: "#00d8f5", sole: "#52525b" },
      tags: ["hoodie", "fleece", "heavyweight", "oversized", "apparel"],
    },
    {
      id: "drift-trail-runner",
      name: "Drift Ridge Trail Low — Slate Stone",
      category: "Running",
      price: 13499,
      compareAtPrice: null,
      badge: "New",
      inStock: true,
      instantShip: false,
      featuredRank: 5,
      releaseDate: "2026-11-26",
      sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"],
      colorway: "Slate Stone / Charcoal",
      material: "Ripstop nylon upper & 4mm lugged outsole",
      dispatch: "Standard (3–5 days)",
      description:
        "All-terrain technical runner featuring quick-cinch toggle lacing, laminated mudguards, and directional grip lugs for wet pavement or gravel.",
      art: { type: "trail", primary: "#71717a", secondary: "#27272a", accent: "#00d8f5", sole: "#18181b" },
      tags: ["trail", "runner", "ripstop", "outdoor", "low-top"],
    },
    {
      id: "tactical-ripstop-sling",
      name: "Vector Ripstop Crossbody Sling 4L",
      category: "Bags",
      price: 4899,
      compareAtPrice: null,
      badge: "New",
      inStock: true,
      instantShip: true,
      featuredRank: 6,
      releaseDate: "2026-11-18",
      sizes: ["OS"],
      colorway: "Matte Black / Slate Grid",
      material: "Water-repellent ballistic ripstop & magnetic buckle",
      dispatch: "Instant Ship (24h)",
      description:
        "Compact daily crossbody organizer with weather-sealed main zip, quick-release fidlock-style buckle, and padded device sleeve.",
      art: { type: "bag", primary: "#18181b", secondary: "#3f3f46", accent: "#00d8f5", sole: "#a1a1aa" },
      tags: ["sling", "crossbody", "bag", "ripstop", "everyday"],
    },
    {
      id: "pulse-anc-pocket-pods",
      name: "Pulse Matte ANC Pocket Pods",
      category: "Gadgets",
      price: 8999,
      compareAtPrice: 10999,
      badge: "Deal",
      inStock: true,
      instantShip: true,
      featuredRank: 7,
      releaseDate: "2026-11-12",
      sizes: ["OS"],
      colorway: "Graphite Matte / Cyan LED",
      material: "Anodized polymer shell & IPX5 acoustic drivers",
      dispatch: "Instant Ship (24h)",
      description:
        "Pocket-sized wireless earbuds with hybrid noise cancellation, low-latency studio profile, and a pebble charging case rated for 30 hours.",
      art: { type: "gadget", primary: "#27272a", secondary: "#111113", accent: "#00d8f5", sole: "#d4d4d8" },
      tags: ["audio", "pods", "wireless", "tech", "gadget"],
    },
    {
      id: "kinetix-grooming-kit",
      name: "Kinetix Botanical Mist & Shield Duo",
      category: "Beauty",
      price: 2799,
      compareAtPrice: null,
      badge: "New",
      inStock: true,
      instantShip: true,
      featuredRank: 8,
      releaseDate: "2026-11-15",
      sizes: ["OS"],
      colorway: "Frosted Glass / Matte Cap",
      material: "Cedar-bergamot formula & natural bristle applicator",
      dispatch: "Instant Ship (24h)",
      description:
        "Minimalist daily refresh set combining a cedar-citrus fabric & footwear deodorizing mist with a gentle foaming surface cleanser.",
      art: { type: "beauty", primary: "#f4f4f5", secondary: "#18181b", accent: "#00d8f5", sole: "#d4d4d8" },
      tags: ["care", "beauty", "grooming", "mist", "clean"],
    },
    {
      id: "blockform-vinyl-04",
      name: "Blockform Vinyl Desk Edition 04",
      category: "Collectibles",
      price: 7499,
      compareAtPrice: null,
      badge: "Low stock",
      inStock: true,
      instantShip: false,
      featuredRank: 9,
      releaseDate: "2026-11-10",
      sizes: ["OS"],
      colorway: "Chalk Matte / Chrome Visor",
      material: "Rotocast heavyweight matte vinyl (22cm)",
      dispatch: "Standard (3–5 days)",
      description:
        "Numbered 22cm architectural vinyl art figure with articulated shoulders, magnetic visor piece, and archival collector display box.",
      art: { type: "collectible", primary: "#e4e4e7", secondary: "#18181b", accent: "#00d8f5", sole: "#71717a" },
      tags: ["vinyl", "figure", "collectible", "art", "desk"],
    },
    {
      id: "studio-care-gift-box",
      name: "Studio Archive Care Gift Set",
      category: "Gift Sets",
      price: 4299,
      compareAtPrice: 5199,
      badge: "Deal",
      inStock: true,
      instantShip: true,
      featuredRank: 10,
      releaseDate: "2026-11-19",
      sizes: ["OS"],
      colorway: "Obsidian Presentation Box",
      material: "Cleaning foam, beechwood brush, microfiber & travel bag",
      dispatch: "Instant Ship (24h)",
      description:
        "Four-piece sneaker maintenance gift set housed in a rigid magnetic black presentation box with embossed tray dividers.",
      art: { type: "gift-set", primary: "#18181b", secondary: "#27272a", accent: "#00d8f5", sole: "#f4f4f5" },
      tags: ["gift", "box", "care", "kit", "sneaker"],
    },
    {
      id: "merino-ribbed-crew-pack",
      name: "Merino Blend Ribbed Crew 3-Pack",
      category: "Accessories",
      price: 1899,
      compareAtPrice: null,
      badge: "New",
      inStock: true,
      instantShip: true,
      featuredRank: 11,
      releaseDate: "2026-11-21",
      sizes: ["S", "M", "L", "OS"],
      colorway: "Chalk / Ash / Pitch Black",
      material: "Combed cotton-merino blend with cushioned heel",
      dispatch: "Instant Ship (24h)",
      description:
        "Mid-calf athletic crew socks featuring reinforced arch compression, seamless toe closure, and crisp vertical rib structure.",
      art: { type: "accessory", primary: "#ffffff", secondary: "#18181b", accent: "#00d8f5", sole: "#a1a1aa" },
      tags: ["socks", "crew", "pack", "accessories", "cotton"],
    },
    {
      id: "slate-tech-shell-jacket",
      name: "Slate 3L Technical Shell Jacket",
      category: "Apparel",
      price: 16499,
      compareAtPrice: null,
      badge: "Low stock",
      inStock: false,
      instantShip: false,
      featuredRank: 12,
      releaseDate: "2026-11-25",
      sizes: ["S", "M", "L"],
      colorway: "Storm Slate / Matte Black",
      material: "3-layer seam-taped waterproof nylon shell",
      dispatch: "Restock Pre-Order (7–10 days)",
      description:
        "Architectural storm shell built with storm-flap chest pockets, two-way waterproof zipper, and adjustable drawcord hem.",
      art: { type: "jacket", primary: "#3f3f46", secondary: "#18181b", accent: "#00d8f5", sole: "#d4d4d8" },
      tags: ["jacket", "shell", "outerwear", "waterproof", "apparel"],
    },
    {
      id: "vortex-knit-slip-on",
      name: "Vortex Rib-Knit Recovery Low — Bone",
      category: "Sneakers",
      price: 9499,
      compareAtPrice: 11299,
      badge: "Deal",
      inStock: true,
      instantShip: true,
      featuredRank: 13,
      releaseDate: "2026-11-08",
      sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"],
      colorway: "Warm Bone / Matte Slate",
      material: "3D-knitted breathable upper & sculpted EVA footbed",
      dispatch: "Instant Ship (24h)",
      description:
        "Laceless slip-on recovery sneaker with adaptive rib knit collar and contoured foam rocker geometry for effortless all-day cushioning.",
      art: { type: "low-top", primary: "#e4e4e7", secondary: "#52525b", accent: "#00d8f5", sole: "#ffffff" },
      tags: ["slip-on", "knit", "low-top", "comfort", "bone"],
    },
    {
      id: "modular-metro-duffel",
      name: "Modular Metro 32L Shoe-Vault Duffel",
      category: "Bags",
      price: 8299,
      compareAtPrice: null,
      badge: "New",
      inStock: true,
      instantShip: false,
      featuredRank: 14,
      releaseDate: "2026-11-17",
      sizes: ["OS"],
      colorway: "Obsidian / Reflective Trim",
      material: "840D coated nylon & ventilated sneaker bay",
      dispatch: "Standard (3–5 days)",
      description:
        "Carry-on weekender duffel equipped with a dedicated zippered footwear compartment, luggage pass-through, and detachable padded strap.",
      art: { type: "bag", primary: "#27272a", secondary: "#09090b", accent: "#00d8f5", sole: "#e4e4e7" },
      tags: ["duffel", "travel", "bag", "shoe", "weekender"],
    },
    {
      id: "chrome-desk-totem-09",
      name: "Kube Chrome Sneaker Display Stand",
      category: "Collectibles",
      price: 5599,
      compareAtPrice: 6499,
      badge: "Deal",
      inStock: false,
      instantShip: false,
      featuredRank: 15,
      releaseDate: "2026-11-05",
      sizes: ["OS"],
      colorway: "Brushed Steel / Acrylic",
      material: "Powder-coated aluminum & UV-clear acrylic risers",
      dispatch: "Restock Pre-Order (7–10 days)",
      description:
        "Architectural magnetic-door display stand designed to showcase low-top or high-top silhouettes up to UK 12 with dust protection.",
      art: { type: "collectible", primary: "#d4d4d8", secondary: "#27272a", accent: "#00d8f5", sole: "#18181b" },
      tags: ["display", "stand", "collectible", "storage", "chrome"],
    },
    {
      id: "braided-lace-shield-kit",
      name: "Waxed Lace & Toe-Guard Refill Pack",
      category: "Accessories",
      price: 1299,
      compareAtPrice: null,
      badge: "Low stock",
      inStock: true,
      instantShip: true,
      featuredRank: 16,
      releaseDate: "2026-11-14",
      sizes: ["OS"],
      colorway: "Chalk / Obsidian / Cyan Aglets",
      material: "Flat waxed cotton laces (140cm) & vented crease shields",
      dispatch: "Instant Ship (24h)",
      description:
        "Two pairs of flat waxed replacement laces with matte metallic aglets bundled alongside breathable soft-flex toe box protectors.",
      art: { type: "accessory", primary: "#18181b", secondary: "#e4e4e7", accent: "#00d8f5", sole: "#52525b" },
      tags: ["laces", "shield", "accessories", "care", "kit"],
    },
  ];

  const DEFAULT_STATE = {
    query: "",
    category: "All",
    size: "",
    priceRange: "all",
    inStockOnly: false,
    sort: "featured",
  };

  let state = { ...DEFAULT_STATE };
  let cart = loadStorage(STORAGE_KEYS.cart, []);
  let wishlist = loadStorage(STORAGE_KEYS.wishlist, []);
  let activeQuickViewId = null;
  let activeQuickViewSize = "";
  let activeQuickViewQty = 1;
  let toastTimer = null;

  // DOM References
  const el = {
    headerSearchBtn: document.getElementById("header-search-btn"),
    brandLogo: document.getElementById("brand-logo"),
    accountBtn: document.getElementById("account-btn"),
    wishlistHeaderBadge: document.getElementById("wishlist-header-badge"),
    cartOpenBtn: document.getElementById("cart-open-btn"),
    cartCountBadge: document.getElementById("cart-count-badge"),

    categoryNavList: document.getElementById("category-nav-list"),
    searchForm: document.getElementById("search-form"),
    searchInput: document.getElementById("catalog-search"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    popularSearchChips: document.getElementById("popular-search-chips"),
    resultCount: document.getElementById("result-count"),
    sortSelect: document.getElementById("sort-select"),

    filterCategory: document.getElementById("filter-category"),
    filterPrice: document.getElementById("filter-price"),
    sizeFilterButtons: document.getElementById("size-filter-buttons"),
    filterAvailability: document.getElementById("filter-availability"),
    clearFiltersBtn: document.getElementById("clear-filters-btn"),
    activeFilters: document.getElementById("active-filters"),

    productGrid: document.getElementById("product-grid"),
    emptyState: document.getElementById("empty-state"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),

    qvModal: document.getElementById("quick-view-modal"),
    qvCloseBtn: document.getElementById("qv-close-btn"),
    qvArt: document.getElementById("qv-art"),
    qvBadge: document.getElementById("qv-badge"),
    qvMeta: document.getElementById("qv-meta"),
    qvTitle: document.getElementById("qv-title"),
    qvPrice: document.getElementById("qv-price"),
    qvCompare: document.getElementById("qv-compare"),
    qvStockPill: document.getElementById("qv-stock-pill"),
    qvDescription: document.getElementById("qv-description"),
    qvSpecs: document.getElementById("qv-specs"),
    qvSelectedSizeLabel: document.getElementById("qv-selected-size-label"),
    qvSizes: document.getElementById("qv-sizes"),
    qvQtyDec: document.getElementById("qv-qty-dec"),
    qvQtyValue: document.getElementById("qv-qty-value"),
    qvQtyInc: document.getElementById("qv-qty-inc"),
    qvAddBtn: document.getElementById("qv-add-btn"),
    qvWishBtn: document.getElementById("qv-wish-btn"),

    cartDrawer: document.getElementById("cart-drawer"),
    cartCloseBtn: document.getElementById("cart-close-btn"),
    cartSubtitle: document.getElementById("cart-subtitle"),
    cartEmpty: document.getElementById("cart-empty"),
    cartBrowseBtn: document.getElementById("cart-browse-btn"),
    cartItems: document.getElementById("cart-items"),
    cartFooter: document.getElementById("cart-footer"),
    cartShippingNote: document.getElementById("cart-shipping-note"),
    cartSubtotal: document.getElementById("cart-subtotal"),
    cartCheckoutStatus: document.getElementById("cart-checkout-status"),
    cartCheckoutBtn: document.getElementById("cart-checkout-btn"),
    cartClearBtn: document.getElementById("cart-clear-btn"),

    accountModal: document.getElementById("account-modal"),
    accountCloseBtn: document.getElementById("account-close-btn"),
    accountWishCount: document.getElementById("account-wish-count"),
    accountCartCount: document.getElementById("account-cart-count"),
    accountWishlistList: document.getElementById("account-wishlist-list"),

    toast: document.getElementById("toast"),
    toastText: document.getElementById("toast-text"),
    toastActionBtn: document.getElementById("toast-action-btn"),
  };

  /* ------------------------------------------------------------------------
     Storage & Formatting Helpers
     ------------------------------------------------------------------------ */

  function loadStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore private browsing quota errors
    }
  }

  function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  function escapeHTML(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function getProductById(id) {
    return PRODUCTS.find((item) => item.id === id) || null;
  }

  function getBadgeClass(badge) {
    if (badge === "Deal") return "card-badge--deal";
    if (badge === "Low stock") return "card-badge--low";
    return "card-badge--new";
  }

  /* ------------------------------------------------------------------------
     Original SVG Artwork Generator (No external assets or URLs)
     ------------------------------------------------------------------------ */

  function renderProductArt(product) {
    const { type, primary, secondary, accent, sole } = product.art;
    const stroke = "#18181b";

    const gridBg = `
      <rect x="0" y="0" width="240" height="180" fill="none"></rect>
      <circle cx="120" cy="96" r="56" fill="#000000" opacity="0.035"></circle>
      <ellipse cx="120" cy="144" rx="76" ry="8" fill="#000000" opacity="0.09"></ellipse>
    `;

    let artwork = "";

    switch (type) {
      case "low-top":
        artwork = `
          <path d="M40 124 L48 80 L76 80 L94 95 L134 94 L160 102 C180 106 196 112 200 124 Z" fill="${primary}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"></path>
          <path d="M38 124 H202 C202 133 196 138 186 138 H48 C41 138 38 133 38 124 Z" fill="${sole}" stroke="${stroke}" stroke-width="2.5"></path>
          <path d="M48 80 L74 80 L76 116 L43 116 Z" fill="${secondary}" opacity="0.9"></path>
          <path d="M96 116 L138 97 L150 103 L106 122 Z" fill="${accent}"></path>
          <line x1="108" y1="92" x2="122" y2="85" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"></line>
          <line x1="120" y1="95" x2="134" y2="88" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"></line>
          <line x1="132" y1="98" x2="145" y2="92" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"></line>
          <path d="M168 112 H190" stroke="${stroke}" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round"></path>
          <line x1="48" y1="132" x2="190" y2="132" stroke="${secondary}" stroke-width="1.5" opacity="0.5"></line>
        `;
        break;

      case "high-top":
        artwork = `
          <path d="M46 124 L52 50 L88 46 L104 82 L144 96 C172 103 194 110 198 124 Z" fill="${primary}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"></path>
          <path d="M52 58 H90 L94 68 H51 Z" fill="${secondary}"></path>
          <rect x="44" y="123" width="156" height="15" rx="4" fill="${sole}" stroke="${stroke}" stroke-width="2.5"></rect>
          <path d="M62 84 L96 84 L82 118 L54 118 Z" fill="${secondary}"></path>
          <circle cx="76" cy="70" r="5" fill="${accent}" stroke="${stroke}" stroke-width="1.8"></circle>
          <line x1="94" y1="62" x2="108" y2="59" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"></line>
          <line x1="100" y1="74" x2="114" y2="71" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"></line>
          <line x1="108" y1="86" x2="122" y2="83" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"></line>
          <line x1="54" y1="131" x2="188" y2="131" stroke="${stroke}" stroke-width="1.5" opacity="0.35"></line>
        `;
        break;

      case "runner":
        artwork = `
          <path d="M36 120 L54 74 L84 82 L114 86 L154 96 C180 102 198 110 206 120 Z" fill="${primary}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"></path>
          <path d="M32 120 C68 115 138 112 208 118 L200 136 C140 132 76 140 38 136 Z" fill="${sole}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"></path>
          <path d="M44 128 C94 122 146 122 196 127" stroke="${accent}" stroke-width="4" fill="none" stroke-linecap="round"></path>
          <path d="M72 95 L136 96 L124 106 L64 105 Z" fill="${accent}"></path>
          <path d="M54 74 L74 79 L64 114 L42 114 Z" fill="${secondary}"></path>
          <line x1="112" y1="86" x2="126" y2="80" stroke="${sole}" stroke-width="2" stroke-linecap="round"></line>
          <line x1="126" y1="90" x2="139" y2="84" stroke="${sole}" stroke-width="2" stroke-linecap="round"></line>
        `;
        break;

      case "trail":
        artwork = `
          <path d="M38 120 L48 76 L80 76 L98 90 L138 92 L170 102 C188 107 198 113 200 120 Z" fill="${primary}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"></path>
          <path d="M40 112 L78 106 L126 112 L196 112 L200 122 H38 Z" fill="${secondary}" stroke="${stroke}" stroke-width="2"></path>
          <path d="M38 122 H202 V132 H188 L184 137 H172 L168 132 H152 L148 137 H134 L130 132 H112 L108 137 H94 L90 132 H72 L68 137 H54 L50 132 H38 Z" fill="${sole}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"></path>
          <path d="M90 102 L142 96" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"></path>
          <circle cx="110" cy="86" r="4" fill="${accent}" stroke="${stroke}" stroke-width="1.5"></circle>
        `;
        break;

      case "hoodie":
        artwork = `
          <path d="M84 42 C96 30 144 30 156 42 L188 64 L174 132 L156 128 L158 84 L154 138 H86 L82 84 L84 128 L66 132 L52 64 Z" fill="${primary}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"></path>
          <path d="M94 44 C106 58 134 58 146 44 C138 35 102 35 94 44 Z" fill="${secondary}" stroke="${stroke}" stroke-width="2"></path>
          <line x1="112" y1="54" x2="112" y2="76" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"></line>
          <line x1="128" y1="54" x2="128" y2="76" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"></line>
          <path d="M98 104 H142 L148 126 H92 Z" fill="${secondary}" stroke="${stroke}" stroke-width="2"></path>
          <rect x="86" y="132" width="68" height="7" fill="${secondary}" stroke="${stroke}" stroke-width="2"></rect>
        `;
        break;

      case "jacket":
        artwork = `
          <path d="M92 38 H148 L186 64 L176 134 L156 130 L156 84 L156 140 H84 L84 84 L84 130 L64 134 L54 64 Z" fill="${primary}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"></path>
          <rect x="100" y="34" width="40" height="12" rx="2" fill="${secondary}" stroke="${stroke}" stroke-width="2"></rect>
          <line x1="120" y1="46" x2="120" y2="140" stroke="${accent}" stroke-width="2.8"></line>
          <rect x="94" y="68" width="18" height="22" rx="2" fill="${secondary}" stroke="${stroke}" stroke-width="1.8"></rect>
          <rect x="128" y="68" width="18" height="22" rx="2" fill="${secondary}" stroke="${stroke}" stroke-width="1.8"></rect>
          <line x1="94" y1="110" x2="112" y2="110" stroke="${sole}" stroke-width="2"></line>
          <line x1="128" y1="110" x2="146" y2="110" stroke="${sole}" stroke-width="2"></line>
        `;
        break;

      case "gadget":
        artwork = `
          <rect x="64" y="52" width="112" height="84" rx="24" fill="${primary}" stroke="${stroke}" stroke-width="2.5"></rect>
          <line x1="65" y1="84" x2="175" y2="84" stroke="${stroke}" stroke-width="2.2"></line>
          <rect x="108" y="92" width="24" height="5" rx="2.5" fill="${accent}"></rect>
          <circle cx="94" cy="68" r="10" fill="${secondary}" stroke="${sole}" stroke-width="2"></circle>
          <circle cx="146" cy="68" r="10" fill="${secondary}" stroke="${sole}" stroke-width="2"></circle>
          <rect x="89" y="106" width="62" height="14" rx="7" fill="${secondary}" opacity="0.65"></rect>
        `;
        break;

      case "beauty":
        artwork = `
          <rect x="74" y="54" width="46" height="84" rx="6" fill="${primary}" stroke="${stroke}" stroke-width="2.5"></rect>
          <rect x="86" y="38" width="22" height="16" rx="2" fill="${secondary}" stroke="${stroke}" stroke-width="2.2"></rect>
          <rect x="82" y="76" width="30" height="36" fill="${secondary}"></rect>
          <rect x="88" y="84" width="18" height="4" fill="${accent}"></rect>
          <rect x="132" y="94" width="44" height="24" rx="4" fill="${secondary}" stroke="${stroke}" stroke-width="2.5"></rect>
          <rect x="134" y="118" width="40" height="20" fill="${sole}" stroke="${stroke}" stroke-width="2"></rect>
          <line x1="142" y1="118" x2="142" y2="138" stroke="${stroke}" stroke-width="1.4"></line>
          <line x1="150" y1="118" x2="150" y2="138" stroke="${stroke}" stroke-width="1.4"></line>
          <line x1="158" y1="118" x2="158" y2="138" stroke="${stroke}" stroke-width="1.4"></line>
          <line x1="166" y1="118" x2="166" y2="138" stroke="${stroke}" stroke-width="1.4"></line>
        `;
        break;

      case "collectible":
        artwork = `
          <rect x="92" y="34" width="56" height="42" rx="10" fill="${primary}" stroke="${stroke}" stroke-width="2.5"></rect>
          <rect x="102" y="48" width="36" height="13" rx="6" fill="${secondary}"></rect>
          <rect x="108" y="52" width="24" height="5" rx="2.5" fill="${accent}"></rect>
          <rect x="86" y="80" width="68" height="36" rx="6" fill="${secondary}" stroke="${stroke}" stroke-width="2.5"></rect>
          <rect x="66" y="84" width="16" height="34" rx="6" fill="${primary}" stroke="${stroke}" stroke-width="2.2"></rect>
          <rect x="158" y="84" width="16" height="34" rx="6" fill="${primary}" stroke="${stroke}" stroke-width="2.2"></rect>
          <rect x="92" y="116" width="22" height="24" rx="4" fill="${primary}" stroke="${stroke}" stroke-width="2.2"></rect>
          <rect x="126" y="116" width="22" height="24" rx="4" fill="${primary}" stroke="${stroke}" stroke-width="2.2"></rect>
        `;
        break;

      case "bag":
        artwork = `
          <path d="M56 80 C76 42 164 42 184 80" fill="none" stroke="${stroke}" stroke-width="4" stroke-linecap="round"></path>
          <rect x="52" y="72" width="136" height="64" rx="12" fill="${primary}" stroke="${stroke}" stroke-width="2.5"></rect>
          <line x1="56" y1="94" x2="184" y2="94" stroke="${accent}" stroke-width="3"></line>
          <rect x="74" y="102" width="44" height="22" rx="4" fill="${secondary}" stroke="${stroke}" stroke-width="1.8"></rect>
          <rect x="132" y="104" width="34" height="18" rx="4" fill="${secondary}" stroke="${stroke}" stroke-width="1.8"></rect>
          <rect x="110" y="64" width="20" height="16" rx="3" fill="${sole}" stroke="${stroke}" stroke-width="2"></rect>
        `;
        break;

      case "gift-set":
        artwork = `
          <rect x="58" y="66" width="124" height="72" rx="4" fill="${primary}" stroke="${stroke}" stroke-width="2.5"></rect>
          <rect x="52" y="52" width="136" height="18" rx="3" fill="${secondary}" stroke="${stroke}" stroke-width="2.5"></rect>
          <rect x="111" y="52" width="18" height="86" fill="${accent}"></rect>
          <rect x="58" y="96" width="124" height="12" fill="${accent}" opacity="0.22"></rect>
          <path d="M120 52 C104 34 86 42 96 52 Z" fill="none" stroke="${accent}" stroke-width="3" stroke-linejoin="round"></path>
          <path d="M120 52 C136 34 154 42 144 52 Z" fill="none" stroke="${accent}" stroke-width="3" stroke-linejoin="round"></path>
        `;
        break;

      case "accessory":
      default:
        artwork = `
          <path d="M74 44 H104 V102 L126 118 C132 124 128 138 116 138 H84 C74 138 74 130 74 120 Z" fill="${primary}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"></path>
          <line x1="74" y1="60" x2="104" y2="60" stroke="${accent}" stroke-width="4"></line>
          <line x1="74" y1="68" x2="104" y2="68" stroke="${secondary}" stroke-width="2.5"></line>
          <path d="M124 44 H154 V102 L176 118 C182 124 178 138 166 138 H134 C124 138 124 130 124 120 Z" fill="${secondary}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"></path>
          <line x1="124" y1="60" x2="154" y2="60" stroke="${accent}" stroke-width="4"></line>
          <line x1="124" y1="68" x2="154" y2="68" stroke="${primary}" stroke-width="2.5"></line>
        `;
        break;
    }

    return `<svg viewBox="0 0 240 180" role="img" aria-label="${escapeHTML(product.name)} illustration">${gridBg}${artwork}</svg>`;
  }

  /* ------------------------------------------------------------------------
     Filtering & Sorting
     ------------------------------------------------------------------------ */

  function matchesPriceRange(price, range) {
    if (!range || range === "all") return true;
    const [minStr, maxStr] = range.split("-");
    const min = Number(minStr);
    const max = Number(maxStr);
    return price >= min && price <= max;
  }

  function getFilteredProducts() {
    const q = state.query.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      if (state.category === "Instant Ship") {
        if (!product.instantShip) return false;
      } else if (state.category === "Deals") {
        if (product.badge !== "Deal") return false;
      } else if (state.category !== "All") {
        if (product.category !== state.category) return false;
      }

      if (state.size && !product.sizes.includes(state.size)) {
        return false;
      }

      if (!matchesPriceRange(product.price, state.priceRange)) {
        return false;
      }

      if (state.inStockOnly && !product.inStock) {
        return false;
      }

      if (q) {
        const haystack = [
          product.name,
          product.category,
          product.colorway,
          product.description,
          product.badge || "",
          product.instantShip ? "instant ship" : "",
          ...product.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...filtered];
    if (state.sort === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (state.sort === "newest") {
      sorted.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
    } else {
      sorted.sort((a, b) => a.featuredRank - b.featuredRank);
    }

    return sorted;
  }

  /* ------------------------------------------------------------------------
     Render Functions
     ------------------------------------------------------------------------ */

  function renderCatalog() {
    const items = getFilteredProducts();
    const total = PRODUCTS.length;

    el.resultCount.textContent =
      items.length === 1
        ? `Showing 1 of ${total} products`
        : `Showing ${items.length} of ${total} products`;

    el.searchClearBtn.hidden = state.query.length === 0;

    syncControlsToState();
    renderActiveFilterPills();

    if (items.length === 0) {
      el.productGrid.innerHTML = "";
      el.productGrid.hidden = true;
      el.emptyState.hidden = false;
      return;
    }

    el.productGrid.hidden = false;
    el.emptyState.hidden = true;

    const fragment = document.createDocumentFragment();

    for (const product of items) {
      const wished = wishlist.includes(product.id);
      const card = document.createElement("article");
      card.className = "product-card";
      card.dataset.productId = product.id;

      const dispatchLabel = !product.inStock
        ? `<span class="card-dispatch card-dispatch--waitlist">Pre-order</span>`
        : product.instantShip
          ? `<span class="card-dispatch">Instant</span>`
          : "";

      const compareHtml = product.compareAtPrice
        ? `<span class="card-compare">${formatINR(product.compareAtPrice)}</span>`
        : "";

      const badgeHtml = product.badge
        ? `<span class="card-badge ${getBadgeClass(product.badge)}">${escapeHTML(product.badge)}</span>`
        : "";

      card.innerHTML = `
        <div class="card-stage">
          ${badgeHtml}
          <button
            type="button"
            class="wishlist-btn"
            data-action="toggle-wish"
            data-id="${escapeHTML(product.id)}"
            aria-label="${wished ? "Remove from wishlist" : "Save to wishlist"}: ${escapeHTML(product.name)}"
            aria-pressed="${wished ? "true" : "false"}"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <button
            type="button"
            class="card-art-trigger"
            data-action="quick-view"
            data-id="${escapeHTML(product.id)}"
            aria-label="Quick view ${escapeHTML(product.name)}"
          >
            ${renderProductArt(product)}
          </button>
        </div>

        <div class="card-body">
          <div class="card-meta-row">
            <span class="card-category">${escapeHTML(product.category)}</span>
            ${dispatchLabel}
          </div>
          <h2 class="card-title">${escapeHTML(product.name)}</h2>
          <div class="card-price-row">
            <span class="card-price">${formatINR(product.price)}</span>
            ${compareHtml}
          </div>
          <div class="card-sizes-preview">${escapeHTML(product.sizes.join(" · "))}</div>
          <div class="card-actions">
            <button
              type="button"
              class="quick-view-btn"
              data-action="quick-view"
              data-id="${escapeHTML(product.id)}"
            >
              Quick View
            </button>
          </div>
        </div>
      `;

      fragment.appendChild(card);
    }

    el.productGrid.innerHTML = "";
    el.productGrid.appendChild(fragment);
  }

  function syncControlsToState() {
    el.searchInput.value = state.query;
    el.filterCategory.value = state.category;
    el.filterPrice.value = state.priceRange;
    el.filterAvailability.checked = state.inStockOnly;
    el.sortSelect.value = state.sort;

    for (const btn of el.categoryNavList.querySelectorAll(".cat-link")) {
      const active = btn.dataset.category === state.category;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    }

    for (const btn of el.sizeFilterButtons.querySelectorAll(".size-btn")) {
      const active = btn.dataset.size === state.size;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function renderActiveFilterPills() {
    const pills = [];
    if (state.query.trim()) {
      pills.push({ key: "query", label: `Search: "${state.query.trim()}"` });
    }
    if (state.category !== "All") {
      pills.push({ key: "category", label: `Category: ${state.category}` });
    }
    if (state.size) {
      pills.push({ key: "size", label: `Size: ${state.size}` });
    }
    if (state.priceRange !== "all") {
      const opt = el.filterPrice.querySelector(`option[value="${state.priceRange}"]`);
      pills.push({ key: "priceRange", label: `Price: ${opt ? opt.textContent : state.priceRange}` });
    }
    if (state.inStockOnly) {
      pills.push({ key: "inStockOnly", label: "In stock only" });
    }

    if (pills.length === 0) {
      el.activeFilters.innerHTML = "";
      el.activeFilters.hidden = true;
      return;
    }

    el.activeFilters.hidden = false;
    el.activeFilters.innerHTML = pills
      .map(
        (pill) => `
          <button type="button" class="active-filter-pill" data-remove-filter="${pill.key}">
            ${escapeHTML(pill.label)} <span aria-hidden="true">&times;</span>
          </button>
        `
      )
      .join("");
  }

  function clearAllFilters() {
    state = { ...DEFAULT_STATE };
    renderCatalog();
  }

  /* ------------------------------------------------------------------------
     Wishlist & Header Badges
     ------------------------------------------------------------------------ */

  function updateBadges() {
    const totalCartQty = cart.reduce((sum, entry) => sum + entry.qty, 0);
    el.cartCountBadge.textContent = String(totalCartQty);
    el.cartCountBadge.dataset.count = String(totalCartQty);

    const wishCount = wishlist.length;
    el.wishlistHeaderBadge.textContent = String(wishCount);
    el.wishlistHeaderBadge.hidden = wishCount === 0;
  }

  function toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const idx = wishlist.indexOf(productId);
    if (idx === -1) {
      wishlist.push(productId);
      showToast(`Saved "${product.name}" to wishlist.`);
    } else {
      wishlist.splice(idx, 1);
      showToast(`Removed "${product.name}" from wishlist.`);
    }

    saveStorage(STORAGE_KEYS.wishlist, wishlist);
    updateBadges();
    renderCatalog();

    if (activeQuickViewId === productId && el.qvModal.open) {
      const wished = wishlist.includes(productId);
      el.qvWishBtn.setAttribute("aria-pressed", wished ? "true" : "false");
    }

    if (el.accountModal.open) {
      renderAccountModal();
    }
  }

  /* ------------------------------------------------------------------------
     Quick View Modal
     ------------------------------------------------------------------------ */

  function openQuickView(productId) {
    const product = getProductById(productId);
    if (!product) return;

    activeQuickViewId = product.id;
    activeQuickViewSize =
      state.size && product.sizes.includes(state.size) ? state.size : product.sizes[0];
    activeQuickViewQty = 1;

    el.qvArt.innerHTML = renderProductArt(product);

    if (product.badge) {
      el.qvBadge.hidden = false;
      el.qvBadge.className = `qv-badge ${getBadgeClass(product.badge)}`;
      el.qvBadge.textContent = product.badge;
    } else {
      el.qvBadge.hidden = true;
    }

    el.qvMeta.textContent = `${product.category} · ${product.colorway}`;
    el.qvTitle.textContent = product.name;
    el.qvPrice.textContent = formatINR(product.price);

    if (product.compareAtPrice) {
      el.qvCompare.hidden = false;
      el.qvCompare.textContent = formatINR(product.compareAtPrice);
    } else {
      el.qvCompare.hidden = true;
    }

    el.qvStockPill.textContent = product.inStock ? product.dispatch : "Restock Pre-Order";
    el.qvStockPill.className = product.inStock
      ? "qv-stock-pill"
      : "qv-stock-pill qv-stock-pill--out";

    el.qvDescription.textContent = product.description;

    el.qvSpecs.innerHTML = `
      <div class="qv-spec-item">
        <span class="qv-spec-label">Construction</span>
        <span class="qv-spec-value">${escapeHTML(product.material)}</span>
      </div>
      <div class="qv-spec-item">
        <span class="qv-spec-label">Dispatch</span>
        <span class="qv-spec-value">${escapeHTML(product.dispatch)}</span>
      </div>
    `;

    renderQuickViewSizes(product);
    el.qvQtyValue.textContent = String(activeQuickViewQty);

    const wished = wishlist.includes(product.id);
    el.qvWishBtn.setAttribute("aria-pressed", wished ? "true" : "false");

    if (!el.qvModal.open) {
      el.qvModal.showModal();
    }
  }

  function renderQuickViewSizes(product) {
    el.qvSelectedSizeLabel.textContent = activeQuickViewSize;
    el.qvSizes.innerHTML = product.sizes
      .map(
        (size) => `
          <button
            type="button"
            class="qv-size-btn"
            role="radio"
            data-qv-size="${escapeHTML(size)}"
            aria-checked="${size === activeQuickViewSize ? "true" : "false"}"
          >
            ${escapeHTML(size)}
          </button>
        `
      )
      .join("");
  }

  function addToCart(productId, size, qty) {
    const product = getProductById(productId);
    if (!product || !size) return;

    const existing = cart.find((item) => item.id === productId && item.size === size);
    if (existing) {
      existing.qty = Math.min(20, existing.qty + qty);
    } else {
      cart.push({ id: productId, size, qty });
    }

    saveStorage(STORAGE_KEYS.cart, cart);
    updateBadges();
    renderCartDrawer();

    showToast(`Added ${qty} × ${product.name} (${size}) to bag.`, true);
  }

  /* ------------------------------------------------------------------------
     Cart Drawer
     ------------------------------------------------------------------------ */

  function renderCartDrawer() {
    // Filter out any stale IDs if catalog changed
    cart = cart.filter((entry) => Boolean(getProductById(entry.id)));

    const totalItems = cart.reduce((sum, entry) => sum + entry.qty, 0);
    const subtotal = cart.reduce((sum, entry) => {
      const p = getProductById(entry.id);
      return sum + (p ? p.price * entry.qty : 0);
    }, 0);

    el.cartSubtitle.textContent = totalItems === 1 ? "1 item" : `${totalItems} items`;
    el.cartCheckoutStatus.hidden = true;

    if (cart.length === 0) {
      el.cartEmpty.hidden = false;
      el.cartItems.hidden = true;
      el.cartFooter.hidden = true;
      el.cartItems.innerHTML = "";
      return;
    }

    el.cartEmpty.hidden = true;
    el.cartItems.hidden = false;
    el.cartFooter.hidden = false;

    const freeShipThreshold = 10000;
    if (subtotal >= freeShipThreshold) {
      el.cartShippingNote.textContent = "Unlocked: Complimentary express dispatch on this order.";
    } else {
      el.cartShippingNote.textContent = `Add ${formatINR(freeShipThreshold - subtotal)} more for complimentary express dispatch.`;
    }

    el.cartSubtotal.textContent = formatINR(subtotal);

    el.cartItems.innerHTML = cart
      .map((entry) => {
        const product = getProductById(entry.id);
        const lineTotal = product.price * entry.qty;
        return `
          <li class="cart-item" data-cart-id="${escapeHTML(entry.id)}" data-cart-size="${escapeHTML(entry.size)}">
            <div class="cart-item-thumb">${renderProductArt(product)}</div>
            <div class="cart-item-info">
              <div class="cart-item-top">
                <p class="cart-item-name">${escapeHTML(product.name)}</p>
                <span class="cart-item-line-price">${formatINR(lineTotal)}</span>
              </div>
              <div class="cart-item-meta">Size: ${escapeHTML(entry.size)} &middot; ${formatINR(product.price)} each</div>
              <div class="cart-item-controls">
                <div class="cart-qty-mini" aria-label="Quantity for ${escapeHTML(product.name)}">
                  <button type="button" data-cart-action="dec" aria-label="Decrease quantity">&minus;</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-cart-action="inc" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="cart-remove-btn" data-cart-action="remove">Remove</button>
              </div>
            </div>
          </li>
        `;
      })
      .join("");
  }

  function openCartDrawer() {
    renderCartDrawer();
    if (!el.cartDrawer.open) {
      el.cartDrawer.showModal();
    }
  }

  function updateCartItemQty(id, size, delta) {
    const idx = cart.findIndex((item) => item.id === id && item.size === size);
    if (idx === -1) return;

    const nextQty = cart[idx].qty + delta;
    if (nextQty <= 0) {
      cart.splice(idx, 1);
    } else {
      cart[idx].qty = Math.min(20, nextQty);
    }

    saveStorage(STORAGE_KEYS.cart, cart);
    updateBadges();
    renderCartDrawer();
  }

  function removeCartItem(id, size) {
    cart = cart.filter((item) => !(item.id === id && item.size === size));
    saveStorage(STORAGE_KEYS.cart, cart);
    updateBadges();
    renderCartDrawer();
  }

  /* ------------------------------------------------------------------------
     Account Modal
     ------------------------------------------------------------------------ */

  function renderAccountModal() {
    const totalCartQty = cart.reduce((sum, entry) => sum + entry.qty, 0);
    el.accountWishCount.textContent = String(wishlist.length);
    el.accountCartCount.textContent = String(totalCartQty);

    const savedProducts = wishlist
      .map((id) => getProductById(id))
      .filter(Boolean);

    if (savedProducts.length === 0) {
      el.accountWishlistList.innerHTML =
        '<p class="account-empty-copy">No saved items yet. Click the heart button on any product card to save it locally.</p>';
      return;
    }

    el.accountWishlistList.innerHTML = savedProducts
      .map(
        (product) => `
          <div class="account-wish-item">
            <div>
              <strong>${escapeHTML(product.name)}</strong>
              <div class="cart-item-meta">${formatINR(product.price)}</div>
            </div>
            <div class="account-wish-actions">
              <button type="button" class="mini-link-btn" data-account-qv="${escapeHTML(product.id)}">View</button>
              <button type="button" class="mini-link-btn" data-account-unwish="${escapeHTML(product.id)}">Remove</button>
            </div>
          </div>
        `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */

  function showToast(message, showBagAction = false) {
    el.toastText.textContent = message;
    el.toastActionBtn.hidden = !showBagAction;
    el.toast.hidden = false;

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      el.toast.hidden = true;
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Dialog Light-Dismiss Fallback (for browsers without closedby="any")
     ------------------------------------------------------------------------ */

  function setupDialogLightDismissFallback() {
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event, dialog) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (event) => {
        pressedOutside = isOutside(event, dialog);
      });
      dialog.addEventListener("pointerup", (event) => {
        if (pressedOutside && isOutside(event, dialog)) {
          dialog.close();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Event Binding
     ------------------------------------------------------------------------ */

  function bindEvents() {
    // Header controls
    el.headerSearchBtn.addEventListener("click", () => {
      el.searchInput.focus();
      el.searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    el.brandLogo.addEventListener("click", (event) => {
      event.preventDefault();
      clearAllFilters();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    el.cartOpenBtn.addEventListener("click", openCartDrawer);

    el.accountBtn.addEventListener("click", () => {
      renderAccountModal();
      if (!el.accountModal.open) {
        el.accountModal.showModal();
      }
    });

    // Category nav bar
    el.categoryNavList.addEventListener("click", (event) => {
      const btn = event.target.closest(".cat-link");
      if (!btn) return;
      const picked = btn.dataset.category;
      state.category = state.category === picked ? "All" : picked;
      renderCatalog();
    });

    // Search form & live input
    el.searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
    });

    el.searchInput.addEventListener("input", () => {
      state.query = el.searchInput.value;
      renderCatalog();
    });

    el.searchClearBtn.addEventListener("click", () => {
      state.query = "";
      renderCatalog();
      el.searchInput.focus();
    });

    // Popular search buttons
    el.popularSearchChips.addEventListener("click", (event) => {
      const chip = event.target.closest(".popular-chip");
      if (!chip) return;
      if (chip.dataset.categoryShortcut) {
        state.category = chip.dataset.categoryShortcut;
        state.query = "";
      } else if (chip.dataset.query) {
        state.query = chip.dataset.query;
      }
      renderCatalog();
    });

    // Sort & Filter controls
    el.sortSelect.addEventListener("change", () => {
      state.sort = el.sortSelect.value;
      renderCatalog();
    });

    el.filterCategory.addEventListener("change", () => {
      state.category = el.filterCategory.value;
      renderCatalog();
    });

    el.filterPrice.addEventListener("change", () => {
      state.priceRange = el.filterPrice.value;
      renderCatalog();
    });

    el.sizeFilterButtons.addEventListener("click", (event) => {
      const btn = event.target.closest(".size-btn");
      if (!btn) return;
      const picked = btn.dataset.size;
      state.size = state.size === picked ? "" : picked;
      renderCatalog();
    });

    el.filterAvailability.addEventListener("change", () => {
      state.inStockOnly = el.filterAvailability.checked;
      renderCatalog();
    });

    el.clearFiltersBtn.addEventListener("click", clearAllFilters);
    el.emptyResetBtn.addEventListener("click", clearAllFilters);

    // Removable active filter pills
    el.activeFilters.addEventListener("click", (event) => {
      const pill = event.target.closest(".active-filter-pill");
      if (!pill) return;
      const key = pill.dataset.removeFilter;
      if (key in DEFAULT_STATE) {
        state[key] = DEFAULT_STATE[key];
        renderCatalog();
      }
    });

    // Product Grid delegation (Quick View + Wishlist)
    el.productGrid.addEventListener("click", (event) => {
      const actionEl = event.target.closest("[data-action]");
      if (!actionEl) return;
      const action = actionEl.dataset.action;
      const id = actionEl.dataset.id;
      if (action === "quick-view") {
        openQuickView(id);
      } else if (action === "toggle-wish") {
        toggleWishlist(id);
      }
    });

    // Quick View controls
    el.qvCloseBtn.addEventListener("click", () => el.qvModal.close());

    el.qvSizes.addEventListener("click", (event) => {
      const btn = event.target.closest(".qv-size-btn");
      if (!btn) return;
      activeQuickViewSize = btn.dataset.qvSize;
      const product = getProductById(activeQuickViewId);
      if (product) renderQuickViewSizes(product);
    });

    el.qvQtyDec.addEventListener("click", () => {
      activeQuickViewQty = Math.max(1, activeQuickViewQty - 1);
      el.qvQtyValue.textContent = String(activeQuickViewQty);
    });

    el.qvQtyInc.addEventListener("click", () => {
      activeQuickViewQty = Math.min(10, activeQuickViewQty + 1);
      el.qvQtyValue.textContent = String(activeQuickViewQty);
    });

    el.qvAddBtn.addEventListener("click", () => {
      if (!activeQuickViewId || !activeQuickViewSize) return;
      addToCart(activeQuickViewId, activeQuickViewSize, activeQuickViewQty);
      el.qvModal.close();
    });

    el.qvWishBtn.addEventListener("click", () => {
      if (activeQuickViewId) toggleWishlist(activeQuickViewId);
    });

    // Cart Drawer controls
    el.cartCloseBtn.addEventListener("click", () => el.cartDrawer.close());
    el.cartBrowseBtn.addEventListener("click", () => el.cartDrawer.close());

    el.cartItems.addEventListener("click", (event) => {
      const actionBtn = event.target.closest("[data-cart-action]");
      if (!actionBtn) return;
      const row = actionBtn.closest(".cart-item");
      if (!row) return;
      const id = row.dataset.cartId;
      const size = row.dataset.cartSize;
      const action = actionBtn.dataset.cartAction;

      if (action === "inc") {
        updateCartItemQty(id, size, 1);
      } else if (action === "dec") {
        updateCartItemQty(id, size, -1);
      } else if (action === "remove") {
        removeCartItem(id, size);
      }
    });

    el.cartClearBtn.addEventListener("click", () => {
      cart = [];
      saveStorage(STORAGE_KEYS.cart, cart);
      updateBadges();
      renderCartDrawer();
      showToast("Cleared shopping bag.");
    });

    el.cartCheckoutBtn.addEventListener("click", () => {
      el.cartCheckoutStatus.textContent =
        "Demo storefront checkout — connect this button to your payment or order endpoint.";
      el.cartCheckoutStatus.hidden = false;
    });

    // Account modal controls
    el.accountCloseBtn.addEventListener("click", () => el.accountModal.close());

    el.accountWishlistList.addEventListener("click", (event) => {
      const viewBtn = event.target.closest("[data-account-qv]");
      if (viewBtn) {
        const id = viewBtn.dataset.accountQv;
        el.accountModal.close();
        openQuickView(id);
        return;
      }
      const removeBtn = event.target.closest("[data-account-unwish]");
      if (removeBtn) {
        toggleWishlist(removeBtn.dataset.accountUnwish);
      }
    });

    // Toast "View Bag" shortcut
    el.toastActionBtn.addEventListener("click", () => {
      el.toast.hidden = true;
      openCartDrawer();
    });

    // Footer placeholder links
    document.querySelector(".site-footer").addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (!link) return;
      event.preventDefault();

      if (link.dataset.footerCategory) {
        state.category = link.dataset.footerCategory;
        state.query = "";
        renderCatalog();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (link.dataset.footerQuery) {
        state.category = "All";
        state.query = link.dataset.footerQuery;
        renderCatalog();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        showToast(`${link.textContent.trim()} — placeholder footer link.`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */

  setupDialogLightDismissFallback();
  bindEvents();
  updateBadges();
  renderCatalog();
  renderCartDrawer();
})();
