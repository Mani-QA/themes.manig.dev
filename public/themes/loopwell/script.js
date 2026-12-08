(() => {
  "use strict";

  const EXAMPLES = [
    {
      id: "support",
      label: "Cut support tickets",
      title: "Cut support tickets",
      description:
        "Clusters recurring refund and billing questions into one UI fix that eliminates confusion before users reach support.",
      sourceName: "DeskStream Queue",
      evidence: [
        { text: "Invoice download link hidden behind collapsed plan drawer", count: "64 tickets" },
        { text: "Duplicate seat-proration confusion on mid-cycle upgrades", count: "41 tickets" },
        { text: "Help article bounce rate on /billing/invoices", count: "68% exit" },
      ],
      fixDescription:
        "Surface a one-click PDF invoice action directly in the billing header and display an inline proration preview before plan confirmation.",
      prLine: "PR #418 opened — Ready for review (+84 −19)",
      mergedLine: "Merged PR #418 — Support tickets down −22% this week",
      tag: "SUGGESTION",
      metricLabel: "TICKETS / ACTIVE USERS 0.12",
      metricDelta: "-22% PER WEEK",
    },
    {
      id: "payments",
      label: "Reduce failed payments",
      title: "Reduce failed payments",
      description:
        "Detects silent checkout declines by card issuer and ships targeted retry guidance with fallback payment methods.",
      sourceName: "LedgerPulse Gateway",
      evidence: [
        { text: "3DS challenge modal timing out on mobile Safari sessions", count: "118 declines" },
        { text: "Expired card retry banner missing deep link to billing update", count: "74 retries" },
        { text: "Postal code mismatch validation firing on UK alphanumerics", count: "39 blocks" },
      ],
      fixDescription:
        "Relax postal validation to ISO country patterns, extend 3DS session handoff, and add an instant wallet fallback when a card declines.",
      prLine: "PR #431 opened — Ready for review (+112 −34)",
      mergedLine: "Merged PR #431 — Payment recovery up +17% this week",
      tag: "SUGGESTION",
      metricLabel: "FAILED CHARGE RATE 1.4%",
      metricDelta: "-17% PER WEEK",
    },
    {
      id: "onboarding",
      label: "Fix onboarding drop-off",
      title: "Fix onboarding drop-off",
      description:
        "Finds where new workspaces stall during first-run setup and streamlines activation to first live result.",
      sourceName: "FunnelGrid Analytics",
      evidence: [
        { text: "Step 2 repository picker requires manual webhook copy-paste", count: "46% drop" },
        { text: "Empty dashboard state shows blank table instead of starter loop", count: "31% exit" },
        { text: "Invite teammates modal blocks solo evaluators", count: "23% stall" },
      ],
      fixDescription:
        "Replace manual webhook setup with one-click OAuth callback registration and pre-load a sandbox metric loop for immediate preview.",
      prLine: "PR #439 opened — Ready for review (+148 −52)",
      mergedLine: "Merged PR #439 — Day-1 activation up +24% this week",
      tag: "SUGGESTION",
      metricLabel: "STEP-2 COMPLETION 78%",
      metricDelta: "+24% PER WEEK",
    },
    {
      id: "errors",
      label: "Squash top errors",
      title: "Squash top errors",
      description:
        "Ranks production exceptions by affected active users, writes a regression test, and patches the root cause.",
      sourceName: "TraceVault Telemetry",
      evidence: [
        { text: "TypeError reading null workspace.plan in stale tab hydration", count: "1,420 events" },
        { text: "AbortError unhandled rejection during rapid filter switches", count: "690 events" },
        { text: "Rate-limit 429 retry loop without jitter on export endpoint", count: "310 events" },
      ],
      fixDescription:
        "Guard hydration state against expired session payloads, cancel superseded fetch controllers cleanly, and add exponential retry backoff.",
      prLine: "PR #444 opened — Ready for review (+63 −21)",
      mergedLine: "Merged PR #444 — Crash-free sessions at 99.94% this week",
      tag: "SUGGESTION",
      metricLabel: "CRASH-FREE SESSIONS 99.94%",
      metricDelta: "-68% ERRORS",
    },
    {
      id: "deals",
      label: "Close deal blockers",
      title: "Close deal blockers",
      description:
        "Synthesizes enterprise evaluation notes and ships missing security or compliance controls blocking signature.",
      sourceName: "PipelineNotes CRM",
      evidence: [
        { text: "Audit log CSV export requested by 5 active security reviews", count: "5 deals" },
        { text: "Custom session timeout selector missing in org settings", count: "3 deals" },
        { text: "SAML metadata XML preview unavailable before enforcement", count: "3 deals" },
      ],
      fixDescription:
        "Add streaming audit-log CSV export scoped by date range and expose configurable idle session timeouts in organization security settings.",
      prLine: "PR #452 opened — Ready for review (+176 −14)",
      mergedLine: "Merged PR #452 — 4 enterprise pilots unblocked this week",
      tag: "SUGGESTION",
      metricLabel: "BLOCKED PIPELINE $180K",
      metricDelta: "-62% BLOCKERS",
    },
    {
      id: "speed",
      label: "Speed up slow pages",
      title: "Speed up slow pages",
      description:
        "Profiles Core Web Vitals on high-traffic routes and eliminates render-blocking queries and oversized bundles.",
      sourceName: "VitalsBeacon RUM",
      evidence: [
        { text: "/pricing loads 420KB chart library above the fold synchronously", count: "3.9s LCP" },
        { text: "Sequential currency and catalog API calls block SSR stream", count: "1.6s TTFB" },
        { text: "Unindexed workspace lookup triggers full scan on /dashboard", count: "890ms p95" },
      ],
      fixDescription:
        "Lazy-load below-the-fold charts, parallelize SSR data loaders, and add a composite index on workspace activity timestamps.",
      prLine: "PR #459 opened — Ready for review (+91 −47)",
      mergedLine: "Merged PR #459 — Median LCP dropped 3.9s → 1.2s this week",
      tag: "SUGGESTION",
      metricLabel: "MEDIAN LCP 1.2s",
      metricDelta: "-69% LOAD TIME",
    },
    {
      id: "community",
      label: "Ship community asks",
      title: "Ship community asks",
      description:
        "Groups upvoted forum requests and Discord threads into scoped quality-of-life improvements users notice immediately.",
      sourceName: "ForumPulse Threads",
      evidence: [
        { text: "Keyboard shortcut palette for switching active loops quickly", count: "92 upvotes" },
        { text: "Shareable read-only snapshot links for weekly product reviews", count: "67 upvotes" },
        { text: "Compact density toggle for large metric tables", count: "48 upvotes" },
      ],
      fixDescription:
        "Implement a zero-dependency command palette triggered by '/' and add expiring read-only snapshot links for loop reports.",
      prLine: "PR #465 opened — Ready for review (+134 −12)",
      mergedLine: "Merged PR #465 — Community CSAT rose +19 pts this week",
      tag: "SUGGESTION",
      metricLabel: "COMMUNITY CSAT 92",
      metricDelta: "+19 PTS",
    },
  ];

  // Ensure single hash route #/ cleanly
  function ensureHashRoute() {
    if (!window.location.hash || window.location.hash === "#") {
      try {
        window.history.replaceState(null, "", "#/");
      } catch {
        // Ignore restricted history contexts
      }
    }
  }

  // Screen reader announcement using ariaNotify() with live region fallback
  const srLiveRegion = document.getElementById("sr-live-region");
  function announce(message) {
    if (typeof document.ariaNotify === "function") {
      try {
        document.ariaNotify(message);
        return;
      } catch {
        // Fallback below
      }
    }
    if (srLiveRegion) {
      srLiveRegion.textContent = "";
      window.requestAnimationFrame(() => {
        srLiveRegion.textContent = message;
      });
    }
  }

  // Toast popover controller
  const toastEl = document.getElementById("app-toast");
  const toastTextEl = document.getElementById("app-toast-text");
  let toastTimer = null;

  function hideToast() {
    if (!toastEl) return;
    if (typeof toastEl.hidePopover === "function") {
      try {
        if (toastEl.matches(":popover-open")) {
          toastEl.hidePopover();
        }
      } catch {
        toastEl.classList.remove(":popover-open");
      }
    } else {
      toastEl.classList.remove(":popover-open");
    }
  }

  function showToast(message) {
    if (!toastEl || !toastTextEl) return;
    toastTextEl.textContent = message;

    if (typeof toastEl.showPopover === "function") {
      try {
        if (!toastEl.matches(":popover-open")) {
          toastEl.showPopover();
        }
      } catch {
        toastEl.classList.add(":popover-open");
      }
    } else {
      toastEl.classList.add(":popover-open");
    }

    announce(message);

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      // Pause dismissal if focus is currently inside the toast
      if (toastEl.contains(document.activeElement)) {
        toastEl.addEventListener(
          "focusout",
          () => {
            window.setTimeout(hideToast, 1200);
          },
          { once: true }
        );
        return;
      }
      hideToast();
    }, 3400);
  }

  // Waitlist modal dialog
  const openWaitlistBtn = document.getElementById("open-waitlist-btn");
  const waitlistDialog = document.getElementById("waitlist-dialog");
  const closeWaitlistBtn = document.getElementById("close-waitlist-btn");
  const waitlistFormView = document.getElementById("waitlist-form-view");
  const waitlistSuccessView = document.getElementById("waitlist-success-view");
  const waitlistForm = document.getElementById("waitlist-form");
  const waitlistEmail = document.getElementById("waitlist-email");
  const waitlistError = document.getElementById("waitlist-error");
  const waitlistSuccessNote = document.getElementById("waitlist-success-note");
  const waitlistDoneBtn = document.getElementById("waitlist-done-btn");

  function resetWaitlistDialog() {
    if (waitlistFormView) waitlistFormView.hidden = false;
    if (waitlistSuccessView) waitlistSuccessView.hidden = true;
    if (waitlistError) {
      waitlistError.hidden = true;
      waitlistError.textContent = "";
    }
    if (waitlistForm) waitlistForm.reset();
  }

  function openWaitlist() {
    if (!waitlistDialog) return;
    resetWaitlistDialog();
    if (typeof waitlistDialog.showModal === "function") {
      waitlistDialog.showModal();
    } else {
      waitlistDialog.setAttribute("open", "");
    }
    if (waitlistEmail) {
      waitlistEmail.focus();
    }
  }

  function closeWaitlist() {
    if (!waitlistDialog) return;
    if (typeof waitlistDialog.close === "function") {
      waitlistDialog.close();
    } else {
      waitlistDialog.removeAttribute("open");
    }
  }

  if (openWaitlistBtn) {
    openWaitlistBtn.addEventListener("click", openWaitlist);
  }
  if (closeWaitlistBtn) {
    closeWaitlistBtn.addEventListener("click", closeWaitlist);
  }
  if (waitlistDoneBtn) {
    waitlistDoneBtn.addEventListener("click", closeWaitlist);
  }
  if (waitlistDialog) {
    waitlistDialog.addEventListener("close", () => {
      waitlistDialog.returnValue = "";
    });

    // Progressive fallback for closedby="any" light dismiss
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (event) => {
        const rect = waitlistDialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      waitlistDialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e);
      });
      waitlistDialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e)) {
          closeWaitlist();
        }
      });
    }
  }

  if (waitlistForm && waitlistEmail) {
    waitlistForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const emailVal = waitlistEmail.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      if (!emailValid) {
        if (waitlistError) {
          waitlistError.textContent = "Please enter a valid email address.";
          waitlistError.hidden = false;
        }
        waitlistEmail.focus();
        return;
      }

      if (waitlistError) {
        waitlistError.hidden = true;
        waitlistError.textContent = "";
      }
      if (waitlistSuccessNote) {
        waitlistSuccessNote.textContent = `Spot reserved for ${emailVal} (demo mode — no email sent).`;
      }
      if (waitlistFormView) waitlistFormView.hidden = true;
      if (waitlistSuccessView) waitlistSuccessView.hidden = false;
      if (waitlistDoneBtn) waitlistDoneBtn.focus();
      announce("You're on the list");
    });
  }

  // Section 4: Make your own Loop — 7 example selector tabs
  const exampleTablist = document.getElementById("example-tablist");
  const examplePanel = document.getElementById("example-panel");
  const exampleTabs = exampleTablist
    ? Array.from(exampleTablist.querySelectorAll('[role="tab"]'))
    : [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderExample(exampleId) {
    const item = EXAMPLES.find((entry) => entry.id === exampleId) || EXAMPLES[0];
    if (!examplePanel) return;

    exampleTabs.forEach((tab) => {
      const isSelected = tab.dataset.exampleId === item.id;
      tab.setAttribute("aria-selected", String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
      if (isSelected) {
        examplePanel.setAttribute("aria-labelledby", tab.id);
      }
    });

    const evidenceMarkup = item.evidence
      .map(
        (ev) => `
        <li class="evidence-item">
          <span>${escapeHtml(ev.text)}</span>
          <span class="evidence-count">${escapeHtml(ev.count)}</span>
        </li>`
      )
      .join("");

    examplePanel.innerHTML = `
      <div class="example-panel-head">
        <div class="example-head-copy">
          <span class="eyebrow-pill">${escapeHtml(item.tag)}</span>
          <h3 class="example-title">${escapeHtml(item.title)}</h3>
          <p class="example-desc">${escapeHtml(item.description)}</p>
        </div>
        <div class="example-metric-box">
          <span class="example-metric-label">${escapeHtml(item.metricLabel)}</span>
          <span class="example-metric-delta">${escapeHtml(item.metricDelta)}</span>
        </div>
      </div>

      <div class="example-body-grid">
        <div class="example-subcard">
          <div class="subcard-meta">
            <span class="subcard-label">EVIDENCE GATHERED</span>
            <span class="source-chip">${escapeHtml(item.sourceName)}</span>
          </div>
          <ul class="evidence-list">
            ${evidenceMarkup}
          </ul>
        </div>

        <div class="example-subcard">
          <div class="subcard-meta">
            <span class="subcard-label">PROPOSED FIX &amp; OUTCOME</span>
            <span class="eyebrow-pill">${escapeHtml(item.tag)}</span>
          </div>
          <p class="fix-copy">${escapeHtml(item.fixDescription)}</p>
          <div class="pr-status-stack">
            <div class="status-line">
              <span class="status-bullet bullet-indigo" aria-hidden="true"></span>
              <span>${escapeHtml(item.prLine)}</span>
            </div>
            <div class="status-line status-line-merged">
              <span class="status-bullet bullet-green" aria-hidden="true"></span>
              <span>${escapeHtml(item.mergedLine)}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (exampleTablist && exampleTabs.length > 0) {
    exampleTabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        renderExample(tab.dataset.exampleId);
      });

      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % exampleTabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + exampleTabs.length) % exampleTabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = exampleTabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          const nextTab = exampleTabs[nextIndex];
          nextTab.focus();
          renderExample(nextTab.dataset.exampleId);
        }
      });
    });

    // Render default example: Cut support tickets
    renderExample("support");
  }

  // Section 6: Mock PR Review buttons
  const prActionBtns = document.querySelectorAll("[data-pr-action]");
  const prReviewStatus = document.getElementById("pr-review-status");
  const prReviewStatusText = document.getElementById("pr-review-status-text");

  prActionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.prAction;
      if (prReviewStatus && prReviewStatusText) {
        if (action === "approve") {
          prReviewStatus.dataset.state = "approved";
          prReviewStatusText.textContent = "Approved · Review noted (demo)";
        } else {
          prReviewStatus.dataset.state = "changes";
          prReviewStatusText.textContent = "Changes requested · Review noted (demo)";
        }
      }
      showToast("Review noted (demo)");
    });
  });

  // Section 8: CLI Copy buttons
  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  const cliCopyBtns = document.querySelectorAll("[data-copy-cmd]");
  cliCopyBtns.forEach((btn) => {
    let resetTimer = null;
    btn.addEventListener("click", () => {
      const cmd = btn.dataset.copyCmd || "";
      copyText(cmd);
      btn.textContent = "Copied";
      btn.dataset.copied = "true";
      showToast(`Copied: ${cmd}`);
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        btn.textContent = "Copy";
        delete btn.dataset.copied;
      }, 2000);
    });
  });

  // Placeholder footer links: stay on #/ without jumping to invalid hash
  const placeholderLinks = document.querySelectorAll("[data-placeholder-link]");
  placeholderLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(`${link.textContent.trim()} link (demo placeholder)`);
    });
  });

  // Brand home links scroll smoothly to top on #/
  document.querySelectorAll('a[href="#/"]').forEach((link) => {
    link.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  window.addEventListener("hashchange", ensureHashRoute);
  ensureHashRoute();
})();
