export const SITE_URL = "https://psan3333.ru";
export const SITE_NAME = "psan3333";
export const SITE_TITLE = "psan3333 — Mathematics for Deep Learning";
export const SITE_DESCRIPTION =
    "A structured library of deep, theory-first courses in mathematics and computing. Start with Math for Deep Learning in Depth: 28 modules that build the mathematics behind modern machine learning from high-school algebra.";
export const SITE_LOCALES = ["en"] as const;

/** Absolute site URL for an internal path, matching trailingSlash: true. */
export function absoluteUrl(path: string): string {
    if (!path || path === "/") return `${SITE_URL}/`;
    const clean = path.split(/[?#]/)[0];
    const suffix = path.slice(clean.length);
    const withSlash = clean.endsWith("/") ? clean : `${clean}/`;
    return `${SITE_URL}${withSlash}${suffix}`;
}
