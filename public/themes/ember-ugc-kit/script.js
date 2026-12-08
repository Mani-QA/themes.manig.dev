(() => {
  "use strict";

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Single-page #/ hash routing with safe in-page anchor scrolling */
  const VALID_ANCHORS = new Set([
    "video",
    "step-1",
    "step-2",
    "step-3",
    "step-4",
    "step-5",
    "hooks",
    "plan-10",
    "plan-20",
  ]);

  function ensureHashRoute() {
    const hash = window.location.hash;
    if (!hash || hash === "#") {
      history.replaceState(null, "", "#/");
      return;
    }
    if (hash !== "#/") {
      const targetId = hash.replace(/^#\/?/, "");
      if (VALID_ANCHORS.has(targetId)) {
        const target = document.getElementById(targetId);
        const kit = document.getElementById("kit-content");
        if (target && kit && !kit.hidden) {
          target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        }
      }
      history.replaceState(null, "", "#/");
    }
  }

  window.addEventListener("hashchange", ensureHashRoute);
  ensureHashRoute();

  /* 2. Screen reader announcements & accessible popover toast */
  const toastEl = document.getElementById("toast");
  const toastMessageEl = document.getElementById("toast-message");
  const toastCloseBtn = document.getElementById("toast-close");
  const srAnnouncer = document.getElementById("sr-announcer");
  let toastTimer = null;
  let lastAnnouncement = "";
  let toastReturnFocus = null;

  function announce(message) {
    if (!message) return;
    let text = message;
    if (text === lastAnnouncement) {
      text += "\u00A0";
    }
    lastAnnouncement = text;

    if (typeof document.ariaNotify === "function") {
      try {
        document.ariaNotify(text);
        return;
      } catch {
        // Fallback to live region below
      }
    }

    if (srAnnouncer) {
      srAnnouncer.textContent = "";
      requestAnimationFrame(() => {
        srAnnouncer.textContent = text;
      });
    }
  }

  function supportsPopover(el) {
    return Boolean(el && typeof el.showPopover === "function" && typeof el.hidePopover === "function");
  }

  function hideToast(restoreFocus = false) {
    if (!toastEl) return;
    if (toastTimer) {
      window.clearTimeout(toastTimer);
      toastTimer = null;
    }
    const wasFocusedInside = toastEl.contains(document.activeElement);
    if (supportsPopover(toastEl)) {
      if (toastEl.matches(":popover-open")) {
        toastEl.hidePopover();
      }
    } else {
      toastEl.classList.remove("is-open");
    }
    if ((restoreFocus || wasFocusedInside) && toastReturnFocus && typeof toastReturnFocus.focus === "function") {
      toastReturnFocus.focus({ preventScroll: true });
    }
  }

  function scheduleToastHide() {
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      if (toastEl && toastEl.contains(document.activeElement)) {
        return;
      }
      hideToast(false);
    }, 2400);
  }

  function showToast(message) {
    if (!toastEl || !toastMessageEl) return;
    toastReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    toastMessageEl.textContent = message;
    if (supportsPopover(toastEl)) {
      if (!toastEl.matches(":popover-open")) {
        toastEl.showPopover();
      }
    } else {
      toastEl.classList.add("is-open");
    }
    announce(message);
    scheduleToastHide();
  }

  if (toastCloseBtn) {
    toastCloseBtn.addEventListener("click", (event) => {
      event.preventDefault();
      hideToast(true);
    });
  }

  if (toastEl) {
    toastEl.addEventListener("focusout", () => {
      window.setTimeout(() => {
        if (!toastEl.contains(document.activeElement)) {
          scheduleToastHide();
        }
      }, 0);
    });
  }

  /* 3. Clipboard helper with legacy fallback */
  function legacyCopy(text) {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement("textarea"), { value: text });
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;inset-block-start:0;opacity:0;";
    document.body.append(field);
    field.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus({ preventScroll: true });
      }
    }
  }

  async function writeClipboard(text) {
    if (!text) return false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        return legacyCopy(text);
      }
    }
    return legacyCopy(text);
  }

  /* 4. Unlock Gate (Section 3) */
  const unlockForm = document.getElementById("unlock-form");
  const linkInput = document.getElementById("x-post-link");
  const unlockFeedback = document.getElementById("unlock-feedback");
  const unlockBadge = document.getElementById("unlock-badge");
  const unlockStepTwo = document.getElementById("unlock-step-two");
  const openKitBtn = document.getElementById("open-kit-btn");
  const openKitHint = document.getElementById("open-kit-hint");
  const kitContent = document.getElementById("kit-content");

  const X_STATUS_RE = /(?:x\.com|twitter\.com)\S*\/status\//i;
  let isUnlocked = false;

  function validatePostLink(rawValue) {
    const trimmed = rawValue.trim();
    if (!trimmed) {
      return { valid: false, message: "Paste an X post link containing /status/ to unlock." };
    }
    if (!X_STATUS_RE.test(trimmed)) {
      return { valid: false, message: "That doesn't look like an X status link. Include x.com or twitter.com with /status/." };
    }
    return { valid: true, message: "Link checked. One step left." };
  }

  function applyUnlockState() {
    isUnlocked = true;
    if (linkInput) {
      linkInput.setAttribute("aria-invalid", "false");
    }
    if (unlockFeedback) {
      unlockFeedback.textContent = "Link checked. One step left.";
      unlockFeedback.dataset.tone = "success";
    }
    if (unlockBadge) {
      unlockBadge.textContent = "VERIFIED";
      unlockBadge.dataset.state = "unlocked";
    }
    if (unlockStepTwo) {
      unlockStepTwo.dataset.unlocked = "true";
    }
    if (openKitBtn) {
      openKitBtn.disabled = false;
    }
    if (openKitHint) {
      openKitHint.textContent = "Ready — tap to open the full kit below.";
    }
  }

  if (unlockForm && linkInput) {
    unlockForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const result = validatePostLink(linkInput.value);
      if (!result.valid) {
        linkInput.setAttribute("aria-invalid", "true");
        if (unlockFeedback) {
          unlockFeedback.textContent = result.message;
          unlockFeedback.dataset.tone = "error";
        }
        linkInput.focus();
        return;
      }
      applyUnlockState();
      if (openKitBtn) {
        openKitBtn.focus({ preventScroll: true });
      }
    });

    linkInput.addEventListener("input", () => {
      if (linkInput.getAttribute("aria-invalid") === "true" && unlockFeedback) {
        linkInput.removeAttribute("aria-invalid");
        unlockFeedback.textContent = "";
        delete unlockFeedback.dataset.tone;
      }
    });
  }

  if (openKitBtn && kitContent) {
    openKitBtn.addEventListener("click", () => {
      if (!isUnlocked) return;
      kitContent.hidden = false;
      openKitBtn.setAttribute("aria-expanded", "true");
      if (openKitHint) {
        openKitHint.textContent = "Kit is open below.";
      }
      kitContent.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    });
  }

  /* 5. Copy Prompt Buttons (Invoker Commands + click fallback) */
  const copyResetTimers = new WeakMap();

  function markButtonCopied(button, ok) {
    const prevTimer = copyResetTimers.get(button);
    if (prevTimer) window.clearTimeout(prevTimer);

    if (ok) {
      button.setAttribute("data-copied", "");
      if (!button.dataset.originalLabel) {
        button.dataset.originalLabel = button.textContent.trim();
      }
      button.textContent = "Copied";
      showToast("Copied");
    } else {
      showToast("Copy failed");
    }

    const timer = window.setTimeout(() => {
      button.removeAttribute("data-copied");
      if (button.dataset.originalLabel) {
        button.textContent = button.dataset.originalLabel;
      }
    }, 1800);
    copyResetTimers.set(button, timer);
  }

  async function handleCopyCommand(button, target) {
    const text = target.innerText.trim();
    if (!text) return;
    const ok = await writeClipboard(text);
    markButtonCopied(button, ok);
  }

  if ("CommandEvent" in window) {
    document.addEventListener(
      "command",
      (event) => {
        if (event.command === "--copy" && event.source instanceof HTMLElement && event.target instanceof HTMLElement) {
          handleCopyCommand(event.source, event.target);
        }
      },
      true
    );
  } else {
    document.addEventListener("click", (event) => {
      if (event.defaultPrevented) return;
      const button = event.target.closest('button[command="--copy"]');
      if (!button) return;
      const targetId = button.getAttribute("commandfor");
      const target = targetId ? document.getElementById(targetId) : null;
      if (target) {
        handleCopyCommand(button, target);
      }
    });
  }

  /* 6. Copy All Prompts Banner (Section 4) */
  const copyAllBtn = document.getElementById("copy-all-btn");

  function collectAllPromptsText() {
    const copyButtons = Array.from(document.querySelectorAll('button[command="--copy"][commandfor]'));
    const sections = copyButtons
      .map((btn) => {
        const target = document.getElementById(btn.getAttribute("commandfor") || "");
        if (!target) return null;
        const heading = btn.dataset.promptTitle || "PROMPT";
        return `=== ${heading} ===\n${target.innerText.trim()}`;
      })
      .filter(Boolean);

    return `EMBER UGC KIT — ALL PROMPTS\n\n${sections.join("\n\n")}`;
  }

  if (copyAllBtn) {
    copyAllBtn.addEventListener("click", async () => {
      const ok = await writeClipboard(collectAllPromptsText());
      markButtonCopied(copyAllBtn, ok);
    });
  }

  /* 7. Jump to Section Anchor Pills (Section 5) */
  document.querySelectorAll("[data-jump-target]").forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      event.preventDefault();
      const targetId = anchor.getAttribute("data-jump-target");
      const target = targetId ? document.getElementById(targetId) : null;
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
      }
    });
  });

  /* 8. Walkthrough Placeholder Player (Section 6) */
  const playerEl = document.getElementById("walkthrough-player");
  const playerStagePlay = document.getElementById("player-stage-play");
  const playerPlayBtn = document.getElementById("player-play-btn");
  const playerMuteBtn = document.getElementById("player-mute-btn");
  const playerFsBtn = document.getElementById("player-fs-btn");
  const playerScrubber = document.getElementById("player-scrubber");
  const playerTime = document.getElementById("player-time");
  const playerStatusTitle = document.getElementById("player-status-title");
  const playerStatusNote = document.getElementById("player-status-note");

  const TOTAL_SECONDS = 45;
  let currentSeconds = 0;
  let isPlaying = false;
  let isMuted = false;
  let playbackTimer = null;

  function formatTime(sec) {
    const clamped = Math.max(0, Math.min(TOTAL_SECONDS, Math.floor(sec)));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function renderPlayerState() {
    if (!playerEl) return;
    playerEl.dataset.playing = String(isPlaying);
    playerEl.dataset.muted = String(isMuted);

    if (playerTime) {
      playerTime.textContent = `${formatTime(currentSeconds)} / 0:45`;
    }
    if (playerScrubber) {
      playerScrubber.value = String(currentSeconds);
    }
    if (playerPlayBtn) {
      playerPlayBtn.setAttribute("aria-pressed", String(isPlaying));
      playerPlayBtn.setAttribute("aria-label", isPlaying ? "Pause walkthrough" : "Play walkthrough");
    }
    if (playerStagePlay) {
      playerStagePlay.setAttribute("aria-label", isPlaying ? "Pause walkthrough placeholder" : "Play walkthrough placeholder");
    }
    if (playerMuteBtn) {
      playerMuteBtn.setAttribute("aria-pressed", String(isMuted));
      playerMuteBtn.setAttribute("aria-label", isMuted ? "Unmute audio" : "Mute audio");
    }
    if (playerStatusTitle && playerStatusNote) {
      if (isPlaying) {
        playerStatusTitle.textContent = "Walkthrough placeholder";
        playerStatusNote.textContent = isMuted
          ? "Playing muted placeholder preview (no external media)."
          : "Playing placeholder walkthrough preview (no external media).";
      } else if (currentSeconds > 0 && currentSeconds < TOTAL_SECONDS) {
        playerStatusTitle.textContent = "Walkthrough placeholder (paused)";
        playerStatusNote.textContent = "Press play to resume the 0:45 placeholder preview.";
      } else if (currentSeconds >= TOTAL_SECONDS) {
        playerStatusTitle.textContent = "Walkthrough placeholder (ended)";
        playerStatusNote.textContent = "Press play to replay from 0:00.";
      } else {
        playerStatusTitle.textContent = "0:45 Walkthrough Preview";
        playerStatusNote.textContent = "Press play to preview the walkthrough state.";
      }
    }
  }

  function stopPlayback() {
    isPlaying = false;
    if (playbackTimer) {
      window.clearInterval(playbackTimer);
      playbackTimer = null;
    }
    renderPlayerState();
  }

  function startPlayback() {
    if (currentSeconds >= TOTAL_SECONDS) {
      currentSeconds = 0;
    }
    isPlaying = true;
    renderPlayerState();
    if (playbackTimer) window.clearInterval(playbackTimer);
    playbackTimer = window.setInterval(() => {
      currentSeconds += 1;
      if (currentSeconds >= TOTAL_SECONDS) {
        currentSeconds = TOTAL_SECONDS;
        stopPlayback();
        return;
      }
      renderPlayerState();
    }, 1000);
  }

  function togglePlayback() {
    if (isPlaying) {
      stopPlayback();
    } else {
      startPlayback();
    }
  }

  if (playerStagePlay) playerStagePlay.addEventListener("click", togglePlayback);
  if (playerPlayBtn) playerPlayBtn.addEventListener("click", togglePlayback);

  if (playerScrubber) {
    playerScrubber.addEventListener("input", () => {
      currentSeconds = Number(playerScrubber.value) || 0;
      renderPlayerState();
    });
  }

  if (playerMuteBtn) {
    playerMuteBtn.addEventListener("click", () => {
      isMuted = !isMuted;
      renderPlayerState();
    });
  }

  if (playerFsBtn && playerEl) {
    playerFsBtn.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement === playerEl) {
          await document.exitFullscreen();
          playerFsBtn.setAttribute("aria-pressed", "false");
          return;
        }
        if (typeof playerEl.requestFullscreen === "function") {
          await playerEl.requestFullscreen();
          playerFsBtn.setAttribute("aria-pressed", "true");
          return;
        }
      } catch {
        // Fallback to local expanded overlay class
      }
      const expanded = playerEl.classList.toggle("is-expanded");
      playerFsBtn.setAttribute("aria-pressed", String(expanded));
    });

    document.addEventListener("fullscreenchange", () => {
      const isFs = document.fullscreenElement === playerEl;
      playerFsBtn.setAttribute("aria-pressed", String(isFs));
    });
  }

  renderPlayerState();

  /* 9. 5-Step Progress Counter (Section 7) */
  const stepCheckboxes = Array.from(document.querySelectorAll(".step-checkbox"));
  const stepsCounter = document.getElementById("steps-counter");
  const stepsProgressFill = document.getElementById("steps-progress-fill");

  function updateStepProgress() {
    const total = stepCheckboxes.length;
    const done = stepCheckboxes.filter((cb) => cb.checked).length;

    stepCheckboxes.forEach((cb) => {
      const card = cb.closest(".step-card");
      if (card) {
        card.dataset.done = String(cb.checked);
      }
    });

    if (stepsCounter) {
      stepsCounter.textContent = `${done} of ${total} steps done`;
    }
    if (stepsProgressFill) {
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      stepsProgressFill.style.width = `${pct}%`;
    }
  }

  stepCheckboxes.forEach((cb) => {
    cb.addEventListener("change", updateStepProgress);
  });
  updateStepProgress();

  /* 10. Hook Library Tap-to-Copy Buttons (Section 8) */
  const hookTimers = new WeakMap();

  document.querySelectorAll(".hook-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const hookText = btn.dataset.hook || "";
      const ok = await writeClipboard(hookText);
      const actionEl = btn.querySelector(".hook-action");

      const prevTimer = hookTimers.get(btn);
      if (prevTimer) window.clearTimeout(prevTimer);

      if (ok) {
        btn.setAttribute("data-copied", "");
        if (actionEl) actionEl.textContent = "Copied";
        showToast("Copied");
      } else {
        showToast("Copy failed");
      }

      const timer = window.setTimeout(() => {
        btn.removeAttribute("data-copied");
        if (actionEl) actionEl.textContent = "Copy";
      }, 1800);
      hookTimers.set(btn, timer);
    });
  });

  /* 11. Placeholder Links & Brand Home Link */
  document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const kind = link.getAttribute("data-placeholder-link");
      if (kind === "share") {
        showToast("Share preview (placeholder link)");
      } else {
        showToast("@EmberKit (placeholder link)");
      }
    });
  });

  document.querySelectorAll('a[href="#/"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    });
  });
})();
