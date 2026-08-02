import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://avocadogg1.github.io",
  output: "static",
  outDir: fileURLToPath(new URL("../docs/", import.meta.url)),
});
