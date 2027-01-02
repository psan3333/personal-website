import katex from "katex";
import { describe, expect, it } from "vitest";
import {
    COURSE,
    COURSE_HREF,
    LESSONS,
    TOTAL_INTERACTIVE_LABS,
    TOTAL_LADDER_PROBLEMS,
    TOTAL_LESSONS,
    TOTAL_MINUTES,
    TOTAL_MODULES,
    findLesson,
    getLessonLocation,
    lessonHref,
} from "@/lib/course/data";
import { COURSES, LIBRARY_STATS } from "@/lib/courses";
import { SITE_DESCRIPTION, absoluteUrl } from "@/lib/site";
import type { InteractiveName } from "@/lib/course/types";

const INTERACTIVE_NAMES: InteractiveName[] = [
    "absolute-value",
    "function-transform",
    "unit-circle",
    "series",
    "conic",
    "set-venn",
    "logic",
    "binomial",
    "vector-playground",
    "matrix-transform",
    "eigen-explorer",
    "derivative-explorer",
    "riemann-integral",
    "ode-explorer",
    "gradient-descent",
    "distribution-explorer",
    "bayes-update",
    "softmax-explorer",
    "fourier-series",
    "kernel-ridge",
    "optimal-transport",
    "fisher-geometry",
    "tensor-slices",
    "limit-explorer",
    "taylor-lab",
    "vector-field",
    "autodiff-graph",
    "clt-convolution",
    "entropy-explorer",
    "concentration-bounds",
    "bias-variance",
    "optimizer-compare",
    "brownian-sde",
    "kernel-gp",
    "dft-aliasing",
    "variational-euler",
];

type Segment = { type: "text" | "math"; value: string };

/** Mirrors components/math/InlineText.tsx's `$...$` splitting. */
function splitMath(text: string): Segment[] {
    const segments: Segment[] = [];
    let buffer = "";
    let i = 0;
    const flush = () => {
        if (buffer) {
            segments.push({ type: "text", value: buffer });
            buffer = "";
        }
    };
    while (i < text.length) {
        if (text[i] === "$") {
            let j = i + 1;
            let escaped = false;
            while (j < text.length) {
                if (text[j] === "\\" && !escaped) {
                    escaped = true;
                    j++;
                    continue;
                }
                if (text[j] === "$" && !escaped) break;
                escaped = false;
                j++;
            }
            if (j < text.length) {
                flush();
                segments.push({ type: "math", value: text.slice(i + 1, j) });
                i = j + 1;
                continue;
            }
        }
        buffer += text[i];
        i++;
    }
    flush();
    return segments;
}

function collectStrings(value: unknown, path: string, out: [string, string][]) {
    if (typeof value === "string") {
        out.push([path, value]);
        return;
    }
    if (Array.isArray(value)) {
        value.forEach((item, index) =>
            collectStrings(item, `${path}[${index}]`, out),
        );
        return;
    }
    if (value && typeof value === "object") {
        for (const [key, child] of Object.entries(value)) {
            collectStrings(child, `${path}.${key}`, out);
        }
    }
}

describe("course content integrity", () => {
    it("registers 28 modules and the full 189-page curriculum", () => {
        expect(COURSE.modules).toHaveLength(28);
        expect(COURSE.modules.map((courseModule) => courseModule.id)).toEqual(
            Array.from({ length: 28 }, (_, index) => `M${index}`),
        );
        expect(COURSE.modules.every((courseModule) => courseModule.published)).toBe(true);
        expect(COURSE.modules[0].layer).toBe(0);
        expect(Math.max(...COURSE.modules.map((courseModule) => courseModule.layer))).toBe(26);
        expect(TOTAL_LESSONS).toBe(189);
        expect(TOTAL_MINUTES).toBe(10427);
        expect(TOTAL_INTERACTIVE_LABS).toBe(228);
        expect(TOTAL_LADDER_PROBLEMS).toBe(1512);
        expect(TOTAL_MODULES).toBe(28);
        expect(LIBRARY_STATS).toMatchObject({
            courses: 1,
            modules: 28,
            lessons: 189,
            labs: 228,
        });
        expect(COURSES[0].href).toBe(COURSE_HREF);
    });

    it("gives every module a checkpoint and consistent lesson structure", () => {
        const slugs = new Set<string>();
        const ids = new Set<string>();

        for (const courseModule of COURSE.modules) {
            expect(courseModule.lessons.length).toBeGreaterThanOrEqual(5);
            expect(courseModule.lessons.length).toBeLessThanOrEqual(8);
            const last = courseModule.lessons[courseModule.lessons.length - 1];
            expect(last.kind).toBe("checkpoint");
            expect(last.id).toBe(`C${courseModule.id.slice(1)}`);

            for (const lesson of courseModule.lessons) {
                expect(ids.has(lesson.id)).toBe(false);
                expect(slugs.has(lesson.slug)).toBe(false);
                ids.add(lesson.id);
                slugs.add(lesson.slug);
                expect(lesson.slug).toMatch(/^[a-z0-9-]+$/);
                expect(lesson.durationMinutes).toBeGreaterThan(0);
                expect(lesson.objectives.length).toBeGreaterThan(0);
                expect(lesson.sections.length).toBeGreaterThanOrEqual(
                    lesson.kind === "checkpoint" ? 2 : 3,
                );
                const sectionIds = new Set(lesson.sections.map((s) => s.id));
                expect(sectionIds.size).toBe(lesson.sections.length);
                for (const section of lesson.sections) {
                    expect(section.blocks.length).toBeGreaterThan(0);
                }
            }
        }

        expect(LESSONS).toHaveLength(189);
        expect(slugs.size).toBe(189);
        expect(ids.size).toBe(189);
    });

    it("keeps every quiz, homework task and interactive lab valid", () => {
        const interactiveBlocks: string[] = [];
        for (const lesson of LESSONS) {
            for (const section of lesson.sections) {
                for (const block of section.blocks) {
                    if (block.type === "quiz") {
                        expect(block.options.length).toBeGreaterThanOrEqual(2);
                        expect(block.answer).toBeGreaterThanOrEqual(0);
                        expect(block.answer).toBeLessThan(block.options.length);
                        expect(block.question.trim().length).toBeGreaterThan(0);
                        expect(block.explanation.trim().length).toBeGreaterThan(0);
                    }
                    if (block.type === "homework") {
                        expect(block.tasks.length).toBeGreaterThan(0);
                        for (const task of block.tasks) {
                            expect(task.title.trim().length).toBeGreaterThan(0);
                            expect(task.prompt.trim().length).toBeGreaterThan(0);
                            expect(task.criteria.length).toBeGreaterThan(0);
                        }
                    }
                    if (block.type === "interactive") {
                        expect(INTERACTIVE_NAMES).toContain(block.name);
                        interactiveBlocks.push(block.name);
                    }
                }
            }
        }
        expect(interactiveBlocks).toHaveLength(228);
        expect(new Set(interactiveBlocks).size).toBe(36);
    });

    it("adds prerequisite bridges, example carousels and coding lab carousels to every lesson", () => {
        for (const lesson of LESSONS) {
            const bridgeSection = lesson.sections.find(
                (section) => section.id === "before-you-start",
            );
            expect(bridgeSection, lesson.id).toBeDefined();
            const bridge = bridgeSection?.blocks.find(
                (block) => block.type === "prerequisite-bridge",
            );
            expect(bridge, lesson.id).toBeDefined();
            if (bridge && bridge.type === "prerequisite-bridge") {
                expect(bridge.intro.length, lesson.id).toBeGreaterThan(60);
                expect(bridge.assumes.length, lesson.id).toBeGreaterThanOrEqual(3);
                expect(bridge.glossary.length, lesson.id).toBeGreaterThanOrEqual(3);
                expect(bridge.check.question.length, lesson.id).toBeGreaterThan(10);
                expect(bridge.check.answer.length, lesson.id).toBeGreaterThan(10);
                expect(bridge.links, `${lesson.id}: bridge links`).toBeDefined();
                if (lesson.id !== "L0.1") {
                    expect(bridge.links?.length ?? 0, `${lesson.id}: bridge links`).toBeGreaterThan(0);
                }
                for (const link of bridge.links ?? []) {
                    expect(link.href.startsWith(COURSE_HREF), `${lesson.id}: ${link.href}`).toBe(true);
                    expect(link.href.endsWith("/"), `${lesson.id}: ${link.href}`).toBe(true);
                    expect(link.label.trim().length, lesson.id).toBeGreaterThan(3);
                }
            }

            const depth = lesson.sections.find((section) => section.id === "in-depth");
            expect(depth, lesson.id).toBeDefined();
            const blocks = depth?.blocks ?? [];
            expect(blocks.some((block) => block.type === "formula")).toBe(true);
            expect(blocks.some((block) => block.type === "subheading")).toBe(true);
            expect(
                JSON.stringify(blocks),
                `${lesson.id}: boilerplate deep dive`,
            ).not.toContain("Formula anatomy and a boundary audit");
            expect(
                JSON.stringify(blocks),
                `${lesson.id}: boilerplate deep dive`,
            ).not.toContain("How to read the central statement");
            const examples = blocks.filter((block) => block.type === "example");
            expect(examples.length, lesson.id).toBeGreaterThanOrEqual(1);
            expect(examples.every((block) => block.steps && block.steps.length > 0)).toBe(true);
            expect(blocks.some((block) => block.type === "interactive")).toBe(true);
            const ladder = blocks.find((block) => block.type === "problem-ladder");
            expect(ladder, lesson.id).toBeDefined();
            if (ladder && ladder.type === "problem-ladder") {
                expect(ladder.groups.map((group) => group.tier)).toEqual([
                    "warm-up",
                    "core",
                    "challenge",
                    "real-world",
                ]);
                const problems = ladder.groups.flatMap((group) => group.problems);
                expect(problems.length, lesson.id).toBeGreaterThanOrEqual(8);
                for (const problem of problems) {
                    expect(problem.prompt.length).toBeGreaterThan(30);
                    expect(problem.hint, `${lesson.id}:${problem.title}`).toBeTruthy();
                    expect(problem.steps.length, `${lesson.id}:${problem.title}`).toBeGreaterThan(0);
                    expect(problem.result, `${lesson.id}:${problem.title}`).toBeTruthy();
                }
            }
            const codeBlock = blocks.find((block) => block.type === "code");
            expect(codeBlock, lesson.id).toBeDefined();
            if (codeBlock && codeBlock.type === "code") {
                expect(codeBlock.starter.length).toBeGreaterThan(20);
                expect(codeBlock.solution.length).toBeGreaterThan(40);
                expect(codeBlock.solution).not.toEqual(codeBlock.starter);
                expect(codeBlock.checks?.length ?? 0).toBeGreaterThanOrEqual(3);
                expect(codeBlock.variants?.length ?? 0).toBeGreaterThanOrEqual(3);
                for (const variant of codeBlock.variants ?? []) {
                    expect(variant.starter.length, `${lesson.id}:${variant.title}`).toBeGreaterThan(20);
                    expect(variant.solution.length, `${lesson.id}:${variant.title}`).toBeGreaterThan(40);
                    expect(variant.solution, `${lesson.id}:${variant.title}`).not.toEqual(
                        variant.starter,
                    );
                    expect(variant.checks?.length ?? 0, `${lesson.id}:${variant.title}`).toBeGreaterThanOrEqual(3);
                }
            }
        }
    });

    it("gives every worked example a carousel of 3–4 same-topic variants", () => {
        let exampleCount = 0;
        for (const lesson of LESSONS) {
            for (const section of lesson.sections) {
                for (const block of section.blocks) {
                    if (block.type !== "example") continue;
                    exampleCount += 1;
                    expect(block.steps && block.steps.length > 0, `${lesson.id}:${block.title}`).toBe(true);
                    expect(block.variants?.length ?? 0, `${lesson.id}:${block.title}`).toBeGreaterThanOrEqual(3);
                    expect(block.variants?.length ?? 0, `${lesson.id}:${block.title}`).toBeLessThanOrEqual(4);
                    for (const variant of block.variants ?? []) {
                        expect(variant.title.trim().length, `${lesson.id}:${block.title}`).toBeGreaterThan(3);
                        expect(variant.text.trim().length, `${lesson.id}:${block.title}`).toBeGreaterThan(10);
                        expect(variant.steps && variant.steps.length > 0, `${lesson.id}:${variant.title}`).toBe(true);
                        expect(variant.result?.trim().length ?? 0, `${lesson.id}:${variant.title}`).toBeGreaterThan(2);
                    }
                }
            }
        }
        expect(exampleCount).toBeGreaterThanOrEqual(408);
    });

    it("keeps bridges, deep dives, pitfalls and carousel labs lesson-specific", () => {
        const stalePhrases = [
            "from its defining objects",
            "This lesson introduces the ideas from scratch",
            "Formula anatomy and a boundary audit",
            "compresses the main procedure of this lesson",
            "From the formal relation",
            "Use that sentence as a map",
            "determines how pipelines behave at scale",
        ];
        const stopwordTerms = new Set(["and", "or", "not", "if", "then", "the", "a", "an"]);
        const allStrings: [string, string][] = [];
        collectStrings(COURSE, "COURSE", allStrings);
        for (const [path, value] of allStrings) {
            expect(/[。，；：（）]/.test(value), `${path}: CJK punctuation`).toBe(false);
        }

        for (const lesson of LESSONS) {
            const bridgeSection = lesson.sections.find((section) => section.id === "before-you-start");
            const bridge = bridgeSection?.blocks.find((block) => block.type === "prerequisite-bridge");
            expect(bridge?.type, lesson.id).toBe("prerequisite-bridge");
            if (bridge && bridge.type === "prerequisite-bridge") {
                for (const phrase of stalePhrases) {
                    expect(bridge.intro, `${lesson.id}: ${phrase}`).not.toContain(phrase);
                }
                expect(new Set(bridge.assumes.map((line) => line.trim())).size, lesson.id).toBe(
                    bridge.assumes.length,
                );
                const terms = new Set<string>();
                const meanings = new Set<string>();
                for (const entry of bridge.glossary) {
                    const term = entry.term.trim();
                    const meaning = entry.meaning.trim();
                    expect(term.length, `${lesson.id}: glossary term`).toBeGreaterThanOrEqual(2);
                    expect(stopwordTerms.has(term.toLowerCase()), `${lesson.id}: ${term}`).toBe(false);
                    expect(meaning.length, `${lesson.id}: ${term}`).toBeGreaterThanOrEqual(18);
                    expect(meaning.toLowerCase(), `${lesson.id}: ${term}`).not.toBe(term.toLowerCase());
                    expect(terms.has(term.toLowerCase()), `${lesson.id}: duplicate term ${term}`).toBe(false);
                    const meaningKey = meaning.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
                    expect(meanings.has(meaningKey), `${lesson.id}: duplicate meaning for ${term}`).toBe(false);
                    terms.add(term.toLowerCase());
                    meanings.add(meaningKey);
                }
            }

            const depth = lesson.sections.find((section) => section.id === "in-depth");
            const blocks = depth?.blocks ?? [];
            const firstExampleIndex = blocks.findIndex((block) => block.type === "example");
            const deepDiveText = JSON.stringify(
                firstExampleIndex >= 0 ? blocks.slice(0, firstExampleIndex) : blocks,
            );
            for (const phrase of stalePhrases) {
                expect(deepDiveText, `${lesson.id}: ${phrase}`).not.toContain(phrase);
            }
            const pitfallsIndex = blocks.findIndex(
                (block) => block.type === "subheading" && block.text === "Pitfalls to check before moving on",
            );
            expect(pitfallsIndex, `${lesson.id}: pitfalls heading`).toBeGreaterThanOrEqual(0);
            const pitfallList = blocks[pitfallsIndex + 1];
            expect(pitfallList?.type, lesson.id).toBe("list");
            if (pitfallList && pitfallList.type === "list") {
                expect(pitfallList.items.length, lesson.id).toBeGreaterThanOrEqual(3);
                for (const item of pitfallList.items) {
                    expect(item.trim().length, `${lesson.id}: pitfall`).toBeGreaterThanOrEqual(25);
                    expect(item, `${lesson.id}: generic fallback`).not.toContain("Test one simple input for");
                }
                const cores = pitfallList.items.map((item) =>
                    item.toLowerCase().replace(/^(common misconception|watch out|check the subtle point|also keep in mind):\s*/, ""),
                );
                expect(new Set(cores).size, `${lesson.id}: duplicate pitfalls`).toBe(cores.length);
            }

            for (const block of blocks) {
                if (block.type !== "example") continue;
                const titles = block.variants?.map((variant) => variant.title.trim().toLowerCase()) ?? [];
                const prompts = block.variants?.map((variant) => variant.text.trim().toLowerCase()) ?? [];
                expect(new Set(titles).size, `${lesson.id}:${block.title} duplicate variant titles`).toBe(titles.length);
                expect(new Set(prompts).size, `${lesson.id}:${block.title} duplicate variant prompts`).toBe(prompts.length);
                expect(prompts, `${lesson.id}:${block.title}`).not.toContain(block.text.trim().toLowerCase());
            }

            const codeBlock = blocks.find((block) => block.type === "code");
            expect(codeBlock, lesson.id).toBeDefined();
            if (codeBlock && codeBlock.type === "code") {
                const labs = [
                    { title: codeBlock.title, prompt: codeBlock.prompt, solution: codeBlock.solution },
                    ...(codeBlock.variants ?? []).map((variant) => ({
                        title: variant.title,
                        prompt: variant.prompt,
                        solution: variant.solution,
                    })),
                ];
                expect(labs.length, `${lesson.id}: coding carousel`).toBeGreaterThanOrEqual(4);
                expect(new Set(labs.map((lab) => lab.title.trim().toLowerCase())).size, `${lesson.id}: lab titles`).toBe(labs.length);
                expect(new Set(labs.map((lab) => lab.prompt.trim().toLowerCase())).size, `${lesson.id}: lab prompts`).toBe(labs.length);
                expect(new Set(labs.map((lab) => lab.solution.trim())).size, `${lesson.id}: lab solutions`).toBe(labs.length);
                for (const lab of labs) {
                    expect(lab.prompt.trim().length, `${lesson.id}:${lab.title}`).toBeGreaterThan(40);
                    expect(lab.solution, `${lesson.id}:${lab.title}`).not.toContain("# Variant");
                }
            }
        }
    });

    it("resolves lesson navigation, locations and static params", () => {
        const first = findLesson("why-deep-math");
        expect(first?.id).toBe("L0.1");
        const firstLocation = getLessonLocation("why-deep-math");
        expect(firstLocation?.previous).toBeUndefined();
        expect(firstLocation?.module.id).toBe("M0");
        expect(firstLocation?.total).toBe(TOTAL_LESSONS);
        expect(firstLocation?.next?.id).toBe("L0.2");

        const lastLesson = LESSONS[LESSONS.length - 1];
        const lastLocation = getLessonLocation(lastLesson.slug);
        expect(lastLocation?.next).toBeUndefined();
        expect(lastLocation?.previous).toBeDefined();
        expect(lastLocation?.module.id).toBe("M27");
        expect(lessonHref(first!.slug)).toBe(`${COURSE_HREF}why-deep-math/`);
    });

    it("contains valid TeX, no control characters and no unsupported display delimiters", () => {
        const strings: [string, string][] = [];
        collectStrings(COURSE, "COURSE", strings);

        const texErrors: string[] = [];
        const textErrors: string[] = [];

        const checkTex = (tex: string, where: string) => {
            if (!tex.trim()) {
                texErrors.push(`${where}: empty TeX`);
                return;
            }
            try {
                katex.renderToString(tex, {
                    throwOnError: true,
                    strict: "ignore",
                    output: "mathml",
                });
            } catch (error) {
                texErrors.push(
                    `${where}: ${error instanceof Error ? error.message : String(error)}`,
                );
            }
        };

        for (const [path, value] of strings) {
            const isCode = path.endsWith(".starter") || path.endsWith(".solution");
            const pattern = isCode
                ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\r]/
                : /[\u0000-\u0008\u000b\u000c\u000e-\u001f\r\n\t]/;
            if (pattern.test(value)) {
                textErrors.push(`${path}: contains control characters`);
            }
            if (value.includes("$$")) {
                textErrors.push(`${path}: contains unsupported $$ display math`);
            }
            if (/\\\[|\\\]/.test(value)) {
                textErrors.push(`${path}: contains unsupported \\[...\\] display math`);
            }
            if (path.endsWith(".tex")) {
                if (!value.includes("$")) checkTex(value, path);
                continue;
            }
            for (const segment of splitMath(value)) {
                if (segment.type === "math") checkTex(segment.value, path);
            }
        }

        expect(textErrors).toEqual([]);
        expect(texErrors).toEqual([]);
    }, 20_000);

    it("keeps site metadata and course copy free of stale release wording", () => {
        expect(SITE_DESCRIPTION.toLowerCase()).not.toContain("free");
        expect(SITE_DESCRIPTION.toLowerCase()).not.toContain("no account");
        expect(absoluteUrl("/")).toBe("https://psan3333.ru/");
        expect(absoluteUrl(COURSE_HREF)).toBe(
            "https://psan3333.ru/en/tutorials/math/math-for-deep-learning-in-depth/",
        );
        const m0 = COURSE.modules[0].lessons[0];
        const m0Text = JSON.stringify(m0);
        expect(m0Text).not.toContain("Modules M0–M2");
        expect(m0Text).not.toContain("10 prerequisite layers");
    });
});
