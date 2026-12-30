import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mdx from "@astrojs/mdx";
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import sharp from "sharp";

/**
 * Encodes `*.png?lossless-webp` imports as bit-for-bit lossless native-resolution WebP.
 * Sharp document raster images (like the resume) compress ~3.8x smaller than lossy WebP
 * at full resolution without introducing compression ringing around text.
 */
function losslessWebpIntegration() {
  const assets = new Map();
  const cache = new Map();

  return {
    name: "lossless-webp",
    hooks: {
      "astro:config:setup"({ updateConfig }) {
        updateConfig({
          vite: {
            plugins: [
              {
                name: "vite-lossless-webp",
                enforce: "pre",
                configureServer(server) {
                  server.middlewares.use((req, res, next) => {
                    const pathname = req.url?.split("?")[0];
                    const buf = pathname && assets.get(pathname);
                    if (!buf) return next();
                    res.setHeader("Content-Type", "image/webp");
                    res.end(buf);
                  });
                },
                async load(id) {
                  if (!id.endsWith("?lossless-webp")) return null;
                  const filePath = id.slice(0, -"?lossless-webp".length);
                  let entry = cache.get(filePath);
                  if (!entry) {
                    const image = sharp(filePath);
                    const { width, height } = await image.metadata();
                    const buf = await image.webp({ lossless: true, effort: 6 }).toBuffer();
                    const hash = createHash("sha256").update(buf).digest("hex").slice(0, 8);
                    const stem = path.basename(filePath, path.extname(filePath));
                    const url = `/_astro/${stem}.${hash}.webp`;
                    assets.set(url, buf);
                    entry = { src: url, width, height };
                    cache.set(filePath, entry);
                  }
                  return `export default ${JSON.stringify(entry)};`;
                },
              },
            ],
          },
        });
      },
      async "astro:build:done"({ dir }) {
        const outDir = fileURLToPath(dir);
        for (const [url, buf] of assets) {
          const outPath = path.join(outDir, url.replace(/^\//, ""));
          await mkdir(path.dirname(outPath), { recursive: true });
          await writeFile(outPath, buf);
        }
      },
    },
  };
}

export default defineConfig({
  site: "https://andrewleopold.com",
  output: "static",
  build: {
    // Eliminate 1-2 render-blocking stylesheet round-trips on every page (~5-7KB gzipped total).
    inlineStylesheets: "always",
  },
  // The resume used to live at /cv/; keep old links working.
  redirects: { "/cv": "/resume/" },
  // Downloaded from Google at build time and served from this site.
  fonts: [
    {
      name: "Inter",
      cssVariable: "--font-sans",
      provider: fontProviders.google(),
      weights: ["400 700"],
      styles: ["normal", "italic"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      name: "DM Mono",
      cssVariable: "--font-mono",
      provider: fontProviders.google(),
      weights: [400, 500],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Courier New", "monospace"],
    },
    {
      name: "Source Serif 4",
      cssVariable: "--font-display",
      provider: fontProviders.google(),
      // Headings across the site use weight 500; static 500 cuts Source Serif 4 from ~100KB to ~42KB.
      weights: [500],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: ["Georgia", "serif"],
    },
  ],
  integrations: [
    losslessWebpIntegration(),
    mdx(),
    sitemap({
      // /projects.html only redirects to /projects/.
      filter: (page) => !/\/projects\.html\/?$/.test(new URL(page).pathname),
    }),
  ],
});
