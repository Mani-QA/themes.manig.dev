(() => {
  "use strict";

  const STORAGE_KEY = "builder-directory-state-v1";
  const SAVED_KEY = "builder-directory-saved-v1";
  const PAGE_SIZE = 20;

  const LEVEL_META = {
    5: { name: "Pioneer", ribbon: "PIONEER" },
    4: { name: "Architect", ribbon: "ARCHITECT" },
    3: { name: "Crafter", ribbon: "CRAFTER" },
    2: { name: "Explorer", ribbon: "EXPLORER" },
  };

  const MONTHS = [
    { key: "2026-11", short: "NOV 2026", label: "Nov 2026" },
    { key: "2026-10", short: "OCT 2026", label: "Oct 2026" },
    { key: "2026-09", short: "SEP 2026", label: "Sep 2026" },
    { key: "2026-08", short: "AUG 2026", label: "Aug 2026" },
    { key: "2026-07", short: "JUL 2026", label: "Jul 2026" },
    { key: "2026-06", short: "JUN 2026", label: "Jun 2026" },
    { key: "2026-05", short: "MAY 2026", label: "May 2026" },
    { key: "2026-04", short: "APR 2026", label: "Apr 2026" },
  ];

  const AVATAR_PALETTES = [
    { bg: "#e0f2fe", accent: "#0284c7", shape: "#bae6fd", ink: "#0c4a6e" },
    { bg: "#d1fae5", accent: "#059669", shape: "#a7f3d0", ink: "#064e3b" },
    { bg: "#fef3c7", accent: "#d97706", shape: "#fde68a", ink: "#78350f" },
    { bg: "#ede9fe", accent: "#7c3aed", shape: "#ddd6fe", ink: "#4c1d95" },
    { bg: "#fce7f3", accent: "#db2777", shape: "#fbcfe8", ink: "#831843" },
    { bg: "#ffedd5", accent: "#ea580c", shape: "#fed7aa", ink: "#7c2d12" },
    { bg: "#cffafe", accent: "#0891b2", shape: "#a5f3fc", ink: "#164e63" },
    { bg: "#f3f4f6", accent: "#374151", shape: "#e5e7eb", ink: "#111827" },
    { bg: "#dcfce7", accent: "#16a34a", shape: "#bbf7d0", ink: "#14532d" },
    { bg: "#e0e7ff", accent: "#4f46e5", shape: "#c7d2fe", ink: "#312e81" },
  ];

  const FIRST_NAMES = [
    "Mira", "Callum", "Tessa", "Nolan", "Priya", "Owen", "Sora", "Devon",
    "Lina", "Hector", "Amina", "Gideon", "Yuki", "Bram", "Nadia", "Kieran",
    "Elena", "Rohan", "Clara", "Toby", "Zara", "Jules", "Farah", "Milo",
    "Ingrid", "Tariq", "Hannah", "Soren", "Keiko", "Lukas", "Simone", "Arjun",
    "Beatrice", "Caleb", "Mei", "Declan", "Rina", "Victor", "Ananya", "felix",
    "Freya", "Mateo", "Leila", "Jonas", "Noor", "Samir", "Talia", "Oscar",
    "Ayla", "Rafael", "Vera", "Dante", "Celine", "Idris", "Maren", "Koji",
    "Phoebe", "emilio", "Kendra", "Benoit", "Sadia", "Gavin", "Astrid", "Nikhil",
  ];

  const LAST_NAMES = [
    "Keller", "Vance", "Okafor", "Lindholm", "Desai", "Mercer", "Tanaka", "Hollis",
    "Alvarez", "Bauer", "Mansour", "Pryce", "Sato", "DeVries", "Haddad", "Doyle",
    "Petrova", "Mehta", "Whitman", "Galloway", "Ndiaye", "Moreau", "Siddiqui", "Kovacs",
    "Solberg", "Al-Jamil", "Briggs", "Nygaard", "Watanabe", "Novak", "Laurent", "Kapoor",
    "Ferreira", "Thornton", "Lin", "Byrne", "Fujimoto", "Castellano", "Rao", "Bergman",
    "Halvorsen", "Salazar", "Khoury", "Vester", "Zayed", "Patel", "Rosen", "Bramwell",
    "Demir", "Mendez", "Sokolov", "Conti", "Dupont", "Bello", "Eriksen", "Nakamura",
    "Aldridge", "Navarro", "Sutton", "Girard", "Qureshi", "MacLeod", "Holm", "Varma",
  ];

  const LOCATIONS = [
    "Lisbon, PT", "Austin, US", "Toronto, CA", "Berlin, DE", "Bengaluru, IN",
    "London, UK", "Tokyo, JP", "Melbourne, AU", "Amsterdam, NL", "Seattle, US",
    "Warsaw, PL", "Dublin, IE", "Singapore, SG", "Barcelona, ES", "Montreal, CA",
    "Stockholm, SE", "Denver, US", "Seoul, KR", "Zurich, CH", "Chicago, US",
    "Tallinn, EE", "Brooklyn, US", "Cape Town, ZA", "Paris, FR",
  ];

  const ARCHETYPES = [
    {
      role: "B2B SaaS Founder",
      bioLead: "Building calm billing analytics for indie SaaS teams.",
      bioTail: "Sharing weekly retention experiments and seeking a growth co-founder.",
      tags: ["Co-founder", "SaaS", "Analytics", "Growth"],
      linkTerms: ["billing analytics", "co-founder"],
      lookingFor: [
        { title: "Technical or growth co-founder", note: "Someone excited about self-serve B2B distribution and onboarding.", tag: "Co-founder" },
        { title: "Early beta teams", note: "10 subscription apps willing to test cohort alerts each Friday.", tag: "Beta" },
        { title: "SEO teardown swaps", note: "Happy to trade landing page audits with fellow makers.", tag: "SEO" },
      ],
      work: [
        { name: "LedgerPulse", status: "Live", desc: "Real-time MRR movement alerts and churn diagnostics for small teams.", metric: "420 active workspaces" },
        { name: "PriceGrid Kit", status: "Open", desc: "Accessible pricing table templates and billing calculators.", metric: "1.9k weekly uses" },
        { name: "ChurnMemo", status: "Beta", desc: "Automated cancellation survey summaries delivered to Slack.", metric: "85 beta founders" },
      ],
      stack: {
        Frontend: ["TypeScript", "Vanilla CSS", "HTML5 Canvas", "SVG Charts"],
        Backend: ["PostgreSQL", "Node.js", "Edge Workers", "SQLite"],
        Design: ["System Grids", "Figma", "Micro-copy"],
        Distribution: ["Programmatic SEO", "Build Logs", "Cold Looms"],
      },
      postTemplates: [
        { tag: "Ship log", body: "Cut dashboard query latency from 640ms to 78ms by pre-aggregating monthly cohort rollups. Onboarding activation jumped right after.", milestone: "78ms p95 query" },
        { tag: "SEO note", body: "Published three interactive SaaS pricing calculators this week. Already pulling 140 organic visits/day without paid ads.", milestone: "+140 daily visits" },
        { tag: "Co-founder", body: "Met two sharp marketers from the directory for coffee chats. Sharing our Q4 distribution roadmap publicly next Tuesday.", milestone: "Q4 roadmap live" },
      ],
    },
    {
      role: "Technical SEO & Growth Mentor",
      bioLead: "Helping developer tools turn documentation into organic acquisition.",
      bioTail: "Open to mentoring early makers on SEO architecture and positioning.",
      tags: ["SEO", "Mentor", "DevTools", "Content"],
      linkTerms: ["SEO architecture", "mentoring"],
      lookingFor: [
        { title: "Mentees shipping dev tools", note: "Free 30-minute monthly office hours for solo technical founders.", tag: "Mentor" },
        { title: "Programmatic SEO case studies", note: "Collecting real crawl-budget lessons for an open handbook.", tag: "SEO" },
        { title: "Advisory sprints", note: "Two-week messaging and docs IA overhauls before public launches.", tag: "Advisory" },
      ],
      work: [
        { name: "CrawlLedger", status: "Live", desc: "Lightweight technical SEO monitor built for static doc sites.", metric: "310 monitored domains" },
        { name: "DocsRank Fieldbook", status: "Open", desc: "Illustrated checklist for structuring reference hubs that convert.", metric: "6.4k readers" },
        { name: "SnippetCraft", status: "Beta", desc: "Preview and validate structured metadata across local builds.", metric: "190 teams" },
      ],
      stack: {
        Frontend: ["Semantic HTML", "CSS Grid", "Alpine-style JS"],
        Backend: ["Python", "DuckDB", "Static Generators"],
        Design: ["Information Architecture", "Editorial Type"],
        Distribution: ["Technical SEO", "Docs-led Growth", "Newsletters"],
      },
      postTemplates: [
        { tag: "SEO teardown", body: "Audited 12 indie product homepages today. Nine buried their core workflow below the fold. Moving a crisp visual above the fold fixed bounce rate fast.", milestone: "12 audits shared" },
        { tag: "Mentorship", body: "Wrapped four founder office-hour calls. The biggest unlock this week was turning changelog entries into searchable comparison guides.", milestone: "4 mentor calls" },
        { tag: "Milestone", body: "CrawlLedger just crossed 300 tracked documentation sites with zero downtime and a tiny single-file SQLite backend.", milestone: "300+ sites" },
      ],
    },
    {
      role: "Design Systems & Frontend Maker",
      bioLead: "Crafting accessible UI kits, micro-interactions, and crisp CSS architecture.",
      bioTail: "Looking for an engineering co-founder to scale a visual token inspector.",
      tags: ["Design Systems", "Co-founder", "Frontend", "Accessibility"],
      linkTerms: ["UI kits", "token inspector"],
      lookingFor: [
        { title: "Systems-minded co-founder", note: "Partner to build a browser-native design token sync tool.", tag: "Co-founder" },
        { title: "Accessibility reviewers", note: "Keyboard and screen-reader testing swaps for component primitives.", tag: "A11y" },
        { title: "Design critique circle", note: "Bi-weekly 45-minute polish sessions with product designers.", tag: "Critique" },
      ],
      work: [
        { name: "TokenLoom", status: "Live", desc: "Inspect CSS custom properties and contrast ratios live in any layout.", metric: "1.2k makers" },
        { name: "GridCraft Notes", status: "Open", desc: "Interactive guide to fluid typography and hairline elevation.", metric: "4.8k bookmarks" },
        { name: "FocusRing Lab", status: "Live", desc: "Tiny test bench for checking keyboard navigation and focus traps.", metric: "620 weekly runs" },
      ],
      stack: {
        Frontend: ["Modern CSS", "Web Components", "TypeScript", "ARIA"],
        Backend: ["Local-first IndexedDB", "Edge Functions"],
        Design: ["Design Tokens", "Typography", "Motion Curves"],
        Distribution: ["Component Demos", "Case Studies", "Community"],
      },
      postTemplates: [
        { tag: "UI polish", body: "Replaced custom modal divs with native dialog elements and overscroll containment. Deleted 180 lines of focus-trap JavaScript.", milestone: "-180 LOC" },
        { tag: "Design note", body: "Testing subtle 1px hairlines over heavy drop shadows across dense directory grids. Scannability improved noticeably on mobile.", milestone: "v2.4 tokens" },
        { tag: "Launch prep", body: "Opening 25 early seats for TokenLoom's contrast checker next Monday. Reply if you maintain a multi-brand palette.", milestone: "25 beta seats" },
      ],
    },
    {
      role: "Local-First App Developer",
      bioLead: "Shipping fast offline-first productivity tools for writers and researchers.",
      bioTail: "Mentoring junior indie devs on shipping v1 in under four weekends.",
      tags: ["Local-First", "Mentor", "iOS", "Productivity"],
      linkTerms: ["offline-first", "shipping v1"],
      lookingFor: [
        { title: "First-time makers to mentor", note: "Helping scope realistic v1 specs so projects actually reach users.", tag: "Mentor" },
        { title: "Sync protocol nerds", note: "Comparing CRDT compaction strategies for large markdown vaults.", tag: "Engineering" },
        { title: "Beta readers & writers", note: "Testing distraction-free outline export on desktop and tablet.", tag: "Feedback" },
      ],
      work: [
        { name: "FolioDraft", status: "Live", desc: "Zero-latency markdown outliner with encrypted peer sync.", metric: "980 paying writers" },
        { name: "WeekendShip Guide", status: "Open", desc: "Four-weekend scoping playbook for solo software launches.", metric: "3.1k downloads" },
        { name: "QuickClip Tray", status: "Beta", desc: "Keyboard-first snippet organizer for macOS and Linux.", metric: "240 testers" },
      ],
      stack: {
        Frontend: ["SwiftUI", "Vanilla JS", "Canvas", "IndexedDB"],
        Backend: ["SQLite", "CRDT Sync", "Rust"],
        Design: ["Keyboard UX", "Minimal Chrome"],
        Distribution: ["Maker Stories", "App Store SEO", "Word of Mouth"],
      },
      postTemplates: [
        { tag: "Engineering", body: "Benchmarked cold startup on a 12,000-note vault: down to 42ms after switching to incremental index hydration.", milestone: "42ms startup" },
        { tag: "Mentor log", body: "Three mentees shipped their first landing pages this weekend. Cutting scope by half is still the strongest superpower.", milestone: "3 v1 launches" },
        { tag: "Update", body: "Added plain-text daily backup snapshots to FolioDraft. Users love owning their data with zero lock-in.", milestone: "v1.8 shipped" },
      ],
    },
    {
      role: "AI Workflow & Automation Builder",
      bioLead: "Designing deterministic evaluation suites and workflow pipelines for support teams.",
      bioTail: "Open to co-founder chats with B2B operators and domain experts.",
      tags: ["AI Tools", "Co-founder", "Automation", "B2B"],
      linkTerms: ["evaluation suites", "co-founder chats"],
      lookingFor: [
        { title: "Domain-expert co-founder", note: "Looking for an ops or customer-support lead who knows the pain deeply.", tag: "Co-founder" },
        { title: "Eval dataset partners", note: "Sharing anonymized ticket-routing benchmarks for side-by-side testing.", tag: "Benchmarks" },
        { title: "Pilot customers", note: "Onboarding 5 support desks with 2k+ monthly tickets.", tag: "Pilots" },
      ],
      work: [
        { name: "EvalBench", status: "Live", desc: "Regression testing and prompt diffing for production workflows.", metric: "14k daily evals" },
        { name: "TriageFlow", status: "Beta", desc: "Structured ticket classifier with human-in-the-loop review queues.", metric: "6 pilot desks" },
        { name: "LatencyMap", status: "Open", desc: "Visual trace viewer for multi-step tool invocations.", metric: "870 stars" },
      ],
      stack: {
        Frontend: ["TypeScript", "React", "Streaming UI"],
        Backend: ["Python", "FastAPI", "PostgreSQL", "Queues"],
        Design: ["Data Tables", "Trace Graphs"],
        Distribution: ["Benchmark Reports", "Founder Demos", "SEO"],
      },
      postTemplates: [
        { tag: "Benchmark", body: "Ran 2,400 regression cases before touching a single routing rule. Caught three subtle edge cases before customers ever saw them.", milestone: "99.2% pass rate" },
        { tag: "Discovery", body: "Interviewed seven heads of support this week. Nobody wants magic black boxes; everyone wants clear audit trails.", milestone: "7 interviews" },
        { tag: "Shipped", body: "Added CSV diff export to EvalBench so non-technical reviewers can sign off on changes in two minutes.", milestone: "CSV diffs live" },
      ],
    },
    {
      role: "Developer Tools & CLI Author",
      bioLead: "Building fast diagnostics, API sandboxes, and zero-config testing tools.",
      bioTail: "Happy to mentor open-source maintainers on sustainable sponsorship models.",
      tags: ["DevTools", "Open Source", "Mentor", "Rust"],
      linkTerms: ["API sandboxes", "open-source"],
      lookingFor: [
        { title: "Open-source co-maintainers", note: "Welcoming first-time contributors to our test runner plugins.", tag: "Open Source" },
        { title: "Sustainability mentor chats", note: "Sharing lessons from transitioning a hobby project to team licenses.", tag: "Mentor" },
        { title: "Design feedback", note: "Polishing our web trace viewer so error stacks read effortlessly.", tag: "Design" },
      ],
      work: [
        { name: "MockHarbor", status: "Live", desc: "Deterministic HTTP fixture recorder and local replay proxy.", metric: "18k monthly devs" },
        { name: "DiffPulse", status: "Open", desc: "Visual schema comparison tool for REST and JSON payloads.", metric: "2.3k teams" },
        { name: "TracePocket", status: "Beta", desc: "Zero-overhead local profiler for event-driven scripts.", metric: "310 beta users" },
      ],
      stack: {
        Frontend: ["HTML/CSS", "Canvas", "WebAssembly"],
        Backend: ["Rust", "Go", "Node.js", "SQLite"],
        Design: ["Monospace UI", "Terminal Aesthetics"],
        Distribution: ["Open Source", "Technical Writing", "Showcases"],
      },
      postTemplates: [
        { tag: "Release", body: "Cut MockHarbor binary size by 38% and added instant fixture search. Zero external runtime dependencies.", milestone: "-38% binary size" },
        { tag: "Open source", body: "Published our sponsor transparency ledger for Q3. Small team licenses now cover 100% of maintenance hours.", milestone: "100% sustainable" },
        { tag: "Tip", body: "Good error messages are the highest-leverage documentation you can write. Rewrote our top 20 diagnostics today.", milestone: "20 diagnostics" },
      ],
    },
    {
      role: "Hardware & Audio Maker",
      bioLead: "Prototyping desktop synth utilities, MIDI controllers, and tactile web audio instruments.",
      bioTail: "Seeking a firmware collaborator and sharing enclosure CAD files weekly.",
      tags: ["Hardware", "Audio", "WebAudio", "Co-founder"],
      linkTerms: ["web audio", "firmware collaborator"],
      lookingFor: [
        { title: "Firmware & DSP collaborator", note: "Exploring low-latency USB-MIDI syncing for a pocket sequencer.", tag: "Co-founder" },
        { title: "Musician beta testers", note: "Testing browser patch editor across Chrome, Firefox, and Safari.", tag: "Beta" },
        { title: "Small-batch manufacturing tips", note: "Swapping PCB assembly and anodized aluminum vendor notes.", tag: "Hardware" },
      ],
      work: [
        { name: "PulseKnob Mini", status: "Beta", desc: "Four-encoder desktop MIDI controller with browser patch memory.", metric: "120 pre-orders" },
        { name: "TonePatch Studio", status: "Live", desc: "Zero-install WebAudio synthesizer and visual waveform lab.", metric: "5.2k patches saved" },
        { name: "CadenceLog", status: "Open", desc: "Hardware build-log template with BOM cost tracking.", metric: "740 makers" },
      ],
      stack: {
        Frontend: ["WebAudio API", "WebMIDI", "SVG", "Canvas"],
        Backend: ["C++", "Embedded Rust", "Static Web"],
        Design: ["Industrial CAD", "Tactile Knobs", "Silkscreen Type"],
        Distribution: ["Build Videos", "Synth Forums", "Maker Faires"],
      },
      postTemplates: [
        { tag: "Prototype", body: "Rev C boards arrived from fab today. Soldered the first unit in 40 minutes and encoder detents feel rock solid.", milestone: "Rev C verified" },
        { tag: "WebAudio", body: "Shipped preset sharing via compact URL hashes in TonePatch Studio—no server database needed.", milestone: "Hash presets" },
        { tag: "Build log", body: "Switched from glossy to bead-blasted matte enclosures. Fingerprint resistance is night and day.", milestone: "Matte finish" },
      ],
    },
    {
      role: "Product Copywriter & Micro-SaaS Maker",
      bioLead: "Building editorial tools, conversion teardowns, and SEO content planners.",
      bioTail: "Mentoring technical founders on clear landing page messaging and launch copy.",
      tags: ["Copywriting", "SEO", "Mentor", "Micro-SaaS"],
      linkTerms: ["conversion teardowns", "launch copy"],
      lookingFor: [
        { title: "Technical founders needing messaging", note: "Happy to rewrite hero sections in exchange for product demos.", tag: "Mentor" },
        { title: "SEO content collaborators", note: "Co-authoring transparent traffic experiments for indie blogs.", tag: "SEO" },
        { title: "Newsletter cross-promotions", note: "Swapping featured blurbs with thoughtful maker digests.", tag: "Growth" },
      ],
      work: [
        { name: "ClarityDeck", status: "Live", desc: "Side-by-side landing page copy tester with readability scoring.", metric: "690 founders" },
        { name: "BriefCraft", status: "Live", desc: "Structured SEO brief builder for lean editorial teams.", metric: "1.4k briefs/mo" },
        { name: "LaunchLines", status: "Open", desc: "Curated gallery of clear, jargon-free product value propositions.", metric: "8.9k visits/mo" },
      ],
      stack: {
        Frontend: ["HTML5", "Modern CSS", "Vanilla JS"],
        Backend: ["SQLite", "Cloud Workers", "Markdown"],
        Design: ["Editorial Layouts", "Reading Rhythm"],
        Distribution: ["SEO Guides", "Copy Teardowns", "Newsletters"],
      },
      postTemplates: [
        { tag: "Copy note", body: "Swapped an abstract headline for a plain-English outcome statement on a mentee's site. Demo signups rose 34% in 10 days.", milestone: "+34% signups" },
        { tag: "SEO log", body: "Updated 14 older articles with sharper tables of contents and direct answers. Five jumped onto page one this week.", milestone: "5 page-1 wins" },
        { tag: "Shipped", body: "Added tone-check highlights to ClarityDeck so makers can spot passive filler words immediately.", milestone: "Tone check live" },
      ],
    },
  ];

  const INFO_TOPICS = {
    "launch-checklist": {
      title: "Launch Checklist",
      body: "A compact 18-point pre-launch checklist covering metadata, accessibility checks, onboarding smoke tests, and first-week feedback loops for independent builders.",
    },
    "milestone-cards": {
      title: "Milestone Cards",
      body: "Generate crisp monochrome progress snapshots from your weekly build logs, ready to share with peers or embed in investor and community updates.",
    },
    "streak-widget": {
      title: "Streak Widget",
      body: "Track steady weekly shipping habits with a lightweight local activity heatmap that rewards sustainable consistency over burnout.",
    },
    "maker-score": {
      title: "Level Calculator",
      body: "Builder levels (LVL 2 Explorer through LVL 5 Pioneer) reflect shipped milestones, community feedback shared, and documented projects across the directory.",
    },
    "builder-profiles": {
      title: "Builder Profiles",
      body: "Every profile brings together your bio, active collaboration goals, shipped work, stack, recent posts, and 16-week activity cadence in one structured page.",
    },
    "activity-heatmap": {
      title: "Activity Heatmap",
      body: "Visualizes daily build logs across 16 weeks using a high-contrast five-step intensity ramp with full screen-reader summaries.",
    },
    "cofounder-match": {
      title: "Co-Founder Signals",
      body: "Use structured 'What I'm looking for' lists to signal whether you are seeking a technical co-founder, SEO mentor, beta testers, or design critique partners.",
    },
    "weekly-trending": {
      title: "Weekly Trending",
      body: "Highlights makers with the most consistent recent build logs, thoughtful community notes, and fresh launches over the past seven days.",
    },
    manifesto: {
      title: "Directory Manifesto",
      body: "Builder Directory is a calm, signal-first space for independent makers. Clear bios, real shipped work, and transparent collaboration intent come before vanity metrics.",
    },
    "levels-guide": {
      title: "How Levels Work",
      body: "LVL 2 Explorer marks new profiles; LVL 3 Crafter recognizes regular weekly logs; LVL 4 Architect highlights multiple shipped projects; LVL 5 Pioneer celebrates sustained shipping and mentorship.",
    },
    changelog: {
      title: "Changelog",
      body: "October 2026 release: added Feed and Cards layout modes, level and joined-month filtering, local preference persistence, and full tabbed builder profile pages.",
    },
    community: {
      title: "Community Notes",
      body: "Our community guidelines encourage generous feedback, honest metrics, and constructive collaboration across time zones and experience levels.",
    },
    privacy: {
      title: "Privacy Policy",
      body: "This theme runs 100% locally in your browser with zero external requests, trackers, or backend servers. Preferences are stored only in your browser's localStorage.",
    },
    terms: {
      title: "Terms of Use",
      body: "Builder Directory is an original self-contained directory showcase. All 64 profiles, metrics, posts, and contact interactions are fictional demo data.",
    },
    guidelines: {
      title: "Profile Guidelines",
      body: "Keep bios clear and specific, share concrete things you are looking for, and keep progress updates actionable for fellow builders.",
    },
    "vs-social": {
      title: "Builder Directory vs Social Feeds",
      body: "Unlike algorithmic timelines optimized for hot takes, Builder Directory organizes makers by skills, joined cohort, level, and active collaboration needs.",
    },
    "vs-boards": {
      title: "Builder Directory vs Job Boards",
      body: "Instead of static resumes and formal job postings, builders connect around live projects, mentorship exchanges, and co-founder exploration.",
    },
    "vs-link-pages": {
      title: "Builder Directory vs Link Pages",
      body: "A link list hides what you are actually building today. Builder profiles pair your stack and projects with an activity heatmap and clear outreach cues.",
    },
  };

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function capitalize(str) {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatNumber(n) {
    if (n >= 10000) {
      return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
    }
    return n.toLocaleString("en-US");
  }

  function generateAvatarSvg(builder) {
    const palette = AVATAR_PALETTES[builder.avatarPaletteIdx];
    const initials = `${builder.firstName[0]}${builder.lastName[0]}`.toUpperCase();
    const pattern = builder.avatarPattern;
    let shapes = "";
    if (pattern === 0) {
      shapes = `<circle cx="48" cy="14" r="22" fill="${palette.shape}"/><circle cx="10" cy="52" r="16" fill="${palette.accent}" opacity="0.22"/>`;
    } else if (pattern === 1) {
      shapes = `<rect x="30" y="-6" width="34" height="34" rx="10" transform="rotate(18 47 11)" fill="${palette.shape}"/><circle cx="14" cy="48" r="14" fill="${palette.accent}" opacity="0.2"/>`;
    } else if (pattern === 2) {
      shapes = `<path d="M0 40 Q28 24 56 42 L56 56 L0 56 Z" fill="${palette.shape}"/><circle cx="44" cy="14" r="10" fill="${palette.accent}" opacity="0.24"/>`;
    } else {
      shapes = `<circle cx="28" cy="28" r="21" fill="none" stroke="${palette.accent}" stroke-opacity="0.2" stroke-width="5"/><circle cx="46" cy="46" r="15" fill="${palette.shape}"/>`;
    }
    return `<svg viewBox="0 0 56 56" role="presentation" aria-hidden="true">
      <rect width="56" height="56" fill="${palette.bg}"/>
      ${shapes}
      <text x="28" y="33.5" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="18" font-weight="700" letter-spacing="-0.03em" fill="${palette.ink}">${escapeHtml(initials)}</text>
    </svg>`;
  }

  function buildDataset() {
    const builders = [];
    // Curated level pattern so top rows display vivid emerald, sky, cyan, and slate ribbons
    const initialLevels = [5, 5, 4, 4, 3, 5, 2, 4, 5, 3, 4, 2, 5, 4, 3, 5, 2, 4, 3, 5];
    const initialMonthIdx = [1, 1, 1, 0, 1, 2, 1, 2, 1, 3, 0, 1, 2, 1, 4, 1, 3, 2, 0, 1];

    for (let i = 0; i < 64; i++) {
      const rand = mulberry32(20261001 + i * 7919);
      const firstName = capitalize(FIRST_NAMES[i]);
      const lastName = LAST_NAMES[i];
      const name = `${firstName} ${lastName}`;
      const handleBase = `${firstName.toLowerCase()}_${lastName.toLowerCase().replace(/[^a-z]/g, "")}`;
      const handle = i % 5 === 0 ? `${firstName.toLowerCase()}${lastName.toLowerCase().slice(0, 4)}` : handleBase;

      const arch = ARCHETYPES[i % ARCHETYPES.length];
      const level = i < initialLevels.length ? initialLevels[i] : [2, 3, 4, 5][Math.floor(rand() * 4)];
      const monthObj = i < initialMonthIdx.length ? MONTHS[initialMonthIdx[i]] : MONTHS[Math.floor(rand() * MONTHS.length)];
      const location = LOCATIONS[(i * 3 + Math.floor(rand() * 5)) % LOCATIONS.length];

      const followers = Math.round(rand() * (level === 5 ? 9 : level === 4 ? 8 : level === 3 ? 5 : 3));
      const following = Math.round(rand() * 21);
      const trendingScore = Math.round((64 - i) * 18 + level * 45 + rand() * 90);

      const extraTags = [
        ["Design", "Indie"],
        ["Remote", "Bootstrap"],
        ["Product", "Systems"],
        ["Launch", "Community"],
      ][i % 4];
      const tags = [...new Set([...arch.tags, ...extraTags])];

      const bio = `${arch.bioLead} ${arch.bioTail}`;

      // Deterministic 16-week (112 days) heatmap
      const heatmap = [];
      let totalLogs = 0;
      let peakDay = 0;
      const density = 0.07 + level * 0.03;
      for (let d = 0; d < 112; d++) {
        const roll = rand();
        let intensity = 0;
        let count = 0;
        if (roll < density) {
          const mag = rand();
          if (mag > 0.85) {
            intensity = 4;
            count = 5 + Math.floor(rand() * 3);
          } else if (mag > 0.6) {
            intensity = 3;
            count = 3 + Math.floor(rand() * 2);
          } else if (mag > 0.3) {
            intensity = 2;
            count = 2;
          } else {
            intensity = 1;
            count = 1;
          }
        }
        heatmap.push(intensity);
        totalLogs += count;
        if (count > peakDay) peakDay = count;
      }

      const pageViews = Math.round(6 + followers * 2 + rand() * 28);
      const impressions = Math.round(pageViews * (1 + rand() * 0.6));
      const experiences = Math.floor(rand() * 3);
      const reachedOut = Math.floor(rand() * 4);

      const postDates = ["2d ago", "1w ago", "3w ago"];
      const posts = arch.postTemplates.map((tpl, idx) => ({
        id: `${handle}-post-${idx + 1}`,
        date: postDates[idx],
        tag: tpl.tag,
        body: tpl.body,
        milestone: tpl.milestone,
        likes: Math.round(12 + level * 7 + rand() * 45),
      }));

      builders.push({
        id: i + 1,
        firstName,
        lastName,
        name,
        handle,
        role: arch.role,
        bio,
        linkTerms: arch.linkTerms,
        joinedKey: monthObj.key,
        joinedShort: monthObj.short,
        joinedLabel: monthObj.label,
        level,
        levelName: LEVEL_META[level].name,
        levelRibbon: LEVEL_META[level].ribbon,
        following,
        followers,
        trendingScore,
        location,
        timezone: ["UTC+0", "UTC-5", "UTC+1", "UTC+5:30", "UTC+9", "UTC-8"][i % 6],
        availability: ["Open to co-founder chats", "2 mentor slots / month", "Open to advisory & swaps", "Shipping heads-down"][i % 4],
        languages: ["English", "English, Spanish", "English, German", "English, Japanese", "English, French", "English, Hindi"][i % 6],
        tags,
        lookingFor: arch.lookingFor,
        work: arch.work,
        stack: arch.stack,
        stats: {
          pageViews,
          impressions,
          experiences,
          reachedOut,
        },
        heatmap,
        heatmapTotal: totalLogs,
        heatmapPeak: peakDay,
        posts,
        avatarPaletteIdx: i % AVATAR_PALETTES.length,
        avatarPattern: i % 4,
      });
    }

    return builders;
  }

  const BUILDERS = buildDataset();
  const BUILDER_BY_HANDLE = new Map(BUILDERS.map((b) => [b.handle, b]));

  const DEFAULT_STATE = {
    query: "",
    levels: [],
    joinedMonth: "",
    sort: "trending",
    view: "cards",
  };

  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = JSON.parse(raw);
      return {
        query: typeof parsed.query === "string" ? parsed.query : "",
        levels: Array.isArray(parsed.levels)
          ? parsed.levels.map(Number).filter((lvl) => lvl >= 2 && lvl <= 5)
          : [],
        joinedMonth: typeof parsed.joinedMonth === "string" ? parsed.joinedMonth : "",
        sort: ["trending", "followers", "newest", "name"].includes(parsed.sort)
          ? parsed.sort
          : "trending",
        view: parsed.view === "feed" ? "feed" : "cards",
      };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function savePersistedState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in private browsing
    }
  }

  function loadSavedHandles() {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveSavedHandles(set) {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify([...set]));
    } catch {
      // Ignore storage errors
    }
  }

  const state = loadPersistedState();
  const savedHandles = loadSavedHandles();
  const likedPosts = new Set();
  let visibleCount = PAGE_SIZE;
  let activeProfileTab = "builder";
  let activeProfileSubtab = "overview";
  let authMode = "login";

  // DOM References
  const directoryView = document.getElementById("directory-view");
  const profileView = document.getElementById("profile-view");
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("builder-search");
  const searchClearBtn = document.getElementById("search-clear-btn");
  const filtersToggleBtn = document.getElementById("filters-toggle-btn");
  const filtersPanel = document.getElementById("filters-panel");
  const filtersCloseBtn = document.getElementById("filters-close-btn");
  const filtersResetBtn = document.getElementById("filters-reset-btn");
  const filtersApplyBtn = document.getElementById("filters-apply-btn");
  const filterCountBadge = document.getElementById("filter-count-badge");
  const joinedMonthSelect = document.getElementById("joined-month-select");
  const sortSelect = document.getElementById("sort-select");
  const viewFeedBtn = document.getElementById("view-feed-btn");
  const viewCardsBtn = document.getElementById("view-cards-btn");
  const countTotalEl = document.getElementById("count-total");
  const countRangeEl = document.getElementById("count-range");
  const activeFilterChipsEl = document.getElementById("active-filter-chips");
  const buildersGrid = document.getElementById("builders-grid");
  const emptyStateEl = document.getElementById("empty-state");
  const emptyClearBtn = document.getElementById("empty-clear-btn");
  const loadMoreWrap = document.getElementById("load-more-wrap");
  const loadMoreBtn = document.getElementById("load-more-btn");
  const toastRegion = document.getElementById("toast-region");

  // Modal references
  const authDialog = document.getElementById("auth-dialog");
  const authDialogTitle = document.getElementById("auth-dialog-title");
  const authDialogDesc = document.getElementById("auth-dialog-desc");
  const authHandleField = document.getElementById("auth-handle-field");
  const authHandleInput = document.getElementById("auth-handle-input");
  const authEmailInput = document.getElementById("auth-email-input");
  const authSubmitBtn = document.getElementById("auth-submit-btn");
  const authCancelBtn = document.getElementById("auth-cancel-btn");
  const authSwitchPrompt = document.getElementById("auth-switch-prompt");
  const authSwitchBtn = document.getElementById("auth-switch-btn");
  const authDemoForm = document.getElementById("auth-demo-form");
  const openLoginBtn = document.getElementById("open-login-btn");
  const openSignupBtn = document.getElementById("open-signup-btn");

  const infoDialog = document.getElementById("info-dialog");
  const infoDialogTitle = document.getElementById("info-dialog-title");
  const infoDialogDesc = document.getElementById("info-dialog-desc");

  function showToast(message) {
    const item = document.createElement("div");
    item.className = "toast-item";
    item.textContent = message;
    toastRegion.appendChild(item);
    window.setTimeout(() => {
      item.remove();
    }, 3200);
  }

  function populateJoinedMonths() {
    MONTHS.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m.key;
      opt.textContent = m.label;
      joinedMonthSelect.appendChild(opt);
    });
  }

  function syncToolbarFromState() {
    searchInput.value = state.query;
    searchClearBtn.hidden = state.query.trim().length === 0;
    sortSelect.value = state.sort;
    joinedMonthSelect.value = state.joinedMonth;

    const checkboxes = filtersPanel.querySelectorAll('input[name="level"]');
    checkboxes.forEach((cb) => {
      cb.checked = state.levels.includes(Number(cb.value));
    });

    const activeFilterCount = state.levels.length + (state.joinedMonth ? 1 : 0);
    filterCountBadge.textContent = String(activeFilterCount);
    filterCountBadge.hidden = activeFilterCount === 0;
    filtersToggleBtn.classList.toggle("has-filters", activeFilterCount > 0);

    const isFeed = state.view === "feed";
    buildersGrid.dataset.view = state.view;
    viewFeedBtn.classList.toggle("is-active", isFeed);
    viewFeedBtn.setAttribute("aria-pressed", String(isFeed));
    viewCardsBtn.classList.toggle("is-active", !isFeed);
    viewCardsBtn.setAttribute("aria-pressed", String(!isFeed));
  }

  function getFilteredBuilders() {
    const q = state.query.trim().toLowerCase();
    const filtered = BUILDERS.filter((b) => {
      if (state.levels.length > 0 && !state.levels.includes(b.level)) {
        return false;
      }
      if (state.joinedMonth && b.joinedKey !== state.joinedMonth) {
        return false;
      }
      if (q) {
        const haystack = [
          b.name,
          b.handle,
          `@${b.handle}`,
          b.bio,
          b.role,
          b.location,
          b.levelName,
          `lvl ${b.level}`,
          ...b.tags,
          ...b.lookingFor.map((item) => `${item.title} ${item.tag}`),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...filtered];
    if (state.sort === "followers") {
      sorted.sort((a, b) => b.followers - a.followers || a.name.localeCompare(b.name));
    } else if (state.sort === "newest") {
      sorted.sort((a, b) => b.joinedKey.localeCompare(a.joinedKey) || b.trendingScore - a.trendingScore);
    } else if (state.sort === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => b.trendingScore - a.trendingScore);
    }

    return sorted;
  }

  function renderActiveFilterChips() {
    const chips = [];
    if (state.query.trim()) {
      chips.push({ type: "query", label: `Search: "${state.query.trim()}"` });
    }
    state.levels.forEach((lvl) => {
      chips.push({ type: "level", value: lvl, label: `LVL ${lvl} · ${LEVEL_META[lvl].name}` });
    });
    if (state.joinedMonth) {
      const m = MONTHS.find((item) => item.key === state.joinedMonth);
      chips.push({ type: "month", label: `Joined ${m ? m.label : state.joinedMonth}` });
    }

    if (chips.length === 0) {
      activeFilterChipsEl.hidden = true;
      activeFilterChipsEl.innerHTML = "";
      return;
    }

    activeFilterChipsEl.hidden = false;
    activeFilterChipsEl.innerHTML = chips
      .map(
        (c) => `<button type="button" class="filter-chip-btn" data-remove-type="${escapeHtml(c.type)}" data-remove-val="${escapeHtml(c.value ?? "")}" aria-label="Remove filter ${escapeHtml(c.label)}">
          <span>${escapeHtml(c.label)}</span>
          <span aria-hidden="true">&times;</span>
        </button>`
      )
      .join("");
  }

  function renderCardHtml(builder) {
    const feedTags = builder.tags
      .slice(0, 4)
      .map((tag) => `<span class="feed-tag-chip">${escapeHtml(tag)}</span>`)
      .join("");

    return `<a class="builder-card" href="#/builder/${encodeURIComponent(builder.handle)}" aria-label="${escapeHtml(builder.name)}, @${escapeHtml(builder.handle)}, Level ${builder.level} ${escapeHtml(builder.levelName)}">
      <div class="level-ribbon level-${builder.level}" aria-hidden="true">
        <span class="level-ribbon-lvl">LVL ${builder.level}</span>
        <span class="level-ribbon-name">${escapeHtml(builder.levelRibbon)}</span>
      </div>
      <div class="card-main">
        <div class="card-joined">JOINED ${escapeHtml(builder.joinedShort)}</div>
        <div class="card-identity">
          <div class="builder-avatar">${generateAvatarSvg(builder)}</div>
          <div class="card-identity-text">
            <h2 class="card-name">${escapeHtml(builder.name)}</h2>
            <p class="card-handle">@${escapeHtml(builder.handle)}</p>
            <p class="card-bio">${escapeHtml(builder.bio)}</p>
            <div class="card-tags-feed">${feedTags}</div>
          </div>
        </div>
      </div>
      <div class="card-footer">
        <div class="card-stats">
          <span class="card-stat"><span class="card-stat-num">${formatNumber(builder.following)}</span> Following</span>
          <span class="card-stat"><span class="card-stat-num">${formatNumber(builder.followers)}</span> Followers</span>
        </div>
        <span class="card-location-feed">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          ${escapeHtml(builder.location)}
        </span>
      </div>
    </a>`;
  }

  function renderDirectory() {
    syncToolbarFromState();
    renderActiveFilterChips();

    const matches = getFilteredBuilders();
    const total = matches.length;
    const shownCount = Math.min(visibleCount, total);
    const slice = matches.slice(0, shownCount);

    countTotalEl.textContent = `${total} ${total === 1 ? "builder" : "builders"}`;
    countRangeEl.textContent = total === 0 ? " · No matches" : ` · Showing 1–${shownCount}`;

    if (total === 0) {
      buildersGrid.innerHTML = "";
      emptyStateEl.hidden = false;
      loadMoreWrap.hidden = true;
      return;
    }

    emptyStateEl.hidden = true;
    buildersGrid.innerHTML = slice.map(renderCardHtml).join("");

    const remaining = total - shownCount;
    if (remaining > 0) {
      loadMoreWrap.hidden = false;
      const nextBatch = Math.min(PAGE_SIZE, remaining);
      loadMoreBtn.textContent = `Load more (${nextBatch} of ${remaining} remaining)`;
    } else {
      loadMoreWrap.hidden = true;
    }
  }

  function formatBioWithLinks(builder) {
    let html = escapeHtml(builder.bio);
    builder.linkTerms.forEach((term, idx) => {
      const escapedTerm = escapeHtml(term);
      const tagTarget = builder.tags[idx] || term;
      html = html.replace(
        escapedTerm,
        `<a class="profile-bio-link" href="#/" data-filter-tag="${escapeHtml(tagTarget)}">${escapedTerm}</a>`
      );
    });
    return html;
  }

  function renderProfileOverview(builder) {
    const lookingForHtml = builder.lookingFor
      .map(
        (item) => `<li class="looking-for-item">
          <div>
            <div class="looking-for-title">${escapeHtml(item.title)}</div>
            <p class="looking-for-note">${escapeHtml(item.note)}</p>
          </div>
        </li>`
      )
      .join("");

    const heatmapCells = builder.heatmap
      .map((lvl) => `<span class="heatmap-cell" data-level="${lvl}" aria-hidden="true"></span>`)
      .join("");

    const heatmapAria = `Activity heatmap for ${builder.name}: ${builder.heatmapTotal} build updates logged over the last 16 weeks, peaking at ${builder.heatmapPeak} updates in a single day.`;

    return `<div class="profile-overview-grid">
      <div>
        <h2 class="profile-section-heading">What I'm looking for</h2>
        <ul class="looking-for-list">${lookingForHtml}</ul>
        <button type="button" class="btn-contact-full" id="profile-contact-btn" data-builder-name="${escapeHtml(builder.name)}" data-builder-handle="${escapeHtml(builder.handle)}">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          <span>Contact ${escapeHtml(builder.firstName)}</span>
        </button>
      </div>

      <div>
        <div class="profile-stats-grid">
          <div class="metric-card">
            <div class="metric-label">Page views</div>
            <div class="metric-value">${formatNumber(builder.stats.pageViews)}</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Impressions</div>
            <div class="metric-value">${formatNumber(builder.stats.impressions)}</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Experiences</div>
            <div class="metric-value">${builder.stats.experiences}</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">People reached out</div>
            <div class="metric-value">${builder.stats.reachedOut}</div>
          </div>
        </div>

        <div class="heatmap-card">
          <div class="heatmap-header">
            <span class="heatmap-title">Activity</span>
            <span class="heatmap-summary">${builder.heatmapTotal} updates · last 16 weeks</span>
          </div>
          <div class="heatmap-scroll">
            <div class="heatmap-grid" role="img" aria-label="${escapeHtml(heatmapAria)}">
              ${heatmapCells}
            </div>
          </div>
          <div class="heatmap-legend" aria-hidden="true">
            <span>Less</span>
            <span class="heatmap-legend-swatch" style="background: var(--heat-0)"></span>
            <span class="heatmap-legend-swatch" style="background: var(--heat-1)"></span>
            <span class="heatmap-legend-swatch" style="background: var(--heat-2)"></span>
            <span class="heatmap-legend-swatch" style="background: var(--heat-3)"></span>
            <span class="heatmap-legend-swatch" style="background: var(--heat-4)"></span>
            <span>More</span>
          </div>
        </div>
      </div>
    </div>`;
  }

  function renderProfileDetails(builder) {
    return `<div class="profile-panel-grid">
      <div class="detail-card">
        <h2 class="profile-section-heading">Maker details</h2>
        <dl class="detail-kv-list">
          <div class="detail-kv-row"><dt>Primary track</dt><dd>${escapeHtml(builder.role)}</dd></div>
          <div class="detail-kv-row"><dt>Location</dt><dd>${escapeHtml(builder.location)}</dd></div>
          <div class="detail-kv-row"><dt>Time zone</dt><dd>${escapeHtml(builder.timezone)}</dd></div>
          <div class="detail-kv-row"><dt>Languages</dt><dd>${escapeHtml(builder.languages)}</dd></div>
          <div class="detail-kv-row"><dt>Availability</dt><dd>${escapeHtml(builder.availability)}</dd></div>
        </dl>
      </div>
      <div class="detail-card">
        <h2 class="profile-section-heading">Focus areas &amp; tags</h2>
        <div class="stack-chip-list">
          ${builder.tags.map((t) => `<span class="stack-chip">${escapeHtml(t)}</span>`).join("")}
        </div>
        <p class="looking-for-note" style="margin-top: 14px; line-height: 1.6;">
          ${escapeHtml(builder.firstName)} shares public weekly updates and responds to collaboration notes within 48 hours.
        </p>
      </div>
    </div>`;
  }

  function renderProfileWork(builder) {
    return `<div class="work-grid">
      ${builder.work
        .map(
          (proj) => `<article class="work-card">
            <div class="work-card-top">
              <h2 class="work-title">${escapeHtml(proj.name)}</h2>
              <span class="work-status-pill">${escapeHtml(proj.status)}</span>
            </div>
            <p class="work-desc">${escapeHtml(proj.desc)}</p>
            <div class="work-metric">${escapeHtml(proj.metric)}</div>
          </article>`
        )
        .join("")}
    </div>`;
  }

  function renderProfileStack(builder) {
    const entries = Object.entries(builder.stack);
    return `<div class="stack-groups">
      ${entries
        .map(
          ([group, items]) => `<div class="detail-card">
            <h2 class="profile-section-heading">${escapeHtml(group)}</h2>
            <div class="stack-chip-list">
              ${items.map((tech) => `<span class="stack-chip">${escapeHtml(tech)}</span>`).join("")}
            </div>
          </div>`
        )
        .join("")}
    </div>`;
  }

  function renderProfilePosts(builder) {
    return `<div class="posts-list">
      ${builder.posts
        .map((post) => {
          const isLiked = likedPosts.has(post.id);
          const displayLikes = post.likes + (isLiked ? 1 : 0);
          return `<article class="post-card">
            <div class="post-meta-row">
              <div class="post-author-row">
                <div class="post-avatar-sm">${generateAvatarSvg(builder)}</div>
                <div>
                  <div class="post-author-name">${escapeHtml(builder.name)}</div>
                  <div class="post-date">@${escapeHtml(builder.handle)} · ${escapeHtml(post.date)}</div>
                </div>
              </div>
              <span class="post-tag">${escapeHtml(post.tag)}</span>
            </div>
            <p class="post-body">${escapeHtml(post.body)}</p>
            <div class="post-actions">
              <span class="post-milestone">${escapeHtml(post.milestone)}</span>
              <button type="button" class="post-like-btn ${isLiked ? "is-liked" : ""}" data-like-post="${escapeHtml(post.id)}" aria-pressed="${isLiked}" aria-label="Upvote post, ${displayLikes} upvotes">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="${isLiked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 19V5"/>
                  <polyline points="5 12 12 5 19 12"/>
                </svg>
                <span>${displayLikes}</span>
              </button>
            </div>
          </article>`;
        })
        .join("")}
    </div>`;
  }

  function renderProfileView(builder) {
    const isSaved = savedHandles.has(builder.handle);
    let subContent = "";
    if (activeProfileTab === "posts") {
      subContent = renderProfilePosts(builder);
    } else if (activeProfileSubtab === "details") {
      subContent = renderProfileDetails(builder);
    } else if (activeProfileSubtab === "work") {
      subContent = renderProfileWork(builder);
    } else if (activeProfileSubtab === "stack") {
      subContent = renderProfileStack(builder);
    } else {
      subContent = renderProfileOverview(builder);
    }

    profileView.innerHTML = `
      <div class="profile-topbar">
        <a class="btn-back" href="#/" id="profile-back-btn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          <span>Back</span>
        </a>

        <div class="profile-primary-tabs" role="tablist" aria-label="Profile sections">
          <button type="button" role="tab" class="primary-tab-btn ${activeProfileTab === "builder" ? "is-active" : ""}" aria-selected="${activeProfileTab === "builder"}" data-profile-tab="builder">
            <span>Builder</span>
          </button>
          <button type="button" role="tab" class="primary-tab-btn ${activeProfileTab === "posts" ? "is-active" : ""}" aria-selected="${activeProfileTab === "posts"}" data-profile-tab="posts">
            <span>Posts</span>
            <span class="tab-count-badge">${builder.posts.length}</span>
          </button>
        </div>
      </div>

      ${
        activeProfileTab === "builder"
          ? `<div class="profile-subtabs" role="tablist" aria-label="Builder profile subsections">
              ${["overview", "details", "work", "stack"]
                .map(
                  (sub) => `<button type="button" role="tab" class="subtab-pill ${activeProfileSubtab === sub ? "is-active" : ""}" aria-selected="${activeProfileSubtab === sub}" data-profile-subtab="${sub}">${capitalize(sub)}</button>`
                )
                .join("")}
            </div>`
          : ""
      }

      <div class="profile-hero">
        <div class="profile-avatar-lg">${generateAvatarSvg(builder)}</div>
        <div class="profile-hero-body">
          <div class="profile-name-row">
            <h1 class="profile-name">${escapeHtml(builder.name)}</h1>
            <div class="profile-icon-actions">
              <button type="button" class="profile-icon-btn ${isSaved ? "is-saved" : ""}" id="profile-save-btn" data-save-handle="${escapeHtml(builder.handle)}" aria-pressed="${isSaved}" aria-label="${isSaved ? "Remove builder bookmark" : "Bookmark builder"}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
              </button>
              <button type="button" class="profile-icon-btn" id="profile-copy-btn" data-copy-handle="${escapeHtml(builder.handle)}" aria-label="Copy profile link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                </svg>
              </button>
            </div>
          </div>

          <div class="profile-handle-row">
            <span class="profile-handle">@${escapeHtml(builder.handle)}</span>
            <span class="profile-level-pill level-${builder.level}">LVL ${builder.level} · ${escapeHtml(builder.levelName)}</span>
          </div>

          <p class="profile-bio">${formatBioWithLinks(builder)}</p>

          <div class="profile-joined-line">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <span>Joined ${escapeHtml(builder.joinedLabel)}</span>
          </div>

          <div class="profile-meta-row">
            <div class="profile-follow-stats">
              <span class="profile-stat-item"><strong>${formatNumber(builder.following)}</strong>Following</span>
              <span class="profile-stat-item"><strong>${formatNumber(builder.followers)}</strong>Followers</span>
            </div>

            <span class="profile-location-pill">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              ${escapeHtml(builder.location)}
            </span>

            <button type="button" class="profile-social-btn" data-social-handle="${escapeHtml(builder.handle)}" aria-label="View social handle @${escapeHtml(builder.handle)}">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 4l11.7 16h4.3L8.3 4H4z"/>
                <path d="M4 20l6.6-6.6"/>
                <path d="M20 4l-6.6 6.6"/>
              </svg>
              <span>@${escapeHtml(builder.handle)}</span>
            </button>
          </div>
        </div>
      </div>

      <hr class="profile-divider">

      ${subContent}
    `;
  }

  let currentProfileHandle = null;

  function syncRoute() {
    const hash = window.location.hash || "#/";
    const builderMatch = hash.match(/^#\/builder\/([^/?#]+)/);
    const infoMatch = hash.match(/^#\/info\/([^/?#]+)/);

    if (builderMatch) {
      const handle = decodeURIComponent(builderMatch[1]);
      const builder = BUILDER_BY_HANDLE.get(handle);
      if (builder) {
        if (currentProfileHandle !== handle) {
          activeProfileTab = "builder";
          activeProfileSubtab = "overview";
          currentProfileHandle = handle;
        }
        closeFiltersPanel();
        directoryView.hidden = true;
        profileView.hidden = false;
        renderProfileView(builder);
        document.title = `${builder.name} (@${builder.handle}) — Builder Directory`;
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
    }

    if (infoMatch) {
      const topicKey = decodeURIComponent(infoMatch[1]);
      const topic = INFO_TOPICS[topicKey];
      if (topic) {
        infoDialogTitle.textContent = topic.title;
        infoDialogDesc.textContent = topic.body;
        if (!infoDialog.open) {
          infoDialog.showModal();
        }
      }
    }

    currentProfileHandle = null;
    profileView.hidden = true;
    directoryView.hidden = false;
    document.title = "Builder Directory — Discover Independent Makers & Co-Founders";
    renderDirectory();
  }

  // Filters Popover Helpers
  function openFiltersPanel() {
    filtersPanel.hidden = false;
    filtersToggleBtn.setAttribute("aria-expanded", "true");
  }

  function closeFiltersPanel() {
    filtersPanel.hidden = true;
    filtersToggleBtn.setAttribute("aria-expanded", "false");
  }

  function toggleFiltersPanel() {
    if (filtersPanel.hidden) {
      openFiltersPanel();
    } else {
      closeFiltersPanel();
    }
  }

  // Auth Dialog Helpers
  function openAuthDialog(mode) {
    authMode = mode === "signup" ? "signup" : "login";
    if (authMode === "signup") {
      authDialogTitle.textContent = "Start free on Builder Directory";
      authDialogDesc.textContent =
        "Claim your maker handle, showcase shipped projects, and track weekly momentum. Local demo dialog—no account is created.";
      authHandleField.hidden = false;
      authSubmitBtn.textContent = "Create profile (demo)";
      authSwitchPrompt.textContent = "Already have a builder card?";
      authSwitchBtn.textContent = "Log in";
    } else {
      authDialogTitle.textContent = "Log in to Builder Directory";
      authDialogDesc.textContent =
        "Sign in to bookmark builders, customize your maker card, and publish weekly progress logs. Local demo dialog—no real authentication.";
      authHandleField.hidden = true;
      authSubmitBtn.textContent = "Continue (demo)";
      authSwitchPrompt.textContent = "New to Builder Directory?";
      authSwitchBtn.textContent = "Start free";
    }
    if (!authDialog.open) {
      authDialog.showModal();
    }
    (authMode === "signup" ? authHandleInput : authEmailInput).focus();
  }

  // Progressive enhancement fallback for closedby="any" on browsers without native support
  function attachDialogLightDismissFallback() {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e, dialog)) {
          dialog.close();
        }
      });
    });
  }

  function bindEvents() {
    // Search form & live filtering
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.query = searchInput.value;
      visibleCount = PAGE_SIZE;
      savePersistedState(state);
      renderDirectory();
      closeFiltersPanel();
    });

    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      visibleCount = PAGE_SIZE;
      savePersistedState(state);
      renderDirectory();
    });

    searchClearBtn.addEventListener("click", () => {
      state.query = "";
      visibleCount = PAGE_SIZE;
      savePersistedState(state);
      renderDirectory();
      searchInput.focus();
    });

    // Filters popover
    filtersToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFiltersPanel();
    });

    filtersCloseBtn.addEventListener("click", () => {
      closeFiltersPanel();
      filtersToggleBtn.focus();
    });

    filtersApplyBtn.addEventListener("click", () => {
      const selectedLevels = [...filtersPanel.querySelectorAll('input[name="level"]:checked')].map((el) =>
        Number(el.value)
      );
      state.levels = selectedLevels;
      state.joinedMonth = joinedMonthSelect.value;
      visibleCount = PAGE_SIZE;
      savePersistedState(state);
      renderDirectory();
      closeFiltersPanel();
      showToast("Filters updated");
    });

    filtersResetBtn.addEventListener("click", () => {
      state.levels = [];
      state.joinedMonth = "";
      visibleCount = PAGE_SIZE;
      savePersistedState(state);
      renderDirectory();
      closeFiltersPanel();
      showToast("Filters cleared");
    });

    document.addEventListener("click", (e) => {
      if (!filtersPanel.hidden && !filtersPanel.contains(e.target) && !filtersToggleBtn.contains(e.target)) {
        closeFiltersPanel();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !filtersPanel.hidden) {
        closeFiltersPanel();
        filtersToggleBtn.focus();
      }
    });

    // Active filter chip removal
    activeFilterChipsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-chip-btn");
      if (!btn) return;
      const type = btn.dataset.removeType;
      if (type === "query") {
        state.query = "";
      } else if (type === "level") {
        const val = Number(btn.dataset.removeVal);
        state.levels = state.levels.filter((lvl) => lvl !== val);
      } else if (type === "month") {
        state.joinedMonth = "";
      }
      visibleCount = PAGE_SIZE;
      savePersistedState(state);
      renderDirectory();
    });

    emptyClearBtn.addEventListener("click", () => {
      state.query = "";
      state.levels = [];
      state.joinedMonth = "";
      visibleCount = PAGE_SIZE;
      savePersistedState(state);
      renderDirectory();
    });

    // Sort select
    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      visibleCount = PAGE_SIZE;
      savePersistedState(state);
      renderDirectory();
    });

    // View mode toggle
    [viewFeedBtn, viewCardsBtn].forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view === "feed" ? "feed" : "cards";
        savePersistedState(state);
        syncToolbarFromState();
      });
    });

    // Load more
    loadMoreBtn.addEventListener("click", () => {
      visibleCount += PAGE_SIZE;
      renderDirectory();
    });

    // Profile delegated interactions
    profileView.addEventListener("click", (e) => {
      const tabBtn = e.target.closest("[data-profile-tab]");
      if (tabBtn && currentProfileHandle) {
        activeProfileTab = tabBtn.dataset.profileTab;
        renderProfileView(BUILDER_BY_HANDLE.get(currentProfileHandle));
        return;
      }

      const subtabBtn = e.target.closest("[data-profile-subtab]");
      if (subtabBtn && currentProfileHandle) {
        activeProfileSubtab = subtabBtn.dataset.profileSubtab;
        renderProfileView(BUILDER_BY_HANDLE.get(currentProfileHandle));
        return;
      }

      const contactBtn = e.target.closest("#profile-contact-btn");
      if (contactBtn) {
        const name = contactBtn.dataset.builderName;
        const handle = contactBtn.dataset.builderHandle;
        showToast(`Demo intro request sent to ${name} (@${handle})`);
        return;
      }

      const saveBtn = e.target.closest("#profile-save-btn");
      if (saveBtn && currentProfileHandle) {
        const handle = saveBtn.dataset.saveHandle;
        if (savedHandles.has(handle)) {
          savedHandles.delete(handle);
          showToast(`Removed @${handle} from bookmarks`);
        } else {
          savedHandles.add(handle);
          showToast(`Bookmarked @${handle}`);
        }
        saveSavedHandles(savedHandles);
        renderProfileView(BUILDER_BY_HANDLE.get(currentProfileHandle));
        return;
      }

      const copyBtn = e.target.closest("#profile-copy-btn");
      if (copyBtn) {
        const handle = copyBtn.dataset.copyHandle;
        const localUrl = `#/builder/${handle}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(localUrl).catch(() => {});
        }
        showToast(`Copied profile route ${localUrl}`);
        return;
      }

      const socialBtn = e.target.closest("[data-social-handle]");
      if (socialBtn) {
        showToast(`Social preview for @${socialBtn.dataset.socialHandle} (local demo)`);
        return;
      }

      const likeBtn = e.target.closest("[data-like-post]");
      if (likeBtn && currentProfileHandle) {
        const postId = likeBtn.dataset.likePost;
        if (likedPosts.has(postId)) {
          likedPosts.delete(postId);
        } else {
          likedPosts.add(postId);
        }
        renderProfileView(BUILDER_BY_HANDLE.get(currentProfileHandle));
        return;
      }

      const tagLink = e.target.closest("[data-filter-tag]");
      if (tagLink) {
        e.preventDefault();
        state.query = tagLink.dataset.filterTag;
        visibleCount = PAGE_SIZE;
        savePersistedState(state);
        window.location.hash = "#/";
      }
    });

    // Header auth modal triggers
    openLoginBtn.addEventListener("click", () => openAuthDialog("login"));
    openSignupBtn.addEventListener("click", () => openAuthDialog("signup"));
    authSwitchBtn.addEventListener("click", () => {
      openAuthDialog(authMode === "login" ? "signup" : "login");
    });
    authCancelBtn.addEventListener("click", () => {
      authDialog.close("cancel");
    });

    authDemoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = authEmailInput.value.trim();
      const handle = authHandleInput.value.trim();
      if (authMode === "signup") {
        showToast(handle ? `Demo profile @${handle} ready!` : "Demo profile preview started!");
      } else {
        showToast(email ? `Signed in as ${email} (demo)` : "Signed in to demo session");
      }
      authDemoForm.reset();
      authDialog.close("submitted");
    });

    authDialog.addEventListener("close", () => {
      authDialog.returnValue = "";
    });

    infoDialog.addEventListener("close", () => {
      infoDialog.returnValue = "";
      if (window.location.hash.startsWith("#/info/")) {
        history.replaceState(null, "", "#/");
      }
    });

    // Footer social demo buttons
    document.querySelectorAll("[data-footer-toast]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showToast(btn.dataset.footerToast);
      });
    });

    window.addEventListener("hashchange", syncRoute);
  }

  function init() {
    populateJoinedMonths();
    attachDialogLightDismissFallback();
    bindEvents();
    syncRoute();
  }

  init();
})();
