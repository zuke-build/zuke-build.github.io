/**
 * `sitemap.xml` for search engines, written after `astro build`.
 *
 * Every built HTML page is listed at its canonical URL (`site` in
 * astro.config.mjs), except pages marked `noindex` — the redirect stubs Astro
 * emits for `redirects`. `public/robots.txt` points crawlers here.
 */
import type { AstroIntegration } from "astro";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const NOINDEX = /<meta name="robots" content="noindex"/;

export default function sitemap(): AstroIntegration {
  let site = "";
  return {
    name: "zuke:sitemap",
    hooks: {
      "astro:config:done": ({ config }) => {
        if (!config.site) throw new Error("sitemap: set `site` in astro.config.mjs");
        site = config.site;
      },

      "astro:build:done": async ({ dir, pages, logger }) => {
        const urls: string[] = [];
        for (const { pathname } of pages) {
          const file = new URL(`${pathname}index.html`.replace(/^\//, ""), dir);
          const html = await readFile(file, "utf8").catch(() => "");
          if (!html || NOINDEX.test(html)) continue;
          urls.push(new URL(pathname, site).href);
        }
        urls.sort();
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          urls.map((u) => `  <url><loc>${u}</loc></url>\n`).join("") +
          `</urlset>\n`;
        await writeFile(new URL("sitemap.xml", dir), xml);
        logger.info(`${urls.length} page(s) → ${fileURLToPath(new URL("sitemap.xml", dir))}`);
      },
    },
  };
}
