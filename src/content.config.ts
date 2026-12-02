import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: z.object({
    author: z.string().default(config.site.author),
    pubDatetime: z.date(),
    modDatetime: z.date().optional().nullable(),
    title: z.string(),
    featured: z.boolean().optional(),
    draft: z.boolean().optional(),
    // Main category (one of the four fixed slugs) — selected in Pages CMS.
    category: z
      .enum(["mathematics", "computer-science", "humanities", "miscellaneous"])
      .optional(),
    // Free-form subtags. The main category is stored separately in `category`.
    tags: z.array(z.string()).default([]),
    // A public URL/path (e.g. "/uploads/cover.jpg" from Pages CMS). String
    // only — do not use Astro's image() here, or public paths fail the build.
    ogImage: z.string().optional(),
    description: z.string(),
    canonicalURL: z.string().optional(),
    hideEditPost: z.boolean().optional(),
    hideToc: z.boolean().optional(),
    // An empty value means "not set", so the site timezone applies.
    timezone: z
      .string()
      .optional()
      .transform(tz => tz || undefined),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const collections = { posts, pages };
