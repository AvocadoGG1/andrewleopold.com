import mdx from "@astrojs/mdx";
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://andrewleopold.com",
  output: "static",
  // The resume used to live at /cv/; keep old links working.
  redirects: { "/cv": "/resume/" },
  // Downloaded from Google at build time and served from this site.
  fonts: [
    {
      name: "Inter",
      cssVariable: "--font-sans",
      provider: fontProviders.google(),
      weights: ["400 600"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      name: "DM Mono",
      cssVariable: "--font-mono",
      provider: fontProviders.google(),
      weights: [400, 500],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["Courier New", "monospace"],
    },
    {
      name: "Fraunces",
      cssVariable: "--font-display",
      provider: fontProviders.google(),
      weights: ["400 650"],
      styles: ["normal", "italic"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["Georgia", "serif"],
      options: { experimental: { variableAxis: { opsz: [["9", "144"]] } } },
    },
  ],
  integrations: [
    mdx(),
    sitemap({
      // /projects/ and /projects.html only redirect to the home page.
      filter: (page) => !/\/projects(\.html|\/)?$/.test(new URL(page).pathname),
    }),
  ],
});
