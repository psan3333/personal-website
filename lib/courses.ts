import {
    COURSE,
    COURSE_HREF,
    CURRICULUM_PHASES,
    TOTAL_INTERACTIVE_LABS,
    TOTAL_LESSONS,
    TOTAL_MINUTES,
    TRACK,
} from "@/lib/course/data";

export type CourseSummary = {
    id: string;
    track: string;
    trackSlug: string;
    title: string;
    description: string;
    href: string;
    level: string;
    status: "Complete" | "In development";
    moduleCount: number;
    lessonCount: number;
    labCount: number;
    hours: number;
    tags: string[];
    featured?: boolean;
    outcomes?: string[];
    phases?: { range: string; title: string; description: string }[];
};

/**
 * Central course registry.
 *
 * The homepage, tutorials index and track pages render from this list, so adding
 * a new course only requires registering it here and in lib/course/data.ts (or a
 * future course registry). Layouts are grid-based and do not depend on the
 * current course count.
 */
export const COURSES: CourseSummary[] = [
    {
        id: COURSE.slug,
        track: COURSE.trackTitle,
        trackSlug: TRACK,
        title: COURSE.title,
        description: COURSE.description,
        href: COURSE_HREF,
        level: COURSE.level,
        status: "Complete",
        moduleCount: COURSE.modules.length,
        lessonCount: TOTAL_LESSONS,
        labCount: TOTAL_INTERACTIVE_LABS,
        hours: Math.round(TOTAL_MINUTES / 60),
        tags: COURSE.tags,
        featured: true,
        outcomes: COURSE.outcomes,
        phases: CURRICULUM_PHASES,
    },
];

export const LIBRARY_STATS = {
    courses: COURSES.length,
    modules: COURSES.reduce((sum, course) => sum + course.moduleCount, 0),
    lessons: COURSES.reduce((sum, course) => sum + course.lessonCount, 0),
    labs: COURSES.reduce((sum, course) => sum + course.labCount, 0),
    hours: COURSES.reduce((sum, course) => sum + course.hours, 0),
};

export const FEATURED_COURSES = COURSES.filter((course) => course.featured);
export const OTHER_COURSES = COURSES.filter((course) => !course.featured);

export const TRACKS = [
    {
        slug: TRACK,
        name: COURSE.trackTitle,
        href: `/en/tutorials/${TRACK}/`,
        description:
            "A complete theory-first path from high-school algebra to the analysis, probability and optimization behind deep learning.",
        courseCount: COURSES.filter((course) => course.trackSlug === TRACK).length,
    },
];
