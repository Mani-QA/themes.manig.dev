# Ember UGC Kit

An original, self-contained AI UGC video guide theme for the fictional **Ember UGC Kit** (`EMBER`) brand. Built with semantic HTML, CSS custom properties, inline SVG icons, and vanilla JavaScript with zero external dependencies or external links.

## Files

- `index.html` — Single long guide page (`#/`) with header, hero, functional two-step X post link unlock gate, revealed kit content (black copy-all banner, jump-to-section anchor pills, 0:45 placeholder walkthrough player, 5-step build workflow with progress counter and bordered monospace prompt boxes, 20 tap-to-copy hooks across 5 categories, $10 and $20 budget plans), AI disclosure footer, and an accessible `popover="manual"` toast region.
- `style.css` — Monochrome design token system in `:root` (`#ffffff` white page canvas, `#111111` near-black ink and inverse surfaces, `#6b6b6b` muted grey metadata, `#f2f2f2` light-grey rounded unlock and note cards, bordered monospace prompt boxes, pill buttons), responsive mobile-to-desktop layout (`390px` to `1280px+`) with zero horizontal overflow, `:focus-visible` outlines, `@media (hover: hover)` hover scoping, and `prefers-reduced-motion` support.
- `script.js` — Single-route `#/` hash handling, smooth in-page anchor navigation, functional X status link validation (`x.com` or `twitter.com` with `/status/`) and kit reveal, Invoker Commands (`command="--copy"`) with click fallback for prompt boxes, Copy-all prompt bundler, interactive 0:45 walkthrough placeholder player (play/pause, timeline scrub, mute, fullscreen), 5-step completion tracker (`N of 5 steps done`), tap-to-copy hook buttons, and accessible toast announcements via `ariaNotify()` with live-region fallback.
- `img/preview.png` — Rendered `1280x720` desktop hero screenshot for the theme registry.
- `theme.json` — Theme registry metadata.
- `DESIGN.md` — Structured design system tokens and usage specification.

## Sections

1. **Header** — Bold black `EMBER` wordmark top left and bordered `@EmberKit` pill placeholder link top right.
2. **Hero** — Black `FREE` pill beside monospace `Free AI video guide`, large display heading `Free AI UGC Kit`, original guide summary, and muted sub-note.
3. **Unlock Area** — Rounded `#f2f2f2` two-step unlock card: paste any X/Twitter `/status/` link to verify (`Link checked. One step left.`), then enable and click `OPEN THE KIT` to reveal and scroll to the full guide.
4. **Copy the whole kit Banner** — High-contrast black banner with white `Copy all` pill button copying every prompt as one formatted text block and a `SHARE THE KIT ON X` placeholder link.
5. **Jump to a section** — Nine bordered anchor pills (`Video`, `Step 1` through `Step 5`, `Hooks`, `$10 plan`, `$20 plan`).
6. **Watch the walkthrough** — Styled 0:45 black placeholder player with play/pause, timeline scrubber, mute, and fullscreen controls plus three numbered workflow bullets.
7. **Make your first video in 5 steps** — Live `0 of 5 steps done` counter and progress bar, five build cards with completion checkboxes and bordered monospace prompt boxes (`Step 1`–`Step 4`), plus the `When free credits run out` note card.
8. **Hook library** — Twenty original tap-to-copy hook buttons grouped evenly across `Skincare`, `Fashion`, `Food`, `Gadgets`, and `Fitness`.
9. **Got about $10 to spend?** — Five focused upgrade bullets and a Claude planning prompt box.
10. **Got about $20 to spend?** — Five budget-split bullets and a Claude comparison prompt box.
11. **Footer** — AI content disclosure notice with `© 2026 EMBER` and `FREE TO SHARE`.

## Customizing

Palette colors, radii, spacing, container width, and typography stacks are defined in `:root` at the top of `style.css`. All prompt blocks live inside `<pre class="prompt-code">` elements in `index.html`, and the `Copy all` button automatically aggregates every prompt in document order.
