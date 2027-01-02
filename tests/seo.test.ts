import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import {
    COURSE,
    COURSE_FAQS,
    COURSE_HREF,
    LESSONS,
    lessonHref,
} from "@/lib/course/data";
import {
    courseOverviewGraph,
    homeGraph,
    lessonGraph,
    tutorialsGraph,
    trackGraph,
} from "@/lib/seo";

function nodes(graph: unknown): Record<string, unknown>[] {
    return (graph as { "@graph": Record<string, unknown>[] })["@graph"];
}

function types(graph: unknown) {
    return nodes(graph).map((node) => node["@type"]);
}

describe("structured data", () => {
    it("describes the homepage as a website with a course collection", () => {
        const graph = homeGraph();
        expect(graph["@context"]).toBe("https://schema.org");
        expect(types(graph)).toEqual(
            expect.arrayContaining([
                "WebSite",
                "Organization",
                "Person",
                "CollectionPage",
                "ItemList",
                "Course",
            ]),
        );
        const course = nodes(graph).find((node) => node["@type"] === "Course");
        expect(course).toMatchObject({
            name: COURSE.title,
            url: `https://psan3333.ru${COURSE_HREF}`,
        });
    });

    it("includes breadcrumbs and course metadata on overview, track and tutorials pages", () => {
        for (const graph of [
            courseOverviewGraph(),
            trackGraph(),
            tutorialsGraph(),
        ]) {
            expect(types(graph)).toEqual(
                expect.arrayContaining([
                    "CollectionPage",
                    "BreadcrumbList",
                    "ItemList",
                    "Course",
                ]),
            );
        }
        const overview = courseOverviewGraph();
        const list = nodes(overview).find(
            (node) => node["@type"] === "ItemList",
        ) as { numberOfItems: number };
        expect(list.numberOfItems).toBe(LESSONS.length);
    });

    it("describes every lesson as a LearningResource inside the course", () => {
        const first = LESSONS[0];
        const courseModule = COURSE.modules[0];
        const graph = lessonGraph(first, courseModule, 0);
        expect(types(graph)).toEqual(
            expect.arrayContaining([
                "BreadcrumbList",
                "Course",
                "LearningResource",
            ]),
        );
        const resource = nodes(graph).find(
            (node) => node["@type"] === "LearningResource",
        );
        expect(resource).toMatchObject({
            name: `${first.id} · ${first.title}`,
            url: `https://psan3333.ru${lessonHref(first.slug)}`,
            position: 1,
            timeRequired: `PT${first.durationMinutes}M`,
        });
        expect(
            (resource?.isPartOf as Record<string, unknown>)?.["@id"],
        ).toBe(`https://psan3333.ru${COURSE_HREF}#course`);
    });

    it("enriches the course overview with syllabus sections and FAQs", () => {
        const overview = courseOverviewGraph();
        const course = nodes(overview).find(
            (node) => node["@type"] === "Course",
        ) as Record<string, unknown>;
        expect(course).toMatchObject({
            courseCode: "M0–M27",
            isAccessibleForFree: true,
            coursePrerequisites: "High-school algebra",
        });
        expect(course.syllabusSections).toHaveLength(5);
        expect(
            (course.syllabusSections as { "@type": string }[]).every(
                (section) => section["@type"] === "Syllabus",
            ),
        ).toBe(true);

        const faq = nodes(overview).find(
            (node) => node["@type"] === "FAQPage",
        ) as { mainEntity: { name: string; acceptedAnswer: unknown }[] };
        expect(faq.mainEntity).toHaveLength(COURSE_FAQS.length);
        expect(faq.mainEntity[0].name).toBe(COURSE_FAQS[0].question);
        expect(faq.mainEntity[0].acceptedAnswer).toMatchObject({
            "@type": "Answer",
            text: COURSE_FAQS[0].answer,
        });
    });

    it("emits a hostname-only Host directive in robots.txt", () => {
        expect(robots()).toMatchObject({
            host: "psan3333.ru",
            sitemap: "https://psan3333.ru/sitemap.xml",
        });
    });
});
