# ISTC website — redesign (Concept D "Registry & Atlas")

Static rebuild of the ISTC website with Astro, published on GitHub Pages: https://stellasdeutsch-dev.github.io/istc-redesign/
Design file: https://www.figma.com/design/dieu0ZpqslBVKxjl3nKJOZ

- Text is word for word from the live ISTC site (read-only crawl, test records left out). Every page leads with a visual (timeline, flow diagram, organisation chart, icon tiles); long text folds away.
- Menu labels and order as on the original; each drop-down equals that section's tabs. Home routes each audience to its pages.
- Font Roboto / Roboto Condensed, ISTC navy and orange, own icon set (no Lucide), no gradients, motion off for reduced motion.

## Scripts
- `scripts/crawl.mjs` (+ `crawl-lib.mjs`, `refetch.mjs`) — read-only crawl into `data/raw/` (not committed)
- `scripts/extract.mjs` — clean JSON in `src/data/`; `scripts/fetch-assets.mjs` — images and files into `public/media/`
- `scripts/check.mjs` — completeness: every text block of the original must be on the new page
- `scripts/links.mjs` — every internal link resolves; `scripts/smoke.mjs <url>` — 390/834/1440: no sideways scroll, no console errors, no broken images, one h1
- `scripts/hover-check.mjs <url> <paths…>` — every link and button reacts to hover
- `scripts/shoot.mjs` — full-page screenshots; `scripts/research/shoot-refs.mjs` — reference-site captures

```bash
npm ci
npm run build      # astro build + Pagefind search index
npm run preview
npm run verify     # build + completeness + links
```

Docs: `docs/01-audience-and-flows.md`, `docs/02-site-map.md`.
