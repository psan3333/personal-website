import type { MetadataRoute } from "next";
import {
    COURSE_HREF,
    LESSONS,
    TRACK,
    lessonHref,
} from "@/lib/course/data";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();

    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: absoluteUrl("/"),
            lastModified,
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: absoluteUrl("/en/tutorials"),
            lastModified,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: absoluteUrl(`/en/tutorials/${TRACK}`),
            lastModified,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: absoluteUrl(COURSE_HREF),
            lastModified,
            changeFrequency: "weekly",
            priority: 0.9,
        },
    ];

    const lessonRoutes: MetadataRoute.Sitemap = LESSONS.map((lesson) => {
        const location = lessonHref(lesson.slug);
        const isCheckpoint = lesson.kind === "checkpoint";
        return {
            url: absoluteUrl(location),
            lastModified,
            changeFrequency: "monthly",
            priority: isCheckpoint ? 0.6 : 0.8,
        };
    });

    return [
        ...staticRoutes,
        ...lessonRoutes,
        {
            url: absoluteUrl("/about_me"),
            lastModified,
            changeFrequency: "monthly",
            priority: 0.5,
        },
    ];
}

export const dynamic = "force-static";
