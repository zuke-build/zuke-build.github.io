# Maintaining the website

The mechanics behind the rules in [`AGENTS.md`](./AGENTS.md). Read the matching
section when a task touches one of them; the rules themselves stay in
`AGENTS.md`.

## Checking a change visually

A human can resize the browser and use the theme toggle in the nav. To verify
it mechanically, build and preview, then drive the preview with Playwright:

```sh
./zuke build
npx astro preview --port 4321
```

The theme resolves from `prefers-color-scheme` when no choice is stored (see
the no-flash script in [`src/layouts/Base.astro`](./src/layouts/Base.astro)), so
Playwright's `colorScheme` option selects it — no need to script the toggle.
Install Playwright into a scratch directory (see `AGENTS.md`). Some
agent environments ship Chromium already (commonly at
`/opt/pw-browsers/chromium`, with `PLAYWRIGHT_BROWSERS_PATH` set) — point
`executablePath` at it instead of downloading another copy; otherwise a plain
`npx playwright install chromium` is fine.

```js
import { chromium } from "playwright";

const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
for (const theme of ["dark", "light"]) {
  for (const width of [1280, 820, 390]) {
    const ctx = await b.newContext({ viewport: { width, height: 900 }, colorScheme: theme });
    const p = await ctx.newPage();
    await p.goto("http://localhost:4321/", { waitUntil: "networkidle" });
    await p.emulateMedia({ reducedMotion: "reduce" });   // reveals settle instantly
    const overflow = await p.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) throw new Error(`${theme} @ ${width}px overflows by ${overflow}px`);
    await p.screenshot({ path: `/tmp/${theme}-${width}.png`, fullPage: true });
    await ctx.close();
  }
}
await b.close();
```

Then **look at the screenshots** — the overflow assertion catches one failure
mode, not all of them. Add 360px to the widths when a change touches the
narrowest breakpoints.

## Adding a language SDK

[`src/data/sdks.ts`](./src/data/sdks.ts) is the one list of SDKs: the API
reference routes (`/api` for the first entry, `/api/<id>` for the rest, all
from `src/pages/api/[...slug].astro`), the language tabs on the API overview,
the API sidebar and the docs sidebar's per-SDK group are all derived from it.
To add a language:

1. Have the SDK's repository emit the `api.json` contract (schema 1, the shape
   `src/data/api.json` already has) and sync it to `src/data/api-<id>.json`, as
   zuke-python's `sync_website` does.
2. Add its entry to `src/data/sdks.ts`, importing that file.
3. Write its guide under `src/pages/docs/<id>/` and list the pages in the
   entry's `docs`.

## Search index

Full-text search is a Pagefind index built after `astro build` (see
`src/integrations/pagefind.ts`); `astro dev` does not build it, so the dev
server serves whatever the last `dist/` build produced.
