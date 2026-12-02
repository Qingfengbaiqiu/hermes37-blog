import type { CollectionEntry } from "astro:content";

/**
 * Determines whether a post is eligible to be listed/rendered.
 *
 * Scheduled publishing is intentionally disabled: any non-draft post is shown
 * immediately, regardless of its `pubDatetime`. This keeps publishing from
 * Pages CMS simple — no timezone/UTC cross-day surprises and no future-date
 * filtering. Drafts are always excluded.
 */
export function postFilter({ data }: CollectionEntry<"posts">) {
  return !data.draft;
}
