(() => {
  "use strict";

  /* --------------------------------------------------------------------------
     Curated Original Motion Gallery Dataset
     Batch 1: 20 drops covering all 15 categories (14 animated WebP + 6 static WebP)
     Batch 2: 15 fresh drops appended via Load More for infinite-scroll feel
     -------------------------------------------------------------------------- */
  const BATCH_ONE = [
    {
      id: "aetheris-neural",
      name: "Aetheris Neural",
      category: "AI products",
      section: "sites",
      pricing: "pro",
      likes: 482,
      featuredRank: 1,
      recentOrder: 20,
      image: "img/preview-01.webp",
      animated: true,
      alt: "Animated preview of Aetheris Neural showcasing flowing violet and peach aurora ribbons above a glowing prompt pill.",
      note: "Fluid dual-ribbon shader motion paired with a softly breathing prompt composer for generative AI workflows."
    },
    {
      id: "kinetix-prism",
      name: "Kinetix Prism",
      category: "3D & interactive",
      section: "sites",
      pricing: "pro",
      likes: 619,
      featuredRank: 2,
      recentOrder: 19,
      image: "img/preview-02.webp",
      animated: true,
      alt: "Animated preview of Kinetix Prism displaying a rotating glowing 3D wireframe polyhedron and orbital rings.",
      note: "Real-time wireframe projection with dual inclined orbital tracks and subtle dot-matrix telemetry framing."
    },
    {
      id: "pulsegrid-cloud",
      name: "PulseGrid Cloud",
      category: "SaaS & tech",
      section: "dashboards",
      pricing: "free",
      likes: 356,
      featuredRank: 4,
      recentOrder: 18,
      image: "img/preview-03.webp",
      animated: true,
      alt: "Animated preview of PulseGrid Cloud featuring oscillating cyan-violet telemetry bars and a live signal scanline.",
      note: "Split SaaS hero pairing restrained typography with an animated live-metric dashboard viewport."
    },
    {
      id: "sora-lin-studio",
      name: "Sora Lin Studio",
      category: "Portfolios",
      section: "sites",
      pricing: "free",
      likes: 294,
      featuredRank: 6,
      recentOrder: 17,
      image: "img/preview-04.webp",
      animated: true,
      alt: "Animated preview of Sora Lin Studio showing a horizontal kinetic showcase reel sliding under bold tangerine headline bars.",
      note: "Continuous editorial marquee cards floating in sinusoidal phase beneath high-contrast portfolio titles."
    },
    {
      id: "veltro-vault",
      name: "Veltro Vault",
      category: "Finance & crypto",
      section: "dashboards",
      pricing: "pro",
      likes: 538,
      featuredRank: 3,
      recentOrder: 16,
      image: "img/preview-05.webp",
      animated: true,
      alt: "Animated preview of Veltro Vault showing a luminous emerald liquidity spline wave with a gliding beacon dot.",
      note: "Precision dark fintech telemetry featuring a reactive spline curve, glass balance tiles, and emerald aura lighting."
    },
    {
      id: "nocturne-works",
      name: "Nocturne Works",
      category: "Agency & creative",
      section: "sites",
      pricing: "pro",
      likes: 412,
      featuredRank: 5,
      recentOrder: 15,
      image: "img/preview-06.webp",
      animated: true,
      alt: "Animated preview of Nocturne Works with drifting peach, pink, and violet gradient orbs behind Swiss crosshair gridlines.",
      note: "Ambient chromatic orbs drifting behind a disciplined Swiss crosshair frame and frosted studio lockup."
    },
    {
      id: "atelier-solis",
      name: "Atelier Solis",
      category: "Stores & fashion",
      section: "sites",
      pricing: "free",
      likes: 267,
      featuredRank: 9,
      recentOrder: 14,
      image: "img/preview-07.webp",
      animated: true,
      alt: "Animated preview of Atelier Solis featuring a warm sandstone fashion lookbook arch and gently levitating price pill.",
      note: "Warm stone luxury storefront balancing crisp lookbook typography with floating arched product photography."
    },
    {
      id: "voltaic-gt",
      name: "Voltaic GT",
      category: "Cars & industry",
      section: "sites",
      pricing: "pro",
      likes: 504,
      featuredRank: 7,
      recentOrder: 13,
      image: "img/preview-08.webp",
      animated: true,
      alt: "Animated preview of Voltaic GT displaying aerodynamic red speed streaks over a dark carbon silhouette and glowing tailbar.",
      note: "Automotive launch stage with directional wind-tunnel light streaks and pulsing performance telemetry specs."
    },
    {
      id: "monolith-estates",
      name: "Monolith Estates",
      category: "Real estate",
      section: "sites",
      pricing: "free",
      likes: 229,
      featuredRank: 11,
      recentOrder: 12,
      image: "img/preview-09.webp",
      animated: true,
      alt: "Animated preview of Monolith Estates with golden-hour light sweeping across dark architectural tower windows.",
      note: "Architectural residence showcase illuminated by a slow golden-hour reflection sweep across concrete facades."
    },
    {
      id: "kuro-matcha",
      name: "Kuro Matcha",
      category: "Food & drink",
      section: "sites",
      pricing: "free",
      likes: 318,
      featuredRank: 10,
      recentOrder: 11,
      image: "img/preview-10.webp",
      animated: true,
      alt: "Animated preview of Kuro Matcha showing concentric lime-matcha ripples expanding smoothly on deep obsidian.",
      note: "Calm ceremonial beverage launch driven by concentric liquid ripples and crisp botanical green accents."
    },
    {
      id: "lumina-breath",
      name: "Lumina Breath",
      category: "Health & wellness",
      section: "sites",
      pricing: "free",
      likes: 341,
      featuredRank: 12,
      recentOrder: 10,
      image: "img/preview-11.webp",
      animated: true,
      alt: "Animated preview of Lumina Breath with an expanding and contracting teal-lavender breathing aurora halo.",
      note: "Guided somatic wellness hero whose concentric halo scales rhythmically on a soothing inhale-exhale curve."
    },
    {
      id: "solstice-villas",
      name: "Solstice Villas",
      category: "Travel & hotels",
      section: "sites",
      pricing: "pro",
      likes: 389,
      featuredRank: 8,
      recentOrder: 9,
      image: "img/preview-12.webp",
      animated: true,
      alt: "Animated preview of Solstice Villas depicting a glowing amber dusk sun over undulating ocean horizon waves and a booking pill.",
      note: "Hospitality hero pairing layered dusk sea parallax with a floating single-row reservation search bar."
    },
    {
      id: "prismos-launch",
      name: "PrismOS Launch",
      category: "Landing pages",
      section: "sites",
      pricing: "pro",
      likes: 446,
      featuredRank: 13,
      recentOrder: 8,
      image: "img/preview-13.webp",
      animated: true,
      alt: "Animated preview of PrismOS Launch showing four rim-lit dark bento cards levitating softly in staggered phase.",
      note: "Product launch showcase with staggered buoyant bento panels and pastel neon border illumination."
    },
    {
      id: "nova-synth",
      name: "Nova Synth",
      category: "Hero sections",
      section: "sites",
      pricing: "free",
      likes: 572,
      featuredRank: 14,
      recentOrder: 7,
      image: "img/preview-14.webp",
      animated: true,
      alt: "Animated preview of Nova Synth displaying a forward-scrolling magenta perspective grid beneath a shimmering headline.",
      note: "High-impact hero section combining an infinite perspective synth floor with a sweeping headline sheen."
    },
    {
      id: "bento-modular",
      name: "Bento Modular",
      category: "Sections",
      section: "dashboards",
      pricing: "free",
      likes: 214,
      featuredRank: 15,
      recentOrder: 6,
      image: "img/preview-15.webp",
      animated: false,
      alt: "Static preview of Bento Modular featuring a four-tile dark modular feature section with peach, pink, and lavender badges.",
      note: "Reusable modular feature section grid structured around 16px dark cards and restrained pastel signal bars."
    },
    {
      id: "synthflow-agent",
      name: "SynthFlow Agent",
      category: "AI products",
      section: "dashboards",
      pricing: "pro",
      likes: 398,
      featuredRank: 16,
      recentOrder: 5,
      image: "img/preview-16.webp",
      animated: false,
      alt: "Static preview of SynthFlow Agent displaying a violet-wired multi-agent node graph interface on dark slate.",
      note: "Visual orchestration workspace highlighting interconnected autonomous workflow nodes and live status dots."
    },
    {
      id: "metriccore-hq",
      name: "MetricCore HQ",
      category: "SaaS & tech",
      section: "dashboards",
      pricing: "free",
      likes: 278,
      featuredRank: 17,
      recentOrder: 4,
      image: "img/preview-17.webp",
      animated: false,
      alt: "Static preview of MetricCore HQ showing a dark analytics dashboard with sidebar navigation, three KPI cards, and an indigo area chart.",
      note: "Executive SaaS analytics workspace organized around crisp hairline borders and high-legibility chart fills."
    },
    {
      id: "helix-sculpt",
      name: "Helix Sculpt",
      category: "3D & interactive",
      section: "sites",
      pricing: "pro",
      likes: 465,
      featuredRank: 18,
      recentOrder: 3,
      image: "img/preview-18.webp",
      animated: false,
      alt: "Static preview of Helix Sculpt showing an iridescent violet-chrome sphere encircled by luminous orbital rings.",
      note: "Sculptural WebGL centerpiece study exploring specular metallic shading and twin geometric ring orbits."
    },
    {
      id: "forma-bureau",
      name: "Forma Bureau",
      category: "Agency & creative",
      section: "sites",
      pricing: "free",
      likes: 251,
      featuredRank: 19,
      recentOrder: 2,
      image: "img/preview-19.webp",
      animated: false,
      alt: "Static preview of Forma Bureau presenting a high-contrast Swiss layout with bold tangerine and warm ivory geometric blocks.",
      note: "Swiss-inspired agency index balancing vibrant tangerine poster blocks with disciplined monochrome typography."
    },
    {
      id: "kairo-motion",
      name: "Kairo Motion",
      category: "Portfolios",
      section: "sites",
      pricing: "free",
      likes: 309,
      featuredRank: 20,
      recentOrder: 1,
      image: "img/preview-20.webp",
      animated: false,
      alt: "Static preview of Kairo Motion featuring a centered dark showreel frame with layered lavender-pink prisms and a play button.",
      note: "Director showreel portfolio built around a centered geometric viewport and crisp low-glare dark chrome."
    }
  ];

  const BATCH_TWO = [
    {
      id: "veridian-residences",
      name: "Veridian Residences",
      category: "Real estate",
      section: "sites",
      pricing: "pro",
      likes: 287,
      featuredRank: 21,
      recentOrder: 0,
      image: "img/preview-09.webp",
      animated: true,
      alt: "Animated preview of Veridian Residences with warm sunlit glass reflections sliding across tower elevations.",
      note: "Skyline residence portal using slow architectural lighting sweeps and floating private-viewing controls."
    },
    {
      id: "mori-roastery",
      name: "Mori Roastery",
      category: "Food & drink",
      section: "sites",
      pricing: "free",
      likes: 243,
      featuredRank: 22,
      recentOrder: -1,
      image: "img/preview-10.webp",
      animated: true,
      alt: "Animated preview of Mori Roastery showing organic concentric aroma rings expanding beside minimalist tasting notes.",
      note: "Small-batch roastery storefront combining subtle aroma ripple rings with clean tasting-note hierarchy."
    },
    {
      id: "tala-creative",
      name: "Tala Creative",
      category: "Portfolios",
      section: "sites",
      pricing: "free",
      likes: 332,
      featuredRank: 23,
      recentOrder: -2,
      image: "img/preview-04.webp",
      animated: true,
      alt: "Animated preview of Tala Creative showcasing a fluid horizontal project reel beneath editorial display bars.",
      note: "Independent art director folio pairing tactile card drift with warm sunset highlight pills."
    },
    {
      id: "orbital-shader",
      name: "Orbital Shader",
      category: "3D & interactive",
      section: "sites",
      pricing: "pro",
      likes: 518,
      featuredRank: 24,
      recentOrder: -3,
      image: "img/preview-02.webp",
      animated: true,
      alt: "Animated preview of Orbital Shader depicting a rotating polyhedron mesh suspended in dual glowing orbit tracks.",
      note: "Interactive WebGL playground demonstrating smooth quaternion rotation and subtle coordinate readouts."
    },
    {
      id: "maison-kora",
      name: "Maison Kora",
      category: "Stores & fashion",
      section: "sites",
      pricing: "pro",
      likes: 364,
      featuredRank: 25,
      recentOrder: -4,
      image: "img/preview-07.webp",
      animated: true,
      alt: "Animated preview of Maison Kora featuring a warm sculptural arch frame and floating lookbook badge.",
      note: "Minimalist apparel drop site with floating product silhouettes and understated tactile micro-motion."
    },
    {
      id: "stratos-ev",
      name: "Stratos EV",
      category: "Cars & industry",
      section: "sites",
      pricing: "pro",
      likes: 477,
      featuredRank: 26,
      recentOrder: -5,
      image: "img/preview-08.webp",
      animated: true,
      alt: "Animated preview of Stratos EV illustrating high-velocity aerodynamic trails across a low-slung coupe silhouette.",
      note: "Electric flagship reveal page built with sweeping light trails and live range-and-torque callouts."
    },
    {
      id: "relay-metrics",
      name: "Relay Metrics",
      category: "SaaS & tech",
      section: "dashboards",
      pricing: "free",
      likes: 311,
      featuredRank: 27,
      recentOrder: -6,
      image: "img/preview-03.webp",
      animated: true,
      alt: "Animated preview of Relay Metrics highlighting live animated latency bars inside a dark observability dashboard.",
      note: "Developer observability cockpit combining crisp dark cards with rhythmic real-time throughput bars."
    },
    {
      id: "meridian-pay",
      name: "Meridian Pay",
      category: "Finance & crypto",
      section: "dashboards",
      pricing: "pro",
      likes: 429,
      featuredRank: 28,
      recentOrder: -7,
      image: "img/preview-05.webp",
      animated: true,
      alt: "Animated preview of Meridian Pay displaying a smooth emerald treasury curve and floating settlement tiles.",
      note: "Cross-border treasury dashboard highlighting instant settlement flows with serene emerald wave motion."
    },
    {
      id: "cobalt-house",
      name: "Cobalt House",
      category: "Agency & creative",
      section: "sites",
      pricing: "free",
      likes: 289,
      featuredRank: 29,
      recentOrder: -8,
      image: "img/preview-06.webp",
      animated: true,
      alt: "Animated preview of Cobalt House with luminous ambient orbs floating beneath a precision Swiss studio grid.",
      note: "Multidisciplinary design practice website blending soft atmospheric gradients with razor-sharp grid rules."
    },
    {
      id: "lumos-copilot",
      name: "Lumos Copilot",
      category: "AI products",
      section: "dashboards",
      pricing: "pro",
      likes: 495,
      featuredRank: 30,
      recentOrder: -9,
      image: "img/preview-01.webp",
      animated: true,
      alt: "Animated preview of Lumos Copilot showing glowing ribbon waveforms over a dark conversational command bar.",
      note: "AI workspace assistant homepage featuring reactive waveform ribbons and keyboard-first prompt entry."
    },
    {
      id: "serene-pulse",
      name: "Serene Pulse",
      category: "Health & wellness",
      section: "sites",
      pricing: "free",
      likes: 276,
      featuredRank: 31,
      recentOrder: -10,
      image: "img/preview-11.webp",
      animated: true,
      alt: "Animated preview of Serene Pulse presenting a softly expanding cyan-violet mindfulness aura.",
      note: "Sleep and breathwork companion app landing page anchored by a gentle harmonic radial aura."
    },
    {
      id: "azure-retreat",
      name: "Azure Retreat",
      category: "Travel & hotels",
      section: "sites",
      pricing: "free",
      likes: 325,
      featuredRank: 32,
      recentOrder: -11,
      image: "img/preview-12.webp",
      animated: true,
      alt: "Animated preview of Azure Retreat depicting warm coastal sunset waves behind a floating stay finder.",
      note: "Boutique island resort showcase layering gentle twilight wave motion behind a streamlined booking bar."
    },
    {
      id: "stackframe-io",
      name: "Stackframe Launch",
      category: "Landing pages",
      section: "sites",
      pricing: "free",
      likes: 368,
      featuredRank: 33,
      recentOrder: -12,
      image: "img/preview-13.webp",
      animated: true,
      alt: "Animated preview of Stackframe Launch featuring floating rim-lit bento product cards on obsidian.",
      note: "Developer tool release page showcasing modular bento features in gentle staggered vertical motion."
    },
    {
      id: "horizon-stage",
      name: "Horizon Stage",
      category: "Hero sections",
      section: "sites",
      pricing: "pro",
      likes: 452,
      featuredRank: 34,
      recentOrder: -13,
      image: "img/preview-14.webp",
      animated: true,
      alt: "Animated preview of Horizon Stage showing a glowing perspective stage floor beneath an illuminated hero lockup.",
      note: "Event keynote hero section uniting forward-scrolling grid perspective with luminous gradient typography."
    },
    {
      id: "gridcraft-kit",
      name: "Gridcraft Kit",
      category: "Sections",
      section: "dashboards",
      pricing: "free",
      likes: 238,
      featuredRank: 35,
      recentOrder: -14,
      image: "img/preview-15.webp",
      animated: false,
      alt: "Static preview of Gridcraft Kit displaying a structured four-card dark feature section with pastel highlights.",
      note: "Drop-in marketing section system built on balanced 12px gutters, 16px corners, and high-contrast dark surfaces."
    }
  ];

  /* --------------------------------------------------------------------------
     Application State
     -------------------------------------------------------------------------- */
  const STORAGE_LIKES_KEY = "motiongallery_likes_v1";

  const state = {
    items: [...BATCH_ONE],
    batchTwoLoaded: false,
    section: "sites", // "sites" shows all curated drops, "dashboards" focuses dashboard-tagged drops
    sort: "recent", // "featured" | "popular" | "recent"
    category: "All",
    pricing: "all", // "all" | "free" | "pro"
    searchQuery: "",
    likedIds: loadLikedIds(),
    activeDialogItemId: null
  };

  function loadLikedIds() {
    try {
      const raw = window.localStorage.getItem(STORAGE_LIKES_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveLikedIds() {
    try {
      window.localStorage.setItem(STORAGE_LIKES_KEY, JSON.stringify([...state.likedIds]));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  /* --------------------------------------------------------------------------
     DOM References
     -------------------------------------------------------------------------- */
  const galleryGrid = document.getElementById("gallery-grid");
  const emptyState = document.getElementById("empty-state");
  const statusBar = document.getElementById("gallery-status-bar");
  const statusText = document.getElementById("gallery-status-text");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const emptyResetBtn = document.getElementById("empty-reset-btn");

  const sortButtons = [...document.querySelectorAll(".sort-pill")];
  const categoryButtons = [...document.querySelectorAll(".cat-pill")];
  const categoryRail = document.getElementById("category-rail");
  const railPrev = document.getElementById("rail-prev");
  const railNext = document.getElementById("rail-next");
  const railFadeLeft = document.getElementById("rail-fade-left");
  const railFadeRight = document.getElementById("rail-fade-right");

  const pricingTrigger = document.getElementById("pricing-trigger");
  const pricingLabel = document.getElementById("pricing-label");
  const pricingMenu = document.getElementById("pricing-menu");
  const pricingOptions = [...document.querySelectorAll(".pricing-option")];

  const searchToggle = document.getElementById("search-toggle");
  const mobileSearchToggle = document.getElementById("mobile-search-toggle");
  const searchPanel = document.getElementById("search-panel");
  const searchInput = document.getElementById("gallery-search");
  const searchClear = document.getElementById("search-clear");
  const searchClose = document.getElementById("search-close");

  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const loadMoreWrap = document.getElementById("load-more-wrap");
  const loadMoreMeta = document.getElementById("load-more-meta");
  const loadMoreBtn = document.getElementById("load-more-btn");

  const promoBar = document.getElementById("promo-bar");
  const promoCountdown = document.getElementById("promo-countdown");
  const promoClose = document.getElementById("promo-close");

  const previewDialog = document.getElementById("preview-dialog");
  const previewDialogTitle = document.getElementById("preview-dialog-title");
  const previewDialogCategory = document.getElementById("preview-dialog-category");
  const previewDialogImg = document.getElementById("preview-dialog-img");
  const previewDialogPro = document.getElementById("preview-dialog-pro");
  const previewDialogNote = document.getElementById("preview-dialog-note");
  const previewDialogLike = document.getElementById("preview-dialog-like");
  const previewDialogLikesCount = document.getElementById("preview-dialog-likes-count");
  const previewDialogClose = document.getElementById("preview-dialog-close");

  const actionDialog = document.getElementById("action-dialog");
  const actionDialogTitle = document.getElementById("action-dialog-title");
  const actionDialogCopy = document.getElementById("action-dialog-copy");
  const actionFieldLabel = document.getElementById("action-field-label");
  const actionEmailInput = document.getElementById("action-email");
  const actionForm = document.getElementById("action-dialog-form");
  const actionFormFeedback = document.getElementById("action-form-feedback");
  const actionSubmitBtn = document.getElementById("action-submit-btn");
  const actionDialogClose = document.getElementById("action-dialog-close");

  /* --------------------------------------------------------------------------
     Filtering, Sorting & Rendering
     -------------------------------------------------------------------------- */
  function getEffectiveLikes(item) {
    return item.likes + (state.likedIds.has(item.id) ? 1 : 0);
  }

  function getFilteredItems() {
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = state.items.filter((item) => {
      if (state.section === "dashboards" && item.section !== "dashboards") {
        return false;
      }
      if (state.category !== "All" && item.category !== state.category) {
        return false;
      }
      if (state.pricing !== "all" && item.pricing !== state.pricing) {
        return false;
      }
      if (q) {
        const haystack = `${item.name} ${item.category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (state.sort === "popular") {
        const diff = getEffectiveLikes(b) - getEffectiveLikes(a);
        return diff !== 0 ? diff : a.name.localeCompare(b.name);
      }
      if (state.sort === "featured") {
        return a.featuredRank - b.featuredRank;
      }
      // "recent" default: newest recentOrder first
      return b.recentOrder - a.recentOrder;
    });

    return filtered;
  }

  function createCardElement(item, index) {
    const liked = state.likedIds.has(item.id);
    const likeCount = getEffectiveLikes(item);

    const article = document.createElement("article");
    article.className = "gallery-card";
    article.dataset.id = item.id;
    article.dataset.category = item.category;
    article.dataset.pricing = item.pricing;

    const media = document.createElement("div");
    media.className = "card-media";

    const previewBtn = document.createElement("button");
    previewBtn.type = "button";
    previewBtn.className = "card-preview-btn";
    previewBtn.setAttribute("aria-label", `Inspect ${item.name} (${item.category})`);
    previewBtn.addEventListener("click", () => openPreviewDialog(item.id));

    const img = document.createElement("img");
    img.className = "card-img";
    img.src = item.image;
    img.width = 480;
    img.height = 360;
    img.alt = item.alt;
    img.setAttribute("decoding", "async");
    if (index < 5) {
      img.setAttribute("loading", "eager");
      if (index < 2) img.setAttribute("fetchpriority", "high");
    } else {
      img.setAttribute("loading", "lazy");
    }
    previewBtn.appendChild(img);
    media.appendChild(previewBtn);

    if (item.pricing === "pro") {
      const crown = document.createElement("span");
      crown.className = "badge-pro";
      crown.setAttribute("aria-label", "Pro drop");
      crown.title = "Pro drop";
      crown.innerHTML =
        '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
        '<path d="M2.2 11.8L1.4 4.8L5.2 7.5L8 3.2L10.8 7.5L14.6 4.8L13.8 11.8H2.2Z" fill="#F5C451" />' +
        "</svg><span>PRO</span>";
      media.appendChild(crown);
    }

    const likeBtn = document.createElement("button");
    likeBtn.type = "button";
    likeBtn.className = liked ? "like-btn is-liked" : "like-btn";
    likeBtn.dataset.likeId = item.id;
    likeBtn.setAttribute("aria-pressed", String(liked));
    likeBtn.setAttribute("aria-label", `${liked ? "Unlike" : "Like"} ${item.name}, ${likeCount} likes`);
    likeBtn.innerHTML =
      '<svg class="like-heart" width="13" height="13" viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
      '<path d="M10 17.2L8.65 15.97C3.85 11.62 1 9.04 1 5.88C1 3.3 3.02 1.3 5.6 1.3C7.05 1.3 8.45 1.98 9.35 3.05L10 3.82L10.65 3.05C11.55 1.98 12.95 1.3 14.4 1.3C16.98 1.3 19 3.3 19 5.88C19 9.04 16.15 11.62 11.35 15.98L10 17.2Z" stroke="currentColor" stroke-width="1.7" />' +
      `</svg><span class="like-count">${likeCount}</span>`;
    likeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleLike(item.id);
    });
    media.appendChild(likeBtn);

    const caption = document.createElement("div");
    caption.className = "card-caption";

    const title = document.createElement("h2");
    title.className = "card-name";
    title.textContent = item.name;

    const category = document.createElement("span");
    category.className = "card-category";
    category.textContent = item.category;

    caption.append(title, category);
    article.append(media, caption);
    return article;
  }

  function renderGallery() {
    const list = getFilteredItems();
    galleryGrid.innerHTML = "";

    const frag = document.createDocumentFragment();
    list.forEach((item, index) => {
      frag.appendChild(createCardElement(item, index));
    });
    galleryGrid.appendChild(frag);

    const hasActiveFilter =
      state.category !== "All" ||
      state.pricing !== "all" ||
      state.section !== "sites" ||
      state.searchQuery.trim() !== "";

    if (list.length === 0) {
      emptyState.hidden = false;
      statusBar.hidden = true;
    } else {
      emptyState.hidden = true;
      if (hasActiveFilter) {
        const parts = [`Showing ${list.length} ${list.length === 1 ? "drop" : "drops"}`];
        if (state.section === "dashboards") parts.push("in Dashboards");
        if (state.category !== "All") parts.push(`category "${state.category}"`);
        if (state.pricing !== "all") parts.push(`pricing: ${state.pricing.toUpperCase()}`);
        if (state.searchQuery.trim()) parts.push(`matching "${state.searchQuery.trim()}"`);
        statusText.textContent = parts.join(" · ");
        statusBar.hidden = false;
      } else {
        statusBar.hidden = true;
      }
    }

    const totalPossible = BATCH_ONE.length + BATCH_TWO.length;
    if (!state.batchTwoLoaded) {
      loadMoreWrap.hidden = false;
      loadMoreBtn.hidden = false;
      loadMoreMeta.textContent = `Showing ${list.length} of ${state.items.length} loaded (${totalPossible} total drops)`;
    } else {
      loadMoreWrap.hidden = list.length === 0;
      loadMoreBtn.hidden = true;
      loadMoreMeta.textContent = `All ${totalPossible} curated drops loaded`;
    }
  }

  function toggleLike(itemId) {
    const item = state.items.find((entry) => entry.id === itemId);
    if (!item) return;

    if (state.likedIds.has(itemId)) {
      state.likedIds.delete(itemId);
    } else {
      state.likedIds.add(itemId);
    }
    saveLikedIds();

    const liked = state.likedIds.has(itemId);
    const count = getEffectiveLikes(item);

    const cardBtn = galleryGrid.querySelector(`button[data-like-id="${itemId}"]`);
    if (cardBtn) {
      cardBtn.classList.toggle("is-liked", liked);
      cardBtn.setAttribute("aria-pressed", String(liked));
      cardBtn.setAttribute("aria-label", `${liked ? "Unlike" : "Like"} ${item.name}, ${count} likes`);
      const countEl = cardBtn.querySelector(".like-count");
      if (countEl) countEl.textContent = String(count);
    }

    if (state.activeDialogItemId === itemId) {
      syncPreviewDialogLike(item);
    }

    // Reorder immediately if currently sorted by Popular
    if (state.sort === "popular") {
      renderGallery();
    }
  }

  /* --------------------------------------------------------------------------
     Sort, Category, Pricing & Section Controls
     -------------------------------------------------------------------------- */
  sortButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextSort = btn.dataset.sort;
      if (!nextSort || state.sort === nextSort) return;
      state.sort = nextSort;
      sortButtons.forEach((b) => {
        const active = b.dataset.sort === nextSort;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderGallery();
    });
  });

  function setCategory(cat) {
    state.category = cat;
    categoryButtons.forEach((btn) => {
      const active = btn.dataset.category === cat;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      if (active) {
        btn.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
      }
    });
    renderGallery();
  }

  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setCategory(btn.dataset.category || "All");
    });
  });

  function updateRailArrows() {
    const maxScroll = categoryRail.scrollWidth - categoryRail.clientWidth;
    const atStart = categoryRail.scrollLeft <= 4;
    const atEnd = maxScroll <= 4 || categoryRail.scrollLeft >= maxScroll - 4;

    railPrev.hidden = atStart;
    railNext.hidden = atEnd;
    railFadeLeft.classList.toggle("is-visible", !atStart);
    railFadeRight.classList.toggle("is-hidden", atEnd);
  }

  railNext.addEventListener("click", () => {
    categoryRail.scrollBy({ left: 260, behavior: "smooth" });
  });

  railPrev.addEventListener("click", () => {
    categoryRail.scrollBy({ left: -260, behavior: "smooth" });
  });

  categoryRail.addEventListener("scroll", updateRailArrows, { passive: true });
  window.addEventListener("resize", updateRailArrows);

  // Pricing Dropdown
  function setPricingMenuOpen(open) {
    pricingTrigger.setAttribute("aria-expanded", String(open));
    pricingMenu.hidden = !open;
  }

  pricingTrigger.addEventListener("click", () => {
    const isOpen = pricingTrigger.getAttribute("aria-expanded") === "true";
    setPricingMenuOpen(!isOpen);
  });

  pricingOptions.forEach((option) => {
    option.addEventListener("click", () => {
      const val = option.dataset.pricing || "all";
      state.pricing = val;
      pricingOptions.forEach((opt) => {
        const selected = opt.dataset.pricing === val;
        opt.classList.toggle("is-selected", selected);
        opt.setAttribute("aria-checked", String(selected));
      });
      pricingLabel.textContent =
        val === "all" ? "Pricing" : val === "free" ? "Pricing: Free" : "Pricing: Pro";
      setPricingMenuOpen(false);
      pricingTrigger.focus();
      renderGallery();
    });
  });

  document.addEventListener("click", (e) => {
    if (!pricingMenu.hidden && !e.target.closest("#pricing-dropdown")) {
      setPricingMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!pricingMenu.hidden) {
        setPricingMenuOpen(false);
        pricingTrigger.focus();
      }
      if (!mobileDrawer.hidden) {
        setMobileMenuOpen(false);
        mobileMenuToggle.focus();
      }
      if (!searchPanel.hidden && document.activeElement === searchInput) {
        setSearchOpen(false);
      }
    }
  });

  // Sites / Dashboards primary navigation tabs
  function setSection(sectionName) {
    state.section = sectionName === "dashboards" ? "dashboards" : "sites";
    document.querySelectorAll("[data-section]").forEach((el) => {
      const active = el.dataset.section === state.section;
      el.classList.toggle("is-active", active);
      if (active) {
        el.setAttribute("aria-current", "page");
      } else {
        el.removeAttribute("aria-current");
      }
    });
    renderGallery();
  }

  document.querySelectorAll("[data-section]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setSection(btn.dataset.section);
      setMobileMenuOpen(false);
    });
  });

  document.querySelectorAll("[data-section-jump]").forEach((link) => {
    link.addEventListener("click", () => {
      setSection(link.dataset.sectionJump);
    });
  });

  document.querySelectorAll("[data-filter-shortcut]").forEach((el) => {
    el.addEventListener("click", () => {
      const cat = el.dataset.filterShortcut;
      if (cat) {
        setSection("sites");
        setCategory(cat);
      }
      setMobileMenuOpen(false);
    });
  });

  function resetAllFilters() {
    state.section = "sites";
    state.category = "All";
    state.pricing = "all";
    state.searchQuery = "";
    searchInput.value = "";
    searchClear.hidden = true;
    pricingLabel.textContent = "Pricing";
    pricingOptions.forEach((opt) => {
      const sel = opt.dataset.pricing === "all";
      opt.classList.toggle("is-selected", sel);
      opt.setAttribute("aria-checked", String(sel));
    });
    document.querySelectorAll("[data-section]").forEach((el) => {
      const active = el.dataset.section === "sites";
      el.classList.toggle("is-active", active);
      if (active) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    });
    setCategory("All");
  }

  resetFiltersBtn.addEventListener("click", resetAllFilters);
  emptyResetBtn.addEventListener("click", resetAllFilters);

  /* --------------------------------------------------------------------------
     Search Panel
     -------------------------------------------------------------------------- */
  function setSearchOpen(open) {
    searchPanel.hidden = !open;
    searchToggle.setAttribute("aria-expanded", String(open));
    mobileSearchToggle.setAttribute("aria-expanded", String(open));
    if (open) {
      setMobileMenuOpen(false);
      window.requestAnimationFrame(() => searchInput.focus());
    }
  }

  searchToggle.addEventListener("click", () => setSearchOpen(searchPanel.hidden));
  mobileSearchToggle.addEventListener("click", () => setSearchOpen(searchPanel.hidden));
  searchClose.addEventListener("click", () => setSearchOpen(false));

  searchInput.addEventListener("input", () => {
    state.searchQuery = searchInput.value;
    searchClear.hidden = state.searchQuery.length === 0;
    renderGallery();
  });

  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    state.searchQuery = "";
    searchClear.hidden = true;
    searchInput.focus();
    renderGallery();
  });

  /* --------------------------------------------------------------------------
     Mobile Hamburger Menu
     -------------------------------------------------------------------------- */
  function setMobileMenuOpen(open) {
    mobileDrawer.hidden = !open;
    mobileMenuToggle.setAttribute("aria-expanded", String(open));
    mobileMenuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  mobileMenuToggle.addEventListener("click", () => {
    setMobileMenuOpen(mobileDrawer.hidden);
  });

  /* --------------------------------------------------------------------------
     Load More Batch Append
     -------------------------------------------------------------------------- */
  loadMoreBtn.addEventListener("click", () => {
    if (state.batchTwoLoaded) return;
    state.batchTwoLoaded = true;
    state.items = [...BATCH_ONE, ...BATCH_TWO];
    renderGallery();
  });

  /* --------------------------------------------------------------------------
     Fixed Bottom Promo Bar Countdown & Dismiss
     -------------------------------------------------------------------------- */
  let remainingSeconds = 4 * 3600 + 18 * 60 + 52; // 04:18:52
  let countdownTimer = null;

  function formatCountdown(totalSec) {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }

  function tickCountdown() {
    remainingSeconds = remainingSeconds > 0 ? remainingSeconds - 1 : 4 * 3600 + 18 * 60 + 52;
    const formatted = formatCountdown(remainingSeconds);
    promoCountdown.textContent = formatted;
    const [h, m, s] = formatted.split(":");
    promoCountdown.setAttribute("datetime", `PT${h}H${m}M${s}S`);
  }

  promoCountdown.textContent = formatCountdown(remainingSeconds);
  countdownTimer = window.setInterval(tickCountdown, 1000);

  promoClose.addEventListener("click", () => {
    promoBar.hidden = true;
    document.body.classList.add("promo-dismissed");
    if (countdownTimer !== null) {
      window.clearInterval(countdownTimer);
      countdownTimer = null;
    }
  });

  /* --------------------------------------------------------------------------
     Preview Lightbox & Action Modals
     -------------------------------------------------------------------------- */
  function syncPreviewDialogLike(item) {
    const liked = state.likedIds.has(item.id);
    const count = getEffectiveLikes(item);
    previewDialogLike.classList.toggle("is-liked", liked);
    previewDialogLike.setAttribute("aria-pressed", String(liked));
    previewDialogLikesCount.textContent = String(count);
  }

  function openPreviewDialog(itemId) {
    const item = state.items.find((entry) => entry.id === itemId);
    if (!item || typeof previewDialog.showModal !== "function") return;
    state.activeDialogItemId = itemId;
    previewDialogTitle.textContent = item.name;
    previewDialogCategory.textContent = `${item.category} · ${item.animated ? "Animated WebP loop" : "Static WebP frame"}`;
    previewDialogImg.src = item.image;
    previewDialogImg.alt = item.alt;
    previewDialogPro.hidden = item.pricing !== "pro";
    previewDialogNote.textContent = item.note;
    syncPreviewDialogLike(item);
    previewDialog.showModal();
  }

  previewDialogLike.addEventListener("click", () => {
    if (state.activeDialogItemId) {
      toggleLike(state.activeDialogItemId);
    }
  });

  previewDialogClose.addEventListener("click", () => previewDialog.close());
  previewDialog.addEventListener("click", (e) => {
    if (e.target === previewDialog) previewDialog.close();
  });

  function openActionDialog(mode) {
    if (typeof actionDialog.showModal !== "function") return;
    actionFormFeedback.textContent = "";
    actionEmailInput.value = "";
    if (mode === "submit") {
      actionDialogTitle.textContent = "Submit a motion site";
      actionDialogCopy.textContent = "Share your original interactive website or UI motion study for daily editorial review.";
      actionFieldLabel.textContent = "Creator email";
      actionEmailInput.placeholder = "creator@studio.design";
      actionSubmitBtn.textContent = "Request review slot";
    } else {
      actionDialogTitle.textContent = "Join motiongallery";
      actionDialogCopy.textContent = "Bookmark daily motion drops, sync likes, and unlock Pro motion breakdown kits.";
      actionFieldLabel.textContent = "Work email";
      actionEmailInput.placeholder = "you@studio.design";
      actionSubmitBtn.textContent = "Create free account";
    }
    actionDialog.showModal();
  }

  document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      setMobileMenuOpen(false);
      openActionDialog(trigger.dataset.openModal);
    });
  });

  actionDialogClose.addEventListener("click", () => actionDialog.close());
  actionDialog.addEventListener("click", (e) => {
    if (e.target === actionDialog) actionDialog.close();
  });

  actionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = actionEmailInput.value.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      actionFormFeedback.textContent = "Please enter a valid email address.";
      actionEmailInput.focus();
      return;
    }
    actionFormFeedback.textContent = `Confirmed for ${val} — demo confirmation only (offline theme).`;
  });

  /* --------------------------------------------------------------------------
     Initial Boot
     -------------------------------------------------------------------------- */
  renderGallery();
  updateRailArrows();
})();
