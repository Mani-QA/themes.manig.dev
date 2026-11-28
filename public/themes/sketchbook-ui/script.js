(() => {
  "use strict";

  /* ==========================================================================
     Editable Placeholder Data
     Replace entries below to customize Sketchbook UI for your own library.
     ========================================================================== */

  const STORAGE_KEY = "sketchbook-ui-display-v1";

  const SITE_STATS = [
    { value: "10", label: "Interactive primitives" },
    { value: "4", label: "Ready layout blocks" },
    { value: "0", label: "External asset requests" },
    { value: "2", label: "Density & motion modes" },
  ];

  const WHY_FEATURES = [
    {
      stamp: "01",
      title: "Native HTML Controls",
      body: "Built around standard checkboxes, switches, range inputs, tables, and modal dialogs so keyboard behavior works right out of the box.",
    },
    {
      stamp: "02",
      title: "Tactile Ink Styling",
      body: "Irregular ink outlines, offset shadows, CSS tape strips, and wire paperclips give technical documentation a friendly notebook feel.",
    },
    {
      stamp: "03",
      title: "Zero External Assets",
      body: "System font stacks, pure CSS textures, and inline vector strokes keep every page fast, offline-ready, and self-contained.",
    },
    {
      stamp: "04",
      title: "Calm Reading Rhythm",
      body: "Switch between Comfortable and Compact density or turn on Reduced motion from the top bar whenever you want a quieter desk.",
    },
  ];

  const HOW_STEPS = [
    {
      num: "01",
      title: "Attach the local stylesheet",
      desc: "Include the theme sheet and pick your starting density and motion attributes on the document root.",
      label: "index.html",
      code: `<html lang="en" data-density="comfortable" data-motion="full">\n  <link rel="stylesheet" href="./style.css">\n</html>`,
    },
    {
      num: "02",
      title: "Tune the desk tokens",
      desc: "Adjust the mint desk canvas, cream paper surface, ink width, or orange highlight in a single token block.",
      label: "tokens.css",
      code: `:root {\n  --desk-bg: #d4eee0;\n  --paper-bg: #fdf9ee;\n  --orange: #ff7b3b;\n  --yellow: #ffe266;\n}`,
    },
    {
      num: "03",
      title: "Pin a paper sheet",
      desc: "Wrap content in a cream paper sheet, add a CSS tape strip or clip, and drop in native buttons or controls.",
      label: "sheet.html",
      code: `<section class="paper-sheet">\n  <span class="sb-tape sb-tape--top" aria-hidden="true"></span>\n  <h2>Studio Note</h2>\n  <button type="button" class="sb-btn sb-btn--primary">Save draft</button>\n</section>`,
    },
  ];

  const CHART_SERIES = {
    current: {
      label: "This week",
      totalNote: "42 sketches reviewed",
      rows: [
        { day: "Mon", sketches: 6, done: "80%" },
        { day: "Tue", sketches: 11, done: "92%" },
        { day: "Wed", sketches: 8, done: "75%" },
        { day: "Thu", sketches: 10, done: "88%" },
        { day: "Fri", sketches: 7, done: "95%" },
      ],
    },
    previous: {
      label: "Last week",
      totalNote: "34 sketches reviewed",
      rows: [
        { day: "Mon", sketches: 5, done: "70%" },
        { day: "Tue", sketches: 7, done: "84%" },
        { day: "Wed", sketches: 9, done: "90%" },
        { day: "Thu", sketches: 6, done: "78%" },
        { day: "Fri", sketches: 7, done: "85%" },
      ],
    },
  };

  const CALENDAR_MONTHS = [
    {
      id: "2026-10",
      label: "October 2026",
      startDow: 4, // Thu
      days: 31,
      defaultDay: 12,
      notes: {
        4: "Drafted mint desk background palette",
        12: "Component pin-up: Paper Switch & Slider",
        19: "Accessibility keyboard walkthrough",
        27: "Released internal draft v1.3",
      },
    },
    {
      id: "2026-11",
      label: "November 2026",
      startDow: 0, // Sun
      days: 30,
      defaultDay: 14,
      notes: {
        3: "Added CSS tape and wire clip tokens",
        14: "Quarterly layout pin-up on Studio Desk",
        21: "Reviewed compact density spacing scale",
        28: "Sketchbook UI v1.4 docs snapshot",
      },
    },
    {
      id: "2026-12",
      label: "December 2026",
      startDow: 2, // Tue
      days: 31,
      defaultDay: 9,
      notes: {
        2: "Calendar & chat demo refinements",
        9: "Holiday desk cleanup & token audit",
        18: "Archive annual sample sheets",
      },
    },
  ];

  const INITIAL_CHAT = [
    { author: "Mina", time: "09:14", self: false, text: "Pinned the new cream hero sheet on the desk. Mind checking the orange button contrast?" },
    { author: "Toby", time: "09:16", self: true, text: "Checked! Dark ink on warm orange reads cleanly in both densities." },
    { author: "Mina", time: "09:18", self: false, text: "Awesome. Adding the month calendar note strip next." },
  ];

  const COMPONENT_CATEGORIES = [
    {
      id: "inputs",
      name: "Inputs & Controls",
      openByDefault: true,
      items: ["ink-button", "paper-switch", "margin-slider", "sketch-checkbox"],
    },
    {
      id: "feedback",
      name: "Navigation & Feedback",
      openByDefault: true,
      items: ["binder-tabs", "sticky-toast", "dialog-sheet"],
    },
    {
      id: "data",
      name: "Data & Studio",
      openByDefault: false,
      items: ["chalk-bar-chart", "month-calendar", "margin-chat"],
    },
  ];

  const COMPONENTS = [
    {
      slug: "ink-button",
      name: "Ink Button",
      category: "Inputs & Controls",
      summary: "Press-in tactile buttons with irregular ink outlines, offset shadows, and orange, yellow, or cream tones.",
      props: [
        { name: "class", type: "string", def: "sb-btn", desc: "Base ink button styling and tactile press shadow." },
        { name: "sb-btn--primary", type: "modifier", def: "false", desc: "Applies warm orange primary action fill." },
        { name: "sb-btn--yellow", type: "modifier", def: "false", desc: "Applies active highlight yellow fill." },
        { name: "sb-btn--sm", type: "modifier", def: "false", desc: "Compact sizing for toolbars and table actions." },
        { name: "aria-pressed", type: "boolean", def: "undefined", desc: "Turns any button into a pressed toggle state." },
      ],
      snippet: `<div class="demo-form-buttons">\n  <button type="button" class="sb-btn sb-btn--primary">Publish note</button>\n  <button type="button" class="sb-btn sb-btn--yellow">Pin sheet</button>\n  <button type="button" class="sb-btn">Cancel</button>\n</div>`,
    },
    {
      slug: "paper-switch",
      name: "Paper Switch",
      category: "Inputs & Controls",
      summary: "Native checkbox styled with role=\"switch\" for instant binary desk preferences with ink pill geometry.",
      props: [
        { name: "type", type: "attribute", def: "checkbox", desc: "Uses a native checkbox element for built-in Space activation." },
        { name: "role", type: "attribute", def: "switch", desc: "Communicates on/off toggle semantics to assistive tools." },
        { name: "checked", type: "boolean", def: "false", desc: "Shifts thumb right and fills track with green accent." },
        { name: "disabled", type: "boolean", def: "false", desc: "Prevents interaction when a setting is locked." },
      ],
      snippet: `<label class="switch-row">\n  <span class="switch-title">Snap alignment guides</span>\n  <input type="checkbox" role="switch" class="sb-switch" checked>\n</label>`,
    },
    {
      slug: "margin-slider",
      name: "Margin Slider",
      category: "Inputs & Controls",
      summary: "Native range input with an orange ink thumb and live value readout for tuning stroke weight or zoom.",
      props: [
        { name: "min / max", type: "number", def: "1 / 8", desc: "Defines the numeric boundaries for the range track." },
        { name: "step", type: "number", def: "1", desc: "Increment per arrow key press or thumb drag." },
        { name: "value", type: "number", def: "3", desc: "Initial numeric value displayed beside the label." },
        { name: "aria-label", type: "string", def: "required", desc: "Labels the slider when no visible label element wraps it." },
      ],
      snippet: `<label class="sb-field">\n  <span class="sb-label">Outline weight: 3px</span>\n  <input type="range" class="sb-range" min="1" max="8" value="3">\n</label>`,
    },
    {
      slug: "sketch-checkbox",
      name: "Sketch Checkbox",
      category: "Inputs & Controls",
      summary: "Hand-inked square checkbox with yellow check fill and crossed-out completed label state.",
      props: [
        { name: "type", type: "attribute", def: "checkbox", desc: "Standard form checkbox with native keyboard focus." },
        { name: "checked", type: "boolean", def: "false", desc: "Displays the ink checkmark and strikes through sibling text." },
        { name: "name", type: "string", def: "optional", desc: "Groups related checklist choices cleanly." },
      ],
      snippet: `<label class="check-row">\n  <input type="checkbox" class="sb-checkbox" checked>\n  <span class="check-text">Check ink contrast ratios</span>\n</label>`,
    },
    {
      slug: "binder-tabs",
      name: "Binder Tabs",
      category: "Navigation & Feedback",
      summary: "Single-row accessible tablist with yellow active highlight, orange border underline, and arrow-key navigation.",
      props: [
        { name: "role=\"tablist\"", type: "attribute", def: "required", desc: "Container for tab buttons; scrolls horizontally when tight." },
        { name: "aria-selected", type: "boolean", def: "false", desc: "Drives both accessible selection and active yellow styling." },
        { name: "hidden", type: "boolean", def: "true", desc: "Applied to inactive role=\"tabpanel\" containers." },
      ],
      snippet: `<div class="sb-tablist" role="tablist" aria-label="Sheet tabs">\n  <button type="button" class="sb-tab" role="tab" aria-selected="true">Notes</button>\n  <button type="button" class="sb-tab" role="tab" aria-selected="false">Tokens</button>\n</div>`,
    },
    {
      slug: "sticky-toast",
      name: "Sticky Toast",
      category: "Navigation & Feedback",
      summary: "Stackable cream notification cards announced via an aria-live polite region with one-click dismissal.",
      props: [
        { name: "tone", type: "success | info | warn", def: "info", desc: "Sets the thick left accent band (green, yellow, or orange)." },
        { name: "title", type: "string", def: "Notice", desc: "Short bold headline for the notification card." },
        { name: "message", type: "string", def: "empty", desc: "One-line follow-up detail shown beneath the headline." },
      ],
      snippet: `<div class="toast-card toast-card--success" role="status">\n  <div>\n    <p class="toast-title">Draft saved</p>\n    <p class="toast-msg">Pinned locally on the current desk.</p>\n  </div>\n  <button type="button" class="toast-dismiss" aria-label="Dismiss">x</button>\n</div>`,
    },
    {
      slug: "dialog-sheet",
      name: "Dialog Sheet",
      category: "Navigation & Feedback",
      summary: "Native modal <dialog> sheet with CSS tape accent, Esc handling, top-layer backdrop, and focus return.",
      props: [
        { name: "closedby", type: "any | closerequest", def: "any", desc: "Enables backdrop click dismissal alongside Escape." },
        { name: "aria-labelledby", type: "idref", def: "required", desc: "Points to the dialog's level-1 heading for screen readers." },
        { name: "method=\"dialog\"", type: "form attr", def: "dialog", desc: "Closes the modal natively when a form button is clicked." },
      ],
      snippet: `<dialog class="sb-dialog" closedby="any" aria-labelledby="note-dlg-title">\n  <div class="dialog-sheet">\n    <h1 id="note-dlg-title" class="dialog-title">Quick Note</h1>\n    <form method="dialog"><button class="sb-btn sb-btn--primary">Close</button></form>\n  </div>\n</dialog>`,
    },
    {
      slug: "chalk-bar-chart",
      name: "Chalk Bar Chart",
      category: "Data & Studio",
      summary: "Green hatched CSS bar chart paired with an accessible data table and interactive period toggle.",
      props: [
        { name: "series", type: "current | previous", def: "current", desc: "Switches both bar heights and table rows together." },
        { name: "rows", type: "Array<Row>", def: "5 days", desc: "Placeholder weekday labels, counts, and completion ratios." },
      ],
      snippet: `<div class="bar-chart" aria-hidden="true">\n  <div class="bar-col">\n    <span class="bar-val">11</span>\n    <div class="bar-track"><div class="bar-fill" style="height: 92%"></div></div>\n    <span class="bar-day">Tue</span>\n  </div>\n</div>`,
    },
    {
      slug: "month-calendar",
      name: "Month Calendar",
      category: "Data & Studio",
      summary: "Compact month switcher with clickable date tiles, highlighted note days, and an inline caption bar.",
      props: [
        { name: "monthIndex", type: "number", def: "1", desc: "Selects which placeholder month from CALENDAR_MONTHS is shown." },
        { name: "selectedDay", type: "number", def: "14", desc: "Marks the active date tile with yellow highlight and offset ink." },
      ],
      snippet: `<div class="cal-header">\n  <button type="button" class="sb-btn sb-btn--sm">Prev</button>\n  <span class="cal-month-label">November 2026</span>\n  <button type="button" class="sb-btn sb-btn--sm">Next</button>\n</div>`,
    },
    {
      slug: "margin-chat",
      name: "Margin Chat",
      category: "Data & Studio",
      summary: "Hand-drawn studio conversation thread with speech bubbles, quick-reply chips, and local message composer.",
      props: [
        { name: "messages", type: "Array<Msg>", def: "3 items", desc: "Ordered list of author, timestamp, alignment, and text." },
        { name: "quickReplies", type: "string[]", def: "3 chips", desc: "One-click placeholder responses appended to the thread." },
      ],
      snippet: `<div class="chat-msg chat-msg--self">\n  <div class="chat-meta"><span>Toby</span><span>09:16</span></div>\n  <div>Dark ink on warm orange reads cleanly in both densities.</div>\n</div>`,
    },
  ];

  const BLOCKS_DATA = [
    {
      id: "desk-signin",
      name: "Desk Sign-In Card",
      tag: "Auth block",
      desc: "A tilted cream paper card pinned with a CSS paperclip for previewing credential fields without submission.",
      snippet: `<div class="paper-card">\n  <span class="sb-paperclip sb-paperclip--corner" aria-hidden="true"></span>\n  <h3>Studio Desk Sign-in</h3>\n  <input type="email" class="sb-input" placeholder="hello@notebook.local">\n  <button type="button" class="sb-btn sb-btn--primary">Preview sign in</button>\n</div>`,
    },
    {
      id: "studio-metrics",
      name: "Studio Metrics Band",
      tag: "Stats block",
      desc: "Four-up numeric callout strip set on warm yellow highlight paper for key library figures.",
      snippet: `<section class="paper-sheet stats-band">\n  <div class="stats-grid">\n    <div class="stat-item"><span class="stat-value">10</span><span class="stat-label">Primitives</span></div>\n  </div>\n</section>`,
    },
    {
      id: "release-digest",
      name: "Release Digest Sheet",
      tag: "Changelog block",
      desc: "Chronological paper sheet with version badges, dates, and scannable bullet summaries.",
      snippet: `<article class="paper-card">\n  <span class="meta-pill">v1.4</span>\n  <h3>Added Display Settings Dialog</h3>\n  <p>Live comfortable/compact density and reduced motion switches.</p>\n</article>`,
    },
    {
      id: "quick-feedback",
      name: "Quick Feedback Bar",
      tag: "Action block",
      desc: "Compact inline strip with two tactile ink buttons for collecting a page-level thumbs signal.",
      snippet: `<div class="paper-card">\n  <strong>Was this sheet helpful?</strong>\n  <button type="button" class="sb-btn sb-btn--sm sb-btn--green">Yes, clear</button>\n  <button type="button" class="sb-btn sb-btn--sm">Needs sketch</button>\n</div>`,
    },
  ];

  const FOUNDATIONS_SWATCHES = [
    { name: "Mint Desk", token: "--desk-bg", hex: "#d4eee0", usage: "Main drafting surface with subtle ink dots" },
    { name: "Cream Paper", token: "--paper-bg", hex: "#fdf9ee", usage: "Primary documentation sheets and sidebar" },
    { name: "Fountain Ink", token: "--ink", hex: "#1b1a17", usage: "2px hand-drawn outlines, shadows, body copy" },
    { name: "Primary Orange", token: "--orange", hex: "#ff7b3b", usage: "Primary actions, slider thumb, accent badges" },
    { name: "Highlight Yellow", token: "--yellow", hex: "#ffe266", usage: "Active nav links, selected tabs, checked boxes" },
    { name: "Chalk Green", token: "--green", hex: "#2c9b60", usage: "Bar chart columns, switch ON state, success toasts" },
    { name: "Drafting Blue", token: "--blue", hex: "#1b56c4", usage: "Inline text links and focus outlines" },
    { name: "Washi Tape", token: "--tape-bg", hex: "#ffe57f", usage: "Decorative CSS tape strips on pinned sheets" },
  ];

  const CHANGELOG_ENTRIES = [
    {
      version: "v1.4.0",
      date: "2026-11-28",
      badge: "Latest",
      title: "Display controls, width switcher, and full component sheet",
      bullets: [
        "Added Display Settings dialog with live Comfortable/Compact density and Full/Reduced motion radios.",
        "Introduced Phone, Tablet, and Full preview width toggles on every component detail route.",
        "Expanded interactive showcase with Chalk Bar Chart, Month Calendar switcher, and Margin Chat.",
      ],
    },
    {
      version: "v1.3.0",
      date: "2026-10-27",
      badge: "Minor",
      title: "CSS tape details, paperclip accents, and search index",
      bullets: [
        "Built pure CSS washi tape strips and double-loop wire paperclips with zero image assets.",
        "Added native modal Search dialog with keyboard navigation across pages and components.",
      ],
    },
    {
      version: "v1.2.0",
      date: "2026-09-15",
      badge: "Foundation",
      title: "Initial mint desk & cream sheet token system",
      bullets: [
        "Defined irregular ink border radii, offset shadows, and system-only font stacks.",
        "Shipped collapsible desktop navigation sidebar and mobile slide-over drawer.",
      ],
    },
  ];

  /* ==========================================================================
     State & DOM References
     ========================================================================== */

  const state = {
    sidebarHiddenDesktop: false,
    drawerOpenMobile: false,
    density: "comfortable",
    motion: "full",
    catalogCategory: "All",
    previewWidth: "full", // phone | tablet | full
    searchActiveIdx: 0,
    searchMatches: [],
    // Shared interactive demo state
    chartPeriod: "current",
    calendarIdx: 1,
    calendarSelectedDay: CALENDAR_MONTHS[1].defaultDay,
    chatMessages: INITIAL_CHAT.map((m) => ({ ...m })),
    playground: {
      tint: "cream",
      accent: "orange",
      tape: true,
      wobble: true,
    },
  };

  const els = {
    appShell: document.getElementById("app-shell"),
    sidebar: document.getElementById("docs-sidebar"),
    sidebarNav: document.getElementById("sidebar-nav"),
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    navToggleBtn: document.getElementById("nav-toggle-btn"),
    navToggleLabel: document.getElementById("nav-toggle-label"),
    sidebarCloseBtn: document.getElementById("sidebar-close-btn"),
    mainContent: document.getElementById("main-content"),
    viewRoot: document.getElementById("view-root"),
    topHeader: document.getElementById("top-header"),
    openSearchBtn: document.getElementById("open-search-btn"),
    openSettingsBtn: document.getElementById("open-settings-btn"),
    searchDialog: document.getElementById("search-dialog"),
    searchInput: document.getElementById("search-dialog-input"),
    searchStatus: document.getElementById("search-status"),
    searchResults: document.getElementById("search-results"),
    settingsDialog: document.getElementById("settings-dialog"),
    resetSettingsBtn: document.getElementById("reset-settings-btn"),
    statusDensity: document.getElementById("status-density"),
    statusMotion: document.getElementById("status-motion"),
    toastRegion: document.getElementById("toast-region"),
  };

  const mobileMq = window.matchMedia("(max-width: 960px)");

  /* ==========================================================================
     Utilities
     ========================================================================== */

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getComponentBySlug(slug) {
    return COMPONENTS.find((c) => c.slug === slug) || COMPONENTS[0];
  }

  function showToast(title, message, tone = "info") {
    const card = document.createElement("div");
    card.className = `toast-card toast-card--${tone}`;
    card.setAttribute("role", "status");

    const textWrap = document.createElement("div");
    const titleEl = document.createElement("p");
    titleEl.className = "toast-title";
    titleEl.textContent = title;
    const msgEl = document.createElement("p");
    msgEl.className = "toast-msg";
    msgEl.textContent = message;
    textWrap.append(titleEl, msgEl);

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "toast-dismiss";
    closeBtn.setAttribute("aria-label", `Dismiss ${title}`);
    closeBtn.textContent = "x";

    const removeCard = () => {
      if (card.isConnected) card.remove();
    };
    closeBtn.addEventListener("click", removeCard);

    card.append(textWrap, closeBtn);
    els.toastRegion.append(card);

    // Keep stack tidy (max 4 visible)
    while (els.toastRegion.children.length > 4) {
      els.toastRegion.firstElementChild.remove();
    }

    window.setTimeout(removeCard, 4200);
  }

  async function copyText(text, triggerBtn) {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      area.remove();
    }

    if (triggerBtn) {
      const prev = triggerBtn.dataset.origLabel || triggerBtn.textContent;
      triggerBtn.dataset.origLabel = prev;
      triggerBtn.textContent = copied ? "Copied!" : "Copy failed";
      triggerBtn.classList.toggle("is-copied", copied);
      window.setTimeout(() => {
        triggerBtn.textContent = prev;
        triggerBtn.classList.remove("is-copied");
      }, 1500);
    }

    showToast(
      copied ? "Snippet copied" : "Copy unavailable",
      copied ? "Ready to paste into your local sheet." : "Select the code block text to copy manually.",
      copied ? "success" : "warn"
    );
  }

  function renderCodePanel(label, code) {
    return `
      <div class="code-panel">
        <div class="code-panel-bar">
          <span class="code-panel-label">${escapeHtml(label)}</span>
          <button type="button" class="copy-code-btn" data-copy-snippet="${escapeHtml(code)}">Copy</button>
        </div>
        <pre><code>${escapeHtml(code)}</code></pre>
      </div>
    `;
  }

  /* ==========================================================================
     Display Settings (Density & Motion)
     ========================================================================== */

  function loadDisplaySettings() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    state.motion = prefersReduced ? "reduced" : "full";
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved.density === "comfortable" || saved.density === "compact") {
          state.density = saved.density;
        }
        if (saved.motion === "full" || saved.motion === "reduced") {
          state.motion = saved.motion;
        }
      }
    } catch {
      // Ignore storage errors in private contexts
    }
    applyDisplaySettings(false);
  }

  function applyDisplaySettings(persist = true) {
    document.documentElement.dataset.density = state.density;
    document.documentElement.dataset.motion = state.motion;

    if (els.statusDensity) {
      els.statusDensity.textContent = state.density === "compact" ? "Compact" : "Comfortable";
    }
    if (els.statusMotion) {
      els.statusMotion.textContent = state.motion === "reduced" ? "Reduced" : "Full";
    }

    const densityRadio = els.settingsDialog.querySelector(`input[name="display-density"][value="${state.density}"]`);
    if (densityRadio) densityRadio.checked = true;
    const motionRadio = els.settingsDialog.querySelector(`input[name="display-motion"][value="${state.motion}"]`);
    if (motionRadio) motionRadio.checked = true;

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ density: state.density, motion: state.motion }));
      } catch {
        // Ignore storage errors
      }
    }
  }

  /* ==========================================================================
     Sidebar Navigation & Mobile Slide-Over Drawer
     ========================================================================== */

  function buildSidebar() {
    const startLinks = [
      { label: "Desk Overview", href: "#home" },
      { label: "Component Index", href: "#components" },
    ];
    const foundationLinks = [
      { label: "Palette & Ink", href: "#foundations" },
      { label: "Paper & Borders", href: "#foundations/surfaces" },
      { label: "Density & Motion", href: "#foundations/rhythm" },
    ];
    const blockLinks = [
      { label: "All Page Blocks", href: "#blocks" },
      { label: "Desk Sign-In Card", href: "#blocks/desk-signin" },
      { label: "Studio Metrics Band", href: "#blocks/studio-metrics" },
      { label: "Release Digest Sheet", href: "#blocks/release-digest" },
    ];
    const moreLinks = [
      { label: "Interactive Playground", href: "#playground" },
      { label: "Changelog", href: "#changelog" },
    ];

    const renderGroupList = (title, items) => `
      <div class="sidebar-group">
        <div class="sidebar-group-head">
          <span>${escapeHtml(title)}</span>
          <span class="count-badge">${items.length}</span>
        </div>
        <ul class="sidebar-list">
          ${items
            .map(
              (item) => `
            <li>
              <a class="sidebar-link" href="${item.href}" data-nav-href="${item.href}">
                <span>${escapeHtml(item.label)}</span>
              </a>
            </li>`
            )
            .join("")}
        </ul>
      </div>
    `;

    const componentCategoriesHtml = COMPONENT_CATEGORIES.map((cat) => {
      const catItems = cat.items.map((slug) => getComponentBySlug(slug));
      return `
        <details class="sidebar-category" data-cat-id="${cat.id}" ${cat.openByDefault ? "open" : ""}>
          <summary class="sidebar-category-summary">
            <span class="sidebar-category-label">
              <span class="category-caret" aria-hidden="true">&#9656;</span>
              <span>${escapeHtml(cat.name)}</span>
            </span>
            <span class="count-badge">${catItems.length}</span>
          </summary>
          <ul class="sidebar-sublist">
            ${catItems
              .map(
                (comp) => `
              <li>
                <a class="sidebar-link" href="#component/${comp.slug}" data-nav-href="#component/${comp.slug}">
                  <span>${escapeHtml(comp.name)}</span>
                </a>
              </li>`
              )
              .join("")}
          </ul>
        </details>
      `;
    }).join("");

    els.sidebarNav.innerHTML = `
      ${renderGroupList("Start", startLinks)}
      ${renderGroupList("Foundations", foundationLinks)}
      <div class="sidebar-group">
        <div class="sidebar-group-head">
          <span>Components</span>
          <span class="count-badge">${COMPONENTS.length}</span>
        </div>
        ${componentCategoriesHtml}
      </div>
      ${renderGroupList("Blocks", blockLinks)}
      ${renderGroupList("More", moreLinks)}
    `;
  }

  function setMobileDrawer(open) {
    state.drawerOpenMobile = open;
    els.sidebar.classList.toggle("is-drawer-open", open);
    els.drawerBackdrop.hidden = !open;
    els.navToggleBtn.setAttribute("aria-expanded", String(open));
    els.mainContent.inert = open && mobileMq.matches;
    if (open) {
      els.sidebarCloseBtn.focus();
    } else if (mobileMq.matches && document.activeElement && els.sidebar.contains(document.activeElement)) {
      els.navToggleBtn.focus();
    }
  }

  function toggleNavigation() {
    if (mobileMq.matches) {
      setMobileDrawer(!state.drawerOpenMobile);
      return;
    }
    state.sidebarHiddenDesktop = !state.sidebarHiddenDesktop;
    els.appShell.classList.toggle("is-sidebar-hidden", state.sidebarHiddenDesktop);
    els.navToggleBtn.setAttribute("aria-expanded", String(!state.sidebarHiddenDesktop));
    els.navToggleLabel.textContent = state.sidebarHiddenDesktop ? "Show nav" : "Hide nav";
  }

  function syncNavAriaOnResize() {
    if (!mobileMq.matches) {
      if (state.drawerOpenMobile) {
        state.drawerOpenMobile = false;
        els.sidebar.classList.remove("is-drawer-open");
        els.drawerBackdrop.hidden = true;
        els.mainContent.inert = false;
      }
      els.navToggleBtn.setAttribute("aria-expanded", String(!state.sidebarHiddenDesktop));
      els.navToggleLabel.textContent = state.sidebarHiddenDesktop ? "Show nav" : "Hide nav";
    } else {
      els.navToggleBtn.setAttribute("aria-expanded", String(state.drawerOpenMobile));
    }
  }

  function updateActiveNavLinks(route) {
    const currentHash = route.rawHash || "#home";

    // Top nav highlights
    document.querySelectorAll(".top-nav-link").forEach((link) => {
      const target = link.dataset.topRoute;
      const active =
        (target === "home" && route.view === "home") ||
        (target === "components" && (route.view === "components" || route.view === "component")) ||
        (target === "blocks" && route.view === "blocks");
      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    // Sidebar link highlights
    els.sidebarNav.querySelectorAll(".sidebar-link").forEach((link) => {
      const href = link.dataset.navHref;
      const isMatch =
        href === currentHash ||
        (route.view === "home" && href === "#home") ||
        (route.view === "foundations" && !route.sub && href === "#foundations") ||
        (route.view === "blocks" && !route.sub && href === "#blocks");

      if (isMatch) {
        link.setAttribute("aria-current", "page");
        const parentDetails = link.closest("details.sidebar-category");
        if (parentDetails) parentDetails.open = true;
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  /* ==========================================================================
     Interactive Demo Fragment Builders (Used on Home & Component Detail Views)
     ========================================================================== */

  function renderSwitchesDemoHtml() {
    return `
      <div class="demo-stack" data-demo="switches">
        <label class="switch-row">
          <span class="switch-meta">
            <span class="switch-title">Mint desk dot grid</span>
            <span class="switch-state" data-switch-status>Enabled</span>
          </span>
          <input type="checkbox" role="switch" class="sb-switch" data-switch-input checked>
        </label>
        <label class="switch-row">
          <span class="switch-meta">
            <span class="switch-title">Snap alignment guides</span>
            <span class="switch-state" data-switch-status>Enabled</span>
          </span>
          <input type="checkbox" role="switch" class="sb-switch" data-switch-input checked>
        </label>
        <label class="switch-row">
          <span class="switch-meta">
            <span class="switch-title">Pencil margin annotations</span>
            <span class="switch-state" data-switch-status>Off</span>
          </span>
          <input type="checkbox" role="switch" class="sb-switch" data-switch-input>
        </label>
      </div>
    `;
  }

  function renderSliderDemoHtml() {
    return `
      <div class="demo-stack" data-demo="slider">
        <div class="slider-readout">
          <label for="ink-weight-range">Ink outline weight</label>
          <span data-weight-out>3px</span>
        </div>
        <input id="ink-weight-range" type="range" class="sb-range" min="1" max="6" value="3" data-weight-range>

        <div class="slider-readout">
          <label for="corner-curve-range">Corner roundness</label>
          <span data-curve-out>12px</span>
        </div>
        <input id="corner-curve-range" type="range" class="sb-range" min="2" max="24" value="12" data-curve-range>

        <div class="slider-swatch" data-slider-swatch>
          <span>Live ink swatch</span>
          <span data-swatch-spec>3px / 12px</span>
        </div>
      </div>
    `;
  }

  function renderCheckboxesDemoHtml() {
    return `
      <div class="demo-stack" data-demo="checkboxes">
        <div class="chart-toolbar">
          <span class="sb-label">Studio checklist</span>
          <span class="meta-pill" data-check-count>2 / 4 done</span>
        </div>
        <label class="check-row">
          <input type="checkbox" class="sb-checkbox" data-check-item checked>
          <span class="check-text">Sketch desk grid and paper margins</span>
        </label>
        <label class="check-row">
          <input type="checkbox" class="sb-checkbox" data-check-item checked>
          <span class="check-text">Verify ink contrast on orange actions</span>
        </label>
        <label class="check-row">
          <input type="checkbox" class="sb-checkbox" data-check-item>
          <span class="check-text">Review mobile drawer swipe spacing</span>
        </label>
        <label class="check-row">
          <input type="checkbox" class="sb-checkbox" data-check-item>
          <span class="check-text">Pin final release note to changelog</span>
        </label>
      </div>
    `;
  }

  function renderTabsDemoHtml(prefix = "home") {
    return `
      <div class="demo-tabs" data-demo="tabs">
        <div class="sb-tablist" role="tablist" aria-label="Component notes">
          <button type="button" class="sb-tab" role="tab" id="${prefix}-tab-notes" aria-selected="true" tabindex="0" data-tab-idx="0">Notes</button>
          <button type="button" class="sb-tab" role="tab" id="${prefix}-tab-tokens" aria-selected="false" tabindex="-1" data-tab-idx="1">Tokens</button>
          <button type="button" class="sb-tab" role="tab" id="${prefix}-tab-keys" aria-selected="false" tabindex="-1" data-tab-idx="2">Keyboard</button>
        </div>
        <div role="tabpanel" aria-labelledby="${prefix}-tab-notes" data-panel-idx="0">
          <div class="sb-tabpanel-inner">
            <p><strong>Binder Tabs</strong> mark the selected panel with both a yellow paper fill and an orange bottom rule so state never relies on hue alone.</p>
          </div>
        </div>
        <div role="tabpanel" aria-labelledby="${prefix}-tab-tokens" data-panel-idx="1" hidden>
          <div class="sb-tabpanel-inner">
            <p>Uses <code>--yellow</code> for the active tab label, <code>--orange</code> for the indicator rule, and <code>--paper-bg</code> for the sheet body.</p>
          </div>
        </div>
        <div role="tabpanel" aria-labelledby="${prefix}-tab-keys" data-panel-idx="2" hidden>
          <div class="sb-tabpanel-inner">
            <p>Press <strong>Left</strong>, <strong>Right</strong>, <strong>Home</strong>, or <strong>End</strong> while focused on a tab to move selection cleanly.</p>
          </div>
        </div>
      </div>
    `;
  }

  function renderToastsDemoHtml() {
    return `
      <div class="demo-stack" data-demo="toasts">
        <p class="toast-hint">Trigger a live notification card in the bottom-right stack:</p>
        <div class="toast-btn-row">
          <button type="button" class="sb-btn sb-btn--green sb-btn--sm" data-fire-toast="success">Saved note</button>
          <button type="button" class="sb-btn sb-btn--yellow sb-btn--sm" data-fire-toast="info">Desk reminder</button>
          <button type="button" class="sb-btn sb-btn--primary sb-btn--sm" data-fire-toast="warn">Margin check</button>
        </div>
      </div>
    `;
  }

  function renderChartDemoHtml() {
    const series = CHART_SERIES[state.chartPeriod] || CHART_SERIES.current;
    const maxVal = 12;
    const barsHtml = series.rows
      .map((row) => {
        const pct = Math.round((row.sketches / maxVal) * 100);
        return `
          <div class="bar-col">
            <span class="bar-val">${row.sketches}</span>
            <div class="bar-track"><div class="bar-fill" style="height: ${pct}%"></div></div>
            <span class="bar-day">${escapeHtml(row.day)}</span>
          </div>
        `;
      })
      .join("");

    const rowsHtml = series.rows
      .map(
        (row) => `
          <tr>
            <td>${escapeHtml(row.day)}</td>
            <td>${row.sketches}</td>
            <td>${escapeHtml(row.done)}</td>
          </tr>
        `
      )
      .join("");

    return `
      <div class="demo-stack" data-demo="chart">
        <div class="chart-toolbar">
          <span class="meta-pill" data-chart-total>${escapeHtml(series.totalNote)}</span>
          <div class="segmented-group" role="group" aria-label="Chart period">
            <button type="button" class="seg-btn" data-chart-period="current" aria-pressed="${state.chartPeriod === "current"}">This week</button>
            <button type="button" class="seg-btn" data-chart-period="previous" aria-pressed="${state.chartPeriod === "previous"}">Last week</button>
          </div>
        </div>
        <div class="bar-chart" aria-hidden="true" data-chart-bars>${barsHtml}</div>
        <div class="sb-table-wrap">
          <table class="sb-table">
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">Sketches</th>
                <th scope="col">Reviewed</th>
              </tr>
            </thead>
            <tbody data-chart-tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderCalendarInnerHtml() {
    const month = CALENDAR_MONTHS[state.calendarIdx];
    const dows = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    let cells = dows.map((d) => `<span class="cal-dow" aria-hidden="true">${d}</span>`).join("");

    for (let i = 0; i < month.startDow; i++) {
      cells += `<span class="cal-empty" aria-hidden="true"></span>`;
    }

    for (let d = 1; d <= month.days; d++) {
      const hasNote = Boolean(month.notes[d]);
      const selected = d === state.calendarSelectedDay;
      cells += `
        <button
          type="button"
          class="cal-day ${hasNote ? "has-note" : ""}"
          data-cal-day="${d}"
          aria-pressed="${selected}"
          aria-label="${escapeHtml(month.label)} ${d}${hasNote ? ", has studio note" : ""}"
        >${d}</button>
      `;
    }

    const noteText =
      month.notes[state.calendarSelectedDay] ||
      "Open drafting day — pick a green-tinted date to view a scheduled note.";

    return `
      <div class="cal-header">
        <button type="button" class="sb-btn sb-btn--sm" data-cal-step="-1" ${state.calendarIdx === 0 ? "disabled" : ""}>Prev</button>
        <span class="cal-month-label">${escapeHtml(month.label)}</span>
        <button type="button" class="sb-btn sb-btn--sm" data-cal-step="1" ${state.calendarIdx === CALENDAR_MONTHS.length - 1 ? "disabled" : ""}>Next</button>
      </div>
      <div class="cal-grid" role="group" aria-label="${escapeHtml(month.label)} days">${cells}</div>
      <div class="cal-note-strip">
        <strong>${escapeHtml(month.label.split(" ")[0])} ${state.calendarSelectedDay}:</strong> ${escapeHtml(noteText)}
      </div>
    `;
  }

  function renderCalendarDemoHtml() {
    return `<div class="demo-stack" data-demo="calendar">${renderCalendarInnerHtml()}</div>`;
  }

  function renderChatMessagesHtml() {
    return state.chatMessages
      .map(
        (m) => `
        <div class="chat-msg ${m.self ? "chat-msg--self" : ""}">
          <div class="chat-meta">
            <span>${escapeHtml(m.author)}</span>
            <span>${escapeHtml(m.time)}</span>
          </div>
          <div>${escapeHtml(m.text)}</div>
        </div>
      `
      )
      .join("");
  }

  function renderChatDemoHtml() {
    return `
      <div class="demo-stack" data-demo="chat">
        <div class="chat-thread" data-chat-thread aria-live="polite">${renderChatMessagesHtml()}</div>
        <div class="chat-quick-row">
          <button type="button" class="chip-btn" data-chat-chip="Looks sharp!">Looks sharp!</button>
          <button type="button" class="chip-btn" data-chat-chip="Try compact mode">Try compact mode</button>
          <button type="button" class="chip-btn" data-chat-chip="Pinned for review">Pinned for review</button>
        </div>
        <div class="chat-composer">
          <input type="text" class="sb-input" data-chat-input placeholder="Write a short studio note..." aria-label="Studio chat message">
          <button type="button" class="sb-btn sb-btn--primary sb-btn--sm" data-chat-send>Send</button>
        </div>
      </div>
    `;
  }

  function renderInkButtonDemoHtml() {
    return `
      <div class="demo-stack" data-demo="buttons">
        <div class="demo-form-buttons">
          <button type="button" class="sb-btn sb-btn--primary" data-btn-ping="Primary orange action pressed">Primary Action</button>
          <button type="button" class="sb-btn sb-btn--yellow" data-btn-ping="Highlight yellow action pressed">Highlight</button>
          <button type="button" class="sb-btn sb-btn--green" data-btn-ping="Green confirm action pressed">Confirm</button>
          <button type="button" class="sb-btn" data-btn-ping="Neutral paper button pressed">Paper Default</button>
          <button type="button" class="sb-btn sb-btn--ghost" data-btn-ping="Ghost ink button pressed">Ghost</button>
        </div>
        <p class="demo-form-note" data-btn-note>Click any ink button to test its tactile press state.</p>
      </div>
    `;
  }

  function renderDialogDemoHtml() {
    return `
      <div class="demo-stack" data-demo="dialog-preview">
        <p class="toast-hint">Open either native modal sheet wired into the top bar to test focus trapping, Escape dismissal, and top-layer backdrop containment:</p>
        <div class="demo-form-buttons">
          <button type="button" class="sb-btn sb-btn--primary" data-open-dialog="search">Open Search Dialog</button>
          <button type="button" class="sb-btn sb-btn--yellow" data-open-dialog="settings">Open Display Settings</button>
        </div>
      </div>
    `;
  }

  function renderComponentDemoBySlug(slug, prefix) {
    switch (slug) {
      case "ink-button":
        return renderInkButtonDemoHtml();
      case "paper-switch":
        return renderSwitchesDemoHtml();
      case "margin-slider":
        return renderSliderDemoHtml();
      case "sketch-checkbox":
        return renderCheckboxesDemoHtml();
      case "binder-tabs":
        return renderTabsDemoHtml(prefix);
      case "sticky-toast":
        return renderToastsDemoHtml();
      case "dialog-sheet":
        return renderDialogDemoHtml();
      case "chalk-bar-chart":
        return renderChartDemoHtml();
      case "month-calendar":
        return renderCalendarDemoHtml();
      case "margin-chat":
        return renderChatDemoHtml();
      default:
        return renderInkButtonDemoHtml();
    }
  }

  function bindInteractiveDemos(container) {
    // Hero non-functional preview card buttons
    const heroPreviewBtn = container.querySelector("[data-hero-demo-action]");
    const heroClearBtn = container.querySelector("[data-hero-demo-clear]");
    const heroNote = container.querySelector("[data-hero-demo-note]");
    if (heroPreviewBtn && heroNote) {
      heroPreviewBtn.addEventListener("click", () => {
        const emailVal = (container.querySelector("#hero-demo-email")?.value || "").trim();
        heroNote.textContent = emailVal
          ? `Preview only — "${emailVal}" stays local and is never submitted.`
          : "Preview only — demo card does not submit or send data.";
      });
    }
    if (heroClearBtn && heroNote) {
      heroClearBtn.addEventListener("click", () => {
        const emailEl = container.querySelector("#hero-demo-email");
        const passEl = container.querySelector("#hero-demo-pass");
        if (emailEl) emailEl.value = "";
        if (passEl) passEl.value = "";
        heroNote.textContent = "Fields cleared. Non-functional preview card.";
      });
    }

    // Switches
    container.querySelectorAll('[data-demo="switches"]').forEach((wrap) => {
      wrap.querySelectorAll("[data-switch-input]").forEach((input) => {
        const statusEl = input.closest(".switch-row")?.querySelector("[data-switch-status]");
        const sync = () => {
          if (statusEl) statusEl.textContent = input.checked ? "Enabled" : "Off";
        };
        sync();
        input.addEventListener("change", sync);
      });
    });

    // Slider
    container.querySelectorAll('[data-demo="slider"]').forEach((wrap) => {
      const weightInput = wrap.querySelector("[data-weight-range]");
      const curveInput = wrap.querySelector("[data-curve-range]");
      const weightOut = wrap.querySelector("[data-weight-out]");
      const curveOut = wrap.querySelector("[data-curve-out]");
      const swatch = wrap.querySelector("[data-slider-swatch]");
      const spec = wrap.querySelector("[data-swatch-spec]");
      const sync = () => {
        const w = weightInput ? weightInput.value : "3";
        const r = curveInput ? curveInput.value : "12";
        if (weightOut) weightOut.textContent = `${w}px`;
        if (curveOut) curveOut.textContent = `${r}px`;
        if (swatch) {
          swatch.style.borderWidth = `${w}px`;
          swatch.style.borderRadius = `${r}px`;
        }
        if (spec) spec.textContent = `${w}px / ${r}px`;
      };
      sync();
      weightInput?.addEventListener("input", sync);
      curveInput?.addEventListener("input", sync);
    });

    // Checkboxes
    container.querySelectorAll('[data-demo="checkboxes"]').forEach((wrap) => {
      const items = [...wrap.querySelectorAll("[data-check-item]")];
      const countEl = wrap.querySelector("[data-check-count]");
      const sync = () => {
        const checkedCount = items.filter((el) => el.checked).length;
        if (countEl) countEl.textContent = `${checkedCount} / ${items.length} done`;
      };
      sync();
      items.forEach((el) => el.addEventListener("change", sync));
    });

    // Tabs (with Left/Right/Home/End keyboard interaction)
    container.querySelectorAll('[data-demo="tabs"]').forEach((wrap) => {
      const tabs = [...wrap.querySelectorAll('[role="tab"]')];
      const panels = [...wrap.querySelectorAll('[role="tabpanel"]')];
      const selectTab = (idx, shouldFocus = false) => {
        tabs.forEach((t, i) => {
          const active = i === idx;
          t.setAttribute("aria-selected", String(active));
          t.tabIndex = active ? 0 : -1;
          if (active && shouldFocus) t.focus();
        });
        panels.forEach((p, i) => {
          p.hidden = i !== idx;
        });
      };

      tabs.forEach((tab, idx) => {
        tab.addEventListener("click", () => selectTab(idx, false));
        tab.addEventListener("keydown", (event) => {
          let next = null;
          if (event.key === "ArrowRight") next = (idx + 1) % tabs.length;
          else if (event.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = tabs.length - 1;
          if (next !== null) {
            event.preventDefault();
            selectTab(next, true);
          }
        });
      });
    });

    // Toasts
    container.querySelectorAll("[data-fire-toast]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tone = btn.dataset.fireToast;
        if (tone === "success") {
          showToast("Draft saved", "Notebook sheet stored in your current session.", "success");
        } else if (tone === "warn") {
          showToast("Check margins", "Compact mode tightens card spacing to 0.88rem.", "warn");
        } else {
          showToast("Desk reminder", "Press / at any time to jump across docs.", "info");
        }
      });
    });

    // Bar Chart + Data Table
    container.querySelectorAll('[data-demo="chart"]').forEach((wrap) => {
      const btns = wrap.querySelectorAll("[data-chart-period]");
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          state.chartPeriod = btn.dataset.chartPeriod;
          const series = CHART_SERIES[state.chartPeriod];
          btns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
          const totalEl = wrap.querySelector("[data-chart-total]");
          if (totalEl) totalEl.textContent = series.totalNote;
          const barsEl = wrap.querySelector("[data-chart-bars]");
          if (barsEl) {
            barsEl.innerHTML = series.rows
              .map((row) => {
                const pct = Math.round((row.sketches / 12) * 100);
                return `
                  <div class="bar-col">
                    <span class="bar-val">${row.sketches}</span>
                    <div class="bar-track"><div class="bar-fill" style="height: ${pct}%"></div></div>
                    <span class="bar-day">${escapeHtml(row.day)}</span>
                  </div>
                `;
              })
              .join("");
          }
          const tbody = wrap.querySelector("[data-chart-tbody]");
          if (tbody) {
            tbody.innerHTML = series.rows
              .map(
                (row) => `
                  <tr>
                    <td>${escapeHtml(row.day)}</td>
                    <td>${row.sketches}</td>
                    <td>${escapeHtml(row.done)}</td>
                  </tr>
                `
              )
              .join("");
          }
        });
      });
    });

    // Calendar Month Switcher
    container.querySelectorAll('[data-demo="calendar"]').forEach((wrap) => {
      const bindCal = () => {
        wrap.querySelectorAll("[data-cal-step]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const delta = Number(btn.dataset.calStep);
            const nextIdx = Math.min(CALENDAR_MONTHS.length - 1, Math.max(0, state.calendarIdx + delta));
            if (nextIdx !== state.calendarIdx) {
              state.calendarIdx = nextIdx;
              state.calendarSelectedDay = CALENDAR_MONTHS[nextIdx].defaultDay;
              wrap.innerHTML = renderCalendarInnerHtml();
              bindCal();
            }
          });
        });

        wrap.querySelectorAll("[data-cal-day]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.calendarSelectedDay = Number(btn.dataset.calDay);
            wrap.innerHTML = renderCalendarInnerHtml();
            bindCal();
          });
        });
      };
      bindCal();
    });

    // Short Chat Example
    container.querySelectorAll('[data-demo="chat"]').forEach((wrap) => {
      const thread = wrap.querySelector("[data-chat-thread]");
      const input = wrap.querySelector("[data-chat-input]");
      const sendBtn = wrap.querySelector("[data-chat-send]");

      const appendMsg = (text) => {
        const clean = text.trim();
        if (!clean) return;
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        state.chatMessages.push({ author: "You", time: `${hh}:${mm}`, self: true, text: clean });
        if (thread) {
          thread.innerHTML = renderChatMessagesHtml();
          thread.scrollTop = thread.scrollHeight;
        }
      };

      sendBtn?.addEventListener("click", () => {
        if (!input) return;
        appendMsg(input.value);
        input.value = "";
        input.focus();
      });

      input?.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          appendMsg(input.value);
          input.value = "";
        }
      });

      wrap.querySelectorAll("[data-chat-chip]").forEach((chip) => {
        chip.addEventListener("click", () => appendMsg(chip.dataset.chatChip || ""));
      });
    });

    // Ink button demo
    container.querySelectorAll('[data-demo="buttons"]').forEach((wrap) => {
      const note = wrap.querySelector("[data-btn-note]");
      wrap.querySelectorAll("[data-btn-ping]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (note) note.textContent = btn.dataset.btnPing;
        });
      });
    });

    // Dialog demo triggers
    container.querySelectorAll("[data-open-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.openDialog === "search") openSearchDialog();
        if (btn.dataset.openDialog === "settings") openSettingsDialog();
      });
    });

    // Copy buttons inside code panels
    container.querySelectorAll("[data-copy-snippet]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(btn.dataset.copySnippet || "", btn);
      });
    });
  }

  /* ==========================================================================
     View Renderers
     ========================================================================== */

  function renderHomeView() {
    els.viewRoot.innerHTML = `
      <!-- Hero Paper Sheet -->
      <section class="paper-sheet hero-sheet" aria-labelledby="hero-heading">
        <span class="sb-tape sb-tape--left" aria-hidden="true"></span>
        <span class="sb-tape sb-tape--right" aria-hidden="true"></span>

        <div class="hero-copy">
          <p class="section-eyebrow">Original Component Docs</p>
          <h1 class="hero-title" id="hero-heading">
            Hand-drawn sheets for <span class="hero-highlight">playful UI</span> documentation
          </h1>
          <p class="hero-intro">
            Sketchbook UI pairs a mint drafting desk, warm cream paper cards, crisp ink outlines, and native HTML controls so your component library feels tactile and clear on every screen.
          </p>
          <div class="hero-actions">
            <a class="sb-btn sb-btn--primary" href="#components">Explore Components</a>
            <a class="sb-btn" href="#component/paper-switch">Inspect a Component</a>
          </div>
          <div class="hero-pill-row">
            <span class="meta-pill">System fonts only</span>
            <span class="meta-pill">Pure CSS tape &amp; clips</span>
            <span class="meta-pill">Keyboard ready</span>
          </div>
        </div>

        <div class="hero-demo-card" aria-label="Non-functional sign-in preview card">
          <span class="sb-paperclip sb-paperclip--corner" aria-hidden="true"></span>
          <div class="demo-card-head">
            <h2 class="demo-card-title">Studio Desk Sign-in</h2>
            <span class="demo-card-badge">Preview card</span>
          </div>
          <div class="demo-form-fields">
            <div class="sb-field">
              <label class="sb-label" for="hero-demo-email">Desk email</label>
              <input id="hero-demo-email" class="sb-input" type="email" value="mina@sketchbook.local" autocomplete="off">
            </div>
            <div class="sb-field">
              <label class="sb-label" for="hero-demo-pass">Passphrase</label>
              <input id="hero-demo-pass" class="sb-input" type="password" value="paper-ink-04" autocomplete="off">
            </div>
            <div class="demo-form-buttons">
              <button type="button" class="sb-btn sb-btn--primary" data-hero-demo-action>Preview sign in</button>
              <button type="button" class="sb-btn" data-hero-demo-clear>Clear fields</button>
            </div>
          </div>
          <p class="demo-form-note" data-hero-demo-note>Non-functional showcase card — inputs stay local and never submit.</p>
        </div>
      </section>

      <!-- Component Showcase -->
      <section class="paper-sheet" aria-labelledby="showcase-heading">
        <span class="sb-tape sb-tape--top" aria-hidden="true"></span>
        <div class="section-heading-row">
          <div>
            <p class="section-eyebrow">Interactive Desk</p>
            <h2 class="section-title" id="showcase-heading">Component Showcase</h2>
            <p class="section-lead">Every demo below is wired with native browser controls and local placeholder state.</p>
          </div>
          <a class="sb-btn sb-btn--sm" href="#components">View all 10 components</a>
        </div>

        <div class="showcase-grid">
          <article class="paper-card demo-tile">
            <div class="demo-tile-head">
              <div>
                <h3 class="demo-tile-title">Paper Switches</h3>
                <p class="demo-tile-sub">Native checkbox controls with switch role</p>
              </div>
              <a class="demo-inspect-link" href="#component/paper-switch">Inspect &rarr;</a>
            </div>
            ${renderSwitchesDemoHtml()}
          </article>

          <article class="paper-card demo-tile">
            <div class="demo-tile-head">
              <div>
                <h3 class="demo-tile-title">Margin Sliders</h3>
                <p class="demo-tile-sub">Tune stroke weight &amp; corner radius live</p>
              </div>
              <a class="demo-inspect-link" href="#component/margin-slider">Inspect &rarr;</a>
            </div>
            ${renderSliderDemoHtml()}
          </article>

          <article class="paper-card demo-tile">
            <div class="demo-tile-head">
              <div>
                <h3 class="demo-tile-title">Sketch Checkboxes</h3>
                <p class="demo-tile-sub">Checklist with live completion counter</p>
              </div>
              <a class="demo-inspect-link" href="#component/sketch-checkbox">Inspect &rarr;</a>
            </div>
            ${renderCheckboxesDemoHtml()}
          </article>

          <article class="paper-card demo-tile">
            <div class="demo-tile-head">
              <div>
                <h3 class="demo-tile-title">Binder Tabs &amp; Toasts</h3>
                <p class="demo-tile-sub">Keyboard tabs plus live stackable notices</p>
              </div>
              <a class="demo-inspect-link" href="#component/binder-tabs">Inspect &rarr;</a>
            </div>
            ${renderTabsDemoHtml("home")}
            ${renderToastsDemoHtml()}
          </article>

          <article class="paper-card demo-tile">
            <div class="demo-tile-head">
              <div>
                <h3 class="demo-tile-title">Chalk Bar Chart &amp; Table</h3>
                <p class="demo-tile-sub">Green hatched bars synced with tabular data</p>
              </div>
              <a class="demo-inspect-link" href="#component/chalk-bar-chart">Inspect &rarr;</a>
            </div>
            ${renderChartDemoHtml()}
          </article>

          <article class="paper-card demo-tile">
            <div class="demo-tile-head">
              <div>
                <h3 class="demo-tile-title">Month Calendar Switcher</h3>
                <p class="demo-tile-sub">Switch months and pick a date note</p>
              </div>
              <a class="demo-inspect-link" href="#component/month-calendar">Inspect &rarr;</a>
            </div>
            ${renderCalendarDemoHtml()}
          </article>

          <article class="paper-card demo-tile">
            <div class="demo-tile-head">
              <div>
                <h3 class="demo-tile-title">Margin Chat</h3>
                <p class="demo-tile-sub">Short studio thread with quick replies</p>
              </div>
              <a class="demo-inspect-link" href="#component/margin-chat">Inspect &rarr;</a>
            </div>
            ${renderChatDemoHtml()}
          </article>

          <article class="paper-card demo-tile">
            <div class="demo-tile-head">
              <div>
                <h3 class="demo-tile-title">Ink Buttons &amp; Dialogs</h3>
                <p class="demo-tile-sub">Tactile actions and top-layer modal sheets</p>
              </div>
              <a class="demo-inspect-link" href="#component/ink-button">Inspect &rarr;</a>
            </div>
            ${renderInkButtonDemoHtml()}
            ${renderDialogDemoHtml()}
          </article>
        </div>
      </section>

      <!-- Why Section (4 Feature Cards) -->
      <section class="paper-sheet" aria-labelledby="why-heading">
        <div class="section-heading-row">
          <div>
            <p class="section-eyebrow">Design Principles</p>
            <h2 class="section-title" id="why-heading">Why Sketchbook UI</h2>
            <p class="section-lead">Four guiding rules behind the ink borders, paper sheets, and native controls.</p>
          </div>
          <a class="demo-inspect-link" href="#foundations">Read foundations &rarr;</a>
        </div>
        <div class="why-grid">
          ${WHY_FEATURES.map(
            (feat) => `
            <article class="paper-card why-card">
              <span class="why-stamp" aria-hidden="true">${escapeHtml(feat.stamp)}</span>
              <h3>${escapeHtml(feat.title)}</h3>
              <p>${escapeHtml(feat.body)}</p>
            </article>
          `
          ).join("")}
        </div>
      </section>

      <!-- How It Works (3 Steps + Copyable Code Panels) -->
      <section class="paper-sheet" id="how-it-works" aria-labelledby="how-heading">
        <span class="sb-paperclip sb-paperclip--left" aria-hidden="true"></span>
        <div class="section-heading-row">
          <div>
            <p class="section-eyebrow">Three Short Sheets</p>
            <h2 class="section-title" id="how-heading">How It Works</h2>
            <p class="section-lead">Drop the local stylesheet into any static folder, adjust your tokens, and compose paper sheets directly in HTML.</p>
          </div>
        </div>
        <div class="steps-grid">
          ${HOW_STEPS.map(
            (step) => `
            <article class="paper-card step-card">
              <div class="step-head">
                <span class="step-num">${escapeHtml(step.num)}</span>
                <h3 class="step-title">${escapeHtml(step.title)}</h3>
              </div>
              <p class="step-desc">${escapeHtml(step.desc)}</p>
              ${renderCodePanel(step.label, step.code)}
            </article>
          `
          ).join("")}
        </div>
      </section>

      <!-- Stats Band (4 Numeric Stats) -->
      <section class="paper-sheet stats-band" aria-labelledby="stats-heading">
        <h2 class="sr-only" id="stats-heading">Sketchbook UI at a glance</h2>
        <div class="stats-grid">
          ${SITE_STATS.map(
            (st) => `
            <div class="stat-item">
              <span class="stat-value">${escapeHtml(st.value)}</span>
              <span class="stat-label">${escapeHtml(st.label)}</span>
            </div>
          `
          ).join("")}
        </div>
      </section>
    `;

    bindInteractiveDemos(els.viewRoot);
  }

  function renderComponentsIndexView() {
    const categories = ["All", ...COMPONENT_CATEGORIES.map((c) => c.name)];
    const visible =
      state.catalogCategory === "All"
        ? COMPONENTS
        : COMPONENTS.filter((c) => c.category === state.catalogCategory);

    els.viewRoot.innerHTML = `
      <section class="paper-sheet" aria-labelledby="components-heading">
        <span class="sb-tape sb-tape--top" aria-hidden="true"></span>
        <p class="section-eyebrow">Library Catalogue</p>
        <h1 class="section-title" id="components-heading">Components (${COMPONENTS.length})</h1>
        <p class="section-lead">Browse all placeholder primitives. Open any card for Phone, Tablet, and Full preview controls, props tables, and copyable markup.</p>

        <div class="filter-pill-bar" role="group" aria-label="Filter components by category" style="margin-top: 1rem;">
          ${categories
            .map(
              (cat) => `
            <button
              type="button"
              class="sb-btn sb-btn--sm"
              data-catalog-cat="${escapeHtml(cat)}"
              aria-pressed="${state.catalogCategory === cat}"
            >${escapeHtml(cat)}</button>
          `
            )
            .join("")}
        </div>

        <div class="catalog-grid">
          ${visible
            .map(
              (comp) => `
            <article class="paper-card catalog-card">
              <div class="catalog-card-top">
                <span class="meta-pill">${escapeHtml(comp.category)}</span>
                <span class="count-badge">${comp.props.length} props</span>
              </div>
              <h3>${escapeHtml(comp.name)}</h3>
              <p>${escapeHtml(comp.summary)}</p>
              <div>
                <a class="sb-btn sb-btn--sm sb-btn--yellow" href="#component/${comp.slug}">Open sheet &rarr;</a>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      </section>
    `;

    els.viewRoot.querySelectorAll("[data-catalog-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.catalogCategory = btn.dataset.catalogCat;
        renderComponentsIndexView();
      });
    });
  }

  function renderComponentDetailView(slug) {
    const comp = getComponentBySlug(slug);
    const idx = COMPONENTS.findIndex((c) => c.slug === comp.slug);
    const prevComp = COMPONENTS[(idx - 1 + COMPONENTS.length) % COMPONENTS.length];
    const nextComp = COMPONENTS[(idx + 1) % COMPONENTS.length];

    const widthMap = { phone: "360px", tablet: "640px", full: "100%" };
    const widthLabels = { phone: "Phone · 360px", tablet: "Tablet · 640px", full: "Full · 100%" };
    const activeWidthCss = widthMap[state.previewWidth] || "100%";

    els.viewRoot.innerHTML = `
      <section class="paper-sheet" aria-labelledby="comp-detail-title">
        <span class="sb-tape sb-tape--right" aria-hidden="true"></span>
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#home">Start</a>
          <span aria-hidden="true">/</span>
          <a href="#components">Components</a>
          <span aria-hidden="true">/</span>
          <span>${escapeHtml(comp.name)}</span>
        </nav>

        <div class="section-heading-row" style="margin-bottom: 0.65rem;">
          <div>
            <p class="section-eyebrow">${escapeHtml(comp.category)}</p>
            <h1 class="section-title" id="comp-detail-title">${escapeHtml(comp.name)}</h1>
            <p class="section-lead">${escapeHtml(comp.summary)}</p>
          </div>
          <a class="sb-btn sb-btn--sm" href="#components">&larr; All components</a>
        </div>
      </section>

      <section class="paper-sheet" aria-labelledby="preview-heading">
        <div class="preview-toolbar">
          <div>
            <h2 class="demo-tile-title" id="preview-heading">Interactive Preview</h2>
            <span class="preview-width-tag" data-preview-tag>${escapeHtml(widthLabels[state.previewWidth])}</span>
          </div>
          <div class="segmented-group" role="group" aria-label="Preview viewport width">
            <button type="button" class="seg-btn" data-preview-width="phone" aria-pressed="${state.previewWidth === "phone"}">Phone</button>
            <button type="button" class="seg-btn" data-preview-width="tablet" aria-pressed="${state.previewWidth === "tablet"}">Tablet</button>
            <button type="button" class="seg-btn" data-preview-width="full" aria-pressed="${state.previewWidth === "full"}">Full</button>
          </div>
        </div>

        <div class="preview-stage-outer">
          <div class="preview-stage-frame" data-preview-frame style="--preview-width: ${activeWidthCss};">
            ${renderComponentDemoBySlug(comp.slug, `detail-${comp.slug}`)}
          </div>
        </div>
      </section>

      <section class="paper-sheet" aria-labelledby="props-heading">
        <h2 class="demo-tile-title" id="props-heading" style="margin-bottom: 0.8rem;">Props &amp; Attributes</h2>
        <div class="sb-table-wrap">
          <table class="sb-table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Type</th>
                <th scope="col">Default</th>
                <th scope="col">Description</th>
              </tr>
            </thead>
            <tbody>
              ${comp.props
                .map(
                  (p) => `
                <tr>
                  <td><code>${escapeHtml(p.name)}</code></td>
                  <td><code>${escapeHtml(p.type)}</code></td>
                  <td><code>${escapeHtml(p.def)}</code></td>
                  <td>${escapeHtml(p.desc)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="paper-sheet" aria-labelledby="snippet-heading">
        <h2 class="demo-tile-title" id="snippet-heading" style="margin-bottom: 0.75rem;">Usage Snippet</h2>
        ${renderCodePanel(`${comp.slug}.html`, comp.snippet)}
      </section>

      <div class="detail-nav-row">
        <a class="sb-btn sb-btn--sm" href="#component/${prevComp.slug}">&larr; ${escapeHtml(prevComp.name)}</a>
        <a class="sb-btn sb-btn--sm" href="#component/${nextComp.slug}">${escapeHtml(nextComp.name)} &rarr;</a>
      </div>
    `;

    bindInteractiveDemos(els.viewRoot);

    const frame = els.viewRoot.querySelector("[data-preview-frame]");
    const tag = els.viewRoot.querySelector("[data-preview-tag]");
    const widthBtns = els.viewRoot.querySelectorAll("[data-preview-width]");
    widthBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.previewWidth;
        state.previewWidth = mode;
        widthBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        if (frame) frame.style.setProperty("--preview-width", widthMap[mode] || "100%");
        if (tag) tag.textContent = widthLabels[mode] || "Full · 100%";
      });
    });
  }

  function renderBlocksView(focusBlockId) {
    els.viewRoot.innerHTML = `
      <section class="paper-sheet" aria-labelledby="blocks-heading">
        <span class="sb-paperclip sb-paperclip--corner" aria-hidden="true"></span>
        <p class="section-eyebrow">Page Sections</p>
        <h1 class="section-title" id="blocks-heading">Ready Layout Blocks</h1>
        <p class="section-lead">Drop-in combinations of cream sheets, ink inputs, and stat strips ready for your own placeholder copy.</p>

        <div class="blocks-grid" style="margin-top: 1.15rem;">
          ${BLOCKS_DATA.map(
            (blk) => `
            <article class="paper-card demo-tile" id="block-${blk.id}" style="${focusBlockId === blk.id ? "outline: 3px solid var(--orange); outline-offset: 2px;" : ""}">
              <div class="demo-tile-head">
                <div>
                  <span class="meta-pill">${escapeHtml(blk.tag)}</span>
                  <h2 class="demo-tile-title" style="margin-top: 0.35rem;">${escapeHtml(blk.name)}</h2>
                  <p class="demo-tile-sub">${escapeHtml(blk.desc)}</p>
                </div>
              </div>
              ${renderCodePanel(`${blk.id}.html`, blk.snippet)}
            </article>
          `
          ).join("")}
        </div>
      </section>
    `;

    bindInteractiveDemos(els.viewRoot);
    if (focusBlockId) {
      document.getElementById(`block-${focusBlockId}`)?.scrollIntoView({ behavior: state.motion === "reduced" ? "auto" : "smooth", block: "center" });
    }
  }

  function renderFoundationsView(sectionId) {
    els.viewRoot.innerHTML = `
      <section class="paper-sheet" id="foundations-palette" aria-labelledby="foundations-heading">
        <span class="sb-tape sb-tape--top" aria-hidden="true"></span>
        <p class="section-eyebrow">Visual Tokens</p>
        <h1 class="section-title" id="foundations-heading">Foundations &amp; Palette</h1>
        <p class="section-lead">Sketchbook UI uses a compact, high-contrast desk palette with system-only typography and hand-drawn border geometry.</p>

        <div class="swatch-grid" style="margin-top: 1.15rem;">
          ${FOUNDATIONS_SWATCHES.map(
            (sw) => `
            <article class="paper-card swatch-card">
              <div class="swatch-chip" style="background: ${sw.hex};"></div>
              <strong>${escapeHtml(sw.name)}</strong>
              <code>${escapeHtml(sw.token)}: ${escapeHtml(sw.hex)}</code>
              <p class="demo-tile-sub">${escapeHtml(sw.usage)}</p>
            </article>
          `
          ).join("")}
        </div>
      </section>

      <section class="paper-sheet" id="foundations-surfaces" aria-labelledby="surfaces-heading">
        <h2 class="section-title" id="surfaces-heading">Paper, Outlines &amp; Pure CSS Accents</h2>
        <p class="section-lead">Instead of external image sprites, tape strips use angled repeating gradients and paperclips use nested rounded borders.</p>
        <div class="steps-grid" style="margin-top: 1rem;">
          <div class="paper-card">
            <span class="sb-tape sb-tape--top" aria-hidden="true"></span>
            <h3 class="demo-tile-title">Washi Tape</h3>
            <p class="demo-tile-sub">Pinned to sheet headers with subtle angle via <code>--tape-tilt</code>.</p>
          </div>
          <div class="paper-card">
            <span class="sb-paperclip sb-paperclip--corner" aria-hidden="true"></span>
            <h3 class="demo-tile-title">Wire Paperclip</h3>
            <p class="demo-tile-sub">Pure CSS double loop overhanging the upper corner of note cards.</p>
          </div>
          <div class="paper-card">
            <h3 class="demo-tile-title">Irregular Corners</h3>
            <p class="demo-tile-sub">Asymmetric 8-value <code>border-radius</code> + hard <code>4px 4px 0</code> ink shadow.</p>
          </div>
        </div>
      </section>

      <section class="paper-sheet" id="foundations-rhythm" aria-labelledby="rhythm-heading">
        <h2 class="section-title" id="rhythm-heading">Density &amp; Motion Modes</h2>
        <p class="section-lead">Current active settings: <strong>${escapeHtml(state.density)}</strong> density and <strong>${escapeHtml(state.motion)}</strong> motion.</p>
        <div class="demo-form-buttons" style="margin-top: 0.9rem;">
          <button type="button" class="sb-btn sb-btn--yellow" data-open-dialog="settings">Open Display Settings</button>
        </div>
      </section>
    `;

    bindInteractiveDemos(els.viewRoot);
    if (sectionId) {
      document.getElementById(`foundations-${sectionId}`)?.scrollIntoView({ behavior: state.motion === "reduced" ? "auto" : "smooth", block: "start" });
    }
  }

  function renderPlaygroundView() {
    const pg = state.playground;
    const bgMap = { cream: "var(--paper-bg)", yellow: "var(--yellow-soft)", green: "var(--green-soft)" };
    const btnClass = pg.accent === "orange" ? "sb-btn--primary" : pg.accent === "yellow" ? "sb-btn--yellow" : "sb-btn--green";
    const snippet = `<article class="paper-card"${pg.wobble ? "" : ' style="border-radius: 8px;"'}>\n${pg.tape ? '  <span class="sb-tape sb-tape--top" aria-hidden="true"></span>\n' : ""}  <h3>Custom Studio Card</h3>\n  <p>Tuned inside the local Sketchbook playground.</p>\n  <button type="button" class="sb-btn ${btnClass}">Confirm draft</button>\n</article>`;

    els.viewRoot.innerHTML = `
      <section class="paper-sheet" aria-labelledby="playground-heading">
        <span class="sb-tape sb-tape--left" aria-hidden="true"></span>
        <p class="section-eyebrow">Sandbox Sheet</p>
        <h1 class="section-title" id="playground-heading">Interactive Playground</h1>
        <p class="section-lead">Mix paper tints, accent buttons, CSS tape, and hand-drawn corners to preview and copy custom card markup.</p>

        <div class="playground-grid" style="margin-top: 1.15rem;">
          <div class="paper-card demo-stack">
            <div class="sb-field">
              <span class="sb-label">Paper tint</span>
              <div class="segmented-group" role="group" aria-label="Paper tint">
                <button type="button" class="seg-btn" data-pg-tint="cream" aria-pressed="${pg.tint === "cream"}">Cream</button>
                <button type="button" class="seg-btn" data-pg-tint="yellow" aria-pressed="${pg.tint === "yellow"}">Warm Yellow</button>
                <button type="button" class="seg-btn" data-pg-tint="green" aria-pressed="${pg.tint === "green"}">Soft Mint</button>
              </div>
            </div>

            <div class="sb-field">
              <span class="sb-label">Action button accent</span>
              <div class="segmented-group" role="group" aria-label="Button accent">
                <button type="button" class="seg-btn" data-pg-accent="orange" aria-pressed="${pg.accent === "orange"}">Orange</button>
                <button type="button" class="seg-btn" data-pg-accent="yellow" aria-pressed="${pg.accent === "yellow"}">Yellow</button>
                <button type="button" class="seg-btn" data-pg-accent="green" aria-pressed="${pg.accent === "green"}">Green</button>
              </div>
            </div>

            <label class="switch-row">
              <span class="switch-title">Show CSS masking tape</span>
              <input type="checkbox" role="switch" class="sb-switch" data-pg-tape ${pg.tape ? "checked" : ""}>
            </label>

            <label class="switch-row">
              <span class="switch-title">Hand-drawn irregular corners</span>
              <input type="checkbox" role="switch" class="sb-switch" data-pg-wobble ${pg.wobble ? "checked" : ""}>
            </label>
          </div>

          <div class="demo-stack">
            <div class="preview-stage-outer">
              <article class="paper-card" style="width: 100%; background: ${bgMap[pg.tint]}; ${pg.wobble ? "" : "border-radius: 8px;"}">
                ${pg.tape ? '<span class="sb-tape sb-tape--top" aria-hidden="true"></span>' : ""}
                <h2 class="demo-tile-title">Custom Studio Card</h2>
                <p class="demo-tile-sub" style="margin: 0.35rem 0 0.9rem;">Live preview updates as you toggle controls on the left.</p>
                <button type="button" class="sb-btn ${btnClass}" data-fire-toast="success">Confirm draft</button>
              </article>
            </div>
            ${renderCodePanel("custom-card.html", snippet)}
          </div>
        </div>
      </section>
    `;

    bindInteractiveDemos(els.viewRoot);

    els.viewRoot.querySelectorAll("[data-pg-tint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.playground.tint = btn.dataset.pgTint;
        renderPlaygroundView();
      });
    });
    els.viewRoot.querySelectorAll("[data-pg-accent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.playground.accent = btn.dataset.pgAccent;
        renderPlaygroundView();
      });
    });
    els.viewRoot.querySelector("[data-pg-tape]")?.addEventListener("change", (e) => {
      state.playground.tape = e.target.checked;
      renderPlaygroundView();
    });
    els.viewRoot.querySelector("[data-pg-wobble]")?.addEventListener("change", (e) => {
      state.playground.wobble = e.target.checked;
      renderPlaygroundView();
    });
  }

  function renderChangelogView() {
    els.viewRoot.innerHTML = `
      <section class="paper-sheet" aria-labelledby="changelog-heading">
        <span class="sb-tape sb-tape--right" aria-hidden="true"></span>
        <p class="section-eyebrow">Notebook Log</p>
        <h1 class="section-title" id="changelog-heading">Changelog</h1>
        <p class="section-lead">Placeholder release notes tracking recent Sketchbook UI drafting milestones.</p>

        <div class="changelog-list" style="margin-top: 1.15rem;">
          ${CHANGELOG_ENTRIES.map(
            (entry) => `
            <article class="paper-card changelog-entry">
              <div class="changelog-head">
                <span class="section-eyebrow" style="margin: 0;">${escapeHtml(entry.version)}</span>
                <span class="meta-pill">${escapeHtml(entry.date)}</span>
                <span class="count-badge">${escapeHtml(entry.badge)}</span>
              </div>
              <h2 class="demo-tile-title">${escapeHtml(entry.title)}</h2>
              <ul class="changelog-bullets">
                ${entry.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
              </ul>
            </article>
          `
          ).join("")}
        </div>
      </section>
    `;
  }

  /* ==========================================================================
     Hash Router
     ========================================================================== */

  function parseRoute() {
    const raw = (window.location.hash || "#home").replace(/^#/, "").trim();
    const clean = raw.replace(/^\/+/, "");
    const [head, sub] = clean.split("/");

    if (!head || head === "home") return { view: "home", sub: "", rawHash: "#home" };
    if (head === "components") return { view: "components", sub: "", rawHash: "#components" };
    if (head === "component") {
      const targetSlug = sub || COMPONENTS[0].slug;
      return { view: "component", sub: targetSlug, rawHash: `#component/${targetSlug}` };
    }
    if (head === "blocks") return { view: "blocks", sub: sub || "", rawHash: sub ? `#blocks/${sub}` : "#blocks" };
    if (head === "foundations") return { view: "foundations", sub: sub || "", rawHash: sub ? `#foundations/${sub}` : "#foundations" };
    if (head === "playground") return { view: "playground", sub: "", rawHash: "#playground" };
    if (head === "changelog") return { view: "changelog", sub: "", rawHash: "#changelog" };

    return { view: "home", sub: "", rawHash: "#home" };
  }

  function renderCurrentRoute(scrollToTop = true) {
    const route = parseRoute();

    switch (route.view) {
      case "components":
        renderComponentsIndexView();
        break;
      case "component":
        renderComponentDetailView(route.sub);
        break;
      case "blocks":
        renderBlocksView(route.sub);
        break;
      case "foundations":
        renderFoundationsView(route.sub);
        break;
      case "playground":
        renderPlaygroundView();
        break;
      case "changelog":
        renderChangelogView();
        break;
      default:
        renderHomeView();
        break;
    }

    updateActiveNavLinks(route);

    if (mobileMq.matches && state.drawerOpenMobile) {
      setMobileDrawer(false);
    }

    if (scrollToTop && !route.sub) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  /* ==========================================================================
     Search Index & Modal Dialog
     ========================================================================== */

  const SEARCH_INDEX = [
    { title: "Desk Overview", kind: "Start", desc: "Hero paper sheet, interactive showcase, how it works, and stats.", href: "#home" },
    { title: "Components Catalogue", kind: "Components", desc: "Browse and filter all 10 native interactive primitives.", href: "#components" },
    { title: "Foundations & Palette", kind: "Foundations", desc: "Mint desk, cream sheets, ink tokens, tape, and motion rules.", href: "#foundations" },
    { title: "Ready Layout Blocks", kind: "Blocks", desc: "Sign-in card, metrics strip, release sheet, and feedback bar.", href: "#blocks" },
    { title: "Interactive Playground", kind: "More", desc: "Customize card paper tint, tape accent, corners, and copy HTML.", href: "#playground" },
    { title: "Changelog", kind: "More", desc: "Versioned drafting notes and release history.", href: "#changelog" },
    ...COMPONENTS.map((c) => ({
      title: c.name,
      kind: c.category,
      desc: c.summary,
      href: `#component/${c.slug}`,
    })),
    ...BLOCKS_DATA.map((b) => ({
      title: b.name,
      kind: "Block",
      desc: b.desc,
      href: `#blocks/${b.id}`,
    })),
  ];

  function renderSearchMatches() {
    const q = (els.searchInput.value || "").trim().toLowerCase();
    const matches = SEARCH_INDEX.filter((item) => {
      if (!q) return true;
      return `${item.title} ${item.kind} ${item.desc}`.toLowerCase().includes(q);
    });

    state.searchMatches = matches;
    state.searchActiveIdx = 0;
    els.searchStatus.textContent = q
      ? `${matches.length} result${matches.length === 1 ? "" : "s"} for "${q}"`
      : `Showing ${matches.length} indexed pages & components`;

    if (matches.length === 0) {
      els.searchResults.innerHTML = `<li class="demo-form-note">No pages or components match "${escapeHtml(q)}". Try "switch", "tabs", "calendar", or "blocks".</li>`;
      return;
    }

    els.searchResults.innerHTML = matches
      .map(
        (item, i) => `
        <li role="option" aria-selected="${i === state.searchActiveIdx}">
          <button type="button" class="search-result-btn" data-search-href="${item.href}" data-search-idx="${i}" aria-selected="${i === state.searchActiveIdx}">
            <span>
              <span class="search-result-title">${escapeHtml(item.title)}</span>
              <span class="search-result-desc">${escapeHtml(item.desc)}</span>
            </span>
            <span class="search-result-kind">${escapeHtml(item.kind)}</span>
          </button>
        </li>
      `
      )
      .join("");

    els.searchResults.querySelectorAll("[data-search-href]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateFromSearch(btn.dataset.searchHref);
      });
    });
  }

  function highlightSearchIndex(nextIdx) {
    if (!state.searchMatches.length) return;
    state.searchActiveIdx = (nextIdx + state.searchMatches.length) % state.searchMatches.length;
    els.searchResults.querySelectorAll("[data-search-idx]").forEach((btn, i) => {
      const selected = i === state.searchActiveIdx;
      btn.setAttribute("aria-selected", String(selected));
      btn.parentElement?.setAttribute("aria-selected", String(selected));
      if (selected) btn.scrollIntoView({ block: "nearest" });
    });
  }

  function navigateFromSearch(href) {
    if (els.searchDialog.open) els.searchDialog.close("selected");
    window.location.hash = href;
  }

  function openSearchDialog() {
    if (!els.searchDialog.open) {
      els.searchInput.value = "";
      renderSearchMatches();
      els.searchDialog.showModal();
      els.searchInput.focus();
    }
  }

  function openSettingsDialog() {
    if (!els.settingsDialog.open) {
      applyDisplaySettings(false);
      els.settingsDialog.showModal();
    }
  }

  function setupDialogFallbacks() {
    // Reset returnValue on close per modern dialog guidance
    [els.searchDialog, els.settingsDialog].forEach((dlg) => {
      dlg.addEventListener("close", () => {
        dlg.returnValue = "";
      });
    });

    // Progressive click-outside fallback for browsers without native closedby="any"
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (event, dialog) => {
        const sheet = dialog.querySelector(".dialog-sheet") || dialog;
        const rect = sheet.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      [els.searchDialog, els.settingsDialog].forEach((dlg) => {
        let pressedOutside = false;
        dlg.addEventListener("pointerdown", (e) => {
          pressedOutside = isOutside(e, dlg);
        });
        dlg.addEventListener("pointerup", (e) => {
          if (pressedOutside && isOutside(e, dlg)) dlg.close("backdrop");
        });
      });
    }
  }

  /* ==========================================================================
     Initialization
     ========================================================================== */

  function init() {
    buildSidebar();
    loadDisplaySettings();
    setupDialogFallbacks();

    els.navToggleBtn.addEventListener("click", toggleNavigation);
    els.sidebarCloseBtn.addEventListener("click", () => setMobileDrawer(false));
    els.drawerBackdrop.addEventListener("click", () => setMobileDrawer(false));
    mobileMq.addEventListener("change", syncNavAriaOnResize);
    syncNavAriaOnResize();

    els.openSearchBtn.addEventListener("click", openSearchDialog);
    els.openSettingsBtn.addEventListener("click", openSettingsDialog);

    els.searchInput.addEventListener("input", renderSearchMatches);
    els.searchInput.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        highlightSearchIndex(state.searchActiveIdx + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        highlightSearchIndex(state.searchActiveIdx - 1);
      } else if (event.key === "Enter") {
        event.preventDefault();
        const chosen = state.searchMatches[state.searchActiveIdx];
        if (chosen) navigateFromSearch(chosen.href);
      }
    });

    els.settingsDialog.addEventListener("change", (event) => {
      const target = event.target;
      if (target.name === "display-density") {
        state.density = target.value;
        applyDisplaySettings(true);
        showToast("Density updated", `Switched paper rhythm to ${state.density}.`, "info");
      } else if (target.name === "display-motion") {
        state.motion = target.value;
        applyDisplaySettings(true);
        showToast("Motion updated", `Desk motion is now set to ${state.motion}.`, "info");
      }
    });

    els.resetSettingsBtn.addEventListener("click", () => {
      state.density = "comfortable";
      state.motion = "full";
      applyDisplaySettings(true);
      showToast("Defaults restored", "Comfortable density and full motion active.", "success");
    });

    // Global keyboard shortcuts: / or Cmd/Ctrl+K opens Search; Esc closes mobile drawer
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.drawerOpenMobile) {
        setMobileDrawer(false);
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearchDialog();
        return;
      }
      const tag = document.activeElement?.tagName || "";
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || document.activeElement?.isContentEditable;
      if (event.key === "/" && !typing && !els.searchDialog.open && !els.settingsDialog.open) {
        event.preventDefault();
        openSearchDialog();
      }
    });

    window.addEventListener("hashchange", () => renderCurrentRoute(true));
    renderCurrentRoute(false);
  }

  init();
})();
