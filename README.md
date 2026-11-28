# themes.manig.dev

Static portfolio and self-contained theme archive served from Cloudflare Workers static assets at `themes.manig.dev`.

## Structure

```text
.
├── public/
│   ├── index.html                  # Portfolio home
│   ├── themes.json                 # Generated theme registry
│   ├── assets/
│   │   ├── portfolio.css           # Portfolio styles
│   │   └── portfolio.js            # Registry loader, search, and category filter
│   └── themes/
│       └── <slug>/                 # Self-contained theme folder
│           ├── index.html
│           ├── style.css
│           ├── script.js
│           ├── theme.json
│           ├── README.md
│           └── img/
│               └── preview.png
├── scripts/
│   └── build-registry.mjs          # Validates theme folders and builds public/themes.json
└── wrangler.jsonc                  # Cloudflare Worker config for themes.manig.dev
```

## Adding a Theme

1. Create a lowercase kebab-case folder at `public/themes/<slug>/`.
2. Add all required self-contained files inside `public/themes/<slug>/`:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
   - `img/preview.png` (and any other local images)
   - `theme.json`
3. Keep all assets local—do not reference external fonts, scripts, images, or CDNs.
4. Populate `theme.json` with all required fields:

```json
{
  "slug": "my-theme-slug",
  "name": "My Theme Name",
  "description": "Concise description of the layout and purpose.",
  "category": "Editorial",
  "tags": ["editorial", "dark mode", "responsive"],
  "preview": "themes/my-theme-slug/img/preview.png",
  "path": "themes/my-theme-slug/",
  "sourceNote": "Original theme or note on placeholder content.",
  "createdAt": "2026-11-28"
}
```

## Rebuilding the Registry

Run the build script whenever you add, remove, or edit any `theme.json`:

```bash
node scripts/build-registry.mjs
```

The script verifies that every directory in `public/themes/` has all required files and metadata fields, then regenerates `public/themes.json`.

## Verifying Locally

1. Rebuild the registry and make sure it exits with status `0`:

   ```bash
   node scripts/build-registry.mjs
   ```

2. Serve `./public` locally (using Python or Node):

   ```bash
   python3 -m http.server 8787 --directory public
   ```

3. Open `http://localhost:8787/` and each theme path (for example `http://localhost:8787/themes/vellum-literary-archive/`) in a browser and check:
   - Zero console or network errors (including preview images).
   - Zero horizontal overflow at `390px` (phone) and `1280px` (desktop).
   - Portfolio search, category filter, and empty state work as expected.
   - Theme-specific interactions (view switching, catalogue filtering, etc.) work cleanly.
4. Confirm no external asset URLs exist under `public/`:

   ```bash
   grep -rnE "https?://" public/
   ```

   Only the canonical site URL (`https://themes.manig.dev/`) in `public/index.html` metadata should appear.

## Commit and Push

```bash
git status
git add .
git commit -m "Add <theme-name> theme and rebuild registry"
git push origin main
```

## Deploy

Deploy the static assets to Cloudflare Workers with Wrangler (requires an authenticated Cloudflare account and `themes.manig.dev` zone configured):

```bash
npx wrangler deploy
```
