import { readdir, rm, stat } from "node:fs/promises";
import { join } from "node:path";

const outDir = join(process.cwd(), "out");
let removedFiles = 0;
let removedBytes = 0;

async function walk(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = join(dir, entry.name);
        if (entry.isDirectory()) {
            await walk(fullPath);
            continue;
        }
        if (!entry.name.endsWith(".txt")) continue;

        // Keep public text files such as robots.txt. Everything else ending in
        // .txt in an App Router static export is an RSC navigation payload.
        if (
            entry.name === "index.txt" ||
            entry.name.startsWith("__next.")
        ) {
            const info = await stat(fullPath);
            removedBytes += info.size;
            await rm(fullPath);
            removedFiles += 1;
        }
    }
}

await walk(outDir);
console.log(
    `Removed ${removedFiles} RSC payload files (${(
        removedBytes /
        (1024 * 1024)
    ).toFixed(1)} MB) from out/`,
);
