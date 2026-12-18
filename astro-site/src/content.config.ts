import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One MDX file per post. Its path becomes the URL: src/content/blog/2026/08/my-post.mdx → /blog/2026/08/my-post/.
const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.mdx" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Page headline; headingEmphasis is its last words, set in italics. */
      heading: z.string(),
      headingEmphasis: z.string(),
      description: z.string(),
      lede: z.string(),
      topic: z.string(),
      date: z.coerce.date(),
      /** Sorts posts from the same day; the highest is the newest. */
      order: z.number().default(0),
      cover: image(),
      coverAlt: z.string(),
      coverCaption: z.string(),
    }),
});

export const collections = { blog };
