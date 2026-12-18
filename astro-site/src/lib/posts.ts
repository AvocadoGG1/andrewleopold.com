import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

/** Every post, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("blog");
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || b.data.order - a.data.order);
}

export const postUrl = (post: Post) => `/blog/${post.id}/`;

// Dates in front matter are midnight UTC, so format them in UTC to keep the same day.
export const formatDate = (date: Date) => date.toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
