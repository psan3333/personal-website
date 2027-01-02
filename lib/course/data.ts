import courseMeta from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/course.json";
import { m0Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m0";
import { m1Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m1";
import { m2Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m2";
import { m3Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m3";
import { m4Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m4";
import { m5Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m5";
import { m6Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m6";
import { m7Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m7";
import { m8Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m8";
import { m9Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m9";
import { m10Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m10";
import { m11Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m11";
import { m12Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m12";
import { m13Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m13";
import { m14Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m14";
import { m15Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m15";
import { m16Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m16";
import { m17Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m17";
import { m18Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m18";
import { m19Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m19";
import { m20Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m20";
import { m21Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m21";
import { m22Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m22";
import { m23Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m23";
import { m24Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m24";
import { m25Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m25";
import { m26Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m26";
import { m27Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m27";
import { enrichLesson } from "@/lib/course/enrich";
import type { Lesson, LessonLocation, Module } from "@/lib/course/types";

export const LOCALE = "en";
export const TRACK = "math";
export const COURSE_SLUG = "math-for-deep-learning-in-depth";

export const COURSE = {
    ...courseMeta,
    modules: [
        m0Module,
        m1Module,
        m2Module,
        m3Module,
        m4Module,
        m5Module,
        m6Module,
        m7Module,
        m8Module,
        m9Module,
        m10Module,
        m11Module,
        m12Module,
        m13Module,
        m14Module,
        m15Module,
        m16Module,
        m17Module,
        m18Module,
        m19Module,
        m20Module,
        m21Module,
        m22Module,
        m23Module,
        m24Module,
        m25Module,
        m26Module,
        m27Module,
    ].map((courseModule) => ({
        ...courseModule,
        lessons: courseModule.lessons.map(enrichLesson),
    })) satisfies Module[],
};

export const LESSONS: (Lesson & { moduleId: string; moduleTitle: string })[] =
    COURSE.modules.flatMap((module) =>
        module.lessons.map((lesson) => ({
            ...lesson,
            moduleId: module.id,
            moduleTitle: module.title,
        })),
    );

export const CURRICULUM_PHASES = [
    {
        range: "M0–M2",
        title: "Foundations: notation, precalculus & proof",
        description:
            "Reading theory, mathematical notation, study method, algebra, functions, series, geometry, sets, logic, combinatorics and asymptotics.",
    },
    {
        range: "M3–M8",
        title: "Linear algebra, geometry & tensors",
        description:
            "Vector spaces, matrices, inner products, spectral theory, SVD, quadratic forms, conditioning and multilinear maps.",
    },
    {
        range: "M9–M12",
        title: "Calculus, analysis & matrix calculus",
        description:
            "Single- and multivariable analysis, differential equations, dynamical systems, matrix calculus and automatic differentiation theory.",
    },
    {
        range: "M13–M18",
        title: "Probability, information & learning theory",
        description:
            "Probability, measure theory, statistics, information theory, concentration inequalities and statistical learning theory.",
    },
    {
        range: "M19–M27",
        title: "Optimization & advanced foundations",
        description:
            "Convex analysis, optimization algorithms, stochastic processes, optimal transport, functional analysis, geometry, Fourier analysis and optimal control.",
    },
];

export const TOTAL_LESSONS = LESSONS.length;

export const TOTAL_MINUTES = LESSONS.reduce(
    (sum, lesson) => sum + lesson.durationMinutes,
    0,
);

export const TOTAL_INTERACTIVE_LABS = COURSE.modules.reduce(
    (moduleSum, module) =>
        moduleSum +
        module.lessons.reduce(
            (lessonSum, lesson) =>
                lessonSum +
                lesson.sections.reduce(
                    (sectionSum, section) =>
                        sectionSum +
                        section.blocks.filter((block) => block.type === "interactive")
                            .length,
                    0,
                ),
            0,
        ),
    0,
);

export const TOTAL_LADDER_PROBLEMS = COURSE.modules.reduce(
    (moduleSum, module) =>
        moduleSum +
        module.lessons.reduce(
            (lessonSum, lesson) =>
                lessonSum +
                lesson.sections.reduce(
                    (sectionSum, section) =>
                        sectionSum +
                        section.blocks.reduce((blockSum, block) => {
                            if (block.type !== "problem-ladder") return blockSum;
                            return (
                                blockSum +
                                block.groups.reduce(
                                    (groupSum, group) =>
                                        groupSum + group.problems.length,
                                    0,
                                )
                            );
                        }, 0),
                    0,
                ),
            0,
        ),
    0,
);

export const TOTAL_MODULES = COURSE.modules.length;

export const COURSE_FAQS = [
    {
        question: "Who is Math for Deep Learning in Depth for?",
        answer: "It is for anyone who wants to read modern machine-learning papers with confidence and understand the mathematics behind them. The course starts from high-school algebra and builds the notation, proofs and tools needed for research-level deep learning theory.",
    },
    {
        question: "Do I need calculus or linear algebra before I start?",
        answer: "No. Only high-school algebra is assumed. Module M0 teaches the notation and study method, then M1–M2 rebuild functions, proof and combinatorics before linear algebra, calculus, probability and optimization are developed from the ground up.",
    },
    {
        question: "How long does the course take?",
        answer: `The course contains ${COURSE.modules.length} modules and ${TOTAL_LESSONS} pages, about ${Math.round(TOTAL_MINUTES / 60)} hours of reading and practice. Each module ends with a checkpoint so you can test whether the prerequisites are solid before moving on.`,
    },
    {
        question: "What is inside each lesson?",
        answer: "Every lesson combines theory and derivations with multiple worked examples, an interactive visualization, a coding exercise, common pitfalls, an explicit connection to machine learning, and an eight-problem ladder across warm-up, core, challenge and real-world tiers with hints and full solutions.",
    },
    {
        question: "Is the course free to read?",
        answer: "Yes. All lessons, interactive labs and solved problem ladders are available directly in the browser, with no account or paywall.",
    },
    {
        question: "Which mathematics topics are covered?",
        answer: "The curriculum spans notation and proof, algebra, linear algebra and tensors, single- and multivariable calculus, ODEs, matrix calculus and automatic differentiation theory, probability, measure theory, statistics, information theory, concentration inequalities, statistical learning theory, convex analysis, optimization, stochastic processes, optimal transport, functional analysis, information geometry, Fourier analysis and calculus of variations.",
    },
];

export const COURSE_HREF = `/${LOCALE}/tutorials/${TRACK}/${COURSE_SLUG}/`;

export function lessonHref(slug: string) {
    return `${COURSE_HREF}${slug}/`;
}

export type NavLesson = {
    id: string;
    slug: string;
    title: string;
    kind: "lesson" | "checkpoint";
    durationMinutes: number;
};

export type NavModule = {
    id: string;
    layer: number;
    title: string;
    lessons: NavLesson[];
};

export function getCourseNav(): NavModule[] {
    return COURSE.modules.map((mod) => ({
        id: mod.id,
        layer: mod.layer,
        title: mod.title,
        lessons: mod.lessons.map((lesson) => ({
            id: lesson.id,
            slug: lesson.slug,
            title: lesson.title,
            kind: lesson.kind ?? "lesson",
            durationMinutes: lesson.durationMinutes,
        })),
    }));
}

export function getCourse() {
    return COURSE;
}

export function findLesson(slug: string) {
    return LESSONS.find((lesson) => lesson.slug === slug);
}

export function getLessonLocation(slug: string): LessonLocation | null {
    const index = LESSONS.findIndex((lesson) => lesson.slug === slug);
    if (index === -1) return null;

    const entry = LESSONS[index];
    const mod = COURSE.modules.find((m) => m.id === entry.moduleId)!;
    const previousEntry = index > 0 ? LESSONS[index - 1] : undefined;
    const nextEntry = index < LESSONS.length - 1 ? LESSONS[index + 1] : undefined;

    return {
        lesson: entry,
        module: mod,
        index,
        total: LESSONS.length,
        previous: previousEntry
            ? { ...previousEntry, moduleId: previousEntry.moduleId }
            : undefined,
        next: nextEntry
            ? { ...nextEntry, moduleId: nextEntry.moduleId }
            : undefined,
    };
}
