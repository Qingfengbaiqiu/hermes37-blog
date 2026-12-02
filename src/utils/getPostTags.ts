import type { CollectionEntry } from "astro:content";

type PostData = CollectionEntry<"posts">["data"];

/**
 * All taxonomy values a post belongs to: its main category (if set) plus its
 * free-form subtags. Category is a single value; tags is an array.
 */
export function getPostTags(
  data: Pick<PostData, "category" | "tags">
): string[] {
  const category = data.category ? [data.category] : [];
  return [...category, ...data.tags];
}
