(function () {
  "use strict";

  const STORAGE_KEY = "guide-101-saved-v1";

  const LEVELS = {
    1: { label: "Beginner", chipClass: "chip--beginner", dark: false },
    2: { label: "Intermediate", chipClass: "chip--intermediate", dark: false },
    3: { label: "Advanced", chipClass: "chip--advanced", dark: false },
    4: { label: "Expert", chipClass: "chip--expert", dark: true },
  };

  const GUIDES = [
    /* Level 1 — Beginner */
    {
      id: "start-here",
      level: 1,
      title: "Start with a mental model",
      description: "See what an assistant handles effortlessly and where your judgment stays essential.",
      minutes: 5,
      summary:
        "Treat an AI assistant like a sharp collaborator who reads fast but lacks your private context. Setting clear expectations on day one prevents frustration and turns vague chats into reliable work.",
      steps: [
        "Pick one low-stakes task from today—like summarizing meeting notes—instead of testing with trivia.",
        "State your goal, your audience, and what a good finished draft looks like in two plain sentences.",
        "Review the first output as a rough draft and ask for one focused revision rather than starting over.",
      ],
    },
    {
      id: "first-prompts",
      level: 1,
      title: "Write a useful request",
      description: "Turn a one-line question into a structured ask that lands close on the first try.",
      minutes: 6,
      summary:
        "Most underwhelming replies come from missing context, not missing magic phrases. A compact three-part prompt—role, material, and output format—consistently produces clean results.",
      steps: [
        "Open with the job to be done, such as drafting an email, outlining a plan, or comparing two options.",
        "Paste the raw facts, dates, or constraints directly into the message so nothing has to be guessed.",
        "Specify the exact shape you want back, such as five bullet points under 120 words.",
      ],
    },
    {
      id: "account-basics",
      level: 1,
      title: "Set up profile defaults",
      description: "Configure baseline preferences, history controls, and custom notes before diving in.",
      minutes: 5,
      summary:
        "Spending five minutes in settings saves hours of repeating who you are, how you write, and what formatting you prefer across every new conversation.",
      steps: [
        "Add a brief profile note listing your role, typical readers, and preference for concise answers.",
        "Check your chat history and training controls so you know how conversations are stored.",
        "Test one fresh thread to verify your default tone carries over cleanly without extra reminders.",
      ],
    },
    {
      id: "better-questions",
      level: 1,
      title: "Ask sharper follow-ups",
      description: "Steer an average answer into a strong one through two or three targeted turns.",
      minutes: 7,
      summary:
        "The real strength of conversational tools happens after the first reply. Learning how to critique specific parts lets you refine ideas quickly without rewriting from scratch.",
      steps: [
        "Point to the exact paragraph or assumption that missed the mark instead of saying 'try again'.",
        "Ask the assistant to list three gaps or blind spots in its own draft before you edit.",
        "Request two contrasting alternatives—one direct and one exploratory—so you can pick the better path.",
      ],
    },
    {
      id: "everyday-tasks",
      level: 1,
      title: "Hand off daily chores",
      description: "Clear routine friction like agenda prep, trip packing lists, and quick message rewrites.",
      minutes: 6,
      summary:
        "Everyday admin is the easiest place to build steady habits. Offloading repetitive formatting and planning frees mental energy for work that actually requires your focus.",
      steps: [
        "Jot down three tiny tasks you dread each week, such as turning voice notes into action items.",
        "Keep a simple scratchpad of prompts that worked well so you can reuse them in seconds.",
        "Measure the habit by friction removed: if a task takes less time to do by hand, keep it by hand.",
      ],
    },
    {
      id: "workspace-setup",
      level: 1,
      title: "Organize threads and notes",
      description: "Keep long-running projects tidy with clear thread titles and pinned context packets.",
      minutes: 8,
      summary:
        "Unorganized chat histories quickly turn into junk drawers. A lightweight folder and naming convention keeps reference facts easy to find and stops old topics from bleeding together.",
      steps: [
        "Start a fresh thread whenever the goal changes so unrelated context never muddles new replies.",
        "Maintain a short plain-text brief for each ongoing project that you can paste or attach anytime.",
        "Rename useful threads with a project prefix and archive one-off experiments at the end of the week.",
      ],
    },

    /* Level 2 — Intermediate */
    {
      id: "shorter-answers",
      level: 2,
      title: "Trim long replies",
      description: "Replace padded intros and filler summaries with crisp, scannable responses.",
      minutes: 6,
      summary:
        "Assistants tend to over-explain unless you set clear length boundaries. Explicit word budgets and structural cues keep answers tight and immediately usable.",
      steps: [
        "Add a hard cap such as 'answer in 4 bullets, max 15 words each, no intro or wrap-up'.",
        "Ask for conclusions first and supporting detail only when you follow up with 'expand point 2'.",
        "Save a one-line brevity instruction in your default preferences so you do not repeat it daily.",
      ],
    },
    {
      id: "privacy-basics",
      level: 2,
      title: "Know what to share",
      description: "Use simple redaction habits to protect client records, credentials, and private data.",
      minutes: 7,
      summary:
        "Good privacy hygiene lets you work quickly with confidence. Swapping real identifiers for neutral placeholders preserves full usefulness while keeping sensitive information out of chat logs.",
      steps: [
        "Never paste passwords, API keys, government IDs, or private customer records into a prompt.",
        "Replace real company names and dollar figures with consistent placeholders like 'Client A' and '$100k'.",
        "Confirm whether your workspace uses a team plan with retention rules before uploading internal files.",
      ],
    },
    {
      id: "tone-fixes",
      level: 2,
      title: "Steer cadence",
      description: "Shift writing from stiff corporate boilerplate toward natural, human phrasing.",
      minutes: 8,
      summary:
        "Generic labels like 'professional' or 'friendly' often produce stilted prose. Concrete rhythm rules and real examples guide tone far more accurately.",
      steps: [
        "Describe the reader and relationship, such as 'a busy teammate I have worked with for two years'.",
        "Ban specific habits you dislike—like throat-clearing openings, hype adjectives, or forced enthusiasm.",
        "Paste two short paragraphs you actually wrote and ask the draft to mirror their sentence length.",
      ],
    },
    {
      id: "design-briefs",
      level: 2,
      title: "Turn ideas into specs",
      description: "Translate scattered product notes into clear page layouts, hierarchy, and copy blocks.",
      minutes: 9,
      summary:
        "Before opening a design tool, an assistant can help pressure-test information hierarchy, missing states, and microcopy so every screen starts with solid structure.",
      steps: [
        "List the single primary action the viewer should take and the three questions they need answered first.",
        "Ask for a section-by-section wireframe outline with real placeholder headlines instead of lorem ipsum.",
        "Request an edge-case checklist covering empty states, long titles, and narrow mobile widths.",
      ],
    },
    {
      id: "reusable-skills",
      level: 2,
      title: "Reusable checklists",
      description: "Package your best multi-step prompts into portable instructions you can run anytime.",
      minutes: 10,
      summary:
        "Whenever you refine a workflow three times, turn it into a reusable playbook. Clear inputs, step order, and quality checks make recurring tasks predictable.",
      steps: [
        "Write down the exact inputs the playbook expects, such as raw notes, target length, and audience.",
        "Break the procedure into numbered stages with a short rule for what to verify at each step.",
        "Store the playbook in a versioned note and tighten one weak line every time you spot a recurring slip.",
      ],
    },
    {
      id: "model-choices",
      level: 2,
      title: "Match model to job",
      description: "Pick lightweight models for quick edits and deeper reasoning models for gnarly trade-offs.",
      minutes: 8,
      summary:
        "Not every question needs maximum compute. Choosing the right tier keeps simple tasks snappy while reserving slower, deeper thinking for architecture, logic, and multi-constraint planning.",
      steps: [
        "Use a fast model for reformatting tables, cleaning transcripts, and quick brainstorming passes.",
        "Switch to a deeper reasoning model when a task involves competing constraints or multi-step math.",
        "Run the same tricky prompt on two tiers once a month so your intuition stays calibrated.",
      ],
    },

    /* Level 3 — Advanced */
    {
      id: "voice-matching",
      level: 3,
      title: "Teach your house style",
      description: "Distill a handful of strong writing samples into a repeatable editorial style guide.",
      minutes: 9,
      summary:
        "Voice matching works best when you extract explicit patterns rather than pasting a single essay. Combining a brief style rubric with three contrasting samples yields remarkably steady drafts.",
      steps: [
        "Gather three pieces you are proud of—an email, a memo, and a public post—and strip out private details.",
        "Ask the assistant to analyze sentence cadence, word choices, transitions, and openings into a 10-line guide.",
        "Attach that short guide to future writing sessions and trim any rule that starts sounding overstated.",
      ],
    },
    {
      id: "usage-limits",
      level: 3,
      title: "Pace long sessions",
      description: "Keep context windows crisp, trim dead weight, and avoid mid-project slowdowns.",
      minutes: 7,
      summary:
        "Huge threads burn through quotas faster and quietly degrade answer focus. Periodic handoff summaries keep every session lean, accurate, and well inside daily usage caps.",
      steps: [
        "Batch small related edits into a single structured prompt instead of sending ten tiny follow-ups.",
        "When a thread passes twenty turns, ask for a compact 'state of play' handoff block.",
        "Paste that handoff into a fresh conversation so only verified decisions move forward.",
      ],
    },
    {
      id: "dashboards",
      level: 3,
      title: "Quick tables and views",
      description: "Turn messy CSV exports and weekly updates into clean summaries and decision matrices.",
      minutes: 10,
      summary:
        "You do not need a full analytics pipeline to spot trends in a small dataset. Structured prompts can normalize columns, flag outliers, and format executive-ready views in minutes.",
      steps: [
        "Paste a clean sample of headers and twenty rows first so you can verify column definitions.",
        "Specify the exact metrics, groupings, and sorting order you want highlighted in the output table.",
        "Cross-check three computed totals manually before sharing any summary with stakeholders.",
      ],
    },
    {
      id: "generic-writing-checks",
      level: 3,
      title: "Remove flat AI phrasing",
      description: "Run an editorial pass that catches clichés, hollow transitions, and padded symmetry.",
      minutes: 8,
      summary:
        "Readers recognize synthetic prose instantly—balanced triads, dramatic colons, and vague claims without specifics. A dedicated de-fluff pass restores concrete detail and rhythm.",
      steps: [
        "Highlight every sentence that makes a broad claim without naming a real number, example, or owner.",
        "Ask for a critique listing overused transitions, hedged verbs, and repetitive paragraph openings.",
        "Read the final version aloud once; any phrase you would never say at a table gets rewritten.",
      ],
    },
    {
      id: "app-connections",
      level: 3,
      title: "Link tools safely",
      description: "Grant scoped read access to everyday tools while keeping write actions under approval.",
      minutes: 11,
      summary:
        "Connected tools eliminate copy-paste drudgery, especially for weekly digests and doc lookup. Starting with read-only permissions lets you verify accuracy before enabling automated edits.",
      steps: [
        "Connect one low-risk read source first—such as a reference folder or project calendar.",
        "Keep write, send, and delete actions gated behind manual confirmation until workflows are proven.",
        "Audit connected integrations quarterly and revoke any tool you no longer actively use.",
      ],
    },
    {
      id: "switching-assistants",
      level: 3,
      title: "Move between tools",
      description: "Keep your playbooks portable so you are never locked into a single provider.",
      minutes: 9,
      summary:
        "Platforms evolve quickly, but well-written instructions and plain-text project briefs travel anywhere. Storing your core knowledge outside chat history makes switching painless.",
      steps: [
        "Keep your style guides, templates, and reference packets as plain Markdown files in your own folder.",
        "Write prompts in clear everyday language instead of relying on vendor-specific shorthand.",
        "Test new tools against a fixed three-task benchmark from your real workload before migrating.",
      ],
    },

    /* Level 4 — Expert */
    {
      id: "coding-without-code",
      level: 4,
      title: "Prototype in plain words",
      description: "Describe behavior, test edge cases, and ship small single-file utilities step by step.",
      minutes: 11,
      summary:
        "You can build practical calculators, formatters, and interactive mockups without writing syntax by hand—provided you specify inputs, outputs, and small testable milestones.",
      steps: [
        "Write a five-line spec describing who uses the tool, what they type in, and what appears on screen.",
        "Build one working slice first—such as a single HTML file—before asking for styling or extra options.",
        "Test with messy real inputs and paste exact error messages back so fixes stay surgical.",
      ],
    },
    {
      id: "work-guardrails",
      level: 4,
      title: "Set review rules",
      description: "Define data tiers, human sign-off gates, and shared examples so adoption stays safe.",
      minutes: 10,
      summary:
        "Teams stumble when policies are either vague bans or total free-for-alls. A concise one-page guardrail sheet clarifies green, yellow, and red use cases in plain language.",
      steps: [
        "Classify company data into three clear tiers: public, internal-redacted, and strictly restricted.",
        "Assign human verification standards for external-facing copy, code changes, and financial figures.",
        "Publish five approved real examples from teammates so good habits spread faster than warnings.",
      ],
    },
    {
      id: "legal-drafts",
      level: 4,
      title: "Drafts for counsel",
      description: "Organize commercial terms, redline questions, and issue lists before legal review.",
      minutes: 12,
      summary:
        "An assistant is not a lawyer, but it excels at organizing business terms, spotting ambiguous definitions, and preparing crisp issue tables that make legal review faster and less expensive.",
      steps: [
        "Summarize the commercial deal terms—scope, timeline, payment, and termination—in plain bullet form.",
        "Ask for a clause-by-clause checklist of open questions and missing definitions to flag for counsel.",
        "Treat every generated draft as a working brief and route final wording through qualified legal review.",
      ],
    },
    {
      id: "money-reviews",
      level: 4,
      title: "Audit budgets and spend",
      description: "Categorize expenses, surface quiet subscription creep, and model simple scenarios.",
      minutes: 9,
      summary:
        "Exporting three months of anonymized transactions into a structured review reveals forgotten renewals and category drift far quicker than squinting at raw spreadsheets.",
      steps: [
        "Strip account numbers and export a clean CSV with date, merchant label, and amount only.",
        "Ask for grouping by recurring vendor, month-over-month jumps, and duplicate tool categories.",
        "Verify every total back against your original spreadsheet before acting on a forecast.",
      ],
    },
    {
      id: "research-workflows",
      level: 4,
      title: "Synthesize sources",
      description: "Combine multi-document reading, quoted evidence, and counter-arguments without drift.",
      minutes: 11,
      summary:
        "Serious research demands traceability. Forcing every claim to cite an exact excerpt from your supplied documents prevents subtle invention and makes fact-checking effortless.",
      steps: [
        "Supply the source notes or excerpts directly and instruct the assistant to label each claim with its source.",
        "Ask for a separate 'uncertain or unsupported' list so gaps stand out instead of getting smoothed over.",
        "Run a final devil's-advocate pass to surface the strongest counter-evidence before you conclude.",
      ],
    },
    {
      id: "automation-playbooks",
      level: 4,
      title: "Chain repeatable steps",
      description: "Design reliable multi-stage pipelines with clear schemas, checkpoints, and fallbacks.",
      minutes: 12,
      summary:
        "Reliable automation avoids asking one giant prompt to do everything. Breaking a workflow into narrow stages with explicit handoff formats makes failures easy to spot and fix.",
      steps: [
        "Map the workflow into discrete stages—extract, classify, transform, verify—each with a single job.",
        "Define a strict output template between stages and add an explicit 'needs human review' fallback.",
        "Run ten historical examples through the chain and log error rates before scheduling it automatically.",
      ],
    },
  ];

  const guideMap = new Map(GUIDES.map((guide) => [guide.id, guide]));

  function loadSavedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      return new Set(parsed.filter((id) => typeof id === "string" && guideMap.has(id)));
    } catch {
      return new Set();
    }
  }

  function persistSavedIds(savedSet) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...savedSet]));
    } catch {
      /* Ignore storage quota or private-mode restrictions */
    }
  }

  const savedIds = loadSavedIds();
  let activeGuideId = null;

  const arrowTemplate = document.getElementById("card-arrow-template");

  function createArrowIcon() {
    return arrowTemplate.content.cloneNode(true);
  }

  function createChip(text, modifierClass) {
    const span = document.createElement("span");
    span.className = `chip ${modifierClass}`;
    span.textContent = text;
    return span;
  }

  function minutesChipClass(minutes) {
    return minutes <= 7 ? "chip--short" : "chip--medium";
  }

  function renderGrids() {
    const grids = document.querySelectorAll(".guide-grid[data-level]");
    grids.forEach((grid) => {
      const levelNum = Number(grid.dataset.level);
      const levelMeta = LEVELS[levelNum];
      if (!levelMeta) return;

      const fragment = document.createDocumentFragment();
      const levelGuides = GUIDES.filter((guide) => guide.level === levelNum);

      levelGuides.forEach((guide) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = levelMeta.dark ? "guide-card guide-card--dark" : "guide-card";
        button.dataset.guideId = guide.id;

        const arrowWrap = document.createElement("span");
        arrowWrap.className = "guide-card-arrow";
        arrowWrap.setAttribute("aria-hidden", "true");
        arrowWrap.appendChild(createArrowIcon());

        const copy = document.createElement("div");
        copy.className = "guide-card-copy";

        const title = document.createElement("h3");
        title.className = "guide-card-title";
        title.textContent = guide.title;

        const desc = document.createElement("p");
        desc.className = "guide-card-desc";
        desc.textContent = guide.description;

        copy.append(title, desc);

        const chips = document.createElement("div");
        chips.className = "guide-card-chips";
        chips.append(
          createChip(levelMeta.label, levelMeta.chipClass),
          createChip(`${guide.minutes} minutes`, minutesChipClass(guide.minutes))
        );

        button.append(arrowWrap, copy, chips);
        button.addEventListener("click", () => openGuideDialog(guide.id));
        fragment.appendChild(button);
      });

      grid.replaceChildren(fragment);
    });
  }

  /* Dialog Management */
  const dialog = document.getElementById("guide-dialog");
  const dialogChips = document.getElementById("dialog-chips");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogSummary = document.getElementById("dialog-summary");
  const dialogSteps = document.getElementById("dialog-steps");
  const dialogCloseBtn = document.getElementById("dialog-close");
  const dialogSaveBtn = document.getElementById("dialog-save-btn");
  const dialogSaveLabel = document.getElementById("dialog-save-label");

  function syncSaveButton() {
    if (!activeGuideId) return;
    const isSaved = savedIds.has(activeGuideId);
    dialogSaveBtn.setAttribute("aria-pressed", String(isSaved));
    dialogSaveLabel.textContent = isSaved ? "Saved" : "Save guide";
  }

  function openGuideDialog(guideId) {
    const guide = guideMap.get(guideId);
    if (!guide || !dialog) return;

    const levelMeta = LEVELS[guide.level];
    activeGuideId = guide.id;

    dialogChips.replaceChildren(
      createChip(levelMeta.label, levelMeta.chipClass),
      createChip(`${guide.minutes} minutes`, minutesChipClass(guide.minutes))
    );

    dialogTitle.textContent = guide.title;
    dialogSummary.textContent = guide.summary;

    const stepsFragment = document.createDocumentFragment();
    guide.steps.forEach((stepText, index) => {
      const li = document.createElement("li");
      li.className = "dialog-step-item";

      const badge = document.createElement("span");
      badge.className = "dialog-step-num";
      badge.setAttribute("aria-hidden", "true");
      badge.textContent = String(index + 1);

      const text = document.createElement("p");
      text.className = "dialog-step-text";
      text.textContent = stepText;

      li.append(badge, text);
      stepsFragment.appendChild(li);
    });
    dialogSteps.replaceChildren(stepsFragment);

    syncSaveButton();

    if (!dialog.open) {
      dialog.showModal();
    }
    dialog.scrollTop = 0;
  }

  if (dialogCloseBtn && dialog) {
    dialogCloseBtn.addEventListener("click", () => {
      dialog.close();
    });
  }

  if (dialogSaveBtn) {
    dialogSaveBtn.addEventListener("click", () => {
      if (!activeGuideId) return;
      if (savedIds.has(activeGuideId)) {
        savedIds.delete(activeGuideId);
      } else {
        savedIds.add(activeGuideId);
      }
      persistSavedIds(savedIds);
      syncSaveButton();
    });
  }

  if (dialog) {
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });

    /* Light-dismiss fallback for browsers without native closedby support */
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (event) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (event) => {
        pressedOutside = isOutside(event);
      });
      dialog.addEventListener("pointerup", (event) => {
        if (pressedOutside && isOutside(event)) {
          dialog.close();
        }
        pressedOutside = false;
      });
    }
  }

  /* Fixed Top Bar Visibility After Scrolling Past Hero */
  function initStickyBar() {
    const hero = document.getElementById("hero");
    const stickyBar = document.getElementById("sticky-bar");
    const stickyWordmark = document.getElementById("sticky-wordmark");
    if (!hero || !stickyBar || !stickyWordmark) return;

    function setStickyVisible(visible) {
      stickyBar.classList.toggle("is-visible", visible);
      stickyBar.setAttribute("aria-hidden", String(!visible));
      stickyWordmark.tabIndex = visible ? 0 : -1;
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          const scrolledPast = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
          setStickyVisible(scrolledPast);
        },
        { threshold: 0 }
      );
      observer.observe(hero);
    } else {
      const onScroll = () => {
        const rect = hero.getBoundingClientRect();
        setStickyVisible(rect.bottom <= 0);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  renderGrids();
  initStickyBar();
})();
