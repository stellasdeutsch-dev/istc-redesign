import { getCollection } from "./cms";
import type { Page } from "./types";

export async function getPage(slug: string): Promise<Page | undefined> {
  const pages = await getCollection<Page>("pages");
  return pages.find((page) => page.slug === slug);
}
