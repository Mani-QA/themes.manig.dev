(function () {
  "use strict";

  const REGISTRY_TOTAL_DISPLAY = "48,210";

  const APP_TABS = [
    { id: "claude-code", label: "Claude Code", caption: "Run in Terminal" },
    { id: "cursor", label: "Cursor", caption: "Add to .cursor/mcp.json" },
    { id: "claude-desktop", label: "Claude Desktop", caption: "Add to claude_desktop_config.json" },
    { id: "vs-code", label: "VS Code", caption: "Add to .vscode/mcp.json" },
    { id: "codex", label: "Codex", caption: "Add to config.toml" },
    { id: "windsurf", label: "Windsurf", caption: "Add to mcp_config.json" },
  ];

  const GLYPHS = {
    quill: (c) => `<path d="M19 5c-4.5.5-8.5 3-11.2 7.2L6 18l5.8-1.8C16 13.5 18.5 9.5 19 5Z" stroke="${c}" stroke-width="1.9" stroke-linejoin="round"/><path d="M6 18l4.5-4.5" stroke="${c}" stroke-width="1.9" stroke-linecap="round"/>`,
    ledger: (c) => `<rect x="4.5" y="5" width="15" height="4.2" rx="1.6" stroke="${c}" stroke-width="1.9"/><rect x="4.5" y="10" width="15" height="4.2" rx="1.6" stroke="${c}" stroke-width="1.9"/><rect x="4.5" y="15" width="15" height="4.2" rx="1.6" stroke="${c}" stroke-width="1.9"/>`,
    relay: (c) => `<path d="M5 7.5A2.5 2.5 0 0 1 7.5 5h9A2.5 2.5 0 0 1 19 7.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 3v-3H7.5A2.5 2.5 0 0 1 5 13.5v-6Z" stroke="${c}" stroke-width="1.9" stroke-linejoin="round"/><circle cx="9.5" cy="10.5" r="1" fill="${c}"/><circle cx="12" cy="10.5" r="1" fill="${c}"/><circle cx="14.5" cy="10.5" r="1" fill="${c}"/>`,
    vector: (c) => `<rect x="5" y="5" width="5.5" height="5.5" rx="1.4" stroke="${c}" stroke-width="1.9"/><rect x="13.5" y="13.5" width="5.5" height="5.5" rx="1.4" stroke="${c}" stroke-width="1.9"/><path d="M10.5 7.75h3.5a2 2 0 0 1 2 2v3.75" stroke="${c}" stroke-width="1.9" stroke-linecap="round"/>`,
    track: (c) => `<circle cx="7" cy="7" r="2.2" stroke="${c}" stroke-width="1.9"/><circle cx="17" cy="12" r="2.2" stroke="${c}" stroke-width="1.9"/><circle cx="7" cy="17" r="2.2" stroke="${c}" stroke-width="1.9"/><path d="M9.1 7.9l5.8 3.2M14.9 12.9l-5.8 3.2" stroke="${c}" stroke-width="1.9" stroke-linecap="round"/>`,
    mint: (c) => `<circle cx="12" cy="12" r="7.2" stroke="${c}" stroke-width="1.9"/><path d="M9.2 12.2l2 2 4-4.2" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
    forge: (c) => `<circle cx="7.5" cy="6.5" r="2" stroke="${c}" stroke-width="1.9"/><circle cx="16.5" cy="6.5" r="2" stroke="${c}" stroke-width="1.9"/><circle cx="12" cy="17.5" r="2" stroke="${c}" stroke-width="1.9"/><path d="M7.5 8.5v2a3 3 0 0 0 3 3h3a3 3 0 0 0 3-3v-2M12 13.5v2" stroke="${c}" stroke-width="1.9" stroke-linecap="round"/>`,
    pulse: (c) => `<path d="M3.5 12h3.5l2.1-5.2 3.4 10.4 2.4-5.2h5.6" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
    atlas: (c) => `<path d="M5 6.5A2.5 2.5 0 0 1 7.5 4H12v15.5H7.5A2.5 2.5 0 0 0 5 21V6.5ZM19 6.5A2.5 2.5 0 0 0 16.5 4H12v15.5h4.5A2.5 2.5 0 0 1 19 21V6.5Z" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/>`,
    mail: (c) => `<rect x="4" y="6" width="16" height="12" rx="2.2" stroke="${c}" stroke-width="1.9"/><path d="M5 7.5l7 5.2 7-5.2" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
    vault: (c) => `<rect x="5" y="10" width="14" height="9.5" rx="2.2" stroke="${c}" stroke-width="1.9"/><path d="M8.5 10V7.8a3.5 3.5 0 0 1 7 0V10" stroke="${c}" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="14.7" r="1.3" fill="${c}"/>`,
    calendar: (c) => `<rect x="4.5" y="6" width="15" height="13.5" rx="2.2" stroke="${c}" stroke-width="1.9"/><path d="M4.5 10.5h15M8.5 4.2v3.2M15.5 4.2v3.2" stroke="${c}" stroke-width="1.9" stroke-linecap="round"/>`,
    folder: (c) => `<path d="M4.5 7.5a2 2 0 0 1 2-2h3.6l1.7 2h5.7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-9Z" stroke="${c}" stroke-width="1.9" stroke-linejoin="round"/>`,
    harbor: (c) => `<path d="M5 16.5l7-11 7 11H5Z" stroke="${c}" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 11v2.5" stroke="${c}" stroke-width="1.9" stroke-linecap="round"/>`,
    slate: (c) => `<ellipse cx="12" cy="7" rx="6.5" ry="2.6" stroke="${c}" stroke-width="1.9"/><path d="M5.5 7v10c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6V7" stroke="${c}" stroke-width="1.9"/><path d="M5.5 12c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6" stroke="${c}" stroke-width="1.9"/>`,
    metric: (c) => `<path d="M6 18v-5M12 18V7M18 18v-8" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`,
    browser: (c) => `<rect x="4" y="5.5" width="16" height="13" rx="2.2" stroke="${c}" stroke-width="1.9"/><path d="M4 9.5h16" stroke="${c}" stroke-width="1.9"/><circle cx="7.2" cy="7.5" r="0.8" fill="${c}"/><circle cx="9.8" cy="7.5" r="0.8" fill="${c}"/>`,
    desk: (c) => `<path d="M6 13v-1a6 6 0 1 1 12 0v1" stroke="${c}" stroke-width="1.9" stroke-linecap="round"/><rect x="4.5" y="13" width="3.5" height="5" rx="1.2" stroke="${c}" stroke-width="1.8"/><rect x="16" y="13" width="3.5" height="5" rx="1.2" stroke="${c}" stroke-width="1.8"/>`,
    clock: (c) => `<circle cx="12" cy="12" r="7.2" stroke="${c}" stroke-width="1.9"/><path d="M12 8v4.3l2.8 1.7" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
    parcel: (c) => `<path d="M12 4.5l7 3.8v7.4l-7 3.8-7-3.8V8.3l7-3.8Z" stroke="${c}" stroke-width="1.9" stroke-linejoin="round"/><path d="M5 8.3l7 3.8 7-3.8M12 12.1v7.4" stroke="${c}" stroke-width="1.9" stroke-linejoin="round"/>`,
    lint: (c) => `<path d="M8.5 8L4.5 12l4 4M15.5 8l4 4-4 4M13.2 6.5l-2.4 11" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
    archive: (c) => `<rect x="4.5" y="5.5" width="15" height="3.8" rx="1.3" stroke="${c}" stroke-width="1.9"/><path d="M6 9.3v7.5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9.3M10 13h4" stroke="${c}" stroke-width="1.9" stroke-linecap="round"/>`,
    probe: (c) => `<circle cx="12" cy="12" r="2.2" fill="${c}"/><path d="M7.5 16.5a6.4 6.4 0 0 1 0-9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.8 19.2a10.2 10.2 0 0 1 0-14.4M19.2 4.8a10.2 10.2 0 0 1 0 14.4" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`,
    timber: (c) => `<path d="M5.5 7h13M5.5 12h9.5M5.5 17h11.5" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`,
  };

  const SERVERS = [
    {
      slug: "quillbase",
      name: "Quillbase",
      publisher: "dev.quillbase",
      verified: true,
      popular: true,
      mode: "remote",
      auth: "sign-in",
      toolCount: 14,
      version: "v2.4.1",
      updatedAt: "Nov 18, 2026",
      endpoint: "mcp.quillbase.example/v1",
      color: "#e0531f",
      glyph: "quill",
      description: "Search collaborative docs, create structured wiki pages, and update team notes.",
      intro: "Quillbase connects your AI workspace directly to team knowledge bases, engineering RFCs, and meeting journals. Assistants can search by semantic context, read nested blocks, and draft clean Markdown updates with workspace-scoped sign-in.",
      tools: [
        { name: "search_pages", description: "Full-text and tag-filtered search across workspace documents and folders." },
        { name: "get_page_blocks", description: "Fetch structured headings, callouts, and tables for a given page ID." },
        { name: "create_draft_page", description: "Create a new document draft inside a chosen team collection." },
        { name: "append_note_entry", description: "Append timestamped summaries or action items to an existing page." },
        { name: "list_recent_edits", description: "Return recently modified documents with author and revision metadata." },
      ],
      faqs: [
        { q: "Does Quillbase modify published pages automatically?", a: "Write tools respect your workspace permissions. By default, assistants create drafts or request confirmation before editing shared documents." },
        { q: "How does authentication work for teams?", a: "Quillbase uses browser-based OAuth sign-in scoped to the spaces you select when connecting your AI app." },
        { q: "Can I limit access to a single documentation folder?", a: "Yes. During sign-in you can grant read or write access to individual collections instead of the full workspace." },
      ],
    },
    {
      slug: "ledgerdb",
      name: "LedgerDB",
      publisher: "io.ledgerdb",
      verified: true,
      popular: true,
      mode: "local",
      auth: "key",
      toolCount: 12,
      version: "v1.9.0",
      updatedAt: "Nov 22, 2026",
      endpoint: "local.ledgerdb.example/stdio",
      runner: "ledgerdb-mcp",
      runnerArgs: ["--mode", "readonly"],
      envKey: "LEDGERDB_TOKEN",
      color: "#2563eb",
      glyph: "ledger",
      description: "Read-only SQL inspection, schema diffs, index checks, and query execution plans.",
      intro: "LedgerDB runs locally beside your development database so assistants can inspect table definitions, compare migrations, and explain slow queries without sending credentials to a third-party proxy.",
      tools: [
        { name: "list_schemas", description: "Enumerate available schemas, tables, and estimated row counts." },
        { name: "describe_table", description: "Return column types, foreign keys, constraints, and active indexes." },
        { name: "run_readonly_query", description: "Execute a bounded SELECT query inside a read-only transaction." },
        { name: "explain_query_plan", description: "Inspect cost estimates and index scan behavior for a query." },
      ],
      faqs: [
        { q: "Why does LedgerDB run locally?", a: "Running locally over stdio keeps internal database traffic inside your own network and avoids exposing private ports." },
        { q: "Are destructive SQL statements blocked?", a: "Yes. When started with the default readonly flag, INSERT, UPDATE, DELETE, and DDL statements are rejected before execution." },
        { q: "Where do I supply the access key?", a: "Set LEDGERDB_TOKEN in your AI app's environment configuration block so the local runner can authenticate to your database instance." },
      ],
    },
    {
      slug: "relaychat",
      name: "RelayChat",
      publisher: "com.relaychat",
      verified: true,
      popular: true,
      mode: "remote",
      auth: "sign-in",
      toolCount: 11,
      version: "v3.1.2",
      updatedAt: "Nov 28, 2026",
      endpoint: "mcp.relaychat.example/stream",
      color: "#7c3aed",
      glyph: "relay",
      description: "Search team channels, summarize active threads, and draft daily standup digests.",
      intro: "RelayChat exposes channel history, threaded discussions, and bookmark lists to AI assistants. Quickly catch up on overnight incident threads or pull decisions straight into sprint notes.",
      tools: [
        { name: "search_messages", description: "Query public and joined channels by keyword, author, or date range." },
        { name: "get_thread_replies", description: "Retrieve the complete message sequence for a specific thread timestamp." },
        { name: "list_channels", description: "List accessible channels with topic summaries and member counts." },
        { name: "post_digest_draft", description: "Post a formatted summary to a designated updates channel." },
      ],
      faqs: [
        { q: "Can RelayChat read private direct messages?", a: "Only if you explicitly opt into direct-message scopes during OAuth sign-in. Public channel read scope is the default." },
        { q: "Does it rate-limit bulk history queries?", a: "Yes. Search queries are paginated to 50 messages per call to keep responses fast and stay within workspace limits." },
        { q: "Can I revoke access later?", a: "You can revoke any connected AI app session from your RelayChat workspace security page at any time." },
      ],
    },
    {
      slug: "vectorloom",
      name: "VectorLoom",
      publisher: "design.vectorloom",
      verified: true,
      popular: true,
      mode: "remote",
      auth: "sign-in",
      toolCount: 10,
      version: "v2.0.4",
      updatedAt: "Nov 15, 2026",
      endpoint: "mcp.vectorloom.example/v2",
      color: "#db2777",
      glyph: "vector",
      description: "Inspect canvas frames, export spacing tokens, and read component anatomy specs.",
      intro: "VectorLoom gives coding agents structured access to design files, variable collections, and component variants. Translate layout spacing, color tokens, and typography scales directly from frames without manual handoff.",
      tools: [
        { name: "get_frame_tree", description: "Read node hierarchy, auto-layout rules, and bounding dimensions for a frame." },
        { name: "list_design_tokens", description: "Extract color, radius, spacing, and typography variable collections." },
        { name: "inspect_component_props", description: "Return variant keys, boolean flags, and slot structure for a component." },
        { name: "get_review_comments", description: "Fetch unresolved design critique threads anchored to a canvas." },
      ],
      faqs: [
        { q: "Does VectorLoom export raster screenshots?", a: "It focuses on structured vector trees and design tokens so code generation stays exact, with optional SVG path summaries." },
        { q: "Which files can the server access?", a: "Only projects visible to the signed-in account and permitted by your team's external integration policy." },
        { q: "Are dark and light variable modes included?", a: "Yes. Token exports include every mode defined in the file's variable collection." },
      ],
    },
    {
      slug: "trackline",
      name: "Trackline",
      publisher: "app.trackline",
      verified: true,
      popular: true,
      mode: "remote",
      auth: "sign-in",
      toolCount: 16,
      version: "v2.7.0",
      updatedAt: "Dec 01, 2026",
      endpoint: "mcp.trackline.example/v1",
      color: "#4f46e5",
      glyph: "track",
      description: "Create issues, triage sprint backlogs, update cycle states, and link PR context.",
      intro: "Trackline bridges product roadmaps and engineering execution. Query active cycle blockers, generate structured bug reports from error logs, and keep issue states synchronized directly from your editor.",
      tools: [
        { name: "search_issues", description: "Filter issues by team, assignee, priority, label, or cycle window." },
        { name: "create_issue", description: "File a new issue with structured acceptance criteria and labels." },
        { name: "update_issue_state", description: "Transition an issue across workflow stages and assign owners." },
        { name: "get_cycle_summary", description: "Return velocity metrics, remaining scope, and blocked items for a cycle." },
      ],
      faqs: [
        { q: "Does Trackline support custom workflow states?", a: "Yes. Workflow states and priority definitions are discovered dynamically for each team." },
        { q: "Can it link commits or branches automatically?", a: "Yes, the update tool accepts branch references and summary notes that appear in the issue timeline." },
        { q: "How often is cycle data refreshed?", a: "Every tool call queries live workspace state with zero caching delay." },
      ],
    },
    {
      slug: "mintpay",
      name: "MintPay",
      publisher: "finance.mintpay",
      verified: true,
      popular: true,
      mode: "remote",
      auth: "key",
      toolCount: 15,
      version: "v1.12.3",
      updatedAt: "Nov 25, 2026",
      endpoint: "mcp.mintpay.example/v1",
      color: "#059669",
      glyph: "mint",
      description: "Query invoices, inspect payout ledgers, and trace subscription webhook events.",
      intro: "MintPay provides safe, auditable access to sandbox and production billing records. Investigate failed renewals, reconcile invoice line items, and verify plan metadata without leaving your debugging session.",
      tools: [
        { name: "list_invoices", description: "Retrieve recent invoices filtered by status, currency, or customer ID." },
        { name: "get_subscription_detail", description: "Inspect active plan items, renewal schedule, and proration history." },
        { name: "search_ledger_events", description: "Trace payment intent transitions and webhook delivery outcomes." },
        { name: "create_sandbox_quote", description: "Generate a test-mode pricing quote for integration verification." },
      ],
      faqs: [
        { q: "Should I use a restricted API key?", a: "Yes. MintPay recommends creating a read-only restricted key unless you explicitly need sandbox write operations." },
        { q: "Does MintPay separate test and live environments?", a: "Yes. Your API key prefix determines whether the MCP server operates in sandbox or live read mode." },
        { q: "Are card numbers ever returned?", a: "No. Responses contain only tokenized IDs, brand labels, and non-sensitive billing metadata." },
      ],
    },
    {
      slug: "forgerepo",
      name: "ForgeRepo",
      publisher: "code.forgerepo",
      verified: true,
      popular: true,
      mode: "remote",
      auth: "sign-in",
      toolCount: 18,
      version: "v4.0.2",
      updatedAt: "Dec 02, 2026",
      endpoint: "mcp.forgerepo.example/v4",
      color: "#111113",
      glyph: "forge",
      description: "Browse repositories, review pull diffs, inspect commit history, and track releases.",
      intro: "ForgeRepo connects your AI coding tools to hosted repositories, code review discussions, and release tags. Summarize large diffs, search cross-repo usages, and draft changelogs grounded in merged commits.",
      tools: [
        { name: "search_codebase", description: "Search files and symbol definitions across accessible repositories." },
        { name: "get_pull_diff", description: "Fetch file hunks, review comments, and check status for a pull request." },
        { name: "list_commits", description: "Inspect recent commits on a branch with author and changed-path metadata." },
        { name: "draft_release_notes", description: "Compile categorized release notes between two repository tags." },
      ],
      faqs: [
        { q: "Can I restrict ForgeRepo to specific repositories?", a: "Yes. Fine-grained repository selection is supported during sign-in so private repos stay isolated." },
        { q: "Can it merge pull requests?", a: "Merge actions are disabled by default; assistants can read diffs, leave draft review comments, and inspect check runs." },
        { q: "Does it handle monorepos efficiently?", a: "Yes. Diff and search tools support path filters and pagination to stay fast on large trees." },
      ],
    },
    {
      slug: "pulsetrace",
      name: "PulseTrace",
      publisher: "ops.pulsetrace",
      verified: true,
      popular: true,
      mode: "remote",
      auth: "key",
      toolCount: 9,
      version: "v1.8.5",
      updatedAt: "Nov 19, 2026",
      endpoint: "mcp.pulsetrace.example/v1",
      color: "#dc2626",
      glyph: "pulse",
      description: "Inspect error stack traces, p95 latency spikes, and active incident alert rules.",
      intro: "PulseTrace brings runtime telemetry and exception diagnostics directly into your coding session. Correlate recent deployments with trace regressions and inspect structured stack frames without switching dashboards.",
      tools: [
        { name: "list_error_groups", description: "Return top unresolved exceptions ranked by frequency and affected users." },
        { name: "get_trace_spans", description: "Inspect distributed timing spans and slow downstream calls for a trace ID." },
        { name: "query_latency_series", description: "Fetch p50, p95, and p99 response times across a service window." },
        { name: "list_active_alerts", description: "Show firing or recently resolved threshold alerts with rule context." },
      ],
      faqs: [
        { q: "What permissions does the PulseTrace key need?", a: "A telemetry-read token is sufficient for all trace, exception, and alert inspection tools." },
        { q: "Are request payloads scrubbed?", a: "Yes. PulseTrace returns only fields already sanitized by your project's server-side redaction rules." },
        { q: "Can I filter by environment such as staging or production?", a: "Yes. Every query tool accepts an explicit environment parameter." },
      ],
    },
    {
      slug: "atlasdocs",
      name: "AtlasDocs",
      publisher: "org.atlasdocs",
      verified: true,
      popular: true,
      mode: "remote",
      auth: "none",
      toolCount: 6,
      version: "v1.5.0",
      updatedAt: "Nov 29, 2026",
      endpoint: "mcp.atlasdocs.example/public",
      color: "#0284c7",
      glyph: "atlas",
      description: "Instant semantic lookup across open protocol specifications and API references.",
      intro: "AtlasDocs is a public, zero-auth documentation server indexing versioned standards, language guides, and open protocol references. Connect it in seconds with no API key required.",
      tools: [
        { name: "search_specs", description: "Semantic search across indexed specification manuals and reference guides." },
        { name: "get_section_text", description: "Retrieve clean Markdown for a specific specification chapter or anchor." },
        { name: "compare_versions", description: "Summarize breaking changes and new fields between two spec releases." },
        { name: "list_indexed_libraries", description: "List all available reference catalogs and their latest revision dates." },
      ],
      faqs: [
        { q: "Do I need an account or API key?", a: "No. AtlasDocs is completely open for read-only specification queries with anonymous rate limits." },
        { q: "How frequently are documentation catalogs rebuilt?", a: "Catalog indexes refresh daily from published release snapshots." },
        { q: "Does it return exact section citations?", a: "Yes. Every snippet includes the catalog name, version, and section heading." },
      ],
    },
    {
      slug: "cindermail",
      name: "CinderMail",
      publisher: "mail.cindermail",
      verified: true,
      popular: false,
      mode: "remote",
      auth: "key",
      toolCount: 8,
      version: "v1.4.2",
      updatedAt: "Nov 14, 2026",
      endpoint: "mcp.cindermail.example/v1",
      color: "#ea580c",
      glyph: "mail",
      description: "Draft transactional emails, inspect delivery logs, and validate template variables.",
      intro: "CinderMail helps teams debug outbound mail flows and manage reusable templates. Check bounce diagnostics, preview variable rendering, and inspect domain verification status from your AI assistant.",
      tools: [
        { name: "list_delivery_events", description: "Filter recent sent, delivered, bounced, and deferred message events." },
        { name: "preview_template", description: "Render a transactional template with sample JSON payload variables." },
        { name: "check_domain_status", description: "Inspect SPF, DKIM, and routing readiness for a sending domain." },
        { name: "create_template_draft", description: "Save a new draft version of a transactional email layout." },
      ],
      faqs: [
        { q: "Can CinderMail send live emails to customers?", a: "Default read-and-draft keys only inspect logs and save drafts. Live sending requires an explicit send-scoped token." },
        { q: "Does it expose full recipient message bodies?", a: "Log inspection returns headers, status codes, and timestamps without exposing private message content." },
        { q: "Can I preview plain-text fallbacks?", a: "Yes. Template previews return both HTML structure and plain-text output." },
      ],
    },
    {
      slug: "cratevault",
      name: "CrateVault",
      publisher: "sec.cratevault",
      verified: true,
      popular: false,
      mode: "local",
      auth: "key",
      toolCount: 7,
      version: "v2.1.0",
      updatedAt: "Nov 20, 2026",
      endpoint: "local.cratevault.example/stdio",
      runner: "cratevault-mcp",
      runnerArgs: ["--vault", "dev"],
      envKey: "CRATEVAULT_SESSION",
      color: "#334155",
      glyph: "vault",
      description: "Audit environment variable schemas and rotate scoped local development secrets.",
      intro: "CrateVault runs locally to verify required environment keys, flag missing configuration entries, and rotate short-lived development credentials without printing raw secret values into chat transcripts.",
      tools: [
        { name: "audit_env_schema", description: "Compare a project's .env.example contract against configured vault keys." },
        { name: "list_secret_metadata", description: "Show key names, rotation timestamps, and expiry windows without secret values." },
        { name: "rotate_dev_token", description: "Issue a fresh short-lived development credential for a configured service." },
        { name: "check_expiry_alerts", description: "Report tokens scheduled to expire within the next 14 days." },
      ],
      faqs: [
        { q: "Does CrateVault reveal secret values to the model?", a: "No. Tool responses return key names, masked fingerprints, and validity states rather than plaintext values." },
        { q: "Why is a session key needed?", a: "The local runner requires an unlocked session token so unauthorized processes cannot trigger rotations." },
        { q: "Does it work offline?", a: "Schema audits work fully offline; token rotation connects only to your configured vault backend." },
      ],
    },
    {
      slug: "loomcalendar",
      name: "LoomCalendar",
      publisher: "cal.loomcalendar",
      verified: true,
      popular: false,
      mode: "remote",
      auth: "sign-in",
      toolCount: 9,
      version: "v1.6.1",
      updatedAt: "Nov 11, 2026",
      endpoint: "mcp.loomcalendar.example/v1",
      color: "#0d9488",
      glyph: "calendar",
      description: "Check team availability, schedule focus blocks, and generate daily agenda briefs.",
      intro: "LoomCalendar lets assistants read upcoming schedules, locate conflict-free meeting slots across time zones, and block deep-work windows on your calendar.",
      tools: [
        { name: "list_events", description: "Fetch scheduled events within a date range with attendee statuses." },
        { name: "find_open_slots", description: "Compute mutual open intervals across multiple participant time zones." },
        { name: "create_focus_block", description: "Reserve a private focus-time event with optional busy status." },
        { name: "summarize_day_agenda", description: "Compile a concise briefing of meetings, prep notes, and gaps." },
      ],
      faqs: [
        { q: "Will it send calendar invites without asking?", a: "Focus blocks are private by default; multi-attendee invites are created as tentative drafts unless confirmed." },
        { q: "Does it respect working hours?", a: "Yes. Availability queries honor each user's configured working hours and time zone." },
        { q: "Can I connect secondary team calendars?", a: "Yes, you can pick which calendars are visible during OAuth authorization." },
      ],
    },
    {
      slug: "kestrelfs",
      name: "KestrelFS",
      publisher: "local.kestrelfs",
      verified: true,
      popular: false,
      mode: "local",
      auth: "none",
      toolCount: 10,
      version: "v2.3.0",
      updatedAt: "Dec 01, 2026",
      endpoint: "local.kestrelfs.example/stdio",
      runner: "kestrelfs-mcp",
      runnerArgs: ["--root", "./workspace"],
      color: "#ca8a04",
      glyph: "folder",
      description: "Sandboxed workspace file search, directory trees, and unified diff patch previews.",
      intro: "KestrelFS provides deterministic, root-jailed filesystem utilities for local AI apps. Quickly inspect project trees, search code with ignore-file awareness, and preview patches safely inside a single directory.",
      tools: [
        { name: "list_directory_tree", description: "Render a bounded folder tree respecting project ignore rules." },
        { name: "search_file_contents", description: "Run fast literal or regex searches across allowed workspace paths." },
        { name: "read_file_range", description: "Read a specific line slice from a text file with line numbers." },
        { name: "preview_patch", description: "Validate a unified diff against target files without writing to disk." },
      ],
      faqs: [
        { q: "Can KestrelFS read files outside my chosen folder?", a: "No. All paths are canonicalized against the --root directory and symlinks escaping the sandbox are blocked." },
        { q: "Does it require an API key?", a: "No. KestrelFS runs entirely locally with zero network requests and no credentials." },
        { q: "Are binary files skipped during search?", a: "Yes. Binary assets and ignored build artifacts are automatically excluded." },
      ],
    },
    {
      slug: "harborci",
      name: "HarborCI",
      publisher: "ci.harborci",
      verified: true,
      popular: false,
      mode: "remote",
      auth: "key",
      toolCount: 11,
      version: "v2.2.4",
      updatedAt: "Nov 26, 2026",
      endpoint: "mcp.harborci.example/v2",
      color: "#0369a1",
      glyph: "harbor",
      description: "Inspect build pipelines, failing test logs, artifact manifests, and rollout stages.",
      intro: "HarborCI surfaces pipeline runs and failing job logs straight to your coding agent so you can diagnose flaky tests and deployment regressions without clicking through nested CI pages.",
      tools: [
        { name: "list_pipeline_runs", description: "Return recent workflow runs filtered by branch, commit, or outcome." },
        { name: "get_failed_step_log", description: "Extract the tail and error summary from a failed build step." },
        { name: "list_run_artifacts", description: "Enumerate test reports, coverage summaries, and build bundles." },
        { name: "get_rollout_status", description: "Check canary health and environment promotion status for a release." },
      ],
      faqs: [
        { q: "Can HarborCI re-run failed pipelines?", a: "Optional write-scoped keys enable job retries; standard read keys allow log and status inspection only." },
        { q: "Are huge build logs truncated cleanly?", a: "Yes. Log tools prioritize error lines and surrounding context to fit comfortably in context windows." },
        { q: "Does it support matrix build jobs?", a: "Yes. Every matrix shard is addressable individually by job ID." },
      ],
    },
    {
      slug: "slatestore",
      name: "SlateStore",
      publisher: "local.slatestore",
      verified: true,
      popular: false,
      mode: "local",
      auth: "none",
      toolCount: 8,
      version: "v1.3.1",
      updatedAt: "Nov 17, 2026",
      endpoint: "local.slatestore.example/stdio",
      runner: "slatestore-mcp",
      runnerArgs: ["--file", "./data/app.db"],
      color: "#475569",
      glyph: "slate",
      description: "Inspect embedded local database files, table indexes, migrations, and row samples.",
      intro: "SlateStore opens local embedded database files in read-only mode so assistants can verify schemas, sample fixture data, and check migration history while you build offline-first applications.",
      tools: [
        { name: "inspect_tables", description: "List all tables, views, and index definitions inside the database file." },
        { name: "sample_rows", description: "Return a compact sample of rows from any selected table." },
        { name: "check_integrity", description: "Run structural integrity and foreign-key consistency checks." },
        { name: "export_schema_ddl", description: "Output clean CREATE statements for documenting the local schema." },
      ],
      faqs: [
        { q: "Will SlateStore lock my running app's database?", a: "No. It opens files in immutable or read-only snapshot mode to avoid write contention." },
        { q: "Do I need any key or account?", a: "No. SlateStore operates strictly on local files with no network access." },
        { q: "Can it inspect multiple database files?", a: "Yes. You can configure multiple --file entries or switch paths per workspace." },
      ],
    },
    {
      slug: "metricpond",
      name: "MetricPond",
      publisher: "data.metricpond",
      verified: true,
      popular: false,
      mode: "remote",
      auth: "key",
      toolCount: 13,
      version: "v2.5.0",
      updatedAt: "Nov 23, 2026",
      endpoint: "mcp.metricpond.example/v2",
      color: "#16a34a",
      glyph: "metric",
      description: "Query product funnels, retention cohorts, feature flags, and custom event tables.",
      intro: "MetricPond brings product analytics into everyday engineering workflows. Verify event instrumentation after shipping a feature, compare conversion cohorts, and pull clean tabular numbers for weekly updates.",
      tools: [
        { name: "list_event_definitions", description: "Browse tracked event names, property schemas, and volume trends." },
        { name: "run_funnel_report", description: "Compute step-by-step conversion rates over a selected time range." },
        { name: "get_cohort_retention", description: "Return weekly or monthly retention percentages for a user cohort." },
        { name: "check_recent_events", description: "Verify live event ingestion for debugging new instrumentation." },
      ],
      faqs: [
        { q: "Does MetricPond expose individual user PII?", a: "No. Reports return aggregated metrics and anonymized event schema samples." },
        { q: "How do I scope access to one project?", a: "Generate a project-scoped read key in your MetricPond workspace settings." },
        { q: "Are query results formatted cleanly for charts or tables?", a: "Yes. All numeric series include labeled buckets and totals." },
      ],
    },
    {
      slug: "bramblebrowser",
      name: "BrambleBrowser",
      publisher: "tools.bramblebrowser",
      verified: true,
      popular: false,
      mode: "local",
      auth: "none",
      toolCount: 12,
      version: "v1.11.0",
      updatedAt: "Dec 03, 2026",
      endpoint: "local.bramblebrowser.example/stdio",
      runner: "bramble-browser-mcp",
      runnerArgs: ["--headless", "--viewport", "1280x800"],
      color: "#9333ea",
      glyph: "browser",
      description: "Local headless page snapshots, DOM audits, accessibility trees, and layout checks.",
      intro: "BrambleBrowser runs a sandboxed local browser session so coding assistants can inspect rendered layouts, verify responsive breakpoints, read console logs, and audit semantic accessibility trees.",
      tools: [
        { name: "open_local_page", description: "Navigate the local headless tab to a development server route." },
        { name: "read_accessibility_tree", description: "Capture semantic roles, labels, and focusable controls on the page." },
        { name: "measure_layout_bounds", description: "Check viewport overflow, bounding boxes, and computed styles." },
        { name: "collect_console_logs", description: "Return runtime warnings, errors, and failed local asset loads." },
      ],
      faqs: [
        { q: "Does BrambleBrowser need an external cloud service?", a: "No. Everything runs locally on your machine with no API key or external relay." },
        { q: "Can it test mobile viewports?", a: "Yes. Viewport dimensions can be resized dynamically between desktop and mobile breakpoints." },
        { q: "Does it persist cookies between runs?", a: "Sessions start in a clean ephemeral profile by default for reproducible testing." },
      ],
    },
    {
      slug: "deskharbor",
      name: "DeskHarbor",
      publisher: "support.deskharbor",
      verified: true,
      popular: false,
      mode: "remote",
      auth: "sign-in",
      toolCount: 10,
      version: "v1.7.4",
      updatedAt: "Nov 12, 2026",
      endpoint: "mcp.deskharbor.example/v1",
      color: "#0891b2",
      glyph: "desk",
      description: "Search customer support tickets, draft helpful replies, and tag escalation queues.",
      intro: "DeskHarbor connects support engineering queues with your AI assistant. Cluster recurring bug reports, review conversation history, and draft accurate technical replies referencing your internal docs.",
      tools: [
        { name: "search_tickets", description: "Query support conversations by status, priority, tag, or keyword." },
        { name: "get_ticket_thread", description: "Read customer messages, internal notes, and linked bug references." },
        { name: "save_reply_draft", description: "Create a reviewable draft reply without immediately sending to the user." },
        { name: "apply_triage_tags", description: "Categorize tickets by component area or escalation tier." },
      ],
      faqs: [
        { q: "Can DeskHarbor send replies straight to customers?", a: "No. Replies are stored as internal drafts so a human agent reviews and sends them." },
        { q: "How are internal notes distinguished from public messages?", a: "Each thread item includes an explicit visibility flag marking internal vs customer-facing entries." },
        { q: "Does it support saved queue views?", a: "Yes. You can filter directly by any shared queue view in your workspace." },
      ],
    },
    {
      slug: "chronocron",
      name: "ChronoCron",
      publisher: "sched.chronocron",
      verified: false,
      popular: false,
      mode: "remote",
      auth: "none",
      toolCount: 5,
      version: "v0.9.4",
      updatedAt: "Oct 30, 2026",
      endpoint: "mcp.chronocron.example/v1",
      color: "#d97706",
      glyph: "clock",
      description: "Parse cron expressions, preview next execution windows, and convert IANA time zones.",
      intro: "ChronoCron is a lightweight utility server for verifying scheduled jobs, daylight-saving transitions, and human-readable cron intervals without guessing calendar math.",
      tools: [
        { name: "explain_cron", description: "Translate a 5-field or 6-field cron string into plain language." },
        { name: "next_run_times", description: "Calculate the next N execution timestamps in any IANA time zone." },
        { name: "check_dst_conflicts", description: "Detect skipped or duplicated runs across daylight-saving boundaries." },
        { name: "convert_timestamp", description: "Convert ISO-8601 timestamps across multiple target regions." },
      ],
      faqs: [
        { q: "Is ChronoCron free of authentication?", a: "Yes. It is a stateless public utility server requiring no key or account." },
        { q: "Does it schedule jobs for me?", a: "No. It only parses, validates, and simulates schedules so your config files stay accurate." },
        { q: "Which cron dialects are supported?", a: "Standard POSIX 5-field expressions and extended 6-field second-precision syntax." },
      ],
    },
    {
      slug: "parcelstore",
      name: "ParcelStore",
      publisher: "shop.parcelstore",
      verified: true,
      popular: false,
      mode: "remote",
      auth: "sign-in",
      toolCount: 14,
      version: "v2.0.1",
      updatedAt: "Nov 21, 2026",
      endpoint: "mcp.parcelstore.example/v2",
      color: "#0f766e",
      glyph: "parcel",
      description: "Inspect catalog inventory, track fulfillment batches, and review order refund states.",
      intro: "ParcelStore exposes commerce catalog metadata, stock levels, and fulfillment timelines to operations assistants. Audit SKU discrepancies, summarize shipment delays, and check promotion rules quickly.",
      tools: [
        { name: "search_products", description: "Search catalog SKUs, variant pricing, and warehouse availability." },
        { name: "get_order_timeline", description: "Inspect fulfillment events, carrier handoffs, and adjustment history." },
        { name: "list_low_stock_skus", description: "Identify items below configured safety-stock thresholds." },
        { name: "check_discount_rules", description: "Inspect active promotional codes and eligibility constraints." },
      ],
      faqs: [
        { q: "Can ParcelStore issue live refunds?", a: "Refund mutation tools are disabled by default; assistants inspect order timelines and prepare adjustment summaries." },
        { q: "Does it support multi-warehouse inventory?", a: "Yes. Inventory counts are broken down per fulfillment location." },
        { q: "How is storefront access scoped?", a: "OAuth sign-in scopes access to the specific store IDs you authorize." },
      ],
    },
    {
      slug: "shelllint",
      name: "ShellLint",
      publisher: "local.shelllint",
      verified: false,
      popular: false,
      mode: "local",
      auth: "none",
      toolCount: 6,
      version: "v0.8.7",
      updatedAt: "Nov 05, 2026",
      endpoint: "local.shelllint.example/stdio",
      runner: "shelllint-mcp",
      runnerArgs: ["--strict"],
      color: "#4338ca",
      glyph: "lint",
      description: "Static analysis for workspace scripts, JSON manifests, and configuration schemas.",
      intro: "ShellLint runs fast local static checks over configuration files, workflow manifests, and helper scripts—catching quoting bugs, invalid JSON fields, and unreachable rules before commit.",
      tools: [
        { name: "lint_script_file", description: "Analyze a workspace script and return structured warning diagnostics." },
        { name: "validate_json_manifest", description: "Validate JSON syntax, duplicate keys, and required schema fields." },
        { name: "check_yaml_frontmatter", description: "Verify YAML front matter blocks inside Markdown documentation files." },
        { name: "explain_rule_code", description: "Return remediation examples for a specific static analysis rule ID." },
      ],
      faqs: [
        { q: "Does ShellLint execute any of my scripts?", a: "Never. All checks are purely static AST and schema analyses." },
        { q: "Does it require internet access?", a: "No. All rulesets ship inside the local runner binary." },
        { q: "Can I tune rule severity?", a: "Yes. Pass a local config path or omit --strict to report errors only." },
      ],
    },
    {
      slug: "fossilarchive",
      name: "FossilArchive",
      publisher: "org.fossilarchive",
      verified: false,
      popular: false,
      mode: "remote",
      auth: "none",
      toolCount: 7,
      version: "v1.2.0",
      updatedAt: "Nov 08, 2026",
      endpoint: "mcp.fossilarchive.example/open",
      color: "#9a3412",
      glyph: "archive",
      description: "Search open academic preprints, citation graphs, and structured paper abstracts.",
      intro: "FossilArchive indexes open-access research preprints across systems engineering, databases, and human-computer interaction. Retrieve clean abstracts, bib entries, and citation neighborhoods without an account.",
      tools: [
        { name: "search_papers", description: "Search open-access preprints by title, topic, author, or publication year." },
        { name: "get_paper_abstract", description: "Fetch full abstract, venue details, and section outline for a paper ID." },
        { name: "list_citations", description: "Explore referenced works and citing papers within the open corpus." },
        { name: "format_citation", description: "Output a clean bibliographic reference in standard citation formats." },
      ],
      faqs: [
        { q: "Is an API key required for FossilArchive?", a: "No. The open preprint index is accessible without authentication." },
        { q: "Are full PDF files downloaded?", a: "Responses return lightweight structured text, abstracts, and section summaries." },
        { q: "How recent is the paper catalog?", a: "New open-access preprints are indexed weekly." },
      ],
    },
    {
      slug: "portprobe",
      name: "PortProbe",
      publisher: "local.portprobe",
      verified: false,
      popular: false,
      mode: "local",
      auth: "none",
      toolCount: 5,
      version: "v0.7.2",
      updatedAt: "Oct 26, 2026",
      endpoint: "local.portprobe.example/stdio",
      runner: "portprobe-mcp",
      runnerArgs: ["--loopback-only"],
      color: "#047857",
      glyph: "probe",
      description: "Inspect local listening sockets, reverse proxy routes, and loopback health checks.",
      intro: "PortProbe helps diagnose local development port conflicts and verify which services are currently listening on loopback interfaces without memorizing OS-specific networking flags.",
      tools: [
        { name: "list_listening_ports", description: "Report active local TCP ports and their owning development processes." },
        { name: "check_health_endpoint", description: "Probe a local loopback status route and return response timing." },
        { name: "inspect_proxy_map", description: "Summarize configured local host aliases and upstream port mappings." },
        { name: "find_free_port", description: "Return an unused loopback port within a requested numeric range." },
      ],
      faqs: [
        { q: "Can PortProbe scan external hosts?", a: "No. With --loopback-only enabled, probes are strictly restricted to local loopback addresses." },
        { q: "Does it require elevated privileges?", a: "No. It inspects only sockets owned by your current user session." },
        { q: "Does it need an API key?", a: "No. PortProbe runs locally with zero credentials." },
      ],
    },
    {
      slug: "timberlog",
      name: "TimberLog",
      publisher: "local.timberlog",
      verified: false,
      popular: false,
      mode: "local",
      auth: "key",
      toolCount: 9,
      version: "v1.4.0",
      updatedAt: "Nov 16, 2026",
      endpoint: "local.timberlog.example/stdio",
      runner: "timberlog-mcp",
      runnerArgs: ["--dir", "./logs"],
      envKey: "TIMBERLOG_READ_KEY",
      color: "#6d28d9",
      glyph: "timber",
      description: "Filter structured JSON log streams, correlate request IDs, and export incident slices.",
      intro: "TimberLog indexes local and staging structured JSON log files so assistants can slice gigabyte logs by correlation ID, severity level, or time window in milliseconds.",
      tools: [
        { name: "query_log_entries", description: "Filter structured JSON log lines by level, service, and time range." },
        { name: "trace_request_id", description: "Assemble every log entry sharing a single correlation or request ID." },
        { name: "summarize_error_bursts", description: "Group recurring error messages and show first-seen timestamps." },
        { name: "export_incident_slice", description: "Extract a sanitized Markdown summary of a chosen log window." },
      ],
      faqs: [
        { q: "Why does a local log server use a key?", a: "TIMBERLOG_READ_KEY unlocks encrypted archive segments and enforces redaction profiles on sensitive fields." },
        { q: "Can it read rotated compressed log files?", a: "Yes. TimberLog streams both active JSONL files and rotated archives without unpacking to disk." },
        { q: "Are huge stack traces deduplicated?", a: "Yes. Identical stack frames are folded with occurrence counts." },
      ],
    },
  ];

  // Application state preserved across Home <-> Detail navigation
  const state = {
    query: "",
    filter: "all", // all | remote | local | no-key
    activeTab: "claude-code",
    currentSlug: null,
  };

  // DOM references
  const dom = {
    directoryView: document.getElementById("directory-view"),
    detailView: document.getElementById("detail-view"),
    mainContent: document.getElementById("main-content"),
    searchInput: document.getElementById("server-search"),
    searchClear: document.getElementById("search-clear"),
    segmentButtons: Array.from(document.querySelectorAll(".segment-btn")),
    navFilterLinks: Array.from(document.querySelectorAll("[data-nav-filter]")),
    brandHomeLink: document.getElementById("brand-home-link"),
    popularSection: document.getElementById("popular-section"),
    popularCount: document.getElementById("popular-count"),
    popularGrid: document.getElementById("popular-grid"),
    allSection: document.getElementById("all-section"),
    allHeadingLabel: document.getElementById("all-heading-label"),
    allCount: document.getElementById("all-count"),
    allGrid: document.getElementById("all-grid"),
    emptyState: document.getElementById("empty-state"),
    emptyStateText: document.getElementById("empty-state-text"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    directoryStatus: document.getElementById("directory-status"),
    submitDialog: document.getElementById("submit-dialog"),
    openSubmitBtn: document.getElementById("open-submit-dialog"),
    closeSubmitBtn: document.getElementById("close-submit-dialog"),
    cancelSubmitBtn: document.getElementById("cancel-submit-dialog"),
    submitForm: document.getElementById("submit-form"),
    submitFeedback: document.getElementById("submit-feedback"),
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderIconSvg(server, size) {
    const draw = GLYPHS[server.glyph] || GLYPHS.atlas;
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">${draw(server.color)}</svg>`;
  }

  function renderVerifiedCheck(size) {
    return `<span class="verified-check" title="Verified publisher" aria-label="Verified publisher"><svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="8.2" stroke="currentColor" stroke-width="1.4"/><path d="M6.8 10.2l2.1 2.1 4.4-4.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
  }

  function getModeLabel(mode) {
    return mode === "remote" ? "Remote" : "Runs locally";
  }

  function getAuthShortLabel(auth) {
    if (auth === "sign-in") return "Sign-in needed";
    if (auth === "key") return "Needs a key";
    return "No key needed";
  }

  function getAuthDetailLabel(auth) {
    if (auth === "sign-in") return "OAuth sign-in required";
    if (auth === "key") return "API key required";
    return "No key needed";
  }

  function getHowItRunsDetail(mode) {
    return mode === "remote" ? "Remote (Streamable)" : "Runs locally (stdio)";
  }

  function getSnippetForTab(server, tabId) {
    const isRemote = server.mode === "remote";
    const slug = server.slug;

    if (tabId === "claude-code") {
      if (isRemote) {
        return `claude mcp add --transport stream ${slug} ${server.endpoint}`;
      }
      const argsStr = (server.runnerArgs || []).join(" ");
      return `claude mcp add --transport stdio ${slug} -- ${server.runner} ${argsStr}`.trim();
    }

    if (tabId === "cursor") {
      if (isRemote) {
        return JSON.stringify(
          {
            mcpServers: {
              [slug]: {
                transport: "stream",
                endpoint: server.endpoint,
              },
            },
          },
          null,
          2
        );
      }
      return JSON.stringify(
        {
          mcpServers: {
            [slug]: {
              command: server.runner,
              args: server.runnerArgs || [],
            },
          },
        },
        null,
        2
      );
    }

    if (tabId === "claude-desktop") {
      if (isRemote) {
        return JSON.stringify(
          {
            mcpServers: {
              [slug]: {
                mode: "remote",
                endpoint: server.endpoint,
                auth: server.auth === "sign-in" ? "oauth" : server.auth === "key" ? "bearer" : "none",
              },
            },
          },
          null,
          2
        );
      }
      const entry = {
        command: server.runner,
        args: server.runnerArgs || [],
      };
      if (server.envKey) {
        entry.env = { [server.envKey]: "replace-with-local-key" };
      }
      return JSON.stringify({ mcpServers: { [slug]: entry } }, null, 2);
    }

    if (tabId === "vs-code") {
      if (isRemote) {
        return JSON.stringify(
          {
            servers: {
              [slug]: {
                type: "stream",
                endpoint: server.endpoint,
              },
            },
          },
          null,
          2
        );
      }
      return JSON.stringify(
        {
          servers: {
            [slug]: {
              type: "stdio",
              command: server.runner,
              args: server.runnerArgs || [],
            },
          },
        },
        null,
        2
      );
    }

    if (tabId === "codex") {
      if (isRemote) {
        return `[mcp_servers.${slug}]\ntransport = "stream"\nendpoint = "${server.endpoint}"`;
      }
      const formattedArgs = (server.runnerArgs || []).map((a) => `"${a}"`).join(", ");
      const envBlock = server.envKey ? `\n\n[mcp_servers.${slug}.env]\n${server.envKey} = "replace-with-local-key"` : "";
      return `[mcp_servers.${slug}]\ncommand = "${server.runner}"\nargs = [${formattedArgs}]${envBlock}`;
    }

    // Windsurf
    if (isRemote) {
      return JSON.stringify(
        {
          mcpServers: {
            [slug]: {
              serverEndpoint: server.endpoint,
              transport: "stream",
            },
          },
        },
        null,
        2
      );
    }
    return JSON.stringify(
      {
        mcpServers: {
          [slug]: {
            command: server.runner,
            args: server.runnerArgs || [],
          },
        },
      },
      null,
      2
    );
  }

  function matchesFilter(server) {
    if (state.filter === "remote" && server.mode !== "remote") return false;
    if (state.filter === "local" && server.mode !== "local") return false;
    if (state.filter === "no-key" && server.auth !== "none") return false;

    const q = state.query.trim().toLowerCase();
    if (!q) return true;

    const haystack = `${server.name} ${server.description} ${server.publisher} ${getModeLabel(server.mode)} ${getAuthShortLabel(server.auth)}`.toLowerCase();
    return haystack.includes(q);
  }

  function renderServerRowHtml(server) {
    const modeText = getModeLabel(server.mode);
    const tailText =
      server.auth === "none" && server.toolCount >= 8
        ? `${server.toolCount} tools`
        : getAuthShortLabel(server.auth);

    return `
      <a class="server-row" href="#/server/${encodeURIComponent(server.slug)}">
        <span class="server-icon-tile" aria-hidden="true">
          ${renderIconSvg(server, 22)}
        </span>
        <span class="server-row-body">
          <span class="server-row-title">
            <span class="server-row-name">${escapeHtml(server.name)}</span>
            ${server.verified ? renderVerifiedCheck(15) : ""}
          </span>
          <span class="server-row-desc">${escapeHtml(server.description)}</span>
          <span class="server-row-meta">
            ${modeText} <span class="meta-sep" aria-hidden="true">·</span> By ${escapeHtml(server.publisher)} <span class="meta-sep" aria-hidden="true">·</span> <span class="server-row-meta-tail">${escapeHtml(tailText)}</span>
          </span>
        </span>
      </a>
    `;
  }

  function syncToolbarControls() {
    dom.searchInput.value = state.query;
    dom.searchClear.hidden = state.query.length === 0;

    for (const btn of dom.segmentButtons) {
      const active = btn.dataset.filter === state.filter;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    }

    for (const link of dom.navFilterLinks) {
      const isHome = !state.currentSlug;
      const active = isHome && link.dataset.navFilter === state.filter;
      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  }

  function renderDirectory() {
    const filtered = SERVERS.filter(matchesFilter);
    const popularMatches = filtered.filter((s) => s.popular);
    const isUnfiltered = state.filter === "all" && state.query.trim() === "";

    syncToolbarControls();

    if (filtered.length === 0) {
      dom.popularSection.hidden = true;
      dom.allSection.hidden = true;
      dom.emptyState.hidden = false;
      const queryPart = state.query.trim() ? ` for "${state.query.trim()}"` : "";
      dom.emptyStateText.textContent = `No servers found${queryPart} under the current filter. Try a broader search term or reset filters.`;
      dom.directoryStatus.textContent = "No matching MCP servers found.";
      return;
    }

    dom.emptyState.hidden = true;

    // Popular section
    if (popularMatches.length > 0) {
      dom.popularSection.hidden = false;
      dom.popularCount.textContent = String(popularMatches.length);
      dom.popularGrid.innerHTML = popularMatches.map(renderServerRowHtml).join("");
    } else {
      dom.popularSection.hidden = true;
      dom.popularGrid.innerHTML = "";
    }

    // All / Filtered section
    dom.allSection.hidden = false;
    if (isUnfiltered) {
      dom.allHeadingLabel.textContent = "All MCP servers";
      dom.allCount.textContent = REGISTRY_TOTAL_DISPLAY;
    } else {
      const filterTitles = {
        all: "Matching MCP servers",
        remote: "Remote MCP servers",
        local: "Local MCP servers",
        "no-key": "No-key MCP servers",
      };
      dom.allHeadingLabel.textContent = state.query.trim()
        ? "Matching MCP servers"
        : filterTitles[state.filter] || "All MCP servers";
      dom.allCount.textContent = String(filtered.length);
    }

    dom.allGrid.innerHTML = filtered.map(renderServerRowHtml).join("");
    dom.directoryStatus.textContent = `Showing ${filtered.length} MCP ${filtered.length === 1 ? "server" : "servers"}.`;
  }

  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_err) {
        // Fallback below
      }
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch (_err) {
      return false;
    }
  }

  function flashButtonLabel(button, copiedText, originalText) {
    if (button._resetTimer) {
      clearTimeout(button._resetTimer);
    }
    button.classList.add("is-copied");
    const labelSpan = button.querySelector("[data-copy-label]");
    if (labelSpan) {
      labelSpan.textContent = copiedText;
    } else {
      button.textContent = copiedText;
    }
    button._resetTimer = setTimeout(() => {
      button.classList.remove("is-copied");
      if (labelSpan) {
        labelSpan.textContent = originalText;
      } else {
        button.textContent = originalText;
      }
    }, 1800);
  }

  function renderDetail(server) {
    const activeTabObj = APP_TABS.find((t) => t.id === state.activeTab) || APP_TABS[0];
    const activeSnippet = getSnippetForTab(server, activeTabObj.id);
    const modeLabel = getModeLabel(server.mode);
    const authDetail = getAuthDetailLabel(server.auth);
    const howItRuns = getHowItRunsDetail(server.mode);

    const tabsHtml = APP_TABS.map((tab) => {
      const isSelected = tab.id === activeTabObj.id;
      return `<button
        type="button"
        class="app-tab"
        role="tab"
        id="tab-${tab.id}"
        data-app-tab="${tab.id}"
        aria-selected="${isSelected ? "true" : "false"}"
        tabindex="${isSelected ? "0" : "-1"}"
      >${escapeHtml(tab.label)}</button>`;
    }).join("");

    const toolsHtml = server.tools
      .map(
        (tool) => `
        <li class="tool-item">
          <code class="tool-name">${escapeHtml(tool.name)}</code>
          <p class="tool-desc">${escapeHtml(tool.description)}</p>
        </li>`
      )
      .join("");

    const faqsHtml = server.faqs
      .map(
        (faq) => `
        <li class="faq-item">
          <h3 class="faq-question">${escapeHtml(faq.q)}</h3>
          <p class="faq-answer">${escapeHtml(faq.a)}</p>
        </li>`
      )
      .join("");

    const verifiedBadge = server.verified
      ? `<span class="verified-pill">
          <svg width="12" height="12" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="8.5" fill="currentColor"/>
            <path d="M6.8 10.2l2.1 2.1 4.4-4.6" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Verified
        </span>`
      : `<span class="community-pill">Community</span>`;

    dom.detailView.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><a href="#/">MCP servers</a></li>
          <li><a href="#/server/${encodeURIComponent(server.slug)}" aria-current="page">${escapeHtml(server.name)}</a></li>
        </ol>
      </nav>

      <header class="detail-header">
        <div class="detail-identity">
          <span class="server-icon-tile server-icon-tile-lg" aria-hidden="true">
            ${renderIconSvg(server, 34)}
          </span>
          <div class="detail-title-group">
            <div class="detail-title-row">
              <h1 class="detail-title">${escapeHtml(server.name)}</h1>
              ${server.verified ? renderVerifiedCheck(20) : ""}
            </div>
            <p class="detail-subtitle">By ${escapeHtml(server.publisher)} · ${escapeHtml(server.description)}</p>
          </div>
        </div>

        <div class="detail-actions">
          <button
            type="button"
            class="share-btn"
            id="detail-share-btn"
            aria-label="Copy link to ${escapeHtml(server.name)}"
            title="Copy link"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/>
              <polyline points="16 6 12 2 8 6"/>
              <line x1="12" y1="2" x2="12" y2="15"/>
            </svg>
          </button>
          <button type="button" class="primary-btn" id="detail-install-jump">Install</button>
        </div>
      </header>

      <div class="detail-layout">
        <div class="detail-main">
          <p class="detail-intro">${escapeHtml(server.intro)}</p>

          <section class="detail-section" id="install-section" aria-labelledby="install-heading">
            <h2 class="detail-section-heading" id="install-heading">Install</h2>

            <div class="server-summary-panel">
              <div class="summary-panel-top">
                <div class="summary-panel-brand">
                  <span class="server-icon-tile server-icon-tile-sm" aria-hidden="true">
                    ${renderIconSvg(server, 16)}
                  </span>
                  <span class="summary-panel-name">${escapeHtml(server.name)}</span>
                </div>
                <span class="summary-panel-mode">${escapeHtml(modeLabel)}</span>
              </div>

              <dl class="summary-rows">
                <div class="summary-row">
                  <dt class="summary-label">Server URL</dt>
                  <dd class="summary-value">
                    <span class="meta-url-value">${escapeHtml(server.endpoint)}</span>
                    <button
                      type="button"
                      class="inline-copy-btn"
                      id="copy-endpoint-btn"
                      aria-label="Copy server URL"
                      title="Copy server URL"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <rect x="9" y="9" width="11" height="11" rx="2"/>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                      </svg>
                    </button>
                  </dd>
                </div>
                <div class="summary-row">
                  <dt class="summary-label">Tools</dt>
                  <dd class="summary-value">${server.toolCount} tools available</dd>
                </div>
                <div class="summary-row">
                  <dt class="summary-label">Sign-in</dt>
                  <dd class="summary-value">${escapeHtml(authDetail)}</dd>
                </div>
              </dl>
            </div>

            <p class="install-card-label">Add it to your AI app</p>

            <div class="install-card">
              <div class="app-tablist" role="tablist" aria-label="AI app configuration">
                ${tabsHtml}
              </div>

              <div
                class="install-card-body"
                role="tabpanel"
                id="install-tabpanel"
                aria-labelledby="tab-${activeTabObj.id}"
              >
                <div class="snippet-bar">
                  <span class="snippet-caption" id="snippet-caption">${escapeHtml(activeTabObj.caption)}</span>
                  <button type="button" class="copy-snippet-btn" id="copy-snippet-btn" aria-label="Copy configuration snippet">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="11" height="11" rx="2"/>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                    </svg>
                    <span data-copy-label>Copy</span>
                  </button>
                </div>
                <pre class="snippet-code-wrap" tabindex="0"><code id="snippet-code">${escapeHtml(activeSnippet)}</code></pre>
              </div>
            </div>
          </section>

          <section class="detail-section" aria-labelledby="tools-heading">
            <h2 class="detail-section-heading" id="tools-heading">Tools</h2>
            <ul class="tools-list">
              ${toolsHtml}
            </ul>
          </section>

          <section class="detail-section" aria-labelledby="faq-heading">
            <h2 class="detail-section-heading" id="faq-heading">Questions about ${escapeHtml(server.name)}</h2>
            <ul class="faq-list">
              ${faqsHtml}
            </ul>
          </section>
        </div>

        <aside class="detail-rail" aria-label="Server metadata">
          <dl class="rail-list">
            <div class="rail-group">
              <dt class="rail-label">Publisher</dt>
              <dd class="rail-value">
                <span>${escapeHtml(server.publisher)}</span>
                ${verifiedBadge}
              </dd>
            </div>
            <div class="rail-group">
              <dt class="rail-label">How it runs</dt>
              <dd class="rail-value">${escapeHtml(howItRuns)}</dd>
            </div>
            <div class="rail-group">
              <dt class="rail-label">Authorization</dt>
              <dd class="rail-value">${escapeHtml(getAuthShortLabel(server.auth))}</dd>
            </div>
            <div class="rail-group">
              <dt class="rail-label">Version</dt>
              <dd class="rail-value">
                <span>${escapeHtml(server.version)}</span>
                <span class="rail-value-muted">· ${escapeHtml(server.updatedAt)}</span>
              </dd>
            </div>
          </dl>

          <hr class="rail-divider">
          <p class="rail-note">Server metadata is listed from the fictional MCP Shelf registry. Review requested tool permissions inside your AI app before connecting.</p>
        </aside>
      </div>
    `;

    wireDetailEvents(server);
  }

  function wireDetailEvents(server) {
    const shareBtn = document.getElementById("detail-share-btn");
    const installJumpBtn = document.getElementById("detail-install-jump");
    const copyEndpointBtn = document.getElementById("copy-endpoint-btn");
    const copySnippetBtn = document.getElementById("copy-snippet-btn");
    const snippetCaption = document.getElementById("snippet-caption");
    const snippetCode = document.getElementById("snippet-code");
    const tabpanel = document.getElementById("install-tabpanel");
    const tabs = Array.from(dom.detailView.querySelectorAll(".app-tab"));

    function selectTab(tabId, shouldFocus) {
      const tabObj = APP_TABS.find((t) => t.id === tabId) || APP_TABS[0];
      state.activeTab = tabObj.id;

      for (const tabEl of tabs) {
        const isActive = tabEl.dataset.appTab === tabObj.id;
        tabEl.setAttribute("aria-selected", isActive ? "true" : "false");
        tabEl.tabIndex = isActive ? 0 : -1;
        if (isActive) {
          tabEl.scrollIntoView({ block: "nearest", inline: "nearest" });
          if (shouldFocus) tabEl.focus();
        }
      }

      snippetCaption.textContent = tabObj.caption;
      snippetCode.textContent = getSnippetForTab(server, tabObj.id);
      tabpanel.setAttribute("aria-labelledby", `tab-${tabObj.id}`);
    }

    for (const tabEl of tabs) {
      tabEl.addEventListener("click", () => {
        selectTab(tabEl.dataset.appTab, false);
      });

      tabEl.addEventListener("keydown", (event) => {
        const idx = tabs.indexOf(tabEl);
        let nextIdx = null;
        if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIdx = 0;
        else if (event.key === "End") nextIdx = tabs.length - 1;

        if (nextIdx !== null) {
          event.preventDefault();
          selectTab(tabs[nextIdx].dataset.appTab, true);
        }
      });
    }

    if (installJumpBtn) {
      installJumpBtn.addEventListener("click", () => {
        const target = document.getElementById("install-section");
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        if (copySnippetBtn) {
          copySnippetBtn.focus({ preventScroll: true });
        }
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener("click", async () => {
        const shareValue = window.location.href || `#/server/${server.slug}`;
        await copyText(shareValue);
        shareBtn.classList.add("is-copied");
        shareBtn.setAttribute("aria-label", `Link copied for ${server.name}`);
        shareBtn.setAttribute("title", "Copied");
        if (shareBtn._resetTimer) clearTimeout(shareBtn._resetTimer);
        shareBtn._resetTimer = setTimeout(() => {
          shareBtn.classList.remove("is-copied");
          shareBtn.setAttribute("aria-label", `Copy link to ${server.name}`);
          shareBtn.setAttribute("title", "Copy link");
        }, 1800);
      });
    }

    if (copyEndpointBtn) {
      copyEndpointBtn.addEventListener("click", async () => {
        await copyText(server.endpoint);
        copyEndpointBtn.classList.add("is-copied");
        copyEndpointBtn.setAttribute("aria-label", "Server URL copied");
        copyEndpointBtn.setAttribute("title", "Copied");
        if (copyEndpointBtn._resetTimer) clearTimeout(copyEndpointBtn._resetTimer);
        copyEndpointBtn._resetTimer = setTimeout(() => {
          copyEndpointBtn.classList.remove("is-copied");
          copyEndpointBtn.setAttribute("aria-label", "Copy server URL");
          copyEndpointBtn.setAttribute("title", "Copy server URL");
        }, 1800);
      });
    }

    if (copySnippetBtn) {
      copySnippetBtn.addEventListener("click", async () => {
        await copyText(snippetCode.textContent || "");
        flashButtonLabel(copySnippetBtn, "Copied", "Copy");
      });
    }
  }

  function parseRoute() {
    const rawHash = window.location.hash || "#/";
    const match = rawHash.match(/^#\/server\/([^/?#]+)/);
    if (match) {
      const slug = decodeURIComponent(match[1]);
      const found = SERVERS.find((s) => s.slug === slug);
      if (found) {
        return { view: "detail", server: found };
      }
    }
    return { view: "home", server: null };
  }

  function applyRoute(shouldScrollTop) {
    const route = parseRoute();

    if (route.view === "detail" && route.server) {
      if (state.currentSlug !== route.server.slug) {
        state.activeTab = APP_TABS[0].id;
      }
      state.currentSlug = route.server.slug;
      dom.directoryView.hidden = true;
      dom.detailView.hidden = false;
      renderDetail(route.server);
      syncToolbarControls();
      document.title = `${route.server.name} — MCP Shelf`;
      if (shouldScrollTop) window.scrollTo(0, 0);
    } else {
      state.currentSlug = null;
      dom.detailView.hidden = true;
      dom.detailView.innerHTML = "";
      dom.directoryView.hidden = false;
      renderDirectory();
      document.title = "MCP Shelf — MCP Marketplace";
      if (shouldScrollTop) window.scrollTo(0, 0);
    }
  }

  // Event bindings
  dom.searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    renderDirectory();
  });

  dom.searchClear.addEventListener("click", () => {
    state.query = "";
    renderDirectory();
    dom.searchInput.focus();
  });

  for (const btn of dom.segmentButtons) {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter || "all";
      renderDirectory();
    });
  }

  for (const link of dom.navFilterLinks) {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      state.filter = link.dataset.navFilter || "all";
      if (window.location.hash !== "#/") {
        window.location.hash = "#/";
      } else {
        applyRoute(false);
      }
      renderDirectory();
    });
  }

  dom.brandHomeLink.addEventListener("click", (event) => {
    if (state.currentSlug) {
      // Preserve search/filter when returning via logo or browser back
      return;
    }
    event.preventDefault();
    state.query = "";
    state.filter = "all";
    renderDirectory();
  });

  dom.emptyResetBtn.addEventListener("click", () => {
    state.query = "";
    state.filter = "all";
    renderDirectory();
    dom.searchInput.focus();
  });

  // Submit preview dialog
  if (dom.openSubmitBtn && dom.submitDialog) {
    dom.openSubmitBtn.addEventListener("click", () => {
      dom.submitFeedback.hidden = true;
      dom.submitForm.reset();
      if (typeof dom.submitDialog.showModal === "function") {
        dom.submitDialog.showModal();
      } else {
        dom.submitDialog.setAttribute("open", "");
      }
    });

    const closeSubmit = () => {
      if (typeof dom.submitDialog.close === "function") {
        dom.submitDialog.close();
      } else {
        dom.submitDialog.removeAttribute("open");
      }
    };

    dom.closeSubmitBtn.addEventListener("click", closeSubmit);
    dom.cancelSubmitBtn.addEventListener("click", closeSubmit);

    // Light-dismiss fallback for browsers without closedby="any"
    dom.submitDialog.addEventListener("click", (event) => {
      if (event.target === dom.submitDialog) {
        closeSubmit();
      }
    });

    dom.submitForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(dom.submitForm);
      const name = String(formData.get("name") || "").trim();
      const publisher = String(formData.get("publisher") || "").trim();
      dom.submitFeedback.textContent = `Preview validated for "${name}" (${publisher}). Local demo only — no data was transmitted.`;
      dom.submitFeedback.hidden = false;
    });
  }

  window.addEventListener("hashchange", () => {
    applyRoute(true);
  });

  // Initial render
  applyRoute(false);
})();
