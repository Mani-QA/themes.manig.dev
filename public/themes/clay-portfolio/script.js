(() => {
  "use strict";

  /* ========================================================================
     Editable Placeholder Datasets
     Replace strings and project entries below to customize this portfolio.
     ======================================================================== */
  const TRANSLATIONS = {
    en: {
      skipLink: "Skip to content",
      loaderLabel: "Warming up the studio...",
      navAbout: "About",
      navProjects: "Projects",
      navContact: "Contact",
      topbarCta: "Let's talk",
      heroStatus: "Available for Q2 collaborations · Valencia, ES",
      heroRole: "Full-Stack Developer",
      heroLead:
        "Sculpting resilient APIs, fast web interfaces, and tactile digital tools from first sketch to production deploy.",
      heroPrimaryCta: "Explore work",
      heroSecondaryCta: "Inspect studio",
      aboutKicker: "BLUEPRINT // DOSSIER 01",
      aboutTitle: "Craft under the hood",
      aboutScan: "SCAN PROGRESS",
      profileHeading: "Mateo Solar",
      profileRole: "Full-Stack Engineer & Interface Builder",
      profileBaseLabel: "Base",
      profileExpLabel: "Practice",
      profileExpValue: "7+ years shipping web apps",
      profileFocusLabel: "Focus",
      profileFocusValue: "Offline-first tools & design systems",
      bioBody:
        "I bridge backend architecture and playful front-end craft. I love turning messy operational workflows into calm, durable interfaces backed by clean data models, clear tests, and zero unnecessary dependencies.",
      skillFrontend: "Frontend",
      skillBackend: "Backend",
      skillData: "Storage",
      skillCraft: "Delivery",
      projectsTitle: "Selected Projects",
      projectsRibbon: "04 Case Studies",
      ctaTitle: "Start a project",
      ctaBody:
        "Have a rough product idea, an internal tool to modernize, or a design system waiting to ship? Let's plan the build together.",
      contactRibbon: "Open for 2026",
      contactTitle: "Let's shape your next release",
      contactLead:
        "Reach out for product engineering, design-system foundations, or full-stack consulting.",
      contactResponseTime: "Typical reply · within 24h",
      metaRole: "Role",
      metaTools: "Tools",
      metaYear: "Year",
      nextProjectKicker: "Next project",
      backToTop: "Back to top",
      footerCredit1:
        "Designed & built with plain HTML, CSS shapes, inline SVG, and vanilla JavaScript.",
      footerCredit2:
        "Clay Portfolio Theme · Self-contained studio edition with zero external assets.",
      footerRights: "All placeholder works original.",
      placeholderPrefix: "Placeholder link:"
    },
    es: {
      skipLink: "Saltar al contenido",
      loaderLabel: "Preparando el estudio...",
      navAbout: "Acerca",
      navProjects: "Proyectos",
      navContact: "Contacto",
      topbarCta: "Hablemos",
      heroStatus: "Disponible para colaboraciones Q2 · Valencia, ES",
      heroRole: "Desarrollador Full-Stack",
      heroLead:
        "Modelando APIs sólidas, interfaces rápidas y herramientas táctiles desde el primer boceto hasta producción.",
      heroPrimaryCta: "Ver proyectos",
      heroSecondaryCta: "Explorar estudio",
      aboutKicker: "PLANO // EXPEDIENTE 01",
      aboutTitle: "Oficio bajo el capó",
      aboutScan: "PROGRESO DE ESCANEO",
      profileHeading: "Mateo Solar",
      profileRole: "Ingeniero Full-Stack y Constructor de Interfaces",
      profileBaseLabel: "Base",
      profileExpLabel: "Trayectoria",
      profileExpValue: "Más de 7 años lanzando apps web",
      profileFocusLabel: "Enfoque",
      profileFocusValue: "Herramientas offline-first y sistemas de diseño",
      bioBody:
        "Conecto la arquitectura backend con un diseño front-end expresivo. Disfruto convirtiendo flujos complejos en interfaces serenas, duraderas y respaldadas por modelos de datos claros y pruebas fiables.",
      skillFrontend: "Frontend",
      skillBackend: "Backend",
      skillData: "Datos",
      skillCraft: "Entrega",
      projectsTitle: "Proyectos Destacados",
      projectsRibbon: "04 Casos",
      ctaTitle: "Iniciar un proyecto",
      ctaBody:
        "¿Tienes una idea de producto, una herramienta interna por renovar o un sistema de diseño listo para crecer? Planifiquemos el lanzamiento.",
      contactRibbon: "Agenda 2026 abierta",
      contactTitle: "Demos forma a tu próximo lanzamiento",
      contactLead:
        "Escríbeme para ingeniería de producto, sistemas de diseño o consultoría full-stack.",
      contactResponseTime: "Respuesta habitual · en 24h",
      metaRole: "Rol",
      metaTools: "Herramientas",
      metaYear: "Año",
      nextProjectKicker: "Siguiente proyecto",
      backToTop: "Volver arriba",
      footerCredit1:
        "Diseñado y programado con HTML semántico, figuras CSS, SVG en línea y JavaScript puro.",
      footerCredit2:
        "Tema Clay Portfolio · Edición autocontenida sin recursos externos.",
      footerRights: "Todos los proyectos de muestra son originales.",
      placeholderPrefix: "Enlace de muestra:"
    }
  };

  const PROJECTS = [
    {
      slug: "kiln-notes",
      indexLabel: "01 / 04",
      title: "Kiln Notes",
      tag: "Local-First Workspace",
      summary:
        "Offline-first Markdown notebook with tactile block drawers and peer-to-peer sync.",
      role: "Lead Full-Stack Engineer",
      tools: "TypeScript, SQLite WASM, CRDT, Modern CSS",
      year: "2026",
      coverClass: "project-cover--kiln",
      paragraphs: [
        "Kiln Notes was designed for research teams who write on trains, planes, and studio floors without reliable connectivity. Every document is stored locally in an indexed journal and reconciled automatically through a compact operation log whenever a connection returns.",
        "To keep long outlines approachable, we modeled folders and sticky snippets as warm, rounded clay cards with keyboard-first drag handles. Cold start stays under 180ms and full-text search across ten thousand notes completes in a single animation frame."
      ],
      heroSvg: `
        <svg viewBox="0 0 360 220" width="360" height="220" aria-hidden="true">
          <rect x="28" y="22" width="304" height="176" rx="24" fill="#FFFDF8" stroke="#E7C29E" stroke-width="3"></rect>
          <rect x="44" y="38" width="84" height="144" rx="16" fill="#F8EBDD"></rect>
          <rect x="56" y="54" width="60" height="14" rx="7" fill="#E86744"></rect>
          <rect x="56" y="78" width="52" height="10" rx="5" fill="#D4B497"></rect>
          <rect x="56" y="96" width="58" height="10" rx="5" fill="#D4B497"></rect>
          <rect x="56" y="114" width="44" height="10" rx="5" fill="#D4B497"></rect>
          <rect x="56" y="148" width="60" height="20" rx="10" fill="#19233A"></rect>
          <rect x="144" y="42" width="168" height="22" rx="11" fill="#19233A"></rect>
          <rect x="144" y="76" width="146" height="10" rx="5" fill="#C4B6A8"></rect>
          <rect x="144" y="94" width="164" height="10" rx="5" fill="#C4B6A8"></rect>
          <rect x="144" y="118" width="76" height="58" rx="14" fill="#F4B63B"></rect>
          <rect x="230" y="118" width="82" height="58" rx="14" fill="#42B688"></rect>
          <circle cx="164" cy="138" r="8" fill="#FFFDF8"></circle>
          <rect x="156" y="154" width="50" height="8" rx="4" fill="#FFFDF8" opacity="0.85"></rect>
          <circle cx="250" cy="138" r="8" fill="#FFFDF8"></circle>
          <rect x="242" y="154" width="54" height="8" rx="4" fill="#FFFDF8" opacity="0.85"></rect>
        </svg>
      `,
      secondBg: "linear-gradient(145deg, #FFF3E4 0%, #F8DEC3 100%)",
      secondSvg: `
        <svg viewBox="0 0 420 200" width="420" height="200" aria-hidden="true">
          <rect x="24" y="54" width="104" height="92" rx="22" fill="#FFFDF8" stroke="#E86744" stroke-width="3"></rect>
          <rect x="158" y="34" width="104" height="132" rx="22" fill="#19233A"></rect>
          <rect x="292" y="54" width="104" height="92" rx="22" fill="#FFFDF8" stroke="#42B688" stroke-width="3"></rect>
          <path d="M128 100 H158" stroke="#E86744" stroke-width="4" stroke-dasharray="6 6"></path>
          <path d="M262 100 H292" stroke="#42B688" stroke-width="4" stroke-dasharray="6 6"></path>
          <rect x="42" y="76" width="68" height="12" rx="6" fill="#E86744"></rect>
          <rect x="42" y="98" width="52" height="10" rx="5" fill="#D5C4B4"></rect>
          <rect x="42" y="116" width="62" height="10" rx="5" fill="#D5C4B4"></rect>
          <circle cx="210" cy="78" r="22" fill="#F4B63B"></circle>
          <rect x="178" y="114" width="64" height="10" rx="5" fill="#39D5EA"></rect>
          <rect x="186" y="132" width="48" height="10" rx="5" fill="#FFFDF8" opacity="0.65"></rect>
          <rect x="310" y="76" width="68" height="12" rx="6" fill="#42B688"></rect>
          <rect x="310" y="98" width="54" height="10" rx="5" fill="#BBD9CB"></rect>
          <rect x="310" y="116" width="64" height="10" rx="5" fill="#BBD9CB"></rect>
        </svg>
      `
    },
    {
      slug: "loom-telemetry",
      indexLabel: "02 / 04",
      title: "Loom Telemetry",
      tag: "Observability Deck",
      summary:
        "Low-overhead edge metrics dashboard visualizing request latency and queue health.",
      role: "Systems & UI Engineer",
      tools: "Go, PostgreSQL, Inline SVG, WebSockets",
      year: "2025",
      coverClass: "project-cover--loom",
      paragraphs: [
        "Loom Telemetry gives small infrastructure teams a legible live pulse across distributed worker queues without running a heavy cluster of collectors. A single Go binary aggregates histograms in memory and streams compact deltas to browser clients.",
        "Instead of noisy multi-axis charts, the interface pairs calm navy blueprint panels with high-contrast latency ribbons and one-click trace snapshots. Operators can pinpoint regional regressions within seconds even on a phone viewport."
      ],
      heroSvg: `
        <svg viewBox="0 0 360 220" width="360" height="220" aria-hidden="true">
          <rect x="26" y="22" width="308" height="176" rx="24" fill="#132242" stroke="#39D5EA" stroke-opacity="0.45" stroke-width="2.5"></rect>
          <line x1="48" y1="74" x2="312" y2="74" stroke="#39D5EA" stroke-opacity="0.18" stroke-width="1.5"></line>
          <line x1="48" y1="116" x2="312" y2="116" stroke="#39D5EA" stroke-opacity="0.18" stroke-width="1.5"></line>
          <line x1="48" y1="158" x2="312" y2="158" stroke="#39D5EA" stroke-opacity="0.18" stroke-width="1.5"></line>
          <rect x="48" y="38" width="76" height="16" rx="8" fill="#39D5EA"></rect>
          <rect x="242" y="38" width="70" height="16" rx="8" fill="#42B688"></rect>
          <path d="M52 150 Q92 98 134 122 T218 88 T306 104" fill="none" stroke="#39D5EA" stroke-width="5" stroke-linecap="round"></path>
          <path d="M52 164 Q100 132 146 144 T230 118 T306 132" fill="none" stroke="#8B6EFF" stroke-width="4" stroke-linecap="round"></path>
          <circle cx="218" cy="88" r="8" fill="#F4B63B"></circle>
          <circle cx="134" cy="122" r="6" fill="#FFFDF8"></circle>
          <rect x="48" y="170" width="56" height="10" rx="5" fill="#2A4270"></rect>
          <rect x="114" y="170" width="56" height="10" rx="5" fill="#2A4270"></rect>
          <rect x="180" y="170" width="56" height="10" rx="5" fill="#2A4270"></rect>
        </svg>
      `,
      secondBg: "linear-gradient(145deg, #132242 0%, #0B1428 100%)",
      secondSvg: `
        <svg viewBox="0 0 420 200" width="420" height="200" aria-hidden="true">
          <rect x="34" y="34" width="160" height="132" rx="20" fill="#1A2E57" stroke="#39D5EA" stroke-opacity="0.35" stroke-width="2"></rect>
          <rect x="218" y="34" width="168" height="58" rx="18" fill="#1A2E57" stroke="#42B688" stroke-opacity="0.45" stroke-width="2"></rect>
          <rect x="218" y="108" width="168" height="58" rx="18" fill="#1A2E57" stroke="#8B6EFF" stroke-opacity="0.45" stroke-width="2"></rect>
          <rect x="54" y="114" width="22" height="34" rx="8" fill="#39D5EA"></rect>
          <rect x="86" y="88" width="22" height="60" rx="8" fill="#42B688"></rect>
          <rect x="118" y="66" width="22" height="82" rx="8" fill="#F4B63B"></rect>
          <rect x="150" y="96" width="22" height="52" rx="8" fill="#8B6EFF"></rect>
          <circle cx="246" cy="63" r="12" fill="#42B688"></circle>
          <rect x="270" y="54" width="92" height="8" rx="4" fill="#EAF7FF"></rect>
          <rect x="270" y="68" width="60" height="7" rx="3.5" fill="#7CA7CC"></rect>
          <circle cx="246" cy="137" r="12" fill="#8B6EFF"></circle>
          <rect x="270" y="128" width="84" height="8" rx="4" fill="#EAF7FF"></rect>
          <rect x="270" y="142" width="68" height="7" rx="3.5" fill="#7CA7CC"></rect>
        </svg>
      `
    },
    {
      slug: "terracotta-pos",
      indexLabel: "03 / 04",
      title: "Terracotta POS",
      tag: "Retail & Studio Kit",
      summary:
        "Tablet-first checkout and kiln inventory tracker built for neighborhood ceramic studios.",
      role: "Full-Stack Developer",
      tools: "Node.js, IndexedDB, Thermal Receipt API, CSS Grid",
      year: "2025",
      coverClass: "project-cover--terracotta",
      paragraphs: [
        "Independent craft shops often juggle studio workshops, shelf stock, and weekend pop-up markets across mismatched spreadsheets. Terracotta POS brings batch tagging, quick tap checkout, and end-of-day cash reconciliation into one calm tablet surface.",
        "Every tap target is generously padded for clay-dusted hands, and offline transactions queue into IndexedDB until the shop router is back in range. Daily stock summaries sync straight to the owner's accounting ledger."
      ],
      heroSvg: `
        <svg viewBox="0 0 360 220" width="360" height="220" aria-hidden="true">
          <rect x="30" y="24" width="300" height="172" rx="26" fill="#FFFDF8" stroke="#7BCAA9" stroke-width="3"></rect>
          <rect x="48" y="42" width="74" height="62" rx="16" fill="#FBE5D0"></rect>
          <circle cx="85" cy="73" r="17" fill="#E86744"></circle>
          <rect x="132" y="42" width="74" height="62" rx="16" fill="#EAE2FF"></rect>
          <rect x="155" y="57" width="28" height="32" rx="10" fill="#7454F6"></rect>
          <rect x="48" y="114" width="74" height="62" rx="16" fill="#FFF2CA"></rect>
          <circle cx="85" cy="145" r="16" fill="#F4B63B"></circle>
          <rect x="132" y="114" width="74" height="62" rx="16" fill="#DCF5EA"></rect>
          <rect x="153" y="132" width="32" height="26" rx="8" fill="#42B688"></rect>
          <rect x="220" y="42" width="92" height="134" rx="18" fill="#19233A"></rect>
          <rect x="234" y="58" width="64" height="10" rx="5" fill="#FFFDF8"></rect>
          <rect x="234" y="78" width="46" height="8" rx="4" fill="#7B93BA"></rect>
          <rect x="234" y="94" width="56" height="8" rx="4" fill="#7B93BA"></rect>
          <rect x="234" y="136" width="64" height="24" rx="12" fill="#42B688"></rect>
        </svg>
      `,
      secondBg: "linear-gradient(145deg, #E3F8EE 0%, #C6EEDB 100%)",
      secondSvg: `
        <svg viewBox="0 0 420 200" width="420" height="200" aria-hidden="true">
          <rect x="40" y="34" width="144" height="132" rx="24" fill="#FFFDF8" stroke="#42B688" stroke-width="3"></rect>
          <rect x="210" y="34" width="170" height="132" rx="24" fill="#19233A"></rect>
          <circle cx="112" cy="86" r="28" fill="#E86744"></circle>
          <rect x="74" y="128" width="76" height="14" rx="7" fill="#F4B63B"></rect>
          <rect x="234" y="58" width="122" height="14" rx="7" fill="#42B688"></rect>
          <rect x="234" y="86" width="96" height="10" rx="5" fill="#8FA8CF"></rect>
          <rect x="234" y="106" width="110" height="10" rx="5" fill="#8FA8CF"></rect>
          <rect x="234" y="130" width="70" height="16" rx="8" fill="#FFFDF8"></rect>
        </svg>
      `
    },
    {
      slug: "orbit-scheduler",
      indexLabel: "04 / 04",
      title: "Orbit Scheduler",
      tag: "Time-Zone Canvas",
      summary:
        "Visual daylight overlap scheduler helping distributed product teams book humane hours.",
      role: "Product Engineer",
      tools: "TypeScript, PostgreSQL, Calendar ICS, CSS Subgrid",
      year: "2024",
      coverClass: "project-cover--orbit",
      paragraphs: [
        "Scheduling across Madrid, Toronto, and Tokyo usually turns into arithmetic gymnastics. Orbit Scheduler renders each participant's working daylight as soft layered clay bands so fair meeting windows jump out visually.",
        "We built an ICS generator and deterministic time-zone engine with zero moment-style bloat, paired with shareable proposal links that automatically convert into each guest's local clock."
      ],
      heroSvg: `
        <svg viewBox="0 0 360 220" width="360" height="220" aria-hidden="true">
          <rect x="28" y="24" width="304" height="172" rx="26" fill="#FFFDF8" stroke="#B69CFF" stroke-width="3"></rect>
          <rect x="48" y="50" width="264" height="26" rx="13" fill="#F2ECFF"></rect>
          <rect x="86" y="50" width="136" height="26" rx="13" fill="#7454F6"></rect>
          <rect x="48" y="94" width="264" height="26" rx="13" fill="#FFF2D6"></rect>
          <rect x="132" y="94" width="144" height="26" rx="13" fill="#F4B63B"></rect>
          <rect x="48" y="138" width="264" height="26" rx="13" fill="#DEF6EB"></rect>
          <rect x="112" y="138" width="128" height="26" rx="13" fill="#42B688"></rect>
          <rect x="150" y="36" width="58" height="146" rx="14" fill="#19233A" fill-opacity="0.1" stroke="#19233A" stroke-width="2.5" stroke-dasharray="5 5"></rect>
        </svg>
      `,
      secondBg: "linear-gradient(145deg, #EFE9FF 0%, #DDD0FF 100%)",
      secondSvg: `
        <svg viewBox="0 0 420 200" width="420" height="200" aria-hidden="true">
          <circle cx="122" cy="100" r="56" fill="#FFFDF8" stroke="#7454F6" stroke-width="4"></circle>
          <circle cx="122" cy="100" r="34" fill="#EAE2FF"></circle>
          <line x1="122" y1="100" x2="122" y2="74" stroke="#19233A" stroke-width="4.5" stroke-linecap="round"></line>
          <line x1="122" y1="100" x2="146" y2="108" stroke="#E86744" stroke-width="4.5" stroke-linecap="round"></line>
          <circle cx="122" cy="100" r="5" fill="#19233A"></circle>
          <rect x="210" y="48" width="174" height="28" rx="14" fill="#7454F6"></rect>
          <rect x="210" y="88" width="144" height="28" rx="14" fill="#F4B63B"></rect>
          <rect x="210" y="128" width="160" height="28" rx="14" fill="#42B688"></rect>
        </svg>
      `
    }
  ];

  /* ========================================================================
     DOM References & State
     ======================================================================== */
  const body = document.body;
  const loaderOverlay = document.getElementById("loader-overlay");
  const topbar = document.getElementById("topbar");
  const topbarLogo = document.getElementById("topbar-logo");
  const navLinks = Array.from(document.querySelectorAll("[data-section-link]"));
  const soundToggle = document.getElementById("sound-toggle");
  const heroSection = document.getElementById("hero");
  const aboutSection = document.getElementById("about");
  const aboutStage = document.getElementById("about-stage");
  const aboutCounter = document.getElementById("about-counter");
  const hudPanels = Array.from(document.querySelectorAll(".hud-panel"));
  const projectsSection = document.getElementById("projects");
  const projectsGrid = document.getElementById("projects-grid");
  const contactSection = document.getElementById("contact");
  const socialFeedback = document.getElementById("social-feedback");
  const detailView = document.getElementById("project-detail-view");
  const detailBackBtn = document.getElementById("detail-back-btn");
  const detailBreadcrumb = document.getElementById("detail-breadcrumb");
  const detailTag = document.getElementById("detail-tag");
  const detailTitle = document.getElementById("detail-title");
  const detailSummary = document.getElementById("detail-summary");
  const detailRole = document.getElementById("detail-role");
  const detailTools = document.getElementById("detail-tools");
  const detailYear = document.getElementById("detail-year");
  const detailHeroCover = document.getElementById("detail-hero-cover");
  const detailP1 = document.getElementById("detail-p1");
  const detailP2 = document.getElementById("detail-p2");
  const detailSecondCover = document.getElementById("detail-second-cover");
  const detailNextLink = document.getElementById("detail-next-link");
  const detailNextTitle = document.getElementById("detail-next-title");
  const backToTopBtn = document.getElementById("back-to-top");
  const langToggle = document.getElementById("lang-toggle");

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentLang = "en";
  let scrollTicking = false;

  /* ========================================================================
     Loader Overlay
     ======================================================================== */
  function hideLoader() {
    if (!loaderOverlay || loaderOverlay.classList.contains("is-hidden")) return;
    loaderOverlay.classList.add("is-hidden");
    loaderOverlay.setAttribute("aria-hidden", "true");
  }

  function initLoader() {
    if (reducedMotionQuery.matches) {
      hideLoader();
      return;
    }
    const dismiss = () => window.setTimeout(hideLoader, 420);
    if (document.readyState === "complete") {
      dismiss();
    } else {
      window.addEventListener("load", dismiss, { once: true });
      window.setTimeout(hideLoader, 1100);
    }
  }

  /* ========================================================================
     Language Switcher (EN / ES)
     ======================================================================== */
  function applyLanguage(lang) {
    currentLang = lang === "es" ? "es" : "en";
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    if (langToggle) {
      langToggle.setAttribute("aria-pressed", String(currentLang === "es"));
      langToggle.querySelectorAll("[data-lang-code]").forEach((pill) => {
        const code = pill.getAttribute("data-lang-code");
        pill.classList.toggle("is-selected", code === currentLang);
      });
    }
  }

  /* ========================================================================
     Render Projects Grid + Start-a-Project CTA Card
     ======================================================================== */
  function renderProjectsGrid() {
    if (!projectsGrid) return;

    const cardsHtml = PROJECTS.map(
      (project) => `
        <a class="project-card" href="#project/${project.slug}" data-project-slug="${project.slug}">
          <div class="project-cover ${project.coverClass}">
            ${project.heroSvg}
          </div>
          <div class="project-card-body">
            <div class="project-card-top">
              <h3 class="project-card-title">${project.title}</h3>
              <span class="project-card-year">${project.year}</span>
            </div>
            <p class="project-card-summary">${project.summary}</p>
          </div>
        </a>
      `
    ).join("");

    const dict = TRANSLATIONS[currentLang];
    const ctaHtml = `
      <a class="cta-project-card" href="#contact" id="start-project-cta">
        <span class="cta-plus-badge" aria-hidden="true">+</span>
        <div class="cta-project-copy">
          <h3 data-i18n="ctaTitle">${dict.ctaTitle}</h3>
          <p data-i18n="ctaBody">${dict.ctaBody}</p>
        </div>
      </a>
    `;

    projectsGrid.innerHTML = cardsHtml + ctaHtml;
  }

  /* ========================================================================
     Hash Routing for Project Detail Views (#project/<slug>)
     ======================================================================== */
  function findProjectIndex(slug) {
    return PROJECTS.findIndex((item) => item.slug === slug);
  }

  function showProjectDetail(slug) {
    const idx = findProjectIndex(slug);
    if (idx === -1) {
      showHomeView();
      return;
    }

    const project = PROJECTS[idx];
    const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

    detailBreadcrumb.textContent = `Project ${project.indexLabel}`;
    detailTag.textContent = project.tag;
    detailTitle.textContent = project.title;
    detailSummary.textContent = project.summary;
    detailRole.textContent = project.role;
    detailTools.textContent = project.tools;
    detailYear.textContent = project.year;
    detailHeroCover.innerHTML = `<div class="project-cover ${project.coverClass}">${project.heroSvg}</div>`;
    detailP1.textContent = project.paragraphs[0];
    detailP2.textContent = project.paragraphs[1];
    detailSecondCover.innerHTML = `<div class="secondary-art" style="background:${project.secondBg}">${project.secondSvg}</div>`;
    detailNextLink.setAttribute("href", `#project/${nextProject.slug}`);
    detailNextTitle.textContent = nextProject.title;

    body.dataset.view = "detail";
    body.dataset.activeSection = "projects";
    detailView.hidden = false;
    topbar.classList.add("has-scrolled");
    updateNavActiveState("projects");

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function showHomeView(scrollTargetId) {
    const wasDetail = body.dataset.view === "detail";
    body.dataset.view = "home";
    detailView.hidden = true;

    if (scrollTargetId) {
      const target = document.getElementById(scrollTargetId);
      if (target) {
        const behavior = reducedMotionQuery.matches || wasDetail ? "auto" : "smooth";
        target.scrollIntoView({ behavior, block: "start" });
      }
    }
    updateScrollState();
  }

  function handleHashChange() {
    const hash = window.location.hash || "";
    const match = hash.match(/^#project\/([a-z0-9-]+)$/i);
    if (match) {
      showProjectDetail(match[1].toLowerCase());
      return;
    }

    if (body.dataset.view === "detail") {
      const sectionId = hash.replace(/^#/, "");
      showHomeView(sectionId || "projects");
    }
  }

  /* ========================================================================
     Scroll Tracking: Topbar Logo, Nav Segment Highlight & About Progress
     ======================================================================== */
  function updateNavActiveState(sectionName) {
    body.dataset.activeSection = sectionName;
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("data-section-link") === sectionName;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateScrollState() {
    if (body.dataset.view === "detail") {
      topbar.classList.add("has-scrolled");
      updateNavActiveState("projects");
      return;
    }

    const scrollY = window.scrollY;
    const vh = window.innerHeight || 800;

    // Show small cube logo in topbar after scrolling past hero
    const heroThreshold = heroSection ? Math.max(160, heroSection.offsetHeight * 0.55) : 320;
    topbar.classList.toggle("has-scrolled", scrollY > heroThreshold);

    // About section scroll progress (000 to 100) + HUD threshold reveals
    if (aboutSection && aboutStage && aboutCounter) {
      const rect = aboutSection.getBoundingClientRect();
      const scrollableDistance = Math.max(1, aboutSection.offsetHeight - vh);
      const rawProgress = (-rect.top) / scrollableDistance;
      const clamped = Math.max(0, Math.min(1, rawProgress));

      const displayProgress = reducedMotionQuery.matches ? 1 : clamped;
      aboutStage.style.setProperty("--about-progress", displayProgress.toFixed(4));
      aboutCounter.textContent = String(Math.round(clamped * 100)).padStart(3, "0");

      hudPanels.forEach((panel) => {
        const threshold = Number.parseFloat(panel.getAttribute("data-reveal-threshold") || "0");
        const shouldReveal = reducedMotionQuery.matches || clamped >= threshold;
        panel.classList.toggle("is-revealed", shouldReveal);
      });
    }

    // Active section for segmented nav pill color & highlight
    const probeY = scrollY + vh * 0.38;
    let active = "hero";
    if (contactSection && probeY >= contactSection.offsetTop - 40) {
      active = "contact";
    } else if (projectsSection && probeY >= projectsSection.offsetTop - 40) {
      active = "projects";
    } else if (aboutSection && probeY >= aboutSection.offsetTop - 40) {
      active = "about";
    }
    updateNavActiveState(active);
  }

  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        updateScrollState();
        scrollTicking = false;
      });
    }
  }

  /* ========================================================================
     Smooth Anchor Navigation & Controls
     ======================================================================== */
  function scrollToSectionId(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const behavior = reducedMotionQuery.matches ? "auto" : "smooth";
    target.scrollIntoView({ behavior, block: "start" });
  }

  function bindNavigationLinks() {
    const sectionAnchors = document.querySelectorAll('a[href^="#"]');
    sectionAnchors.forEach((anchor) => {
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#project/") || anchor.hasAttribute("data-placeholder-link")) {
        return;
      }

      anchor.addEventListener("click", (event) => {
        const targetId = href.slice(1);
        if (!targetId) return;
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;

        event.preventDefault();
        if (body.dataset.view === "detail") {
          history.pushState(null, "", `#${targetId}`);
          showHomeView(targetId);
        } else {
          history.replaceState(null, "", `#${targetId}`);
          scrollToSectionId(targetId);
        }
      });
    });
  }

  function bindInteractiveControls() {
    // Sound toggle: toggles its own visual/ARIA state only (no audio)
    if (soundToggle) {
      soundToggle.addEventListener("click", () => {
        const nextPressed = soundToggle.getAttribute("aria-pressed") !== "true";
        soundToggle.setAttribute("aria-pressed", String(nextPressed));
        soundToggle.setAttribute(
          "aria-label",
          nextPressed ? "Studio sound icon active (visual only)" : "Toggle studio ambiance icon"
        );
      });
    }

    // Detail circular back button
    if (detailBackBtn) {
      detailBackBtn.addEventListener("click", () => {
        history.pushState(null, "", "#projects");
        showHomeView("projects");
      });
    }

    // Back-to-top footer button
    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        if (body.dataset.view === "detail") {
          history.pushState(null, "", "#hero");
          showHomeView();
        }
        window.scrollTo({
          top: 0,
          behavior: reducedMotionQuery.matches ? "auto" : "smooth"
        });
      });
    }

    // Language toggle pill (EN / ES)
    if (langToggle) {
      langToggle.addEventListener("click", () => {
        applyLanguage(currentLang === "en" ? "es" : "en");
      });
    }

    // Placeholder social links feedback
    document.querySelectorAll("[data-placeholder-link]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        const label = btn.getAttribute("data-social-label") || "Social profile";
        if (socialFeedback) {
          socialFeedback.textContent = `${TRANSLATIONS[currentLang].placeholderPrefix} ${label}`;
        }
      });
    });

    // Topbar logo click when in hero or detail
    if (topbarLogo) {
      topbarLogo.addEventListener("click", (event) => {
        event.preventDefault();
        if (body.dataset.view === "detail") {
          history.pushState(null, "", "#hero");
          showHomeView();
        }
        window.scrollTo({
          top: 0,
          behavior: reducedMotionQuery.matches ? "auto" : "smooth"
        });
      });
    }
  }

  /* ========================================================================
     Initialize
     ======================================================================== */
  renderProjectsGrid();
  applyLanguage("en");
  bindNavigationLinks();
  bindInteractiveControls();
  initLoader();

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  window.addEventListener("hashchange", handleHashChange);
  reducedMotionQuery.addEventListener("change", updateScrollState);

  handleHashChange();
  updateScrollState();
})();
