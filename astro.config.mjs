// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// GitHub Pages org site: served from https://www.libresharp.org (no base path needed).
export default defineConfig({
  site: "https://www.libresharp.org",
  trailingSlash: "always",
  integrations: [sitemap()],
});
