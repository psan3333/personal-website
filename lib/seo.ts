import type { Lesson, Module } from "@/lib/course/types";
import {
    COURSE,
    COURSE_FAQS,
    COURSE_HREF,
    CURRICULUM_PHASES,
    LESSONS,
    TOTAL_LESSONS,
    TOTAL_MINUTES,
    lessonHref,
} from "@/lib/course/data";
import { COURSES } from "@/lib/courses";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

type JsonNode = Record<string, unknown>;

const PERSON_ID = `${SITE_URL}/#person`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function personNode(): JsonNode {
    return {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Alexey Tsarev",
        url: absoluteUrl("/about_me"),
    };
}

export function organizationNode(): JsonNode {
    return {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        url: absoluteUrl("/"),
        founder: { "@id": PERSON_ID },
    };
}

export function websiteNode(): JsonNode {
    return {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: absoluteUrl("/"),
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": ORGANIZATION_ID },
    };
}

export function collectionPageNode({
    name,
    description,
    path,
}: {
    name: string;
    description: string;
    path: string;
}): JsonNode {
    const url = absoluteUrl(path);
    return {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        author: { "@id": PERSON_ID },
        publisher: { "@id": ORGANIZATION_ID },
    };
}

export function breadcrumbNode(
    items: { name: string; path: string }[],
): JsonNode {
    return {
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: absoluteUrl(item.path),
        })),
    };
}

export function itemListNode(
    name: string,
    items: { name: string; path: string }[],
): JsonNode {
    return {
        "@type": "ItemList",
        name,
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            url: absoluteUrl(item.path),
        })),
    };
}

export function courseNode(): JsonNode {
    const url = absoluteUrl(COURSE_HREF);
    return {
        "@type": "Course",
        "@id": `${url}#course`,
        name: COURSE.title,
        description: COURSE.description,
        url,
        courseCode: "M0–M27",
        inLanguage: "en",
        educationalLevel: COURSE.level,
        coursePrerequisites: COURSE.prerequisites.join(", "),
        isAccessibleForFree: true,
        teaches: COURSE.outcomes,
        provider: { "@id": ORGANIZATION_ID },
        author: { "@id": PERSON_ID },
        hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "online",
            courseWorkload: `PT${Math.round(TOTAL_MINUTES / 60)}H`,
        },
        syllabusSections: CURRICULUM_PHASES.map((phase, index) => ({
            "@type": "Syllabus",
            name: `${phase.range} — ${phase.title}`,
            description: phase.description,
            url: absoluteUrl(`${COURSE_HREF}#phase-${index}`),
            inLanguage: "en",
        })),
    };
}

export function courseFaqNode(): JsonNode {
    const url = absoluteUrl(COURSE_HREF);
    return {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url: absoluteUrl(`${COURSE_HREF}#faq`),
        inLanguage: "en",
        mainEntity: COURSE_FAQS.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
            },
        })),
    };
}

export function learningResourceNode(
    lesson: Lesson,
    module: Module,
    index: number,
): JsonNode {
    const url = absoluteUrl(lessonHref(lesson.slug));
    return {
        "@type": "LearningResource",
        "@id": `${url}#learning-resource`,
        name: `${lesson.id} · ${lesson.title}`,
        headline: lesson.title,
        description: lesson.description,
        url,
        mainEntityOfPage: url,
        inLanguage: "en",
        learningResourceType:
            lesson.kind === "checkpoint" ? "Checkpoint" : "Lesson",
        educationalLevel: lesson.level,
        timeRequired: `PT${lesson.durationMinutes}M`,
        position: index + 1,
        isPartOf: { "@id": `${absoluteUrl(COURSE_HREF)}#course` },
        about: {
            "@type": "Thing",
            name: `${module.id} · ${module.title}`,
        },
        teaches: lesson.objectives,
        author: { "@id": PERSON_ID },
        publisher: { "@id": ORGANIZATION_ID },
    };
}

export function graph(nodes: JsonNode[]): JsonNode {
    return {
        "@context": "https://schema.org",
        "@graph": nodes,
    };
}

export function courseListItems() {
    return COURSES.map((course) => ({
        name: course.title,
        path: course.href,
    }));
}

export function lessonListItems() {
    return LESSONS.map((lesson) => ({
        name: `${lesson.id} · ${lesson.title}`,
        path: lessonHref(lesson.slug),
    }));
}

export function homeGraph(): JsonNode {
    return graph([
        organizationNode(),
        personNode(),
        websiteNode(),
        collectionPageNode({
            name: `${SITE_NAME} — Mathematics for Deep Learning`,
            description: SITE_DESCRIPTION,
            path: "/",
        }),
        itemListNode("Courses", courseListItems()),
        courseNode(),
    ]);
}

export function tutorialsGraph(): JsonNode {
    return graph([
        organizationNode(),
        personNode(),
        collectionPageNode({
            name: "Tutorials — psan3333",
            description:
                "Deep, theory-first courses and tutorials in mathematics and computing.",
            path: "/en/tutorials",
        }),
        breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Tutorials", path: "/en/tutorials" },
        ]),
        itemListNode("Courses", courseListItems()),
        courseNode(),
    ]);
}

export function trackGraph(): JsonNode {
    return graph([
        organizationNode(),
        personNode(),
        collectionPageNode({
            name: "Mathematics — Tutorials — psan3333",
            description:
                "The mathematics track: a theory-first path from high-school algebra to the analysis, probability and optimization behind deep learning.",
            path: "/en/tutorials/math",
        }),
        breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Tutorials", path: "/en/tutorials" },
            { name: "Mathematics", path: "/en/tutorials/math" },
        ]),
        itemListNode("Mathematics courses", courseListItems()),
        courseNode(),
    ]);
}

export function courseOverviewGraph(): JsonNode {
    return graph([
        organizationNode(),
        personNode(),
        collectionPageNode({
            name: `${COURSE.title} — psan3333`,
            description: COURSE.description,
            path: COURSE_HREF,
        }),
        breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Tutorials", path: "/en/tutorials" },
            { name: "Mathematics", path: "/en/tutorials/math" },
            { name: COURSE.title, path: COURSE_HREF },
        ]),
        courseNode(),
        courseFaqNode(),
        itemListNode(
            `${COURSE.title} syllabus (${TOTAL_LESSONS} lessons)`,
            lessonListItems(),
        ),
    ]);
}

export function lessonGraph(
    lesson: Lesson,
    module: Module,
    index: number,
): JsonNode {
    return graph([
        organizationNode(),
        personNode(),
        breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Tutorials", path: "/en/tutorials" },
            { name: "Mathematics", path: "/en/tutorials/math" },
            { name: COURSE.title, path: COURSE_HREF },
            { name: `${lesson.id} · ${lesson.title}`, path: lessonHref(lesson.slug) },
        ]),
        courseNode(),
        learningResourceNode(lesson, module, index),
    ]);
}
