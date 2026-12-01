# ISTC website: content and checks

The redesign was removed on 2 December 2026 (design, Figma screens and site code). What stays here is the content taken word for word from the live ISTC site and the tools around it, for the next design and for Strapi.

- `src/data/`: pages, 750 projects, news, vacancies, SAC, thematic areas, flags (read-only crawl, test records left out)
- `public/media/`, `public/files/`, `public/flags/`, `public/brand/`: images, documents, flags, ISTC logos
- `data/`: crawl index, media and asset maps, duplicate projects
- `scripts/crawl.mjs` (+ `crawl-lib.mjs`, `refetch.mjs`): read-only crawl; `scripts/extract.mjs`: JSON in `src/data/`; `scripts/fetch-assets.mjs`: files into `public/`
- Checks for a future build: `scripts/check.mjs` (every text block of the original is present), `scripts/links.mjs`, `scripts/smoke.mjs` (390/834/1440), `scripts/hover-check.mjs`, `scripts/shoot.mjs`

Docs: `docs/01-audience-and-flows.md`, `docs/02-site-map.md`. The removed redesign is in git history (commit 5809153 and earlier).
