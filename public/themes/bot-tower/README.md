# Bot Tower

An original, self-contained trading bot directory theme organized as a twelve-floor architectural tower. Built with plain HTML, CSS, inline SVG artwork, and vanilla JavaScript with zero external dependencies or remote assets.

## Files

- `index.html` — semantic page structure including the top brand bar, placeholder navigation links, synced header search, hero summary strip, "Take the lift" floor panel, sticky multi-filter bar, floor-grouped directory container, plain-text manifest section, footer disclaimer, and native `<dialog>` desk sheet.
- `style.css` — warm off-white canvas (`#f6f7f4`), deep green-ink typography, crisp white cards with thin borders, single architectural pine-green accent, four muted operating-mode badge palettes, system sans and monospace font stacks, responsive breakpoints, and top-layer modal scroll containment.
- `script.js` — 12 floor definitions (`FLOORS`, numbered `12` down to `01`), 48 fictional trading bot records (`BOTS`), inline SVG motif generator, computed hero counters, lift scroll-and-highlight navigation, combined search/floor/mode/saved filtering, three-way sorting (`floor`, `name`, `mode`), `localStorage` bookmark persistence, native modal handling, and clipboard copy feedback for the plain-text directory list.
- `img/preview.png` — rendered desktop preview image for the theme registry.
- `theme.json` — static metadata entry consumed by the theme registry.

## Key Features

- **Take the Lift Panel**: Vertical lobby panel listing floors `12` down to `01` with live car readout and per-floor bot counts. Selecting any floor jumps smoothly to its section and highlights the floorplate.
- **Combined Sticky Filtering & Sorting**: Floor chips, operating-mode chips (`Research only`, `Paper trading`, `You approve`, `Trades on its own`), bidirectional synced search inputs, a `Saved only` toggle backed by `localStorage`, and sorting by floor, name, or mode.
- **Desk Detail Dialog**: Every card includes a `See its desk` button opening a keyboard-accessible native `<dialog>` showing the bot's inline emblem, floor plate, mode badge, covered markets, desk notes paragraph, a `What it never does` guardrail, and a synced save toggle.
- **Plain-Text Manifest**: Near the end of the page, all 48 fictional entries render as a clean `Name — Description` list paired with a one-click copy button and live-region confirmation.

## Reusing and Customizing

All editable directory data is defined near the top of `script.js`:

- `FLOORS`: ordered list of floors with `number`, `code`, `name`, and `intro`.
- `BOTS`: array of directory entries with `id`, `floor`, `name`, `summary`, `mode`, `markets`, `deskNotes`, `neverDoes`, and `motif`.
- `MODES`: operating-mode labels, CSS slug classes, and sort order.
- `STORAGE_KEY`: browser `localStorage` key (`bot-tower-saved-v1`) used to persist saved desks.

Visual design tokens live inside `:root` at the top of `style.css`. Adjust `--bg`, `--ink`, `--accent`, or the four `--mode-*` palettes to re-theme the directory without modifying layout rules.
