(() => {
  "use strict";

  const STORAGE_KEY = "block-shelf-saved-v1";

  const CATEGORIES = [
    "Text effects",
    "Cards",
    "Buttons",
    "Backgrounds",
    "Navigation",
    "Forms",
    "Feedback",
    "Data display",
  ];

  const COMPONENTS = [
    // Text effects
    {
      id: "split-line-reveal",
      name: "Split Line Reveal",
      description: "Masked headline lines that glide cleanly into baseline alignment without layout shift.",
      category: "Text effects",
      author: "@mira.k",
      downloads: 18420,
      rating: 4.9,
      reviewed: true,
      preview: `
        <div class="pv-box pv-split">
          <div class="pv-split-line"><span class="pv-split-mask">Ship faster</span></div>
          <div class="pv-split-line"><span class="pv-split-mask">with clear blocks</span></div>
          <div class="pv-split-sub">baseline · 240ms · reduced-motion safe</div>
        </div>`,
      code: `<div class="bs-split-reveal" data-state="ready">
  <span class="bs-line-mask"><span class="bs-line">Ship faster</span></span>
  <span class="bs-line-mask"><span class="bs-line">with clear blocks</span></span>
</div>`,
    },
    {
      id: "metric-ticker",
      name: "Metric Ticker",
      description: "Tabular digit counter with subtle cell framing built for live counters and totals.",
      category: "Text effects",
      author: "@tobias.lin",
      downloads: 12890,
      rating: 4.8,
      reviewed: true,
      preview: `
        <div class="pv-box pv-ticker">
          <div class="pv-ticker-digits">
            <span class="pv-digit">0</span>
            <span class="pv-digit">4</span>
            <span class="pv-digit">8</span>
            <span class="pv-digit pv-digit-accent">2</span>
          </div>
          <span class="pv-ticker-delta">+12.4%</span>
        </div>`,
      code: `<output class="bs-metric-ticker" aria-live="polite" data-value="0482">
  <span class="bs-digit">0</span>
  <span class="bs-digit">4</span>
  <span class="bs-digit">8</span>
  <span class="bs-digit is-active">2</span>
</output>`,
    },
    {
      id: "ink-highlight-span",
      name: "Ink Highlight Span",
      description: "Editorial marker underline that wraps cleanly across multi-line callout phrases.",
      category: "Text effects",
      author: "@noor.hale",
      downloads: 9340,
      rating: 4.7,
      reviewed: true,
      preview: `
        <div class="pv-box pv-highlight">
          Every interface block ships with <mark>predictable tokens</mark> and zero runtime lock-in.
        </div>`,
      code: `<p class="bs-copy">
  Every interface block ships with
  <mark class="bs-ink-highlight">predictable tokens</mark>
  and zero runtime lock-in.
</p>`,
    },

    // Cards
    {
      id: "ledger-metric-card",
      name: "Ledger Metric Card",
      description: "Compact KPI frame pairing a tabular figure, delta badge, and hairline footer.",
      category: "Cards",
      author: "@devon.park",
      downloads: 22150,
      rating: 4.9,
      reviewed: true,
      preview: `
        <div class="pv-box pv-kpi">
          <div class="pv-kpi-top">
            <span>Active workspaces</span>
            <span class="pv-ticker-delta">+8.2%</span>
          </div>
          <div class="pv-kpi-val">1,492</div>
          <div class="pv-kpi-foot">
            <span>Last 30 days</span>
            <span>Updated 2m ago</span>
          </div>
        </div>`,
      code: `<article class="bs-ledger-card">
  <header class="bs-ledger-head">
    <h3>Active workspaces</h3>
    <span class="bs-delta">+8.2%</span>
  </header>
  <p class="bs-ledger-value">1,492</p>
  <footer class="bs-ledger-foot">Last 30 days</footer>
</article>`,
    },
    {
      id: "plan-tier-matrix",
      name: "Plan Tier Matrix",
      description: "Quiet comparison card with aligned price label, concise checklist, and single action.",
      category: "Cards",
      author: "@claire.wu",
      downloads: 16740,
      rating: 4.8,
      reviewed: true,
      preview: `
        <div class="pv-box pv-plan">
          <div class="pv-plan-head">
            <span class="pv-plan-name">Studio</span>
            <span class="pv-plan-price">$24/mo</span>
          </div>
          <div class="pv-plan-rows">
            <div class="pv-plan-row"><span class="pv-plan-dot"></span>Unlimited local exports</div>
            <div class="pv-plan-row"><span class="pv-plan-dot"></span>Shared team bookmarks</div>
          </div>
          <div class="pv-plan-cta">Select tier</div>
        </div>`,
      code: `<section class="bs-plan-card" aria-labelledby="tier-studio">
  <div class="bs-plan-head">
    <h3 id="tier-studio">Studio</h3>
    <span class="bs-price">$24/mo</span>
  </div>
  <ul class="bs-plan-list">
    <li>Unlimited local exports</li>
    <li>Shared team bookmarks</li>
  </ul>
  <button type="button" class="bs-plan-btn">Select tier</button>
</section>`,
    },
    {
      id: "changelog-entry-tile",
      name: "Changelog Entry Tile",
      description: "Dated release card combining a version pill, timestamp, and clean summary rows.",
      category: "Cards",
      author: "@samir.patel",
      downloads: 11280,
      rating: 4.7,
      reviewed: true,
      preview: `
        <div class="pv-box pv-changelog">
          <div class="pv-cl-top">
            <span class="pv-cl-ver">v2.4.0</span>
            <span class="pv-cl-date">Nov 24</span>
          </div>
          <div class="pv-cl-line"></div>
          <div class="pv-cl-line"></div>
          <div class="pv-cl-line"></div>
        </div>`,
      code: `<article class="bs-changelog-tile">
  <div class="bs-changelog-meta">
    <span class="bs-version-tag">v2.4.0</span>
    <time datetime="2026-11-24">Nov 24</time>
  </div>
  <ul>
    <li>Added keyboard navigation to command palette</li>
    <li>Refined tabular spacing on metric counters</li>
  </ul>
</article>`,
    },

    // Buttons
    {
      id: "confirm-hold-button",
      name: "Confirm Hold Button",
      description: "Two-stage action button with crisp progress fill for sensitive or destructive steps.",
      category: "Buttons",
      author: "@lena.voss",
      downloads: 19610,
      rating: 4.9,
      reviewed: true,
      preview: `
        <div class="pv-box pv-hold">
          <div class="pv-hold-btn">
            <span class="pv-hold-fill"></span>
            <span class="pv-hold-label">Hold to archive</span>
          </div>
          <span class="pv-hold-hint">64% · pointer or Space</span>
        </div>`,
      code: `<button type="button" class="bs-hold-btn" data-hold-ms="1200">
  <span class="bs-hold-progress" aria-hidden="true"></span>
  <span class="bs-hold-label">Hold to archive</span>
</button>`,
    },
    {
      id: "segmented-mode-switch",
      name: "Segmented Mode Switch",
      description: "Tactile three-option toggle bar with crisp active surface elevation and clear focus.",
      category: "Buttons",
      author: "@owen.brooks",
      downloads: 17320,
      rating: 4.8,
      reviewed: true,
      preview: `
        <div class="pv-box">
          <div class="pv-segment">
            <span class="pv-seg-item">Preview</span>
            <span class="pv-seg-item is-active">Code</span>
            <span class="pv-seg-item">Tokens</span>
          </div>
        </div>`,
      code: `<div class="bs-segmented" role="group" aria-label="Inspector mode">
  <button type="button" aria-pressed="false">Preview</button>
  <button type="button" aria-pressed="true">Code</button>
  <button type="button" aria-pressed="false">Tokens</button>
</div>`,
    },
    {
      id: "copy-token-trigger",
      name: "Copy Token Trigger",
      description: "Compact inline trigger that confirms copy actions smoothly inside a live status region.",
      category: "Buttons",
      author: "@hana.sato",
      downloads: 24580,
      rating: 5.0,
      reviewed: true,
      preview: `
        <div class="pv-box pv-copy-trigger">
          <span>--accent-primary</span>
          <span class="pv-copy-pill">
            <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2.5 6.5l2.2 2.2 4.8-5"></path>
            </svg>
            Copied
          </span>
        </div>`,
      code: `<div class="bs-copy-row">
  <code>--accent-primary</code>
  <button type="button" class="bs-copy-btn" data-copy="--accent-primary">
    Copy
  </button>
</div>`,
    },

    // Backgrounds
    {
      id: "drafting-dot-field",
      name: "Drafting Dot Field",
      description: "Subtle architectural dot grid tuned for light-mode headers and technical hero canvases.",
      category: "Backgrounds",
      author: "@rachel.cho",
      downloads: 14930,
      rating: 4.8,
      reviewed: true,
      preview: `
        <div class="pv-box pv-bg-dots">
          <span class="pv-bg-tag">12px · dot surface</span>
        </div>`,
      code: `.bs-drafting-dots {
  background-color: var(--surface, #ffffff);
  background-image: radial-gradient(#a1a1aa 1px, transparent 1px);
  background-size: 12px 12px;
}`,
    },
    {
      id: "soft-horizon-wash",
      name: "Soft Horizon Wash",
      description: "Layered low-contrast radial glow designed to sit quietly behind editorial hero copy.",
      category: "Backgrounds",
      author: "@mateo.cruz",
      downloads: 13460,
      rating: 4.7,
      reviewed: true,
      preview: `
        <div class="pv-box pv-bg-wash">
          <span class="pv-bg-tag">radial · ambient wash</span>
        </div>`,
      code: `.bs-horizon-wash {
  background:
    radial-gradient(circle at 25% 25%, rgba(230, 184, 0, 0.16), transparent 58%),
    radial-gradient(circle at 80% 80%, rgba(0, 0, 0, 0.05), transparent 55%),
    var(--bg, #fafafa);
}`,
    },
    {
      id: "hairline-blueprint-grid",
      name: "Hairline Blueprint Grid",
      description: "Fine coordinate grid surface crafted for component previews and spec documentation.",
      category: "Backgrounds",
      author: "@elena.moroz",
      downloads: 10850,
      rating: 4.8,
      reviewed: true,
      preview: `
        <div class="pv-box pv-bg-grid">
          <span class="pv-bg-tag">18px · hairline grid</span>
        </div>`,
      code: `.bs-blueprint-grid {
  background-color: var(--surface, #ffffff);
  background-image:
    linear-gradient(to right, #ececef 1px, transparent 1px),
    linear-gradient(to bottom, #ececef 1px, transparent 1px);
  background-size: 18px 18px;
}`,
    },

    // Navigation
    {
      id: "crumb-path-strip",
      name: "Crumb Path Strip",
      description: "Truncation-safe breadcrumb trail with semantic list markup and current-page framing.",
      category: "Navigation",
      author: "@kieran.shaw",
      downloads: 15720,
      rating: 4.8,
      reviewed: true,
      preview: `
        <div class="pv-box pv-crumbs">
          <span>Shelf</span>
          <span class="pv-crumb-sep">/</span>
          <span>Cards</span>
          <span class="pv-crumb-sep">/</span>
          <span class="pv-crumb-current">Ledger</span>
        </div>`,
      code: `<nav aria-label="Breadcrumb" class="bs-crumbs">
  <ol>
    <li><a href="#shelf">Shelf</a></li>
    <li><a href="#cards">Cards</a></li>
    <li aria-current="page">Ledger</li>
  </ol>
</nav>`,
    },
    {
      id: "floating-section-rail",
      name: "Floating Section Rail",
      description: "Compact vertical anchor list with active bar indicator for long reference layouts.",
      category: "Navigation",
      author: "@priya.nair",
      downloads: 13910,
      rating: 4.9,
      reviewed: true,
      preview: `
        <div class="pv-box pv-rail">
          <span class="pv-rail-item">Overview</span>
          <span class="pv-rail-item is-active">Token roles</span>
          <span class="pv-rail-item">Keyboard map</span>
        </div>`,
      code: `<nav aria-label="On this page" class="bs-section-rail">
  <a href="#overview">Overview</a>
  <a href="#tokens" aria-current="location">Token roles</a>
  <a href="#keyboard">Keyboard map</a>
</nav>`,
    },
    {
      id: "compact-command-bar",
      name: "Compact Command Bar",
      description: "Single-row search launcher pairing a clear placeholder prompt with a keyboard shortcut pill.",
      category: "Navigation",
      author: "@jules.meyer",
      downloads: 21040,
      rating: 4.9,
      reviewed: true,
      preview: `
        <div class="pv-box pv-cmdbar">
          <span class="pv-cmd-left">
            <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
              <circle cx="7" cy="7" r="4.5"></circle>
              <path d="M10.5 10.5L14 14"></path>
            </svg>
            Jump to block...
          </span>
          <span class="pv-cmd-key">⌘K</span>
        </div>`,
      code: `<button type="button" class="bs-command-trigger" aria-haspopup="dialog">
  <span class="bs-command-placeholder">Jump to block...</span>
  <kbd class="bs-command-hint">Ctrl K</kbd>
</button>`,
    },

    // Forms
    {
      id: "labeled-token-input",
      name: "Labeled Token Input",
      description: "Text field with inline tag chips, active focus ring, and keyboard backspace removal.",
      category: "Forms",
      author: "@tessa.grant",
      downloads: 16280,
      rating: 4.8,
      reviewed: true,
      preview: `
        <div class="pv-box pv-token-input">
          <span class="pv-field-label">Filter tags</span>
          <div class="pv-token-box">
            <span class="pv-chip-mini">dialog ×</span>
            <span class="pv-chip-mini">light ×</span>
            <span class="pv-caret"></span>
          </div>
        </div>`,
      code: `<div class="bs-token-field">
  <label for="tags-input">Filter tags</label>
  <div class="bs-token-box">
    <span class="bs-tag">dialog</span>
    <span class="bs-tag">light</span>
    <input id="tags-input" type="text" placeholder="Add tag">
  </div>
</div>`,
    },
    {
      id: "range-filter-slider",
      name: "Range Filter Slider",
      description: "Clean numeric slider pairing tabular live bounds with high-contrast track framing.",
      category: "Forms",
      author: "@caleb.finn",
      downloads: 11640,
      rating: 4.7,
      reviewed: true,
      preview: `
        <div class="pv-box pv-slider">
          <div class="pv-slider-top">
            <span>Radius scale</span>
            <span class="pv-slider-val">6px – 14px</span>
          </div>
          <div class="pv-slider-track">
            <span class="pv-slider-fill"></span>
            <span class="pv-slider-thumb" style="left: 16%"></span>
            <span class="pv-slider-thumb" style="left: 74%"></span>
          </div>
        </div>`,
      code: `<div class="bs-range-group">
  <div class="bs-range-head">
    <label for="radius-range">Radius scale</label>
    <output for="radius-range">10px</output>
  </div>
  <input id="radius-range" type="range" min="4" max="20" value="10">
</div>`,
    },
    {
      id: "inline-otp-slots",
      name: "Inline OTP Slots",
      description: "Six-cell verification code group with crisp tabular numerals and active slot ring.",
      category: "Forms",
      author: "@nadia.ben",
      downloads: 14190,
      rating: 4.9,
      reviewed: true,
      preview: `
        <div class="pv-box pv-otp">
          <span class="pv-otp-cell">4</span>
          <span class="pv-otp-cell">8</span>
          <span class="pv-otp-cell">2</span>
          <span class="pv-otp-cell is-focus">9</span>
          <span class="pv-otp-cell"></span>
          <span class="pv-otp-cell"></span>
        </div>`,
      code: `<fieldset class="bs-otp-group">
  <legend>Verification code</legend>
  <input type="text" inputmode="numeric" maxlength="1" aria-label="Digit 1">
  <input type="text" inputmode="numeric" maxlength="1" aria-label="Digit 2">
  <input type="text" inputmode="numeric" maxlength="1" aria-label="Digit 3">
  <input type="text" inputmode="numeric" maxlength="1" aria-label="Digit 4">
</fieldset>`,
    },

    // Feedback
    {
      id: "quiet-status-toast",
      name: "Quiet Status Toast",
      description: "Non-blocking notification bar pairing a live status dot, message, and undo link.",
      category: "Feedback",
      author: "@arjun.rao",
      downloads: 20370,
      rating: 4.9,
      reviewed: true,
      preview: `
        <div class="pv-box pv-toast">
          <span class="pv-toast-left">
            <span class="pv-toast-dot"></span>
            Block saved to shelf
          </span>
          <span class="pv-toast-undo">Undo</span>
        </div>`,
      code: `<div class="bs-toast" role="status" aria-live="polite">
  <span class="bs-toast-dot" aria-hidden="true"></span>
  <p>Block saved to shelf</p>
  <button type="button" class="bs-toast-action">Undo</button>
</div>`,
    },
    {
      id: "inline-audit-banner",
      name: "Inline Audit Banner",
      description: "Compact callout strip for review notices, token warnings, and keyboard-safe dismissal.",
      category: "Feedback",
      author: "@freya.lind",
      downloads: 12410,
      rating: 4.7,
      reviewed: true,
      preview: `
        <div class="pv-box pv-banner">
          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:1px;">
            <circle cx="8" cy="8" r="6"></circle>
            <path d="M8 5.2v3.2M8 10.8h.01"></path>
          </svg>
          <span>Check custom focus contrast when using light tint surfaces.</span>
        </div>`,
      code: `<aside class="bs-audit-banner" role="note">
  <p>Check custom focus contrast when using light tint surfaces.</p>
  <button type="button" aria-label="Dismiss notice">Dismiss</button>
</aside>`,
    },
    {
      id: "step-progress-track",
      name: "Step Progress Track",
      description: "Three-stage horizontal progress track highlighting completed checks and the active step.",
      category: "Feedback",
      author: "@marcus.cole",
      downloads: 15080,
      rating: 4.8,
      reviewed: true,
      preview: `
        <div class="pv-box pv-steps">
          <span class="pv-step-node is-done">✓</span>
          <span class="pv-step-bar is-done"></span>
          <span class="pv-step-node is-now">2</span>
          <span class="pv-step-bar"></span>
          <span class="pv-step-node">3</span>
        </div>`,
      code: `<ol class="bs-step-track" aria-label="Review progress">
  <li data-state="done">Scanned</li>
  <li data-state="current" aria-current="step">Rendered</li>
  <li data-state="pending">Approved</li>
</ol>`,
    },

    // Data display
    {
      id: "sparkline-activity-strip",
      name: "Sparkline Activity Strip",
      description: "Inline vector trend line with highlighted peak point and tabular period readout.",
      category: "Data display",
      author: "@yuna.chen",
      downloads: 18950,
      rating: 4.9,
      reviewed: true,
      preview: `
        <div class="pv-box pv-spark">
          <div class="pv-spark-top">
            <span>Weekly pulls</span>
            <strong>3,240</strong>
          </div>
          <svg viewBox="0 0 220 46" width="100%" height="46" fill="none">
            <path d="M4 38 L34 30 L64 34 L94 20 L124 24 L154 12 L184 16 L214 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--accent)"></path>
            <circle cx="214" cy="6" r="3.5" fill="currentColor" style="color: var(--accent)"></circle>
          </svg>
        </div>`,
      code: `<figure class="bs-sparkline">
  <figcaption>Weekly pulls — <strong>3,240</strong></figcaption>
  <svg viewBox="0 0 220 46" role="img" aria-label="Upward weekly trend">
    <path d="M4 38 L64 34 L124 24 L184 16 L214 6" fill="none" stroke="currentColor" stroke-width="2" />
  </svg>
</figure>`,
    },
    {
      id: "compact-quota-meter",
      name: "Compact Quota Meter",
      description: "Segmented horizontal capacity bar paired with crisp tabular usage totals.",
      category: "Data display",
      author: "@jonah.reed",
      downloads: 13120,
      rating: 4.8,
      reviewed: true,
      preview: `
        <div class="pv-box pv-quota">
          <div class="pv-quota-top">
            <span>Catalog quota</span>
            <span>68 / 100</span>
          </div>
          <div class="pv-quota-bars">
            <i style="background: var(--gold-dark);"></i>
            <i style="background: var(--gold);"></i>
            <i style="background: var(--gold-light);"></i>
            <i style="background: var(--surface-subtle);"></i>
          </div>
        </div>`,
      code: `<div class="bs-quota-meter">
  <div class="bs-quota-head">
    <span>Catalog quota</span>
    <span>68 / 100</span>
  </div>
  <meter min="0" max="100" value="68">68 of 100</meter>
</div>`,
    },
    {
      id: "key-value-spec-sheet",
      name: "Key-Value Spec Sheet",
      description: "Aligned definition list formatted for technical component properties and mono values.",
      category: "Data display",
      author: "@ines.duarte",
      downloads: 10490,
      rating: 4.7,
      reviewed: true,
      preview: `
        <div class="pv-box pv-spec">
          <div class="pv-spec-row">
            <span class="pv-spec-key">Dependencies</span>
            <span class="pv-spec-val">0</span>
          </div>
          <div class="pv-spec-row">
            <span class="pv-spec-key">Motion safe</span>
            <span class="pv-spec-val">true</span>
          </div>
          <div class="pv-spec-row">
            <span class="pv-spec-key">Target width</span>
            <span class="pv-spec-val">390px+</span>
          </div>
        </div>`,
      code: `<dl class="bs-spec-sheet">
  <div class="bs-spec-row"><dt>Dependencies</dt><dd>0</dd></div>
  <div class="bs-spec-row"><dt>Motion safe</dt><dd>true</dd></div>
  <div class="bs-spec-row"><dt>Target width</dt><dd>390px+</dd></div>
</dl>`,
    },
  ];

  // State
  const state = {
    search: "",
    category: "All",
    sort: "downloads",
    savedOnly: false,
    savedIds: loadSavedIds(),
    activeDetailId: null,
    paletteMatches: [],
    paletteIndex: 0,
  };

  // Focus restoration tracker for dialogs opened programmatically (e.g., Cmd/Ctrl+K)
  const dialogInvokers = new WeakMap();
  let skipNextPaletteFocusRestore = false;
  let copyResetTimer = null;
  let highlightTimer = null;

  // DOM references
  const statComponentsEl = document.getElementById("stat-components");
  const statCategoriesEl = document.getElementById("stat-categories");
  const statReviewsEl = document.getElementById("stat-reviews");
  const statRatingEl = document.getElementById("stat-rating");

  const searchInput = document.getElementById("catalog-search");
  const sortSelect = document.getElementById("catalog-sort");
  const savedOnlyBtn = document.getElementById("saved-only-toggle");
  const savedCountEl = document.getElementById("saved-count");
  const categoryChipsEl = document.getElementById("category-chips");
  const resultCountEl = document.getElementById("result-count");
  const catalogGridEl = document.getElementById("catalog-grid");
  const emptyStateEl = document.getElementById("empty-state");
  const clearFiltersBtn = document.getElementById("clear-filters-btn");

  const siteHeaderEl = document.getElementById("top");
  const headerSearchBtn = document.getElementById("header-search-btn");
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNavPanel = document.getElementById("mobile-nav-panel");

  const openPaletteBtn = document.getElementById("open-palette-btn");
  const shortcutLabelEl = document.getElementById("palette-shortcut-label");

  const connectDialog = document.getElementById("connect-dialog");
  const paletteDialog = document.getElementById("palette-dialog");
  const paletteInput = document.getElementById("palette-input");
  const paletteResultsEl = document.getElementById("palette-results");
  const paletteEmptyEl = document.getElementById("palette-empty");

  const detailDialog = document.getElementById("detail-dialog");
  const detailCategoryEl = document.getElementById("detail-category");
  const detailTitleEl = document.getElementById("detail-dialog-title");
  const detailMetaEl = document.getElementById("detail-meta");
  const detailSaveBtn = document.getElementById("detail-save-btn");
  const detailPreviewEl = document.getElementById("detail-preview");
  const detailDescriptionEl = document.getElementById("detail-description");
  const detailCodeEl = document.getElementById("detail-code");
  const copyCodeBtn = document.getElementById("copy-code-btn");
  const copyStatusEl = document.getElementById("copy-status");

  // Helpers
  function loadSavedIds() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      const validIds = new Set(COMPONENTS.map((c) => c.id));
      return new Set(parsed.filter((id) => typeof id === "string" && validIds.has(id)));
    } catch {
      return new Set();
    }
  }

  function persistSavedIds() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.savedIds]));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }

  function formatDownloads(num) {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return String(num);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function openModalDialog(dialog, invoker) {
    if (!dialog) return;
    if (dialog.open) return;
    dialogInvokers.set(dialog, invoker || document.activeElement);
    dialog.showModal();
  }

  function restoreDialogFocus(dialog) {
    const invoker = dialogInvokers.get(dialog);
    dialogInvokers.delete(dialog);
    if (invoker && typeof invoker.focus === "function" && document.contains(invoker)) {
      if (document.activeElement === document.body || !document.activeElement) {
        invoker.focus();
      }
    }
  }

  // Hero stats computed from COMPONENTS
  function renderHeroStats() {
    const total = COMPONENTS.length;
    const categoryCount = new Set(COMPONENTS.map((c) => c.category)).size;
    const reviewedCount = COMPONENTS.filter((c) => c.reviewed).length;
    const avgRating =
      COMPONENTS.reduce((sum, c) => sum + c.rating, 0) / Math.max(total, 1);

    statComponentsEl.textContent = String(total);
    statCategoriesEl.textContent = String(categoryCount);
    statReviewsEl.textContent = `${reviewedCount} / ${total}`;
    statRatingEl.textContent = avgRating.toFixed(2);
  }

  // Category filter chips with counts
  function renderCategoryChips() {
    const counts = new Map();
    for (const cat of CATEGORIES) counts.set(cat, 0);
    for (const item of COMPONENTS) {
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    }

    const chips = [
      { label: "All", count: COMPONENTS.length },
      ...CATEGORIES.map((cat) => ({ label: cat, count: counts.get(cat) || 0 })),
    ];

    categoryChipsEl.innerHTML = chips
      .map((chip) => {
        const isActive = state.category === chip.label;
        return `<button type="button" class="category-chip" data-category="${escapeHtml(chip.label)}" aria-pressed="${isActive}">
          <span>${escapeHtml(chip.label)}</span>
          <span class="chip-count">${chip.count}</span>
        </button>`;
      })
      .join("");
  }

  function getFilteredComponents() {
    const query = state.search.trim().toLowerCase();

    const filtered = COMPONENTS.filter((item) => {
      if (state.category !== "All" && item.category !== state.category) {
        return false;
      }
      if (state.savedOnly && !state.savedIds.has(item.id)) {
        return false;
      }
      if (query) {
        const haystack = `${item.name} ${item.description} ${item.category} ${item.author}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (state.sort === "rating") {
        const diff = b.rating - a.rating;
        return diff !== 0 ? diff : b.downloads - a.downloads;
      }
      if (state.sort === "name") {
        return a.name.localeCompare(b.name);
      }
      return b.downloads - a.downloads;
    });

    return filtered;
  }

  function updateSavedIndicators() {
    savedCountEl.textContent = String(state.savedIds.size);
    savedOnlyBtn.setAttribute("aria-pressed", String(state.savedOnly));

    if (state.activeDetailId) {
      const comp = COMPONENTS.find((c) => c.id === state.activeDetailId);
      const isSaved = state.savedIds.has(state.activeDetailId);
      detailSaveBtn.setAttribute("aria-pressed", String(isSaved));
      detailSaveBtn.setAttribute(
        "aria-label",
        isSaved ? `Remove ${comp ? comp.name : "component"} from saved` : `Save ${comp ? comp.name : "component"}`
      );
    }
  }

  function renderCatalog() {
    const items = getFilteredComponents();
    const total = COMPONENTS.length;

    resultCountEl.textContent =
      items.length === total
        ? `Showing ${total} of ${total} blocks`
        : `Showing ${items.length} of ${total} blocks`;

    updateSavedIndicators();

    if (items.length === 0) {
      catalogGridEl.innerHTML = "";
      emptyStateEl.hidden = false;
      return;
    }

    emptyStateEl.hidden = true;

    catalogGridEl.innerHTML = items
      .map((item) => {
        const isSaved = state.savedIds.has(item.id);
        const saveLabel = isSaved ? `Remove ${item.name} from saved` : `Save ${item.name}`;

        return `<article class="component-card" data-id="${escapeHtml(item.id)}">
          <div class="component-card-inner">
            <div class="card-preview" aria-hidden="true">${item.preview}</div>
            <div class="card-content">
              <div class="card-top">
                <h3 class="card-title-wrap">
                  <button type="button" class="card-open-btn" data-open-detail="${escapeHtml(item.id)}">${escapeHtml(item.name)}</button>
                </h3>
                <button type="button" class="icon-btn save-btn" data-toggle-save="${escapeHtml(item.id)}" aria-pressed="${isSaved}" aria-label="${escapeHtml(saveLabel)}">
                  <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4 2.5h8a1 1 0 0 1 1 1v10l-5-3-5 3v-10a1 1 0 0 1 1-1z"></path>
                  </svg>
                </button>
              </div>
              <p class="card-desc">${escapeHtml(item.description)}</p>
              <div class="card-meta">
                <span class="badge-category">${escapeHtml(item.category)}</span>
                <span class="card-author">${escapeHtml(item.author)}</span>
              </div>
              <div class="card-footer">
                <span class="card-stat" aria-label="${item.downloads.toLocaleString()} downloads">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M8 2.5v7.5"></path>
                    <path d="M5 7.5L8 10.5l3-3"></path>
                    <path d="M3 12.5h10"></path>
                  </svg>
                  ${formatDownloads(item.downloads)}
                </span>
                <span class="card-stat card-stat-rating" aria-label="Rated ${item.rating.toFixed(1)} out of 5">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
                    <path d="M8 2l1.8 3.7 4 .6-2.9 2.8.7 4L8 11.2 4.4 13.1l.7-4-2.9-2.8 4-.6L8 2z"></path>
                  </svg>
                  ${item.rating.toFixed(1)}
                </span>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function toggleSaved(id) {
    if (state.savedIds.has(id)) {
      state.savedIds.delete(id);
    } else {
      state.savedIds.add(id);
    }
    persistSavedIds();
    updateSavedIndicators();

    if (state.savedOnly) {
      renderCatalog();
    } else {
      const cardBtn = catalogGridEl.querySelector(`[data-toggle-save="${CSS.escape(id)}"]`);
      if (cardBtn) {
        const comp = COMPONENTS.find((c) => c.id === id);
        const isSaved = state.savedIds.has(id);
        cardBtn.setAttribute("aria-pressed", String(isSaved));
        cardBtn.setAttribute(
          "aria-label",
          isSaved ? `Remove ${comp ? comp.name : "component"} from saved` : `Save ${comp ? comp.name : "component"}`
        );
      }
    }
  }

  // Detail modal
  function openDetail(id, invoker) {
    const comp = COMPONENTS.find((c) => c.id === id);
    if (!comp) return;

    state.activeDetailId = comp.id;
    detailCategoryEl.textContent = comp.category;
    detailTitleEl.textContent = comp.name;
    detailMetaEl.textContent = `${comp.author} · ${comp.downloads.toLocaleString()} downloads · ${comp.rating.toFixed(1)} rating`;
    detailPreviewEl.innerHTML = comp.preview;
    detailDescriptionEl.textContent = comp.description;
    detailCodeEl.textContent = comp.code;

    copyStatusEl.textContent = "";
    copyCodeBtn.textContent = "Copy snippet";
    if (copyResetTimer) {
      window.clearTimeout(copyResetTimer);
      copyResetTimer = null;
    }

    updateSavedIndicators();
    openModalDialog(detailDialog, invoker);
  }

  async function copyActiveSnippet() {
    const comp = COMPONENTS.find((c) => c.id === state.activeDetailId);
    if (!comp) return;

    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(comp.code);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const area = document.createElement("textarea");
      area.value = comp.code;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      area.remove();
    }

    copyStatusEl.textContent = copied ? "Copied to clipboard" : "Snippet selected";
    copyCodeBtn.textContent = copied ? "Copied" : "Copy snippet";

    if (copyResetTimer) window.clearTimeout(copyResetTimer);
    copyResetTimer = window.setTimeout(() => {
      copyStatusEl.textContent = "";
      copyCodeBtn.textContent = "Copy snippet";
      copyResetTimer = null;
    }, 2200);
  }

  // Command palette
  function renderPaletteResults() {
    const q = paletteInput.value.trim().toLowerCase();
    state.paletteMatches = COMPONENTS.filter((item) => {
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q)
      );
    });

    if (state.paletteIndex >= state.paletteMatches.length) {
      state.paletteIndex = 0;
    }

    if (state.paletteMatches.length === 0) {
      paletteResultsEl.innerHTML = "";
      paletteEmptyEl.hidden = false;
      return;
    }

    paletteEmptyEl.hidden = true;
    paletteResultsEl.innerHTML = state.paletteMatches
      .map((item, idx) => {
        const selected = idx === state.paletteIndex;
        return `<li role="presentation">
          <button
            type="button"
            class="palette-option"
            role="option"
            data-palette-id="${escapeHtml(item.id)}"
            data-palette-index="${idx}"
            aria-selected="${selected}"
          >
            <span class="palette-option-main">
              <span class="palette-option-name">${escapeHtml(item.name)}</span>
              <span class="palette-option-desc">${escapeHtml(item.description)}</span>
            </span>
            <span class="palette-option-side">
              <span class="badge-category">${escapeHtml(item.category)}</span>
              <span class="palette-option-count">${formatDownloads(item.downloads)}</span>
            </span>
          </button>
        </li>`;
      })
      .join("");
  }

  function updatePaletteHighlight() {
    const options = paletteResultsEl.querySelectorAll(".palette-option");
    options.forEach((btn, idx) => {
      const selected = idx === state.paletteIndex;
      btn.setAttribute("aria-selected", String(selected));
      if (selected) {
        btn.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function openPalette(invoker) {
    if (connectDialog.open) connectDialog.close();
    if (detailDialog.open) detailDialog.close();
    paletteInput.value = "";
    state.paletteIndex = 0;
    renderPaletteResults();
    openModalDialog(paletteDialog, invoker);
    paletteInput.focus();
  }

  function jumpToComponent(id) {
    const needsReset =
      state.search.trim() !== "" ||
      state.category !== "All" ||
      (state.savedOnly && !state.savedIds.has(id));

    if (needsReset) {
      state.search = "";
      state.category = "All";
      state.savedOnly = false;
      searchInput.value = "";
      renderCategoryChips();
      renderCatalog();
    }

    skipNextPaletteFocusRestore = true;
    paletteDialog.close();

    const card = catalogGridEl.querySelector(`.component-card[data-id="${CSS.escape(id)}"]`);
    if (!card) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });

    catalogGridEl.querySelectorAll(".component-card.is-highlighted").forEach((el) => {
      el.classList.remove("is-highlighted");
    });
    card.classList.add("is-highlighted");

    const openBtn = card.querySelector(".card-open-btn");
    if (openBtn) openBtn.focus({ preventScroll: true });

    if (highlightTimer) window.clearTimeout(highlightTimer);
    highlightTimer = window.setTimeout(() => {
      card.classList.remove("is-highlighted");
      highlightTimer = null;
    }, 1800);
  }

  // Event wiring
  function bindEvents() {
    // Platform-aware shortcut hint
    const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
    shortcutLabelEl.textContent = isApple ? "⌘K" : "Ctrl K";

    // Inert nav links
    document.querySelectorAll('[data-inert="true"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
      });
    });

    // Open Connect dialog buttons
    document.querySelectorAll("[data-open-connect]").forEach((btn) => {
      btn.addEventListener("click", () => openModalDialog(connectDialog, btn));
    });

    // Catalog search
    searchInput.addEventListener("input", () => {
      state.search = searchInput.value;
      renderCatalog();
    });

    // Sort select
    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      renderCatalog();
    });

    // Saved-only toggle
    savedOnlyBtn.addEventListener("click", () => {
      state.savedOnly = !state.savedOnly;
      renderCatalog();
    });

    // Category filter chips
    categoryChipsEl.addEventListener("click", (event) => {
      const chip = event.target.closest(".category-chip");
      if (!chip) return;
      state.category = chip.dataset.category || "All";
      renderCategoryChips();
      renderCatalog();
    });

    // Clear filters in empty state
    clearFiltersBtn.addEventListener("click", () => {
      state.search = "";
      state.category = "All";
      state.savedOnly = false;
      searchInput.value = "";
      renderCategoryChips();
      renderCatalog();
      searchInput.focus();
    });

    // Catalog card interactions (open detail or toggle save)
    catalogGridEl.addEventListener("click", (event) => {
      const saveBtn = event.target.closest("[data-toggle-save]");
      if (saveBtn) {
        event.stopPropagation();
        toggleSaved(saveBtn.dataset.toggleSave);
        return;
      }

      const openBtn = event.target.closest("[data-open-detail]");
      if (openBtn) {
        openDetail(openBtn.dataset.openDetail, openBtn);
      }
    });

    // Detail modal save & copy
    detailSaveBtn.addEventListener("click", () => {
      if (state.activeDetailId) {
        toggleSaved(state.activeDetailId);
      }
    });

    copyCodeBtn.addEventListener("click", () => {
      copyActiveSnippet();
    });

    // Command palette triggers & keyboard navigation
    if (headerSearchBtn) {
      headerSearchBtn.addEventListener("click", () => openPalette(headerSearchBtn));
    }
    openPaletteBtn.addEventListener("click", () => openPalette(openPaletteBtn));
    document.querySelectorAll("[data-open-palette]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (mobileMenuBtn && mobileNavPanel && !mobileNavPanel.hidden) {
          mobileMenuBtn.setAttribute("aria-expanded", "false");
          mobileNavPanel.hidden = true;
        }
        openPalette(btn);
      });
    });

    // Optional header appearance toggle button
    if (themeToggleBtn && siteHeaderEl) {
      themeToggleBtn.addEventListener("click", () => {
        const isDark = themeToggleBtn.getAttribute("aria-pressed") === "true";
        const nextDark = !isDark;
        themeToggleBtn.setAttribute("aria-pressed", String(nextDark));
        if (nextDark) {
          siteHeaderEl.setAttribute("data-header-theme", "dark");
        } else {
          siteHeaderEl.removeAttribute("data-header-theme");
        }
      });
    }

    // Mobile header menu toggle
    if (mobileMenuBtn && mobileNavPanel) {
      const setMobileMenu = (open) => {
        mobileMenuBtn.setAttribute("aria-expanded", String(open));
        mobileNavPanel.hidden = !open;
      };

      mobileMenuBtn.addEventListener("click", () => {
        const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
        setMobileMenu(!expanded);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !mobileNavPanel.hidden) {
          setMobileMenu(false);
          mobileMenuBtn.focus();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 1060 && !mobileNavPanel.hidden) {
          setMobileMenu(false);
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (paletteDialog.open) {
          paletteDialog.close();
        } else {
          openPalette(document.activeElement);
        }
      }
    });

    paletteInput.addEventListener("input", () => {
      state.paletteIndex = 0;
      renderPaletteResults();
    });

    paletteDialog.addEventListener("keydown", (event) => {
      if (state.paletteMatches.length === 0) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        state.paletteIndex = (state.paletteIndex + 1) % state.paletteMatches.length;
        updatePaletteHighlight();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        state.paletteIndex =
          (state.paletteIndex - 1 + state.paletteMatches.length) % state.paletteMatches.length;
        updatePaletteHighlight();
      } else if (event.key === "Enter") {
        const active = document.activeElement;
        if (active && active.closest('form[method="dialog"]')) return;
        event.preventDefault();
        const chosen = state.paletteMatches[state.paletteIndex];
        if (chosen) jumpToComponent(chosen.id);
      }
    });

    paletteResultsEl.addEventListener("click", (event) => {
      const option = event.target.closest("[data-palette-id]");
      if (!option) return;
      jumpToComponent(option.dataset.paletteId);
    });

    // Dialog close cleanup & returnValue reset
    [connectDialog, paletteDialog, detailDialog].forEach((dialog) => {
      dialog.addEventListener("close", () => {
        dialog.returnValue = "";
        if (dialog === detailDialog) {
          state.activeDetailId = null;
        }
        if (dialog === paletteDialog && skipNextPaletteFocusRestore) {
          skipNextPaletteFocusRestore = false;
          dialogInvokers.delete(dialog);
          return;
        }
        restoreDialogFocus(dialog);
      });
    });

    // Progressive enhancement fallback for closedby="any" (light dismiss)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (event, dialog) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
        let pressedOutside = false;
        dialog.addEventListener("pointerdown", (event) => {
          pressedOutside = isOutside(event, dialog);
        });
        dialog.addEventListener("pointerup", (event) => {
          if (pressedOutside && isOutside(event, dialog)) {
            dialog.close();
          }
        });
      });
    }

    // Progressive enhancement fallback for exclusive <details name="...">
    if (!Object.hasOwn(HTMLDetailsElement.prototype, "name")) {
      document.addEventListener(
        "toggle",
        (event) => {
          const details = event.target;
          if (!(details instanceof HTMLDetailsElement) || !details.open || !details.hasAttribute("name")) {
            return;
          }
          const groupName = CSS.escape(details.getAttribute("name"));
          document.querySelectorAll(`details[name="${groupName}"]`).forEach((other) => {
            if (other !== details) other.open = false;
          });
        },
        { capture: true }
      );
    }
  }

  // Initialize
  renderHeroStats();
  renderCategoryChips();
  renderCatalog();
  bindEvents();
})();
