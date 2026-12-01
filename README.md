# ISTC website — redesign

A rebuilt version of the ISTC website, focused on information architecture,
usability and accessibility, with all content served through a CMS layer that
Strapi can take over without touching a component.

**Live:** https://stellasdeutsch-dev.github.io/istc-redesign/
**Original build:** https://stellasdeutsch-dev.github.io/istc-website/

Three pages document the work itself:

| Page | What it covers |
| --- | --- |
| [`/redesign-notes`](https://stellasdeutsch-dev.github.io/istc-redesign/redesign-notes/) | Every change, with the problem it addresses |
| [`/wireframes`](https://stellasdeutsch-dev.github.io/istc-redesign/wireframes/) | IA before/after, the three page templates, grid rules |
| [`/design-system`](https://stellasdeutsch-dev.github.io/istc-redesign/design-system/) | Colour roles, type scale, components, accessibility rules |

## What changed

- **Information architecture** — five department-shaped menus became four
  intent-shaped groups. `Get involved` gathers funding, tenders, the expert
  roster and careers, each labelled with its audience.
- **Page headers** — the repeated dark stock-photo banner is gone. Interior
  pages open with breadcrumb, eyebrow, H1 and a lead that says what the page is
  for. Photography is kept where it is editorial.
- **Filters that work** — search, filtering and sorting are functional on
  projects, tenders, news and site search. Active filters are removable chips,
  result counts are announced, and every list has an empty state.
- **Deadlines in words** — "Closes in 6 days" alongside the date, so urgency
  does not depend on colour.
- **Typography** — 16px body copy on a defined scale, left-aligned, capped at 68
  characters. Inter for text and tabular figures, Poppins for display.
- **Motion** — content reveals as it scrolls into view, statistics count up,
  filtered results re-animate so the change is legible, and cards, buttons and
  the header respond to interaction. See the caveats below for how it degrades.
- **Themes** — light and dark from one set of semantic tokens, defaulting to the
  OS preference, with full `prefers-reduced-motion` support.
- **No dead ends** — every navigation entry resolves to a real page, and the
  header search actually searches.

## Stack

- Next.js (App Router), `output: "export"` — a fully static site
- TypeScript, Tailwind CSS v4
- Poppins + Inter via `next/font`
- Content from Strapi, or from the JSON seed in `/content`

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output lands in `out/`. For the GitHub Pages project site:

```bash
NEXT_PUBLIC_BASE_PATH=/istc-redesign npm run build
```

## Content

```
content/          JSON seed, shaped exactly like Strapi v5 REST responses
strapi/schemas/   Strapi content-type schemas, ready to drop into a Strapi project
strapi/README.md  Step-by-step guide to connecting a live Strapi instance
lib/cms.ts        The only module that knows where content comes from
```

To switch to Strapi, set `STRAPI_API_URL` (and optionally `STRAPI_API_TOKEN`)
and rebuild. Nothing else changes. See [`strapi/README.md`](strapi/README.md).

## Project structure

```
app/          route segments
components/   shared UI — header, footer, page header, explorers, primitives
content/      CMS seed
lib/          cms client, media helpers, date formatting, types
public/img/   imagery cropped from the original design frames
strapi/       content-type schemas and setup guide
```

## Caveats

- **Sample content.** The seed keeps the real copy from the design where it
  existed, and adds plausible sample records (six extra projects, extra tenders
  and vacancies) so filtering and sorting are demonstrable. Replace them with
  real records before launch.
- **Imagery is 1x.** Assets were cropped from flattened design PNGs, since no
  Figma exports were available. The design itself marks hero photography as
  "specimen image — to be replaced".
- **Project photography.** The original stock images had project codes burned
  into the pixels, which only matched three records. Until per-project imagery
  exists, projects are identified by their thematic-area colour, that area's
  icon and the code set in real text.
- **Static deadlines.** Countdowns are computed at build time. The deploy
  workflow rebuilds weekly; a Strapi webhook can also trigger it.
- **Motion degrades to nothing, safely.** Hidden starting states are scoped to
  `html.js` — a class added by an inline script — so a reader without JavaScript
  sees finished content rather than a blank page. `prefers-reduced-motion:
  reduce` skips every entrance, print forces everything visible, and reveals run
  on an IntersectionObserver with a rect-measuring fallback on scroll, resize and
  layout change, so an observer that never fires cannot hide content. Counting
  statistics always rest on the real figure.
- This is a design prototype, not an official ISTC publication.
