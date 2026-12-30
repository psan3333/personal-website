import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/knowledge/SiteFooter";
import { SiteHeader } from "@/components/knowledge/SiteHeader";
import {
    COURSE,
    COURSE_HREF,
    CURRICULUM_PHASES,
    LOCALE,
    TOTAL_INTERACTIVE_LABS,
    TOTAL_LESSONS,
    TOTAL_MINUTES,
    lessonHref,
} from "@/lib/course/data";
import { courseOverviewGraph } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
    return [{ locale: LOCALE }];
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    if (locale !== LOCALE) return {};
    return {
        title: "Math for Deep Learning in Depth — psan3333",
        description: COURSE.description,
        alternates: { canonical: absoluteUrl(COURSE_HREF) },
        openGraph: {
            title: "Math for Deep Learning in Depth — psan3333",
            description: COURSE.description,
            url: absoluteUrl(COURSE_HREF),
            siteName: "psan3333",
            locale: "en_US",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: "Math for Deep Learning in Depth — psan3333",
            description: COURSE.description,
        },
    };
}

export default async function CourseOverviewPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    if (locale !== LOCALE) notFound();

    const firstLesson = COURSE.modules[0].lessons[0];

    return (
        <div id="top" className="knowledge-shell relative min-h-screen overflow-x-hidden">
            <JsonLd data={courseOverviewGraph()} />
            <SiteHeader />

            <main>
                {/* Course hero */}
                <section className="relative overflow-hidden border-b border-kb-border">
                    <div
                        aria-hidden
                        className="kb-grid-bg pointer-events-none absolute inset-0 opacity-45"
                    />
                    <div
                        aria-hidden
                        className="pointer-events-none absolute top-0 right-[-5%] h-[460px] w-[460px] rounded-full bg-kb-accent/[0.045] blur-[110px]"
                    />

                    <div className="relative mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
                        <nav
                            aria-label="Breadcrumb"
                            className="flex flex-wrap items-center gap-2 font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted/70"
                        >
                            <Link href="/" className="transition-colors hover:text-kb-fg">
                                Home
                            </Link>
                            <span aria-hidden>/</span>
                            <Link
                                href="/en/tutorials"
                                className="transition-colors hover:text-kb-fg"
                            >
                                Tutorials
                            </Link>
                            <span aria-hidden>/</span>
                            <span className="text-kb-muted">Mathematics</span>
                        </nav>

                        <div className="mt-10 grid gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-16">
                            <div>
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-8 bg-kb-accent/70" />
                                    <p className="font-kb-mono text-[11px] uppercase tracking-[0.22em] text-kb-accent">
                                        Mathematics · Flagship course
                                    </p>
                                </div>

                                <h1 className="mt-6 max-w-2xl text-[2.7rem] leading-[1.03] text-kb-fg sm:text-6xl">
                                    Math for Deep Learning{" "}
                                    <em className="text-kb-accent italic">in Depth</em>
                                </h1>

                                <p className="mt-6 max-w-2xl text-[1.0625rem] leading-[1.82] text-kb-muted sm:text-lg">
                                    {COURSE.description}
                                </p>

                                <div className="mt-7 flex flex-wrap gap-2">
                                    {COURSE.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full border border-kb-border bg-kb-bg/40 px-3 py-1 font-kb-mono text-[10px] uppercase tracking-[0.14em] text-kb-muted"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                                    <Link
                                        href={lessonHref(firstLesson.slug)}
                                        className="group inline-flex items-center gap-2.5 rounded-lg bg-kb-accent px-5 py-3 text-sm font-semibold text-kb-accent-fg transition-colors hover:bg-[#e2b568]"
                                    >
                                        Start with {firstLesson.id}
                                        <span
                                            aria-hidden
                                            className="transition-transform group-hover:translate-x-0.5"
                                        >
                                            →
                                        </span>
                                    </Link>
                                    <a
                                        href="#syllabus"
                                        className="inline-flex items-center gap-2 rounded-lg border border-kb-border bg-kb-surface-1/60 px-5 py-3 text-sm font-medium text-kb-fg transition-colors hover:border-kb-muted/60 hover:bg-kb-surface-2/60"
                                    >
                                        Browse the syllabus
                                    </a>
                                </div>
                            </div>

                            <aside className="self-start rounded-2xl border border-kb-border bg-kb-surface-1/85 p-6 backdrop-blur-sm sm:p-7">
                                <p className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-muted/70">
                                    Course at a glance
                                </p>
                                <dl className="mt-5 space-y-0">
                                    {[
                                        ["Level", COURSE.level],
                                        ["Prerequisite", "High-school algebra"],
                                        ["Language", "English"],
                                        [
                                            "Coverage",
                                            `${COURSE.modules.length} modules · ${TOTAL_LESSONS} pages`,
                                        ],
                                        [
                                            "Reading time",
                                            `${TOTAL_MINUTES} min · ~${Math.round((TOTAL_MINUTES / 60) * 10) / 10} h`,
                                        ],
                                        [
                                            "Interactive labs",
                                            `${TOTAL_INTERACTIVE_LABS} in-page visualizations`,
                                        ],
                                        ["Format", "Theory-first · worked examples"],
                                    ].map(([label, value], index) => (
                                        <div
                                            key={label}
                                            className={`flex items-baseline justify-between gap-5 py-3 ${
                                                index > 0 ? "border-t border-kb-border/70" : ""
                                            }`}
                                        >
                                            <dt className="font-kb-mono text-[10px] uppercase tracking-[0.14em] text-kb-muted/70">
                                                {label}
                                            </dt>
                                            <dd className="text-right text-[13px] leading-snug text-kb-fg/90">
                                                {value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                                <div className="mt-5 rounded-lg border border-kb-accent/25 bg-kb-accent/[0.06] px-4 py-3">
                                    <p className="text-[12.5px] leading-relaxed text-kb-fg/85">
                                        Every lesson is self-contained, but they are
                                        designed to be read in order. Each builds the
                                        notation and proof habits used by the next.
                                    </p>
                                </div>
                            </aside>
                        </div>
                    </div>
                </section>

                {/* Outcomes */}
                <section className="border-b border-kb-border bg-kb-surface-1/30">
                    <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
                        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
                            <div>
                                <p className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                    What you will learn
                                </p>
                                <h2 className="mt-2.5 font-kb-serif text-2xl text-kb-fg sm:text-3xl">
                                    By the end of the full course
                                </h2>
                            </div>
                            <ol className="grid gap-px overflow-hidden rounded-xl border border-kb-border bg-kb-border sm:grid-cols-2">
                                {COURSE.outcomes.map((outcome, index) => (
                                    <li
                                        key={outcome}
                                        className="flex gap-4 bg-kb-bg/80 px-5 py-5"
                                    >
                                        <span className="mt-0.5 font-kb-mono text-[10px] text-kb-accent">
                                            0{index + 1}
                                        </span>
                                        <span className="text-[14.5px] leading-relaxed text-kb-fg/85">
                                            {outcome}
                                        </span>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </section>

                {/* Course syllabus */}
                <section
                    id="syllabus"
                    className="mx-auto w-full max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20"
                >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                Course syllabus
                            </p>
                            <h2 className="mt-2.5 text-3xl leading-tight text-kb-fg sm:text-[2.4rem]">
                                Modules M0–M27
                            </h2>
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed text-kb-muted">
                            {TOTAL_LESSONS} pages, including a checkpoint at the end of
                            each module. Work through them in order, or use the
                            checkpoints as a diagnostic.
                        </p>
                    </div>

                    <div className="mt-10 space-y-6">
                        {COURSE.modules.map((module) => {
                            const moduleMinutes = module.lessons.reduce(
                                (sum, lesson) => sum + lesson.durationMinutes,
                                0,
                            );
                            return (
                                <article
                                    key={module.id}
                                    className="overflow-hidden rounded-2xl border border-kb-border bg-kb-surface-1/55"
                                >
                                    <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
                                        <div className="border-b border-kb-border bg-kb-bg/35 p-6 sm:p-8 lg:border-r lg:border-b-0">
                                            <div className="flex items-center gap-3">
                                                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-kb-accent/35 bg-kb-accent/[0.08] font-kb-mono text-xs text-kb-accent">
                                                    {module.id}
                                                </span>
                                                <span className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/70">
                                                    Layer {module.layer} · {module.lessons.length} pages ·{" "}
                                                    {moduleMinutes} min
                                                </span>
                                            </div>
                                            <h3 className="mt-5 font-kb-serif text-2xl leading-tight text-kb-fg sm:text-[1.8rem]">
                                                {module.title}
                                            </h3>
                                            <p className="mt-2 font-kb-serif text-[17px] leading-snug text-kb-accent/90 italic">
                                                {module.subtitle}
                                            </p>
                                            <p className="mt-4 text-sm leading-[1.75] text-kb-muted">
                                                {module.description}
                                            </p>
                                        </div>

                                        <ol className="divide-y divide-kb-border/70">
                                            {module.lessons.map((lesson) => {
                                                const isCheckpoint =
                                                    lesson.kind === "checkpoint";
                                                return (
                                                    <li key={lesson.slug}>
                                                        <Link
                                                            href={lessonHref(lesson.slug)}
                                                            className="group flex gap-4 px-5 py-4 transition-colors hover:bg-kb-surface-2/45 sm:px-7 sm:py-5"
                                                        >
                                                            <span
                                                                className={`mt-0.5 w-10 shrink-0 font-kb-mono text-[10px] ${
                                                                    isCheckpoint
                                                                        ? "text-kb-accent-2"
                                                                        : "text-kb-accent"
                                                                }`}
                                                            >
                                                                {lesson.id}
                                                            </span>
                                                            <span className="min-w-0 flex-1">
                                                                <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                                                    <span className="font-kb-serif text-[17px] leading-snug text-kb-fg group-hover:text-kb-accent">
                                                                        {lesson.title}
                                                                    </span>
                                                                    {isCheckpoint && (
                                                                        <span className="rounded-full border border-kb-accent-2/35 px-2 py-0.5 font-kb-mono text-[9px] uppercase tracking-[0.14em] text-kb-accent-2">
                                                                            Checkpoint
                                                                        </span>
                                                                    )}
                                                                </span>
                                                                <span className="mt-1 block text-[13px] leading-relaxed text-kb-muted">
                                                                    {lesson.description}
                                                                </span>
                                                                <span className="mt-2 inline-flex items-center gap-2 font-kb-mono text-[10px] uppercase tracking-[0.12em] text-kb-muted/65">
                                                                    {lesson.durationMinutes} min
                                                                    <span
                                                                        aria-hidden
                                                                        className="text-kb-muted/40"
                                                                    >
                                                                        ·
                                                                    </span>
                                                                    <span className="normal-case tracking-normal text-kb-accent/90 opacity-0 transition-opacity group-hover:opacity-100">
                                                                        Open lesson →
                                                                    </span>
                                                                </span>
                                                            </span>
                                                        </Link>
                                                    </li>
                                                );
                                            })}
                                        </ol>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </section>

                {/* Curriculum map */}
                <section className="border-y border-kb-border bg-kb-surface-1/30">
                    <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                    Curriculum map
                                </p>
                                <h2 className="mt-2.5 text-3xl leading-tight text-kb-fg sm:text-[2.4rem]">
                                    Five phases, one dependency chain
                                </h2>
                            </div>
                            <p className="max-w-md text-sm leading-relaxed text-kb-muted">
                                M0–M2 build the language and habits; the remaining
                                phases develop linear algebra, calculus, probability and
                                optimization through M27. Every module is complete and
                                follows the same theory-first pattern.
                            </p>
                        </div>

                        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                            {CURRICULUM_PHASES.map((item, index) => (
                                <div
                                    key={item.range}
                                    className="rounded-xl border border-kb-border/80 bg-kb-bg/50 p-5"
                                >
                                    <div className="flex items-center justify-between">
                                        <p className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-accent/85">
                                            {item.range}
                                        </p>
                                        <span className="font-kb-mono text-[10px] text-kb-muted/45">
                                            0{index + 1}
                                        </span>
                                    </div>
                                    <h3 className="mt-3 font-kb-serif text-lg leading-snug text-kb-fg/90">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2.5 text-[13px] leading-relaxed text-kb-muted">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <p className="mt-6 font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/60">
                            {COURSE.modules.length} modules · M0–M27 · {TOTAL_LESSONS} pages ·{" "}
                            ~{COURSE.estimatedHours} h
                        </p>
                    </div>
                </section>

                {/* CTA */}
                <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
                    <div className="flex flex-col gap-7 rounded-2xl border border-kb-accent/25 bg-kb-accent/[0.055] p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                Begin the course
                            </p>
                            <h2 className="mt-2.5 max-w-xl font-kb-serif text-2xl leading-snug text-kb-fg sm:text-3xl">
                                Start with why deep learning needs deep mathematics.
                            </h2>
                            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-kb-muted">
                                Lesson L0.1 takes about {firstLesson.durationMinutes}{" "}
                                minutes and maps out the whole journey.
                            </p>
                        </div>
                        <Link
                            href={lessonHref(firstLesson.slug)}
                            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-kb-accent px-5 py-3 text-sm font-semibold text-kb-accent-fg transition-colors hover:bg-[#e2b568] md:self-auto"
                        >
                            Begin {firstLesson.id} →
                        </Link>
                    </div>
                    <p className="mt-4 text-center font-kb-mono text-[10px] text-kb-muted/50">
                        {COURSE_HREF}
                    </p>
                </section>
            </main>

            <SiteFooter />
        </div>
    );
}
