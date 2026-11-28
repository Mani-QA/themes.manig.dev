(() => {
  const REGISTRY_URL = "./themes.json";

  const elements = {
    form: document.getElementById("filter-form"),
    search: document.getElementById("theme-search"),
    category: document.getElementById("theme-category"),
    resultCount: document.getElementById("result-count"),
    resetInline: document.getElementById("reset-filters-inline"),
    grid: document.getElementById("theme-grid"),
    emptyState: document.getElementById("empty-state"),
    emptyHeading: document.getElementById("empty-heading"),
    emptyMessage: document.getElementById("empty-message"),
    emptyReset: document.getElementById("empty-reset"),
  };

  let allThemes = [];

  function normalizeText(value) {
    return String(value || "").trim().toLowerCase();
  }

  function formatFolderPath(theme) {
    const clean = String(theme.path || `themes/${theme.slug}/`).replace(/^\/+/, "");
    return `public/${clean}`;
  }

  function resolveRelativeHref(rawPath) {
    const clean = String(rawPath || "").replace(/^\/+/, "");
    return `./${clean}`;
  }

  function createMetaRow(label, contentNode) {
    const row = document.createElement("div");
    row.className = "meta-row";

    const dt = document.createElement("dt");
    dt.textContent = label;

    const dd = document.createElement("dd");
    dd.append(contentNode);

    row.append(dt, dd);
    return row;
  }

  function buildThemeCard(theme, isSolo) {
    const article = document.createElement("article");
    article.className = isSolo ? "theme-card is-solo" : "theme-card";

    const themeHref = resolveRelativeHref(theme.path);
    const previewSrc = resolveRelativeHref(theme.preview);

    // Region 1: Media (direct child <img>)
    const img = document.createElement("img");
    img.className = "theme-preview";
    img.src = previewSrc;
    img.alt = `${theme.name} theme preview`;
    img.width = 1280;
    img.height = 800;
    img.decoding = "async";
    img.addEventListener("error", () => {
      const fallback = document.createElement("div");
      fallback.className = "theme-preview-fallback";
      fallback.textContent = `Preview pending (${theme.preview})`;
      img.replaceWith(fallback);
    }, { once: true });

    // Region 2: Header
    const header = document.createElement("header");
    const categoryEl = document.createElement("p");
    categoryEl.className = "theme-category";
    categoryEl.textContent = theme.category;

    const titleEl = document.createElement("h2");
    titleEl.className = "theme-title";

    const titleLink = document.createElement("a");
    titleLink.className = "card-link";
    titleLink.href = themeHref;
    titleLink.textContent = theme.name;

    titleEl.append(titleLink);
    header.append(categoryEl, titleEl);

    // Region 3: Content
    const details = document.createElement("div");
    details.className = "theme-details";

    const desc = document.createElement("p");
    desc.className = "theme-description";
    desc.textContent = theme.description;

    const metaList = document.createElement("dl");
    metaList.className = "theme-meta";

    const tagsText = document.createTextNode(
      Array.isArray(theme.tags) ? theme.tags.join(", ") : ""
    );
    metaList.append(createMetaRow("Tags", tagsText));

    const folderCode = document.createElement("code");
    folderCode.className = "theme-folder";
    folderCode.textContent = formatFolderPath(theme);
    metaList.append(createMetaRow("Folder", folderCode));

    details.append(desc, metaList);

    // Region 4: Footer
    const footer = document.createElement("footer");

    const openLink = document.createElement("a");
    openLink.className = "open-link";
    openLink.href = themeHref;
    openLink.append(document.createTextNode("Open theme"));

    const srLabel = document.createElement("span");
    srLabel.className = "sr-only";
    srLabel.textContent = ` — ${theme.name}`;
    openLink.append(srLabel);

    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    openLink.append(arrow);

    footer.append(openLink);

    if (theme.createdAt) {
      const dateEl = document.createElement("span");
      dateEl.className = "theme-date";
      dateEl.textContent = theme.createdAt;
      footer.append(dateEl);
    }

    article.append(img, header, details, footer);
    return article;
  }

  function populateCategories(themes) {
    const categories = [...new Set(themes.map((t) => t.category).filter(Boolean))].sort((a, b) =>
      a.localeCompare(b)
    );

    elements.category.innerHTML = "";
    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = "All categories";
    elements.category.append(allOpt);

    for (const cat of categories) {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      elements.category.append(opt);
    }
  }

  function filterThemes() {
    const query = normalizeText(elements.search.value);
    const selectedCategory = elements.category.value;

    const filtered = allThemes.filter((theme) => {
      if (selectedCategory !== "all" && theme.category !== selectedCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      const haystack = [
        theme.name,
        theme.description,
        theme.category,
        theme.slug,
        theme.path,
        ...(Array.isArray(theme.tags) ? theme.tags : []),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    const isFiltered = query !== "" || selectedCategory !== "all";
    elements.resetInline.hidden = !isFiltered;

    const total = allThemes.length;
    const shown = filtered.length;
    const noun = total === 1 ? "theme" : "themes";
    elements.resultCount.textContent = isFiltered
      ? `Showing ${shown} of ${total} ${noun}`
      : `${total} ${noun} available`;

    elements.grid.innerHTML = "";
    elements.grid.classList.toggle("has-multiple", shown > 1);

    if (shown === 0) {
      elements.grid.hidden = true;
      elements.emptyState.hidden = false;
      elements.emptyHeading.textContent =
        total === 0 ? "No themes registered yet" : "No matching themes";
      elements.emptyMessage.textContent =
        total === 0
          ? "Add a theme folder under public/themes/ and run node scripts/build-registry.mjs to populate the catalogue."
          : "Nothing in the collection matches your current search or category filter. Try broader terms or reset the filters.";
      elements.emptyReset.hidden = total === 0;
      return;
    }

    elements.emptyState.hidden = true;
    elements.grid.hidden = false;

    const fragment = document.createDocumentFragment();
    const isSolo = shown === 1;
    for (const theme of filtered) {
      fragment.append(buildThemeCard(theme, isSolo));
    }
    elements.grid.append(fragment);
  }

  function resetFilters() {
    elements.search.value = "";
    elements.category.value = "all";
    filterThemes();
    elements.search.focus();
  }

  async function init() {
    elements.form.addEventListener("submit", (event) => {
      event.preventDefault();
      filterThemes();
    });

    elements.search.addEventListener("input", filterThemes);
    elements.category.addEventListener("change", filterThemes);
    elements.resetInline.addEventListener("click", resetFilters);
    elements.emptyReset.addEventListener("click", resetFilters);

    try {
      const response = await fetch(REGISTRY_URL, { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      allThemes = Array.isArray(data) ? data : Array.isArray(data.themes) ? data.themes : [];
      populateCategories(allThemes);
      filterThemes();
    } catch (error) {
      elements.resultCount.textContent = "Could not load theme registry.";
      elements.grid.hidden = true;
      elements.emptyState.hidden = false;
      elements.emptyHeading.textContent = "Unable to load themes.json";
      elements.emptyMessage.textContent =
        "Serve the public directory over HTTP and ensure public/themes.json has been generated with node scripts/build-registry.mjs.";
      elements.emptyReset.hidden = true;
      console.error("Failed to load themes registry:", error);
    }
  }

  init();
})();
