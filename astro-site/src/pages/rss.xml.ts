import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts, postPublishedAt, postUrl } from "../lib/posts";

export async function GET(context: APIContext) {
  const posts = await getPosts();
  const selfUrl = new URL("/rss.xml", context.site!).href;
  return rss({
    title: "Andrew Garcia Leopold — Writing",
    description: "Notes on software, AI, sustainability, and learning in public.",
    site: new URL("/blog/", context.site!),
    xmlns: { atom: "http://www.w3.org/2005/Atom" },
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: postPublishedAt(post),
      link: postUrl(post),
    })),
    customData: `<language>en-us</language><atom:link href="${selfUrl}" rel="self" type="application/rss+xml" />`,
  });
}
