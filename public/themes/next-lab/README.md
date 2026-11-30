# Next Lab

Next Lab is an original, self-contained editorial research studio and portfolio theme built with plain HTML, CSS, inline SVG artwork, and vanilla JavaScript. It pairs a calm warm-stone canvas (`#f4f4f1`) and pastel sky gradients with Georgia serif prose and tight system sans headings, requiring zero external fonts, images, or remote requests.

## Files

- `index.html` — semantic shell with transparent-over-hero header, orbit SVG logo mark, primary navigation, dark theme toggle button, footer disclaimer, and a native `<dialog>` reader modal.
- `style.css` — light and dark CSS custom property themes, full-width layered CSS gradient sky hero, 3-column masonry post layout, tall pastel gradient project cards, narrow editorial prose column, tabular numeral utilities, `@media (hover: hover)` scoped pointer hover states, visible `:focus-visible` outlines, and `prefers-reduced-motion` support.
- `script.js` — hash router across five views (`#/`, `#/projects`, `#/project/<slug>`, `#/people`, `#/research`), original invented dataset of 6 projects, 8 posts, 8 people, and 4 link notes, stage filtering, live title/author search, person-to-research filtering, clipboard share link copying, and `localStorage` theme persistence under `next-lab-theme-v1`.
- `img/preview.png` — rendered desktop preview screenshot for the theme registry.
- `theme.json` — static metadata entry read by the theme registry.
- `DESIGN.md` — structured design token specification and usage guidelines.

## Views and Features

- **Home (`#/`)**: Full-bleed pastel sky gradient hero with transparent overlay header and `"Meet the team"` link, 6-card masonry `"Posts"` grid with `"All posts →"`, and 4-card `"Links and little ideas"` strip.
- **Projects (`#/projects`)**: Bold `"Projects"` heading, interactive stage filter (`All`, `Prototype`, `Product`), `"Active"` section bar with live project count, and tall pastel gradient cards (`sky`, `mint`, `green`, `coral`, `lavender`, `amber`) with stage labels, dates, round badges, and initial avatar stacks.
- **Project Detail (`#/project/<slug>`)**: Full-width matching gradient banner strip, `"← Projects"` back link, pill `"Share"` button with clipboard copy confirmation, two-column metadata grid (`Purpose`, `First published`, `Stage`, and clickable `Team` list), narrow-column `19px` serif prose, and a 2-card `"Related projects"` row.
- **People (`#/people`)**: Centered single-column roster of 8 team members with large pastel gradient initial avatars; selecting any person opens `#/research` filtered to their posts.
- **Research & ideas (`#/research`)**: Reuses the 3-column masonry grid with live search filtering by title, summary, or author and removable author filter chips.
- **Dark Mode**: Header moon/sun toggle switches CSS variables immediately and persists the choice in `localStorage` under `next-lab-theme-v1`.

## Reusing and Customizing

All editable studio data lives in four top-level arrays inside `script.js`:

- `PEOPLE`: team entries with `slug`, `name`, `initials`, `role`, and `gradient`.
- `PROJECTS`: project records with `slug`, `name`, `stage`, `date`, `gradient`, `badge`, `summary`, `purpose`, `team`, and three `paragraphs`.
- `POSTS`: article cards with `id`, `date`, `title`, `summary`, `author`, optional `art` scene key, and `body` paragraphs.
- `IDEAS`: four compact notes or internal route links displayed in `"Links and little ideas"`.

Visual tokens are defined in `:root` and `:root[data-theme="dark"]` at the top of `style.css`. Adjust `--bg`, `--surface`, `--text`, `--text-muted`, `--hero-sky`, or the `--grad-*` surface tokens to adapt the palette while preserving contrast and typography. Open `index.html` directly in any modern browser or serve the folder as static files.
