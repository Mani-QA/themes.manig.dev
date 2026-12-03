(function () {
  "use strict";

  const THEME_STORAGE_KEY = "og-shelf-theme-v1";

  const BRANDS = {
    "trellis-cloud": {
      name: "Trellis Cloud",
      slug: "trellis-cloud",
      domain: "trellis.example",
      initials: "TC",
      markBg: "#111827",
      markAccent: "#ff5a1f",
    },
    "marrow-studio": {
      name: "Marrow Studio",
      slug: "marrow-studio",
      domain: "marrowstudio.example",
      initials: "MS",
      markBg: "#292524",
      markAccent: "#e7b98a",
    },
    "kestrel-ledger": {
      name: "Kestrel Ledger",
      slug: "kestrel-ledger",
      domain: "kestrelledger.example",
      initials: "KL",
      markBg: "#0d2b24",
      markAccent: "#34d399",
    },
    "sonder-audio": {
      name: "Sonder Audio",
      slug: "sonder-audio",
      domain: "sonderaudio.example",
      initials: "SA",
      markBg: "#1e1b4b",
      markAccent: "#818cf8",
    },
    "kiln-press": {
      name: "Kiln Press",
      slug: "kiln-press",
      domain: "kilnpress.example",
      initials: "KP",
      markBg: "#3d1e14",
      markAccent: "#fb923c",
    },
    "bramble-bio": {
      name: "Bramble Bio",
      slug: "bramble-bio",
      domain: "bramblebio.example",
      initials: "BB",
      markBg: "#0f2940",
      markAccent: "#38bdf8",
    },
    "loomwork-spatial": {
      name: "Loomwork Spatial",
      slug: "loomwork-spatial",
      domain: "loomwork.example",
      initials: "LS",
      markBg: "#18181b",
      markAccent: "#f43f5e",
    },
    "vespera-commerce": {
      name: "Vespera Commerce",
      slug: "vespera-commerce",
      domain: "vespera.example",
      initials: "VC",
      markBg: "#26221b",
      markAccent: "#eab308",
    },
  };

  const CARDS = [
    {
      id: "trellis-edge-runtime",
      brand: "Trellis Cloud",
      brandSlug: "trellis-cloud",
      title: "Zero-Cold-Start Edge Compute",
      path: "/",
      category: "Developer Tools",
      pageType: "Home",
      media: "image",
      format: "PNG",
      dimensions: "1200 × 630",
      size: "148 KB",
      date: "2026-12-01",
      featuredRank: 1,
      duration: null,
      scene: "terminal-grid",
      kicker: "EDGE RUNTIME v4",
      seed: { bg: "#0d0f12", fg: "#f8fafc", muted: "#94a3b8", accent: "#ff5a1f", surface: "#171b22", variant: 1 },
    },
    {
      id: "marrow-type-system",
      brand: "Marrow Studio",
      brandSlug: "marrow-studio",
      title: "Identity Systems for Independent Labs",
      path: "/",
      category: "Design",
      pageType: "Home",
      media: "image",
      format: "WEBP",
      dimensions: "1200 × 630",
      size: "112 KB",
      date: "2026-11-30",
      featuredRank: 2,
      duration: null,
      scene: "swiss-editorial",
      kicker: "STUDIO INDEX 2026",
      seed: { bg: "#f6f2eb", fg: "#181614", muted: "#6b655c", accent: "#ff5a1f", surface: "#ebe4d8", variant: 1 },
    },
    {
      id: "sonder-spatial-reel",
      brand: "Sonder Audio",
      brandSlug: "sonder-audio",
      title: "Acoustic Field Mastering in the Browser",
      path: "/launch/field-engine",
      category: "Media",
      pageType: "Launch",
      media: "video",
      format: "MP4",
      dimensions: "1280 × 720",
      size: "2.4 MB",
      date: "2026-11-29",
      featuredRank: 3,
      duration: "0:14",
      scene: "waveform-studio",
      kicker: "MOTION PREVIEW",
      seed: { bg: "#121126", fg: "#f3f4ff", muted: "#9ea2cc", accent: "#818cf8", surface: "#1d1b3d", variant: 1 },
    },
    {
      id: "kestrel-treasury-home",
      brand: "Kestrel Ledger",
      brandSlug: "kestrel-ledger",
      title: "Multi-Entity Treasury Without Spreadsheets",
      path: "/",
      category: "Finance",
      pageType: "Home",
      media: "image",
      format: "PNG",
      dimensions: "1200 × 630",
      size: "164 KB",
      date: "2026-11-27",
      featuredRank: 4,
      duration: null,
      scene: "metric-sheet",
      kicker: "TREASURY OS",
      seed: { bg: "#f8fbf9", fg: "#0e221b", muted: "#587066", accent: "#059669", surface: "#eaf3ee", variant: 1 },
    },
    {
      id: "loomwork-canvas-launch",
      brand: "Loomwork Spatial",
      brandSlug: "loomwork-spatial",
      title: "Introducing Spatial Scene Graph 2.0",
      path: "/launch/scene-graph-2",
      category: "AI & Compute",
      pageType: "Launch",
      media: "video",
      format: "MP4",
      dimensions: "1600 × 900",
      size: "3.1 MB",
      date: "2026-11-26",
      featuredRank: 5,
      duration: "0:22",
      scene: "blueprint-spec",
      kicker: "SPATIAL ENGINE",
      seed: { bg: "#111215", fg: "#fafafa", muted: "#9ca3af", accent: "#f43f5e", surface: "#1b1d22", variant: 1 },
    },
    {
      id: "kiln-press-issue-14",
      brand: "Kiln Press",
      brandSlug: "kiln-press",
      title: "Issue 14: Materiality in Quiet Software",
      path: "/issues/14-materiality",
      category: "Editorial",
      pageType: "Article",
      media: "image",
      format: "AVIF",
      dimensions: "1200 × 630",
      size: "94 KB",
      date: "2026-11-24",
      featuredRank: 6,
      duration: null,
      scene: "split-magazine",
      kicker: "QUARTERLY ESSAY",
      seed: { bg: "#fcfaf7", fg: "#1f140f", muted: "#7c5e52", accent: "#ea580c", surface: "#3d1e14", variant: 1 },
    },
    {
      id: "vespera-checkout-home",
      brand: "Vespera Commerce",
      brandSlug: "vespera-commerce",
      title: "Composable Storefronts Built for Speed",
      path: "/",
      category: "Finance",
      pageType: "Home",
      media: "image",
      format: "PNG",
      dimensions: "1200 × 630",
      size: "138 KB",
      date: "2026-11-21",
      featuredRank: 7,
      duration: null,
      scene: "mesh-poster",
      kicker: "COMMERCE CORE",
      seed: { bg: "#171512", fg: "#fefce8", muted: "#bdb49c", accent: "#eab308", surface: "#2b251c", variant: 1 },
    },
    {
      id: "bramble-protein-atlas",
      brand: "Bramble Bio",
      brandSlug: "bramble-bio",
      title: "Open Folding Atlas for Enzyme Design",
      path: "/research/folding-atlas",
      category: "AI & Compute",
      pageType: "Article",
      media: "image",
      format: "WEBP",
      dimensions: "1200 × 630",
      size: "126 KB",
      date: "2026-11-19",
      featuredRank: 8,
      duration: null,
      scene: "blueprint-spec",
      kicker: "RESEARCH PAPER",
      seed: { bg: "#f2f8fc", fg: "#0b2236", muted: "#4c6d87", accent: "#0284c7", surface: "#dcecf7", variant: 2 },
    },
    {
      id: "trellis-changelog-nov",
      brand: "Trellis Cloud",
      brandSlug: "trellis-cloud",
      title: "Regional KV Snapshots & Instant Rollbacks",
      path: "/changelog/2026-11",
      category: "Developer Tools",
      pageType: "Changelog",
      media: "image",
      format: "PNG",
      dimensions: "1200 × 630",
      size: "131 KB",
      date: "2026-11-17",
      featuredRank: 9,
      duration: null,
      scene: "changelog-stack",
      kicker: "RELEASE v4.8",
      seed: { bg: "#f9f9fb", fg: "#111318", muted: "#686e7a", accent: "#ff5a1f", surface: "#ffffff", variant: 1 },
    },
    {
      id: "marrow-case-nordic",
      brand: "Marrow Studio",
      brandSlug: "marrow-studio",
      title: "Visual Architecture for Harborkeep Audio",
      path: "/work/harborkeep",
      category: "Design",
      pageType: "Article",
      media: "video",
      format: "MP4",
      dimensions: "1280 × 720",
      size: "1.9 MB",
      date: "2026-11-14",
      featuredRank: 10,
      duration: "0:09",
      scene: "split-magazine",
      kicker: "CASE STUDY",
      seed: { bg: "#1c1917", fg: "#faf5ef", muted: "#a8a29e", accent: "#e7b98a", surface: "#2e2925", variant: 2 },
    },
    {
      id: "kestrel-pricing-plans",
      brand: "Kestrel Ledger",
      brandSlug: "kestrel-ledger",
      title: "Transparent Pricing for Growing Finance Teams",
      path: "/pricing",
      category: "Finance",
      pageType: "Pricing",
      media: "image",
      format: "PNG",
      dimensions: "1200 × 630",
      size: "118 KB",
      date: "2026-11-12",
      featuredRank: 11,
      duration: null,
      scene: "metric-sheet",
      kicker: "PLANS & LIMITS",
      seed: { bg: "#0d1f1a", fg: "#ecfdf5", muted: "#86b5a5", accent: "#34d399", surface: "#15322a", variant: 2 },
    },
    {
      id: "sonder-stems-home",
      brand: "Sonder Audio",
      brandSlug: "sonder-audio",
      title: "Studio-Grade Stems, Zero Local Plugins",
      path: "/",
      category: "Media",
      pageType: "Home",
      media: "image",
      format: "AVIF",
      dimensions: "1200 × 630",
      size: "105 KB",
      date: "2026-11-09",
      featuredRank: 12,
      duration: null,
      scene: "mesh-poster",
      kicker: "SONDER STUDIO",
      seed: { bg: "#f4f3ff", fg: "#1b1842", muted: "#605c94", accent: "#6366f1", surface: "#e5e3ff", variant: 2 },
    },
    {
      id: "loomwork-sdk-docs",
      brand: "Loomwork Spatial",
      brandSlug: "loomwork-spatial",
      title: "Shader Graph & WebGPU Pipeline Reference",
      path: "/docs/shader-pipeline",
      category: "Developer Tools",
      pageType: "Docs",
      media: "image",
      format: "PNG",
      dimensions: "1200 × 630",
      size: "141 KB",
      date: "2026-11-05",
      featuredRank: 13,
      duration: null,
      scene: "terminal-grid",
      kicker: "DOCUMENTATION",
      seed: { bg: "#141418", fg: "#f4f4f6", muted: "#9294a0", accent: "#f43f5e", surface: "#1e1e26", variant: 2 },
    },
    {
      id: "kiln-press-home",
      brand: "Kiln Press",
      brandSlug: "kiln-press",
      title: "Independent Essays on Tools, Craft, and Print",
      path: "/",
      category: "Editorial",
      pageType: "Home",
      media: "image",
      format: "WEBP",
      dimensions: "1200 × 630",
      size: "98 KB",
      date: "2026-11-02",
      featuredRank: 14,
      duration: null,
      scene: "swiss-editorial",
      kicker: "KILN PRESS",
      seed: { bg: "#fff8f3", fg: "#28140c", muted: "#866252", accent: "#ea580c", surface: "#f7e6da", variant: 2 },
    },
    {
      id: "bramble-assay-launch",
      brand: "Bramble Bio",
      brandSlug: "bramble-bio",
      title: "Automated Assay Telemetry in Real Time",
      path: "/launch/telemetry",
      category: "AI & Compute",
      pageType: "Launch",
      media: "video",
      format: "WEBM",
      dimensions: "1280 × 720",
      size: "2.1 MB",
      date: "2026-10-29",
      featuredRank: 15,
      duration: "0:18",
      scene: "waveform-studio",
      kicker: "LIVE TELEMETRY",
      seed: { bg: "#091b2a", fg: "#e0f2fe", muted: "#7fb2d3", accent: "#38bdf8", surface: "#102d44", variant: 2 },
    },
    {
      id: "vespera-pricing-tiers",
      brand: "Vespera Commerce",
      brandSlug: "vespera-commerce",
      title: "Predictable Volume Pricing for Global Shops",
      path: "/pricing",
      category: "Finance",
      pageType: "Pricing",
      media: "image",
      format: "PNG",
      dimensions: "1200 × 630",
      size: "122 KB",
      date: "2026-10-25",
      featuredRank: 16,
      duration: null,
      scene: "swiss-editorial",
      kicker: "PRICING 2026",
      seed: { bg: "#faf8f1", fg: "#1c1914", muted: "#756e61", accent: "#ca8a04", surface: "#ede7d5", variant: 3 },
    },
    {
      id: "trellis-routing-docs",
      brand: "Trellis Cloud",
      brandSlug: "trellis-cloud",
      title: "Declarative Routing & Custom Middleware Guide",
      path: "/docs/middleware",
      category: "Developer Tools",
      pageType: "Docs",
      media: "image",
      format: "WEBP",
      dimensions: "1200 × 630",
      size: "109 KB",
      date: "2026-10-21",
      featuredRank: 17,
      duration: null,
      scene: "blueprint-spec",
      kicker: "DOCS · ROUTING",
      seed: { bg: "#ffffff", fg: "#0e1116", muted: "#646d7a", accent: "#ff5a1f", surface: "#f3f4f6", variant: 3 },
    },
    {
      id: "marrow-grid-journal",
      brand: "Marrow Studio",
      brandSlug: "marrow-studio",
      title: "Notes on Optical Balance in Micro-Typography",
      path: "/journal/optical-balance",
      category: "Design",
      pageType: "Article",
      media: "image",
      format: "PNG",
      dimensions: "1200 × 630",
      size: "119 KB",
      date: "2026-10-18",
      featuredRank: 18,
      duration: null,
      scene: "mesh-poster",
      kicker: "DESIGN JOURNAL",
      seed: { bg: "#f9f6f1", fg: "#1f1b18", muted: "#786e65", accent: "#d97706", surface: "#ede5da", variant: 3 },
    },
    {
      id: "sonder-tape-reel",
      brand: "Sonder Audio",
      brandSlug: "sonder-audio",
      title: "Analog Saturation Curves Explained Visually",
      path: "/journal/tape-curves",
      category: "Media",
      pageType: "Article",
      media: "video",
      format: "MP4",
      dimensions: "1280 × 720",
      size: "2.7 MB",
      date: "2026-10-14",
      featuredRank: 19,
      duration: "0:15",
      scene: "waveform-studio",
      kicker: "AUDIO GUIDE",
      seed: { bg: "#181426", fg: "#f5f3ff", muted: "#a79ec7", accent: "#c084fc", surface: "#251f3b", variant: 3 },
    },
    {
      id: "kestrel-api-docs",
      brand: "Kestrel Ledger",
      brandSlug: "kestrel-ledger",
      title: "Idempotent Ledger Transfers API Reference",
      path: "/docs/transfers-api",
      category: "Developer Tools",
      pageType: "Docs",
      media: "image",
      format: "PNG",
      dimensions: "1200 × 630",
      size: "136 KB",
      date: "2026-10-09",
      featuredRank: 20,
      duration: null,
      scene: "terminal-grid",
      kicker: "API REFERENCE",
      seed: { bg: "#091915", fg: "#ecfdf5", muted: "#7db09e", accent: "#10b981", surface: "#112822", variant: 3 },
    },
    {
      id: "kiln-archive-editions",
      brand: "Kiln Press",
      brandSlug: "kiln-press",
      title: "Complete Print & Digital Backlist (2022–2026)",
      path: "/archive",
      category: "Editorial",
      pageType: "Changelog",
      media: "image",
      format: "AVIF",
      dimensions: "1200 × 630",
      size: "88 KB",
      date: "2026-10-04",
      featuredRank: 21,
      duration: null,
      scene: "changelog-stack",
      kicker: "CATALOGUE INDEX",
      seed: { bg: "#1c1310", fg: "#fdf4ee", muted: "#b59689", accent: "#fb923c", surface: "#2a1c17", variant: 2 },
    },
    {
      id: "loomwork-release-v23",
      brand: "Loomwork Spatial",
      brandSlug: "loomwork-spatial",
      title: "Release 2.3: Real-Time Lighting & Mesh Compression",
      path: "/changelog/v2-3",
      category: "AI & Compute",
      pageType: "Changelog",
      media: "video",
      format: "MP4",
      dimensions: "1600 × 900",
      size: "3.4 MB",
      date: "2026-09-28",
      featuredRank: 22,
      duration: "0:21",
      scene: "changelog-stack",
      kicker: "CHANGELOG v2.3",
      seed: { bg: "#101014", fg: "#f4f4f8", muted: "#9898a8", accent: "#f43f5e", surface: "#1a1a22", variant: 3 },
    },
    {
      id: "bramble-lab-home",
      brand: "Bramble Bio",
      brandSlug: "bramble-bio",
      title: "Computational Biology for Sustainable Materials",
      path: "/",
      category: "Editorial",
      pageType: "Home",
      media: "image",
      format: "PNG",
      dimensions: "1200 × 630",
      size: "144 KB",
      date: "2026-09-21",
      featuredRank: 23,
      duration: null,
      scene: "split-magazine",
      kicker: "BRAMBLE LABS",
      seed: { bg: "#f4f9fc", fg: "#0b2236", muted: "#51708a", accent: "#0284c7", surface: "#0f2940", variant: 3 },
    },
    {
      id: "vespera-headless-case",
      brand: "Vespera Commerce",
      brandSlug: "vespera-commerce",
      title: "Sub-Second Merchandising for Atelier North",
      path: "/customers/atelier-north",
      category: "Design",
      pageType: "Launch",
      media: "image",
      format: "WEBP",
      dimensions: "1200 × 630",
      size: "115 KB",
      date: "2026-09-14",
      featuredRank: 24,
      duration: null,
      scene: "metric-sheet",
      kicker: "CUSTOMER STORY",
      seed: { bg: "#fbfaf6", fg: "#1e1a12", muted: "#756d5c", accent: "#d97706", surface: "#f1ede2", variant: 3 },
    },
  ];

  // App state
  const state = {
    query: "",
    category: "all",
    pageType: "all",
    media: "all",
    sort: "featured",
    brandSlug: null,
    activeCardId: null,
    returnHash: "#/",
  };

  let toastTimer = null;

  // DOM references
  const els = {
    themeToggle: document.getElementById("theme-toggle"),
    themeToggleText: document.getElementById("theme-toggle-text"),
    recentAvatars: document.getElementById("recent-avatars"),
    recentTrigger: document.getElementById("recent-trigger"),
    brandBanner: document.getElementById("brand-banner"),
    brandBannerMark: document.getElementById("brand-banner-mark"),
    brandBannerName: document.getElementById("brand-banner-name"),
    brandBannerCount: document.getElementById("brand-banner-count"),
    brandBannerDomain: document.getElementById("brand-banner-domain"),
    brandBannerDomainText: document.getElementById("brand-banner-domain-text"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    filterToggle: document.getElementById("filter-toggle"),
    filterSelects: document.getElementById("filter-selects"),
    categorySelect: document.getElementById("category-select"),
    pageTypeSelect: document.getElementById("pagetype-select"),
    mediaSelect: document.getElementById("media-select"),
    sortSelect: document.getElementById("sort-select"),
    resultsCount: document.getElementById("results-count"),
    inlineReset: document.getElementById("inline-reset"),
    cardGrid: document.getElementById("card-grid"),
    emptyState: document.getElementById("empty-state"),
    emptyClearBtn: document.getElementById("empty-clear-btn"),
    backToTop: document.getElementById("back-to-top"),
    detailDialog: document.getElementById("detail-dialog"),
    detailBrandLink: document.getElementById("detail-brand-link"),
    detailBrandMark: document.getElementById("detail-brand-mark"),
    detailBrandName: document.getElementById("detail-brand-name"),
    detailPath: document.getElementById("detail-path"),
    detailTitle: document.getElementById("detail-title"),
    detailClose: document.getElementById("detail-close"),
    detailPreviewFrame: document.getElementById("detail-preview-frame"),
    detailNextBtn: document.getElementById("detail-next-btn"),
    detailMetaRow: document.getElementById("detail-meta-row"),
    detailPosition: document.getElementById("detail-position"),
    copyUrlBtn: document.getElementById("copy-url-btn"),
    copyUrlLabel: document.getElementById("copy-url-label"),
    downloadBtn: document.getElementById("download-btn"),
    recentDialog: document.getElementById("recent-dialog"),
    recentClose: document.getElementById("recent-close"),
    recentList: document.getElementById("recent-list"),
    toast: document.getElementById("toast"),
  };

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function wrapLines(text, maxChars) {
    const words = String(text).split(/\s+/);
    const lines = [];
    let current = "";
    for (const word of words) {
      const candidate = current ? current + " " + word : word;
      if (candidate.length > maxChars && current) {
        lines.push(current);
        current = word;
      } else {
        current = candidate;
      }
    }
    if (current) lines.push(current);
    return lines.slice(0, 3);
  }

  function formatShortDate(iso) {
    const parts = iso.split("-");
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const m = months[parseInt(parts[1], 10) - 1] || parts[1];
    return m + " " + parseInt(parts[2], 10);
  }

  // Deterministic inline SVG generator for each OG card (1200x630 true OG canvas)
  function renderCardSvg(card, ctxKey) {
    const uid = escapeXml(card.id + "-" + ctxKey);
    const s = card.seed;
    const brandObj = BRANDS[card.brandSlug];
    const titleLines = wrapLines(card.title, card.scene === "split-magazine" ? 20 : 26);
    const titleMarkup = (x, startY, fontSize, lineHeight, fill) =>
      titleLines
        .map(
          (line, idx) =>
            `<text x="${x}" y="${startY + idx * lineHeight}" fill="${fill}" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="${fontSize}" font-weight="600" letter-spacing="-1.6">${escapeXml(line)}</text>`
        )
        .join("");

    const kickerText = escapeXml(card.kicker);
    const brandText = escapeXml(card.brand);
    const pathText = escapeXml(brandObj.domain + card.path);
    const initials = escapeXml(brandObj.initials);

    let body = "";

    if (card.scene === "terminal-grid") {
      const dots = [];
      for (let gx = 60; gx <= 1140; gx += 60) {
        for (let gy = 60; gy <= 570; gy += 60) {
          dots.push(`<circle cx="${gx}" cy="${gy}" r="1.6" fill="${s.muted}" fill-opacity="0.24"/>`);
        }
      }
      body = `
        <defs>
          <radialGradient id="g-${uid}" cx="82%" cy="18%" r="60%">
            <stop offset="0%" stop-color="${s.accent}" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="${s.bg}" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="630" fill="${s.bg}"/>
        <rect width="1200" height="630" fill="url(#g-${uid})"/>
        ${dots.join("")}
        <rect x="76" y="72" width="1048" height="486" rx="26" fill="${s.surface}" stroke="${s.muted}" stroke-opacity="0.22" stroke-width="2"/>
        <circle cx="118" cy="112" r="7" fill="${s.accent}"/>
        <circle cx="142" cy="112" r="7" fill="${s.muted}" fill-opacity="0.38"/>
        <circle cx="166" cy="112" r="7" fill="${s.muted}" fill-opacity="0.22"/>
        <rect x="210" y="98" width="280" height="28" rx="14" fill="${s.bg}" stroke="${s.muted}" stroke-opacity="0.2"/>
        <text x="230" y="117" fill="${s.muted}" font-family="ui-monospace, Menlo, monospace" font-size="14">${pathText}</text>
        <line x1="76" y1="148" x2="1124" y2="148" stroke="${s.muted}" stroke-opacity="0.16" stroke-width="2"/>
        <rect x="118" y="196" width="186" height="34" rx="17" fill="${s.accent}" fill-opacity="0.16"/>
        <circle cx="140" cy="213" r="5" fill="${s.accent}"/>
        <text x="156" y="218" fill="${s.accent}" font-family="ui-monospace, Menlo, monospace" font-size="14" font-weight="600">${kickerText}</text>
        ${titleMarkup(118, 304, 62, 72, s.fg)}
        <rect x="850" y="212" width="224" height="280" rx="18" fill="${s.bg}" stroke="${s.muted}" stroke-opacity="0.2"/>
        <rect x="874" y="242" width="110" height="12" rx="6" fill="${s.accent}" fill-opacity="0.85"/>
        <rect x="874" y="270" width="166" height="10" rx="5" fill="${s.muted}" fill-opacity="0.35"/>
        <rect x="874" y="294" width="142" height="10" rx="5" fill="${s.muted}" fill-opacity="0.24"/>
        <rect x="874" y="336" width="176" height="58" rx="12" fill="${s.surface}"/>
        <text x="892" y="372" fill="${s.fg}" font-family="ui-monospace, Menlo, monospace" font-size="22" font-weight="600">0.4ms</text>
        <rect x="874" y="410" width="176" height="58" rx="12" fill="${s.surface}"/>
        <text x="892" y="446" fill="${s.accent}" font-family="ui-monospace, Menlo, monospace" font-size="22" font-weight="600">99.99%</text>
        <text x="118" y="516" fill="${s.muted}" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="22" font-weight="500">${brandText}</text>
      `;
    } else if (card.scene === "swiss-editorial") {
      body = `
        <rect width="1200" height="630" fill="${s.bg}"/>
        <line x1="76" y1="112" x2="1124" y2="112" stroke="${s.fg}" stroke-opacity="0.14" stroke-width="2"/>
        <line x1="76" y1="518" x2="1124" y2="518" stroke="${s.fg}" stroke-opacity="0.14" stroke-width="2"/>
        <line x1="840" y1="112" x2="840" y2="518" stroke="${s.fg}" stroke-opacity="0.1" stroke-width="2"/>
        <rect x="76" y="52" width="32" height="32" rx="8" fill="${s.accent}"/>
        <text x="92" y="74" text-anchor="middle" fill="#ffffff" font-family="-apple-system, sans-serif" font-size="14" font-weight="700">${initials}</text>
        <text x="124" y="75" fill="${s.fg}" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="22" font-weight="600" letter-spacing="-0.4">${brandText}</text>
        <text x="1124" y="75" text-anchor="end" fill="${s.muted}" font-family="ui-monospace, Menlo, monospace" font-size="16">${kickerText}</text>
        ${titleMarkup(76, 232, 66, 76, s.fg)}
        <rect x="888" y="164" width="236" height="304" rx="22" fill="${s.surface}"/>
        <circle cx="1006" cy="284" r="78" fill="${s.accent}" fill-opacity="0.16"/>
        <circle cx="1006" cy="284" r="42" fill="${s.accent}"/>
        <rect x="922" y="400" width="168" height="12" rx="6" fill="${s.fg}" fill-opacity="0.22"/>
        <rect x="922" y="424" width="112" height="10" rx="5" fill="${s.fg}" fill-opacity="0.12"/>
        <text x="76" y="568" fill="${s.muted}" font-family="ui-monospace, Menlo, monospace" font-size="18">${pathText}</text>
        <text x="1124" y="568" text-anchor="end" fill="${s.fg}" font-family="-apple-system, sans-serif" font-size="18" font-weight="600">${escapeXml(card.pageType)}</text>
      `;
    } else if (card.scene === "waveform-studio") {
      const bars = [];
      const barCount = 46;
      for (let i = 0; i < barCount; i++) {
        const phase = (i + s.variant * 5) * 0.42;
        const h = Math.round(34 + Math.abs(Math.sin(phase) * Math.cos(phase * 0.45)) * 168);
        const x = 86 + i * 22.5;
        const y = 415 - h / 2;
        const active = i >= 12 && i <= 29;
        bars.push(
          `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="10" height="${h}" rx="5" fill="${active ? s.accent : s.muted}" fill-opacity="${active ? "0.92" : "0.28"}"/>`
        );
      }
      body = `
        <defs>
          <radialGradient id="g-${uid}" cx="50%" cy="68%" r="55%">
            <stop offset="0%" stop-color="${s.accent}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="${s.bg}" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="630" fill="${s.bg}"/>
        <rect width="1200" height="630" fill="url(#g-${uid})"/>
        <rect x="76" y="64" width="174" height="36" rx="18" fill="${s.surface}" stroke="${s.accent}" stroke-opacity="0.35"/>
        <circle cx="98" cy="82" r="5" fill="${s.accent}"/>
        <text x="114" y="88" fill="${s.fg}" font-family="ui-monospace, Menlo, monospace" font-size="14" font-weight="600">${kickerText}</text>
        <text x="1124" y="88" text-anchor="end" fill="${s.muted}" font-family="-apple-system, sans-serif" font-size="20" font-weight="500">${brandText}</text>
        ${titleMarkup(76, 180, 58, 68, s.fg)}
        <rect x="64" y="302" width="1072" height="226" rx="28" fill="${s.surface}" fill-opacity="0.82" stroke="${s.muted}" stroke-opacity="0.18"/>
        ${bars.join("")}
        <line x1="594" y1="316" x2="594" y2="514" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2.5"/>
        <circle cx="594" cy="316" r="6" fill="#ffffff"/>
        <text x="76" y="578" fill="${s.muted}" font-family="ui-monospace, Menlo, monospace" font-size="17">${pathText}</text>
      `;
    } else if (card.scene === "metric-sheet") {
      const sparkPoints =
        s.variant === 1
          ? "726,430 784,412 842,420 900,366 958,348 1016,304 1074,274"
          : s.variant === 2
          ? "726,418 784,394 842,356 900,368 958,322 1016,298 1074,262"
          : "726,436 784,400 842,388 900,340 958,332 1016,288 1074,254";
      body = `
        <rect width="1200" height="630" fill="${s.bg}"/>
        <rect x="68" y="60" width="1064" height="510" rx="28" fill="${s.surface}" stroke="${s.muted}" stroke-opacity="0.16" stroke-width="2"/>
        <rect x="108" y="102" width="38" height="38" rx="10" fill="${s.accent}"/>
        <text x="127" y="127" text-anchor="middle" fill="#ffffff" font-family="-apple-system, sans-serif" font-size="15" font-weight="700">${initials}</text>
        <text x="162" y="128" fill="${s.fg}" font-family="-apple-system, sans-serif" font-size="22" font-weight="600">${brandText}</text>
        <rect x="108" y="176" width="160" height="30" rx="15" fill="${s.accent}" fill-opacity="0.14"/>
        <text x="126" y="196" fill="${s.accent}" font-family="ui-monospace, Menlo, monospace" font-size="13" font-weight="600">${kickerText}</text>
        ${titleMarkup(108, 274, 54, 64, s.fg)}
        <text x="108" y="518" fill="${s.muted}" font-family="ui-monospace, Menlo, monospace" font-size="17">${pathText}</text>
        <rect x="692" y="108" width="404" height="122" rx="20" fill="${s.bg}" stroke="${s.muted}" stroke-opacity="0.16"/>
        <text x="722" y="148" fill="${s.muted}" font-family="-apple-system, sans-serif" font-size="16">Net Velocity</text>
        <text x="722" y="202" fill="${s.fg}" font-family="-apple-system, sans-serif" font-size="42" font-weight="700" letter-spacing="-1.2">+38.4%</text>
        <rect x="976" y="164" width="90" height="34" rx="17" fill="${s.accent}" fill-opacity="0.16"/>
        <text x="1021" y="186" text-anchor="middle" fill="${s.accent}" font-family="ui-monospace, monospace" font-size="15" font-weight="600">LIVE</text>
        <rect x="692" y="248" width="404" height="278" rx="20" fill="${s.bg}" stroke="${s.muted}" stroke-opacity="0.16"/>
        <line x1="724" y1="330" x2="1074" y2="330" stroke="${s.muted}" stroke-opacity="0.14" stroke-dasharray="6 6"/>
        <line x1="724" y1="400" x2="1074" y2="400" stroke="${s.muted}" stroke-opacity="0.14" stroke-dasharray="6 6"/>
        <polyline points="${sparkPoints}" fill="none" stroke="${s.accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="1074" cy="${s.variant === 1 ? 274 : s.variant === 2 ? 262 : 254}" r="8" fill="${s.accent}"/>
        <text x="724" y="492" fill="${s.muted}" font-family="ui-monospace, Menlo, monospace" font-size="15">Q1 · Q2 · Q3 · Q4</text>
      `;
    } else if (card.scene === "mesh-poster") {
      body = `
        <defs>
          <radialGradient id="g1-${uid}" cx="22%" cy="22%" r="58%">
            <stop offset="0%" stop-color="${s.accent}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="${s.bg}" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="g2-${uid}" cx="82%" cy="80%" r="55%">
            <stop offset="0%" stop-color="${s.accent}" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="${s.bg}" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="630" fill="${s.bg}"/>
        <rect width="1200" height="630" fill="url(#g1-${uid})"/>
        <rect width="1200" height="630" fill="url(#g2-${uid})"/>
        <circle cx="960" cy="230" r="190" fill="none" stroke="${s.fg}" stroke-opacity="0.08" stroke-width="2"/>
        <circle cx="960" cy="230" r="120" fill="none" stroke="${s.accent}" stroke-opacity="0.28" stroke-width="2"/>
        <circle cx="960" cy="230" r="46" fill="${s.accent}" fill-opacity="0.9"/>
        <rect x="80" y="76" width="190" height="38" rx="19" fill="${s.surface}" fill-opacity="0.88"/>
        <text x="175" y="101" text-anchor="middle" fill="${s.fg}" font-family="ui-monospace, Menlo, monospace" font-size="14" font-weight="600">${kickerText}</text>
        ${titleMarkup(80, 266, 68, 78, s.fg)}
        <rect x="80" y="514" width="44" height="44" rx="12" fill="${s.accent}"/>
        <text x="102" y="542" text-anchor="middle" fill="#ffffff" font-family="-apple-system, sans-serif" font-size="16" font-weight="700">${initials}</text>
        <text x="142" y="543" fill="${s.fg}" font-family="-apple-system, sans-serif" font-size="24" font-weight="600">${brandText}</text>
        <text x="1120" y="543" text-anchor="end" fill="${s.muted}" font-family="ui-monospace, Menlo, monospace" font-size="18">${pathText}</text>
      `;
    } else if (card.scene === "blueprint-spec") {
      const gridLines = [];
      for (let x = 80; x < 1200; x += 80) {
        gridLines.push(`<line x1="${x}" y1="0" x2="${x}" y2="630" stroke="${s.muted}" stroke-opacity="0.1"/>`);
      }
      for (let y = 70; y < 630; y += 70) {
        gridLines.push(`<line x1="0" y1="${y}" x2="1200" y2="${y}" stroke="${s.muted}" stroke-opacity="0.1"/>`);
      }
      body = `
        <rect width="1200" height="630" fill="${s.bg}"/>
        ${gridLines.join("")}
        <rect x="76" y="70" width="1048" height="490" rx="22" fill="none" stroke="${s.muted}" stroke-opacity="0.28" stroke-width="2"/>
        <g transform="translate(860, 175)">
          <polygon points="110,16 212,72 110,128 8,72" fill="${s.accent}" fill-opacity="0.18" stroke="${s.accent}" stroke-width="3"/>
          <polygon points="8,72 110,128 110,248 8,192" fill="${s.surface}" fill-opacity="0.85" stroke="${s.accent}" stroke-opacity="0.7" stroke-width="2.5"/>
          <polygon points="212,72 110,128 110,248 212,192" fill="${s.accent}" fill-opacity="0.1" stroke="${s.accent}" stroke-opacity="0.7" stroke-width="2.5"/>
          <circle cx="110" cy="128" r="7" fill="${s.accent}"/>
        </g>
        <text x="118" y="132" fill="${s.accent}" font-family="ui-monospace, Menlo, monospace" font-size="16" font-weight="600">${kickerText}</text>
        ${titleMarkup(118, 246, 58, 68, s.fg)}
        <line x1="118" y1="472" x2="760" y2="472" stroke="${s.muted}" stroke-opacity="0.26" stroke-width="2"/>
        <text x="118" y="518" fill="${s.fg}" font-family="-apple-system, sans-serif" font-size="22" font-weight="600">${brandText}</text>
        <text x="760" y="518" text-anchor="end" fill="${s.muted}" font-family="ui-monospace, Menlo, monospace" font-size="17">${pathText}</text>
      `;
    } else if (card.scene === "split-magazine") {
      body = `
        <rect width="1200" height="630" fill="${s.bg}"/>
        <rect x="740" y="0" width="460" height="630" fill="${s.surface}"/>
        <circle cx="970" cy="315" r="142" fill="${s.accent}" fill-opacity="0.22"/>
        <rect x="870" y="215" width="200" height="200" rx="34" fill="${s.accent}"/>
        <text x="970" y="336" text-anchor="middle" fill="#ffffff" font-family="-apple-system, sans-serif" font-size="72" font-weight="700" letter-spacing="-3">${initials}</text>
        <text x="80" y="106" fill="${s.accent}" font-family="ui-monospace, Menlo, monospace" font-size="16" font-weight="600">${kickerText}</text>
        ${titleMarkup(80, 232, 58, 70, s.fg)}
        <rect x="80" y="502" width="12" height="12" rx="3" fill="${s.accent}"/>
        <text x="108" y="514" fill="${s.fg}" font-family="-apple-system, sans-serif" font-size="22" font-weight="600">${brandText}</text>
        <text x="80" y="556" fill="${s.muted}" font-family="ui-monospace, Menlo, monospace" font-size="17">${pathText}</text>
      `;
    } else {
      // changelog-stack
      body = `
        <rect width="1200" height="630" fill="${s.bg}"/>
        <rect x="132" y="64" width="936" height="440" rx="26" fill="${s.surface}" fill-opacity="0.5" stroke="${s.muted}" stroke-opacity="0.16" stroke-width="2"/>
        <rect x="102" y="96" width="996" height="440" rx="26" fill="${s.surface}" fill-opacity="0.8" stroke="${s.muted}" stroke-opacity="0.2" stroke-width="2"/>
        <rect x="72" y="128" width="1056" height="430" rx="28" fill="${s.surface}" stroke="${s.muted}" stroke-opacity="0.24" stroke-width="2"/>
        <rect x="122" y="176" width="182" height="36" rx="18" fill="${s.accent}"/>
        <text x="213" y="200" text-anchor="middle" fill="#ffffff" font-family="ui-monospace, Menlo, monospace" font-size="14" font-weight="700">${kickerText}</text>
        <text x="1078" y="200" text-anchor="end" fill="${s.muted}" font-family="ui-monospace, Menlo, monospace" font-size="16">${escapeXml(card.date)}</text>
        ${titleMarkup(122, 300, 58, 68, s.fg)}
        <line x1="122" y1="472" x2="1078" y2="472" stroke="${s.muted}" stroke-opacity="0.16" stroke-width="2"/>
        <text x="122" y="520" fill="${s.fg}" font-family="-apple-system, sans-serif" font-size="22" font-weight="600">${brandText}</text>
        <text x="1078" y="520" text-anchor="end" fill="${s.muted}" font-family="ui-monospace, Menlo, monospace" font-size="17">${pathText}</text>
      `;
    }

    return `<svg viewBox="0 0 1200 630" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${escapeXml(card.title + " by " + card.brand)}">${body}</svg>`;
  }

  // Theme management
  function getCurrentTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = resolved;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", resolved);
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, resolved);
      } catch (e) {}
    }
    updateThemeButton(resolved);
  }

  function updateThemeButton(theme) {
    const isDark = theme === "dark";
    els.themeToggle.setAttribute("aria-pressed", String(isDark));
    els.themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    els.themeToggleText.textContent = isDark ? "Light" : "Dark";
  }

  // Filtering and sorting
  function matchesBaseFilters(card, ignoreKey) {
    if (state.brandSlug && card.brandSlug !== state.brandSlug) return false;
    if (ignoreKey !== "category" && state.category !== "all" && card.category !== state.category) return false;
    if (ignoreKey !== "pageType" && state.pageType !== "all" && card.pageType !== state.pageType) return false;
    if (ignoreKey !== "media" && state.media !== "all" && card.media !== state.media) return false;
    if (state.query.trim()) {
      const q = state.query.trim().toLowerCase();
      const hay = [card.brand, card.title, card.category, card.path, card.pageType, card.format].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function getFilteredCards() {
    const list = CARDS.filter((card) => matchesBaseFilters(card, null));
    if (state.sort === "latest") {
      list.sort((a, b) => b.date.localeCompare(a.date) || a.featuredRank - b.featuredRank);
    } else {
      list.sort((a, b) => a.featuredRank - b.featuredRank);
    }
    return list;
  }

  function getLatestCards(limit) {
    return [...CARDS].sort((a, b) => b.date.localeCompare(a.date) || a.featuredRank - b.featuredRank).slice(0, limit);
  }

  function hasActiveFilters() {
    return (
      state.query.trim() !== "" ||
      state.category !== "all" ||
      state.pageType !== "all" ||
      state.media !== "all"
    );
  }

  // Populate filter selects with live contextual counts
  function renderFilterSelects() {
    const categories = [...new Set(CARDS.map((c) => c.category))].sort((a, b) => a.localeCompare(b));
    const pageTypes = [...new Set(CARDS.map((c) => c.pageType))].sort((a, b) => a.localeCompare(b));
    const mediaTypes = [
      { value: "image", label: "Image" },
      { value: "video", label: "Video" },
    ];

    const catPool = CARDS.filter((c) => matchesBaseFilters(c, "category"));
    const catOptions = [`<option value="all">All categories</option>`];
    for (const cat of categories) {
      const count = catPool.filter((c) => c.category === cat).length;
      catOptions.push(`<option value="${escapeXml(cat)}">${escapeXml(cat)} (${count})</option>`);
    }
    els.categorySelect.innerHTML = catOptions.join("");
    els.categorySelect.value = state.category;

    const ptPool = CARDS.filter((c) => matchesBaseFilters(c, "pageType"));
    const ptOptions = [`<option value="all">All page types</option>`];
    for (const pt of pageTypes) {
      const count = ptPool.filter((c) => c.pageType === pt).length;
      ptOptions.push(`<option value="${escapeXml(pt)}">${escapeXml(pt)} (${count})</option>`);
    }
    els.pageTypeSelect.innerHTML = ptOptions.join("");
    els.pageTypeSelect.value = state.pageType;

    const mediaPool = CARDS.filter((c) => matchesBaseFilters(c, "media"));
    const mediaOptions = [`<option value="all">All media</option>`];
    for (const m of mediaTypes) {
      const count = mediaPool.filter((c) => c.media === m.value).length;
      mediaOptions.push(`<option value="${m.value}">${m.label} (${count})</option>`);
    }
    els.mediaSelect.innerHTML = mediaOptions.join("");
    els.mediaSelect.value = state.media;
  }

  // Recent additions strip (5 overlapping avatar marks)
  function renderRecentStrip() {
    const latest = getLatestCards(5);
    els.recentAvatars.innerHTML = latest
      .map((card) => {
        const b = BRANDS[card.brandSlug];
        return `<span class="avatar-chip" style="background:${b.markBg}" title="${escapeXml(b.name)}">${escapeXml(b.initials)}</span>`;
      })
      .join("");
  }

  function renderRecentModalList() {
    const latest = getLatestCards(5);
    els.recentList.innerHTML = latest
      .map((card) => {
        const mediaTag = card.media === "video" ? "Video · " + card.duration : card.format;
        return `
          <li>
            <button type="button" class="recent-item-btn" data-open-card="${escapeXml(card.id)}">
              <span class="recent-thumb">${renderCardSvg(card, "recent")}</span>
              <span class="recent-item-info">
                <span class="recent-item-title">${escapeXml(card.title)}</span>
                <span class="recent-item-meta">${escapeXml(card.brand)} · ${escapeXml(mediaTag)}</span>
              </span>
              <span class="recent-item-date">${escapeXml(formatShortDate(card.date))}</span>
            </button>
          </li>
        `;
      })
      .join("");
  }

  function renderBrandBanner() {
    if (!state.brandSlug || !BRANDS[state.brandSlug]) {
      els.brandBanner.hidden = true;
      return;
    }
    const brand = BRANDS[state.brandSlug];
    const totalForBrand = CARDS.filter((c) => c.brandSlug === state.brandSlug).length;
    els.brandBanner.hidden = false;
    els.brandBannerMark.style.background = brand.markBg;
    els.brandBannerMark.textContent = brand.initials;
    els.brandBannerName.textContent = brand.name;
    els.brandBannerCount.textContent = totalForBrand === 1 ? "1 card" : totalForBrand + " cards";
    els.brandBannerDomainText.textContent = brand.domain;
    els.brandBannerDomain.dataset.domain = brand.domain;
  }

  function renderGrid() {
    renderBrandBanner();
    renderFilterSelects();

    const filtered = getFilteredCards();
    const countLabel = filtered.length === 1 ? "<strong>1</strong> card" : "<strong>" + filtered.length + "</strong> cards";
    const suffix = state.query.trim() ? ' for "' + state.query.trim() + '"' : "";
    els.resultsCount.innerHTML = countLabel + suffix;
    els.inlineReset.hidden = !hasActiveFilters();
    els.searchClear.hidden = state.query.length === 0;

    if (filtered.length === 0) {
      els.cardGrid.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    const isBrandView = Boolean(state.brandSlug);

    els.cardGrid.innerHTML = filtered
      .map((card) => {
        const brand = BRANDS[card.brandSlug];
        const durationBadge =
          card.media === "video" && card.duration
            ? `<span class="duration-badge" aria-label="Video duration ${escapeXml(card.duration)}">
                <svg width="8" height="8" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true"><path d="M2 1.5L8.5 5L2 8.5V1.5Z"/></svg>
                <span>${escapeXml(card.duration)}</span>
              </span>`
            : "";

        const captionHtml = isBrandView
          ? `<div class="card-caption card-caption-brand-view">
              <a class="caption-title-link" href="#card/${escapeXml(card.id)}">${escapeXml(card.title)}</a>
              <span class="caption-path">${escapeXml(card.path)}</span>
            </div>`
          : `<div class="card-caption">
              <a class="caption-brand-link" href="#brand/${escapeXml(card.brandSlug)}">
                <span class="caption-brand-mark" style="background:${brand.markBg}" aria-hidden="true">${escapeXml(brand.initials)}</span>
                <span class="caption-brand-name">${escapeXml(card.brand)}</span>
              </a>
              <span class="caption-sub">${escapeXml(card.pageType)}</span>
            </div>`;

        return `
          <article class="og-card">
            <button
              type="button"
              class="thumb-btn"
              data-card-id="${escapeXml(card.id)}"
              aria-label="Inspect ${escapeXml(card.title)} from ${escapeXml(card.brand)}"
            >
              <span class="thumb-svg-wrap">${renderCardSvg(card, "thumb")}</span>
              ${durationBadge}
            </button>
            ${captionHtml}
          </article>
        `;
      })
      .join("");
  }

  // Detail modal
  function renderDetailModal(card) {
    const brand = BRANDS[card.brandSlug];
    const filtered = getFilteredCards();
    const idx = filtered.findIndex((c) => c.id === card.id);

    els.detailBrandLink.href = "#brand/" + card.brandSlug;
    els.detailBrandMark.style.background = brand.markBg;
    els.detailBrandMark.textContent = brand.initials;
    els.detailBrandName.textContent = card.brand;
    els.detailPath.textContent = card.path;
    els.detailTitle.textContent = card.title;

    const motionOverlay =
      card.media === "video" && card.duration
        ? `<span class="detail-motion-pill"><span class="detail-motion-dot" aria-hidden="true"></span><span>Motion preview · ${escapeXml(card.duration)}</span></span>`
        : "";
    els.detailPreviewFrame.innerHTML = renderCardSvg(card, "detail") + motionOverlay;

    const pills = [
      { label: "Format", value: card.format },
      { label: "Dimensions", value: card.dimensions },
      { label: "Size", value: card.size },
      { label: "Category", value: card.category },
      { label: "Page", value: card.pageType },
    ];
    els.detailMetaRow.innerHTML = pills
      .map(
        (p) =>
          `<span class="meta-pill"><span class="meta-pill-label">${escapeXml(p.label)}</span><span>${escapeXml(p.value)}</span></span>`
      )
      .join("");

    if (idx !== -1 && filtered.length > 1) {
      els.detailPosition.textContent = idx + 1 + " of " + filtered.length + " in view";
      els.detailNextBtn.hidden = false;
    } else if (filtered.length === 1 && idx === 0) {
      els.detailPosition.textContent = "1 of 1 in view";
      els.detailNextBtn.hidden = true;
    } else {
      els.detailPosition.textContent = formatShortDate(card.date);
      els.detailNextBtn.hidden = CARDS.length <= 1;
    }

    els.copyUrlLabel.textContent = "Copy OG URL";
    state.activeCardId = card.id;
  }

  function openCardModal(cardId) {
    const card = CARDS.find((c) => c.id === cardId);
    if (!card) return;
    if (els.recentDialog.open) {
      els.recentDialog.close();
    }
    renderDetailModal(card);
    if (!els.detailDialog.open) {
      els.detailDialog.showModal();
    }
  }

  function stepCard(delta) {
    if (!state.activeCardId) return;
    const filtered = getFilteredCards();
    const list = filtered.some((c) => c.id === state.activeCardId) ? filtered : CARDS;
    if (list.length <= 1) return;
    const currentIndex = list.findIndex((c) => c.id === state.activeCardId);
    const nextIndex = (currentIndex + delta + list.length) % list.length;
    const nextCard = list[nextIndex];
    if (nextCard) {
      navigateHash("#card/" + nextCard.id);
    }
  }

  function buildLocalOgUrl(card) {
    const ext = card.format.toLowerCase();
    return "og-shelf.local/og/" + card.brandSlug + "/" + card.id + "." + ext;
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function downloadPlaceholderAsset(card) {
    const ogUrl = buildLocalOgUrl(card);
    const filename = "og-shelf-" + card.id + ".txt";
    const payload = [
      "OG Shelf — Placeholder Open Graph Asset Package",
      "===============================================",
      "Title:      " + card.title,
      "Brand:      " + card.brand + " (" + BRANDS[card.brandSlug].domain + ")",
      "Path:       " + card.path,
      "Category:   " + card.category,
      "Page type:  " + card.pageType,
      "Media:      " + card.media + (card.duration ? " (" + card.duration + ")" : ""),
      "Format:     " + card.format,
      "Dimensions: " + card.dimensions,
      "File size:  " + card.size,
      "Catalogued: " + card.date,
      "Local URL:  " + ogUrl,
      "",
      "Meta Tag Snippet:",
      '<meta property="og:title" content="' + card.title + '">',
      '<meta property="og:image" content="' + ogUrl + '">',
      "",
      "Inline SVG Preview:",
      renderCardSvg(card, "export"),
      "",
    ].join("\n");

    try {
      const blob = new Blob([payload], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("Downloaded " + filename);
    } catch (e) {
      showToast("Saved placeholder spec for " + card.title);
    }
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2400);
  }

  // Hash Routing (#/, #brand/<slug>, #card/<id>)
  function navigateHash(nextHash) {
    if (window.location.hash === nextHash) {
      syncFromHash();
    } else {
      window.location.hash = nextHash;
    }
  }

  function syncFromHash() {
    const raw = window.location.hash || "#/";
    const brandMatch = raw.match(/^#brand\/([a-z0-9-]+)$/i);
    const cardMatch = raw.match(/^#card\/([a-z0-9-]+)$/i);

    if (cardMatch) {
      const cardId = cardMatch[1];
      const card = CARDS.find((c) => c.id === cardId);
      if (card) {
        renderGrid();
        openCardModal(cardId);
        return;
      }
      navigateHash("#/");
      return;
    }

    if (els.detailDialog.open) {
      els.detailDialog.close();
    }
    state.activeCardId = null;

    if (brandMatch) {
      const slug = brandMatch[1];
      if (BRANDS[slug]) {
        state.brandSlug = slug;
        state.returnHash = "#brand/" + slug;
        document.title = BRANDS[slug].name + " — OG Shelf";
        renderGrid();
        return;
      }
    }

    state.brandSlug = null;
    state.returnHash = "#/";
    document.title = "OG Shelf — Curated Open Graph Directory";
    renderGrid();
  }

  function resetFilters() {
    state.query = "";
    state.category = "all";
    state.pageType = "all";
    state.media = "all";
    els.searchInput.value = "";
    renderGrid();
  }

  // Fallback light-dismiss for browsers without native dialog closedby="any"
  function attachDialogLightDismissFallback() {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }

  function bindEvents() {
    els.themeToggle.addEventListener("click", () => {
      const next = getCurrentTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });

    window.addEventListener("storage", (e) => {
      if (e.key === THEME_STORAGE_KEY && (e.newValue === "dark" || e.newValue === "light")) {
        applyTheme(e.newValue, false);
      }
    });

    els.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderGrid();
    });

    els.searchClear.addEventListener("click", () => {
      state.query = "";
      els.searchInput.value = "";
      renderGrid();
      els.searchInput.focus();
    });

    if (els.filterToggle && els.filterSelects) {
      els.filterToggle.addEventListener("click", () => {
        const open = els.filterSelects.classList.toggle("open");
        els.filterToggle.setAttribute("aria-expanded", String(open));
      });
    }

    els.categorySelect.addEventListener("change", (e) => {
      state.category = e.target.value;
      renderGrid();
    });

    els.pageTypeSelect.addEventListener("change", (e) => {
      state.pageType = e.target.value;
      renderGrid();
    });

    els.mediaSelect.addEventListener("change", (e) => {
      state.media = e.target.value;
      renderGrid();
    });

    els.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderGrid();
    });

    els.inlineReset.addEventListener("click", resetFilters);
    els.emptyClearBtn.addEventListener("click", resetFilters);

    els.brandBannerDomain.addEventListener("click", async () => {
      const domain = els.brandBannerDomain.dataset.domain;
      if (!domain) return;
      await copyText(domain);
      showToast("Copied " + domain);
    });

    // Grid click delegation
    els.cardGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-card-id]");
      if (!btn) return;
      const cardId = btn.getAttribute("data-card-id");
      if (cardId) {
        navigateHash("#card/" + cardId);
      }
    });

    // Detail dialog controls
    els.detailClose.addEventListener("click", () => {
      els.detailDialog.close();
    });

    els.detailDialog.addEventListener("close", () => {
      els.detailDialog.returnValue = "";
      if (window.location.hash.startsWith("#card/")) {
        state.activeCardId = null;
        navigateHash(state.returnHash || "#/");
      }
    });

    els.detailBrandLink.addEventListener("click", (e) => {
      e.preventDefault();
      const targetHash = els.detailBrandLink.getAttribute("href");
      state.returnHash = targetHash;
      if (els.detailDialog.open) {
        els.detailDialog.close();
      }
      navigateHash(targetHash);
    });

    els.detailNextBtn.addEventListener("click", () => {
      stepCard(1);
    });

    els.detailDialog.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepCard(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepCard(-1);
      }
    });

    els.copyUrlBtn.addEventListener("click", async () => {
      const card = CARDS.find((c) => c.id === state.activeCardId);
      if (!card) return;
      const url = buildLocalOgUrl(card);
      await copyText(url);
      els.copyUrlLabel.textContent = "Copied";
      showToast("Copied " + url);
      setTimeout(() => {
        if (state.activeCardId === card.id) {
          els.copyUrlLabel.textContent = "Copy OG URL";
        }
      }, 1800);
    });

    els.downloadBtn.addEventListener("click", () => {
      const card = CARDS.find((c) => c.id === state.activeCardId);
      if (!card) return;
      downloadPlaceholderAsset(card);
    });

    // Recent additions dialog
    els.recentTrigger.addEventListener("click", () => {
      renderRecentModalList();
      els.recentDialog.showModal();
    });

    els.recentClose.addEventListener("click", () => {
      els.recentDialog.close();
    });

    els.recentDialog.addEventListener("close", () => {
      els.recentDialog.returnValue = "";
    });

    els.recentList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-card]");
      if (!btn) return;
      const cardId = btn.getAttribute("data-open-card");
      els.recentDialog.close();
      navigateHash("#card/" + cardId);
    });

    // Back to top visibility and scroll
    const onScroll = () => {
      els.backToTop.hidden = window.scrollY < 320;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    els.backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("hashchange", syncFromHash);
  }

  function init() {
    updateThemeButton(getCurrentTheme());
    renderRecentStrip();
    attachDialogLightDismissFallback();
    bindEvents();
    syncFromHash();
  }

  init();
})();
