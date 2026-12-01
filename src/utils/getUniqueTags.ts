import type { CollectionEntry } from "astro:content";

import { postFilter } from "./postFilter";
import { slugifyStr } from "./slugify";

// 博客的四个固定主分类
const categoryNames: Record<string, string> = {
  mathematics: "数学学习",
  "computer-science": "计算机学习",
  humanities: "人文社论",
  miscellaneous: "拾枝杂谈",
};

type Tag = {
  tag: string;
  tagName: string;
};

export function getUniqueTags(posts: CollectionEntry<"posts">[]) {
  const tags: Tag[] = posts
    .filter(postFilter)
    .flatMap(post => post.data.tags)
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
