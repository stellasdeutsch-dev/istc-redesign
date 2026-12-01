# Connecting this site to Strapi

The site never reads content from components. Everything goes through
`lib/cms.ts`, which has two sources:

- **no `STRAPI_API_URL`** — reads the JSON seed in `/content`
- **`STRAPI_API_URL` set** — fetches the same shapes from a Strapi REST API

The seed files are written in Strapi v5 response format (`{ data, meta }` with
flat attributes), so switching sources changes nothing above that layer.

## 1. Create the Strapi project

```bash
npx create-strapi-app@latest istc-cms --quickstart
```

## 2. Install the content types

Copy each schema in `strapi/schemas` into the matching path in the Strapi
project, then restart Strapi so it picks them up:

```
src/api/<singular-name>/content-types/<singular-name>/schema.json
```

For example `strapi/schemas/project.json` becomes
`src/api/project/content-types/project/schema.json`.

Single types (`site-setting`, `navigation`, `home-page`) go in the same place —
Strapi reads `kind` from the schema.

## 3. Import the seed content

The JSON in `/content` is import-ready. Either paste each entry through the
admin UI, or POST them to the REST API with an API token that has create
permission:

```bash
curl -X POST "$STRAPI_API_URL/api/projects" \
  -H "Authorization: Bearer $STRAPI_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"data": { ... one entry from content/projects.json ... }}'
```

Media referenced in the seed (`/img/...`) lives in `public/img`. Upload those
files through the Strapi Media Library and reattach them to the entries — the
site resolves any URL that starts with `/uploads/` against the Strapi host.

## 4. Open read access

In **Settings → Users & Permissions → Roles → Public**, enable `find` and
`findOne` for every content type. Or create a read-only API token and pass it
as `STRAPI_API_TOKEN`.

## 5. Point the site at Strapi

```bash
# .env.local
STRAPI_API_URL=https://cms.example.org
STRAPI_API_TOKEN=your-read-only-token
```

Then rebuild. The site is a static export, so content changes appear when the
site is rebuilt — wire a Strapi webhook to the GitHub Actions
`workflow_dispatch` endpoint to rebuild on publish.

## Notes on the model

- Arrays of objects (`stats`, `activities`, `body`, `documents`, …) are `json`
  fields. This keeps the seed and the API byte-identical. Promote any of them to
  repeatable components later if editors would rather have structured forms —
  the response shape stays the same.
- `thematicAreas` on projects and articles is a real **relation**, so editors
  pick areas from a list rather than typing slugs. `lib/cms.ts` flattens the
  returned objects back to slugs.
- `slug` fields are `uid` type, generated from the title and editable.
