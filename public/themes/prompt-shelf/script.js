(() => {
  "use strict";

  const STORAGE_KEY = "prompt-shelf:saved-v1";

  const STARTER_RULES = [
    "Before changing files, state the exact boundary you plan to edit and list the assumptions you still need to verify.",
    "Read the relevant source files directly instead of guessing symbol names, signatures, or call sites.",
    "Keep edits minimal and scoped to the requested problem; note unrelated issues separately rather than folding them in.",
    "After every change, explain what you verified, what remains untested, and any edge case that could still break."
  ].join("\n");

  const TOPICS = [
    {
      id: "Codebase",
      description: "Map unfamiliar modules, trace data flow, and isolate root causes before editing."
    },
    {
      id: "Review",
      description: "Catch subtle regressions, missing guards, and contract drift in a diff."
    },
    {
      id: "Design",
      description: "Clarify component boundaries, states, and responsive rules before styling."
    },
    {
      id: "Long runs",
      description: "Keep multi-step refactors verifiable, resumable, and free of silent drift."
    },
    {
      id: "Launch",
      description: "Verify failure paths, rollout readiness, and edge conditions before shipping."
    },
    {
      id: "Writing",
      description: "Draft crisp release notes, ADRs, and handoff summaries grounded in actual changes."
    }
  ];

  const AGENT_FILTERS = [
    "All agents",
    "Terminal agent",
    "IDE assistant",
    "Code reviewer",
    "Planner"
  ];

  const TIPS = [
    {
      id: "map-call-path-before-edit",
      title: "Trace an unfamiliar request path before changing a single line",
      topic: "Codebase",
      agent: "Terminal agent",
      date: "2026-11-24",
      saves: 84,
      prompt: "Trace how [feature or endpoint] moves from entry point to persistence. List only the files and functions involved, note where state mutates, and point out any hidden side effects. Do not edit code yet.",
      why: "Forces the agent to inspect the real call graph instead of making speculative patches near the first matching symbol name.",
      when: "Use at the start of any bug fix or feature request inside a module you have not touched recently."
    },
    {
      id: "isolate-minimum-repro",
      title: "Shrink a noisy bug report down to the smallest failing invariant",
      topic: "Codebase",
      agent: "IDE assistant",
      date: "2026-11-18",
      saves: 62,
      prompt: "Read the symptom below and propose three distinct hypotheses ranked by likelihood. For the top hypothesis, name the smallest input or state transition that would falsify it quickly. Wait for confirmation before patching.",
      why: "Separates diagnosis from repair so the session does not burn turns chasing the first plausible guess.",
      when: "Reach for this when an error surfaces far from its source or only reproduces intermittently."
    },
    {
      id: "audit-hidden-coupling",
      title: "Surface implicit coupling before extracting a shared helper",
      topic: "Codebase",
      agent: "Planner",
      date: "2026-11-05",
      saves: 49,
      prompt: "Inspect every caller of [module or helper]. Group callers by what they actually depend on (return shape, error behavior, ordering, or side effects), and flag any caller that would break if the helper became pure.",
      why: "Highlights behavioral contracts that type signatures alone miss, preventing accidental breakage during cleanup.",
      when: "Use right before splitting a utility file or moving business logic out of a legacy service."
    },
    {
      id: "diff-adversarial-pass",
      title: "Review a working diff for edge cases that happy-path checks miss",
      topic: "Review",
      agent: "Code reviewer",
      date: "2026-11-26",
      saves: 96,
      prompt: "Review these changes as a skeptical maintainer. Ignore formatting and style nits. Focus strictly on null/empty inputs, race conditions, partial failure handling, and backwards compatibility. Cite file and line for each finding.",
      why: "Eliminates filler praise and keeps feedback centered on defects that can actually cause incidents.",
      when: "Run once your implementation looks complete and before asking a teammate for review."
    },
    {
      id: "contract-drift-check",
      title: "Check whether an edit quietly altered an external contract",
      topic: "Review",
      agent: "Code reviewer",
      date: "2026-11-14",
      saves: 58,
      prompt: "Compare the old and new public interface across this change. List every altered parameter default, status code, serialized field, or error message, and mark whether existing callers require migration.",
      why: "Makes subtle interface drift visible in one table before downstream consumers discover it.",
      when: "Useful whenever you refactor API handlers, config loaders, or exported library helpers."
    },
    {
      id: "review-test-signal",
      title: "Spot brittle assertions that pass today but miss real regressions",
      topic: "Review",
      agent: "IDE assistant",
      date: "2026-10-29",
      saves: 44,
      prompt: "Inspect the new tests alongside the implementation. Identify any test that mirrors internal implementation details rather than observable behavior, and list two realistic regressions that would still pass the current suite.",
      why: "Prevents false confidence from tautological mocks and focuses test coverage on user-visible behavior.",
      when: "Apply when a pull request adds lots of mocked unit tests without clear behavior coverage."
    },
    {
      id: "state-matrix-first",
      title: "Enumerate every UI state before writing component markup",
      topic: "Design",
      agent: "Planner",
      date: "2026-11-22",
      saves: 77,
      prompt: "Before writing markup or styles for [component], write a concise state table covering default, empty, loading, error, long-text overflow, and keyboard focus states. Note which element owns focus after each transition.",
      why: "Catches awkward layout jumps, missing empty states, and broken focus flows while changes are still cheap.",
      when: "Start with this whenever adding a new modal, filter bar, form section, or directory view."
    },
    {
      id: "narrow-viewport-audit",
      title: "Stress-test a layout for narrow screens and long labels",
      topic: "Design",
      agent: "IDE assistant",
      date: "2026-11-11",
      saves: 68,
      prompt: "Review the CSS for [view] at 390px and 1280px widths. Point out any fixed widths, unwrapping flex rows, long unbroken code lines, or sticky headers that could create horizontal overflow or obscure focused controls.",
      why: "Surfaces classic responsive regressions—especially inside grids with monospace blocks or sidebars—early.",
      when: "Use right after drafting a new layout or converting a desktop dashboard to a mobile shell."
    },
    {
      id: "visual-hierarchy-trim",
      title: "Reduce visual noise in a dense workspace screen",
      topic: "Design",
      agent: "IDE assistant",
      date: "2026-10-24",
      saves: 53,
      prompt: "Audit the hierarchy of [page or card]. Keep one primary action per card, downgrade secondary metadata to quieter contrast, and suggest what borders, badges, or repeated labels can be removed without losing scanability.",
      why: "Steers agent-generated interfaces away from heavy shadows, competing accent colors, and cluttered cards.",
      when: "Helpful when a first layout pass works functionally but feels crowded or visually loud."
    },
    {
      id: "checkpoint-plan-batches",
      title: "Break a multi-file refactor into reversible checkpoints",
      topic: "Long runs",
      agent: "Terminal agent",
      date: "2026-11-27",
      saves: 91,
      prompt: "Divide this refactor into 3 to 5 small, independently verifiable batches. For each batch, state the files touched, the invariant that must hold afterward, and a clear stop condition if an unexpected caller appears.",
      why: "Prevents sprawling half-finished rewrites and makes it easy to pause, inspect, or revert a single slice.",
      when: "Use before renaming core abstractions, migrating schemas, or restructuring folder layouts."
    },
    {
      id: "handoff-state-summary",
      title: "Generate a clean handoff note before context gets crowded",
      topic: "Long runs",
      agent: "Planner",
      date: "2026-11-16",
      saves: 73,
      prompt: "Summarize our current session into a compact handoff note with four sections: decisions locked in, files already modified, open questions, and the exact next concrete step. Omit exploration dead ends unless they rule out an option.",
      why: "Preserves hard-won context in a tight brief so the next turn or teammate resumes without repeating work.",
      when: "Run midway through a complex investigation or before switching to a fresh session."
    },
    {
      id: "scope-drift-guard",
      title: "Pull a meandering debugging loop back onto the original goal",
      topic: "Long runs",
      agent: "Terminal agent",
      date: "2026-11-02",
      saves: 61,
      prompt: "Pause implementation. Restate the original user goal in two sentences, list every change made so far that directly serves it, and separate any speculative cleanup we should defer or revert.",
      why: "Stops sunk-cost tangents and restores clarity when a task has accumulated several workaround edits.",
      when: "Use whenever a fix starts touching unrelated files or taking twice as many steps as expected."
    },
    {
      id: "failure-mode-precheck",
      title: "Walk through degraded states before shipping a feature",
      topic: "Launch",
      agent: "Planner",
      date: "2026-11-25",
      saves: 79,
      prompt: "Walk through [feature] under four degraded conditions: empty initial data, storage unavailable, slow response, and unexpected malformed input. For each case, state what the user sees and how they recover cleanly.",
      why: "Exposes silent crashes and dead-end screens that rarely show up in seeded development environments.",
      when: "Run during pre-release polish for any user-facing workflow or interactive tool."
    },
    {
      id: "rollback-readiness-note",
      title: "Check whether a release can be rolled back safely",
      topic: "Launch",
      agent: "Code reviewer",
      date: "2026-11-09",
      saves: 52,
      prompt: "Assess what happens if we revert this release after traffic has already hit it. Flag any persisted state format, cached payload, or one-way data transform that the previous version would fail to read.",
      why: "Catches forward-only state changes while there is still time to make reads backwards-compatible.",
      when: "Use before shipping updates that alter persisted browser storage, schemas, or static manifests."
    },
    {
      id: "launch-checklist-from-diff",
      title: "Turn the actual diff into a targeted manual verification list",
      topic: "Launch",
      agent: "Terminal agent",
      date: "2026-10-21",
      saves: 47,
      prompt: "Read the final set of changed files and produce a short manual QA checklist of 6 to 8 concrete user actions to test. Order checks from highest regression risk to lowest, and include expected visible outcomes.",
      why: "Replaces generic checklists with focused checks grounded in the exact code paths that changed.",
      when: "Use right before final sign-off or a demo walkthrough."
    },
    {
      id: "changelog-from-behavior",
      title: "Draft user-facing release notes without internal jargon",
      topic: "Writing",
      agent: "Planner",
      date: "2026-11-21",
      saves: 66,
      prompt: "Turn these technical changes into release notes for builders. Lead each bullet with the user-visible outcome, keep each item to one crisp sentence, and drop internal refactor details that do not affect usage.",
      why: "Keeps changelogs scannable and useful instead of reading like a raw list of file renames.",
      when: "Use when preparing release notes, pull request summaries, or weekly product updates."
    },
    {
      id: "decision-record-draft",
      title: "Capture a lightweight architecture decision in one screen",
      topic: "Writing",
      agent: "Planner",
      date: "2026-11-07",
      saves: 55,
      prompt: "Write a brief architecture decision note with four headings: Context, Decision, Trade-offs accepted, and Revisit trigger. Keep the entire note under 250 words and avoid vague adjectives.",
      why: "Documents why a choice was made so future maintainers know which constraints still apply.",
      when: "Use after settling on a data layout, state strategy, or boundary trade-off."
    },
    {
      id: "readme-replace-guide",
      title: "Document how a teammate can adapt a template in five minutes",
      topic: "Writing",
      agent: "IDE assistant",
      date: "2026-10-19",
      saves: 41,
      prompt: "Inspect the folder structure and data definitions in this project. Write a concise README section explaining each file's role and the exact data fields to edit when replacing placeholder entries with real content.",
      why: "Ensures documentation stays anchored to actual file names and fields rather than stale prose.",
      when: "Use when finishing a reusable component, static theme, or internal starter directory."
    }
  ];

  const INFO_PAGES = {
    "workspace-rules": {
      eyebrow: "Setup · Workspace rules",
      title: "Keep a short session preamble close at hand",
      paragraphs: [
        "Most coding-agent drift happens in the first two turns, before boundaries and verification expectations are clear. Keeping a short, repeatable set of working rules helps sessions stay predictable.",
        "Start with three or four calm rules that match how your team actually works, then adjust them only when you notice the same mistake twice."
      ],
      bullets: [
        "Ask for a file and contract check before the first edit.",
        "Keep unrelated cleanup out of bug-fix diffs.",
        "Require a short note on what was verified and what was not."
      ]
    },
    "prompt-anatomy": {
      eyebrow: "Setup · Prompt anatomy",
      title: "Four parts of a reusable workflow prompt",
      paragraphs: [
        "Short prompts travel better than sprawling templates. Each card in this shelf follows a four-part structure you can adapt to your own repository."
      ],
      bullets: [
        "Scope: point to a concrete module, diff, or user flow.",
        "Lens: specify what to focus on and what to ignore.",
        "Output shape: ask for a table, ranked hypotheses, or concise list.",
        "Stop rule: say whether the agent should pause before editing."
      ]
    },
    "team-habits": {
      eyebrow: "Setup · Team habits",
      title: "Curating a shared shelf for a small team",
      paragraphs: [
        "A prompt directory stays useful when it stays small. Prune prompts that nobody copies for a month and keep phrasing anchored to real friction points from code review and incident retros."
      ],
      bullets: [
        "Title every entry as the problem a builder is facing right now.",
        "Tag each entry with the agent mode where it works best.",
        "Include a two-line note explaining why the phrasing prevents mistakes."
      ]
    },
    about: {
      eyebrow: "About",
      title: "About Prompt Shelf",
      paragraphs: [
        "Prompt Shelf is a self-contained static directory theme built for organizing short, reusable prompts across coding-agent workflows.",
        "Everything in this demo runs locally in plain HTML, CSS, and JavaScript with original placeholder data and browser-local saved bookmarks."
      ],
      bullets: [
        "Zero external fonts, scripts, or third-party assets.",
        "Responsive desktop app shell with a collapsible mobile navigation drawer.",
        "Easy to customize by editing the TIPS array in script.js."
      ]
    },
    pricing: {
      eyebrow: "Pricing placeholder",
      title: "Simple workspace tiers (placeholder)",
      paragraphs: [
        "This section is a static placeholder illustrating where product or team tier details can live in an app-shell directory."
      ],
      bullets: [
        "Personal shelf — local browser bookmarks and unlimited copies.",
        "Team library — shared topic collections, review norms, and versioned starter rules.",
        "Archive export — portable static JSON snapshots for internal handbooks."
      ]
    }
  };

  const state = {
    view: "home", // "home" | "all" | "saved" | "topic"
    topic: null,
    sort: "newest", // "newest" | "saved"
    agent: "All agents",
    query: "",
    savedIds: new Set(),
    activeTipId: null,
    mobileDrawerOpen: false
  };

  const dom = {
    mobileBar: document.querySelector(".mobile-bar"),
    mainStage: document.getElementById("main-content"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileSearchBtn: document.getElementById("mobile-search-btn"),
    sidebar: document.getElementById("sidebar-drawer"),
    sidebarCloseBtn: document.getElementById("sidebar-close-btn"),
    sidebarBackdrop: document.getElementById("sidebar-backdrop"),
    sidebarSearchBtn: document.getElementById("sidebar-search-btn"),
    sidebarTopicList: document.getElementById("sidebar-topic-list"),
    countAll: document.getElementById("count-all"),
    countSaved: document.getElementById("count-saved"),
    countTopics: document.getElementById("count-topics"),
    desktopBrandLink: document.getElementById("desktop-brand-link"),
    mobileBrandLink: document.getElementById("mobile-brand-link"),
    signInBtn: document.getElementById("sign-in-btn"),
    starterRulesText: document.getElementById("starter-rules-text"),
    copyStarterBtn: document.getElementById("copy-starter-btn"),
    sortTabs: document.querySelectorAll(".sort-tab"),
    searchInput: document.getElementById("prompt-search"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    agentFilters: document.getElementById("agent-filters"),
    activeFilters: document.getElementById("active-filters"),
    activeFilterLabel: document.getElementById("active-filter-label"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    resultSummary: document.getElementById("result-summary"),
    tipsGrid: document.getElementById("tips-grid"),
    emptyState: document.getElementById("empty-state"),
    emptyTitle: document.getElementById("empty-title"),
    emptyDesc: document.getElementById("empty-desc"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    needGroups: document.getElementById("need-groups"),
    tipModal: document.getElementById("tip-modal"),
    tipModalTopic: document.getElementById("tip-modal-topic"),
    tipModalAgent: document.getElementById("tip-modal-agent"),
    tipModalDate: document.getElementById("tip-modal-date"),
    tipModalTitle: document.getElementById("tip-modal-title"),
    tipModalPrompt: document.getElementById("tip-modal-prompt"),
    tipModalWhy: document.getElementById("tip-modal-why"),
    tipModalWhen: document.getElementById("tip-modal-when"),
    tipModalCopy: document.getElementById("tip-modal-copy"),
    tipModalSave: document.getElementById("tip-modal-save"),
    tipModalSaves: document.getElementById("tip-modal-saves"),
    tipModalClose: document.getElementById("tip-modal-close"),
    infoModal: document.getElementById("info-modal"),
    infoModalEyebrow: document.getElementById("info-modal-eyebrow"),
    infoModalTitle: document.getElementById("info-modal-title"),
    infoModalContent: document.getElementById("info-modal-content"),
    infoModalClose: document.getElementById("info-modal-close"),
    toast: document.getElementById("copy-toast")
  };

  let toastTimer = null;
  const mobileMedia = window.matchMedia("(max-width: 900px)");

  /* ---------- Storage Helpers ---------- */

  function loadSavedIds() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      const validIds = new Set(TIPS.map((t) => t.id));
      return new Set(parsed.filter((id) => typeof id === "string" && validIds.has(id)));
    } catch {
      return new Set();
    }
  }

  function persistSavedIds() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.savedIds]));
    } catch {
      // Storage unavailable (private browsing or restricted sandbox); keep in-memory state.
    }
  }

  function getDisplaySaves(tip) {
    return tip.saves + (state.savedIds.has(tip.id) ? 1 : 0);
  }

  function formatDate(isoDate) {
    const [year, month, day] = isoDate.split("-").map(Number);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    if (!year || !month || !day || !months[month - 1]) return isoDate;
    return `${months[month - 1]} ${day}, ${year}`;
  }

  /* ---------- Clipboard + Confirmation ---------- */

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to textarea fallback.
      }
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    textarea.remove();
    return copied;
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      dom.toast.hidden = true;
    }, 2200);
  }

  async function handleCopyAction(text, buttonEl, confirmationMessage) {
    const ok = await copyText(text);
    const labelEl = buttonEl ? buttonEl.querySelector(".copy-label") : null;

    if (buttonEl && labelEl) {
      const originalText = buttonEl.dataset.originalLabel || labelEl.textContent;
      buttonEl.dataset.originalLabel = originalText;
      buttonEl.classList.add("is-copied");
      labelEl.textContent = ok ? "Copied" : "Copy ready";

      if (buttonEl._copyResetTimer) {
        window.clearTimeout(buttonEl._copyResetTimer);
      }
      buttonEl._copyResetTimer = window.setTimeout(() => {
        buttonEl.classList.remove("is-copied");
        labelEl.textContent = originalText;
      }, 1700);
    }

    showToast(ok ? confirmationMessage : "Clipboard unavailable — select and copy manually.");
  }

  /* ---------- Filtering & Sorting ---------- */

  function getFilteredTips() {
    const q = state.query.trim().toLowerCase();

    const filtered = TIPS.filter((tip) => {
      if (state.view === "saved" && !state.savedIds.has(tip.id)) {
        return false;
      }
      if (state.view === "topic" && state.topic && tip.topic !== state.topic) {
        return false;
      }
      if (state.agent !== "All agents" && tip.agent !== state.agent) {
        return false;
      }
      if (q) {
        const haystack = [
          tip.title,
          tip.prompt,
          tip.topic,
          tip.agent,
          tip.why,
          tip.when
        ].join(" ").toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (state.sort === "saved") {
        const diff = getDisplaySaves(b) - getDisplaySaves(a);
        if (diff !== 0) return diff;
      }
      const dateDiff = b.date.localeCompare(a.date);
      return dateDiff !== 0 ? dateDiff : a.title.localeCompare(b.title);
    });

    return filtered;
  }

  /* ---------- Rendering ---------- */

  function createIconSvg(kind) {
    const tplId = kind === "copy" ? "icon-copy-tpl" : "icon-save-tpl";
    const tpl = document.getElementById(tplId);
    return tpl.content.firstElementChild.cloneNode(true);
  }

  function renderSidebarTopics() {
    dom.sidebarTopicList.textContent = "";

    for (const topic of TOPICS) {
      const count = TIPS.filter((t) => t.topic === topic.id).length;
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-item";
      btn.dataset.topicFilter = topic.id;

      const labelSpan = document.createElement("span");
      labelSpan.className = "nav-item-label";
      labelSpan.textContent = topic.id;

      const countSpan = document.createElement("span");
      countSpan.className = "nav-count";
      countSpan.textContent = String(count);

      btn.append(labelSpan, countSpan);
      li.append(btn);
      dom.sidebarTopicList.append(li);
    }

    dom.countAll.textContent = String(TIPS.length);
    dom.countTopics.textContent = String(TOPICS.length);
  }

  function renderAgentFilters() {
    dom.agentFilters.textContent = "";

    for (const agent of AGENT_FILTERS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill";
      btn.dataset.agentFilter = agent;
      btn.textContent = agent;
      btn.setAttribute("aria-pressed", String(state.agent === agent));
      if (state.agent === agent) {
        btn.classList.add("is-active");
      }
      dom.agentFilters.append(btn);
    }
  }

  function syncSidebarState() {
    dom.countSaved.textContent = String(state.savedIds.size);

    const viewButtons = dom.sidebar.querySelectorAll("[data-nav-view]");
    for (const btn of viewButtons) {
      const isCurrent = btn.dataset.navView === state.view;
      btn.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    }

    const topicButtons = dom.sidebar.querySelectorAll("[data-topic-filter]");
    for (const btn of topicButtons) {
      const isCurrent = state.view === "topic" && state.topic === btn.dataset.topicFilter;
      btn.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    }
  }

  function syncControlsState() {
    for (const tab of dom.sortTabs) {
      const isSelected = tab.dataset.sort === state.sort;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    }

    const agentButtons = dom.agentFilters.querySelectorAll("[data-agent-filter]");
    for (const btn of agentButtons) {
      const isActive = btn.dataset.agentFilter === state.agent;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    }

    dom.searchClearBtn.hidden = state.query.length === 0;

    const activeParts = [];
    if (state.view === "saved") activeParts.push("Saved shelf");
    if (state.view === "topic" && state.topic) activeParts.push(`Topic: ${state.topic}`);
    if (state.agent !== "All agents") activeParts.push(`Agent: ${state.agent}`);
    if (state.query.trim()) activeParts.push(`Query: "${state.query.trim()}"`);

    if (activeParts.length > 0) {
      dom.activeFilterLabel.textContent = activeParts.join(" · ");
      dom.activeFilters.hidden = false;
    } else {
      dom.activeFilters.hidden = true;
    }
  }

  function createTipCard(tip) {
    const isSaved = state.savedIds.has(tip.id);
    const article = document.createElement("article");
    article.className = "tip-card";
    article.dataset.tipId = tip.id;

    const topRow = document.createElement("div");
    topRow.className = "tip-card-top";

    const titleBtn = document.createElement("button");
    titleBtn.type = "button";
    titleBtn.className = "tip-title-btn";
    titleBtn.dataset.openTip = tip.id;
    titleBtn.textContent = tip.title;
    topRow.append(titleBtn);

    const previewBtn = document.createElement("button");
    previewBtn.type = "button";
    previewBtn.className = "tip-prompt-trigger";
    previewBtn.dataset.openTip = tip.id;
    previewBtn.setAttribute("aria-label", `Inspect full prompt: ${tip.title}`);

    const previewCode = document.createElement("span");
    previewCode.className = "tip-prompt-preview";
    previewCode.textContent = tip.prompt;
    previewBtn.append(previewCode);

    const metaRow = document.createElement("div");
    metaRow.className = "tip-meta-row";

    const topicBadge = document.createElement("span");
    topicBadge.className = "badge badge-topic";
    topicBadge.textContent = tip.topic;

    const agentBadge = document.createElement("span");
    agentBadge.className = "badge badge-agent";
    agentBadge.textContent = tip.agent;

    const dateEl = document.createElement("time");
    dateEl.className = "tip-date";
    dateEl.dateTime = tip.date;
    dateEl.textContent = formatDate(tip.date);

    metaRow.append(topicBadge, agentBadge, dateEl);

    const actionsRow = document.createElement("div");
    actionsRow.className = "tip-actions";

    const leftActions = document.createElement("div");
    leftActions.className = "tip-actions-left";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn btn-secondary btn-sm copy-trigger";
    copyBtn.dataset.copyTip = tip.id;
    const copyLabel = document.createElement("span");
    copyLabel.className = "copy-label";
    copyLabel.textContent = "Copy";
    copyBtn.append(createIconSvg("copy"), copyLabel);

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "btn btn-ghost btn-sm";
    openBtn.dataset.openTip = tip.id;
    openBtn.textContent = "Details";

    leftActions.append(copyBtn, openBtn);

    const rightActions = document.createElement("div");
    rightActions.className = "tip-actions-right";

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "btn btn-secondary btn-sm save-btn";
    saveBtn.dataset.saveTip = tip.id;
    saveBtn.setAttribute("aria-pressed", String(isSaved));
    saveBtn.setAttribute("aria-label", `${isSaved ? "Remove from saved" : "Save prompt"}: ${tip.title}`);

    const saveLabel = document.createElement("span");
    saveLabel.className = "save-label";
    saveLabel.textContent = isSaved ? "Saved" : "Save";

    const saveCount = document.createElement("span");
    saveCount.className = "save-count";
    saveCount.textContent = String(getDisplaySaves(tip));

    saveBtn.append(createIconSvg("save"), saveLabel, saveCount);
    rightActions.append(saveBtn);

    actionsRow.append(leftActions, rightActions);

    article.append(topRow, previewBtn, metaRow, actionsRow);
    return article;
  }

  function renderDirectory() {
    const tips = getFilteredTips();
    dom.tipsGrid.textContent = "";

    const total = TIPS.length;
    const scopeLabel = state.view === "saved"
      ? "saved"
      : state.view === "topic" && state.topic
        ? `in ${state.topic}`
        : "in library";

    dom.resultSummary.textContent = tips.length === total && state.view !== "saved"
      ? `Showing all ${total} prompts`
      : `Showing ${tips.length} of ${total} prompts (${scopeLabel})`;

    if (tips.length === 0) {
      dom.emptyState.hidden = false;
      if (state.view === "saved" && state.savedIds.size === 0) {
        dom.emptyTitle.textContent = "Your saved shelf is empty";
        dom.emptyDesc.textContent = "Click Save on any prompt card to keep it pinned in this browser.";
      } else {
        dom.emptyTitle.textContent = "No prompts match those filters";
        dom.emptyDesc.textContent = "Try a shorter phrase, switch agent fit back to all, or clear your topic selection.";
      }
      return;
    }

    dom.emptyState.hidden = true;
    const fragment = document.createDocumentFragment();
    for (const tip of tips) {
      fragment.append(createTipCard(tip));
    }
    dom.tipsGrid.append(fragment);
  }

  function renderFindByNeed() {
    dom.needGroups.textContent = "";
    const fragment = document.createDocumentFragment();

    for (const topic of TOPICS) {
      const groupTips = TIPS
        .filter((t) => t.topic === topic.id)
        .sort((a, b) => getDisplaySaves(b) - getDisplaySaves(a))
        .slice(0, 3);

      const section = document.createElement("section");
      section.className = "need-group";
      section.setAttribute("aria-labelledby", `need-group-${topic.id.toLowerCase().replace(/\s+/g, "-")}`);

      const head = document.createElement("div");
      head.className = "need-group-head";

      const titleWrap = document.createElement("div");
      titleWrap.className = "need-group-title-wrap";

      const h3 = document.createElement("h3");
      h3.className = "need-group-title";
      h3.id = `need-group-${topic.id.toLowerCase().replace(/\s+/g, "-")}`;
      h3.textContent = topic.id;

      const desc = document.createElement("p");
      desc.className = "need-group-desc";
      desc.textContent = topic.description;

      titleWrap.append(h3, desc);

      const filterLink = document.createElement("button");
      filterLink.type = "button";
      filterLink.className = "text-link reset-link";
      filterLink.dataset.jumpTopic = topic.id;
      filterLink.textContent = `Filter ${topic.id}`;

      head.append(titleWrap, filterLink);

      const row = document.createElement("div");
      row.className = "need-cards-row";

      for (const tip of groupTips) {
        const card = document.createElement("article");
        card.className = "need-card";

        const titleBtn = document.createElement("button");
        titleBtn.type = "button";
        titleBtn.className = "need-card-title";
        titleBtn.dataset.openTip = tip.id;
        titleBtn.textContent = tip.title;

        const snippet = document.createElement("p");
        snippet.className = "need-card-snippet";
        snippet.textContent = tip.prompt;

        const footer = document.createElement("div");
        footer.className = "need-card-footer";

        const agentSpan = document.createElement("span");
        agentSpan.textContent = `${tip.agent} · ${getDisplaySaves(tip)} saves`;

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn btn-secondary btn-sm copy-trigger";
        copyBtn.dataset.copyTip = tip.id;
        const copyLabel = document.createElement("span");
        copyLabel.className = "copy-label";
        copyLabel.textContent = "Copy";
        copyBtn.append(copyLabel);

        footer.append(agentSpan, copyBtn);
        card.append(titleBtn, snippet, footer);
        row.append(card);
      }

      section.append(head, row);
      fragment.append(section);
    }

    dom.needGroups.append(fragment);
  }

  function renderAll() {
    syncSidebarState();
    syncControlsState();
    renderDirectory();
    renderFindByNeed();
    if (state.activeTipId && dom.tipModal.open) {
      syncTipModalSaveState(state.activeTipId);
    }
  }

  /* ---------- Tip Detail Modal ---------- */

  function syncTipModalSaveState(tipId) {
    const tip = TIPS.find((t) => t.id === tipId);
    if (!tip) return;
    const isSaved = state.savedIds.has(tip.id);
    dom.tipModalSave.setAttribute("aria-pressed", String(isSaved));
    dom.tipModalSave.querySelector(".save-label").textContent = isSaved ? "Saved" : "Save";
    dom.tipModalSaves.textContent = String(getDisplaySaves(tip));
  }

  function openTipModal(tipId) {
    const tip = TIPS.find((t) => t.id === tipId);
    if (!tip) return;

    state.activeTipId = tip.id;
    dom.tipModalTopic.textContent = tip.topic;
    dom.tipModalAgent.textContent = tip.agent;
    dom.tipModalDate.textContent = formatDate(tip.date);
    dom.tipModalTitle.textContent = tip.title;
    dom.tipModalPrompt.textContent = tip.prompt;
    dom.tipModalWhy.textContent = tip.why;
    dom.tipModalWhen.textContent = tip.when;
    dom.tipModalCopy.classList.remove("is-copied");
    dom.tipModalCopy.querySelector(".copy-label").textContent = "Copy prompt";
    syncTipModalSaveState(tip.id);

    if (!dom.tipModal.open) {
      dom.tipModal.showModal();
    }
  }

  /* ---------- Info / Sign-in Modal ---------- */

  function openInfoModal(key) {
    dom.infoModalContent.textContent = "";

    if (key === "sign-in") {
      dom.infoModalEyebrow.textContent = "Account placeholder";
      dom.infoModalTitle.textContent = "Sign in to Prompt Shelf";

      const intro = document.createElement("p");
      intro.textContent = "This static theme does not connect to a backend account service. Saved prompts are already stored locally in your browser.";

      const form = document.createElement("form");
      form.className = "placeholder-form";
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        dom.infoModal.close();
        showToast("Static theme placeholder — no credentials were sent.");
      });

      const emailLabel = document.createElement("label");
      emailLabel.className = "placeholder-field";
      emailLabel.textContent = "Work email";
      const emailInput = document.createElement("input");
      emailInput.type = "email";
      emailInput.placeholder = "builder@example.test";
      emailInput.autocomplete = "off";
      emailLabel.append(emailInput);

      const submitBtn = document.createElement("button");
      submitBtn.type = "submit";
      submitBtn.className = "btn btn-primary";
      submitBtn.textContent = "Continue (placeholder)";

      const note = document.createElement("p");
      note.className = "placeholder-note";
      note.textContent = "Wire this form to your preferred auth provider when adapting the theme.";

      form.append(emailLabel, submitBtn);
      dom.infoModalContent.append(intro, form, note);
    } else {
      const page = INFO_PAGES[key];
      if (!page) return;
      dom.infoModalEyebrow.textContent = page.eyebrow;
      dom.infoModalTitle.textContent = page.title;

      for (const text of page.paragraphs) {
        const p = document.createElement("p");
        p.textContent = text;
        dom.infoModalContent.append(p);
      }

      if (page.bullets && page.bullets.length > 0) {
        const ul = document.createElement("ul");
        for (const item of page.bullets) {
          const li = document.createElement("li");
          li.textContent = item;
          ul.append(li);
        }
        dom.infoModalContent.append(ul);
      }
    }

    if (!dom.infoModal.open) {
      dom.infoModal.showModal();
    }
  }

  /* ---------- Mobile Sidebar Drawer ---------- */

  function syncSidebarSemantics() {
    if (mobileMedia.matches) {
      dom.sidebar.setAttribute("role", "dialog");
      dom.sidebar.setAttribute("aria-label", "Workspace navigation");
      if (!state.mobileDrawerOpen) {
        dom.sidebar.removeAttribute("aria-modal");
      }
    } else {
      if (state.mobileDrawerOpen) {
        closeMobileDrawer({ restoreFocus: false });
      }
      dom.sidebar.removeAttribute("role");
      dom.sidebar.removeAttribute("aria-modal");
      dom.sidebar.setAttribute("aria-label", "Workspace navigation");
      dom.mainStage.inert = false;
      if (dom.mobileBar) dom.mobileBar.inert = false;
    }
  }

  function openMobileDrawer() {
    if (!mobileMedia.matches) return;
    state.mobileDrawerOpen = true;
    dom.sidebar.classList.add("is-open");
    dom.sidebar.setAttribute("aria-modal", "true");
    dom.sidebarBackdrop.hidden = false;
    dom.mobileMenuBtn.setAttribute("aria-expanded", "true");
    dom.mainStage.inert = true;
    if (dom.mobileBar) dom.mobileBar.inert = true;
    dom.sidebarCloseBtn.focus();
  }

  function closeMobileDrawer({ restoreFocus = true } = {}) {
    if (!state.mobileDrawerOpen) return;
    state.mobileDrawerOpen = false;
    dom.sidebar.classList.remove("is-open");
    dom.sidebar.removeAttribute("aria-modal");
    dom.sidebarBackdrop.hidden = true;
    dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
    dom.mainStage.inert = false;
    if (dom.mobileBar) dom.mobileBar.inert = false;
    if (restoreFocus && mobileMedia.matches) {
      dom.mobileMenuBtn.focus();
    }
  }

  /* ---------- State Actions ---------- */

  function toggleSaveTip(tipId) {
    const tip = TIPS.find((t) => t.id === tipId);
    if (!tip) return;

    if (state.savedIds.has(tip.id)) {
      state.savedIds.delete(tip.id);
      showToast("Removed from saved shelf.");
    } else {
      state.savedIds.add(tip.id);
      showToast("Saved to browser shelf.");
    }
    persistSavedIds();
    renderAll();
  }

  function resetAllFilters() {
    state.view = "home";
    state.topic = null;
    state.agent = "All agents";
    state.query = "";
    dom.searchInput.value = "";
    renderAll();
  }

  function focusSearchInput() {
    closeMobileDrawer({ restoreFocus: false });
    dom.searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
    dom.searchInput.focus({ preventScroll: true });
  }

  function installLightDismissFallback() {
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

  /* ---------- Event Wiring ---------- */

  function bindEvents() {
    dom.mobileMenuBtn.addEventListener("click", openMobileDrawer);
    dom.sidebarCloseBtn.addEventListener("click", () => closeMobileDrawer());
    dom.sidebarBackdrop.addEventListener("click", () => closeMobileDrawer());
    dom.mobileSearchBtn.addEventListener("click", focusSearchInput);
    dom.sidebarSearchBtn.addEventListener("click", focusSearchInput);

    const handleBrandClick = (event) => {
      event.preventDefault();
      resetAllFilters();
      closeMobileDrawer({ restoreFocus: false });
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    dom.desktopBrandLink.addEventListener("click", handleBrandClick);
    dom.mobileBrandLink.addEventListener("click", handleBrandClick);

    dom.sidebar.addEventListener("click", (event) => {
      const navViewBtn = event.target.closest("[data-nav-view]");
      if (navViewBtn) {
        const nextView = navViewBtn.dataset.navView;
        state.view = nextView;
        state.topic = null;
        renderAll();
        closeMobileDrawer({ restoreFocus: false });
        if (nextView === "all" || nextView === "saved") {
          document.querySelector(".directory-section").scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      const topicBtn = event.target.closest("[data-topic-filter]");
      if (topicBtn) {
        const nextTopic = topicBtn.dataset.topicFilter;
        if (state.view === "topic" && state.topic === nextTopic) {
          state.view = "home";
          state.topic = null;
        } else {
          state.view = "topic";
          state.topic = nextTopic;
        }
        renderAll();
        closeMobileDrawer({ restoreFocus: false });
        document.querySelector(".directory-section").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      const anchorLink = event.target.closest("[data-nav-anchor]");
      if (anchorLink) {
        closeMobileDrawer({ restoreFocus: false });
        return;
      }

      const infoBtn = event.target.closest("[data-info-modal]");
      if (infoBtn) {
        closeMobileDrawer({ restoreFocus: false });
        openInfoModal(infoBtn.dataset.infoModal);
      }
    });

    dom.signInBtn.addEventListener("click", () => {
      closeMobileDrawer({ restoreFocus: false });
      openInfoModal("sign-in");
    });

    dom.copyStarterBtn.addEventListener("click", () => {
      handleCopyAction(STARTER_RULES, dom.copyStarterBtn, "Starter rules copied to clipboard.");
    });

    for (const tab of dom.sortTabs) {
      tab.addEventListener("click", () => {
        state.sort = tab.dataset.sort;
        renderAll();
      });
    }

    dom.agentFilters.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-agent-filter]");
      if (!btn) return;
      state.agent = btn.dataset.agentFilter;
      renderAll();
    });

    dom.searchInput.addEventListener("input", () => {
      state.query = dom.searchInput.value;
      renderAll();
    });

    dom.searchClearBtn.addEventListener("click", () => {
      state.query = "";
      dom.searchInput.value = "";
      renderAll();
      dom.searchInput.focus();
    });

    dom.resetFiltersBtn.addEventListener("click", resetAllFilters);
    dom.emptyResetBtn.addEventListener("click", resetAllFilters);

    document.addEventListener("click", (event) => {
      const copyBtn = event.target.closest("[data-copy-tip]");
      if (copyBtn) {
        const tip = TIPS.find((t) => t.id === copyBtn.dataset.copyTip);
        if (tip) {
          handleCopyAction(tip.prompt, copyBtn, `Copied "${tip.title}"`);
        }
        return;
      }

      const saveBtn = event.target.closest("[data-save-tip]");
      if (saveBtn) {
        toggleSaveTip(saveBtn.dataset.saveTip);
        return;
      }

      const openTrigger = event.target.closest("[data-open-tip]");
      if (openTrigger) {
        openTipModal(openTrigger.dataset.openTip);
        return;
      }

      const jumpTopicBtn = event.target.closest("[data-jump-topic]");
      if (jumpTopicBtn) {
        state.view = "topic";
        state.topic = jumpTopicBtn.dataset.jumpTopic;
        renderAll();
        document.querySelector(".directory-section").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    dom.tipModalCopy.addEventListener("click", () => {
      const tip = TIPS.find((t) => t.id === state.activeTipId);
      if (tip) {
        handleCopyAction(tip.prompt, dom.tipModalCopy, `Copied "${tip.title}"`);
      }
    });

    dom.tipModalSave.addEventListener("click", () => {
      if (state.activeTipId) {
        toggleSaveTip(state.activeTipId);
      }
    });

    dom.tipModalClose.addEventListener("click", () => {
      dom.tipModal.close();
    });

    dom.tipModal.addEventListener("close", () => {
      dom.tipModal.returnValue = "";
      state.activeTipId = null;
    });

    dom.infoModalClose.addEventListener("click", () => {
      dom.infoModal.close();
    });

    dom.infoModal.addEventListener("close", () => {
      dom.infoModal.returnValue = "";
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.mobileDrawerOpen) {
        closeMobileDrawer();
        return;
      }

      if (
        event.key === "/" &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !dom.tipModal.open &&
        !dom.infoModal.open &&
        !(document.activeElement instanceof HTMLInputElement) &&
        !(document.activeElement instanceof HTMLTextAreaElement)
      ) {
        event.preventDefault();
        focusSearchInput();
      }
    });

    mobileMedia.addEventListener("change", syncSidebarSemantics);
  }

  /* ---------- Init ---------- */

  function init() {
    state.savedIds = loadSavedIds();
    dom.starterRulesText.textContent = STARTER_RULES;
    renderSidebarTopics();
    renderAgentFilters();
    syncSidebarSemantics();
    installLightDismissFallback();
    bindEvents();
    renderAll();
  }

  init();
})();
