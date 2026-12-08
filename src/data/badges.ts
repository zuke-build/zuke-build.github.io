// Status badges, drawn as the site's own chips rather than third-party
// images. Each value is read once when the site is built and again in the
// browser, so the page is right on load and stays current between deploys.
// Values come from shields.io's JSON endpoints, and the JSR score from JSR's
// API, which shields.io does not serve. Links match the Zuke README.

/** Where a badge's value comes from, and how to read it. */
export type BadgeSource =
  | { kind: "shields"; path: string }
  | { kind: "jsr-score"; scope: string; name: string };

/** One status chip: a fixed label and a value read from `source`. */
export interface Badge {
  label: string;
  href: string;
  source: BadgeSource;
}

/** A value read for a badge; `bad` marks a failing state (red on shields.io). */
export interface BadgeValue {
  value: string;
  bad: boolean;
}

/** Releases and licence, under the hero. */
export const distBadges: Badge[] = [
  { label: "npm", href: "https://www.npmjs.com/package/@zuke-build/core", source: { kind: "shields", path: "npm/v/@zuke-build/core" } },
  { label: "jsr", href: "https://jsr.io/@zuke/core", source: { kind: "shields", path: "jsr/v/@zuke/core" } },
  { label: "jsr score", href: "https://jsr.io/@zuke/core/score", source: { kind: "jsr-score", scope: "zuke", name: "core" } },
  { label: "pypi", href: "https://pypi.org/project/zuke/", source: { kind: "shields", path: "pypi/v/zuke" } },
  { label: "license", href: "https://github.com/zuke-build/zuke/blob/master/LICENSE", source: { kind: "shields", path: "github/license/zuke-build/zuke" } },
];

/** Security and quality checks, in the security section. */
export const trustBadges: Badge[] = [
  { label: "openssf best practices", href: "https://www.bestpractices.dev/projects/14036", source: { kind: "shields", path: "cii/level/14036" } },
  { label: "ci", href: "https://github.com/zuke-build/zuke/actions/workflows/ci.yml", source: { kind: "shields", path: "github/actions/workflow/status/zuke-build/zuke/ci.yml?branch=master" } },
  { label: "coverage", href: "https://codecov.io/gh/zuke-build/zuke", source: { kind: "shields", path: "codecov/c/github/zuke-build/zuke/master" } },
];

function sourceUrl(source: BadgeSource): string {
  if (source.kind === "jsr-score") {
    return `https://api.jsr.io/scopes/${source.scope}/packages/${source.name}`;
  }
  const [path, query] = source.path.split("?");
  return `https://img.shields.io/${path}.json${query ? `?${query}` : ""}`;
}

function field(data: unknown, key: string): unknown {
  return typeof data === "object" && data !== null ? Reflect.get(data, key) : undefined;
}

const FAILING = new Set(["red", "critical", "orange", "important"]);

/**
 * Reads a badge's value. Resolves to `undefined` on any failure — network,
 * timeout, an unexpected body, or shields.io's own "not found" — so a chip
 * then shows its label alone instead of a wrong value.
 */
export async function readBadge(badge: Badge, timeoutMs = 5000): Promise<BadgeValue | undefined> {
  try {
    const res = await fetch(sourceUrl(badge.source), { signal: AbortSignal.timeout(timeoutMs) });
    if (!res.ok) return undefined;
    const data: unknown = await res.json();
    if (badge.source.kind === "jsr-score") {
      const score = field(data, "score");
      return typeof score === "number" ? { value: `${score}%`, bad: false } : undefined;
    }
    const message = field(data, "message");
    const color = field(data, "color");
    if (typeof message !== "string" || field(data, "label") === "404") return undefined;
    return { value: message, bad: typeof color === "string" && FAILING.has(color) };
  } catch {
    return undefined;
  }
}
