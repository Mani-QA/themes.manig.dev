(function () {
  "use strict";

  const THEME_STORAGE_KEY = "next-lab-theme-v1";

  const PEOPLE = [
    {
      slug: "clara-mendez",
      name: "Clara Mendez",
      initials: "CM",
      role: "Principal Research Engineer",
      gradient: "grad-sky",
    },
    {
      slug: "tobias-lind",
      name: "Tobias Lind",
      initials: "TL",
      role: "Staff Interaction Designer",
      gradient: "grad-amber",
    },
    {
      slug: "naomi-okafor",
      name: "Naomi Okafor",
      initials: "NO",
      role: "Systems & Language Researcher",
      gradient: "grad-mint",
    },
    {
      slug: "haruto-sato",
      name: "Haruto Sato",
      initials: "HS",
      role: "Prototype Architect",
      gradient: "grad-green",
    },
    {
      slug: "priya-nair",
      name: "Priya Nair",
      initials: "PN",
      role: "Applied Intelligence Lead",
      gradient: "grad-lavender",
    },
    {
      slug: "mateo-silva",
      name: "Mateo Silva",
      initials: "MS",
      role: "Visualization Specialist",
      gradient: "grad-coral",
    },
    {
      slug: "freya-holm",
      name: "Freya Holm",
      initials: "FH",
      role: "Developer Experience Researcher",
      gradient: "grad-mint",
    },
    {
      slug: "devon-brooks",
      name: "Devon Brooks",
      initials: "DB",
      role: "Research Operations & Editorial",
      gradient: "grad-sky",
    },
  ];

  const PROJECTS = [
    {
      slug: "loom-sketch",
      name: "Loom Sketch",
      stage: "Prototype",
      date: "Sep 2026",
      gradient: "grad-sky",
      badge: "canvas",
      summary:
        "Spatial architecture maps that stay synchronized with module boundaries as code evolves.",
      purpose:
        "Explore whether lightweight spatial canvases help engineers build durable mental models faster than hierarchical file trees.",
      team: ["clara-mendez", "tobias-lind", "mateo-silva"],
      paragraphs: [
        "Most software repositories grow beyond what any single contributor can keep in working memory, yet the primary navigation tool inside editors remains a deeply nested alphabetical tree. Loom Sketch began with a simple question: what happens when a team can arrange modules on a calm two-dimensional surface while the underlying dependency edges update automatically from static analysis?",
        "Rather than replacing the editor, the prototype acts as a quiet companion pane. Engineers pin key subsystems, annotate boundaries with short editorial notes, and filter edges by call frequency or test coverage. When a pull request introduces a new cross-boundary import, the canvas gently highlights the drift instead of forcing someone to reconstruct it from twenty separate diff files.",
        "Across four internal studio trials, newcomers onboarding onto unfamiliar services located root-cause modules nearly twice as quickly with Loom Sketch open. Our next iteration focuses on keyboard-first spatial traversal so navigating a forty-node system map feels as fluid as jumping between symbols in a text buffer.",
      ],
    },
    {
      slug: "terrace-diff",
      name: "Terrace Diff",
      stage: "Product",
      date: "Jul 2026",
      gradient: "grad-mint",
      badge: "layers",
      summary:
        "Semantic change narratives that group edits by intent instead of raw file order.",
      purpose:
        "Transform code review from mechanical line-by-line inspection into structured, readable stories about behavioral change.",
      team: ["naomi-okafor", "freya-holm"],
      paragraphs: [
        "Traditional diffs flatten every refactor, rename, and behavior change into the same alphabetical stream of green and red lines. Reviewers spend half their energy figuring out which hunks are mechanical fallout and which three lines actually change runtime invariants. Terrace Diff parses syntax trees on both sides of a commit and clusters edits into collapsible conceptual steps.",
        "Each review opens with an executive outline: contract updates first, core logic adjustments second, and propagated call-site renames tucked neatly at the bottom. Authors can reorder sections or attach brief rationale captions so the resulting artifact reads like a technical memo that stays verifiable against the exact patch.",
        "After graduating from prototype trials into a daily tool, Terrace Diff cut median review turnaround time while raising the ratio of architectural comments to cosmetic nits. Teams report that returning to an archived change six months later feels less like archaeology and more like reading a well-edited lab notebook.",
      ],
    },
    {
      slug: "cadence-pad",
      name: "Cadence Pad",
      stage: "Prototype",
      date: "May 2026",
      gradient: "grad-green",
      badge: "wave",
      summary:
        "A deterministic notebook surface for inspecting and rewinding asynchronous event streams.",
      purpose:
        "Give protocol and UI engineers tactile timeline controls for reproducing race conditions without brittle logging.",
      team: ["haruto-sato", "priya-nair", "clara-mendez"],
      paragraphs: [
        "Debugging streaming interfaces often degenerates into pasting timestamps into scratch files and guessing which callback landed first. Cadence Pad treats an event stream like a multi-track audio session: every incoming message, retry, and state transition lands on a zoomable horizontal timeline that can be paused, scrubbed backward, and forked.",
        "Inside the notebook, engineers can inject synthetic latency or drop a single packet mid-flight and immediately observe how downstream state reducers react. Because the entire trace is recorded as an immutable local snapshot, a flaky sequence discovered on Tuesday can be replayed deterministically on any colleague's machine without spinning up live backends.",
        "Early experiments revealed that visual pacing matters as much as raw data density. Showing quiet gaps proportionally makes bursty retry storms immediately unmistakable, turning subtle backoff bugs into shapes you can spot in a single glance.",
      ],
    },
    {
      slug: "verbena-docs",
      name: "Verbena Docs",
      stage: "Product",
      date: "Mar 2026",
      gradient: "grad-coral",
      badge: "book",
      summary:
        "Continuous verification for technical guides so every example compiles and behaves as written.",
      purpose:
        "Eliminate silent documentation drift by binding prose examples directly to lightweight verification fixtures.",
      team: ["freya-holm", "devon-brooks"],
      paragraphs: [
        "Documentation rarely breaks loudly; it erodes one renamed parameter at a time until readers lose trust in every guide. Verbena Docs lets technical writers mark code blocks with invisible expectation assertions while keeping the rendered prose completely clean and unencumbered by test scaffolding.",
        "Whenever a library interface shifts, Verbena reports the exact paragraph and snippet that fell out of alignment, complete with the before-and-after output diff. Writers can preview how an updated API signature alters the surrounding narrative instead of discovering broken examples through user bug reports weeks later.",
        "Now running across a dozen internal handbooks, Verbena Docs has shifted team culture around maintenance: updating a guide happens in the same breath as refining the code, and onboarding engineers trust the handbook enough to copy patterns with confidence.",
      ],
    },
    {
      slug: "prism-query",
      name: "Prism Query",
      stage: "Prototype",
      date: "Jan 2026",
      gradient: "grad-lavender",
      badge: "prism",
      summary:
        "Structural workspace search that blends natural-language intent with local symbol graphs.",
      purpose:
        "Investigate fast, local-first code discovery across polyglot repositories without brittle regular expressions.",
      team: ["priya-nair", "naomi-okafor", "haruto-sato"],
      paragraphs: [
        "Text search works well when you already remember the identifier you want, and poorly when you only know the concept you are chasing. Prism Query indexes local call graphs, type definitions, and docstrings into a compact on-disk index so engineers can ask structural questions such as where configuration values cross into rendering layers.",
        "Results are presented as small connected trails rather than isolated matching lines. Each trail shows the entry point, intermediate transformations, and exit sink, allowing the reader to verify relevance in seconds without opening a dozen tabs.",
        "Our current prototype evaluates query precision against a curated suite of sixty realistic architecture questions across five languages, helping us measure where structural heuristics beat pure semantic ranking.",
      ],
    },
    {
      slug: "kiln-trace",
      name: "Kiln Trace",
      stage: "Product",
      date: "Nov 2025",
      gradient: "grad-amber",
      badge: "spark",
      summary:
        "Annotated performance profiles that turn flamegraphs into clear, shareable studio notes.",
      purpose:
        "Make performance regressions legible to the whole engineering group, not just profiling specialists.",
      team: ["mateo-silva", "tobias-lind"],
      paragraphs: [
        "Raw flamegraphs are remarkably information-dense, yet sharing a screenshot of three hundred stacked rectangles rarely explains why a frame budget slipped. Kiln Trace pairs perceptual color palettes with pinned call-stack bookmarks so engineers can narrate a regression in three or four focused callouts.",
        "Side-by-side comparison mode normalizes call stacks between baseline and candidate builds, fading unchanged frames into muted stone tones while bringing newly expensive paths into crisp visual focus. Readers can toggle between inclusive time, self time, and allocation pressure without losing their place.",
        "Teams using Kiln Trace during weekly performance reviews spend far less time translating profiler jargon and far more time weighing concrete trade-offs between responsiveness, memory footprint, and code clarity.",
      ],
    },
  ];

  const POSTS = [
    {
      id: "spatial-code-maps",
      date: "Oct 18, 2026",
      title: "Why Spatial Maps Outperform File Trees During Exploration",
      summary:
        "Notes from our Loom Sketch studio sessions on memory landmarks, stable coordinates, and calmer architecture onboarding.",
      author: "clara-mendez",
      art: "sky-arch",
      body: [
        "When someone opens an unfamiliar codebase, their first instinct is rarely to read files sequentially from A to Z. Instead, they try to answer three grounding questions: where does data enter, where do decisions happen, and where do side effects leave?",
        "Hierarchical file trees hide those relationships behind naming conventions that vary from directory to directory. Placing modules on a stable two-dimensional plane lets spatial memory take over: after ten minutes, you remember that authentication sits in the upper left and rendering pipelines run along the southern edge.",
        "The surprise from our latest studio tests was how small an effective map needs to be. Twelve well-chosen landmarks consistently outperformed exhaustive auto-generated graphs of two hundred nodes.",
      ],
    },
    {
      id: "semantic-review-notes",
      date: "Oct 04, 2026",
      title: "Reading Pull Requests by Intent Instead of Line Numbers",
      summary:
        "How grouping syntax-level changes into a short narrative sequence changes the depth of feedback during code review.",
      author: "naomi-okafor",
      art: null,
      body: [
        "A pull request is an explanation disguised as a patch. Yet most review interfaces sort hunks alphabetically by file path, scrambling the author's reasoning and burying small critical edits beneath repetitive mechanical renames.",
        "In Terrace Diff, ordering changes by conceptual dependency immediately shifts reviewer attention. Instead of spending the first ten minutes mentally reconstructing what moved where, readers evaluate the core contract change while their focus is freshest.",
        "Good tooling should reward careful authors with equally thoughtful reviews. Narrative diffs turn out to be one of the highest-leverage ways to make collaboration kinder and sharper at the same time.",
      ],
    },
    {
      id: "quiet-interfaces-lab",
      date: "Sep 19, 2026",
      title: "Designing Quiet Interfaces for Long Technical Reading",
      summary:
        "Why warm stone backgrounds, classic serif body copy, and restrained visual chrome reduce fatigue in research tools.",
      author: "tobias-lind",
      art: "horizon-waves",
      body: [
        "Developer tools often default to maximum contrast and dense borders on every element, creating visual static that wears down readers over a forty-minute session. Borrowing pacing from editorial print lets dense technical writing breathe without sacrificing precision.",
        "Pairing a crisp geometric sans for landmarks and dates with a legible serif for sustained prose creates an immediate rhythm: you scan with the sans, and you settle in with the serif. Removing heavy card borders in favor of gentle tonal separation keeps the eye anchored on ideas rather than boxes.",
        "Quiet design is not decoration—it is cognitive headroom reserved for the hard problem already sitting in front of the reader.",
      ],
    },
    {
      id: "local-first-evals",
      date: "Sep 02, 2026",
      title: "Small, Deterministic Benchmarks Beat Giant Dashboards",
      summary:
        "Lessons from evaluating Prism Query with sixty hand-crafted repository questions instead of opaque aggregate scores.",
      author: "priya-nair",
      art: null,
      body: [
        "Aggregate evaluation scores have a way of hiding the exact edge cases that frustrate real people. When we started tuning Prism Query, a single headline metric went up while everyday structural lookups quietly regressed.",
        "Switching to a compact, version-controlled suite of sixty concrete questions changed everything. Every team member could run the full check locally in seconds, inspect the four failures directly, and understand why a ranking tweak helped or hurt.",
        "When an evaluation set fits in a single afternoon's reading, quality becomes a shared craft rather than an abstract number on a wall.",
      ],
    },
    {
      id: "time-scrubbing-streams",
      date: "Aug 14, 2026",
      title: "Rewinding Event Streams Like an Audio Timeline",
      summary:
        "Building tactile playback controls in Cadence Pad to expose timing glitches and retry storms at a glance.",
      author: "haruto-sato",
      art: "mint-orbit",
      body: [
        "Log lines lie about time. Two events printed on adjacent lines might have arrived two milliseconds apart or twelve seconds apart, yet a scrolling terminal gives both intervals the exact same vertical weight.",
        "Plotting events along a proportional timeline restores intuition immediately. Retries cluster into visible chords, stalled handshakes leave unmistakable silences, and scrubbing backward across a state transition turns intermittent race conditions into repeatable demonstrations.",
        "The goal is not to replace structured logs, but to offer a spatial lens whenever timing itself is the bug.",
      ],
    },
    {
      id: "living-example-code",
      date: "Jul 27, 2026",
      title: "Keeping Tutorial Code Honest Without Slowing Authors Down",
      summary:
        "Designing invisible verification hooks in Verbena Docs so handbooks remain trustworthy across rapid API iterations.",
      author: "freya-holm",
      art: null,
      body: [
        "Technical writers want their examples to be accurate, and library engineers want to ship clean improvements without wrestling with brittle documentation scripts. Tension builds only when the verification workflow feels heavier than the writing itself.",
        "With Verbena Docs, assertions live alongside markdown fences in plain metadata while the reader sees only the minimal, idiomatic snippet. Running checks locally takes a fraction of a second and highlights exact output mismatches.",
        "Reliable examples do more than prevent support tickets—they encourage readers to experiment fearlessly.",
      ],
    },
    {
      id: "color-in-flamegraphs",
      date: "Jul 09, 2026",
      title: "Using Perceptual Palettes to Highlight Real Bottlenecks",
      summary:
        "Replacing random rainbow bars in Kiln Trace with calm neutrals and purposeful coral accents for regression diffs.",
      author: "mateo-silva",
      art: "coral-strata",
      body: [
        "Classic flamegraphs assign warm hues arbitrarily across frames, which looks lively on a slide deck but forces the visual cortex to ignore color altogether when hunting for a real regression.",
        "In Kiln Trace, unchanged frames recede into soft stone and sage tones, reserving saturated coral and amber exclusively for paths whose cost grew between builds. Even someone reading their very first profile can point to the hot path within five seconds.",
        "Color is a scarce perceptual channel; spending it strictly on change makes performance conversations calmer and faster.",
      ],
    },
    {
      id: "field-notes-prototypes",
      date: "Jun 21, 2026",
      title: "What We Learned Running Twelve Six-Week Prototype Sprints",
      summary:
        "How short, well-bounded research cycles help small teams learn honestly and decide cleanly what graduates.",
      author: "devon-brooks",
      art: null,
      body: [
        "Exploratory labs thrive on clear horizons. Open-ended prototypes tend to accumulate polish in the wrong places, while overly compressed hackathons rarely survive contact with real daily workflows.",
        "Six weeks has proven to be our sweet spot: two weeks to frame the question and build a rough working slice, two weeks to live inside it on real repositories, and two weeks to synthesize honest field notes—whether the idea graduates into a product or retires gracefully into the archive.",
        "Publishing what did not work is just as valuable as celebrating what shipped; it leaves a clear trail for the next exploration.",
      ],
    },
  ];

  const IDEAS = [
    {
      id: "idea-canvas-grammar",
      tag: "Interaction note",
      title: "Keyboard-First Canvas Grammar",
      note: "A tiny directional verb set for navigating 2D node graphs without reaching for a trackpad.",
      actionLabel: "Read note →",
      body: [
        "Spatial tools often assume a pointer, leaving keyboard-focused engineers stuck tabbing linearly through unrelated nodes. Our small grammar maps arrow keys to nearest-neighbor geometric hops, bracket keys to upstream and downstream dependencies, and a single keystroke to recenter the viewport.",
        "In early tests, pairing directional jumps with a subtle breadcrumb trail at the bottom edge eliminated the disorientation people normally feel when panning across large diagrams.",
      ],
    },
    {
      id: "idea-diff-benchmark",
      tag: "Project link",
      title: "Semantic Diff Story Patterns",
      note: "See how Terrace Diff sequences contract changes ahead of mechanical call-site updates.",
      actionLabel: "View project →",
      route: "#/project/terrace-diff",
    },
    {
      id: "idea-type-scale",
      tag: "Typography",
      title: "Editorial Serif & System Sans Pairing",
      note: "Field measurements on why 19px Georgia prose paired with tight sans headings holds attention longer.",
      actionLabel: "Read note →",
      body: [
        "When designing reading surfaces for long engineering essays, system typefaces have a quiet advantage: instant rendering, zero layout shift, and familiar glyph metrics across platforms.",
        "Keeping line length near sixty-four characters and line height at 1.6 lets 19px Georgia feel generous without pushing paragraphs off-screen on compact laptops.",
      ],
    },
    {
      id: "idea-six-week-charter",
      tag: "Studio practice",
      title: "Six-Week Research Charter",
      note: "A one-page template we use at Next Lab to define hypotheses, non-goals, and sunset criteria.",
      actionLabel: "Read note →",
      body: [
        "Every Next Lab investigation opens with a single-page charter listing one falsifiable question, three realistic tasks we will test against, and an explicit date when the prototype will either graduate or conclude with a written field report.",
        "Clear endings create the freedom to take genuinely curious swings at the beginning.",
      ],
    },
  ];

  const PEOPLE_MAP = Object.fromEntries(PEOPLE.map((p) => [p.slug, p]));
  const PROJECTS_MAP = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));
  const POSTS_MAP = Object.fromEntries(POSTS.map((p) => [p.id, p]));
  const IDEAS_MAP = Object.fromEntries(IDEAS.map((i) => [i.id, i]));

  const state = {
    projectStage: "All",
    researchQuery: "",
    researchAuthor: "",
    lastFocusedElement: null,
  };

  const mainEl = document.getElementById("main-content");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const themeToggle = document.getElementById("theme-toggle");
  const announcer = document.getElementById("route-announcer");
  const dialog = document.getElementById("reader-dialog");
  const dialogClose = document.getElementById("reader-dialog-close");
  const dialogKicker = document.getElementById("reader-dialog-kicker");
  const dialogHero = document.getElementById("reader-dialog-hero");
  const dialogTitle = document.getElementById("reader-dialog-title");
  const dialogMeta = document.getElementById("reader-dialog-meta");
  const dialogContent = document.getElementById("reader-dialog-content");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderBadgeIcon(name) {
    const icons = {
      canvas:
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="7" height="7" rx="1.5"/><rect x="14" y="13" width="7" height="7" rx="1.5"/><path d="M10 7.5h4a2 2 0 0 1 2 2V13"/></svg>',
      layers:
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="m3 13 9 5 9-5"/><path d="m3 18 9 5 9-5"/></svg>',
      wave:
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h3l2.5-6 4 12 2.5-6H21"/></svg>',
      book:
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5z"/><path d="M8 7h8M8 11h6"/></svg>',
      prism:
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 3 3 19 21 19 12 3"/><path d="M12 3v16"/></svg>',
      spark:
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9"/></svg>',
    };
    return icons[name] || icons.spark;
  }

  function renderPostArt(artKey) {
    if (!artKey) return "";
    const scenes = {
      "sky-arch": {
        grad: "grad-sky",
        svg: '<svg viewBox="0 0 360 225" fill="none" aria-hidden="true"><circle cx="278" cy="64" r="46" fill="rgba(255,255,255,0.42)"/><rect x="44" y="54" width="96" height="58" rx="8" fill="rgba(255,255,255,0.62)"/><rect x="196" y="114" width="116" height="62" rx="8" fill="rgba(255,255,255,0.52)"/><path d="M140 83 C172 83 166 145 196 145" stroke="rgba(42,48,43,0.42)" stroke-width="2" stroke-dasharray="4 4"/><circle cx="140" cy="83" r="4" fill="rgba(42,48,43,0.55)"/><circle cx="196" cy="145" r="4" fill="rgba(42,48,43,0.55)"/></svg>',
      },
      "horizon-waves": {
        grad: "grad-amber",
        svg: '<svg viewBox="0 0 360 225" fill="none" aria-hidden="true"><circle cx="110" cy="78" r="34" fill="rgba(255,255,255,0.58)"/><path d="M0 148 Q90 112 180 146 T360 138 L360 225 L0 225 Z" fill="rgba(255,255,255,0.34)"/><path d="M0 176 Q110 150 220 178 T360 168 L360 225 L0 225 Z" fill="rgba(42,48,43,0.08)"/><line x1="62" y1="158" x2="156" y2="158" stroke="rgba(42,48,43,0.34)" stroke-width="2" stroke-linecap="round"/><line x1="62" y1="172" x2="128" y2="172" stroke="rgba(42,48,43,0.22)" stroke-width="2" stroke-linecap="round"/></svg>',
      },
      "mint-orbit": {
        grad: "grad-mint",
        svg: '<svg viewBox="0 0 360 225" fill="none" aria-hidden="true"><ellipse cx="180" cy="112" rx="116" ry="44" transform="rotate(-14 180 112)" stroke="rgba(42,48,43,0.28)" stroke-width="1.8"/><ellipse cx="180" cy="112" rx="76" ry="30" transform="rotate(18 180 112)" stroke="rgba(42,48,43,0.22)" stroke-width="1.6"/><circle cx="180" cy="112" r="14" fill="rgba(255,255,255,0.75)"/><circle cx="88" cy="134" r="7" fill="rgba(42,48,43,0.4)"/><circle cx="268" cy="88" r="6" fill="rgba(255,255,255,0.88)"/></svg>',
      },
      "coral-strata": {
        grad: "grad-coral",
        svg: '<svg viewBox="0 0 360 225" fill="none" aria-hidden="true"><rect x="36" y="148" width="288" height="22" rx="5" fill="rgba(255,255,255,0.62)"/><rect x="36" y="118" width="194" height="22" rx="5" fill="rgba(255,255,255,0.48)"/><rect x="238" y="118" width="86" height="22" rx="5" fill="rgba(42,48,43,0.16)"/><rect x="68" y="88" width="128" height="22" rx="5" fill="rgba(255,255,255,0.72)"/><rect x="116" y="58" width="64" height="22" rx="5" fill="rgba(42,48,43,0.24)"/></svg>',
      },
    };
    const scene = scenes[artKey];
    if (!scene) return "";
    return `<div class="post-card-art ${scene.grad}" aria-hidden="true">${scene.svg}</div>`;
  }

  function renderCalendarIcon() {
    return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';
  }

  function renderPostCard(post) {
    const author = PEOPLE_MAP[post.author] || PEOPLE[0];
    const artMarkup = renderPostArt(post.art);
    return `
      <article class="post-card">
        <button type="button" class="post-card-button" data-open-post="${escapeHtml(post.id)}" aria-label="Read article: ${escapeHtml(post.title)}">
          ${artMarkup}
          <div class="post-card-body">
            <div class="post-date tabular">
              ${renderCalendarIcon()}
              <time>${escapeHtml(post.date)}</time>
            </div>
            <h3 class="post-title">${escapeHtml(post.title)}</h3>
            <p class="post-summary">${escapeHtml(post.summary)}</p>
            <div class="author-row">
              <span class="avatar-circle avatar-sm ${author.gradient}" aria-hidden="true">${escapeHtml(author.initials)}</span>
              <span class="author-name">${escapeHtml(author.name)}</span>
            </div>
          </div>
        </button>
      </article>
    `;
  }

  function renderProjectCard(project, options) {
    const compact = options && options.compact;
    const teamMembers = project.team
      .map((slug) => PEOPLE_MAP[slug])
      .filter(Boolean);
    const circles = teamMembers
      .map(
        (m) =>
          `<span class="avatar-circle avatar-sm ${m.gradient}" aria-hidden="true">${escapeHtml(m.initials)}</span>`
      )
      .join("");
    const names = teamMembers.map((m) => m.name.split(" ")[0]).join(", ");

    return `
      <a class="project-card ${project.gradient}${compact ? " project-card-compact" : ""}" href="#/project/${escapeHtml(project.slug)}">
        <div class="project-card-top">
          <div class="project-meta-top">
            <span class="stage-label">
              <span class="stage-asterisk" aria-hidden="true">*</span>
              <span>${escapeHtml(project.stage)}</span>
            </span>
            <span class="project-date tabular">${escapeHtml(project.date)}</span>
          </div>
          <span class="project-badge" aria-hidden="true">
            ${renderBadgeIcon(project.badge)}
          </span>
        </div>
        <div class="project-card-bottom">
          <h3 class="project-card-title">${escapeHtml(project.name)}</h3>
          <p class="project-card-summary">${escapeHtml(project.summary)}</p>
          <div class="avatar-stack">
            <div class="avatar-stack-circles">${circles}</div>
            <span class="avatar-stack-names">${escapeHtml(names)}</span>
          </div>
        </div>
      </a>
    `;
  }

  function renderHome() {
    const featuredPosts = POSTS.slice(0, 6).map(renderPostCard).join("");
    const ideaCards = IDEAS.map((idea) => {
      if (idea.route) {
        return `
          <a class="idea-card" href="${escapeHtml(idea.route)}">
            <div>
              <span class="idea-kicker">${escapeHtml(idea.tag)}</span>
              <h3 class="idea-title">${escapeHtml(idea.title)}</h3>
              <p class="idea-note">${escapeHtml(idea.note)}</p>
            </div>
            <span class="idea-action">${escapeHtml(idea.actionLabel)}</span>
          </a>
        `;
      }
      return `
        <button type="button" class="idea-card" data-open-idea="${escapeHtml(idea.id)}">
          <div>
            <span class="idea-kicker">${escapeHtml(idea.tag)}</span>
            <h3 class="idea-title">${escapeHtml(idea.title)}</h3>
            <p class="idea-note">${escapeHtml(idea.note)}</p>
          </div>
          <span class="idea-action">${escapeHtml(idea.actionLabel)}</span>
        </button>
      `;
    }).join("");

    mainEl.innerHTML = `
      <section class="hero" aria-labelledby="home-hero-title">
        <div class="container hero-inner">
          <div class="hero-copy">
            <h1 class="hero-title" id="home-hero-title">Investigating the future of software craft</h1>
            <p class="hero-subtitle">
              Next Lab is an independent research studio exploring calmer developer interfaces, structural code tools, and open technical prototypes.
            </p>
          </div>
          <div class="hero-footer-row">
            <a class="hero-cta" href="#/people">
              <span>Meet the team</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section class="section-block" aria-labelledby="home-posts-heading">
        <div class="container">
          <div class="section-head">
            <h2 class="section-title" id="home-posts-heading">Posts</h2>
            <a class="section-link" href="#/research">All posts <span aria-hidden="true">→</span></a>
          </div>
          <div class="posts-masonry">
            ${featuredPosts}
          </div>
        </div>
      </section>

      <section class="section-block" aria-labelledby="home-ideas-heading">
        <div class="container">
          <div class="section-head">
            <h2 class="section-title" id="home-ideas-heading">Links and little ideas</h2>
          </div>
          <div class="ideas-grid">
            ${ideaCards}
          </div>
        </div>
      </section>
    `;
  }

  function renderProjects() {
    const stages = ["All", "Prototype", "Product"];
    const filtered =
      state.projectStage === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.stage === state.projectStage);
    const countLabel = `${filtered.length} ${filtered.length === 1 ? "project" : "projects"}`;

    const filterButtons = stages
      .map(
        (stage) => `
          <button
            type="button"
            class="filter-pill"
            data-stage-filter="${stage}"
            aria-pressed="${state.projectStage === stage ? "true" : "false"}"
          >
            ${stage}
          </button>
        `
      )
      .join("");

    mainEl.innerHTML = `
      <div class="container">
        <header class="page-intro">
          <h1 class="page-title">Projects</h1>
          <p class="page-subtitle">
            Exploratory prototypes and graduated tools built inside Next Lab to study how people navigate, review, and verify software.
          </p>
        </header>

        <div class="filter-bar">
          <div class="filter-group" role="group" aria-label="Filter projects by stage">
            ${filterButtons}
          </div>
        </div>

        <div class="section-head">
          <h2 class="section-title">Active</h2>
          <span class="section-count tabular" id="projects-count">${countLabel}</span>
        </div>

        <div class="projects-grid" id="projects-grid">
          ${filtered.map((p) => renderProjectCard(p)).join("")}
        </div>
      </div>
    `;
  }

  function renderProjectDetail(slug) {
    const project = PROJECTS_MAP[slug];
    if (!project) {
      mainEl.innerHTML = `
        <div class="container">
          <header class="page-intro">
            <h1 class="page-title">Project not found</h1>
            <p class="page-subtitle">The requested project route does not match an active Next Lab record.</p>
          </header>
          <p><a class="back-link" href="#/projects">← Projects</a></p>
        </div>
      `;
      return;
    }

    const teamItems = project.team
      .map((memberSlug) => {
        const person = PEOPLE_MAP[memberSlug];
        if (!person) return "";
        return `
          <li>
            <a class="team-member-link" href="#/research?author=${encodeURIComponent(person.slug)}">
              <span class="avatar-circle avatar-md ${person.gradient}" aria-hidden="true">${escapeHtml(person.initials)}</span>
              <span class="team-member-info">
                <span class="team-member-name">${escapeHtml(person.name)}</span>
                <span class="team-member-role">${escapeHtml(person.role)}</span>
              </span>
            </a>
          </li>
        `;
      })
      .join("");

    const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

    mainEl.innerHTML = `
      <div class="detail-banner ${project.gradient}" aria-hidden="true"></div>

      <article class="container">
        <div class="detail-toolbar">
          <a class="back-link" href="#/projects">
            <span aria-hidden="true">←</span>
            <span>Projects</span>
          </a>
          <div class="share-wrap">
            <span class="share-status" id="share-status" role="status" aria-live="polite"></span>
            <button type="button" class="share-pill" id="share-button" data-share-slug="${escapeHtml(project.slug)}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
              </svg>
              <span>Share</span>
            </button>
          </div>
        </div>

        <header class="detail-header">
          <h1 class="detail-title">${escapeHtml(project.name)}</h1>
          <p class="detail-summary">${escapeHtml(project.summary)}</p>
        </header>

        <section class="detail-meta-grid" aria-label="Project metadata">
          <dl class="meta-list">
            <div class="meta-item">
              <dt>Purpose</dt>
              <dd>${escapeHtml(project.purpose)}</dd>
            </div>
            <div class="meta-item">
              <dt>First published</dt>
              <dd class="tabular">${escapeHtml(project.date)}</dd>
            </div>
            <div class="meta-item">
              <dt>Stage</dt>
              <dd>
                <span class="stage-pill">
                  <span aria-hidden="true">*</span>
                  <span>${escapeHtml(project.stage)}</span>
                </span>
              </dd>
            </div>
          </dl>

          <div>
            <h2 class="team-heading">Team</h2>
            <ul class="team-list">${teamItems}</ul>
          </div>
        </section>

        <div class="detail-prose">
          ${project.paragraphs.map((para) => `<p>${escapeHtml(para)}</p>`).join("")}
        </div>

        <section class="related-section" aria-labelledby="related-projects-heading">
          <div class="section-head">
            <h2 class="section-title" id="related-projects-heading">Related projects</h2>
            <a class="section-link" href="#/projects">All projects <span aria-hidden="true">→</span></a>
          </div>
          <div class="projects-grid projects-grid-two">
            ${related.map((p) => renderProjectCard(p, { compact: true })).join("")}
          </div>
        </section>
      </article>
    `;
  }

  function renderPeople() {
    const items = PEOPLE.map((person) => {
      const count = POSTS.filter((p) => p.author === person.slug).length;
      const countText = `${count} ${count === 1 ? "post" : "posts"}`;
      return `
        <li>
          <a class="person-card" href="#/research?author=${encodeURIComponent(person.slug)}">
            <span class="avatar-circle avatar-lg ${person.gradient}" aria-hidden="true">${escapeHtml(person.initials)}</span>
            <h2 class="person-name">${escapeHtml(person.name)}</h2>
            <p class="person-role">${escapeHtml(person.role)}</p>
            <span class="person-cta tabular">View ${countText} →</span>
          </a>
        </li>
      `;
    }).join("");

    mainEl.innerHTML = `
      <div class="container">
        <header class="page-intro">
          <h1 class="page-title">People</h1>
          <p class="page-subtitle">
            Researchers, designers, and engineers working together at Next Lab. Select anyone below to filter articles by their writing.
          </p>
        </header>

        <ul class="people-list">
          ${items}
        </ul>
      </div>
    `;
  }

  function getFilteredPosts() {
    const q = state.researchQuery.trim().toLowerCase();
    const authorSlug = state.researchAuthor;
    return POSTS.filter((post) => {
      if (authorSlug && post.author !== authorSlug) {
        return false;
      }
      if (!q) return true;
      const author = PEOPLE_MAP[post.author];
      const authorName = author ? author.name.toLowerCase() : "";
      return (
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        authorName.includes(q)
      );
    });
  }

  function updateResearchResults() {
    const resultsEl = document.getElementById("research-results");
    const countEl = document.getElementById("research-count");
    const clearBtn = document.getElementById("search-clear");
    if (!resultsEl || !countEl) return;

    const matches = getFilteredPosts();
    countEl.textContent = `${matches.length} ${matches.length === 1 ? "post" : "posts"}`;
    if (clearBtn) {
      clearBtn.hidden = state.researchQuery.trim() === "";
    }

    if (matches.length === 0) {
      resultsEl.innerHTML = `
        <div class="empty-state">
          <h2>No matching posts</h2>
          <p>Try a different title or author name, or reset the active filters.</p>
          <button type="button" class="reset-button" id="reset-research-filters">Show all posts</button>
        </div>
      `;
    } else {
      resultsEl.innerHTML = `<div class="posts-masonry">${matches.map(renderPostCard).join("")}</div>`;
    }
  }

  function renderResearch() {
    const activePerson = state.researchAuthor ? PEOPLE_MAP[state.researchAuthor] : null;
    const authorChipHtml = activePerson
      ? `
        <button type="button" class="author-chip" id="clear-author-filter" aria-label="Remove author filter: ${escapeHtml(activePerson.name)}">
          <span>Author: ${escapeHtml(activePerson.name)}</span>
          <span aria-hidden="true">×</span>
        </button>
      `
      : "";

    mainEl.innerHTML = `
      <div class="container">
        <header class="page-intro">
          <h1 class="page-title">Research &amp; ideas</h1>
          <p class="page-subtitle">
            Field notes, essays, and studio reflections from our ongoing experiments. Search by title or author to narrow the archive.
          </p>
        </header>

        <div class="research-controls">
          <div class="search-field">
            <label class="sr-only" for="research-search">Search posts by title or author</label>
            <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7.5"/>
              <path d="m20 20-3.8-3.8"/>
            </svg>
            <input
              type="search"
              id="research-search"
              class="search-input"
              placeholder="Filter by title or author…"
              value="${escapeHtml(state.researchQuery)}"
              autocomplete="off"
            >
            <button
              type="button"
              id="search-clear"
              class="search-clear"
              aria-label="Clear search query"
              ${state.researchQuery.trim() === "" ? "hidden" : ""}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <div class="active-filter-row">
            ${authorChipHtml}
            <span class="section-count tabular" id="research-count" aria-live="polite"></span>
          </div>
        </div>

        <section class="section-block" style="padding-top: 0;" aria-label="Research posts">
          <div id="research-results"></div>
        </section>
      </div>
    `;

    updateResearchResults();

    const searchInput = document.getElementById("research-search");
    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        state.researchQuery = event.target.value;
        updateResearchResults();
      });
    }
  }

  function parseRoute() {
    const rawHash = window.location.hash || "#/";
    const withoutHash = rawHash.startsWith("#") ? rawHash.slice(1) : rawHash;
    const [pathPart, queryPart = ""] = withoutHash.split("?");
    const normalizedPath = pathPart && pathPart.startsWith("/") ? pathPart : `/${pathPart || ""}`;
    const params = new URLSearchParams(queryPart);
    return { path: normalizedPath, params };
  }

  function updateNavHighlight(activeKey) {
    navLinks.forEach((link) => {
      if (link.dataset.route === activeKey) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function announceRoute(label) {
    if (!announcer) return;
    announcer.textContent = "";
    window.requestAnimationFrame(() => {
      announcer.textContent = `Navigated to ${label}`;
    });
  }

  function renderCurrentRoute() {
    const { path, params } = parseRoute();

    if (dialog && dialog.open) {
      dialog.close();
    }

    if (path === "/" || path === "") {
      document.body.classList.add("is-home");
      document.title = "Next Lab — Software Craft & Exploratory Research";
      updateNavHighlight("");
      renderHome();
      announceRoute("Next Lab Home");
    } else if (path === "/projects") {
      document.body.classList.remove("is-home");
      document.title = "Projects — Next Lab";
      updateNavHighlight("projects");
      renderProjects();
      announceRoute("Projects");
    } else if (path.startsWith("/project/")) {
      const slug = decodeURIComponent(path.slice("/project/".length).replace(/\/+$/, ""));
      const project = PROJECTS_MAP[slug];
      document.body.classList.remove("is-home");
      document.title = project ? `${project.name} — Next Lab` : "Project — Next Lab";
      updateNavHighlight("projects");
      renderProjectDetail(slug);
      announceRoute(project ? project.name : "Project not found");
    } else if (path === "/people") {
      document.body.classList.remove("is-home");
      document.title = "People — Next Lab";
      updateNavHighlight("people");
      renderPeople();
      announceRoute("People");
    } else if (path === "/research") {
      document.body.classList.remove("is-home");
      document.title = "Research & ideas — Next Lab";
      const authorParam = params.get("author") || "";
      state.researchAuthor = PEOPLE_MAP[authorParam] ? authorParam : "";
      if (authorParam) {
        state.researchQuery = "";
      }
      updateNavHighlight("research");
      renderResearch();
      announceRoute("Research and ideas");
    } else {
      document.body.classList.add("is-home");
      document.title = "Next Lab — Software Craft & Exploratory Research";
      updateNavHighlight("");
      renderHome();
      announceRoute("Next Lab Home");
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function openReaderDialog({ kicker, title, artKey, author, paragraphs }) {
    if (!dialog) return;
    state.lastFocusedElement = document.activeElement;
    dialogKicker.textContent = kicker;
    dialogTitle.textContent = title;

    if (artKey) {
      dialogHero.innerHTML = renderPostArt(artKey);
      dialogHero.hidden = false;
    } else {
      dialogHero.innerHTML = "";
      dialogHero.hidden = true;
    }

    if (author) {
      dialogMeta.innerHTML = `
        <span class="avatar-circle avatar-sm ${author.gradient}" aria-hidden="true">${escapeHtml(author.initials)}</span>
        <span class="author-name">${escapeHtml(author.name)}</span>
        <span class="section-count">· ${escapeHtml(author.role)}</span>
      `;
      dialogMeta.hidden = false;
    } else {
      dialogMeta.innerHTML = "";
      dialogMeta.hidden = true;
    }

    dialogContent.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    dialog.showModal();
  }

  async function copyShareLink(slug, statusEl) {
    const shareTarget = window.location.href.includes("#")
      ? window.location.href
      : `${window.location.href}#/project/${slug}`;
    let copied = false;

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(shareTarget);
        copied = true;
      } catch (err) {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const helper = document.createElement("textarea");
        helper.value = shareTarget;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand("copy");
        document.body.removeChild(helper);
      } catch (err) {
        copied = false;
      }
    }

    if (statusEl) {
      statusEl.textContent = copied
        ? "Link copied"
        : `Copied #/project/${slug}`;
      window.clearTimeout(statusEl._clearTimer);
      statusEl._clearTimer = window.setTimeout(() => {
        statusEl.textContent = "";
      }, 3200);
    }
  }

  function getResolvedTheme() {
    const explicit = document.documentElement.dataset.theme;
    if (explicit === "dark" || explicit === "light") {
      return explicit;
    }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function syncThemeUi() {
    const isDark = getResolvedTheme() === "dark";
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  }

  function applyTheme(nextTheme, persist) {
    document.documentElement.dataset.theme = nextTheme;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", nextTheme);
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch (err) {
        // Ignore storage errors in restricted contexts.
      }
    }
    syncThemeUi();
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = getResolvedTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === THEME_STORAGE_KEY) {
      if (event.newValue === "dark" || event.newValue === "light") {
        applyTheme(event.newValue, false);
      } else {
        delete document.documentElement.dataset.theme;
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.setAttribute("content", "light dark");
        syncThemeUi();
      }
    }
  });

  mainEl.addEventListener("click", (event) => {
    const stageBtn = event.target.closest("[data-stage-filter]");
    if (stageBtn) {
      state.projectStage = stageBtn.dataset.stageFilter;
      renderProjects();
      const restored = mainEl.querySelector(`[data-stage-filter="${state.projectStage}"]`);
      if (restored) restored.focus();
      return;
    }

    const postBtn = event.target.closest("[data-open-post]");
    if (postBtn) {
      const post = POSTS_MAP[postBtn.dataset.openPost];
      if (post) {
        openReaderDialog({
          kicker: post.date,
          title: post.title,
          artKey: post.art,
          author: PEOPLE_MAP[post.author],
          paragraphs: post.body,
        });
      }
      return;
    }

    const ideaBtn = event.target.closest("[data-open-idea]");
    if (ideaBtn) {
      const idea = IDEAS_MAP[ideaBtn.dataset.openIdea];
      if (idea && idea.body) {
        openReaderDialog({
          kicker: idea.tag,
          title: idea.title,
          artKey: null,
          author: null,
          paragraphs: idea.body,
        });
      }
      return;
    }

    const shareBtn = event.target.closest("#share-button");
    if (shareBtn) {
      const statusEl = document.getElementById("share-status");
      copyShareLink(shareBtn.dataset.shareSlug, statusEl);
      return;
    }

    const clearSearchBtn = event.target.closest("#search-clear");
    if (clearSearchBtn) {
      state.researchQuery = "";
      const input = document.getElementById("research-search");
      if (input) {
        input.value = "";
        input.focus();
      }
      updateResearchResults();
      return;
    }

    const clearAuthorBtn = event.target.closest("#clear-author-filter");
    if (clearAuthorBtn) {
      state.researchAuthor = "";
      if (window.location.hash !== "#/research") {
        window.location.hash = "#/research";
      } else {
        renderResearch();
      }
      return;
    }

    const resetBtn = event.target.closest("#reset-research-filters");
    if (resetBtn) {
      state.researchQuery = "";
      state.researchAuthor = "";
      if (window.location.hash !== "#/research") {
        window.location.hash = "#/research";
      } else {
        renderResearch();
      }
    }
  });

  if (dialogClose && dialog) {
    dialogClose.addEventListener("click", () => {
      dialog.close();
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener("close", () => {
      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
        state.lastFocusedElement.focus();
      }
    });
  }

  window.addEventListener("hashchange", renderCurrentRoute);

  syncThemeUi();
  renderCurrentRoute();
})();
