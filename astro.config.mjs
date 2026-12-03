// @ts-check
import { defineConfig } from "astro/config";
import pagefind from "./src/integrations/pagefind.ts";
import sitemap from "./src/integrations/sitemap.ts";
import trailingSlash from "./src/integrations/trailing-slash.ts";

// Served from the custom domain in public/CNAME, at the root — `base` stays
// at "/". `site` must match that domain: it is the canonical URL of every page
// and of every sitemap entry, and zuke-build.github.io only redirects here.
export default defineConfig({
  site: "https://zuke.build",
  trailingSlash: "ignore",
  // The API reference moved from /docs/api to the standalone /api section.
  redirects: {
    "/docs/api": "/api",
    "/docs/api/[...slug]": "/api/[...slug]",
    // @zuke/tsgo was dropped once TypeScript 7 made @zuke/tsc drive the same
    // native compiler; its old reference pages point at tsc's.
    "/api/tsgo": "/api/tsc",
    "/docs/api/tsgo": "/api/tsc",
  },
  markdown: {
    shikiConfig: {
      theme: "night-owl",
    },
  },
  // Full-text search over the docs + API reference (see src/integrations).
  integrations: [trailingSlash(), pagefind(), sitemap()],
});
