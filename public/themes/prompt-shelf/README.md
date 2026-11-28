# Prompt Shelf

A self-contained static app-shell directory theme for organizing short, reusable coding-agent prompts and session rules. All starter rules, prompt cards, notes, and guide panels are original placeholder content ready to replace with your own library.

## Files

- `index.html` — semantic app-shell markup containing the desktop left sidebar, collapsible mobile top bar and drawer, starter rules card, filterable prompt directory, grouped "Find by need" shelves, and native `<dialog>` modals.
- `style.css` — quiet light-mode design system with off-white canvas, white cards, soft gray borders, ink-black typography, one restrained slate-blue accent, responsive breakpoints, and zero external fonts or assets.
- `script.js` — placeholder prompt data (`STARTER_RULES`, `TOPICS`, `AGENT_FILTERS`, `TIPS`, `INFO_PAGES`), live search, topic/agent filters, sort tabs, `localStorage` save persistence, modal controls, and clipboard copy with textarea fallback.
- `img/preview.png` — rendered desktop preview screenshot used by the themes portfolio.
- `theme.json` — metadata consumed by the registry builder.

## Replacing Placeholder Data

All editable content lives near the top of `script.js`:

- `STARTER_RULES`: multi-line string displayed in the copyable starter rules block at the top of the main column.
- `TOPICS`: ordered array of topic definitions (`id` and `description`) that drive the sidebar topic counts and the "Find by need" grouped sections.
- `AGENT_FILTERS`: array of agent-fit filter labels rendered as pill buttons above the prompt grid (keep `"All agents"` first).
- `TIPS`: array of prompt entries. Each entry uses these fields:
  - `id`: unique kebab-case identifier used for modal opening and `localStorage` saved bookmarks.
  - `title`: problem-oriented heading displayed on the card and modal.
  - `topic`: matches one of the `TOPICS` `id` values (`Codebase`, `Review`, `Design`, `Long runs`, `Launch`, `Writing`).
  - `agent`: matches one of the `AGENT_FILTERS` values.
  - `date`: ISO date string (`YYYY-MM-DD`) used for the "Newest" sort order.
  - `saves`: starting integer save count used for the "Most saved" sort order.
  - `prompt`: full reusable prompt text shown in the monospace preview block and copied to the clipboard.
  - `why`: short explanation shown inside the prompt detail modal.
  - `when`: brief usage context shown inside the prompt detail modal.
- `INFO_PAGES`: placeholder copy for the sidebar Setup guides, About dialog, and Pricing dialog.

Keep each tip `id` stable once published so saved entries stored under `STORAGE_KEY` in `localStorage` remain matched across visits.
