/* Dotfield Studio — Procedural Dot-Matrix Engine & Five-Route SPA */
(function () {
  "use strict";

  const STORAGE_THEME = "dotfield-studio-theme-v1";
  const STORAGE_PG = "dotfield-studio-playground-v1";

  const SWATCHES = {
    amber:  { label: "Amber",  hex: "#d97706", darkHex: "#f59e0b" },
    blue:   { label: "Blue",   hex: "#2563eb", darkHex: "#60a5fa" },
    teal:   { label: "Teal",   hex: "#0d9488", darkHex: "#2dd4bf" },
    purple: { label: "Purple", hex: "#7c3aed", darkHex: "#a78bfa" },
    green:  { label: "Green",  hex: "#16a34a", darkHex: "#4ade80" },
    orange: { label: "Orange", hex: "#ea580c", darkHex: "#fb923c" },
    red:    { label: "Red",    hex: "#dc2626", darkHex: "#f87171" },
    black:  { label: "Ink",    hex: "#17181a", darkHex: "#f2f2ef" }
  };

  const KIND_LABELS = {
    all: "All",
    loaders: "Loaders",
    progress: "Progress",
    results: "Results",
    effects: "Effects",
    simulations: "Simulations"
  };

  const PATTERNS = [
    {
      id: "ring",
      name: "Orbit Ring",
      kind: "loaders",
      useCase: "Cloud Syncing",
      descriptor: "dot-field · ring",
      height: "medium",
      cols: 11,
      rows: 11,
      shape: "circle",
      layout: "grid",
      color: "blue",
      speed: 1.0,
      value: 0.68,
      dotSize: 0.64,
      glow: 0.25,
      floor: 0.14,
      summary: "Traveling bright arc along a circular perimeter for steady background sync states."
    },
    {
      id: "equalizer",
      name: "Audio Bars",
      kind: "effects",
      useCase: "Voice Capture",
      descriptor: "dot-field · equalizer",
      height: "short",
      cols: 13,
      rows: 9,
      shape: "rounded",
      layout: "grid",
      color: "teal",
      speed: 1.15,
      value: 0.72,
      dotSize: 0.68,
      glow: 0.2,
      floor: 0.14,
      summary: "Multi-band harmonic columns responding to synthetic voice cadence."
    },
    {
      id: "heartbeat",
      name: "Pulse Trace",
      kind: "simulations",
      useCase: "Health Telemetry",
      descriptor: "dot-field · heartbeat",
      height: "tall",
      cols: 15,
      rows: 9,
      shape: "circle",
      layout: "grid",
      color: "red",
      speed: 1.0,
      value: 0.75,
      dotSize: 0.62,
      glow: 0.35,
      floor: 0.12,
      summary: "Sweeping cardiac waveform trace with a trailing phosphor fade across the matrix."
    },
    {
      id: "progress",
      name: "Linear Fill",
      kind: "progress",
      useCase: "Archive Export",
      descriptor: "dot-field · progress",
      height: "short",
      cols: 15,
      rows: 7,
      shape: "rounded",
      layout: "grid",
      color: "green",
      speed: 0.9,
      value: 0.74,
      dotSize: 0.68,
      glow: 0.18,
      floor: 0.15,
      summary: "Determinate left-to-right column fill with a soft shimmering leading edge."
    },
    {
      id: "metaballs",
      name: "Soft Metaballs",
      kind: "simulations",
      useCase: "Fluid Synthesis",
      descriptor: "dot-field · metaballs",
      height: "tall",
      cols: 13,
      rows: 13,
      shape: "circle",
      layout: "grid",
      color: "purple",
      speed: 0.95,
      value: 0.7,
      dotSize: 0.68,
      glow: 0.3,
      floor: 0.12,
      summary: "Three drifting scalar fields merging and separating organically inside a square lattice."
    },
    {
      id: "rain",
      name: "Signal Rain",
      kind: "effects",
      useCase: "Live Event Stream",
      descriptor: "dot-field · rain",
      height: "medium",
      cols: 13,
      rows: 13,
      shape: "square",
      layout: "grid",
      color: "teal",
      speed: 1.1,
      value: 0.65,
      dotSize: 0.6,
      glow: 0.2,
      floor: 0.11,
      summary: "Staggered vertical rainfall streaks indicating continuous telemetry ingestion."
    },
    {
      id: "glyph",
      name: "Dot Readout",
      kind: "results",
      useCase: "Status Ticker",
      descriptor: "dot-field · glyph",
      height: "short",
      cols: 15,
      rows: 9,
      shape: "rounded",
      layout: "grid",
      color: "black",
      speed: 0.85,
      value: 0.8,
      dotSize: 0.66,
      glow: 0.1,
      floor: 0.14,
      summary: "Compact pixel-font matrix cycling short status tokens (OK, GO, 98) with scanline dissolve."
    },
    {
      id: "radar",
      name: "Sweep Radar",
      kind: "simulations",
      useCase: "Region Discovery",
      descriptor: "dot-field · radar",
      height: "tall",
      cols: 13,
      rows: 13,
      shape: "circle",
      layout: "radial",
      color: "amber",
      speed: 1.0,
      value: 0.75,
      dotSize: 0.64,
      glow: 0.32,
      floor: 0.13,
      summary: "Rotating angular beam highlighting stationary beacon pings inside a circular mask."
    },
    {
      id: "wave",
      name: "Harmonic Wave",
      kind: "effects",
      useCase: "Signal Modulation",
      descriptor: "dot-field · wave",
      height: "medium",
      cols: 15,
      rows: 9,
      shape: "circle",
      layout: "grid",
      color: "blue",
      speed: 1.05,
      value: 0.7,
      dotSize: 0.64,
      glow: 0.22,
      floor: 0.13,
      summary: "Dual-phase sine ribbon undulating horizontally across a rectangular field."
    },
    {
      id: "check",
      name: "Verified Check",
      kind: "results",
      useCase: "Payment Cleared",
      descriptor: "dot-field · check",
      height: "short",
      cols: 11,
      rows: 11,
      shape: "circle",
      layout: "grid",
      color: "green",
      speed: 0.9,
      value: 0.85,
      dotSize: 0.66,
      glow: 0.24,
      floor: 0.14,
      summary: "Progressive checkmark stroke that locks in with a calm radial confirmation halo."
    },
    {
      id: "spinner",
      name: "Comet Spinner",
      kind: "loaders",
      useCase: "Build Queue",
      descriptor: "dot-field · spinner",
      height: "medium",
      cols: 11,
      rows: 11,
      shape: "circle",
      layout: "grid",
      color: "orange",
      speed: 1.2,
      value: 0.65,
      dotSize: 0.65,
      glow: 0.26,
      floor: 0.13,
      summary: "Tight radial spokes fading behind a bright leading wedge for compact busy indicators."
    },
    {
      id: "flock",
      name: "Swarm Flock",
      kind: "simulations",
      useCase: "Agent Routing",
      descriptor: "dot-field · flock",
      height: "tall",
      cols: 13,
      rows: 13,
      shape: "circle",
      layout: "grid",
      color: "purple",
      speed: 1.0,
      value: 0.72,
      dotSize: 0.62,
      glow: 0.28,
      floor: 0.12,
      summary: "Coordinated particle cluster tracing figure-eight trajectories with soft neighbor trails."
    },
    {
      id: "dial",
      name: "Radial Meter",
      kind: "progress",
      useCase: "Quota Capacity",
      descriptor: "dot-field · dial",
      height: "medium",
      cols: 13,
      rows: 13,
      shape: "circle",
      layout: "radial",
      color: "amber",
      speed: 0.85,
      value: 0.72,
      dotSize: 0.64,
      glow: 0.22,
      floor: 0.15,
      summary: "Clockwise gauge ring controlled directly by the normalized progress value."
    },
    {
      id: "spiral",
      name: "Vortex Spiral",
      kind: "loaders",
      useCase: "Model Indexing",
      descriptor: "dot-field · spiral",
      height: "short",
      cols: 13,
      rows: 13,
      shape: "diamond",
      layout: "grid",
      color: "purple",
      speed: 1.1,
      value: 0.7,
      dotSize: 0.62,
      glow: 0.22,
      floor: 0.13,
      summary: "Two-arm Archimedean spiral pulling luminance smoothly toward the grid center."
    },
    {
      id: "beacon",
      name: "Ripple Beacon",
      kind: "effects",
      useCase: "Edge Broadcast",
      descriptor: "dot-field · beacon",
      height: "tall",
      cols: 13,
      rows: 13,
      shape: "circle",
      layout: "grid",
      color: "orange",
      speed: 0.95,
      value: 0.7,
      dotSize: 0.62,
      glow: 0.26,
      floor: 0.12,
      summary: "Concentric waves radiating outward from the center cell at even intervals."
    },
    {
      id: "bars",
      name: "Step Progress",
      kind: "progress",
      useCase: "Pipeline Stages",
      descriptor: "dot-field · steps",
      height: "short",
      cols: 13,
      rows: 9,
      shape: "square",
      layout: "grid",
      color: "blue",
      speed: 0.9,
      value: 0.68,
      dotSize: 0.64,
      glow: 0.18,
      floor: 0.14,
      summary: "Ascending staircase columns lighting sequentially as milestone thresholds complete."
    },
    {
      id: "cross",
      name: "Alert Cross",
      kind: "results",
      useCase: "Retry Required",
      descriptor: "dot-field · alert",
      height: "medium",
      cols: 11,
      rows: 11,
      shape: "rounded",
      layout: "grid",
      color: "red",
      speed: 0.95,
      value: 0.8,
      dotSize: 0.66,
      glow: 0.24,
      floor: 0.14,
      summary: "Crisp diagonal X mark with subtle breathing emphasis for error or blocked states."
    },
    {
      id: "hourglass",
      name: "Sand Timer",
      kind: "progress",
      useCase: "Session Window",
      descriptor: "dot-field · timer",
      height: "tall",
      cols: 11,
      rows: 13,
      shape: "diamond",
      layout: "grid",
      color: "amber",
      speed: 0.85,
      value: 0.62,
      dotSize: 0.62,
      glow: 0.2,
      floor: 0.14,
      summary: "Symmetric hourglass contour transferring illuminated grains from top chamber to base."
    },
    {
      id: "orbit",
      name: "Dual Orbit",
      kind: "loaders",
      useCase: "Peer Handshake",
      descriptor: "dot-field · orbit",
      height: "short",
      cols: 13,
      rows: 13,
      shape: "circle",
      layout: "grid",
      color: "black",
      speed: 1.05,
      value: 0.7,
      dotSize: 0.62,
      glow: 0.16,
      floor: 0.14,
      summary: "Counter-rotating elliptical nodes orbiting a calm anchor core."
    },
    {
      id: "sparkles",
      name: "Star Shimmer",
      kind: "effects",
      useCase: "Draft Polish",
      descriptor: "dot-field · shimmer",
      height: "medium",
      cols: 13,
      rows: 13,
      shape: "diamond",
      layout: "grid",
      color: "amber",
      speed: 1.0,
      value: 0.72,
      dotSize: 0.64,
      glow: 0.3,
      floor: 0.12,
      summary: "Deterministic twinkling star clusters with four-point diamond cross highlights."
    },
    {
      id: "shield",
      name: "Lock Badge",
      kind: "results",
      useCase: "Key Verified",
      descriptor: "dot-field · shield",
      height: "medium",
      cols: 11,
      rows: 11,
      shape: "rounded",
      layout: "grid",
      color: "teal",
      speed: 0.85,
      value: 0.82,
      dotSize: 0.66,
      glow: 0.22,
      floor: 0.14,
      summary: "Protective crest silhouette swept by a diagonal verification sheen."
    },
    {
      id: "matrix",
      name: "Diagonal Scan",
      kind: "loaders",
      useCase: "Asset Audit",
      descriptor: "dot-field · scan",
      height: "short",
      cols: 13,
      rows: 13,
      shape: "square",
      layout: "grid",
      color: "green",
      speed: 1.1,
      value: 0.68,
      dotSize: 0.6,
      glow: 0.18,
      floor: 0.13,
      summary: "Crisp diagonal sweeping band scanning evenly across every row and column."
    },
    {
      id: "pendulum",
      name: "Phase Pendulum",
      kind: "simulations",
      useCase: "Cadence Sync",
      descriptor: "dot-field · pendulum",
      height: "medium",
      cols: 15,
      rows: 9,
      shape: "circle",
      layout: "grid",
      color: "orange",
      speed: 1.0,
      value: 0.75,
      dotSize: 0.64,
      glow: 0.24,
      floor: 0.13,
      summary: "Coupled oscillators drifting in and out of phase like a row of hanging pendulums."
    },
    {
      id: "upload",
      name: "Transfer Arrow",
      kind: "progress",
      useCase: "Bundle Upload",
      descriptor: "dot-field · transfer",
      height: "short",
      cols: 11,
      rows: 11,
      shape: "rounded",
      layout: "grid",
      color: "black",
      speed: 1.0,
      value: 0.76,
      dotSize: 0.66,
      glow: 0.15,
      floor: 0.14,
      summary: "Upward chevron motion conveying active payload transfer with subtle base floor."
    }
  ];

  const HOME_GALLERY_IDS = [
    "ring", "equalizer", "heartbeat",
    "progress", "metaballs", "rain",
    "glyph", "radar", "wave",
    "check", "spinner", "flock",
    "dial", "spiral", "beacon",
    "bars", "cross", "hourglass",
    "orbit", "sparkles", "shield"
  ];

  const TOOLKIT_TARGETS = [
    { id: "canvas",   label: "Canvas 2D Surface",  pattern: "ring",      shape: "circle",  renderer: "canvas" },
    { id: "pixel",    label: "Crisp Pixel Grid",   pattern: "glyph",     shape: "square",  renderer: "pixel" },
    { id: "bloom",    label: "Soft Bloom Layer",   pattern: "metaballs", shape: "circle",  renderer: "bloom" },
    { id: "radial",   label: "Radial Dial Mask",   pattern: "radar",     shape: "circle",  renderer: "canvas" },
    { id: "ribbon",   label: "Compact Strip Bar",  pattern: "progress",  shape: "rounded", renderer: "canvas" },
    { id: "diamond",  label: "Diamond Lattice",    pattern: "sparkles",  shape: "diamond", renderer: "bloom" },
    { id: "signal",   label: "Telemetry Trace",    pattern: "heartbeat", shape: "circle",  renderer: "canvas" },
    { id: "feedback", label: "Result Feedback",    pattern: "check",     shape: "rounded", renderer: "canvas" }
  ];

  const FAQ_ITEMS = [
    {
      id: "faq-1",
      q: "How does Dotfield Studio render animated patterns without external dependencies?",
      a: "Every preview uses a lightweight procedural 2D canvas evaluator built directly into the local script. Each frame computes a normalized intensity value per coordinate from time, grid layout, and your active controls, keeping rendering crisp at high pixel densities with zero network requests."
    },
    {
      id: "faq-2",
      q: "Can I customize grid density, dot shape, and color tones for my own interface?",
      a: "Yes. Open the Playground to adjust grid dimensions from 7x7 up to 19x19, switch between grid, radial, strip, and diamond layouts, pick circle, square, rounded, or diamond glyphs, and fine-tune dot scale, glow, inactive floor opacity, playback speed, and progress value."
    },
    {
      id: "faq-3",
      q: "What happens when a visitor enables reduced motion in their system settings?",
      a: "Dotfield Studio detects the prefers-reduced-motion media query automatically. Continuous background animations pause on a clear, high-contrast representative frame, while manual interactions like scrubbing the Playground timeline or pressing Replay still respond immediately."
    },
    {
      id: "faq-4",
      q: "How are presets shared or saved between sessions?",
      a: "All Playground adjustments and your light or dark theme preference persist automatically in browser localStorage. You can also copy a compact declarative preset string from any Examples card or switch between the Preset, Notes, and Share tabs below the Playground stage."
    },
    {
      id: "faq-5",
      q: "Which pattern categories are included in the studio catalog?",
      a: "The catalog spans 24 original patterns grouped into five practical categories: Loaders for indeterminate waiting states, Progress for determinate fill and meters, Results for checkmarks and alerts, Effects for ambient motion, and Simulations for telemetry, radar, and particle fields."
    },
    {
      id: "faq-6",
      q: "Does dark mode preserve contrast across all eight dot color swatches?",
      a: "Each color swatch defines tuned light-surface and dark-surface values. The neutral ink swatch adapts automatically to near-black on light cards and warm off-white on dark stages, ensuring inactive floors and active highlights remain legible in both themes."
    }
  ];

  const DOC_GROUPS = [
    {
      group: "Getting Started",
      items: [
        { id: "quickstart", title: "Studio Overview" },
        { id: "presets", title: "Preset Notation" }
      ]
    },
    {
      group: "Design Tokens",
      items: [
        { id: "geometry", title: "Grid & Geometry" },
        { id: "palettes", title: "Color & Contrast" }
      ]
    },
    {
      group: "Motion & Craft",
      items: [
        { id: "accessibility", title: "Reduced Motion & A11y" },
        { id: "engine-link", title: "Engine Pipeline →", route: "engine" }
      ]
    }
  ];

  const DOC_ARTICLES = {
    quickstart: {
      title: "Studio Overview",
      group: "Getting Started",
      lead: "Dotfield Studio organizes tactile dot-matrix indicators around a single deterministic coordinate model so every loader, meter, and ambient status badge feels cohesive.",
      meta: ["Spec v2.4", "24 Patterns", "Zero external assets"],
      calloutTitle: "Declarative Preset Blueprint",
      calloutCode: "preset dotfield/ring-orbit { layout: grid 11x11; shape: circle 64%; color: blue; floor: 14%; speed: 1.0x; }",
      sections: [
        {
          id: "mental-model",
          heading: "Coordinate Mental Model",
          body: [
            "Every pattern in Dotfield Studio treats a display area as an ordered grid of discrete cells. Rather than drawing bespoke vector paths per state, the evaluator assigns each cell an intensity scalar between <code>0.0</code> and <code>1.0</code>.",
            "Inactive cells never vanish completely: they rest at a subtle <code>floor</code> opacity so the underlying matrix structure stays legible before, during, and after motion."
          ],
          list: [
            "Consistent spatial rhythm across cards, toolbar badges, and full-stage previews.",
            "Instant layout re-masking between Cartesian grids, circular dials, strips, and diamonds.",
            "Predictable frame timing that scrubs cleanly forward or backward along a normalized timeline."
          ]
        },
        {
          id: "anatomy",
          heading: "Pattern Anatomy",
          body: [
            "A complete studio preset pairs a pattern kernel with six visual parameters: <code>layout</code>, <code>shape</code>, <code>dotSize</code>, <code>floor</code>, <code>glow</code>, and <code>color</code>. Keeping these orthogonal lets teams match a calm editorial surface or a high-contrast dark console without rewriting motion math."
          ],
          codeTitle: "preset.spec.json",
          code: `{
  "studio": "dotfield-studio",
  "pattern": "ring",
  "layout": { "mode": "grid", "cols": 11, "rows": 11 },
  "dots": { "shape": "circle", "scale": 0.64, "floor": 0.14, "glow": 0.25 },
  "motion": { "speed": 1.0, "loop": true, "value": 0.68 },
  "color": "blue"
}`
        },
        {
          id: "surfaces",
          heading: "Light and Dark Surfaces",
          body: [
            "Preview cards sit on pure white containers framed by a warm off-white page canvas (<code>#fcfcfb</code>) and muted <code>#f4f4f1</code> caption strips. In dark mode, surfaces step down to charcoal layers while active swatches brighten slightly to preserve perceptual luminance."
          ]
        }
      ],
      prev: null,
      next: { id: "presets", title: "Preset Notation" }
    },
    presets: {
      title: "Preset Notation",
      group: "Getting Started",
      lead: "Compact single-line preset tokens let designers capture a configured Playground state and paste it into design notes, tickets, or component specs.",
      meta: ["Notation v2", "Human-readable", "Copy ready"],
      calloutTitle: "Single-Line Preset Token",
      calloutCode: "preset: dotfield/equalizer layout=grid cols=13 rows=9 shape=rounded color=teal speed=1.15 value=72%",
      sections: [
        {
          id: "token-grammar",
          heading: "Token Grammar",
          body: [
            "Each preset string begins with the <code>preset:</code> prefix followed by the pattern identifier and space-separated key-value pairs. Omitted keys fall back to the pattern defaults defined in the studio catalog."
          ],
          list: [
            "<code>layout</code> — accepts <code>grid</code>, <code>radial</code>, <code>strip</code>, or <code>diamond</code>.",
            "<code>shape</code> — accepts <code>circle</code>, <code>square</code>, <code>rounded</code>, or <code>diamond</code>.",
            "<code>color</code> — selects one of the eight calibrated swatches (<code>amber</code> through <code>black</code>).",
            "<code>value</code> — sets the normalized fill or modulation level from <code>0%</code> to <code>100%</code>."
          ]
        },
        {
          id: "preset-examples",
          heading: "Reference Presets",
          body: [
            "Below are three ready-to-reference configurations spanning indeterminate loading, determinate progress, and result confirmation."
          ],
          codeTitle: "catalog-samples.txt",
          code: `preset: dotfield/spinner layout=grid cols=11 rows=11 shape=circle color=orange speed=1.20
preset: dotfield/dial    layout=radial cols=13 rows=13 shape=circle color=amber value=72%
preset: dotfield/check   layout=grid cols=11 rows=11 shape=circle color=green value=85%`
        }
      ],
      prev: { id: "quickstart", title: "Studio Overview" },
      next: { id: "geometry", title: "Grid & Geometry" }
    },
    geometry: {
      title: "Grid & Geometry",
      group: "Design Tokens",
      lead: "Choose odd-numbered grid dimensions for centered symmetry, or wide aspect ratios for horizontal waveforms and progress ribbons.",
      meta: ["7x7 to 19x19", "4 Layout Masks", "HiDPI scaled"],
      calloutTitle: "Centered Symmetry Rule",
      calloutCode: "recommended: odd grid counts (9, 11, 13, 15) align radial hubs cleanly on the central cell",
      sections: [
        {
          id: "layout-masks",
          heading: "Layout Masks",
          body: [
            "Dotfield Studio applies layout masking after normalizing each dot coordinate into <code>[-1, 1]</code> space. Masked cells are skipped before paint, producing crisp geometric silhouettes without distorting cell spacing."
          ],
          list: [
            "<strong>Grid</strong>: Full rectangular matrix ideal for equalizers, waves, and status glyphs.",
            "<strong>Radial</strong>: Circular aperture clipping corners where radial distance exceeds <code>1.02</code>.",
            "<strong>Strip</strong>: Compact five-row horizontal bar for tight toolbars and inline progress slots.",
            "<strong>Diamond</strong>: Rhombus aperture bounded by Manhattan radius <code>|x| + |y| &lt;= 1.08</code>."
          ]
        },
        {
          id: "cell-pitch",
          heading: "Cell Pitch & Dot Scale",
          body: [
            "Dot scale is expressed as a percentage of cell pitch (<code>25%</code> to <code>95%</code>). Values between <code>58%</code> and <code>70%</code> preserve comfortable whitespace around each dot while keeping active shapes solid from reading distance."
          ],
          codeTitle: "geometry-metrics.txt",
          code: `pitch  = min(stageWidth / cols, stageHeight / rows)
radius = (pitch * dotScale) / 2
floor  = clamp(inactiveOpacity, 0.05, 0.45)`
        }
      ],
      prev: { id: "presets", title: "Preset Notation" },
      next: { id: "palettes", title: "Color & Contrast" }
    },
    palettes: {
      title: "Color & Contrast",
      group: "Design Tokens",
      lead: "Eight calibrated accent tones pair high-clarity active dots with restrained inactive floors across warm light paper and cool dark charcoal.",
      meta: ["8 Swatches", "Adaptive Ink", "Dual Theme"],
      calloutTitle: "Swatch Calibration Summary",
      calloutCode: "swatches: amber(#d97706) blue(#2563eb) teal(#0d9488) purple(#7c3aed) green(#16a34a) orange(#ea580c) red(#dc2626) black(#17181a)",
      sections: [
        {
          id: "semantic-mapping",
          heading: "Semantic Mapping",
          body: [
            "Assign colors consistently by intent so users recognize state changes in peripheral vision before reading a label."
          ],
          list: [
            "<strong>Blue &amp; Ink</strong>: Neutral processing, sync activity, and baseline status tickers.",
            "<strong>Green &amp; Teal</strong>: Completed checks, verified badges, and live voice/stream telemetry.",
            "<strong>Amber &amp; Orange</strong>: Capacity meters, timers, radar sweeps, and active build queues.",
            "<strong>Red &amp; Purple</strong>: Attention alerts, cardiac traces, and generative or spatial simulations."
          ]
        },
        {
          id: "floor-contrast",
          heading: "Inactive Floor Guidance",
          body: [
            "Keep the inactive floor between <code>10%</code> and <code>18%</code> on white cards so resting dots read as a quiet structural grid rather than visual noise. Increase glow moderately (<code>20%–35%</code>) on dark stages to give active dots a soft optical bloom."
          ]
        }
      ],
      prev: { id: "geometry", title: "Grid & Geometry" },
      next: { id: "accessibility", title: "Reduced Motion & A11y" }
    },
    accessibility: {
      title: "Reduced Motion & A11y",
      group: "Motion & Craft",
      lead: "Accessible motion indicators pair readable labels, visible keyboard focus rings, and graceful static fallbacks for motion-sensitive readers.",
      meta: ["WCAG Focus", "Reduced Motion", "ARIA Roles"],
      calloutTitle: "Canvas Accessibility Attributes",
      calloutCode: '<canvas role="img" aria-label="Orbit Ring animated dot-matrix loader in blue"></canvas>',
      sections: [
        {
          id: "motion-preferences",
          heading: "Respecting Reduced Motion",
          body: [
            "When <code>prefers-reduced-motion: reduce</code> is active, continuous loops freeze on a legible mid-cycle frame rather than flashing or spinning rapidly. Manual scrubbing and Replay controls remain fully functional so users stay in control."
          ]
        },
        {
          id: "assistive-labels",
          heading: "Labels and Controls",
          body: [
            "Every interactive canvas carries <code>role=\"img\"</code> and a descriptive <code>aria-label</code> summarizing the pattern name and intent. Icon-only actions such as theme toggles, mobile menu triggers, sliders buttons, and swatch chips include explicit accessible names."
          ],
          list: [
            "Accordions expose state through <code>aria-expanded</code> on heading buttons.",
            "Tabs follow <code>tablist</code>, <code>tab</code>, and <code>tabpanel</code> semantics.",
            "Keyboard focus outlines remain clearly visible across both light and dark themes."
          ]
        }
      ],
      prev: { id: "palettes", title: "Color & Contrast" },
      next: { route: "engine", title: "Engine Pipeline" }
    }
  };

  // Compact 5x7 dot-matrix glyphs for "OK", "GO", "98"
  const BITMAP_FONT = {
    O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
    K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
    G: ["01110", "10001", "10000", "10111", "10001", "10001", "01110"],
    "9": ["01110", "10001", "10001", "01111", "00001", "10001", "01110"],
    "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"]
  };

  const DEFAULT_PG = {
    patternId: "ring",
    search: "",
    kind: "all",
    layout: "grid",
    gridSize: 11,
    shape: "circle",
    dotSize: 64,
    glow: 25,
    floor: 14,
    color: "blue",
    speed: 1.0,
    value: 68,
    renderer: "canvas",
    bgMode: "light",
    zoom: 100,
    loop: true,
    codeTab: "preset"
  };

  // Global application state
  const state = {
    route: "home",
    examplesFilter: "all",
    activeDocId: "quickstart",
    docsSidebarCollapsed: false,
    engineTab: "preview",
    engineDemoStart: performance.now(),
    activeToolkit: null,
    pg: loadPlaygroundState(),
    pgPlaying: true,
    pgPhase: 0.18, // 0..1 normalized timeline position
    lastFrameTime: performance.now(),
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches
  };

  const activeCanvases = new Set();

  function loadPlaygroundState() {
    try {
      const raw = localStorage.getItem(STORAGE_PG);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return Object.assign({}, DEFAULT_PG, parsed);
        }
      }
    } catch (e) {}
    return Object.assign({}, DEFAULT_PG);
  }

  function savePlaygroundState() {
    try {
      localStorage.setItem(STORAGE_PG, JSON.stringify(state.pg));
    } catch (e) {}
  }

  function getPatternById(id) {
    return PATTERNS.find((p) => p.id === id) || PATTERNS[0];
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function frac(x) {
    return x - Math.floor(x);
  }

  function isDarkThemeActive() {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark") return true;
    if (attr === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function applyTheme(mode) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (mode === "dark" || mode === "light") {
      document.documentElement.setAttribute("data-theme", mode);
      if (meta) meta.content = mode;
      try {
        localStorage.setItem(STORAGE_THEME, mode);
      } catch (e) {}
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (meta) meta.content = "light dark";
      try {
        localStorage.removeItem(STORAGE_THEME);
      } catch (e) {}
    }
    renderAllCanvasesNow();
  }

  function toggleTheme() {
    const next = isDarkThemeActive() ? "light" : "dark";
    applyTheme(next);
    showToast(next === "dark" ? "Switched to dark theme" : "Switched to light theme");
  }

  window.addEventListener("storage", function (ev) {
    if (ev.key === STORAGE_THEME) {
      if (ev.newValue === "dark" || ev.newValue === "light") {
        document.documentElement.setAttribute("data-theme", ev.newValue);
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.content = ev.newValue;
      } else {
        document.documentElement.removeAttribute("data-theme");
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.content = "light dark";
      }
      renderAllCanvasesNow();
    }
  });

  // =========================================================================
  // DOT-MATRIX FIELD EVALUATOR (24 PROCEDURAL PATTERNS)
  // =========================================================================
  function evalPattern(type, nx, ny, c, r, cols, rows, t, val) {
    const dist = Math.hypot(nx, ny);
    const angle = Math.atan2(ny, nx); // -PI..PI
    const normAngle = (angle + Math.PI) / (Math.PI * 2); // 0..1
    const u = cols > 1 ? c / (cols - 1) : 0.5;
    const v = rows > 1 ? r / (rows - 1) : 0.5;
    const mod = 0.45 + val * 0.75; // value modulation for non-progress patterns

    switch (type) {
      case "ring": {
        const ringBand = Math.exp(-Math.pow((dist - 0.72) / 0.17, 2));
        const head = frac(t * 0.42);
        const diff = frac(head - normAngle);
        const tail = Math.pow(clamp(1 - diff * (1.25 / clamp(mod, 0.5, 1.3)), 0, 1), 2.2);
        return clamp(ringBand * (0.12 + 0.95 * tail), 0, 1);
      }

      case "equalizer": {
        const freq = Math.sin(t * 3.1 + c * 0.85) * 0.34 + Math.cos(t * 1.9 - c * 1.35) * 0.24 + 0.52;
        const barH = clamp(freq * (0.35 + val * 0.85), 0.12, 0.98);
        const fromBottom = 1 - v;
        if (fromBottom <= barH) {
          const tipGlow = fromBottom > barH - 0.18 ? 1.0 : 0.78;
          return tipGlow;
        }
        return 0;
      }

      case "heartbeat": {
        const sweep = frac(t * 0.48);
        const dx = frac(sweep - u);
        const trail = Math.pow(clamp(1 - dx * 1.45, 0, 1), 2.4);
        const p = frac(u * 1.15);
        let waveY = 0;
        if (p > 0.22 && p < 0.30) waveY = -0.18 * Math.sin(((p - 0.22) / 0.08) * Math.PI);
        else if (p >= 0.34 && p < 0.40) waveY = 0.22;
        else if (p >= 0.40 && p < 0.47) waveY = -0.82 * Math.sin(((p - 0.40) / 0.07) * Math.PI);
        else if (p >= 0.47 && p < 0.54) waveY = 0.48 * Math.sin(((p - 0.47) / 0.07) * Math.PI);
        else if (p >= 0.62 && p < 0.76) waveY = -0.26 * Math.sin(((p - 0.62) / 0.14) * Math.PI);
        const scaledY = waveY * (0.55 + val * 0.55);
        const line = Math.exp(-Math.pow((ny - scaledY) / 0.22, 2));
        return clamp(line * (0.18 + 0.95 * trail), 0, 1);
      }

      case "progress": {
        const animatedFill = clamp(val * 0.82 + 0.18 * (0.5 + 0.5 * Math.sin(t * 1.4)), 0.04, 1);
        const inBand = Math.abs(ny) < 0.58 ? 1 : 0.2;
        if (u <= animatedFill) {
          const edge = Math.exp(-Math.pow((u - animatedFill) / 0.11, 2));
          return clamp((0.72 + 0.28 * edge) * inBand, 0, 1);
        }
        return 0;
      }

      case "metaballs": {
        const b1x = Math.cos(t * 0.9) * 0.48;
        const b1y = Math.sin(t * 1.15) * 0.44;
        const b2x = Math.cos(t * -0.75 + 2.1) * 0.46;
        const b2y = Math.sin(t * 0.85 + 1.2) * 0.48;
        const b3x = Math.sin(t * 1.3 + 4.0) * 0.35;
        const b3y = Math.cos(t * -1.05 + 3.0) * 0.35;
        const f =
          0.14 / (0.06 + Math.pow(nx - b1x, 2) + Math.pow(ny - b1y, 2)) +
          0.14 / (0.06 + Math.pow(nx - b2x, 2) + Math.pow(ny - b2y, 2)) +
          0.11 / (0.06 + Math.pow(nx - b3x, 2) + Math.pow(ny - b3y, 2));
        const threshold = 1.65 - val * 0.65;
        return clamp((f - threshold) * 1.15, 0, 1);
      }

      case "rain": {
        const colSeed = frac(Math.sin(c * 12.9898) * 43758.5453);
        const dropSpeed = 0.55 + colSeed * 0.7;
        const head = frac(t * dropSpeed + colSeed * 3.7);
        const dy = frac(head - v);
        const len = 0.25 + val * 0.45;
        if (dy < len) {
          return Math.pow(1 - dy / len, 1.8);
        }
        return 0;
      }

      case "glyph": {
        const words = ["OK", "GO", "98"];
        const wordIdx = Math.floor(t * 0.45) % words.length;
        const pair = words[wordIdx];
        const rowOff = Math.floor((rows - 7) / 2);
        const colOff = Math.floor((cols - 11) / 2);
        const gr = r - rowOff;
        const gc = c - colOff;
        let on = 0;
        if (gr >= 0 && gr < 7) {
          if (gc >= 0 && gc < 5) {
            on = BITMAP_FONT[pair[0]][gr][gc] === "1" ? 1 : 0;
          } else if (gc >= 6 && gc < 11) {
            on = BITMAP_FONT[pair[1]][gr][gc - 6] === "1" ? 1 : 0;
          }
        }
        const phase = frac(t * 0.45);
        const dissolve = phase > 0.88 ? 1 - (phase - 0.88) / 0.12 : phase < 0.12 ? phase / 0.12 : 1;
        const scan = 0.82 + 0.18 * Math.sin(t * 5 - r * 0.7);
        return clamp(on * dissolve * scan * (0.5 + val * 0.55), 0, 1);
      }

      case "radar": {
        if (dist > 1.04) return 0;
        const sweep = frac(t * 0.38);
        const diff = frac(sweep - normAngle);
        const cone = Math.pow(clamp(1 - diff * 2.4, 0, 1), 2.1);
        const rim = Math.exp(-Math.pow((dist - 0.88) / 0.11, 2)) * 0.35;
        const ping1 = Math.exp(-Math.pow(Math.hypot(nx - 0.38, ny + 0.25) / 0.16, 2));
        const ping2 = Math.exp(-Math.pow(Math.hypot(nx + 0.42, ny - 0.32) / 0.16, 2));
        const pings = (ping1 + ping2) * clamp(cone * 1.4, 0.15, 1) * (0.5 + val * 0.6);
        return clamp(cone * 0.78 + rim + pings, 0, 1);
      }

      case "wave": {
        const amp = 0.28 + val * 0.48;
        const y1 = Math.sin(nx * 3.1 - t * 2.8) * amp;
        const y2 = Math.cos(nx * 2.4 + t * 2.1) * (amp * 0.6);
        const d1 = Math.exp(-Math.pow((ny - y1) / 0.24, 2));
        const d2 = Math.exp(-Math.pow((ny - y2) / 0.26, 2)) * 0.55;
        return clamp(Math.max(d1, d2), 0, 1);
      }

      case "check": {
        // Checkmark segments in [-1, 1]
        const seg1 = distToSegment(nx, ny, -0.58, 0.04, -0.14, 0.48);
        const seg2 = distToSegment(nx, ny, -0.14, 0.48, 0.62, -0.44);
        const cycle = frac(t * 0.35);
        const reveal = clamp(cycle * 1.8, 0, 1);
        let mark = 0;
        if (reveal > 0.05) {
          const p1 = clamp(reveal / 0.4, 0, 1);
          const p2 = clamp((reveal - 0.4) / 0.6, 0, 1);
          const m1 = nx <= -0.58 + 0.44 * p1 + 0.12 ? Math.exp(-Math.pow(seg1 / 0.19, 2)) : 0;
          const m2 = p2 > 0 && nx <= -0.14 + 0.76 * p2 + 0.12 ? Math.exp(-Math.pow(seg2 / 0.19, 2)) : 0;
          mark = Math.max(m1, m2);
        }
        const halo = Math.exp(-Math.pow((dist - (0.3 + cycle * 0.75)) / 0.16, 2)) * 0.32 * (1 - cycle);
        return clamp((mark + halo) * (0.55 + val * 0.5), 0, 1);
      }

      case "spinner": {
        const inner = dist > 0.26 && dist < 0.94 ? 1 : 0;
        const rot = frac(t * 0.65);
        const diff = frac(rot - normAngle);
        const wedge = Math.pow(clamp(1 - diff * 1.5, 0, 1), 2.6);
        const spoke = 0.65 + 0.35 * Math.cos(angle * 8);
        return clamp(inner * wedge * spoke * (0.65 + val * 0.45), 0, 1);
      }

      case "flock": {
        let sum = 0;
        for (let i = 0; i < 6; i++) {
          const phase = t * (0.95 + i * 0.07) + i * 1.05;
          const bx = Math.sin(phase) * 0.68;
          const by = Math.sin(phase * 2 + i * 0.4) * 0.46;
          sum += Math.exp(-Math.pow(Math.hypot(nx - bx, ny - by) / (0.19 + val * 0.08), 2));
        }
        return clamp(sum * 0.85, 0, 1);
      }

      case "dial": {
        const ring = Math.exp(-Math.pow((dist - 0.74) / 0.18, 2));
        const cw = frac((angle + Math.PI / 2) / (Math.PI * 2));
        const fill = clamp(val * 0.85 + 0.15 * (0.5 + 0.5 * Math.sin(t * 1.2)), 0.05, 1);
        const lit = cw <= fill ? 1 : 0;
        const headGlow = Math.exp(-Math.pow(Math.abs(cw - fill) / 0.06, 2));
        const centerDot = dist < 0.18 ? 0.65 : 0;
        return clamp(ring * Math.max(lit * 0.85, headGlow) + centerDot, 0, 1);
      }

      case "spiral": {
        const twist = Math.sin(dist * 7.5 - angle * 2 - t * 3.8);
        const falloff = clamp(1.12 - dist * 0.75, 0, 1);
        return clamp(((twist + 1) * 0.5) * falloff * (0.5 + val * 0.6), 0, 1);
      }

      case "beacon": {
        const r1 = frac(t * 0.55);
        const r2 = frac(t * 0.55 + 0.5);
        const w1 = Math.exp(-Math.pow((dist - r1 * 1.1) / 0.15, 2)) * (1 - r1 * 0.65);
        const w2 = Math.exp(-Math.pow((dist - r2 * 1.1) / 0.15, 2)) * (1 - r2 * 0.65);
        const core = Math.exp(-Math.pow(dist / 0.22, 2)) * 0.9;
        return clamp(Math.max(core, w1, w2) * (0.55 + val * 0.5), 0, 1);
      }

      case "bars": {
        const steps = 5;
        const idx = Math.floor(u * steps * 0.999);
        const maxH = (idx + 1) / steps;
        const progressLevel = clamp(val * 0.85 + 0.15 * (0.5 + 0.5 * Math.sin(t * 1.6)), 0.1, 1);
        const activeStep = u <= progressLevel;
        const fromBottom = 1 - v;
        if (fromBottom <= maxH * 0.92) {
          const pulse = activeStep ? 0.78 + 0.22 * Math.sin(t * 3.2 - idx * 0.8) : 0.16;
          return pulse;
        }
        return 0;
      }

      case "cross": {
        const s1 = distToSegment(nx, ny, -0.52, -0.52, 0.52, 0.52);
        const s2 = distToSegment(nx, ny, 0.52, -0.52, -0.52, 0.52);
        const xMark = Math.exp(-Math.pow(Math.min(s1, s2) / 0.2, 2));
        const breathe = 0.62 + 0.38 * (0.5 + 0.5 * Math.sin(t * 3.0));
        return clamp(xMark * breathe * (0.55 + val * 0.5), 0, 1);
      }

      case "hourglass": {
        const inCone = Math.abs(nx) <= Math.abs(ny) * 0.92 + 0.12 && Math.abs(ny) <= 0.88;
        if (!inCone) return 0;
        const border = Math.abs(Math.abs(ny) - 0.86) < 0.12 || Math.abs(Math.abs(nx) - (Math.abs(ny) * 0.92 + 0.1)) < 0.14;
        const sandCycle = frac(t * 0.35 + val * 0.4);
        const topFull = ny < 0 && -ny > sandCycle * 0.85;
        const botFull = ny > 0 && ny > (1 - sandCycle) * 0.85;
        const stream = Math.abs(nx) < 0.14 && ny > 0 && ny < (1 - sandCycle) * 0.85 && Math.sin(t * 12 - r * 1.6) > 0;
        return border ? 0.45 : (topFull || botFull || stream ? 0.95 : 0.08);
      }

      case "orbit": {
        const n1x = Math.cos(t * 1.6) * 0.72;
        const n1y = Math.sin(t * 1.6) * 0.38;
        const n2x = Math.cos(-t * 1.6 + Math.PI) * 0.38;
        const n2y = Math.sin(-t * 1.6 + Math.PI) * 0.72;
        const core = Math.exp(-Math.pow(dist / 0.24, 2)) * 0.92;
        const d1 = Math.exp(-Math.pow(Math.hypot(nx - n1x, ny - n1y) / 0.24, 2));
        const d2 = Math.exp(-Math.pow(Math.hypot(nx - n2x, ny - n2y) / 0.24, 2));
        return clamp(Math.max(core, d1, d2) * (0.6 + val * 0.45), 0, 1);
      }

      case "sparkles": {
        const hash = frac(Math.sin(c * 91.7 + r * 37.3) * 43758.5453);
        const twinkle = Math.pow(0.5 + 0.5 * Math.sin(t * (2.2 + hash * 3.0) + hash * 12.0), 4.0);
        const starCross =
          Math.exp(-Math.pow(Math.abs(nx) / 0.14, 2)) * Math.exp(-Math.pow(Math.abs(ny) / 0.55, 2)) +
          Math.exp(-Math.pow(Math.abs(ny) / 0.14, 2)) * Math.exp(-Math.pow(Math.abs(nx) / 0.55, 2));
        const centerPulse = clamp(starCross * (0.45 + 0.55 * Math.sin(t * 2.4)), 0, 1);
        return clamp(Math.max(centerPulse, twinkle * (0.55 + val * 0.5)), 0, 1);
      }

      case "shield": {
        const topOk = ny >= -0.72 && ny <= 0.1 && Math.abs(nx) <= 0.64;
        const botOk = ny > 0.1 && ny <= 0.78 && Math.abs(nx) <= 0.64 * (1 - (ny - 0.1) / 0.72);
        if (!topOk && !botOk) return 0;
        const sheen = Math.exp(-Math.pow((nx + ny - (frac(t * 0.45) * 3 - 1.5)) / 0.28, 2));
        return clamp((0.52 + 0.48 * sheen) * (0.55 + val * 0.5), 0, 1);
      }

      case "matrix": {
        const band = frac((u + v) * 0.6 - t * 0.55);
        const wave = Math.exp(-Math.pow((band - 0.5) / 0.17, 2));
        return clamp(wave * (0.6 + val * 0.45), 0, 1);
      }

      case "pendulum": {
        const yPos = Math.sin(t * (1.8 + c * 0.14)) * (0.35 + val * 0.48);
        const dot = Math.exp(-Math.pow((ny - yPos) / 0.26, 2));
        return clamp(dot, 0, 1);
      }

      case "upload": {
        const shift = frac(t * 0.7) * 0.5 - 0.25;
        const sy = ny + shift;
        const stem = Math.abs(nx) < 0.18 && sy > -0.35 && sy < 0.52;
        const head = sy <= 0.05 && sy >= -0.62 && Math.abs(Math.abs(nx) - (sy + 0.62)) < 0.22;
        const base = ny > 0.68 && Math.abs(nx) < 0.68;
        if (stem || head) return clamp(0.88 * (0.55 + val * 0.5), 0, 1);
        if (base) return 0.52;
        return 0;
      }

      default:
        return 0.5;
    }
  }

  function distToSegment(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return Math.hypot(px - x1, py - y1);
    const t = clamp(((px - x1) * dx + (py - y1) * dy) / lenSq, 0, 1);
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  function drawDotShape(ctx, x, y, size, shape) {
    const half = size * 0.5;
    if (shape === "square") {
      ctx.fillRect(x - half, y - half, size, size);
      return;
    }
    if (shape === "rounded") {
      const r = Math.min(half, size * 0.28);
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(x - half, y - half, size, size, r);
      } else {
        ctx.rect(x - half, y - half, size, size);
      }
      ctx.fill();
      return;
    }
    if (shape === "diamond") {
      ctx.beginPath();
      ctx.moveTo(x, y - half * 1.1);
      ctx.lineTo(x + half * 1.1, y);
      ctx.lineTo(x, y + half * 1.1);
      ctx.lineTo(x - half * 1.1, y);
      ctx.closePath();
      ctx.fill();
      return;
    }
    ctx.beginPath();
    ctx.arc(x, y, half, 0, Math.PI * 2);
    ctx.fill();
  }

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const num = parseInt(clean, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  function renderDotCanvas(entry, nowMs) {
    const canvas = entry.canvas;
    if (!canvas || !canvas.isConnected) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 4 || rect.height < 4) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, rect.width, rect.height);

    const cfg = entry.getConfig();
    const darkBg = cfg.isDarkBg !== undefined ? cfg.isDarkBg : isDarkThemeActive();
    const swatch = SWATCHES[cfg.color] || SWATCHES.blue;
    const activeHex = darkBg ? swatch.darkHex : swatch.hex;
    const activeRgb = hexToRgb(activeHex);
    const inactiveColor = darkBg ? "rgba(255, 255, 255," : "rgba(23, 24, 26,";

    let cols = cfg.cols;
    let rows = cfg.rows;
    if (cfg.layout === "strip") {
      rows = Math.min(rows, 5);
    }

    const zoomFactor = (cfg.zoom || 100) / 100;
    const pad = Math.min(rect.width, rect.height) * 0.08;
    const availW = Math.max(20, (rect.width - pad * 2) * Math.min(zoomFactor, 1.8));
    const availH = Math.max(20, (rect.height - pad * 2) * Math.min(zoomFactor, 1.8));
    const pitch = Math.min(availW / cols, availH / rows);
    const gridW = pitch * cols;
    const gridH = pitch * rows;
    const offsetX = (rect.width - gridW) * 0.5;
    const offsetY = (rect.height - gridH) * 0.5;

    const t = entry.getTime ? entry.getTime(nowMs, cfg) : (state.reducedMotion ? 1.35 : (nowMs * 0.001) * cfg.speed);
    const dotSize = Math.max(2, pitch * cfg.dotSize);
    const renderer = cfg.renderer || "canvas";

    for (let r = 0; r < rows; r++) {
      const ny = rows > 1 ? (r / (rows - 1)) * 2 - 1 : 0;
      for (let c = 0; c < cols; c++) {
        const nx = cols > 1 ? (c / (cols - 1)) * 2 - 1 : 0;

        // Layout aperture masks
        if (cfg.layout === "radial" && Math.hypot(nx, ny) > 1.04) continue;
        if (cfg.layout === "diamond" && Math.abs(nx) + Math.abs(ny) > 1.1) continue;

        let intensity = evalPattern(cfg.patternId, nx, ny, c, r, cols, rows, t, cfg.value);
        if (renderer === "pixel") {
          intensity = intensity > 0.42 ? 1.0 : intensity > 0.2 ? 0.35 : 0;
        }

        let cx = offsetX + (c + 0.5) * pitch;
        let cy = offsetY + (r + 0.5) * pitch;
        let drawSize = dotSize;
        let drawShape = cfg.shape;

        if (renderer === "pixel") {
          cx = Math.round(cx);
          cy = Math.round(cy);
          drawSize = Math.max(2, Math.floor(dotSize));
          drawShape = "square";
        }

        // Inactive base dot
        if (intensity < 0.06) {
          ctx.fillStyle = `${inactiveColor}${cfg.floor.toFixed(3)})`;
          ctx.shadowBlur = 0;
          drawDotShape(ctx, cx, cy, drawSize * 0.88, drawShape);
          continue;
        }

        // Active dot with floor blend
        const alpha = clamp(cfg.floor + intensity * (1 - cfg.floor), 0, 1);
        const scaleBoost = renderer === "pixel" ? 1 : 0.88 + 0.16 * intensity;

        if ((cfg.glow > 0.02 || renderer === "bloom") && intensity > 0.25) {
          const glowStrength = renderer === "bloom" ? Math.max(cfg.glow, 0.72) : cfg.glow;
          ctx.shadowColor = `rgba(${activeRgb.r}, ${activeRgb.g}, ${activeRgb.b}, ${(0.65 * intensity * glowStrength).toFixed(2)})`;
          ctx.shadowBlur = pitch * (renderer === "bloom" ? 1.35 : 0.95) * glowStrength;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillStyle = `rgba(${activeRgb.r}, ${activeRgb.g}, ${activeRgb.b}, ${alpha.toFixed(3)})`;
        drawDotShape(ctx, cx, cy, drawSize * scaleBoost, drawShape);
      }
    }

    ctx.restore();
  }

  function registerCanvas(canvas, getConfig, getTime) {
    const entry = { canvas, getConfig, getTime };
    activeCanvases.add(entry);
    renderDotCanvas(entry, performance.now());
    return entry;
  }

  function clearRegisteredCanvases() {
    activeCanvases.clear();
  }

  function renderAllCanvasesNow() {
    const now = performance.now();
    for (const entry of activeCanvases) {
      if (!entry.canvas.isConnected) {
        activeCanvases.delete(entry);
      } else {
        renderDotCanvas(entry, now);
      }
    }
  }

  function getPlaygroundCycleDuration() {
    return 4.0 / Math.max(0.2, state.pg.speed);
  }

  function formatSeconds(sec) {
    return `${Math.max(0, sec).toFixed(2)}s`;
  }

  function countVisibleDots(cols, rows, layout) {
    const effRows = layout === "strip" ? Math.min(rows, 5) : rows;
    if (layout === "grid" || layout === "strip") return cols * effRows;
    let count = 0;
    for (let r = 0; r < effRows; r++) {
      const ny = effRows > 1 ? (r / (effRows - 1)) * 2 - 1 : 0;
      for (let c = 0; c < cols; c++) {
        const nx = cols > 1 ? (c / (cols - 1)) * 2 - 1 : 0;
        if (layout === "radial" && Math.hypot(nx, ny) > 1.04) continue;
        if (layout === "diamond" && Math.abs(nx) + Math.abs(ny) > 1.1) continue;
        count++;
      }
    }
    return count;
  }

  function getRendererLabel(renderer) {
    if (renderer === "pixel") return "Crisp Pixel";
    if (renderer === "bloom") return "Soft Bloom";
    return "Canvas 2D";
  }

  function syncTimelineDisplay() {
    const scrubber = document.getElementById("pg-scrubber");
    const curOut = document.getElementById("pg-time-current");
    const totalOut = document.getElementById("pg-time-total");
    const dur = getPlaygroundCycleDuration();
    if (scrubber && document.activeElement !== scrubber) {
      scrubber.value = String(Math.round(state.pgPhase * 100));
    }
    if (curOut) {
      curOut.textContent = formatSeconds(state.pgPhase * dur);
    }
    if (totalOut) {
      totalOut.textContent = formatSeconds(dur);
    }
  }

  function tick(now) {
    const dt = Math.min((now - state.lastFrameTime) * 0.001, 0.1);
    state.lastFrameTime = now;

    // Advance Playground timeline when active & playing
    if (state.route === "playground" && state.pgPlaying && !state.reducedMotion) {
      const cycleDuration = getPlaygroundCycleDuration();
      state.pgPhase += dt / cycleDuration;
      if (state.pgPhase >= 1) {
        if (state.pg.loop) {
          state.pgPhase = frac(state.pgPhase);
        } else {
          state.pgPhase = 1;
          state.pgPlaying = false;
          syncPlayPauseUi();
        }
      }
      syncTimelineDisplay();
    }

    if (!document.hidden) {
      for (const entry of activeCanvases) {
        if (!entry.canvas.isConnected) {
          activeCanvases.delete(entry);
          continue;
        }
        renderDotCanvas(entry, now);
      }
    }
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // UTILITIES: CLIPBOARD, TOAST, PRESET FORMATTER
  // =========================================================================
  function buildPresetLine(p, overrides) {
    const c = Object.assign({}, p, overrides || {});
    const cols = c.cols || c.gridSize || 11;
    const rows = c.rows || c.gridSize || 11;
    const valPct = Math.round((c.value <= 1 ? c.value * 100 : c.value));
    return `preset: dotfield/${c.id || c.patternId} layout=${c.layout} cols=${cols} rows=${rows} shape=${c.shape} color=${c.color} speed=${Number(c.speed).toFixed(2)} value=${valPct}%`;
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone, function () {
        fallbackCopy(text, onDone);
      });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(ta);
    if (onDone) onDone();
  }

  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const pill = document.createElement("div");
    pill.className = "toast-pill";
    pill.textContent = message;
    region.appendChild(pill);
    setTimeout(function () {
      pill.remove();
    }, 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function openPatternInPlayground(patternId, extra) {
    const p = getPatternById(patternId);
    state.pg.patternId = p.id;
    state.pg.layout = (extra && extra.layout) || p.layout;
    state.pg.gridSize = Math.max(7, Math.min(19, p.cols));
    state.pg.shape = (extra && extra.shape) || p.shape;
    state.pg.dotSize = Math.round(p.dotSize * 100);
    state.pg.glow = Math.round(p.glow * 100);
    state.pg.floor = Math.round(p.floor * 100);
    state.pg.color = p.color;
    state.pg.speed = p.speed;
    state.pg.value = Math.round(p.value * 100);
    if (extra && extra.renderer) state.pg.renderer = extra.renderer;
    savePlaygroundState();
    window.location.hash = "#/playground";
  }

  // =========================================================================
  // VIEW 1: HOME (#/)
  // =========================================================================
  function renderHome(main) {
    const toolkitIcons = [
      `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><rect x="3" y="3" width="14" height="14" rx="3.5" stroke="currentColor" stroke-width="1.5"/><circle cx="7.5" cy="7.5" r="1.4" fill="currentColor"/><circle cx="12.5" cy="7.5" r="1.4" fill="currentColor"/><circle cx="7.5" cy="12.5" r="1.4" fill="currentColor"/><circle cx="12.5" cy="12.5" r="1.4" fill="currentColor"/></svg>`,
      `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><rect x="3.5" y="3.5" width="4.5" height="4.5" fill="currentColor"/><rect x="12" y="3.5" width="4.5" height="4.5" fill="currentColor" opacity="0.45"/><rect x="3.5" y="12" width="4.5" height="4.5" fill="currentColor" opacity="0.45"/><rect x="12" y="12" width="4.5" height="4.5" fill="currentColor"/></svg>`,
      `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="3.2" fill="currentColor"/><circle cx="10" cy="10" r="6.8" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2.5 2.5"/></svg>`,
      `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="1.5"/><path d="M10 10L14.5 6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="10" r="1.5" fill="currentColor"/></svg>`,
      `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><rect x="2.5" y="7" width="15" height="6" rx="3" stroke="currentColor" stroke-width="1.5"/><rect x="5" y="9" width="6.5" height="2" rx="1" fill="currentColor"/></svg>`,
      `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><path d="M10 2.8L17.2 10L10 17.2L2.8 10L10 2.8Z" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="10" r="2" fill="currentColor"/></svg>`,
      `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><path d="M2.5 11h3.2l1.8-5 2.8 8.5 2.1-4.8 1.5 1.3h3.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="1.5"/><path d="M6.8 10.2l2.2 2.2 4.4-4.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    ];

    const galleryPatterns = HOME_GALLERY_IDS.map(getPatternById);

    main.innerHTML = `
      <section class="hero-section">
        <div class="hero-inner">
          <a class="announcement-pill" href="#/playground">
            <span class="announcement-badge">New</span>
            <span>Studio v2.4 · 24 live dot-matrix presets</span>
          </a>

          <h1 class="hero-title">Dot-matrix motion crafted for calm, tactile interfaces</h1>
          <p class="hero-subtitle">Explore procedural dot loaders, determinate meters, and rhythmic field simulations designed to drop cleanly into modern product surfaces.</p>

          <div class="hero-cta-row">
            <a class="btn btn-primary" href="#/playground">Open Playground</a>
            <a class="btn btn-secondary" href="#/examples">Browse Examples</a>
          </div>

          <div class="toolkit-block">
            <p class="toolkit-label">Preset targets &amp; studio render profiles</p>
            <div class="toolkit-row" role="group" aria-label="Studio render profiles">
              ${TOOLKIT_TARGETS.map((item, idx) => `
                <button
                  type="button"
                  class="toolkit-btn"
                  data-toolkit="${item.id}"
                  aria-label="Try ${escapeHtml(item.label)} in Playground"
                  title="${escapeHtml(item.label)}"
                >${toolkitIcons[idx]}</button>
              `).join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="gallery-section" aria-label="Animated pattern gallery">
        <div class="page-container">
          <div class="masonry-grid" id="home-masonry">
            ${galleryPatterns.map((p) => `
              <article class="gallery-card">
                <button
                  type="button"
                  class="gallery-card-trigger"
                  data-open-pattern="${p.id}"
                  aria-label="Open ${escapeHtml(p.useCase)} (${escapeHtml(p.name)}) in Playground"
                >
                  <div class="gallery-preview size-${p.height}">
                    <canvas
                      class="dot-canvas"
                      data-home-pattern="${p.id}"
                      role="img"
                      aria-label="${escapeHtml(p.useCase)} animated ${escapeHtml(p.name)} dot-matrix preview"
                    ></canvas>
                  </div>
                  <div class="gallery-footer">
                    <span class="gallery-label">${escapeHtml(p.useCase)}</span>
                    <span class="gallery-descriptor">${escapeHtml(p.descriptor)}</span>
                  </div>
                </button>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="faq-section" id="home-faq" aria-labelledby="faq-heading">
        <div class="page-container">
          <div class="faq-inner">
            <div class="section-heading-center">
              <h2 class="section-title" id="faq-heading">Questions</h2>
              <p class="section-subtitle">Key details on rendering, customization, presets, and accessibility.</p>
            </div>
            <div class="faq-container" id="faq-accordion">
              ${FAQ_ITEMS.map((item, index) => {
                const isOpen = index === 0;
                return `
                  <div class="faq-item${isOpen ? " is-open" : ""}">
                    <h3 class="faq-heading">
                      <button
                        type="button"
                        class="faq-trigger"
                        aria-expanded="${isOpen ? "true" : "false"}"
                        aria-controls="${item.id}-panel"
                      >
                        <span>${escapeHtml(item.q)}</span>
                        <span class="faq-chevron" aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                            <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                          </svg>
                        </span>
                      </button>
                    </h3>
                    <div class="faq-panel" id="${item.id}-panel"${isOpen ? "" : ' hidden="until-found"'}>
                      <p>${escapeHtml(item.a)}</p>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      </section>
    `;

    // Register gallery canvases
    main.querySelectorAll("canvas[data-home-pattern]").forEach((canvas) => {
      const p = getPatternById(canvas.getAttribute("data-home-pattern"));
      registerCanvas(canvas, () => ({
        patternId: p.id,
        cols: p.cols,
        rows: p.rows,
        shape: p.shape,
        layout: p.layout,
        color: p.color,
        speed: p.speed,
        value: p.value,
        dotSize: p.dotSize,
        glow: p.glow,
        floor: p.floor,
        renderer: "canvas"
      }));
    });

    // Gallery cards open pattern in Playground
    main.querySelectorAll("[data-open-pattern]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openPatternInPlayground(btn.getAttribute("data-open-pattern"));
      });
    });

    // Toolkit square buttons jump to configured Playground profile
    main.querySelectorAll("[data-toolkit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = TOOLKIT_TARGETS.find((t) => t.id === btn.getAttribute("data-toolkit"));
        if (target) {
          openPatternInPlayground(target.pattern, {
            shape: target.shape,
            renderer: target.renderer,
            layout: target.id === "radial" ? "radial" : target.id === "ribbon" ? "strip" : target.id === "diamond" ? "diamond" : "grid"
          });
        }
      });
    });

    // Accessible FAQ Accordion with aria-expanded + beforematch
    const accordion = document.getElementById("faq-accordion");
    if (accordion) {
      accordion.addEventListener("click", (ev) => {
        const trigger = ev.target.closest(".faq-trigger");
        if (!trigger) return;
        const item = trigger.closest(".faq-item");
        const panelId = trigger.getAttribute("aria-controls");
        const panel = document.getElementById(panelId);
        if (!panel) return;
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
        if (expanded) {
          panel.setAttribute("hidden", "until-found");
          item.classList.remove("is-open");
        } else {
          panel.removeAttribute("hidden");
          item.classList.add("is-open");
        }
      });

      accordion.addEventListener("beforematch", (ev) => {
        const panel = ev.target.closest(".faq-panel");
        if (!panel) return;
        const item = panel.closest(".faq-item");
        const trigger = item && item.querySelector(".faq-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", "true");
        if (item) item.classList.add("is-open");
      });
    }
  }

  // =========================================================================
  // VIEW 2: EXAMPLES (#/examples)
  // =========================================================================
  function renderExamples(main) {
    const kinds = ["all", "loaders", "progress", "results", "effects", "simulations"];

    main.innerHTML = `
      <section class="examples-page">
        <div class="page-container">
          <div class="examples-header">
            <h1 class="page-h1">Pattern Examples</h1>
            <p class="page-lead">Twenty-four procedural dot-matrix presets across five functional categories. Copy a preset token or open any pattern directly in the Playground.</p>
          </div>

          <div class="filter-bar">
            <div class="segmented-pills" role="group" aria-label="Filter patterns by category" id="examples-filters">
              ${kinds.map((k) => `
                <button
                  type="button"
                  class="seg-pill${state.examplesFilter === k ? " is-active" : ""}"
                  data-kind="${k}"
                  aria-pressed="${state.examplesFilter === k ? "true" : "false"}"
                >${KIND_LABELS[k]}</button>
              `).join("")}
            </div>
            <div class="filter-count" id="examples-count" aria-live="polite"></div>
          </div>

          <div class="examples-grid" id="examples-grid"></div>
        </div>
      </section>
    `;

    function populateGrid() {
      clearRegisteredCanvases();
      const grid = document.getElementById("examples-grid");
      const countEl = document.getElementById("examples-count");
      const list = state.examplesFilter === "all"
        ? PATTERNS
        : PATTERNS.filter((p) => p.kind === state.examplesFilter);

      countEl.textContent = `${list.length} pattern${list.length === 1 ? "" : "s"}`;

      grid.innerHTML = list.map((p) => {
        const presetStr = buildPresetLine(p);
        const shortPreset = `dotfield/${p.id} · ${p.color}`;
        return `
          <article class="example-card">
            <div class="example-preview">
              <canvas
                class="dot-canvas"
                data-example-pattern="${p.id}"
                role="img"
                aria-label="${escapeHtml(p.name)} animated ${escapeHtml(p.kind)} dot-matrix pattern"
              ></canvas>
            </div>
            <div class="example-meta-row">
              <div class="example-title-stack">
                <span class="example-name">${escapeHtml(p.name)}</span>
                <span class="example-spec">${p.cols}×${p.rows} · ${p.layout} · ${p.shape}</span>
              </div>
              <button
                type="button"
                class="sliders-btn"
                data-open-pg="${p.id}"
                aria-label="Open ${escapeHtml(p.name)} in Playground"
                title="Customize in Playground"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
                  <circle cx="5.5" cy="4.5" r="1.5" fill="var(--bg-muted)" stroke="currentColor" stroke-width="1.35"/>
                  <circle cx="10.5" cy="8" r="1.5" fill="var(--bg-muted)" stroke="currentColor" stroke-width="1.35"/>
                  <circle cx="7" cy="11.5" r="1.5" fill="var(--bg-muted)" stroke="currentColor" stroke-width="1.35"/>
                </svg>
              </button>
            </div>
            <div class="example-copy-strip">
              <button
                type="button"
                class="copy-preset-btn"
                data-copy-preset="${escapeHtml(presetStr)}"
                aria-label="Copy preset for ${escapeHtml(p.name)}"
              >
                <span class="copy-preset-code">${escapeHtml(shortPreset)}</span>
                <span class="copy-preset-tag">Copy</span>
              </button>
            </div>
          </article>
        `;
      }).join("");

      grid.querySelectorAll("canvas[data-example-pattern]").forEach((canvas) => {
        const p = getPatternById(canvas.getAttribute("data-example-pattern"));
        registerCanvas(canvas, () => ({
          patternId: p.id,
          cols: p.cols,
          rows: p.rows,
          shape: p.shape,
          layout: p.layout,
          color: p.color,
          speed: p.speed,
          value: p.value,
          dotSize: p.dotSize,
          glow: p.glow,
          floor: p.floor,
          renderer: "canvas"
        }));
      });

      grid.querySelectorAll("[data-open-pg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openPatternInPlayground(btn.getAttribute("data-open-pg"));
        });
      });

      grid.querySelectorAll("[data-copy-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const text = btn.getAttribute("data-copy-preset");
          const tag = btn.querySelector(".copy-preset-tag");
          copyText(text, () => {
            if (tag) {
              tag.textContent = "Copied";
              setTimeout(() => { tag.textContent = "Copy"; }, 1400);
            }
            showToast("Preset copied to clipboard");
          });
        });
      });
    }

    const filterWrap = document.getElementById("examples-filters");
    filterWrap.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-kind]");
      if (!btn) return;
      state.examplesFilter = btn.getAttribute("data-kind");
      filterWrap.querySelectorAll("[data-kind]").forEach((b) => {
        const active = b.getAttribute("data-kind") === state.examplesFilter;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      populateGrid();
    });

    populateGrid();
  }

  // =========================================================================
  // SHARED DOCS SHELL HELPER (FOR DOCS & ENGINE)
  // =========================================================================
  const BRAND_MARK_SVG = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="4.5" cy="4.5" r="2.1" fill="currentColor" opacity="0.28"/>
      <circle cx="12" cy="4.5" r="2.1" fill="currentColor" opacity="0.72"/>
      <circle cx="19.5" cy="4.5" r="2.1" fill="currentColor" opacity="0.28"/>
      <circle cx="4.5" cy="12" r="2.1" fill="currentColor" opacity="0.72"/>
      <circle cx="12" cy="12" r="2.3" fill="currentColor"/>
      <circle cx="19.5" cy="12" r="2.1" fill="currentColor" opacity="0.72"/>
      <circle cx="4.5" cy="19.5" r="2.1" fill="currentColor" opacity="0.28"/>
      <circle cx="12" cy="19.5" r="2.1" fill="currentColor" opacity="0.72"/>
      <circle cx="19.5" cy="19.5" r="2.1" fill="currentColor" opacity="0.28"/>
    </svg>
  `;

  function renderDocsTopbar(trailParts) {
    return `
      <header class="docs-topbar">
        <div class="docs-topbar-left">
          <button
            type="button"
            class="sidebar-toggle-btn"
            id="docs-sidebar-toggle"
            aria-label="Toggle documentation sidebar"
            aria-expanded="${state.docsSidebarCollapsed ? "false" : "true"}"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="2" y="2.5" width="12" height="11" rx="2" stroke="currentColor" stroke-width="1.35"/>
              <path d="M6 2.5v11" stroke="currentColor" stroke-width="1.35"/>
            </svg>
          </button>
          <a class="brand-link docs-topbar-brand" href="#/" aria-label="Dotfield Studio home">
            <span class="brand-mark" aria-hidden="true">${BRAND_MARK_SVG}</span>
          </a>
          <nav class="breadcrumb" aria-label="Breadcrumb">
            ${trailParts.map((part, idx) => {
              const isLast = idx === trailParts.length - 1;
              return `${idx > 0 ? '<span class="breadcrumb-sep" aria-hidden="true">/</span>' : ""}${
                isLast
                  ? `<span class="breadcrumb-current" aria-current="page">${escapeHtml(part)}</span>`
                  : `<span>${escapeHtml(part)}</span>`
              }`;
            }).join("")}
          </nav>
        </div>
        <div class="docs-topbar-right">
          <button type="button" class="icon-btn theme-toggle-btn" id="docs-theme-toggle" aria-label="Toggle color theme" title="Toggle light or dark theme">
            <svg class="icon-sun" width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="10" cy="10" r="3.6" stroke="currentColor" stroke-width="1.6"/>
              <path d="M10 2.2v1.9M10 15.9v1.9M2.2 10h1.9M15.9 10h1.9M4.48 4.48l1.35 1.35M14.17 14.17l1.35 1.35M15.52 4.48l-1.35 1.35M5.83 14.17l-1.35 1.35" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
            <svg class="icon-moon" width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M16.1 12.65A6.8 6.8 0 0 1 7.35 3.9a6.8 6.8 0 1 0 8.75 8.75Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </header>
    `;
  }

  function renderDocsSidebar(activeKey) {
    return `
      <aside class="docs-sidebar" id="docs-sidebar" aria-label="Documentation sections">
        <div class="docs-sidebar-header">
          <a class="brand-link" href="#/" aria-label="Dotfield Studio home">
            <span class="brand-mark" aria-hidden="true">${BRAND_MARK_SVG}</span>
            <span class="brand-name">Dotfield Studio</span>
          </a>
        </div>
        <div class="docs-sidebar-body">
          ${DOC_GROUPS.map((g) => `
            <div>
              <h2 class="sidebar-group-title">${escapeHtml(g.group)}</h2>
              <ul class="sidebar-group-list">
                ${g.items.map((item) => `
                  <li>
                    <button
                      type="button"
                      class="sidebar-link${activeKey === item.id ? " is-active" : ""}"
                      data-doc-nav="${item.id}"
                      ${item.route ? `data-doc-route="${item.route}"` : ""}
                    >
                      <span>${escapeHtml(item.title)}</span>
                    </button>
                  </li>
                `).join("")}
              </ul>
            </div>
          `).join("")}

          <div class="docs-sidebar-footer">
            <h2 class="sidebar-group-title">Studio</h2>
            <ul class="sidebar-group-list">
              <li><a class="sidebar-link" href="#/"><span>Home Gallery</span></a></li>
              <li><a class="sidebar-link" href="#/examples"><span>Pattern Examples</span></a></li>
              <li><a class="sidebar-link" href="#/playground"><span>Live Playground</span></a></li>
            </ul>
          </div>
        </div>
      </aside>
    `;
  }

  function wireDocsShellHandlers(main) {
    const toggleBtn = document.getElementById("docs-sidebar-toggle");
    const shell = document.getElementById("docs-shell");
    if (toggleBtn && shell) {
      toggleBtn.addEventListener("click", () => {
        if (window.innerWidth <= 780) {
          const nextOpen = !shell.classList.contains("mobile-sidebar-open");
          shell.classList.toggle("mobile-sidebar-open", nextOpen);
          toggleBtn.setAttribute("aria-expanded", nextOpen ? "true" : "false");
        } else {
          state.docsSidebarCollapsed = !state.docsSidebarCollapsed;
          shell.classList.toggle("sidebar-collapsed", state.docsSidebarCollapsed);
          toggleBtn.setAttribute("aria-expanded", state.docsSidebarCollapsed ? "false" : "true");
        }
      });
    }

    const docsThemeBtn = document.getElementById("docs-theme-toggle");
    if (docsThemeBtn) {
      docsThemeBtn.addEventListener("click", toggleTheme);
    }

    main.querySelectorAll("[data-doc-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (shell) shell.classList.remove("mobile-sidebar-open");
        const targetRoute = btn.getAttribute("data-doc-route");
        if (targetRoute) {
          window.location.hash = `#/${targetRoute}`;
          return;
        }
        state.activeDocId = btn.getAttribute("data-doc-nav");
        if (state.route !== "docs") {
          window.location.hash = "#/docs";
        } else {
          renderDocs(main);
          window.scrollTo({ top: 0, behavior: state.reducedMotion ? "auto" : "smooth" });
        }
      });
    });

    main.querySelectorAll("[data-toc-target]").forEach((link) => {
      link.addEventListener("click", (ev) => {
        ev.preventDefault();
        const target = document.getElementById(link.getAttribute("data-toc-target"));
        if (target) {
          target.scrollIntoView({ behavior: state.reducedMotion ? "auto" : "smooth" });
          main.querySelectorAll(".toc-link").forEach((l) => l.classList.remove("is-active"));
          link.classList.add("is-active");
        }
      });
    });
  }

  // =========================================================================
  // VIEW 3: DOCS (#/docs)
  // =========================================================================
  function renderDocs(main) {
    const doc = DOC_ARTICLES[state.activeDocId] || DOC_ARTICLES.quickstart;

    main.innerHTML = `
      <div class="docs-shell${state.docsSidebarCollapsed ? " sidebar-collapsed" : ""}" id="docs-shell">
        ${renderDocsSidebar(state.activeDocId)}

        <div class="docs-main-area">
          ${renderDocsTopbar(["Docs", doc.group, doc.title])}

          <div class="docs-content-grid">
            <article class="docs-article">
            <div class="article-header">
              <h1 class="article-title">${escapeHtml(doc.title)}</h1>
              <button type="button" class="copy-page-btn" id="copy-doc-page" aria-label="Copy page summary">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="5" y="5" width="8.5" height="8.5" rx="1.8" stroke="currentColor" stroke-width="1.35"/>
                  <path d="M11 5V3.8A1.3 1.3 0 0 0 9.7 2.5H3.8A1.3 1.3 0 0 0 2.5 3.8v5.9A1.3 1.3 0 0 0 3.8 11H5" stroke="currentColor" stroke-width="1.35"/>
                </svg>
                <span>Copy Page</span>
              </button>
            </div>

            <p class="article-lead">${escapeHtml(doc.lead)}</p>

            <div class="article-meta">
              ${doc.meta.map((m) => `<span class="meta-pill">${escapeHtml(m)}</span>`).join("")}
            </div>

            <div class="callout-box">
              <p class="callout-title">${escapeHtml(doc.calloutTitle)}</p>
              <div class="callout-mono-inner">
                <pre class="callout-mono-text">${escapeHtml(doc.calloutCode)}</pre>
                <button type="button" class="btn btn-secondary btn-sm" id="copy-callout-btn" aria-label="Copy callout preset">Copy</button>
              </div>
            </div>

            ${doc.sections.map((sec) => `
              <section id="doc-sec-${sec.id}">
                <h2>${escapeHtml(sec.heading)}</h2>
                ${sec.body.map((p) => `<p>${p}</p>`).join("")}
                ${sec.list ? `<ul>${sec.list.map((li) => `<li>${li}</li>`).join("")}</ul>` : ""}
                ${sec.code ? `
                  <div class="spec-block">
                    <div class="spec-block-head">
                      <span>${escapeHtml(sec.codeTitle || "specification")}</span>
                      <button type="button" class="btn btn-secondary btn-sm" data-copy-block="${escapeHtml(sec.code)}">Copy</button>
                    </div>
                    <pre><code>${escapeHtml(sec.code)}</code></pre>
                  </div>
                ` : ""}
              </section>
            `).join("")}

            <nav class="docs-pager" aria-label="Documentation pagination">
              ${doc.prev ? `
                <button type="button" class="pager-card" data-doc-nav="${doc.prev.id}">
                  <span class="pager-dir">← Previous</span>
                  <span class="pager-title">${escapeHtml(doc.prev.title)}</span>
                </button>
              ` : `<div></div>`}
              ${doc.next ? `
                <button type="button" class="pager-card is-next" ${doc.next.route ? `data-doc-route="${doc.next.route}"` : `data-doc-nav="${doc.next.id}"`}>
                  <span class="pager-dir">Next →</span>
                  <span class="pager-title">${escapeHtml(doc.next.title)}</span>
                </button>
              ` : `<div></div>`}
            </nav>
          </article>

            <aside class="docs-toc" aria-label="On this page">
              <h2 class="toc-title">On this page</h2>
              <ul class="toc-list">
                ${doc.sections.map((sec, idx) => `
                  <li>
                    <a
                      href="#/docs"
                      class="toc-link${idx === 0 ? " is-active" : ""}"
                      data-toc-target="doc-sec-${sec.id}"
                    >${escapeHtml(sec.heading)}</a>
                  </li>
                `).join("")}
              </ul>
            </aside>
          </div>
        </div>
      </div>
    `;

    wireDocsShellHandlers(main);

    const copyPageBtn = document.getElementById("copy-doc-page");
    if (copyPageBtn) {
      copyPageBtn.addEventListener("click", () => {
        const plain = `# ${doc.title}\n\n${doc.lead}\n\n${doc.calloutCode}\n\n` +
          doc.sections.map((s) => `## ${s.heading}\n${s.body.map((b) => b.replace(/<[^>]+>/g, "")).join("\n")}`).join("\n\n");
        copyText(plain, () => {
          const span = copyPageBtn.querySelector("span");
          if (span) {
            span.textContent = "Copied";
            setTimeout(() => { span.textContent = "Copy Page"; }, 1400);
          }
          showToast("Page summary copied");
        });
      });
    }

    const copyCalloutBtn = document.getElementById("copy-callout-btn");
    if (copyCalloutBtn) {
      copyCalloutBtn.addEventListener("click", () => {
        copyText(doc.calloutCode, () => {
          copyCalloutBtn.textContent = "Copied";
          setTimeout(() => { copyCalloutBtn.textContent = "Copy"; }, 1400);
          showToast("Snippet copied");
        });
      });
    }

    main.querySelectorAll("[data-copy-block]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(btn.getAttribute("data-copy-block"), () => {
          btn.textContent = "Copied";
          setTimeout(() => { btn.textContent = "Copy"; }, 1400);
          showToast("Specification copied");
        });
      });
    });
  }

  // =========================================================================
  // VIEW 4: ENGINE (#/engine)
  // =========================================================================
  function renderEngine(main) {
    state.engineDemoStart = performance.now();

    const engineSpecSnippet = `field-pipeline dotfield/beacon-demo {
  grid:      13 x 13 (centered odd matrix)
  aperture:  radial (radius <= 1.04)
  kernel:    ripple-beacon(phase = t * 0.55)
  floor:     14% inactive luminance
  glow:      28% optical halo
  renderer:  canvas-2d @ devicePixelRatio <= 2
}`;

    main.innerHTML = `
      <div class="docs-shell${state.docsSidebarCollapsed ? " sidebar-collapsed" : ""}" id="docs-shell">
        ${renderDocsSidebar("engine-link")}

        <div class="docs-main-area">
          ${renderDocsTopbar(["Engine", "Field Pipeline"])}

          <div class="docs-content-grid">
            <article class="docs-article">
            <div class="article-header">
              <h1 class="article-title">Field Pipeline Engine</h1>
              <button type="button" class="copy-page-btn" id="copy-engine-page" aria-label="Copy engine specification">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="5" y="5" width="8.5" height="8.5" rx="1.8" stroke="currentColor" stroke-width="1.35"/>
                  <path d="M11 5V3.8A1.3 1.3 0 0 0 9.7 2.5H3.8A1.3 1.3 0 0 0 2.5 3.8v5.9A1.3 1.3 0 0 0 3.8 11H5" stroke="currentColor" stroke-width="1.35"/>
                </svg>
                <span>Copy Page</span>
              </button>
            </div>

            <p class="article-lead">A deterministic four-stage evaluation loop maps normalized coordinates, aperture masks, and playback phase into crisp high-DPI dot canvases.</p>

            <div class="article-meta">
              <span class="meta-pill">Pure Scalar Kernels</span>
              <span class="meta-pill">4 Layout Apertures</span>
              <span class="meta-pill">3 Render Profiles</span>
            </div>

            <section id="eng-demo">
              <h2>Interactive Pipeline Preview</h2>
              <p>Inspect the live <code>beacon</code> field output alongside its declarative configuration. Select <strong>Replay</strong> at any time to reset the phase clock back to <code>t = 0.00s</code>.</p>

              <div class="engine-demo-card">
                <div class="engine-demo-bar">
                  <div class="tab-group" role="tablist" aria-label="Engine demo tabs">
                    <button
                      type="button"
                      class="tab-btn"
                      role="tab"
                      id="eng-tab-preview"
                      aria-selected="${state.engineTab === "preview" ? "true" : "false"}"
                      aria-controls="eng-panel-preview"
                      data-engine-tab="preview"
                    >Preview</button>
                    <button
                      type="button"
                      class="tab-btn"
                      role="tab"
                      id="eng-tab-code"
                      aria-selected="${state.engineTab === "code" ? "true" : "false"}"
                      aria-controls="eng-panel-code"
                      data-engine-tab="code"
                    >Code</button>
                  </div>
                  <button type="button" class="btn btn-secondary btn-sm" id="eng-replay-btn" aria-label="Replay engine preview animation">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3.2 8a4.8 4.8 0 1 0 1.4-3.4L2.8 6.4" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M2.8 3.2v3.2h3.2" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>Replay</span>
                  </button>
                </div>

                <div class="engine-demo-panel" id="eng-panel-preview" role="tabpanel" aria-labelledby="eng-tab-preview"${state.engineTab === "preview" ? "" : " hidden"}>
                  <div class="engine-demo-preview">
                    <canvas
                      class="dot-canvas"
                      id="engine-demo-canvas"
                      role="img"
                      aria-label="Live Ripple Beacon radial dot-matrix engine demonstration"
                    ></canvas>
                  </div>
                </div>

                <div class="engine-demo-panel" id="eng-panel-code" role="tabpanel" aria-labelledby="eng-tab-code"${state.engineTab === "code" ? "" : " hidden"}>
                  <pre class="engine-demo-code"><code>${escapeHtml(engineSpecSnippet)}</code></pre>
                </div>
              </div>
            </section>

            <section id="eng-steps">
              <h2>Four-Step Frame Evaluation</h2>
              <p>Every visible canvas shares one frame scheduler. During each animation frame, the engine runs four lightweight steps per dot coordinate.</p>
              <ol class="steps-list">
                <li class="step-row">
                  <span class="step-num">1</span>
                  <div class="step-body">
                    <h4>Coordinate Normalization</h4>
                    <p>Column and row indices map into symmetric <code>[-1, 1]</code> space with radial distance <code>hypot(nx, ny)</code> and polar angle precomputed once per cell.</p>
                  </div>
                </li>
                <li class="step-row">
                  <span class="step-num">2</span>
                  <div class="step-body">
                    <h4>Aperture Masking</h4>
                    <p>Active layouts (<code>grid</code>, <code>radial</code>, <code>strip</code>, <code>diamond</code>) discard out-of-bounds coordinates before evaluating kernel math.</p>
                  </div>
                </li>
                <li class="step-row">
                  <span class="step-num">3</span>
                  <div class="step-body">
                    <h4>Scalar Field Kernel</h4>
                    <p>The chosen pattern function produces an intensity in <code>[0, 1]</code> from coordinates, elapsed phase <code>t</code>, and the normalized <code>value</code> parameter.</p>
                  </div>
                </li>
                <li class="step-row">
                  <span class="step-num">4</span>
                  <div class="step-body">
                    <h4>Quantization &amp; Glyph Paint</h4>
                    <p>Intensity blends over the resting <code>floor</code> opacity, applies optional optical <code>glow</code>, and draws the selected dot shape at crisp HiDPI scale.</p>
                  </div>
                </li>
              </ol>
            </section>

            <section id="eng-params">
              <h2>Pipeline Parameters</h2>
              <p>Each parameter below is exposed interactively in the <a href="#/playground" style="text-decoration:underline;">Playground</a> inspector and serialized into preset tokens.</p>
              <div class="table-wrap">
                <table class="docs-table">
                  <thead>
                    <tr>
                      <th scope="col">Parameter</th>
                      <th scope="col">Range / Options</th>
                      <th scope="col">Default</th>
                      <th scope="col">Effect on Frame Output</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>layout</code></td>
                      <td><code>grid</code>, <code>radial</code>, <code>strip</code>, <code>diamond</code></td>
                      <td><code>grid</code></td>
                      <td>Defines the active cell aperture mask before pattern sampling.</td>
                    </tr>
                    <tr>
                      <td><code>shape</code></td>
                      <td><code>circle</code>, <code>square</code>, <code>rounded</code>, <code>diamond</code></td>
                      <td><code>circle</code></td>
                      <td>Sets the geometric primitive painted at each matrix coordinate.</td>
                    </tr>
                    <tr>
                      <td><code>dotSize</code></td>
                      <td><code>25% – 95%</code></td>
                      <td><code>64%</code></td>
                      <td>Scales dot diameter relative to the computed cell pitch.</td>
                    </tr>
                    <tr>
                      <td><code>floor</code></td>
                      <td><code>5% – 45%</code></td>
                      <td><code>14%</code></td>
                      <td>Controls resting opacity for unlit background cells.</td>
                    </tr>
                    <tr>
                      <td><code>glow</code></td>
                      <td><code>0% – 100%</code></td>
                      <td><code>25%</code></td>
                      <td>Adds a tinted optical halo around cells above <code>0.25</code> intensity.</td>
                    </tr>
                    <tr>
                      <td><code>value</code></td>
                      <td><code>0% – 100%</code></td>
                      <td><code>68%</code></td>
                      <td>Drives fill level on progress patterns and amplitude across simulations.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="eng-renderers">
              <h2>Renderer Profiles</h2>
              <div class="table-wrap">
                <table class="docs-table">
                  <thead>
                    <tr>
                      <th scope="col">Profile</th>
                      <th scope="col">Sampling</th>
                      <th scope="col">Best Suited For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>Canvas 2D</code></td>
                      <td>Smooth subpixel antialiased curves</td>
                      <td>Editorial cards, subtle loaders, and high-DPI status meters.</td>
                    </tr>
                    <tr>
                      <td><code>Crisp Pixel</code></td>
                      <td>Integer-snapped squares with stepped contrast</td>
                      <td>Retro dot readouts, compact tickers, and monochrome badges.</td>
                    </tr>
                    <tr>
                      <td><code>Soft Bloom</code></td>
                      <td>Multi-level luminous halo around bright dots</td>
                      <td>Dark telemetry stages, ambient beacons, and audio visualizers.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <nav class="docs-pager" aria-label="Engine navigation">
              <button type="button" class="pager-card" data-doc-nav="accessibility">
                <span class="pager-dir">← Previous</span>
                <span class="pager-title">Reduced Motion &amp; A11y</span>
              </button>
              <a class="pager-card is-next" href="#/playground">
                <span class="pager-dir">Try Live →</span>
                <span class="pager-title">Open Playground</span>
              </a>
            </nav>
          </article>

            <aside class="docs-toc" aria-label="On this page">
              <h2 class="toc-title">On this page</h2>
              <ul class="toc-list">
                <li><a href="#/engine" class="toc-link is-active" data-toc-target="eng-demo">Interactive Preview</a></li>
                <li><a href="#/engine" class="toc-link" data-toc-target="eng-steps">Frame Evaluation</a></li>
                <li><a href="#/engine" class="toc-link" data-toc-target="eng-params">Pipeline Parameters</a></li>
                <li><a href="#/engine" class="toc-link" data-toc-target="eng-renderers">Renderer Profiles</a></li>
              </ul>
            </aside>
          </div>
        </div>
      </div>
    `;

    wireDocsShellHandlers(main);

    const demoCanvas = document.getElementById("engine-demo-canvas");
    if (demoCanvas) {
      registerCanvas(
        demoCanvas,
        () => ({
          patternId: "beacon",
          cols: 13,
          rows: 13,
          shape: "circle",
          layout: "radial",
          color: "orange",
          speed: 1.0,
          value: 0.78,
          dotSize: 0.64,
          glow: 0.28,
          floor: 0.14,
          renderer: "canvas"
        }),
        (nowMs) => {
          const elapsed = (nowMs - state.engineDemoStart) * 0.001;
          return state.reducedMotion ? clamp(elapsed, 0, 1.2) : elapsed;
        }
      );
    }

    main.querySelectorAll("[data-engine-tab]").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        const next = tabBtn.getAttribute("data-engine-tab");
        state.engineTab = next;
        main.querySelectorAll("[data-engine-tab]").forEach((b) => {
          b.setAttribute("aria-selected", b.getAttribute("data-engine-tab") === next ? "true" : "false");
        });
        document.getElementById("eng-panel-preview").hidden = next !== "preview";
        document.getElementById("eng-panel-code").hidden = next !== "code";
        if (next === "preview") renderAllCanvasesNow();
      });
    });

    const replayBtn = document.getElementById("eng-replay-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        state.engineDemoStart = performance.now();
        if (state.engineTab !== "preview") {
          state.engineTab = "preview";
          document.getElementById("eng-tab-preview").setAttribute("aria-selected", "true");
          document.getElementById("eng-tab-code").setAttribute("aria-selected", "false");
          document.getElementById("eng-panel-preview").hidden = false;
          document.getElementById("eng-panel-code").hidden = true;
        }
        renderAllCanvasesNow();
        showToast("Engine preview replayed from 0.00s");
      });
    }

    const copyBtn = document.getElementById("copy-engine-page");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyText(`# Field Pipeline Engine\n\n${engineSpecSnippet}`, () => {
          const span = copyBtn.querySelector("span");
          if (span) {
            span.textContent = "Copied";
            setTimeout(() => { span.textContent = "Copy Page"; }, 1400);
          }
          showToast("Engine specification copied");
        });
      });
    }
  }

  // =========================================================================
  // VIEW 5: PLAYGROUND (#/playground)
  // =========================================================================
  function syncPlayPauseUi() {
    const btn = document.getElementById("pg-play-btn");
    if (btn) {
      btn.setAttribute("aria-label", state.pgPlaying ? "Pause animation" : "Play animation");
      btn.setAttribute("aria-pressed", state.pgPlaying ? "false" : "true");
      btn.innerHTML = state.pgPlaying
        ? `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="4" y="3" width="3" height="10" rx="1" fill="currentColor"/><rect x="9" y="3" width="3" height="10" rx="1" fill="currentColor"/></svg><span>Pause</span>`
        : `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 3.3L12.5 8l-8 4.7V3.3Z" fill="currentColor"/></svg><span>Play</span>`;
    }
    const statusChip = document.getElementById("pg-stage-status");
    const statusLabel = document.getElementById("pg-stage-status-label");
    if (statusChip) {
      statusChip.classList.toggle("is-paused", !state.pgPlaying);
    }
    if (statusLabel) {
      statusLabel.textContent = state.pgPlaying ? "Active" : "Paused";
    }
  }

  function buildPlaygroundShareHash() {
    const pg = state.pg;
    const token = `p=${pg.patternId}&l=${pg.layout}&g=${pg.gridSize}&sh=${pg.shape}&c=${pg.color}&s=${pg.speed.toFixed(2)}&v=${pg.value}&r=${pg.renderer}`;
    return `#/playground?${token}`;
  }

  function buildPlaygroundJsonExport() {
    const pg = state.pg;
    return JSON.stringify({
      studio: "dotfield-studio",
      version: "2.4",
      pattern: pg.patternId,
      layout: pg.layout,
      gridSize: pg.gridSize,
      shape: pg.shape,
      dotSize: pg.dotSize,
      glow: pg.glow,
      floor: pg.floor,
      color: pg.color,
      speed: Number(pg.speed.toFixed(2)),
      value: pg.value,
      renderer: pg.renderer,
      loop: pg.loop
    }, null, 2);
  }

  function parseImportedPresetText(raw) {
    const text = String(raw || "").trim();
    if (!text) return false;
    let applied = false;
    const validLayouts = ["grid", "radial", "strip", "diamond"];
    const validShapes = ["circle", "square", "rounded", "diamond"];
    const validRenderers = ["canvas", "pixel", "bloom"];

    // 1. JSON format
    if (text.startsWith("{")) {
      try {
        const obj = JSON.parse(text);
        if (obj && typeof obj === "object") {
          const pid = obj.pattern || obj.patternId;
          if (pid && PATTERNS.some((x) => x.id === pid)) {
            state.pg.patternId = pid;
            applied = true;
          }
          if (validLayouts.includes(obj.layout)) { state.pg.layout = obj.layout; applied = true; }
          if (Number.isFinite(Number(obj.gridSize))) { state.pg.gridSize = clamp(Math.round(Number(obj.gridSize)), 7, 19); applied = true; }
          if (validShapes.includes(obj.shape)) { state.pg.shape = obj.shape; applied = true; }
          if (Number.isFinite(Number(obj.dotSize))) { state.pg.dotSize = clamp(Math.round(Number(obj.dotSize)), 25, 95); applied = true; }
          if (Number.isFinite(Number(obj.glow))) { state.pg.glow = clamp(Math.round(Number(obj.glow)), 0, 100); applied = true; }
          if (Number.isFinite(Number(obj.floor))) { state.pg.floor = clamp(Math.round(Number(obj.floor)), 5, 45); applied = true; }
          if (obj.color && SWATCHES[obj.color]) { state.pg.color = obj.color; applied = true; }
          if (Number.isFinite(Number(obj.speed))) { state.pg.speed = clamp(Number(obj.speed), 0.25, 2.5); applied = true; }
          if (Number.isFinite(Number(obj.value))) { state.pg.value = clamp(Math.round(Number(obj.value)), 0, 100); applied = true; }
          if (validRenderers.includes(obj.renderer)) { state.pg.renderer = obj.renderer; applied = true; }
          if (typeof obj.loop === "boolean") { state.pg.loop = obj.loop; applied = true; }
          return applied;
        }
      } catch (e) {}
    }

    // 2. Share hash query string (#/playground?p=...)
    const qIdx = text.indexOf("?");
    if (qIdx !== -1 || text.includes("p=")) {
      const qs = qIdx !== -1 ? text.slice(qIdx + 1) : text;
      const params = new URLSearchParams(qs);
      if (params.get("p") && PATTERNS.some((x) => x.id === params.get("p"))) {
        state.pg.patternId = params.get("p");
        applied = true;
      }
      if (validLayouts.includes(params.get("l"))) { state.pg.layout = params.get("l"); applied = true; }
      if (params.get("g")) { state.pg.gridSize = clamp(Number(params.get("g")) || 11, 7, 19); applied = true; }
      if (validShapes.includes(params.get("sh"))) { state.pg.shape = params.get("sh"); applied = true; }
      if (params.get("c") && SWATCHES[params.get("c")]) { state.pg.color = params.get("c"); applied = true; }
      if (params.get("s")) { state.pg.speed = clamp(Number(params.get("s")) || 1, 0.25, 2.5); applied = true; }
      if (params.get("v")) { state.pg.value = clamp(Number(params.get("v")) || 68, 0, 100); applied = true; }
      if (validRenderers.includes(params.get("r"))) { state.pg.renderer = params.get("r"); applied = true; }
      if (applied) return true;
    }

    // 3. Declarative preset line or dotfield-preset/v2 block
    const patMatch = text.match(/dotfield\/([a-z0-9-]+)|pattern:\s*"?([a-z0-9-]+)"?/i);
    if (patMatch) {
      const pid = (patMatch[1] || patMatch[2] || "").toLowerCase();
      if (PATTERNS.some((x) => x.id === pid)) {
        state.pg.patternId = pid;
        applied = true;
      }
    }
    const layoutMatch = text.match(/layout[:=]\s*"?(grid|radial|strip|diamond)"?/i);
    if (layoutMatch) { state.pg.layout = layoutMatch[1].toLowerCase(); applied = true; }
    const gridMatch = text.match(/(?:grid[:=]\s*|cols=)(\d+)/i);
    if (gridMatch) { state.pg.gridSize = clamp(Number(gridMatch[1]), 7, 19); applied = true; }
    const shapeMatch = text.match(/shape[:=]\s*"?(circle|square|rounded|diamond)"?/i);
    if (shapeMatch) { state.pg.shape = shapeMatch[1].toLowerCase(); applied = true; }
    const colorMatch = text.match(/color[:=]\s*"?([a-z]+)"?/i);
    if (colorMatch && SWATCHES[colorMatch[1].toLowerCase()]) { state.pg.color = colorMatch[1].toLowerCase(); applied = true; }
    const speedMatch = text.match(/speed[:=]\s*([\d.]+)/i);
    if (speedMatch) { state.pg.speed = clamp(Number(speedMatch[1]), 0.25, 2.5); applied = true; }
    const valMatch = text.match(/value[:=]\s*(\d+)/i);
    if (valMatch) { state.pg.value = clamp(Number(valMatch[1]), 0, 100); applied = true; }
    const rendMatch = text.match(/renderer[:=]\s*"?(canvas|pixel|bloom)"?/i);
    if (rendMatch) { state.pg.renderer = rendMatch[1].toLowerCase(); applied = true; }

    return applied;
  }

  function buildPlaygroundCodeContent() {
    const p = getPatternById(state.pg.patternId);
    const pg = state.pg;
    if (pg.codeTab === "notes") {
      return [
        `Pattern: ${p.name} (${KIND_LABELS[p.kind]})`,
        `Summary: ${p.summary}`,
        `Layout:  ${pg.layout} aperture · ${pg.gridSize}×${pg.gridSize} cells · ${pg.shape} dots (${pg.dotSize}% pitch)`,
        `Surface: ${pg.bgMode} backdrop · ${SWATCHES[pg.color].label} accent · ${pg.floor}% floor · ${pg.glow}% glow`,
        `Motion:  ${pg.speed.toFixed(2)}x speed · value ${pg.value}% · ${pg.loop ? "continuous loop" : "single cycle"} · ${pg.renderer} profile`
      ].join("\n");
    }
    if (pg.codeTab === "share") {
      return buildPlaygroundShareHash();
    }
    return `dotfield-preset/v2 {\n` +
      `  pattern:  "${pg.patternId}"\n` +
      `  layout:   "${pg.layout}"\n` +
      `  grid:     ${pg.gridSize}x${pg.gridSize}\n` +
      `  shape:    "${pg.shape}"\n` +
      `  dotSize:  ${pg.dotSize}%\n` +
      `  glow:     ${pg.glow}%\n` +
      `  floor:    ${pg.floor}%\n` +
      `  color:    "${pg.color}"\n` +
      `  speed:    ${pg.speed.toFixed(2)}x\n` +
      `  value:    ${pg.value}%\n` +
      `  renderer: "${pg.renderer}"\n` +
      `}`;
  }

  function renderPlayground(main) {
    const pg = state.pg;
    const activePattern = getPatternById(pg.patternId);
    const kinds = ["all", "loaders", "progress", "results", "effects", "simulations"];
    const visibleDots = countVisibleDots(pg.gridSize, pg.gridSize, pg.layout);
    const cycleDur = getPlaygroundCycleDuration();

    main.innerHTML = `
      <div class="playground-shell">
        <!-- Mobile Horizontal Pattern Strip (shown above stage on mobile/tablet) -->
        <div class="pg-mobile-strip" id="pg-mobile-strip" role="group" aria-label="Quick pattern selector">
          ${PATTERNS.map((p) => `
            <button
              type="button"
              class="pg-strip-pill${pg.patternId === p.id ? " is-active" : ""}"
              data-strip-pattern="${p.id}"
              aria-pressed="${pg.patternId === p.id ? "true" : "false"}"
            >${escapeHtml(p.name)}</button>
          `).join("")}
        </div>

        <!-- Left Patterns Panel -->
        <aside class="pg-panel pg-picker-panel" aria-label="Pattern picker">
          <div class="pg-panel-header">
            <h1 class="pg-panel-title">Patterns</h1>
            <span class="pg-panel-count" id="pg-picker-count">${PATTERNS.length}</span>
          </div>
          <div class="pg-picker-body">
            <label class="sr-only" for="pg-search-input">Search patterns</label>
            <input
              type="search"
              id="pg-search-input"
              class="pg-search"
              placeholder="Search patterns..."
              value="${escapeHtml(pg.search)}"
            >
            <div class="pg-kind-pills" id="pg-kind-pills" role="group" aria-label="Filter pattern picker">
              ${kinds.map((k) => `
                <button
                  type="button"
                  class="pg-kind-btn${pg.kind === k ? " is-active" : ""}"
                  data-pg-kind="${k}"
                >${KIND_LABELS[k]}</button>
              `).join("")}
            </div>
            <div class="pg-thumb-grid" id="pg-thumb-grid"></div>
          </div>
        </aside>

        <!-- Center Stage Column -->
        <section class="pg-stage-col" aria-label="Interactive stage">
          <div class="pg-stage-card">
            <div class="pg-stage-toolbar">
              <div class="pg-toolbar-group">
                <button type="button" class="btn btn-secondary btn-sm" id="pg-play-btn"></button>
                <button type="button" class="btn btn-secondary btn-sm" id="pg-replay-btn" aria-label="Replay from start">Replay</button>
                <div class="pg-title-meta">
                  <span class="pg-active-title" id="pg-active-title">${escapeHtml(activePattern.name)}</span>
                  <span class="pg-active-meta" id="pg-active-meta">${activePattern.kind} · ${pg.gridSize}×${pg.gridSize} · ${pg.shape}</span>
                </div>
              </div>

              <div class="pg-toolbar-group">
                <div class="tab-group" role="group" aria-label="Stage background" id="pg-bg-switcher">
                  <button type="button" class="tab-btn" data-bg-mode="page" aria-selected="${pg.bgMode === "page" ? "true" : "false"}">Page</button>
                  <button type="button" class="tab-btn" data-bg-mode="dark" aria-selected="${pg.bgMode === "dark" ? "true" : "false"}">Dark</button>
                  <button type="button" class="tab-btn" data-bg-mode="light" aria-selected="${pg.bgMode === "light" ? "true" : "false"}">Light</button>
                </div>

                <div class="pg-zoom-stepper" role="group" aria-label="Stage zoom">
                  <button type="button" class="pg-zoom-btn" id="pg-zoom-out" aria-label="Zoom out">−</button>
                  <span class="pg-zoom-val" id="pg-zoom-val">${pg.zoom}%</span>
                  <button type="button" class="pg-zoom-btn" id="pg-zoom-in" aria-label="Zoom in">+</button>
                </div>
              </div>
            </div>

            <div class="pg-stage-surface" id="pg-stage-surface" data-bg="${pg.bgMode}">
              <span class="pg-stage-chip pg-chip-left${state.pgPlaying ? "" : " is-paused"}" id="pg-stage-status">
                <span class="pg-status-dot" aria-hidden="true"></span>
                <span id="pg-stage-status-label">${state.pgPlaying ? "Active" : "Paused"}</span>
              </span>
              <span class="pg-stage-chip pg-chip-right" id="pg-stage-renderer-chip">${getRendererLabel(pg.renderer)} · ${visibleDots} dots</span>
              <canvas
                class="dot-canvas"
                id="pg-stage-canvas"
                role="img"
                aria-label="${escapeHtml(activePattern.name)} live playground dot-matrix stage"
              ></canvas>
              <span class="pg-stage-bottom-meta" id="pg-stage-bottom-meta">${escapeHtml(activePattern.name)} · ${pg.gridSize}×${pg.gridSize} ${pg.layout} · ${pg.shape} · ${pg.speed.toFixed(2)}×</span>
            </div>

            <div class="pg-timeline-bar">
              <label class="sr-only" for="pg-scrubber">Timeline position</label>
              <span class="pg-time-mono" id="pg-time-current">${formatSeconds(state.pgPhase * cycleDur)}</span>
              <input
                type="range"
                id="pg-scrubber"
                class="pg-range"
                min="0"
                max="100"
                value="${Math.round(state.pgPhase * 100)}"
              >
              <span class="pg-time-mono pg-time-total" id="pg-time-total">${formatSeconds(cycleDur)}</span>
              <button
                type="button"
                class="pg-toggle-pill"
                id="pg-loop-btn"
                aria-pressed="${pg.loop ? "true" : "false"}"
              >Loop</button>
            </div>
          </div>

          <div class="pg-code-card">
            <div class="pg-code-header">
              <div class="tab-group" role="tablist" aria-label="Output format tabs" id="pg-code-tabs">
                <button type="button" class="tab-btn" role="tab" data-code-tab="preset" aria-selected="${pg.codeTab === "preset" ? "true" : "false"}">Preset</button>
                <button type="button" class="tab-btn" role="tab" data-code-tab="notes" aria-selected="${pg.codeTab === "notes" ? "true" : "false"}">Notes</button>
                <button type="button" class="tab-btn" role="tab" data-code-tab="share" aria-selected="${pg.codeTab === "share" ? "true" : "false"}">Share</button>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="pg-copy-code">Copy</button>
            </div>
            <pre class="pg-code-pre" id="pg-code-output">${escapeHtml(buildPlaygroundCodeContent())}</pre>
          </div>
        </section>

        <!-- Right Inspector Column -->
        <aside class="pg-inspector-col" aria-label="Pattern inspector controls">
          <div class="inspector-card">
            <div class="inspector-card-head">
              <h2 class="inspector-title">Layout</h2>
            </div>
            <div class="control-row">
              <div class="seg-control" id="ctrl-layout" role="group" aria-label="Layout aperture">
                ${["grid", "radial", "strip", "diamond"].map((m) => `
                  <button type="button" class="seg-control-btn${pg.layout === m ? " is-active" : ""}" data-layout="${m}">
                    ${m.charAt(0).toUpperCase() + m.slice(1)}
                  </button>
                `).join("")}
              </div>
            </div>
            <div class="control-row">
              <div class="control-label-line">
                <label for="ctrl-grid">Grid density</label>
                <span class="control-value" id="val-grid">${pg.gridSize}×${pg.gridSize}</span>
              </div>
              <input type="range" id="ctrl-grid" class="pg-range" min="7" max="19" step="2" value="${pg.gridSize}">
            </div>
          </div>

          <div class="inspector-card">
            <div class="inspector-card-head">
              <h2 class="inspector-title">Dots</h2>
            </div>
            <div class="control-row">
              <div class="seg-control" id="ctrl-shape" role="group" aria-label="Dot shape">
                ${["circle", "square", "rounded", "diamond"].map((s) => `
                  <button type="button" class="seg-control-btn${pg.shape === s ? " is-active" : ""}" data-shape="${s}">
                    ${s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                `).join("")}
              </div>
            </div>
            <div class="control-row">
              <div class="control-label-line">
                <label for="ctrl-dot-size">Dot size</label>
                <span class="control-value" id="val-dot-size">${pg.dotSize}%</span>
              </div>
              <input type="range" id="ctrl-dot-size" class="pg-range" min="25" max="95" value="${pg.dotSize}">
            </div>
            <div class="control-row">
              <div class="control-label-line">
                <label for="ctrl-glow">Glow</label>
                <span class="control-value" id="val-glow">${pg.glow}%</span>
              </div>
              <input type="range" id="ctrl-glow" class="pg-range" min="0" max="100" value="${pg.glow}">
            </div>
            <div class="control-row">
              <div class="control-label-line">
                <label for="ctrl-floor">Inactive floor</label>
                <span class="control-value" id="val-floor">${pg.floor}%</span>
              </div>
              <input type="range" id="ctrl-floor" class="pg-range" min="5" max="45" value="${pg.floor}">
            </div>
          </div>

          <div class="inspector-card">
            <div class="inspector-card-head">
              <h2 class="inspector-title">Color</h2>
              <span class="control-value" id="val-color">${SWATCHES[pg.color].label}</span>
            </div>
            <div class="swatch-grid" id="ctrl-swatches" role="group" aria-label="Color swatch">
              ${Object.keys(SWATCHES).map((key) => `
                <button
                  type="button"
                  class="swatch-btn${pg.color === key ? " is-active" : ""}"
                  data-swatch="${key}"
                  style="background:${SWATCHES[key].hex};"
                  aria-label="Select ${SWATCHES[key].label} swatch"
                  aria-pressed="${pg.color === key ? "true" : "false"}"
                ></button>
              `).join("")}
            </div>
          </div>

          <div class="inspector-card">
            <div class="inspector-card-head">
              <h2 class="inspector-title">Motion</h2>
            </div>
            <div class="control-row">
              <div class="control-label-line">
                <label for="ctrl-speed">Speed</label>
                <span class="control-value" id="val-speed">${pg.speed.toFixed(2)}×</span>
              </div>
              <input type="range" id="ctrl-speed" class="pg-range" min="0.25" max="2.5" step="0.05" value="${pg.speed}">
            </div>
            <div class="control-row">
              <div class="control-label-line">
                <label for="ctrl-value">Progress / Value</label>
                <span class="control-value" id="val-value">${pg.value}%</span>
              </div>
              <input type="range" id="ctrl-value" class="pg-range" min="0" max="100" value="${pg.value}">
            </div>
          </div>

          <div class="inspector-card">
            <div class="inspector-card-head">
              <h2 class="inspector-title">Renderer</h2>
            </div>
            <div class="seg-control" id="ctrl-renderer" role="group" aria-label="Renderer mode">
              <button type="button" class="seg-control-btn${pg.renderer === "canvas" ? " is-active" : ""}" data-renderer="canvas">Canvas 2D</button>
              <button type="button" class="seg-control-btn${pg.renderer === "pixel" ? " is-active" : ""}" data-renderer="pixel">Crisp Pixel</button>
              <button type="button" class="seg-control-btn${pg.renderer === "bloom" ? " is-active" : ""}" data-renderer="bloom">Soft Bloom</button>
            </div>
            <button type="button" class="reset-btn" id="pg-reset-btn">Reset to Pattern Defaults</button>
          </div>
        </aside>
      </div>
    `;

    syncPlayPauseUi();

    function selectPattern(patternId) {
      const picked = getPatternById(patternId);
      state.pg.patternId = picked.id;
      state.pg.color = picked.color;
      state.pg.shape = picked.shape;
      state.pg.layout = picked.layout;
      state.pg.value = Math.round(picked.value * 100);
      savePlaygroundState();
      renderPlayground(main);
    }

    // Mobile horizontal pattern strip clicks + active pill scroll
    const mobileStrip = document.getElementById("pg-mobile-strip");
    if (mobileStrip) {
      mobileStrip.addEventListener("click", (ev) => {
        const btn = ev.target.closest("[data-strip-pattern]");
        if (!btn) return;
        selectPattern(btn.getAttribute("data-strip-pattern"));
      });
      const activeStripPill = mobileStrip.querySelector(".pg-strip-pill.is-active");
      if (activeStripPill && activeStripPill.scrollIntoView) {
        activeStripPill.scrollIntoView({ block: "nearest", inline: "center", behavior: "auto" });
      }
    }

    function updateStageHeaderAndCode() {
      const cur = getPatternById(state.pg.patternId);
      const titleEl = document.getElementById("pg-active-title");
      const metaEl = document.getElementById("pg-active-meta");
      const rendChip = document.getElementById("pg-stage-renderer-chip");
      const bottomMeta = document.getElementById("pg-stage-bottom-meta");
      const stageCanvas = document.getElementById("pg-stage-canvas");
      const codeEl = document.getElementById("pg-code-output");
      const dotsCount = countVisibleDots(state.pg.gridSize, state.pg.gridSize, state.pg.layout);
      if (titleEl) titleEl.textContent = cur.name;
      if (metaEl) metaEl.textContent = `${cur.kind} · ${state.pg.gridSize}×${state.pg.gridSize} · ${state.pg.shape}`;
      if (rendChip) rendChip.textContent = `${getRendererLabel(state.pg.renderer)} · ${dotsCount} dots`;
      if (bottomMeta) bottomMeta.textContent = `${cur.name} · ${state.pg.gridSize}×${state.pg.gridSize} ${state.pg.layout} · ${state.pg.shape} · ${state.pg.speed.toFixed(2)}×`;
      if (stageCanvas) stageCanvas.setAttribute("aria-label", `${cur.name} live playground dot-matrix stage (${state.pg.layout}, ${state.pg.color})`);
      if (codeEl) codeEl.textContent = buildPlaygroundCodeContent();
      syncTimelineDisplay();
      savePlaygroundState();
      renderAllCanvasesNow();
    }

    // Register main stage canvas
    const stageCanvas = document.getElementById("pg-stage-canvas");
    const stageEntry = registerCanvas(
      stageCanvas,
      () => {
        const bg = state.pg.bgMode;
        const darkStage = bg === "dark" ? true : bg === "light" ? false : isDarkThemeActive();
        return {
          patternId: state.pg.patternId,
          cols: state.pg.gridSize,
          rows: state.pg.gridSize,
          shape: state.pg.shape,
          layout: state.pg.layout,
          color: state.pg.color,
          speed: state.pg.speed,
          value: state.pg.value / 100,
          dotSize: state.pg.dotSize / 100,
          glow: state.pg.glow / 100,
          floor: state.pg.floor / 100,
          renderer: state.pg.renderer,
          zoom: state.pg.zoom,
          isDarkBg: darkStage
        };
      },
      () => state.pgPhase * 4.0
    );

    // Populate left thumbnail grid
    function populateThumbnails() {
      // Remove stale thumbnail canvas entries while keeping stageEntry
      for (const entry of Array.from(activeCanvases)) {
        if (entry !== stageEntry) activeCanvases.delete(entry);
      }

      const thumbGrid = document.getElementById("pg-thumb-grid");
      const countEl = document.getElementById("pg-picker-count");
      const q = state.pg.search.trim().toLowerCase();

      const filtered = PATTERNS.filter((p) => {
        const kindOk = state.pg.kind === "all" || p.kind === state.pg.kind;
        const textOk = !q ||
          p.name.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q) ||
          p.useCase.toLowerCase().includes(q) ||
          p.kind.toLowerCase().includes(q);
        return kindOk && textOk;
      });

      countEl.textContent = `${filtered.length}`;
      thumbGrid.innerHTML = filtered.map((p) => `
        <button
          type="button"
          class="pg-thumb-btn${state.pg.patternId === p.id ? " is-active" : ""}"
          data-pick-pattern="${p.id}"
          aria-label="Select ${escapeHtml(p.name)}"
          aria-pressed="${state.pg.patternId === p.id ? "true" : "false"}"
        >
          <span class="pg-thumb-canvas-wrap">
            <canvas class="dot-canvas" data-thumb-pattern="${p.id}" aria-hidden="true"></canvas>
          </span>
          <span class="pg-thumb-label">${escapeHtml(p.name)}</span>
        </button>
      `).join("");

      thumbGrid.querySelectorAll("canvas[data-thumb-pattern]").forEach((cv) => {
        const p = getPatternById(cv.getAttribute("data-thumb-pattern"));
        registerCanvas(cv, () => ({
          patternId: p.id,
          cols: Math.min(p.cols, 9),
          rows: Math.min(p.rows, 9),
          shape: p.shape,
          layout: p.layout,
          color: p.color,
          speed: p.speed,
          value: p.value,
          dotSize: p.dotSize,
          glow: 0,
          floor: 0.16,
          renderer: "canvas"
        }));
      });

      thumbGrid.querySelectorAll("[data-pick-pattern]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectPattern(btn.getAttribute("data-pick-pattern"));
        });
      });
    }

    populateThumbnails();

    // Search & kind filters
    document.getElementById("pg-search-input").addEventListener("input", (ev) => {
      state.pg.search = ev.target.value;
      savePlaygroundState();
      populateThumbnails();
    });

    document.getElementById("pg-kind-pills").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-pg-kind]");
      if (!btn) return;
      state.pg.kind = btn.getAttribute("data-pg-kind");
      document.querySelectorAll("[data-pg-kind]").forEach((b) => {
        b.classList.toggle("is-active", b.getAttribute("data-pg-kind") === state.pg.kind);
      });
      savePlaygroundState();
      populateThumbnails();
    });

    // Stage playback controls
    document.getElementById("pg-play-btn").addEventListener("click", () => {
      if (!state.pgPlaying && state.pgPhase >= 1) state.pgPhase = 0;
      state.pgPlaying = !state.pgPlaying;
      syncPlayPauseUi();
    });

    document.getElementById("pg-replay-btn").addEventListener("click", () => {
      state.pgPhase = 0;
      state.pgPlaying = true;
      syncPlayPauseUi();
      syncTimelineDisplay();
      renderAllCanvasesNow();
    });

    document.getElementById("pg-scrubber").addEventListener("input", (ev) => {
      state.pgPhase = Number(ev.target.value) / 100;
      syncTimelineDisplay();
      renderAllCanvasesNow();
    });

    document.getElementById("pg-loop-btn").addEventListener("click", (ev) => {
      state.pg.loop = !state.pg.loop;
      ev.currentTarget.setAttribute("aria-pressed", state.pg.loop ? "true" : "false");
      updateStageHeaderAndCode();
    });

    // Background switcher
    document.getElementById("pg-bg-switcher").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-bg-mode]");
      if (!btn) return;
      state.pg.bgMode = btn.getAttribute("data-bg-mode");
      document.getElementById("pg-stage-surface").setAttribute("data-bg", state.pg.bgMode);
      document.querySelectorAll("[data-bg-mode]").forEach((b) => {
        b.setAttribute("aria-selected", b.getAttribute("data-bg-mode") === state.pg.bgMode ? "true" : "false");
      });
      updateStageHeaderAndCode();
    });

    // Zoom stepper
    function setZoom(next) {
      state.pg.zoom = clamp(next, 60, 180);
      document.getElementById("pg-zoom-val").textContent = `${state.pg.zoom}%`;
      updateStageHeaderAndCode();
    }
    document.getElementById("pg-zoom-out").addEventListener("click", () => setZoom(state.pg.zoom - 15));
    document.getElementById("pg-zoom-in").addEventListener("click", () => setZoom(state.pg.zoom + 15));

    // Bottom code tabs + copy
    document.getElementById("pg-code-tabs").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-code-tab]");
      if (!btn) return;
      state.pg.codeTab = btn.getAttribute("data-code-tab");
      document.querySelectorAll("[data-code-tab]").forEach((b) => {
        b.setAttribute("aria-selected", b.getAttribute("data-code-tab") === state.pg.codeTab ? "true" : "false");
      });
      updateStageHeaderAndCode();
    });

    document.getElementById("pg-copy-code").addEventListener("click", (ev) => {
      const btn = ev.currentTarget;
      copyText(buildPlaygroundCodeContent(), () => {
        btn.textContent = "Copied";
        setTimeout(() => { btn.textContent = "Copy"; }, 1400);
        showToast("Playground output copied");
      });
    });

    // Inspector: Layout
    document.getElementById("ctrl-layout").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-layout]");
      if (!btn) return;
      state.pg.layout = btn.getAttribute("data-layout");
      document.querySelectorAll("[data-layout]").forEach((b) => {
        b.classList.toggle("is-active", b.getAttribute("data-layout") === state.pg.layout);
      });
      updateStageHeaderAndCode();
    });

    document.getElementById("ctrl-grid").addEventListener("input", (ev) => {
      state.pg.gridSize = Number(ev.target.value);
      document.getElementById("val-grid").textContent = `${state.pg.gridSize}×${state.pg.gridSize}`;
      updateStageHeaderAndCode();
    });

    // Inspector: Dots
    document.getElementById("ctrl-shape").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-shape]");
      if (!btn) return;
      state.pg.shape = btn.getAttribute("data-shape");
      document.querySelectorAll("[data-shape]").forEach((b) => {
        b.classList.toggle("is-active", b.getAttribute("data-shape") === state.pg.shape);
      });
      updateStageHeaderAndCode();
    });

    document.getElementById("ctrl-dot-size").addEventListener("input", (ev) => {
      state.pg.dotSize = Number(ev.target.value);
      document.getElementById("val-dot-size").textContent = `${state.pg.dotSize}%`;
      updateStageHeaderAndCode();
    });

    document.getElementById("ctrl-glow").addEventListener("input", (ev) => {
      state.pg.glow = Number(ev.target.value);
      document.getElementById("val-glow").textContent = `${state.pg.glow}%`;
      updateStageHeaderAndCode();
    });

    document.getElementById("ctrl-floor").addEventListener("input", (ev) => {
      state.pg.floor = Number(ev.target.value);
      document.getElementById("val-floor").textContent = `${state.pg.floor}%`;
      updateStageHeaderAndCode();
    });

    // Inspector: Color swatches
    document.getElementById("ctrl-swatches").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-swatch]");
      if (!btn) return;
      state.pg.color = btn.getAttribute("data-swatch");
      document.getElementById("val-color").textContent = SWATCHES[state.pg.color].label;
      document.querySelectorAll("[data-swatch]").forEach((b) => {
        const active = b.getAttribute("data-swatch") === state.pg.color;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      updateStageHeaderAndCode();
    });

    // Inspector: Motion
    document.getElementById("ctrl-speed").addEventListener("input", (ev) => {
      state.pg.speed = Number(ev.target.value);
      document.getElementById("val-speed").textContent = `${state.pg.speed.toFixed(2)}×`;
      updateStageHeaderAndCode();
    });

    document.getElementById("ctrl-value").addEventListener("input", (ev) => {
      state.pg.value = Number(ev.target.value);
      document.getElementById("val-value").textContent = `${state.pg.value}%`;
      updateStageHeaderAndCode();
    });

    // Inspector: Renderer
    document.getElementById("ctrl-renderer").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-renderer]");
      if (!btn) return;
      state.pg.renderer = btn.getAttribute("data-renderer");
      document.querySelectorAll("[data-renderer]").forEach((b) => {
        b.classList.toggle("is-active", b.getAttribute("data-renderer") === state.pg.renderer);
      });
      updateStageHeaderAndCode();
    });

    // Reset button
    document.getElementById("pg-reset-btn").addEventListener("click", () => {
      const p = getPatternById(state.pg.patternId);
      state.pg.layout = p.layout;
      state.pg.gridSize = Math.max(7, Math.min(19, p.cols));
      state.pg.shape = p.shape;
      state.pg.dotSize = Math.round(p.dotSize * 100);
      state.pg.glow = Math.round(p.glow * 100);
      state.pg.floor = Math.round(p.floor * 100);
      state.pg.color = p.color;
      state.pg.speed = p.speed;
      state.pg.value = Math.round(p.value * 100);
      state.pg.renderer = "canvas";
      state.pg.zoom = 100;
      state.pg.loop = true;
      savePlaygroundState();
      renderPlayground(main);
      showToast(`Reset ${p.name} to default preset`);
    });
  }

  // =========================================================================
  // ROUTER & CHROME INTERACTIONS
  // =========================================================================
  function parseRouteFromHash() {
    const raw = (window.location.hash || "#/").replace(/^#/, "");
    const [pathPart, queryPart] = raw.split("?");
    const cleaned = (pathPart || "/").replace(/\/+$/, "") || "/";

    if (queryPart && cleaned === "/playground") {
      const params = new URLSearchParams(queryPart);
      if (params.get("p") && PATTERNS.some((x) => x.id === params.get("p"))) {
        state.pg.patternId = params.get("p");
        if (params.get("l")) state.pg.layout = params.get("l");
        if (params.get("g")) state.pg.gridSize = clamp(Number(params.get("g")) || 11, 7, 19);
        if (params.get("sh")) state.pg.shape = params.get("sh");
        if (params.get("c") && SWATCHES[params.get("c")]) state.pg.color = params.get("c");
        if (params.get("s")) state.pg.speed = clamp(Number(params.get("s")) || 1, 0.25, 2.5);
        if (params.get("v")) state.pg.value = clamp(Number(params.get("v")) || 68, 0, 100);
        if (params.get("r")) state.pg.renderer = params.get("r");
        savePlaygroundState();
      }
    }

    if (cleaned === "/examples") return "examples";
    if (cleaned === "/docs") return "docs";
    if (cleaned === "/engine") return "engine";
    if (cleaned === "/playground") return "playground";
    return "home";
  }

  function updateNavActiveState(route) {
    document.querySelectorAll("[data-route]").forEach((link) => {
      const active = link.getAttribute("data-route") === route;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function closeMobileMenu() {
    const btn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-nav-drawer");
    if (btn && drawer) {
      btn.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
    }
  }

  function openPlaygroundIoDialog(mode) {
    const dialog = document.getElementById("pg-io-dialog");
    const titleEl = document.getElementById("pg-io-title");
    const bodyEl = document.getElementById("pg-io-body");
    if (!dialog || !titleEl || !bodyEl) return;

    if (mode === "import") {
      titleEl.textContent = "Import Preset";
      bodyEl.innerHTML = `
        <p class="pg-io-desc">Paste a Dotfield Studio preset block, JSON specification, or share hash token below to load its parameters into the stage.</p>
        <label class="sr-only" for="pg-import-textarea">Preset definition</label>
        <textarea class="pg-io-textarea" id="pg-import-textarea" autofocus placeholder='preset: dotfield/radar layout=radial cols=13 rows=13 shape=circle color=amber speed=1.00 value=75%'></textarea>
        <div class="pg-io-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="pg-io-cancel">Cancel</button>
          <button type="button" class="btn btn-primary btn-sm" id="pg-io-apply">Apply Preset</button>
        </div>
      `;
      document.getElementById("pg-io-cancel").addEventListener("click", () => dialog.close("cancel"));
      document.getElementById("pg-io-apply").addEventListener("click", () => {
        const val = document.getElementById("pg-import-textarea").value;
        if (parseImportedPresetText(val)) {
          savePlaygroundState();
          dialog.close("apply");
          const main = document.getElementById("app-main");
          if (main && state.route === "playground") renderPlayground(main);
          showToast("Preset imported into Playground");
        } else {
          showToast("No valid preset fields recognized");
        }
      });
    } else {
      titleEl.textContent = "Export Preset";
      const jsonStr = buildPlaygroundJsonExport();
      const presetStr = buildPlaygroundCodeContent();
      bodyEl.innerHTML = `
        <p class="pg-io-desc">Copy the current Playground configuration or save it locally as a JSON preset file.</p>
        <label class="sr-only" for="pg-export-textarea">Exported preset JSON</label>
        <textarea class="pg-io-textarea" id="pg-export-textarea" readonly>${escapeHtml(jsonStr)}</textarea>
        <div class="pg-io-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="pg-io-copy-preset">Copy Preset</button>
          <button type="button" class="btn btn-primary btn-sm" id="pg-io-download-json" autofocus>Download JSON</button>
        </div>
      `;
      document.getElementById("pg-io-copy-preset").addEventListener("click", () => {
        copyText(presetStr, () => {
          showToast("Preset copied to clipboard");
        });
      });
      document.getElementById("pg-io-download-json").addEventListener("click", () => {
        const blob = new Blob([jsonStr + "\n"], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `dotfield-${state.pg.patternId}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 500);
        showToast("Downloaded preset JSON");
      });
    }

    if (dialog.showModal) {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function renderRoute() {
    const route = parseRouteFromHash();
    state.route = route;
    document.body.dataset.route = route;
    clearRegisteredCanvases();
    closeMobileMenu();
    updateNavActiveState(route);

    const main = document.getElementById("app-main");
    if (!main) return;

    if (route === "examples") {
      renderExamples(main);
    } else if (route === "docs") {
      renderDocs(main);
    } else if (route === "engine") {
      renderEngine(main);
    } else if (route === "playground") {
      renderPlayground(main);
    } else {
      renderHome(main);
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function init() {
    // Header theme toggle
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", toggleTheme);
    }

    // Playground-only header actions (Import, Share link, Export)
    const pgImportBtn = document.getElementById("pg-header-import");
    if (pgImportBtn) {
      pgImportBtn.addEventListener("click", () => openPlaygroundIoDialog("import"));
    }

    const pgShareBtn = document.getElementById("pg-header-share");
    if (pgShareBtn) {
      pgShareBtn.addEventListener("click", () => {
        const shareHash = buildPlaygroundShareHash();
        copyText(shareHash, () => {
          const span = pgShareBtn.querySelector("span");
          if (span) {
            span.textContent = "Copied";
            setTimeout(() => { span.textContent = "Share link"; }, 1400);
          }
          showToast("Share link copied");
        });
      });
    }

    const pgExportBtn = document.getElementById("pg-header-export");
    if (pgExportBtn) {
      pgExportBtn.addEventListener("click", () => openPlaygroundIoDialog("export"));
    }

    // Native <dialog> close reset + light-dismiss fallback for browsers without closedby
    const ioDialog = document.getElementById("pg-io-dialog");
    if (ioDialog) {
      ioDialog.addEventListener("close", () => {
        ioDialog.returnValue = "";
      });
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        const isOutside = (e) => {
          const r = ioDialog.getBoundingClientRect();
          return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        let pressedOutside = false;
        ioDialog.addEventListener("pointerdown", (e) => { pressedOutside = isOutside(e); });
        ioDialog.addEventListener("pointerup", (e) => {
          if (pressedOutside && isOutside(e)) ioDialog.close();
        });
      }
    }

    // Mobile drawer toggle
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-nav-drawer");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        const open = mobileBtn.getAttribute("aria-expanded") === "true";
        mobileBtn.setAttribute("aria-expanded", open ? "false" : "true");
        mobileDrawer.hidden = open;
      });
    }

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") closeMobileMenu();
    });

    // Footer convenience links (category pre-filter & FAQ scroll)
    document.querySelectorAll("[data-example-filter]").forEach((a) => {
      a.addEventListener("click", () => {
        state.examplesFilter = a.getAttribute("data-example-filter");
      });
    });

    document.querySelectorAll("[data-scroll-faq]").forEach((a) => {
      a.addEventListener("click", () => {
        setTimeout(() => {
          const faq = document.getElementById("home-faq");
          if (faq) faq.scrollIntoView({ behavior: state.reducedMotion ? "auto" : "smooth" });
        }, 60);
      });
    });

    // Watch reduced-motion changes
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener("change", (ev) => {
        state.reducedMotion = ev.matches;
        renderAllCanvasesNow();
      });
    }

    // Re-render on resize
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(renderAllCanvasesNow, 80);
    });

    window.addEventListener("hashchange", renderRoute);
    renderRoute();
    requestAnimationFrame(tick);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
