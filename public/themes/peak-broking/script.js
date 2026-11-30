(() => {
  "use strict";

  /* --------------------------------------------------------------------------
   * Editable Placeholder Data
   * -------------------------------------------------------------------------- */

  const PRICING_RATES = {
    delivery: {
      label: "Delivery: ₹0 brokerage + 0.11% statutory",
      calcBrokerage: () => 0,
      statutoryRate: 0.0011,
    },
    intraday: {
      label: "Intraday: 0.03% (max ₹20) + 0.035% statutory",
      calcBrokerage: (turnover) => Math.min(turnover * 0.0003, 20),
      statutoryRate: 0.00035,
    },
    fno: {
      label: "F&O: Flat ₹20 + 0.065% statutory",
      calcBrokerage: () => 20,
      statutoryRate: 0.00065,
    },
  };

  const INVESTING_FEATURES = {
    zero: {
      kicker: "Zero Commission",
      title: "Peak Core Index Fund",
      figure: "₹1,48,920",
      note: "Direct-plan style tracking with zero sample platform commission.",
      returns: {
        "1M": "+2.4% (1M)",
        "3M": "+6.8% (3M)",
        "1Y": "+18.4% (1Y)",
        "3Y": "+49.2% (3Y)",
      },
    },
    advisory: {
      kicker: "Portfolio Advisory",
      title: "Balanced Growth Basket",
      figure: "₹3,12,450",
      note: "Illustrative 65/35 equity-bond mix with quarterly drift alerts.",
      returns: {
        "1M": "+1.9% (1M)",
        "3M": "+5.4% (3M)",
        "1Y": "+16.2% (1Y)",
        "3Y": "+43.6% (3Y)",
      },
    },
    orders: {
      kicker: "24/7 Orders",
      title: "Queued SIP Schedule",
      figure: "4 Orders Ready",
      note: "After-market SIP and equity tickets queued for the next open bell.",
      returns: {
        "1M": "+3.1% (1M)",
        "3M": "+8.2% (3M)",
        "1Y": "+21.0% (1Y)",
        "3Y": "+54.8% (3Y)",
      },
    },
  };

  const CHART_PERIODS = {
    "1M": {
      line: "M10 76 L45 70 L80 74 L115 66 L150 60 L185 64 L220 52 L250 46",
      area: "M10 76 L45 70 L80 74 L115 66 L150 60 L185 64 L220 52 L250 46 L250 104 L10 104 Z",
      endX: 250,
      endY: 46,
      axis: ["W1", "W2", "W3", "W4"],
    },
    "3M": {
      line: "M10 82 L45 86 L80 70 L115 68 L150 54 L185 58 L220 42 L250 34",
      area: "M10 82 L45 86 L80 70 L115 68 L150 54 L185 58 L220 42 L250 34 L250 104 L10 104 Z",
      endX: 250,
      endY: 34,
      axis: ["Sep", "Oct", "Nov", "Now"],
    },
    "1Y": {
      line: "M10 88 L45 78 L80 82 L115 62 L150 56 L185 40 L220 34 L250 18",
      area: "M10 88 L45 78 L80 82 L115 62 L150 56 L185 40 L220 34 L250 18 L250 104 L10 104 Z",
      endX: 250,
      endY: 18,
      axis: ["Jan", "Apr", "Aug", "Nov"],
    },
    "3Y": {
      line: "M10 96 L45 88 L80 76 L115 80 L150 58 L185 44 L220 26 L250 12",
      area: "M10 96 L45 88 L80 76 L115 80 L150 58 L185 44 L220 26 L250 12 L250 104 L10 104 Z",
      endX: 250,
      endY: 12,
      axis: ["2024", "2025", "2026", "Now"],
    },
  };

  const TRADER_FEATURES = {
    charts: {
      symbol: "PEAK50 INDEX",
      price: "24,680.50",
      change: "+0.84%",
      badge: "EMA 20 Active",
      caption: "15m candles • Moving average & volume overlay",
      emaPath: "M32 146 Q102 126 172 104 T312 76 T424 40",
    },
    fast: {
      symbol: "MERIDIAN EQ",
      price: "1,428.90",
      change: "+1.62%",
      badge: "1-Tap Ticket",
      caption: "Preset lot size: 50 qty • Instant buy/sell draft bar",
      emaPath: "M32 152 Q110 132 188 96 T330 62 T424 30",
    },
    basket: {
      symbol: "INDEX SPREAD",
      price: "24,700 CE / PE",
      change: "3 Legs Ready",
      badge: "Basket Mode",
      caption: "Combined placeholder margin preview before dispatch",
      emaPath: "M32 138 Q120 116 204 92 T340 68 T424 48",
    },
  };

  const PRODUCTS = {
    stocks: {
      title: "Stocks",
      stat: "5,200+ sample symbols",
      summary: "Build long-term equity watchlists with clean holding summaries and sample zero-commission delivery tiers.",
      bullets: [
        "Filter equities by sector, market capitalization, and illustrative dividend history.",
        "Track realized and unrealized P&L with tabular figures in one portfolio ledger.",
        "Place limit, market, or after-market equity orders from desktop or mobile.",
      ],
    },
    "mutual-funds": {
      title: "Mutual funds",
      stat: "1,800+ sample schemes",
      summary: "Automate disciplined investing with sample direct-style SIPs and goal-based category filters.",
      bullets: [
        "Compare index, flexi-cap, hybrid, and debt categories using clear placeholder metrics.",
        "Pause, step up, or modify recurring SIP schedules without extra platform fees.",
        "Monitor rolling return curves across 1M, 3M, 1Y, and 3Y horizons.",
      ],
    },
    ipo: {
      title: "IPO",
      stat: "24/7 pre-apply queue",
      summary: "Stay informed on upcoming primary market issues and submit clean online application requests.",
      bullets: [
        "View issue price bands, lot sizes, and subscription timelines in one summary card.",
        "Pre-apply outside market hours so bids queue cleanly when the issue opens.",
        "Track allotment and listing status updates directly from your dashboard.",
      ],
    },
    fno: {
      title: "F&O",
      stat: "Flat ₹20 placeholder",
      summary: "Analyze index and stock derivatives with simplified chain layouts and flat per-order placeholder pricing.",
      bullets: [
        "Inspect strike-level open interest and sample implied volatility side by side.",
        "Bundle multi-leg hedges into reusable basket orders for review.",
        "Estimate statutory and brokerage breakeven costs before drafting a ticket.",
      ],
    },
    bonds: {
      title: "Bonds",
      stat: "7.4%–9.2% sample yield",
      summary: "Balance portfolio volatility with illustrative sovereign, treasury, and investment-grade corporate bonds.",
      bullets: [
        "Compare maturity dates, coupon frequencies, and sample credit ratings clearly.",
        "Forecast expected coupon payout calendars alongside your equity holdings.",
        "Allocate starting from accessible single-unit placeholder lot sizes.",
      ],
    },
    "us-stocks": {
      title: "US stocks",
      stat: "Fractional from $1",
      summary: "Add international exposure with sample fractional share investing across global indices and leaders.",
      bullets: [
        "Start diversifying across global technology, healthcare, and ETF themes from $1.",
        "View unified holdings summaries with clear currency conversion notes.",
        "Schedule recurring international allocations alongside domestic portfolios.",
      ],
    },
  };

  const ARTICLES = {
    allocation: {
      category: "Investing Basics",
      readTime: "4 min read",
      title: "How asset allocation smooths long-term portfolio swings",
      paragraphs: [
        "Asset allocation is the practice of dividing your investments across distinct asset classes such as equities, fixed-income bonds, and liquid funds. Because each category reacts differently to interest rates and earnings cycles, holding a balanced mix helps soften sharp drawdowns during volatile quarters.",
        "Rather than trying to time individual market peaks, many long-term investors select a target split that matches their time horizon and revisit it once or twice a year. Rebalancing back to your chosen weights encourages trimming assets that have rallied strongly and adding calmly to areas that lag.",
      ],
    },
    orders: {
      category: "Order Types",
      readTime: "5 min read",
      title: "Limit, market, and stop-loss orders explained simply",
      paragraphs: [
        "A market order prioritizes speed by matching against the best available price in the order book right away, which is convenient in highly liquid symbols but can fill slightly away from the last traded price during rapid swings. A limit order instead lets you define the exact maximum buy price or minimum sell price you are willing to accept.",
        "Stop-loss orders add a predefined trigger level designed to cap downside risk on active trades. Pairing clear position sizing with limit or stop-loss tickets helps keep execution disciplined before market noise sets in.",
      ],
    },
    costs: {
      category: "Cost Awareness",
      readTime: "3 min read",
      title: "Understanding brokerage, statutory charges, and breakeven",
      paragraphs: [
        "Every completed transaction can include two separate layers of cost: the platform brokerage fee and third-party statutory or exchange charges. While long-term delivery orders often carry minimal brokerage, frequent short-term turnover amplifies how quickly small percentage fees compound over a month.",
        "Checking the breakeven percentage before entering a position gives a realistic picture of how much a security must move just to cover round-trip expenses. Using a live calculator makes comparing delivery, intraday, and derivative structures effortless.",
      ],
    },
  };

  /* --------------------------------------------------------------------------
   * Helpers
   * -------------------------------------------------------------------------- */

  const inrFormatter = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const intFormatter = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  });

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function formatINR(value) {
    return `₹${inrFormatter.format(value)}`;
  }

  /* --------------------------------------------------------------------------
   * Header Mobile Navigation & Focus Hero
   * -------------------------------------------------------------------------- */

  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  function setMobileNavOpen(isOpen) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileNav.hidden = !isOpen;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileNavOpen(!expanded);
    });

    mobileNav.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) {
        setMobileNavOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMobileNavOpen(false);
        menuToggle.focus();
      }
    });
  }

  document.querySelectorAll("[data-focus-hero]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const heroInput = document.getElementById("hero-phone");
      if (!heroInput) return;
      event.preventDefault();
      setMobileNavOpen(false);
      heroInput.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "center",
      });
      heroInput.focus({ preventScroll: true });
    });
  });

  /* --------------------------------------------------------------------------
   * Phone Form Validation (Hero, CTA, Product Dialog, Login Dialog)
   * -------------------------------------------------------------------------- */

  function linkError(input, hasError) {
    const errorId = input.dataset.error;
    if (!errorId) return;
    const ids = (input.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (hasError) ids.push(errorId);
    if (ids.length) {
      input.setAttribute("aria-describedby", ids.join(" "));
    } else {
      input.removeAttribute("aria-describedby");
    }
  }

  function resetPhoneForm(form) {
    const input = form.querySelector('input[name="mobile"]');
    const feedback = form.querySelector("[data-phone-feedback]");
    if (input) {
      input.value = "";
      input.setAttribute("aria-invalid", "false");
      linkError(input, false);
    }
    if (feedback) {
      feedback.textContent = "";
      feedback.classList.remove("is-error", "is-success");
    }
  }

  function bindPhoneForm(form) {
    const input = form.querySelector('input[name="mobile"]');
    const feedback = form.querySelector("[data-phone-feedback]");
    if (!input || !feedback) return;

    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") {
        const cleaned = input.value.replace(/\s+/g, "");
        if (/^\d{10}$/.test(cleaned)) {
          input.setAttribute("aria-invalid", "false");
          linkError(input, false);
          feedback.textContent = "";
          feedback.classList.remove("is-error");
        }
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const raw = input.value.trim();
      const digits = raw.replace(/[\s-]/g, "");

      if (!/^\d{10}$/.test(digits)) {
        input.setAttribute("aria-invalid", "true");
        linkError(input, true);
        feedback.classList.remove("is-success");
        feedback.classList.add("is-error");
        feedback.textContent = "Please enter a valid 10-digit mobile number.";
        input.focus();
        return;
      }

      input.value = digits;
      input.setAttribute("aria-invalid", "false");
      linkError(input, false);
      feedback.classList.remove("is-error");
      feedback.classList.add("is-success");

      const formatted = `${digits.slice(0, 5)} ${digits.slice(5)}`;
      if (form.dataset.formContext === "login") {
        feedback.textContent = `Demo login code prepared for +91 ${formatted}. No message was sent.`;
      } else {
        feedback.textContent = `Ready! Placeholder account invite prepared for +91 ${formatted}.`;
      }
    });
  }

  document.querySelectorAll("[data-phone-form]").forEach(bindPhoneForm);

  /* --------------------------------------------------------------------------
   * Brokerage Calculator
   * -------------------------------------------------------------------------- */

  const calcSegment = document.getElementById("calc-segment");
  const calcNumber = document.getElementById("calc-turnover-number");
  const calcRange = document.getElementById("calc-turnover-range");
  const calcRateSummary = document.getElementById("calc-rate-summary");
  const outTurnover = document.getElementById("calc-out-turnover");
  const outBrokerage = document.getElementById("calc-out-brokerage");
  const outStatutory = document.getElementById("calc-out-statutory");
  const outTotal = document.getElementById("calc-out-total");
  const outBreakeven = document.getElementById("calc-out-breakeven");

  function updateCalculator(rawValue) {
    if (!calcSegment || !outTurnover) return;
    const segmentKey = calcSegment.value in PRICING_RATES ? calcSegment.value : "delivery";
    const config = PRICING_RATES[segmentKey];

    const parsed = Number(rawValue);
    const turnover = Number.isFinite(parsed) && parsed > 0 ? Math.min(Math.max(parsed, 1000), 10000000) : 0;

    const brokerage = turnover > 0 ? config.calcBrokerage(turnover) : 0;
    const statutory = turnover * config.statutoryRate;
    const total = brokerage + statutory;
    const breakeven = turnover > 0 ? (total / turnover) * 100 : 0;

    if (calcRateSummary) calcRateSummary.textContent = config.label;
    outTurnover.textContent = formatINR(turnover);
    outBrokerage.textContent = formatINR(brokerage);
    outStatutory.textContent = formatINR(statutory);
    outTotal.textContent = formatINR(total);
    outBreakeven.textContent = `${breakeven.toFixed(2)}%`;
  }

  if (calcSegment && calcNumber && calcRange) {
    calcSegment.addEventListener("change", () => {
      updateCalculator(calcNumber.value);
    });

    calcRange.addEventListener("input", () => {
      calcNumber.value = calcRange.value;
      updateCalculator(calcRange.value);
    });

    calcNumber.addEventListener("input", () => {
      const val = Number(calcNumber.value);
      if (Number.isFinite(val)) {
        const clampedForSlider = Math.min(Math.max(val, Number(calcRange.min)), Number(calcRange.max));
        calcRange.value = String(clampedForSlider);
      }
      updateCalculator(calcNumber.value);
    });

    calcNumber.addEventListener("blur", () => {
      const val = Number(calcNumber.value);
      if (!Number.isFinite(val) || val < Number(calcRange.min)) {
        calcNumber.value = calcRange.min;
        calcRange.value = calcRange.min;
      } else if (val > Number(calcRange.max)) {
        calcNumber.value = calcRange.max;
        calcRange.value = calcRange.max;
      }
      updateCalculator(calcNumber.value);
    });

    updateCalculator(calcNumber.value);
  }

  /* --------------------------------------------------------------------------
   * Seamless Investing Phone + Period Chips + Feature Tablist
   * -------------------------------------------------------------------------- */

  let activeInvestingFeature = "zero";
  let activeInvestingPeriod = "1Y";

  const invKicker = document.getElementById("investing-phone-kicker");
  const invTitle = document.getElementById("investing-phone-title");
  const invFigure = document.getElementById("investing-phone-figure");
  const invDelta = document.getElementById("investing-phone-delta");
  const invNote = document.getElementById("investing-phone-note");
  const invLine = document.getElementById("investing-chart-line");
  const invArea = document.getElementById("investing-chart-area");
  const invDot = document.getElementById("investing-chart-dot");
  const invAxis = document.getElementById("investing-chart-axis");
  const invPanel = document.getElementById("investing-panel");

  function renderInvestingScreen() {
    const feature = INVESTING_FEATURES[activeInvestingFeature];
    const period = CHART_PERIODS[activeInvestingPeriod];
    if (!feature || !period) return;

    if (invKicker) invKicker.textContent = feature.kicker;
    if (invTitle) invTitle.textContent = feature.title;
    if (invFigure) invFigure.textContent = feature.figure;
    if (invDelta) invDelta.textContent = feature.returns[activeInvestingPeriod];
    if (invNote) invNote.textContent = feature.note;

    if (invLine) invLine.setAttribute("d", period.line);
    if (invArea) invArea.setAttribute("d", period.area);
    if (invDot) {
      invDot.setAttribute("cx", String(period.endX));
      invDot.setAttribute("cy", String(period.endY));
    }
    if (invAxis) {
      invAxis.innerHTML = "";
      period.axis.forEach((label) => {
        const span = document.createElement("span");
        span.textContent = label;
        invAxis.appendChild(span);
      });
    }
  }

  const periodChips = Array.from(document.querySelectorAll(".period-chip"));
  periodChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const periodKey = chip.dataset.period;
      if (!periodKey || !(periodKey in CHART_PERIODS)) return;
      activeInvestingPeriod = periodKey;
      periodChips.forEach((btn) => {
        const isCurrent = btn === chip;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
      });
      renderInvestingScreen();
    });
  });

  /* --------------------------------------------------------------------------
   * Built for Traders Desktop Mockup + Toast
   * -------------------------------------------------------------------------- */

  const trdSymbol = document.getElementById("trader-symbol");
  const trdPrice = document.getElementById("trader-price");
  const trdChange = document.getElementById("trader-change");
  const trdBadge = document.getElementById("trader-mode-badge");
  const trdCaption = document.getElementById("trader-caption");
  const trdEma = document.getElementById("trader-ema-line");
  const trdPanel = document.getElementById("traders-panel");

  function renderTraderScreen(key) {
    const data = TRADER_FEATURES[key];
    if (!data) return;
    if (trdSymbol) trdSymbol.textContent = data.symbol;
    if (trdPrice) trdPrice.textContent = data.price;
    if (trdChange) trdChange.textContent = data.change;
    if (trdBadge) trdBadge.textContent = data.badge;
    if (trdCaption) trdCaption.textContent = data.caption;
    if (trdEma) trdEma.setAttribute("d", data.emaPath);
  }

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    window.clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.hidden = false;
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  document.querySelectorAll("[data-order-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const side = btn.dataset.orderAction || "Order";
      showToast(`Order ticket drafted (${side})`);
    });
  });

  /* --------------------------------------------------------------------------
   * Accessible Keyboard-Operable Vertical Feature Tablists
   * -------------------------------------------------------------------------- */

  function initFeatureTablist(tablist) {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const group = tablist.dataset.featureTablist;

    function activateTab(tab, moveFocus) {
      tabs.forEach((item) => {
        const selected = item === tab;
        item.setAttribute("aria-selected", String(selected));
        item.setAttribute("tabindex", selected ? "0" : "-1");
      });

      const key = tab.dataset.featureKey;
      if (group === "investing" && key && key in INVESTING_FEATURES) {
        activeInvestingFeature = key;
        if (invPanel) invPanel.setAttribute("aria-labelledby", tab.id);
        renderInvestingScreen();
      } else if (group === "traders" && key && key in TRADER_FEATURES) {
        if (trdPanel) trdPanel.setAttribute("aria-labelledby", tab.id);
        renderTraderScreen(key);
      }

      if (moveFocus) {
        tab.focus();
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab, false));

      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  }

  document.querySelectorAll("[data-feature-tablist]").forEach(initFeatureTablist);

  /* --------------------------------------------------------------------------
   * Native Modal Dialogs (Pricing, Product Detail, Article Reader, Login)
   * -------------------------------------------------------------------------- */

  const pricingDialog = document.getElementById("pricing-dialog");
  const productDialog = document.getElementById("product-dialog");
  const articleDialog = document.getElementById("article-dialog");
  const loginDialog = document.getElementById("login-dialog");

  const allDialogs = [pricingDialog, productDialog, articleDialog, loginDialog].filter(Boolean);

  // Reset returnValue on close (prevents stale returnValue across opens)
  allDialogs.forEach((dialog) => {
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });
  });

  // Fallback light-dismiss for browsers without <dialog closedby="any">
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (event, dialog) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };
    allDialogs.forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (event) => {
        pressedOutside = isOutside(event, dialog);
      });
      dialog.addEventListener("pointerup", (event) => {
        if (pressedOutside && isOutside(event, dialog)) {
          dialog.close();
        }
      });
    });
  }

  const openPricingBtn = document.getElementById("open-pricing-btn");
  if (openPricingBtn && pricingDialog) {
    openPricingBtn.addEventListener("click", () => {
      pricingDialog.showModal();
    });
  }

  document.querySelectorAll("[data-open-login]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!loginDialog) return;
      const loginForm = loginDialog.querySelector("[data-phone-form]");
      if (loginForm) resetPhoneForm(loginForm);
      loginDialog.showModal();
    });
  });

  // Product detail dialog
  const prodTitle = document.getElementById("product-dialog-title");
  const prodStat = document.getElementById("product-dialog-stat");
  const prodSummary = document.getElementById("product-dialog-summary");
  const prodBullets = document.getElementById("product-dialog-bullets");

  document.querySelectorAll("[data-product]").forEach((card) => {
    card.addEventListener("click", () => {
      const key = card.dataset.product;
      const item = PRODUCTS[key];
      if (!item || !productDialog) return;

      if (prodTitle) prodTitle.textContent = item.title;
      if (prodStat) prodStat.textContent = item.stat;
      if (prodSummary) prodSummary.textContent = item.summary;
      if (prodBullets) {
        prodBullets.innerHTML = "";
        item.bullets.forEach((text) => {
          const li = document.createElement("li");
          li.textContent = text;
          prodBullets.appendChild(li);
        });
      }

      const embeddedForm = productDialog.querySelector("[data-phone-form]");
      if (embeddedForm) resetPhoneForm(embeddedForm);
      productDialog.showModal();
    });
  });

  // Article reading dialog
  const artTitle = document.getElementById("article-dialog-title");
  const artMeta = document.getElementById("article-dialog-meta");
  const artBody = document.getElementById("article-dialog-body");

  document.querySelectorAll("[data-article]").forEach((card) => {
    card.addEventListener("click", () => {
      const key = card.dataset.article;
      const item = ARTICLES[key];
      if (!item || !articleDialog) return;

      if (artTitle) artTitle.textContent = item.title;
      if (artMeta) artMeta.textContent = `${item.category} • ${item.readTime}`;
      if (artBody) {
        artBody.innerHTML = "";
        item.paragraphs.forEach((copy) => {
          const p = document.createElement("p");
          p.textContent = copy;
          artBody.appendChild(p);
        });
      }
      articleDialog.showModal();
    });
  });

  /* --------------------------------------------------------------------------
   * Legacy Counters (IntersectionObserver + prefers-reduced-motion)
   * -------------------------------------------------------------------------- */

  const counters = Array.from(document.querySelectorAll("[data-counter]"));

  function formatCounterValue(el, value) {
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || "";
    const useComma = el.dataset.comma === "true";

    if (decimals > 0) {
      return `${value.toFixed(decimals)}${suffix}`;
    }
    const rounded = Math.round(value);
    return `${useComma ? intFormatter.format(rounded) : String(rounded)}${suffix}`;
  }

  function setFinalCounters() {
    counters.forEach((el) => {
      const target = Number(el.dataset.target || 0);
      el.textContent = formatCounterValue(el, target);
    });
  }

  function animateCounters() {
    if (prefersReducedMotion()) {
      setFinalCounters();
      return;
    }

    const duration = 900;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      counters.forEach((el) => {
        const target = Number(el.dataset.target || 0);
        el.textContent = formatCounterValue(el, target * eased);
      });

      if (progress < 1) {
        window.requestAnimationFrame(tick);
      } else {
        setFinalCounters();
      }
    }

    window.requestAnimationFrame(tick);
  }

  const legacySection = document.getElementById("legacy");
  if (counters.length > 0) {
    if (prefersReducedMotion() || !("IntersectionObserver" in window) || !legacySection) {
      setFinalCounters();
    } else {
      let hasAnimated = false;
      const observer = new IntersectionObserver(
        (entries) => {
          if (hasAnimated) return;
          if (entries.some((entry) => entry.isIntersecting)) {
            hasAnimated = true;
            observer.disconnect();
            animateCounters();
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(legacySection);
    }
  }
})();
