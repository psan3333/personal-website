import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative, resolve, sep } from "node:path";

const outDir = resolve(process.cwd(), "out");
const SITE_HOSTS = new Set(["psan3333.ru", "www.psan3333.ru"]);

async function walk(dir) {
    const result = [];
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = join(dir, entry.name);
        if (entry.isDirectory()) result.push(...(await walk(fullPath)));
        else result.push(fullPath);
    }
    return result;
}

function decodeEntities(value) {
    return value
        .replaceAll("&amp;", "&")
        .replaceAll("&quot;", '"')
        .replaceAll("&#x27;", "'")
        .replaceAll("&#39;", "'")
        .replaceAll("&lt;", "<")
        .replaceAll("&gt;", ">");
}

function parseAttributes(tag) {
    const attrs = {};
    const attrPattern = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
    let match;
    while ((match = attrPattern.exec(tag))) {
        attrs[match[1].toLowerCase()] = decodeEntities(match[2] ?? match[3] ?? "");
    }
    return attrs;
}

function parseHtml(html) {
    const links = [];
    const ids = new Set();
    const duplicateIds = new Set();
    const idPattern = /\bid\s*=\s*(?:"([^"]+)"|'([^']+)')/g;
    let idMatch;
    while ((idMatch = idPattern.exec(html))) {
        const id = idMatch[1] ?? idMatch[2];
        if (ids.has(id)) duplicateIds.add(id);
        ids.add(id);
    }

    const tagPattern = /<(a|area|audio|embed|form|iframe|img|input|link|script|source|track|video)\b[^>]*>/gi;
    let tagMatch;
    while ((tagMatch = tagPattern.exec(html))) {
        const tag = tagMatch[1].toLowerCase();
        const attrs = parseAttributes(tagMatch[0]);
        const rawTag = tagMatch[0];
        for (const attr of ["href", "src", "poster", "action"]) {
            const value = attrs[attr];
            if (value) links.push({ tag, attr, value });
        }
        if (attrs.srcset) {
            for (const part of attrs.srcset.split(",")) {
                const url = part.trim().split(/\s+/)[0];
                if (url) links.push({ tag, attr: "srcset", value: url });
            }
        }
        if (tag === "meta" || rawTag.includes("http-equiv")) {
            // handled below via meta refresh/link if any
        }
    }

    const metaPattern = /<meta\b[^>]*>/gi;
    let metaMatch;
    while ((metaMatch = metaPattern.exec(html))) {
        const attrs = parseAttributes(metaMatch[0]);
        if (attrs["http-equiv"]?.toLowerCase() === "refresh" && attrs.content) {
            const url = attrs.content.replace(/^\s*\d+\s*;\s*url\s*=\s*/i, "");
            if (url) links.push({ tag: "meta", attr: "content", value: url });
        }
    }
    return { links, ids, duplicateIds };
}

function isIgnored(value) {
    const trimmed = value.trim();
    if (!trimmed) return true;
    if (/^(?:mailto:|tel:|data:|javascript:|blob:)/i.test(trimmed)) return true;
    return false;
}

function targetPaths(pathname) {
    const clean = pathname.replace(/^\/+/, "");
    const candidates = [];
    if (pathname.endsWith("/")) {
        candidates.push(join(outDir, clean, "index.html"));
    } else {
        candidates.push(join(outDir, clean));
        candidates.push(join(outDir, `${clean}.html`));
        candidates.push(join(outDir, clean, "index.html"));
    }
    return candidates;
}

async function existsAsFile(path) {
    try {
        const info = await stat(path);
        return info.isFile();
    } catch {
        return false;
    }
}

const htmlFiles = (await walk(outDir)).filter((file) => file.endsWith(".html"));
const pages = new Map();
for (const file of htmlFiles) {
    const html = await readFile(file, "utf8");
    pages.set(file, parseHtml(html));
}

const broken = [];
let checkedLinks = 0;
let checkedFragments = 0;

for (const [file, page] of pages) {
    for (const id of page.duplicateIds) {
        broken.push(`${relative(outDir, file)}: duplicate id ${JSON.stringify(id)}`);
    }
    for (const link of page.links) {
        if (isIgnored(link.value)) continue;
        const base = `https://psan3333.ru/${relative(outDir, file).split(sep).join("/")}`;
        let url;
        try {
            url = new URL(link.value, base);
        } catch {
            broken.push(`${relative(outDir, file)}: invalid URL ${JSON.stringify(link.value)}`);
            continue;
        }
        if (url.protocol !== "http:" && url.protocol !== "https:") continue;
        if (!SITE_HOSTS.has(url.hostname)) continue;
        checkedLinks += 1;

        const decodedPath = decodeURIComponent(url.pathname);
        let found = null;
        for (const candidate of targetPaths(decodedPath)) {
            if (await existsAsFile(candidate)) {
                found = candidate;
                break;
            }
        }
        if (!found) {
            broken.push(`${relative(outDir, file)}: ${link.tag}[${link.attr}]=${JSON.stringify(link.value)} -> missing ${decodedPath}`);
            continue;
        }
        if (url.hash && url.hash.length > 1) {
            const fragment = decodeURIComponent(url.hash.slice(1));
            const targetPage = pages.get(found) ?? pages.get(join(found, "index.html"));
            if (targetPage) {
                checkedFragments += 1;
                if (!targetPage.ids.has(fragment)) {
                    broken.push(`${relative(outDir, file)}: ${link.value} -> missing anchor #${fragment} in ${relative(outDir, found)}`);
                }
            }
        }
    }
}

// Verify every statically exported route directory has an index.html and that
// the public endpoints resolve as files.
const requiredFiles = [
    "index.html",
    "404.html",
    "robots.txt",
    "sitemap.xml",
    "rss.xml",
    "CNAME",
    "about_me/index.html",
    "en/tutorials/index.html",
    "en/tutorials/math/index.html",
    "en/tutorials/math/math-for-deep-learning-in-depth/index.html",
];
for (const required of requiredFiles) {
    if (!(await existsAsFile(join(outDir, required)))) {
        broken.push(`required export file missing: ${required}`);
    }
}

const lessonDir = join(
    outDir,
    "en/tutorials/math/math-for-deep-learning-in-depth",
);
for (const entry of await readdir(lessonDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (!(await existsAsFile(join(lessonDir, entry.name, "index.html")))) {
        broken.push(`lesson directory without index.html: ${entry.name}`);
    }
}

if (broken.length > 0) {
    console.error(`Static export verification failed with ${broken.length} problem(s):`);
    for (const problem of broken.slice(0, 100)) console.error(`  - ${problem}`);
    if (broken.length > 100) console.error(`  … and ${broken.length - 100} more`);
    process.exit(1);
}

console.log(
    `Verified static export: ${htmlFiles.length} HTML pages, ${checkedLinks} internal links/assets, ${checkedFragments} anchors — no broken paths.`,
);
