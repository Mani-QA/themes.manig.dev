(() => {
  "use strict";

  const EMAIL_ADDRESS = "hello@example.com";
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Sticky Header Scroll State & Mobile Menu */
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function syncHeaderScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  function setMobileMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileMenu.hidden = !open;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setMobileMenu(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 640 && !mobileMenu.hidden) {
        setMobileMenu(false);
      }
    });
  }

  window.addEventListener("scroll", syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  /* 2. Live IST Clock & Time-of-Day Greeting */
  const clockEl = document.getElementById("live-clock");
  const greetingEl = document.getElementById("hero-greeting");

  function getIstParts() {
    const now = new Date();
    try {
      const formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      const parts = formatter.formatToParts(now);
      const hourPart = parts.find((p) => p.type === "hour")?.value || "08";
      const minutePart = parts.find((p) => p.type === "minute")?.value || "30";
      return { hour: Number(hourPart), text: `${hourPart}:${minutePart}` };
    } catch {
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const ist = new Date(utcMs + 5.5 * 3600000);
      const hh = String(ist.getHours()).padStart(2, "0");
      const mm = String(ist.getMinutes()).padStart(2, "0");
      return { hour: ist.getHours(), text: `${hh}:${mm}` };
    }
  }

  function greetingForHour(hour) {
    if (hour >= 5 && hour < 12) return "Morning!";
    if (hour >= 12 && hour < 17) return "Afternoon!";
    if (hour >= 17 && hour < 21) return "Evening!";
    return "Late night!";
  }

  function updateClock() {
    const { hour, text } = getIstParts();
    if (clockEl) {
      clockEl.textContent = `Bengaluru, India \u00B7 ${text} IST`;
    }
    if (greetingEl) {
      greetingEl.textContent = greetingForHour(hour);
    }
  }

  updateClock();
  window.setInterval(updateClock, 15000);

  /* 3. Rotating Hero One-Liners */
  const rotatorEl = document.getElementById("hero-rotator");
  const ONE_LINERS = [
    "I build quiet tools that turn repetitive errands into single keystrokes.",
    "Half my side projects start because a messy spreadsheet made me sigh.",
    "Teaching small models to do practical work without needing a cluster.",
    "Mostly shipping local-first utilities, calm design kits, and fast web apps.",
    "If a workflow takes four clicks, I will spend a weekend making it take one.",
  ];

  if (rotatorEl) {
    let lineIndex = 0;
    window.setInterval(() => {
      lineIndex = (lineIndex + 1) % ONE_LINERS.length;
      if (REDUCED_MOTION) {
        rotatorEl.textContent = ONE_LINERS[lineIndex];
        return;
      }
      rotatorEl.classList.add("is-fading");
      window.setTimeout(() => {
        rotatorEl.textContent = ONE_LINERS[lineIndex];
        rotatorEl.classList.remove("is-fading");
      }, 260);
    }, 4600);
  }

  /* 4. Interactive Polaroid Stack */
  const polaroidDeck = document.getElementById("polaroid-deck");
  const polaroidStatus = document.getElementById("polaroid-status");

  if (polaroidDeck) {
    const cards = Array.from(polaroidDeck.querySelectorAll(".polaroid-card"));
    const captions = cards.map(
      (card) => card.querySelector(".polaroid-caption")?.textContent?.trim() || "Snapshot"
    );
    let order = cards.map((_, i) => i);
    let isAnimating = false;

    function applyStackPositions() {
      order.forEach((cardIdx, pos) => {
        const card = cards[cardIdx];
        card.setAttribute("data-stack-pos", String(pos));
        card.tabIndex = pos === 0 ? 0 : -1;
      });
      const topIdx = order[0];
      if (polaroidStatus) {
        polaroidStatus.textContent = `Showing photo ${topIdx + 1} of ${cards.length}: ${captions[topIdx]}.`;
      }
    }

    function cyclePolaroids() {
      if (isAnimating || cards.length < 2) return;
      const topCard = cards[order[0]];
      if (REDUCED_MOTION) {
        order.push(order.shift());
        applyStackPositions();
        cards[order[0]].focus({ preventScroll: true });
        return;
      }

      isAnimating = true;
      topCard.classList.add("is-flipping");
      window.setTimeout(() => {
        topCard.classList.remove("is-flipping");
        order.push(order.shift());
        applyStackPositions();
        isAnimating = false;
      }, 220);
    }

    polaroidDeck.addEventListener("click", (event) => {
      if (event.target.closest(".polaroid-card")) {
        cyclePolaroids();
      }
    });

    applyStackPositions();
  }

  /* 5. Interactive Project Mini-Demos */
  // 5a. Slipbox vault search
  const slipboxInput = document.getElementById("slipbox-query");
  const slipboxResults = document.getElementById("slipbox-results");
  const SLIPBOX_ITEMS = [
    { title: "Filter coffee grinder dial note", tag: "Note", date: "May 2026" },
    { title: "Postgres index rebuild command", tag: "Snippet", date: "Apr 2026" },
    { title: "IndiGo boarding pass BLR to COK", tag: "OCR", date: "Mar 2026" },
    { title: "Cafe receipt — Third Wave Indiranagar", tag: "OCR", date: "Feb 2026" },
  ];

  function renderSlipbox(query) {
    if (!slipboxResults) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? SLIPBOX_ITEMS.filter(
          (item) =>
            item.title.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q)
        )
      : SLIPBOX_ITEMS;

    slipboxResults.innerHTML = "";
    if (matches.length === 0) {
      const empty = document.createElement("li");
      empty.textContent = "No matching items in sample vault.";
      slipboxResults.appendChild(empty);
      return;
    }

    matches.forEach((item) => {
      const li = document.createElement("li");
      const title = document.createElement("strong");
      title.textContent = item.title;
      const meta = document.createElement("span");
      meta.className = "mono-meta";
      meta.textContent = `${item.tag} \u00B7 ${item.date}`;
      li.append(title, meta);
      slipboxResults.appendChild(li);
    });
  }

  if (slipboxInput && slipboxResults) {
    renderSlipbox("");
    slipboxInput.addEventListener("input", () => renderSlipbox(slipboxInput.value));
  }

  // 5b. Kala UI token preview
  const kalaPanel = document.querySelector('[data-demo="kala"]');
  const kalaBadge = document.getElementById("kala-badge");
  const kalaCode = document.getElementById("kala-code");

  if (kalaPanel && kalaBadge && kalaCode) {
    const chips = Array.from(kalaPanel.querySelectorAll("[data-kala-tone]"));
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((btn) => btn.classList.remove("is-active"));
        chip.classList.add("is-active");
        const tone = chip.getAttribute("data-kala-tone") || "#f08a5d";
        const name = chip.getAttribute("data-kala-name") || "Coral";
        kalaBadge.style.backgroundColor = tone;
        kalaBadge.textContent = `${name} surface ready`;
        kalaCode.textContent = `--accent: ${tone};`;
      });
    });
  }

  // 5c. Bazaar Atlas script switch
  const atlasPanel = document.querySelector('[data-demo="atlas"]');
  const atlasList = document.getElementById("atlas-list");
  const ATLAS_ENTRIES = {
    en: [
      { name: "Chikpet Letterpress", note: "Hand-set metal type, Bengaluru", year: "1964" },
      { name: "Malleshwaram Bindery", note: "Smyth-sewn cotton notebooks", year: "1978" },
      { name: "Deccan Woodblock Co.", note: "Teak block prints & natural indigo", year: "1983" },
    ],
    tr: [
      { name: "Chikpete Mudranalaya", note: "Kai-acchu loha akshara, Bengaluru", year: "1964" },
      { name: "Malleshwara Pustaka Bandha", note: "Hatti kagada hand-stitch pustaka", year: "1978" },
      { name: "Deccan Marada Acchu", note: "Sagavani marada mudrana mattu neeli", year: "1983" },
    ],
  };

  function renderAtlas(lang) {
    if (!atlasList) return;
    atlasList.innerHTML = "";
    (ATLAS_ENTRIES[lang] || ATLAS_ENTRIES.en).forEach((entry) => {
      const li = document.createElement("li");
      const wrap = document.createElement("span");
      const strong = document.createElement("strong");
      strong.textContent = entry.name;
      wrap.append(strong, ` \u2014 ${entry.note}`);
      const yr = document.createElement("span");
      yr.className = "mono-meta";
      yr.textContent = entry.year;
      li.append(wrap, yr);
      atlasList.appendChild(li);
    });
  }

  if (atlasPanel && atlasList) {
    renderAtlas("en");
    const chips = Array.from(atlasPanel.querySelectorAll("[data-atlas-lang]"));
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((btn) => btn.classList.remove("is-active"));
        chip.classList.add("is-active");
        renderAtlas(chip.getAttribute("data-atlas-lang") || "en");
      });
    });
  }

  // 5d. WattLedger city comparator
  const wattPanel = document.querySelector('[data-demo="watt"]');
  const wattReadout = document.getElementById("watt-readout");
  const WATT_CITIES = {
    bengaluru: { total: "$1,310", detail: "Hardware $1,140 \u00B7 2yr power $170 ($0.10/kWh)" },
    tokyo: { total: "$1,485", detail: "Hardware $1,190 \u00B7 2yr power $295 ($0.24/kWh)" },
    berlin: { total: "$1,690", detail: "Hardware $1,240 \u00B7 2yr power $450 ($0.38/kWh)" },
    austin: { total: "$1,260", detail: "Hardware $1,080 \u00B7 2yr power $180 ($0.14/kWh)" },
  };

  function renderWatt(cityKey) {
    if (!wattReadout) return;
    const data = WATT_CITIES[cityKey] || WATT_CITIES.bengaluru;
    wattReadout.innerHTML = "";
    const total = document.createElement("span");
    total.className = "watt-total";
    total.textContent = data.total;
    const detail = document.createElement("span");
    detail.className = "watt-breakdown";
    detail.textContent = data.detail;
    wattReadout.append(total, detail);
  }

  if (wattPanel && wattReadout) {
    renderWatt("bengaluru");
    const chips = Array.from(wattPanel.querySelectorAll("[data-watt-city]"));
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((btn) => btn.classList.remove("is-active"));
        chip.classList.add("is-active");
        renderWatt(chip.getAttribute("data-watt-city") || "bengaluru");
      });
    });
  }

  // 5e. SchemaMint live JSON-to-TS converter
  const schemaPanel = document.querySelector('[data-demo="schemamint"]');
  const schemaInput = document.getElementById("schema-input");
  const schemaOutput = document.getElementById("schema-output");
  const SCHEMA_PRESETS = {
    profile: JSON.stringify(
      {
        name: "Aarav Rao",
        active: true,
        projects: 12,
        tags: ["ai", "local-first"],
      },
      null,
      2
    ),
    release: JSON.stringify(
      {
        version: "2.4.0",
        stable: true,
        sizeKb: 48,
        notes: ["Faster OCR", "Dark theme"],
      },
      null,
      2
    ),
  };

  function inferTsType(value) {
    if (value === null) return "null";
    if (Array.isArray(value)) {
      if (value.length === 0) return "unknown[]";
      const memberTypes = [...new Set(value.map((item) => inferTsType(item)))];
      const joined = memberTypes.join(" | ");
      return memberTypes.length > 1 ? `Array<${joined}>` : `${joined}[]`;
    }
    if (typeof value === "object") {
      const entries = Object.entries(value).map(([k, v]) => `${k}: ${inferTsType(v)}`);
      return `{ ${entries.join("; ")} }`;
    }
    return typeof value;
  }

  function convertJsonToTs(raw) {
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return `export type RootPayload = ${inferTsType(parsed)};`;
      }
      const lines = Object.entries(parsed).map(([key, val]) => `  ${key}: ${inferTsType(val)};`);
      return `export interface RootPayload {\n${lines.join("\n")}\n}`;
    } catch {
      return "// Enter valid JSON to generate TypeScript types.";
    }
  }

  if (schemaPanel && schemaInput && schemaOutput) {
    schemaInput.value = SCHEMA_PRESETS.profile;
    schemaOutput.textContent = convertJsonToTs(schemaInput.value);

    schemaInput.addEventListener("input", () => {
      schemaOutput.textContent = convertJsonToTs(schemaInput.value);
    });

    const chips = Array.from(schemaPanel.querySelectorAll("[data-schema-preset]"));
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((btn) => btn.classList.remove("is-active"));
        chip.classList.add("is-active");
        const key = chip.getAttribute("data-schema-preset") || "profile";
        schemaInput.value = SCHEMA_PRESETS[key] || SCHEMA_PRESETS.profile;
        schemaOutput.textContent = convertJsonToTs(schemaInput.value);
      });
    });
  }

  /* 6. GitHub Activity 30-Day Bar Chart (exact sum = 107 commits) */
  const chartEl = document.getElementById("activity-chart");
  const hoverNoteEl = document.getElementById("activity-hover-note");

  // 30 days: 12 Nov 2026 .. 11 Dec 2026, total = 107 commits
  const DAILY_COMMITS = [
    0, 0, 0, 0, 0, 0,
    8, 5, 13, 0, 0, 0,
    0, 0, 1, 0, 0, 0,
    0, 3, 0, 0, 6, 0,
    18, 0, 17, 12, 4, 20,
  ];

  if (chartEl) {
    const maxCommits = Math.max(...DAILY_COMMITS, 1);
    const startDate = new Date("2026-11-12T00:00:00Z");

    DAILY_COMMITS.forEach((count, index) => {
      const date = new Date(startDate.getTime() + index * 86400000);
      const labelDate = date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        timeZone: "UTC",
      });

      const bar = document.createElement("button");
      bar.type = "button";
      bar.className = count === 0 ? "activity-bar activity-bar--zero" : "activity-bar";

      if (count > 0) {
        const pct = Math.max(10, Math.round((count / maxCommits) * 100));
        bar.style.height = `${pct}%`;
      }

      const summary = `${labelDate}: ${count} ${count === 1 ? "commit" : "commits"}`;
      bar.title = summary;
      bar.setAttribute("aria-label", summary);

      const showNote = () => {
        if (hoverNoteEl) hoverNoteEl.textContent = summary;
      };
      const clearNote = () => {
        if (hoverNoteEl) hoverNoteEl.textContent = "";
      };

      bar.addEventListener("mouseenter", showNote);
      bar.addEventListener("focus", showNote);
      bar.addEventListener("mouseleave", clearNote);
      bar.addEventListener("blur", clearNote);
      bar.addEventListener("click", showNote);

      chartEl.appendChild(bar);
    });
  }

  /* 7. Outside Work Billiards Clip Play Button */
  const clipPlayBtn = document.getElementById("clip-play-btn");
  const billiardsCard = document.getElementById("billiards-card");

  if (clipPlayBtn && billiardsCard) {
    clipPlayBtn.addEventListener("click", () => {
      const playing = clipPlayBtn.getAttribute("aria-pressed") === "true";
      const nextState = !playing;
      clipPlayBtn.setAttribute("aria-pressed", String(nextState));
      clipPlayBtn.setAttribute(
        "aria-label",
        nextState ? "Pause billiards clip preview" : "Play billiards clip preview"
      );
      billiardsCard.classList.toggle("is-playing", nextState);
    });
  }

  /* 8. Copy Email & Polite Toast Notifications */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailLabel = document.getElementById("copy-email-label");
  const footerEmail = document.getElementById("footer-email");
  const statusToast = document.getElementById("status-toast");
  let toastTimer = null;
  let copyTimer = null;

  function showToast(message) {
    if (!statusToast) return;
    statusToast.textContent = message;
    statusToast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      statusToast.hidden = true;
    }, 2600);
  }

  async function copyEmailToClipboard() {
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const helper = document.createElement("textarea");
      helper.value = EMAIL_ADDRESS;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      helper.remove();
    }

    if (copyEmailLabel) {
      copyEmailLabel.textContent = copied ? "Copied!" : EMAIL_ADDRESS;
      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => {
        copyEmailLabel.textContent = "Copy email";
      }, 2200);
    }

    showToast(copied ? `Copied ${EMAIL_ADDRESS} to clipboard` : `Email: ${EMAIL_ADDRESS}`);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      copyEmailToClipboard();
    });
  }

  if (footerEmail) {
    footerEmail.addEventListener("click", (event) => {
      event.preventDefault();
      copyEmailToClipboard();
    });
  }

  document.addEventListener("click", (event) => {
    const demoLink = event.target.closest("[data-demo-note]");
    if (!demoLink) return;
    event.preventDefault();
    const note = demoLink.getAttribute("data-demo-note");
    if (note) showToast(note);
  });
})();
