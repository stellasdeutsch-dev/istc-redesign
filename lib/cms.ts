import fs from "node:fs/promises";
import path from "node:path";

/**
 * Content access layer.
 *
 * With STRAPI_API_URL set, content is fetched from Strapi at build time.
 * Without it, the same shapes are read from the JSON seed in /content, so the
 * site builds and deploys with no CMS running. Nothing above this module knows
 * which source was used.
 */

const STRAPI_URL = process.env.STRAPI_API_URL?.replace(/\/$/, "");
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

export const usingStrapi = Boolean(STRAPI_URL);

type StrapiListResponse<T> = {
  data: T[];
  meta?: { pagination?: { total: number } };
};

type StrapiSingleResponse<T> = { data: T };

async function readSeed<T>(uid: string): Promise<T> {
  const file = path.join(process.cwd(), "content", `${uid}.json`);
  return JSON.parse(await fs.readFile(file, "utf8")) as T;
}

/**
 * Strapi returns relation fields as objects; the site works in slugs so that the
 * JSON seed and a live CMS produce identical shapes above this layer.
 */
const RELATION_FIELDS = ["thematicAreas"];

function normaliseRelations<T>(entry: T): T {
  if (!entry || typeof entry !== "object") return entry;
  const record = entry as Record<string, unknown>;

  for (const field of RELATION_FIELDS) {
    const value = record[field];
    if (Array.isArray(value) && value.length > 0 && typeof value[0] === "object") {
      record[field] = (value as { slug?: string }[]).map((item) => item.slug ?? "");
    }
  }

  return entry;
}

async function requestStrapi<T>(uid: string, query: string): Promise<T> {
  const url = `${STRAPI_URL}/api/${uid}${query ? `?${query}` : ""}`;
  const response = await fetch(url, {
    headers: STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : undefined,
  });

  if (!response.ok) {
    throw new Error(`Strapi request failed: ${response.status} ${url}`);
  }

  return (await response.json()) as T;
}

/** Fetch a collection type, e.g. `projects`. */
export async function getCollection<T>(uid: string, query = "populate=*"): Promise<T[]> {
  const payload = STRAPI_URL
    ? await requestStrapi<StrapiListResponse<T>>(uid, query)
    : await readSeed<StrapiListResponse<T>>(uid);

  return payload.data.map(normaliseRelations);
}

/** Fetch a single type, e.g. `home-page`. */
export async function getSingle<T>(uid: string, query = "populate=deep"): Promise<T> {
  const payload = STRAPI_URL
    ? await requestStrapi<StrapiSingleResponse<T>>(uid, query)
    : await readSeed<StrapiSingleResponse<T>>(uid);

  return normaliseRelations(payload.data);
}

/** Fetch one entry of a collection by its slug. */
export async function getBySlug<T extends { slug: string }>(
  uid: string,
  slug: string,
): Promise<T | undefined> {
  const entries = await getCollection<T>(uid);
  return entries.find((entry) => entry.slug === slug);
}

export { mediaUrl, asset } from "./media";
