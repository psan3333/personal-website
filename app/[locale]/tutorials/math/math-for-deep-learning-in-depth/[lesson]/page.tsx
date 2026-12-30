import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/course/BlockRenderer";
import { CourseSidebar, CourseMobileNav } from "@/components/course/CourseSidebar";
import { CourseTOC } from "@/components/course/CourseTOC";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/knowledge/SiteFooter";
import { SiteHeader } from "@/components/knowledge/SiteHeader";
import {
    COURSE,
    COURSE_HREF,
    LESSONS,
    LOCALE,
    TOTAL_LESSONS,
    findLesson,
    getCourseNav,
    getLessonLocation,
    lessonHref,
} from "@/lib/course/data";
import { lessonGraph } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Params = { locale: string; lesson: string };

export function generateStaticParams() {
    return LESSONS.map((lesson) => ({
        locale: LOCALE,
        lesson: lesson.slug,
    }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<Params>;
}): Promise<Metadata> {
    const { locale, lesson: slug } = await params;
    if (locale !== LOCALE) return {};
    const lesson = findLesson(slug);
    if (!lesson) return {};
    return {
        title: `${lesson.id} · ${lesson.title} — Math for Deep Learning in Depth`,
        description: lesson.description,
        alternates: { canonical: absoluteUrl(lessonHref(lesson.slug)) },
        openGraph: {
            title: `${lesson.id} · ${lesson.title}`,
            description: lesson.description,
            url: absoluteUrl(lessonHref(lesson.slug)),
            siteName: "psan3333",
            locale: "en_US",
            type: "article",
        },
        twitter: {
            card: "summary_large_image",
            title: `${lesson.id} · ${lesson.title}`,
            description: lesson.description,
        },
    };
}

function PageIcon() {
    return (
        <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M3 2.5h10v11H3z" />
            <path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" />
        </svg>
    );
}

function ClockIcon() {
    return (
        <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="8" cy="8" r="5.6" />
            <path d="M8 4.8V8l2.2 1.3" />
        </svg>
    );
}

export default async function LessonPage({
    params,
}: {
    params: Promise<Params>;
}) {
    const { locale, lesson: slug } = await params;
    if (locale !== LOCALE) notFound();

    const location = getLessonLocation(slug);
    if (!location) notFound();

    const { lesson, module, index, total, previous, next } = location;
    const nav = getCourseNav();
    const isCheckpoint = lesson.kind === "checkpoint";
    const tocSections = lesson.sections.map((section) => ({
        id: section.id,
        title: section.title,
    }));

    return (
        <div
            id="top"
            className="knowledge-shell relative min-h-screen overflow-x-hidden"
        >
            <JsonLd data={lessonGraph(lesson, module, index)} />
            <div className="kb-scroll-progress" aria-hidden />
            <SiteHeader />

            <div className="mx-auto w-full max-w-[1480px] px-5 sm:px-8">
                <div className="grid gap-x-10 lg:grid-cols-[264px_minmax(0,1fr)] xl:grid-cols-[264px_minmax(0,820px)_228px] xl:justify-center 2xl:gap-x-14">
                    <CourseSidebar
                        modules={nav}
                        activeSlug={lesson.slug}
                        currentIndex={index}
                        total={total}
                    />

                    <main className="min-w-0 py-7 sm:py-9 lg:py-10">
                        <CourseMobileNav
                            modules={nav}
                            activeSlug={lesson.slug}
                            currentIndex={index}
                            total={total}
                        />

                        <article className="mx-auto max-w-[780px] xl:mx-0">
                            {/* Article header */}
                            <header>
                                <nav
                                    aria-label="Breadcrumb"
                                    className="flex flex-wrap items-center gap-2 font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/65"
                                >
                                    <Link
                                        href={COURSE_HREF}
                                        className="transition-colors hover:text-kb-fg"
                                    >
                                        Math for DL
                                    </Link>
                                    <span aria-hidden>/</span>
                                    <span className="text-kb-muted">
                                        {module.id} · {module.title.split(" & ")[0]}
                                    </span>
                                    <span aria-hidden>/</span>
                                    <span className="text-kb-accent">{lesson.id}</span>
                                </nav>

                                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                                    <span
                                        className={`rounded-full border px-2.5 py-1 font-kb-mono text-[9px] uppercase tracking-[0.16em] ${
                                            isCheckpoint
                                                ? "border-kb-accent-2/40 bg-kb-accent-2/[0.08] text-kb-accent-2"
                                                : "border-kb-accent/35 bg-kb-accent/[0.07] text-kb-accent"
                                        }`}
                                    >
                                        {isCheckpoint ? "Module checkpoint" : "Lesson"}
                                    </span>
                                    <span className="font-kb-mono text-[10px] uppercase tracking-[0.14em] text-kb-muted/70">
                                        {module.id} · {module.title}
                                    </span>
                                </div>

                                <h1 className="mt-5 text-[2.45rem] leading-[1.06] text-kb-fg sm:text-[3.1rem] lg:text-[3.5rem]">
                                    {lesson.title}
                                </h1>

                                <p className="mt-5 max-w-2xl text-[1.0625rem] leading-[1.8] text-kb-muted sm:text-lg">
                                    {lesson.description}
                                </p>

                                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-kb-border/70 py-3.5 font-kb-mono text-[10px] uppercase tracking-[0.14em] text-kb-muted/70">
                                    <span className="inline-flex items-center gap-2">
                                        <PageIcon />
                                        {lesson.id}
                                    </span>
                                    <span className="inline-flex items-center gap-2">
                                        <ClockIcon />
                                        {lesson.durationMinutes} min
                                    </span>
                                    <span className="capitalize">{lesson.level}</span>
                                    <span className="ml-auto normal-case tracking-normal text-kb-muted/50">
                                        {index + 1} / {total}
                                    </span>
                                </div>
                            </header>

                            {/* Objectives */}
                            <section
                                aria-label="Learning objectives"
                                className="mt-8 rounded-xl border border-kb-border bg-kb-surface-1/65 p-5 sm:p-6"
                            >
                                <div className="flex items-center gap-2.5">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-kb-accent/40 font-kb-mono text-[9px] text-kb-accent">
                                        i
                                    </span>
                                    <h2 className="font-kb-mono text-[10px] font-medium uppercase tracking-[0.2em] text-kb-muted">
                                        {isCheckpoint
                                            ? "Checkpoint goals"
                                            : "What you will learn"}
                                    </h2>
                                </div>
                                <ul className="mt-4 space-y-2.5">
                                    {lesson.objectives.map((objective) => (
                                        <li
                                            key={objective}
                                            className="flex gap-3 text-[14.5px] leading-relaxed text-kb-fg/85"
                                        >
                                            <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-kb-accent/80" />
                                            <span>{objective}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            {/* Sections */}
                            <div className="mt-4">
                                {lesson.sections.map((section, sectionIndex) => (
                                    <section
                                        key={section.id}
                                        id={section.id}
                                        className="mt-11 scroll-mt-24 border-t border-kb-border/70 pt-9"
                                    >
                                        <div className="flex items-baseline gap-3.5">
                                            <span className="font-kb-mono text-[10px] tracking-[0.12em] text-kb-accent">
                                                {String(sectionIndex + 1).padStart(2, "0")}
                                            </span>
                                            <h2 className="font-kb-serif text-[1.65rem] leading-tight text-kb-fg sm:text-[1.95rem]">
                                                {section.title}
                                            </h2>
                                        </div>
                                        <div className="mt-4">
                                            {section.blocks.map((block, blockIndex) => (
                                                <BlockRenderer
                                                    key={`${section.id}-${blockIndex}`}
                                                    block={block}
                                                />
                                            ))}
                                        </div>
                                    </section>
                                ))}
                            </div>

                            {/* Takeaway */}
                            {lesson.takeaway && (
                                <aside className="relative mt-12 overflow-hidden rounded-2xl border border-kb-accent/30 bg-kb-accent/[0.06] p-6 sm:p-8">
                                    <span
                                        aria-hidden
                                        className="absolute -top-3 right-5 font-kb-serif text-[7rem] leading-none text-kb-accent/[0.08] select-none"
                                    >
                                        ”
                                    </span>
                                    <p className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                        Takeaway
                                    </p>
                                    <p className="relative mt-3 max-w-2xl font-kb-serif text-xl leading-[1.55] text-kb-fg sm:text-[1.4rem]">
                                        {lesson.takeaway}
                                    </p>
                                </aside>
                            )}

                            {/* Prev / next */}
                            <nav
                                aria-label="Lesson navigation"
                                className="mt-12 grid gap-3 border-t border-kb-border pt-8 sm:grid-cols-2"
                            >
                                {previous ? (
                                    <Link
                                        href={lessonHref(previous.slug)}
                                        className="group rounded-xl border border-kb-border bg-kb-surface-1/55 p-4 transition-colors hover:border-kb-accent/40 hover:bg-kb-surface-2/45"
                                    >
                                        <span className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/65">
                                            ← Previous
                                        </span>
                                        <span className="mt-1.5 block font-kb-serif text-base leading-snug text-kb-fg group-hover:text-kb-accent">
                                            {previous.title}
                                        </span>
                                        <span className="mt-1 block font-kb-mono text-[10px] text-kb-muted/60">
                                            {previous.moduleId} · {previous.id}
                                        </span>
                                    </Link>
                                ) : (
                                    <Link
                                        href={COURSE_HREF}
                                        className="group rounded-xl border border-kb-border bg-kb-surface-1/55 p-4 transition-colors hover:border-kb-accent/40 hover:bg-kb-surface-2/45"
                                    >
                                        <span className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/65">
                                            ← Back to
                                        </span>
                                        <span className="mt-1.5 block font-kb-serif text-base leading-snug text-kb-fg group-hover:text-kb-accent">
                                            Course overview
                                        </span>
                                        <span className="mt-1 block font-kb-mono text-[10px] text-kb-muted/60">
                                            {COURSE.modules.length} modules · M0–M27
                                        </span>
                                    </Link>
                                )}

                                {next ? (
                                    <Link
                                        href={lessonHref(next.slug)}
                                        className="group rounded-xl border border-kb-border bg-kb-surface-1/55 p-4 text-left transition-colors hover:border-kb-accent/40 hover:bg-kb-surface-2/45 sm:text-right"
                                    >
                                        <span className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-accent">
                                            Next →
                                        </span>
                                        <span className="mt-1.5 block font-kb-serif text-base leading-snug text-kb-fg group-hover:text-kb-accent">
                                            {next.title}
                                        </span>
                                        <span className="mt-1 block font-kb-mono text-[10px] text-kb-muted/60">
                                            {next.moduleId} · {next.id}
                                        </span>
                                    </Link>
                                ) : (
                                    <Link
                                        href={COURSE_HREF}
                                        className="group rounded-xl border border-kb-accent/35 bg-kb-accent/[0.055] p-4 text-left transition-colors hover:border-kb-accent/60 sm:text-right"
                                    >
                                        <span className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-accent">
                                            End of the course →
                                        </span>
                                        <span className="mt-1.5 block font-kb-serif text-base leading-snug text-kb-fg group-hover:text-kb-accent">
                                            Return to the course overview
                                        </span>
                                        <span className="mt-1 block font-kb-mono text-[10px] text-kb-muted/60">
                                            All {COURSE.modules.length} modules complete
                                        </span>
                                    </Link>
                                )}
                            </nav>

                            <p className="mt-8 text-center font-kb-mono text-[10px] text-kb-muted/45">
                                {module.id} · {module.title} — {index + 1} of{" "}
                                {TOTAL_LESSONS} pages
                            </p>
                        </article>
                    </main>

                    <CourseTOC sections={tocSections} />
                </div>
            </div>

            <SiteFooter />
        </div>
    );
}
