(function () {
  "use strict";

  const THEME_STORAGE_KEY = "maker-profile-theme-v1";
  const PLACEHOLDER_TOAST_MSG = "Placeholder link in this theme demo.";

  const PROJECTS = [
    {
      slug: "rankboard",
      name: "RankBoard",
      description:
        "A practice leaderboard that tracks daily coding streaks across platforms and ranks steady effort over one-off spikes.",
      chips: ["Python", "SQLite", "CSS", "Docker", "Nginx"],
      previewTheme: "dark",
      mockVariant: "leaderboard",
      features: [
        {
          lead: "Streak Scoring",
          text: "Weights consecutive daily practice higher than occasional weekend bursts so steady effort stays visible.",
        },
        {
          lead: "Multi-Platform Sync",
          text: "Pulls completed problem counts from connected practice logs on a lightweight hourly schedule.",
        },
        {
          lead: "Cohort Tables",
          text: "Groups study partners into compact weekly tables with clear delta markers and tie handling.",
        },
        {
          lead: "SQLite Storage",
          text: "Keeps user timelines and snapshot rollups in a single backed-up database file with fast reads.",
        },
        {
          lead: "Containerized Deploy",
          text: "Ships as a small Docker image fronted by Nginx with automated daily dump checks.",
        },
      ],
    },
    {
      slug: "shortpath",
      name: "shortpath",
      description:
        "A small link shortener with click counts, expiry rules, and a clean dashboard for managing redirects.",
      chips: ["TypeScript", "Postgres", "Redis", "Docker", "Nginx"],
      previewTheme: "light",
      mockVariant: "links",
      features: [
        {
          lead: "Custom Slugs",
          text: "Lets creators reserve readable short paths or generate compact collision-free tokens automatically.",
        },
        {
          lead: "Expiry Controls",
          text: "Supports time-based expiration windows and click caps that retire links without manual cleanup.",
        },
        {
          lead: "Fast Redirect Cache",
          text: "Caches active destination mappings in Redis so frequent lookups resolve in a single millisecond.",
        },
        {
          lead: "Click Ledger",
          text: "Records aggregate daily visit totals and referrer buckets in Postgres without tracking personal cookies.",
        },
        {
          lead: "Plain Dashboard",
          text: "Lists active, paused, and expired redirects in a filterable table with one-click copy controls.",
        },
      ],
    },
    {
      slug: "callnotes",
      name: "CallNotes",
      description:
        "A call companion that records consent-based calls, transcribes them, and files searchable summaries.",
      chips: ["Python", "WebRTC", "SQLite", "Redis"],
      previewTheme: "light",
      mockVariant: "transcript",
      features: [
        {
          lead: "Explicit Consent Gate",
          text: "Prompts every participant before audio capture starts and displays a clear live recording badge.",
        },
        {
          lead: "Speaker Turns",
          text: "Separates audio tracks over WebRTC so transcripts keep clean speaker labels and timestamps.",
        },
        {
          lead: "Structured Summaries",
          text: "Extracts key decisions, open questions, and follow-up owners into a short post-call brief.",
        },
        {
          lead: "Full-Text Archive",
          text: "Indexes every transcript in SQLite so past conversations surface quickly by keyword or topic.",
        },
        {
          lead: "Queued Processing",
          text: "Uses Redis background jobs to run transcription and summary steps without stalling active calls.",
        },
      ],
    },
    {
      slug: "cliploop",
      name: "ClipLoop",
      description:
        "A browser helper that keeps video quality steady and replays short clips without page reloads.",
      chips: ["TypeScript", "CSS", "Browser APIs", "SQLite"],
      previewTheme: "dark",
      mockVariant: "player",
      features: [
        {
          lead: "Quality Lock",
          text: "Holds playback at a preferred resolution preset so adaptive players stop dropping clarity mid-session.",
        },
        {
          lead: "Precision A-B Loops",
          text: "Marks start and end timestamps with keyboard shortcuts to replay tricky segments smoothly.",
        },
        {
          lead: "Zero-Reload Switching",
          text: "Updates playback controls in place through standard Browser APIs without refreshing the tab.",
        },
        {
          lead: "Saved Bookmarks",
          text: "Stores labeled clip ranges locally in SQLite for quick review during study or editing sessions.",
        },
        {
          lead: "Minimal Overlay",
          text: "Renders a compact keyboard-accessible toolbar styled with lightweight CSS that stays out of the way.",
        },
      ],
    },
    {
      slug: "roleradar",
      name: "RoleRadar",
      description:
        "A job tracker that scores listings against a skills profile and flags the closest matches each morning.",
      chips: ["Python", "Postgres", "Docker", "Redis", "Nginx"],
      previewTheme: "light",
      mockVariant: "radar",
      features: [
        {
          lead: "Skill Weighting",
          text: "Scores new openings against must-have tools, preferred stacks, and role seniority rules.",
        },
        {
          lead: "Morning Digest",
          text: "Compiles the top-scoring matches once per day so job searching stays calm and bounded.",
        },
        {
          lead: "Duplicate Filtering",
          text: "Normalizes titles and company records in Postgres to merge reposted listings automatically.",
        },
        {
          lead: "Pipeline Notes",
          text: "Tracks saved roles, application dates, and interview notes in one compact status view.",
        },
        {
          lead: "Scheduled Workers",
          text: "Runs collection and scoring queues through Redis inside a self-hosted Docker and Nginx stack.",
        },
      ],
    },
    {
      slug: "notenest",
      name: "NoteNest",
      description:
        "A private notes app with offline sync, tags, and full-text search across devices.",
      chips: ["TypeScript", "SQLite", "Redis", "CSS"],
      previewTheme: "dark",
      mockVariant: "notes",
      features: [
        {
          lead: "Offline-First Editing",
          text: "Writes every keystroke locally first and reconciles changes cleanly when connectivity returns.",
        },
        {
          lead: "Fast Full-Text Search",
          text: "Queries titles, body copy, and nested tags in milliseconds using local SQLite indexes.",
        },
        {
          lead: "Lightweight Tagging",
          text: "Organizes notes with flat multi-tag filters instead of rigid folder hierarchies.",
        },
        {
          lead: "Sync Delta Stream",
          text: "Publishes small revision payloads through Redis to keep desktop and mobile in step.",
        },
        {
          lead: "Distraction-Free Reading",
          text: "Uses crisp typography and restrained CSS spacing that adapts cleanly to light and dark modes.",
        },
      ],
    },
  ];

  const TECH_STACK = [
    {
      name: "Python",
      icon:
        '<svg class="tech-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<rect x="4" y="4" width="11" height="8" rx="3" fill="#4b7aa1"/>' +
        '<rect x="9" y="12" width="11" height="8" rx="3" fill="#c9a24b"/>' +
        '<circle cx="7.5" cy="7.5" r="1.2" fill="#ffffff"/>' +
        '<circle cx="16.5" cy="16.5" r="1.2" fill="#ffffff"/>' +
        "</svg>",
    },
    {
      name: "TypeScript",
      icon:
        '<svg class="tech-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<rect x="3" y="3" width="18" height="18" rx="4" fill="#4a7bb0"/>' +
        '<path d="M7.5 10h6M10.5 10v7" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M16.8 11.2c-.6-.6-2.2-.7-2.2.8 0 1.4 2.4 1.3 2.4 3 0 1.5-1.8 1.7-2.6 1" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>' +
        "</svg>",
    },
    {
      name: "SQLite",
      icon:
        '<svg class="tech-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<ellipse cx="12" cy="7" rx="7" ry="3" fill="#52829b"/>' +
        '<path d="M5 7v5c0 1.66 3.13 3 7 3s7-1.34 7-3V7" stroke="#52829b" stroke-width="1.8"/>' +
        '<path d="M5 12v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" stroke="#52829b" stroke-width="1.8"/>' +
        "</svg>",
    },
    {
      name: "Postgres",
      icon:
        '<svg class="tech-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<path d="M12 3.5 19 7v5.5c0 4.2-3 7-7 8-4-1-7-3.8-7-8V7l7-3.5z" fill="#4f6d9a" fill-opacity="0.18" stroke="#4f6d9a" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M9.5 10.5v4.5M14.5 10.5v4.5M9.5 10.5h5" stroke="#4f6d9a" stroke-width="1.8" stroke-linecap="round"/>' +
        "</svg>",
    },
    {
      name: "Redis",
      icon:
        '<svg class="tech-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<path d="M12 4 20 8l-8 4-8-4 8-4z" fill="#b8564f"/>' +
        '<path d="M4 12l8 4 8-4" stroke="#b8564f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M4 16l8 4 8-4" stroke="#b8564f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        "</svg>",
    },
    {
      name: "Docker",
      icon:
        '<svg class="tech-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<rect x="5" y="9" width="4" height="4" rx="1" fill="#4c88b3"/>' +
        '<rect x="10" y="9" width="4" height="4" rx="1" fill="#4c88b3"/>' +
        '<rect x="10" y="4" width="4" height="4" rx="1" fill="#4c88b3" fill-opacity="0.7"/>' +
        '<rect x="15" y="9" width="4" height="4" rx="1" fill="#4c88b3"/>' +
        '<path d="M3.5 14.5h17c-.5 3.2-3.4 5-8.5 5s-8-1.8-8.5-5z" fill="#4c88b3" fill-opacity="0.25" stroke="#4c88b3" stroke-width="1.6" stroke-linejoin="round"/>' +
        "</svg>",
    },
    {
      name: "Git",
      icon:
        '<svg class="tech-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<circle cx="7" cy="6" r="2.2" stroke="#c26548" stroke-width="1.8"/>' +
        '<circle cx="7" cy="18" r="2.2" stroke="#c26548" stroke-width="1.8"/>' +
        '<circle cx="17" cy="9" r="2.2" stroke="#c26548" stroke-width="1.8"/>' +
        '<path d="M7 8.2v7.6M17 11.2c0 3-2.5 4.3-7.8 5.2" stroke="#c26548" stroke-width="1.8" stroke-linecap="round"/>' +
        "</svg>",
    },
    {
      name: "Linux",
      icon:
        '<svg class="tech-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<rect x="3.5" y="4.5" width="17" height="15" rx="3.5" fill="#5c6670" fill-opacity="0.16" stroke="#5c6670" stroke-width="1.8"/>' +
        '<path d="M8 9.5 11 12l-3 2.5" stroke="#5c6670" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M12.5 14.5H16" stroke="#c99846" stroke-width="2" stroke-linecap="round"/>' +
        "</svg>",
    },
    {
      name: "Nginx",
      icon:
        '<svg class="tech-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<path d="M12 3 19.8 7.5v9L12 21l-7.8-4.5v-9L12 3z" fill="#468c64" fill-opacity="0.16" stroke="#468c64" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M9 15.2V8.8l6 6.4V8.8" stroke="#468c64" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        "</svg>",
    },
  ];

  const ICONS = {
    link:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>' +
      '<path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>' +
      "</svg>",
    repo:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22"/>' +
      "</svg>",
    repoLarge:
      '<svg class="detail-link-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22"/>' +
      "</svg>",
    liveLarge:
      '<svg class="detail-link-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"/>' +
      '<path d="M3.6 9h16.8M3.6 15h16.8"/>' +
      '<path d="M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/>' +
      "</svg>",
    arrowUpRight:
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M7 17 17 7"/>' +
      '<path d="M8 7h9v9"/>' +
      "</svg>",
    arrowLeft:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M19 12H5"/>' +
      '<path d="m12 19-7-7 7-7"/>' +
      "</svg>",
  };

  let showAllProjects = false;
  let currentRoute = null;
  let pendingSectionScroll = null;
  let toastTimer = null;
  let lastToastTrigger = null;

  const homeView = document.getElementById("home-view");
  const detailView = document.getElementById("detail-view");
  const projectsGrid = document.getElementById("projects-grid");
  const projectsToggle = document.getElementById("projects-toggle");
  const techStackGrid = document.getElementById("tech-stack-grid");
  const heatmapContainer = document.getElementById("contributions-heatmap");
  const themeToggle = document.getElementById("theme-toggle");
  const toastEl = document.getElementById("demo-toast");
  const toastTextEl = document.getElementById("demo-toast-text");
  const toastCloseEl = document.getElementById("demo-toast-close");
  const toastLiveRegion = document.getElementById("toast-live-region");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Browser mock preview SVG (rounded top, flush bottom, dark/light variants) */
  function renderBrowserMock(project) {
    const isDark = project.previewTheme === "dark";
    const bg = isDark ? "#111111" : "#ffffff";
    const barBg = isDark ? "#181818" : "#f5f5f5";
    const stroke = isDark ? "#262626" : "#e5e5e5";
    const dot = isDark ? "#3f3f46" : "#d4d4d8";
    const pill = isDark ? "#232323" : "#e9e9ec";
    const rowBg = isDark ? "#1a1a1a" : "#f6f6f7";
    const lineStrong = isDark ? "#3a3a3e" : "#d4d4d8";
    const lineSoft = isDark ? "#27272a" : "#e5e7eb";
    const accent = isDark ? "#10b981" : "#52525b";

    let bodyMarkup = "";
    switch (project.mockVariant) {
      case "leaderboard":
        bodyMarkup =
          '<rect x="18" y="38" width="94" height="10" rx="3" fill="' + lineStrong + '"/>' +
          '<rect x="242" y="38" width="60" height="10" rx="5" fill="' + accent + '" fill-opacity="0.35"/>' +
          '<rect x="18" y="60" width="284" height="24" rx="5" fill="' + rowBg + '"/>' +
          '<rect x="28" y="69" width="14" height="6" rx="2" fill="' + accent + '"/>' +
          '<rect x="52" y="69" width="96" height="6" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="240" y="69" width="50" height="6" rx="3" fill="' + lineSoft + '"/>' +
          '<rect x="18" y="92" width="284" height="24" rx="5" fill="' + rowBg + '"/>' +
          '<rect x="28" y="101" width="14" height="6" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="52" y="101" width="118" height="6" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="248" y="101" width="42" height="6" rx="3" fill="' + lineSoft + '"/>' +
          '<rect x="18" y="124" width="284" height="24" rx="5" fill="' + rowBg + '"/>' +
          '<rect x="28" y="133" width="14" height="6" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="52" y="133" width="82" height="6" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="234" y="133" width="56" height="6" rx="3" fill="' + lineSoft + '"/>';
        break;
      case "links":
        bodyMarkup =
          '<rect x="18" y="38" width="194" height="22" rx="6" fill="' + rowBg + '" stroke="' + stroke + '" stroke-width="1"/>' +
          '<rect x="220" y="38" width="82" height="22" rx="6" fill="' + accent + '"/>' +
          '<rect x="18" y="72" width="136" height="34" rx="6" fill="' + rowBg + '"/>' +
          '<rect x="28" y="81" width="54" height="6" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="28" y="92" width="88" height="5" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="166" y="72" width="136" height="34" rx="6" fill="' + rowBg + '"/>' +
          '<rect x="176" y="81" width="66" height="6" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="176" y="92" width="74" height="5" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="18" y="116" width="284" height="34" rx="6" fill="' + rowBg + '"/>' +
          '<rect x="28" y="126" width="108" height="6" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="28" y="137" width="164" height="5" rx="2" fill="' + lineSoft + '"/>';
        break;
      case "transcript":
        bodyMarkup =
          '<rect x="18" y="38" width="84" height="114" rx="6" fill="' + rowBg + '"/>' +
          '<rect x="28" y="50" width="56" height="6" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="28" y="64" width="62" height="5" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="28" y="76" width="48" height="5" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="28" y="88" width="58" height="5" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="114" y="38" width="188" height="30" rx="6" fill="' + rowBg + '"/>' +
          '<rect x="124" y="47" width="110" height="5" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="124" y="57" width="154" height="4" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="114" y="76" width="188" height="30" rx="6" fill="' + rowBg + '"/>' +
          '<rect x="124" y="85" width="92" height="5" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="124" y="95" width="142" height="4" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="114" y="114" width="188" height="38" rx="6" fill="' + rowBg + '"/>' +
          '<rect x="124" y="124" width="128" height="5" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="124" y="134" width="158" height="4" rx="2" fill="' + lineSoft + '"/>';
        break;
      case "player":
        bodyMarkup =
          '<rect x="18" y="38" width="284" height="84" rx="6" fill="' + rowBg + '"/>' +
          '<polygon points="152,70 152,92 172,81" fill="' + lineStrong + '"/>' +
          '<rect x="18" y="132" width="284" height="8" rx="4" fill="' + rowBg + '"/>' +
          '<rect x="74" y="132" width="108" height="8" rx="4" fill="' + accent + '" fill-opacity="0.7"/>' +
          '<rect x="18" y="148" width="64" height="8" rx="3" fill="' + lineSoft + '"/>' +
          '<rect x="242" y="148" width="60" height="8" rx="3" fill="' + lineStrong + '"/>';
        break;
      case "radar":
        bodyMarkup =
          '<rect x="18" y="38" width="284" height="28" rx="6" fill="' + rowBg + '"/>' +
          '<rect x="28" y="47" width="112" height="6" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="256" y="45" width="36" height="14" rx="7" fill="' + accent + '"/>' +
          '<rect x="18" y="74" width="284" height="28" rx="6" fill="' + rowBg + '"/>' +
          '<rect x="28" y="83" width="136" height="6" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="256" y="81" width="36" height="14" rx="7" fill="' + lineSoft + '"/>' +
          '<rect x="18" y="110" width="284" height="28" rx="6" fill="' + rowBg + '"/>' +
          '<rect x="28" y="119" width="96" height="6" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="256" y="117" width="36" height="14" rx="7" fill="' + lineSoft + '"/>' +
          '<rect x="18" y="146" width="180" height="10" rx="4" fill="' + lineSoft + '"/>';
        break;
      case "notes":
      default:
        bodyMarkup =
          '<rect x="18" y="38" width="76" height="122" rx="6" fill="' + rowBg + '"/>' +
          '<rect x="28" y="48" width="46" height="6" rx="2" fill="' + lineStrong + '"/>' +
          '<rect x="28" y="62" width="54" height="5" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="28" y="74" width="42" height="5" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="28" y="86" width="50" height="5" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="106" y="38" width="196" height="122" rx="6" fill="' + rowBg + '"/>' +
          '<rect x="118" y="50" width="96" height="8" rx="3" fill="' + lineStrong + '"/>' +
          '<rect x="118" y="68" width="166" height="5" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="118" y="80" width="148" height="5" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="118" y="92" width="158" height="5" rx="2" fill="' + lineSoft + '"/>' +
          '<rect x="118" y="110" width="52" height="12" rx="6" fill="' + accent + '" fill-opacity="0.35"/>' +
          '<rect x="176" y="110" width="48" height="12" rx="6" fill="' + lineSoft + '"/>';
        break;
    }

    return (
      '<svg class="preview-mock" viewBox="0 0 320 166" fill="none" role="img" aria-label="' +
      escapeHtml(project.name) +
      ' interface preview">' +
      '<path d="M1 10C1 4.477 5.477 0 11 0H309C314.523 0 319 4.477 319 10V166H1V10Z" fill="' +
      bg +
      '" stroke="' +
      stroke +
      '" stroke-width="1"/>' +
      '<path d="M1.5 10C1.5 4.753 5.753 0.5 11 0.5H309C314.247 0.5 318.5 4.753 318.5 10V26H1.5V10Z" fill="' +
      barBg +
      '"/>' +
      '<line x1="1" y1="26" x2="319" y2="26" stroke="' +
      stroke +
      '" stroke-width="1"/>' +
      '<circle cx="15" cy="13" r="3" fill="' +
      dot +
      '"/>' +
      '<circle cx="25" cy="13" r="3" fill="' +
      dot +
      '"/>' +
      '<circle cx="35" cy="13" r="3" fill="' +
      dot +
      '"/>' +
      '<rect x="92" y="8" width="136" height="10" rx="5" fill="' +
      pill +
      '"/>' +
      bodyMarkup +
      "</svg>"
    );
  }

  function renderProjects() {
    if (!projectsGrid) return;
    const visible = showAllProjects ? PROJECTS : PROJECTS.slice(0, 2);

    projectsGrid.innerHTML = visible
      .map(function (project) {
        const shownChips = project.chips.slice(0, 3);
        const extraCount = project.chips.length - shownChips.length;
        const chipsHtml =
          shownChips
            .map(function (chip) {
              return '<span class="chip">' + escapeHtml(chip) + "</span>";
            })
            .join("") +
          (extraCount > 0 ? '<span class="chip-more">+' + extraCount + "</span>" : "");

        return (
          '<article class="project-card">' +
          '<a class="preview-link" href="#/project/' +
          encodeURIComponent(project.slug) +
          '" aria-label="View ' +
          escapeHtml(project.name) +
          ' project details">' +
          '<div class="preview-frame">' +
          '<div class="preview-panel">' +
          '<span class="preview-label">' +
          escapeHtml(project.name) +
          "</span>" +
          renderBrowserMock(project) +
          "</div>" +
          "</div>" +
          "</a>" +
          '<h3 class="project-title">' +
          '<a href="#/project/' +
          encodeURIComponent(project.slug) +
          '">' +
          escapeHtml(project.name) +
          "</a>" +
          "</h3>" +
          '<p class="project-desc">' +
          escapeHtml(project.description) +
          "</p>" +
          '<div class="chips-row">' +
          chipsHtml +
          "</div>" +
          '<div class="project-footer">' +
          '<div class="project-icon-links">' +
          '<a class="icon-link" href="#" data-placeholder-link="true" aria-label="Live link for ' +
          escapeHtml(project.name) +
          ' (placeholder)">' +
          ICONS.link +
          "</a>" +
          '<a class="icon-link" href="#" data-placeholder-link="true" aria-label="Source repository for ' +
          escapeHtml(project.name) +
          ' (placeholder)">' +
          ICONS.repo +
          "</a>" +
          "</div>" +
          '<a class="view-project-link" href="#/project/' +
          encodeURIComponent(project.slug) +
          '">' +
          "<span>View Project</span>" +
          ICONS.arrowUpRight +
          "</a>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    if (projectsToggle) {
      projectsToggle.setAttribute("aria-expanded", String(showAllProjects));
      const labelEl = projectsToggle.querySelector(".more-button-label");
      if (labelEl) {
        labelEl.textContent = showAllProjects ? "Less" : "More";
      }
    }
  }

  function renderTechStack() {
    if (!techStackGrid) return;
    techStackGrid.innerHTML = TECH_STACK.map(function (item) {
      return (
        '<li class="tech-item">' +
        item.icon +
        '<span class="tech-label">' +
        escapeHtml(item.name) +
        "</span>" +
        "</li>"
      );
    }).join("");
  }

  /* Deterministic PRNG (Mulberry32) */
  function createRng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildHeatmapCells() {
    const cols = 53;
    const rows = 7;
    const total = cols * rows; // 371 cells
    const rng = createRng(20261204);
    const counts = new Array(total).fill(0);

    for (let col = 0; col < cols; col++) {
      const recency = col / (cols - 1); // sparse early months, denser toward recent months
      const activeProb = 0.03 + Math.pow(recency, 1.6) * 0.42;
      for (let row = 0; row < rows; row++) {
        const idx = col * rows + row;
        const roll = rng();
        if (roll < activeProb) {
          const intensity = rng() + recency * 0.22;
          if (intensity > 1.02) {
            counts[idx] = 5;
          } else if (intensity > 0.78) {
            counts[idx] = 3;
          } else if (intensity > 0.45) {
            counts[idx] = 2;
          } else {
            counts[idx] = 1;
          }
        }
      }
    }

    // Deterministically calibrate sum to exactly 214 contributions
    const targetTotal = 214;
    let sum = counts.reduce(function (acc, n) {
      return acc + n;
    }, 0);

    let cursor = total - 1;
    while (sum > targetTotal) {
      if (counts[cursor] > 0) {
        counts[cursor] -= 1;
        sum -= 1;
      }
      cursor = cursor > 0 ? cursor - 1 : total - 1;
    }

    cursor = total - 1;
    while (sum < targetTotal) {
      if (counts[cursor] > 0 && counts[cursor] < 6) {
        counts[cursor] += 1;
        sum += 1;
      }
      cursor = cursor > 0 ? cursor - 1 : total - 1;
    }

    return counts.map(function (count) {
      let level = 0;
      if (count >= 5) level = 4;
      else if (count >= 3) level = 3;
      else if (count === 2) level = 2;
      else if (count === 1) level = 1;
      return { count: count, level: level };
    });
  }

  function renderHeatmap() {
    if (!heatmapContainer) return;

    const months = [
      { label: "Dec", col: 0 },
      { label: "Jan", col: 4 },
      { label: "Feb", col: 9 },
      { label: "Mar", col: 13 },
      { label: "Apr", col: 17 },
      { label: "May", col: 22 },
      { label: "Jun", col: 26 },
      { label: "Jul", col: 31 },
      { label: "Aug", col: 35 },
      { label: "Sep", col: 39 },
      { label: "Oct", col: 44 },
      { label: "Nov", col: 48 },
    ];

    const monthsHtml = months
      .map(function (m) {
        return (
          '<span class="heatmap-month-label" style="grid-column:' +
          (m.col + 2) +
          '">' +
          m.label +
          "</span>"
        );
      })
      .join("");

    const daysHtml =
      '<span class="heatmap-day-label" style="grid-row:2">Mon</span>' +
      '<span class="heatmap-day-label" style="grid-row:4">Wed</span>' +
      '<span class="heatmap-day-label" style="grid-row:6">Fri</span>';

    const cells = buildHeatmapCells();
    const cellsHtml = cells
      .map(function (cell) {
        const title =
          cell.count === 1 ? "1 contribution" : cell.count + " contributions";
        return (
          '<span class="heatmap-cell" data-level="' +
          cell.level +
          '" title="' +
          title +
          '"></span>'
        );
      })
      .join("");

    const legendSwatches = [0, 1, 2, 3, 4]
      .map(function (lvl) {
        return '<span class="heatmap-cell" data-level="' + lvl + '"></span>';
      })
      .join("");

    heatmapContainer.innerHTML =
      '<div class="heatmap-months" aria-hidden="true">' +
      monthsHtml +
      "</div>" +
      '<div class="heatmap-body">' +
      '<div class="heatmap-days" aria-hidden="true">' +
      daysHtml +
      "</div>" +
      '<div class="heatmap-grid">' +
      cellsHtml +
      "</div>" +
      "</div>" +
      '<div class="heatmap-legend" aria-hidden="true">' +
      "<span>Less</span>" +
      '<span class="heatmap-legend-swatches">' +
      legendSwatches +
      "</span>" +
      "<span>More</span>" +
      "</div>";
  }

  function renderProjectDetail(project) {
    if (!detailView) return;

    const featuresHtml = project.features
      .map(function (feat) {
        return (
          "<li><strong>" +
          escapeHtml(feat.lead) +
          ":</strong> " +
          escapeHtml(feat.text) +
          "</li>"
        );
      })
      .join("");

    const chipsHtml = project.chips
      .map(function (chip) {
        return '<span class="chip">' + escapeHtml(chip) + "</span>";
      })
      .join("");

    detailView.innerHTML =
      '<div class="hatched-divider hatched-divider--flush-top" aria-hidden="true"></div>' +
      '<div class="back-row">' +
      '<a class="back-link" href="#/">' +
      ICONS.arrowLeft +
      "<span>Projects</span>" +
      "</a>" +
      "</div>" +
      '<div class="hatched-divider hatched-divider--flush-top" aria-hidden="true"></div>' +
      '<section class="detail-preview-section" aria-label="' +
      escapeHtml(project.name) +
      ' preview">' +
      '<div class="detail-preview-wrap">' +
      '<div class="preview-frame">' +
      '<div class="preview-panel">' +
      '<span class="preview-label">' +
      escapeHtml(project.name) +
      "</span>" +
      renderBrowserMock(project) +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="detail-links-grid">' +
      '<a class="detail-link-card" href="#" data-placeholder-link="true">' +
      ICONS.repoLarge +
      '<span class="detail-link-text">' +
      '<span class="detail-link-title">GitHub</span>' +
      '<span class="detail-link-subtitle">View on GitHub</span>' +
      "</span>" +
      "</a>" +
      '<a class="detail-link-card" href="#" data-placeholder-link="true">' +
      ICONS.liveLarge +
      '<span class="detail-link-text">' +
      '<span class="detail-link-title">Live</span>' +
      '<span class="detail-link-subtitle">View Live</span>' +
      "</span>" +
      "</a>" +
      "</div>" +
      "</section>" +
      '<div class="hatched-divider" aria-hidden="true"></div>' +
      '<section class="detail-content" aria-labelledby="detail-heading">' +
      '<h1 id="detail-heading" class="detail-title" tabindex="-1">' +
      escapeHtml(project.name) +
      "</h1>" +
      '<p class="detail-desc">' +
      escapeHtml(project.description) +
      "</p>" +
      '<ul class="detail-features">' +
      featuresHtml +
      "</ul>" +
      '<div class="chips-row detail-chips">' +
      chipsHtml +
      "</div>" +
      "</section>";
  }

  /* Hash Router */
  function parseRoute() {
    const raw = window.location.hash || "#/";
    const match = raw.match(/^#\/project\/([^/?#]+)/);
    if (match) {
      const slug = decodeURIComponent(match[1]);
      const project = PROJECTS.find(function (p) {
        return p.slug === slug;
      });
      if (project) {
        return { view: "detail", project: project, section: null };
      }
    }

    const sectionMatch = raw.match(/^#(about|projects|tech-stack)$/);
    return {
      view: "home",
      project: null,
      section: sectionMatch ? sectionMatch[1] : null,
    };
  }

  function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  function applyRoute(isInitial) {
    const route = parseRoute();
    const routeKey =
      route.view === "detail"
        ? "detail:" + route.project.slug
        : "home:" + (route.section || "");

    if (route.view === "detail") {
      homeView.hidden = true;
      detailView.hidden = false;
      renderProjectDetail(route.project);
      document.title = route.project.name + " — DEV ARORA";
      window.scrollTo(0, 0);

      if (!isInitial) {
        const heading = document.getElementById("detail-heading");
        if (heading) {
          heading.focus({ preventScroll: true });
        }
      }
    } else {
      detailView.hidden = true;
      homeView.hidden = false;
      document.title = "DEV ARORA — Web Product Builder";

      const targetSection = pendingSectionScroll || route.section;
      pendingSectionScroll = null;

      if (targetSection) {
        requestAnimationFrame(function () {
          scrollToSection(targetSection);
        });
      } else if (!isInitial) {
        window.scrollTo(0, 0);
        const heroHeading = document.getElementById("hero-heading");
        if (heroHeading) {
          heroHeading.focus({ preventScroll: true });
        }
      }
    }

    currentRoute = routeKey;
  }

  /* Dark Mode Toggle */
  function getSystemScheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function getStoredTheme() {
    try {
      const value = localStorage.getItem(THEME_STORAGE_KEY);
      return value === "dark" || value === "light" ? value : null;
    } catch (e) {
      return null;
    }
  }

  function getResolvedTheme() {
    return getStoredTheme() || getSystemScheme();
  }

  function applyTheme(storedValue) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (storedValue === "dark" || storedValue === "light") {
      if (meta) meta.setAttribute("content", storedValue);
      document.documentElement.setAttribute("data-theme", storedValue);
    } else {
      if (meta) meta.setAttribute("content", "light dark");
      document.documentElement.removeAttribute("data-theme");
    }
    syncThemeToggleLabel();
  }

  function syncThemeToggleLabel() {
    if (!themeToggle) return;
    const isDark = getResolvedTheme() === "dark";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  function toggleTheme() {
    const currentlyDark = getResolvedTheme() === "dark";
    const target = currentlyDark ? "light" : "dark";
    const system = getSystemScheme();
    const toStore = target === system ? null : target;

    try {
      if (toStore) {
        localStorage.setItem(THEME_STORAGE_KEY, toStore);
      } else {
        localStorage.removeItem(THEME_STORAGE_KEY);
      }
    } catch (e) {}

    applyTheme(toStore);
  }

  /* Toast Notification */
  function supportsPopover(el) {
    return Boolean(el && typeof el.showPopover === "function");
  }

  function isToastOpen() {
    if (!toastEl) return false;
    if (supportsPopover(toastEl)) {
      return toastEl.matches(":popover-open");
    }
    return toastEl.classList.contains("is-open");
  }

  function hideToast(returnFocus) {
    if (!toastEl) return;
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    if (supportsPopover(toastEl)) {
      if (toastEl.matches(":popover-open")) {
        toastEl.hidePopover();
      }
    } else {
      toastEl.classList.remove("is-open");
    }
    if (returnFocus && lastToastTrigger && typeof lastToastTrigger.focus === "function") {
      lastToastTrigger.focus();
    }
  }

  function scheduleToastDismiss() {
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      if (toastEl && toastEl.contains(document.activeElement)) {
        return;
      }
      hideToast(false);
    }, 3600);
  }

  function showToast(message, triggerEl) {
    if (!toastEl || !toastTextEl) return;
    lastToastTrigger = triggerEl || null;
    toastTextEl.textContent = message;

    if (supportsPopover(toastEl)) {
      if (!toastEl.matches(":popover-open")) {
        toastEl.showPopover();
      }
    } else {
      toastEl.classList.add("is-open");
    }

    if (typeof document.ariaNotify === "function") {
      document.ariaNotify(message);
    } else if (toastLiveRegion) {
      toastLiveRegion.textContent = "";
      window.setTimeout(function () {
        toastLiveRegion.textContent = message;
      }, 20);
    }

    scheduleToastDismiss();
  }

  /* Event Wiring */
  if (projectsToggle) {
    projectsToggle.addEventListener("click", function () {
      showAllProjects = !showAllProjects;
      renderProjects();
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  if (toastCloseEl) {
    toastCloseEl.addEventListener("click", function () {
      hideToast(true);
    });
  }

  if (toastEl) {
    toastEl.addEventListener("focusin", function () {
      if (toastTimer) {
        clearTimeout(toastTimer);
        toastTimer = null;
      }
    });
    toastEl.addEventListener("focusout", function () {
      if (isToastOpen()) {
        scheduleToastDismiss();
      }
    });
  }

  document.addEventListener("click", function (event) {
    const placeholderLink = event.target.closest('a[data-placeholder-link="true"]');
    if (placeholderLink) {
      event.preventDefault();
      showToast(PLACEHOLDER_TOAST_MSG, placeholderLink);
      return;
    }

    const navLink = event.target.closest("a.nav-link[data-section]");
    if (navLink) {
      event.preventDefault();
      const sectionId = navLink.getAttribute("data-section");
      const onDetail = currentRoute && currentRoute.indexOf("detail:") === 0;
      if (onDetail) {
        pendingSectionScroll = sectionId;
        window.location.hash = "#/";
      } else {
        scrollToSection(sectionId);
      }
    }
  });

  window.addEventListener("hashchange", function () {
    applyRoute(false);
  });

  window.addEventListener("storage", function (event) {
    if (event.key === THEME_STORAGE_KEY) {
      applyTheme(getStoredTheme());
    }
  });

  const colorSchemeMedia = window.matchMedia("(prefers-color-scheme: dark)");
  if (typeof colorSchemeMedia.addEventListener === "function") {
    colorSchemeMedia.addEventListener("change", syncThemeToggleLabel);
  }

  /* Initial Render */
  syncThemeToggleLabel();
  renderProjects();
  renderTechStack();
  renderHeatmap();
  applyRoute(true);
})();
