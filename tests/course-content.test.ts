import katex from "katex";
import { describe, expect, it } from "vitest";
import {
    COURSE,
    COURSE_HREF,
    LESSONS,
    TOTAL_INTERACTIVE_LABS,
    TOTAL_LESSONS,
    TOTAL_MINUTES,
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
        expect(TOTAL_MINUTES).toBe(8915);
        expect(TOTAL_INTERACTIVE_LABS).toBe(39);
        expect(LIBRARY_STATS).toMatchObject({
            courses: 1,
            modules: 28,
            lessons: 189,
            labs: 39,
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
        expect(interactiveBlocks).toHaveLength(39);
        expect(new Set(interactiveBlocks).size).toBeGreaterThanOrEqual(20);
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
        expect(lessonHref(first!.slug)).toBe(`${COURSE_HREF}/why-deep-math`);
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
                    output: "htmlAndMathml",
                });
            } catch (error) {
                texErrors.push(
                    `${where}: ${error instanceof Error ? error.message : String(error)}`,
                );
            }
        };

        for (const [path, value] of strings) {
            if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\r\n\t]/.test(value)) {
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
