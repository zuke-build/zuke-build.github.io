/**
 * Give every internal page link its trailing slash, after `astro build`.
 *
 * Pages are built as `<path>/index.html`, so GitHub Pages serves them at
 * `/<path>/` and answers `/<path>` with a 301. Hand-written and synced links
 * omit the slash, which sent every internal link — and every crawler hop —
 * through that redirect. Rewriting the built HTML here fixes them all in one
 * place, including links inside the synced API reference, which can't be
 * edited at the source.
 */
import type { AstroIntegration } from "astro";
import { readFile, writeFile } from "node:fs/promises";

// `<a … href="/path…">` — a root-relative path, then any query or fragment.
const LINK = /(<a\b[^>]*?\shref=")(\/[^"#?]*)((?:[?#][^"]*)?")/g;

/** Add the trailing slash to every internal page link in `html`. */
export function slashLinks(html: string): string {
  return html.replace(LINK, (whole, pre: string, path: string, rest: string) => {
    const last = path.slice(path.lastIndexOf("/") + 1);
    // Already slashed (or the root), or a file such as /llms.txt.
    return last === "" || last.includes(".") ? whole : `${pre}${path}/${rest}`;
  });
}

export default function trailingSlash(): AstroIntegration {
  return {
    name: "zuke:trailing-slash",
    hooks: {
      "astro:build:done": async ({ dir, pages, logger }) => {
        let changed = 0;
        // 404.astro is built as /404.html, not /404/index.html.
        const files = [...pages.map(({ pathname }) => `${pathname}index.html`), "404.html"];
        for (const path of files) {
          const file = new URL(path.replace(/^\//, ""), dir);
          const html = await readFile(file, "utf8").catch(() => null);
          if (html === null) continue;
          const out = slashLinks(html);
          if (out !== html) {
            await writeFile(file, out);
            changed++;
          }
        }
        logger.info(`added trailing slashes to links in ${changed} page(s)`);
      },
    },
  };
}
