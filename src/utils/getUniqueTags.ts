import type { CollectionEntry } from "astro:content";

import { postFilter } from "./postFilter";
import { slugifyStr } from "./slugify";
import { getPostTags } from "./getPostTags";

// 博客的四个固定主分类
const categoryNames: Record<string, string> = {
  mathematics: "数学学习",
  "computer-science": "计算机学习",
  humanities: "人文社论",
  miscellaneous: "拾枝杂谈",
};

/**
 * Resolve a tag's Chinese display name from its raw value or slug.
 * Whitelisted category slugs map to their Chinese names; anything else
 * falls back to the raw tag text.
 */
export function getTagDisplayName(tag: string): string {
  const slug = slugifyStr(tag);
  return categoryNames[slug] ?? tag;
}

type Tag = {
  tag: string;
  tagName: string;
};

export function getUniqueTags(posts: CollectionEntry<"posts">[]) {
  const tags: Tag[] = posts
    .filter(postFilter)
    .flatMap(post => getPostTags(post.data))
    .map(tag => {
      const slug = slugifyStr(tag);

      return {
        tag: slug,
        tagName: categoryNames[slug] ?? tag,
      };
    })
    .filter(
      (value, index, self) =>
        self.findIndex(tag => tag.tag === value.tag) === index
    )
    .sort((tagA, tagB) => tagA.tag.localeCompare(tagB.tag));

  return tags;
}
