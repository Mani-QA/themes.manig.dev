(() => {
  "use strict";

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

  // Section 4: Make your own Loop — Horizontal scroll-snap carousel
  function initExampleCarousel() {
    const track = document.getElementById("example-carousel-track");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const markersNav = document.getElementById("carousel-markers");
    const statusEl = document.getElementById("carousel-status");
    const counterEl = document.getElementById("carousel-counter");

    if (!track) return;

    const slides = Array.from(track.querySelectorAll('[aria-roledescription="slide"]'));
    if (slides.length === 0) return;

    const total = slides.length;
    const markers = [];

    if (markersNav) {
      markersNav.innerHTML = "";
      slides.forEach((slide, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "carousel-marker";
        btn.dataset.slideIndex = String(index);
        btn.setAttribute(
          "aria-label",
          slide.dataset.markerName || `Go to slide ${index + 1}`
        );
        if (index === 0) {
          btn.setAttribute("aria-current", "true");
        }
        btn.addEventListener("click", () => {
          goToSlide(index);
        });
        markersNav.appendChild(btn);
        markers.push(btn);
      });

      markersNav.addEventListener("keydown", (event) => {
        const currentFocusIdx = markers.indexOf(document.activeElement);
        if (currentFocusIdx === -1) return;
        let nextIdx = null;
        if (event.key === "ArrowRight") nextIdx = (currentFocusIdx + 1) % total;
        else if (event.key === "ArrowLeft") nextIdx = (currentFocusIdx - 1 + total) % total;
        else if (event.key === "Home") nextIdx = 0;
        else if (event.key === "End") nextIdx = total - 1;

        if (nextIdx !== null) {
          event.preventDefault();
          markers[nextIdx].focus();
          goToSlide(nextIdx);
        }
      });
    }

    let activeIndex = 0;
    let lastSettledIndex = 0;
    let pendingIndex = null;
    let pendingStartScrollLeft = null;
    let scrollRafId = null;
    let settleTimer = null;

    function getSlideScrollTarget(slide) {
      const trackCenter = track.clientWidth / 2;
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      return Math.min(maxScroll, Math.max(0, slideCenter - trackCenter));
    }

    function getNearestSlideIndex() {
      const viewportCenter = track.scrollLeft + track.clientWidth / 2;
      let nearestIdx = 0;
      let nearestDist = Infinity;

      for (let i = 0; i < slides.length; i += 1) {
        const slide = slides[i];
        const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
        const dist = Math.abs(slideCenter - viewportCenter);
        if (dist < nearestDist) {
          nearestDist = dist;
          nearestIdx = i;
        }
      }
      return nearestIdx;
    }

    function syncIndicators(index) {
      if (index === activeIndex && counterEl && counterEl.textContent) {
        // Still ensure marker aria-current matches
      }
      activeIndex = index;

      markers.forEach((marker, idx) => {
        if (idx === index) {
          marker.setAttribute("aria-current", "true");
        } else {
          marker.removeAttribute("aria-current");
        }
      });

      if (counterEl) {
        const currentStr = String(index + 1).padStart(2, "0");
        const totalStr = String(total).padStart(2, "0");
        counterEl.textContent = `${currentStr} / ${totalStr}`;
      }
    }

    function announceSettledSlide(index) {
      if (!statusEl) return;
      const titleEl = slides[index].querySelector(".example-title");
      const titleText = titleEl ? titleEl.textContent.trim() : "";
      const label = titleText
        ? `Slide ${index + 1} of ${total}: ${titleText}`
        : `Slide ${index + 1} of ${total}`;
      statusEl.textContent = label;
    }

    function handleSettled() {
      if (
        pendingIndex !== null &&
        pendingStartScrollLeft !== null &&
        Math.abs(track.scrollLeft - pendingStartScrollLeft) < 1 &&
        getNearestSlideIndex() !== pendingIndex
      ) {
        // Ignore stale settle belonging to an earlier scroll before the requested scroll moves
        return;
      }

      const settledIndex = getNearestSlideIndex();
      pendingIndex = null;
      pendingStartScrollLeft = null;
      syncIndicators(settledIndex);

      if (settledIndex !== lastSettledIndex) {
        lastSettledIndex = settledIndex;
        announceSettledSlide(settledIndex);
      }
    }

    function goToSlide(targetIndex) {
      const clamped = ((targetIndex % total) + total) % total;
      const targetSlide = slides[clamped];
      if (!targetSlide) return;

      const targetLeft = getSlideScrollTarget(targetSlide);
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      pendingIndex = clamped;
      pendingStartScrollLeft = track.scrollLeft;
      syncIndicators(clamped);

      if (Math.abs(track.scrollLeft - targetLeft) < 1) {
        pendingIndex = null;
        pendingStartScrollLeft = null;
        if (clamped !== lastSettledIndex) {
          lastSettledIndex = clamped;
          announceSettledSlide(clamped);
        }
        return;
      }

      track.scrollTo({
        left: targetLeft,
        behavior: reducedMotion ? "auto" : "smooth",
      });

      // If reduced motion or synchronous scroll completes without firing scrollend
      if (reducedMotion) {
        window.requestAnimationFrame(handleSettled);
      }
    }

    function stepSlide(delta) {
      const baseIndex = pendingIndex !== null ? pendingIndex : getNearestSlideIndex();
      goToSlide(baseIndex + delta);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => stepSlide(-1));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => stepSlide(1));
    }

    // Keyboard support on the carousel track without overriding nested controls
    track.addEventListener("keydown", (event) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target !== track &&
        target.closest("a, button, input, select, textarea")
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        stepSlide(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepSlide(-1);
      } else if (event.key === "Home") {
        event.preventDefault();
        goToSlide(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goToSlide(total - 1);
      }
    });

    const supportsScrollEnd = "onscrollend" in window;

    track.addEventListener(
      "scroll",
      () => {
        if (pendingIndex === null && scrollRafId === null) {
          scrollRafId = window.requestAnimationFrame(() => {
            scrollRafId = null;
            const nearest = getNearestSlideIndex();
            if (nearest !== activeIndex) {
              syncIndicators(nearest);
            }
          });
        }

        if (!supportsScrollEnd) {
          if (settleTimer) window.clearTimeout(settleTimer);
          settleTimer = window.setTimeout(handleSettled, 150);
        }
      },
      { passive: true }
    );

    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettled, { passive: true });
    }

    // Initial silent sync on load
    syncIndicators(0);
    lastSettledIndex = 0;
  }

  initExampleCarousel();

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
