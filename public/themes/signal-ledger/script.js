(() => {
  "use strict";

  const STORAGE_KEY = "signal-ledger-color-scheme";
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById("theme-toggle");
  const shareButton = document.getElementById("share-button");
  const footerShareButton = document.getElementById("footer-share-button");
  const rssButton = document.getElementById("rss-button");
  const footerRssButton = document.getElementById("footer-rss-button");
  const topLaunchList = document.getElementById("top-launches-list");
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterEmail = document.getElementById("newsletter-email");
  const newsletterSuccess = document.getElementById("newsletter-success");
  const newsletterConfirmedEmail = document.getElementById("newsletter-confirmed-email");
  const newsletterReset = document.getElementById("newsletter-reset");
  const toastEl = document.getElementById("status-toast");
  const srAnnouncer = document.getElementById("sr-announcer");

  let toastTimer = null;
  let announceTimer = null;
  let shareResetTimer = null;

  /* ------------------------------------------------------------------------
     Notifications & Screen-Reader Announcements
     ------------------------------------------------------------------------ */

  const announce = (message) => {
    if (!srAnnouncer) return;
    window.clearTimeout(announceTimer);
    srAnnouncer.textContent = "";
    announceTimer = window.setTimeout(() => {
      srAnnouncer.textContent = message;
    }, 80);
  };

  const showToast = (message) => {
    if (!toastEl) return;
    window.clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.hidden = false;
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  };

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_err) {
        /* Fall back to temporary textarea below */
      }
    }

    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(area);
      return copied;
    } catch (_err) {
      return false;
    }
  };

  /* ------------------------------------------------------------------------
     Dark Mode Toggle (two-state override synced via <meta name="color-scheme">)
     ------------------------------------------------------------------------ */

  const getSystemScheme = () =>
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

  const getStoredScheme = () => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return stored === "light" || stored === "dark" ? stored : null;
    } catch (_err) {
      return null;
    }
  };

  const getRenderedScheme = () => {
    const content = metaScheme ? metaScheme.getAttribute("content") : "light dark";
    if (content === "light" || content === "dark") return content;
    return getSystemScheme();
  };

  const applyScheme = (scheme) => {
    const nextContent = scheme === "light" || scheme === "dark" ? scheme : "light dark";
    if (metaScheme) {
      metaScheme.setAttribute("content", nextContent);
    }
    if (themeToggle) {
      const rendered = getRenderedScheme();
      themeToggle.setAttribute("aria-pressed", rendered === "dark" ? "true" : "false");
    }
  };

  if (themeToggle) {
    applyScheme(getStoredScheme());

    themeToggle.addEventListener("click", () => {
      const current = getRenderedScheme();
      const target = current === "dark" ? "light" : "dark";
      const system = getSystemScheme();

      try {
        if (target === system) {
          window.localStorage.removeItem(STORAGE_KEY);
          applyScheme(null);
        } else {
          window.localStorage.setItem(STORAGE_KEY, target);
          applyScheme(target);
        }
      } catch (_err) {
        applyScheme(target);
      }

      const modeLabel = target === "dark" ? "Dark reading mode enabled" : "Light reading mode enabled";
      announce(modeLabel);
      showToast(modeLabel);
    });

    window.addEventListener("storage", (event) => {
      if (event.key === STORAGE_KEY) {
        applyScheme(getStoredScheme());
      }
    });
  }

  /* ------------------------------------------------------------------------
     Share & RSS Feedback
     ------------------------------------------------------------------------ */

  const handleShare = async () => {
    const urlToCopy = window.location.href;
    const ok = await copyText(urlToCopy);
    const label = shareButton ? shareButton.querySelector(".share-button-label") : null;

    if (shareButton && label) {
      window.clearTimeout(shareResetTimer);
      shareButton.classList.add("is-copied");
      label.textContent = ok ? "Copied" : "Link ready";
      shareResetTimer = window.setTimeout(() => {
        shareButton.classList.remove("is-copied");
        label.textContent = "Share";
      }, 2200);
    }

    const message = ok ? "Edition link copied to clipboard." : "Edition link ready to share.";
    showToast(message);
    announce(message);
  };

  if (shareButton) {
    shareButton.addEventListener("click", handleShare);
  }
  if (footerShareButton) {
    footerShareButton.addEventListener("click", handleShare);
  }

  const handleRss = async () => {
    const feedPath = "signal-ledger/feed.xml";
    await copyText(feedPath);
    const message = "RSS feed path copied: signal-ledger/feed.xml";
    showToast(message);
    announce(message);
  };

  if (rssButton) {
    rssButton.addEventListener("click", handleRss);
  }
  if (footerRssButton) {
    footerRssButton.addEventListener("click", handleRss);
  }

  /* ------------------------------------------------------------------------
     Ranked List Hover / Active Sync & Smooth Scroll Highlighting
     ------------------------------------------------------------------------ */

  const highlightElement = (el) => {
    if (!el) return;
    document.querySelectorAll(".is-highlighted").forEach((node) => {
      node.classList.remove("is-highlighted");
    });
    el.classList.add("is-highlighted");
    window.setTimeout(() => {
      el.classList.remove("is-highlighted");
    }, 2200);
  };

  if (topLaunchList) {
    const launchItems = Array.from(topLaunchList.querySelectorAll(".top-launch-item"));

    const setActiveLaunch = (item) => {
      launchItems.forEach((li) => {
        const isCurrent = li === item;
        li.classList.toggle("is-active", isCurrent);
        const link = li.querySelector(".top-launch-link");
        if (link) {
          if (isCurrent) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        }
      });
    };

    launchItems.forEach((item) => {
      const link = item.querySelector(".top-launch-link");
      if (!link) return;

      item.addEventListener("mouseenter", () => {
        setActiveLaunch(item);
      });

      link.addEventListener("focus", () => {
        setActiveLaunch(item);
      });

      link.addEventListener("click", () => {
        setActiveLaunch(item);
      });
    });
  }

  /* Smooth scroll for same-page anchors with optional highlight & email focus */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });

      if (href.startsWith("#pick-") || href.startsWith("#daily-") || anchor.dataset.highlightTarget) {
        highlightElement(target);
      }

      if (anchor.dataset.focusEmail === "true" && newsletterEmail && !newsletterForm.hidden) {
        window.setTimeout(() => {
          newsletterEmail.focus({ preventScroll: true });
        }, prefersReducedMotion() ? 0 : 420);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Newsletter Validation (:user-invalid + ARIA Sync + Fake Subscribe Success)
     ------------------------------------------------------------------------ */

  const linkError = (input, shown) => {
    const errorId = input.dataset.error;
    if (!errorId) return;
    const ids = (input.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) {
      input.setAttribute("aria-describedby", ids.join(" "));
    } else {
      input.removeAttribute("aria-describedby");
    }
  };

  const validateEmailValue = (value) => EMAIL_RE.test(value.trim());

  if (newsletterForm && newsletterEmail) {
    let hasInteracted = false;

    const updateEmailValidation = (announceError) => {
      const raw = newsletterEmail.value.trim();
      const valid = raw.length > 0 && validateEmailValue(raw);

      if (!valid) {
        newsletterEmail.setCustomValidity("Enter an email address in the format you@example.com.");
      } else {
        newsletterEmail.setCustomValidity("");
      }

      const showError = hasInteracted && !valid;
      newsletterEmail.classList.toggle("is-invalid", showError);
      newsletterEmail.setAttribute("aria-invalid", showError ? "true" : "false");
      linkError(newsletterEmail, showError);

      if (showError && announceError) {
        announce("Error: Enter an email address in the format you@example.com.");
      }
      return valid;
    };

    newsletterEmail.addEventListener("blur", () => {
      if (newsletterEmail.value.trim().length > 0 || hasInteracted) {
        hasInteracted = true;
        updateEmailValidation(true);
      }
    });

    newsletterEmail.addEventListener("input", () => {
      if (hasInteracted) {
        updateEmailValidation(false);
      } else {
        newsletterEmail.setCustomValidity("");
      }
    });

    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      hasInteracted = true;

      const isValid = updateEmailValidation(false);
      if (!isValid) {
        newsletterEmail.focus();
        announce("Error: Enter an email address in the format you@example.com.");
        return;
      }

      const submittedEmail = newsletterEmail.value.trim();
      if (newsletterConfirmedEmail) {
        newsletterConfirmedEmail.textContent = submittedEmail;
      }
      newsletterForm.hidden = true;
      if (newsletterSuccess) {
        newsletterSuccess.hidden = false;
      }
      const message = "Subscribed " + submittedEmail + " to the 5-minute briefing.";
      showToast("Subscribed to Signal Ledger.");
      announce(message);
    });

    if (newsletterReset) {
      newsletterReset.addEventListener("click", () => {
        hasInteracted = false;
        newsletterForm.reset();
        newsletterEmail.setCustomValidity("");
        newsletterEmail.classList.remove("is-invalid");
        newsletterEmail.setAttribute("aria-invalid", "false");
        linkError(newsletterEmail, false);
        if (newsletterSuccess) {
          newsletterSuccess.hidden = true;
        }
        newsletterForm.hidden = false;
        newsletterEmail.focus();
      });
    }
  }
})();
