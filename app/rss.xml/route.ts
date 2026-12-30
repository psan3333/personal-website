import { LESSONS, lessonHref } from "@/lib/course/data";
import {
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_URL,
    absoluteUrl,
} from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

export function GET() {
    const buildDate = new Date().toUTCString();

    const items = LESSONS.map((lesson) => {
        const link = absoluteUrl(lessonHref(lesson.slug));
        return [
            "        <item>",
            `            <title>${escapeXml(`${lesson.id} · ${lesson.title}`)}</title>`,
            `            <link>${escapeXml(link)}</link>`,
            `            <guid isPermaLink="true">${escapeXml(link)}</guid>`,
            `            <description>${escapeXml(lesson.description)}</description>`,
            `            <category>Mathematics</category>`,
            "        </item>",
        ].join("\n");
    }).join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
    <channel>
        <title>${escapeXml(SITE_NAME)} — Mathematics &amp; Deep Learning Tutorials</title>
        <link>${escapeXml(absoluteUrl("/en/tutorials"))}</link>
        <description>${escapeXml(SITE_DESCRIPTION)}</description>
        <language>en</language>
        <lastBuildDate>${buildDate}</lastBuildDate>
        <atom:link href="${escapeXml(`${SITE_URL}/rss.xml`)}" rel="self" type="application/rss+xml" />
        <image>
            <title>${escapeXml(SITE_NAME)}</title>
            <link>${escapeXml(absoluteUrl("/"))}</link>
            <url>${escapeXml(`${SITE_URL}/opencode-dark.svg`)}</url>
        </image>
${items}
    </channel>
</rss>
`;

    return new Response(xml, {
        headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=0, s-maxage=3600",
        },
    });
}

