import type { StrapiMedia } from "./types";

/**
 * Media helpers live apart from the CMS client so client components can import
 * them without pulling `node:fs` into the browser bundle.
 */

const STRAPI_URL = process.env.STRAPI_API_URL?.replace(/\/$/, "");
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Resolve a media URL. Strapi uploads come back as absolute URLs or as paths
 * relative to the Strapi host; seed media lives in /public and needs the
 * deployment base path instead.
 */
export function mediaUrl(media: StrapiMedia | string | null | undefined): string {
  if (!media) return "";
  const url = typeof media === "string" ? media : media.url;
  if (/^https?:\/\//.test(url)) return url;
  if (url.startsWith("/uploads/") && STRAPI_URL) return `${STRAPI_URL}${url}`;
  return `${BASE_PATH}${url}`;
}

/** Prefix a static asset in /public with the deployment base path. */
export function asset(pathname: string): string {
  return `${BASE_PATH}${pathname}`;
}
