import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://andrewleopold.com",
  output: "static",
  integrations: [
    sitemap({
      // /projects/ and /projects.html only redirect to the home page.
      filter: (page) => !/\/projects(\.html|\/)?$/.test(new URL(page).pathname),
    }),
  ],
});
