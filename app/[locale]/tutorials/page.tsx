import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/knowledge/SiteFooter";
import { SiteHeader } from "@/components/knowledge/SiteHeader";
import { KnowledgePulse } from "@/components/knowledge/KnowledgePulse";
import { LOCALE, lessonHref } from "@/lib/course/data";
import { COURSES, LIBRARY_STATS, TRACKS } from "@/lib/courses";
import { tutorialsGraph } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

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
        title: "Tutorials — psan3333",
        description:
            "Deep, theory-first tutorials in mathematics and computing. Browse the course catalog and the full Math for Deep Learning in Depth curriculum.",
        alternates: { canonical: absoluteUrl("/en/tutorials") },
        openGraph: {
            title: "Tutorials — psan3333",
            description:
                "Deep, theory-first tutorials in mathematics and computing.",
            url: absoluteUrl("/en/tutorials"),
            siteName: "psan3333",
            locale: "en_US",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: "Tutorials — psan3333",
            description:
                "Deep, theory-first tutorials in mathematics and computing.",
        },
    };
}

export default async function TutorialsPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    if (locale !== LOCALE) notFound();

    return (
        <div id="top" className="knowledge-shell relative min-h-screen overflow-x-clip">
            <JsonLd data={tutorialsGraph()} />
            <div className="kb-scroll-progress" aria-hidden />
            <SiteHeader />
            <main>
                <section className="relative overflow-hidden border-b border-kb-border">
                    <div
                        aria-hidden
                        className="kb-grid-bg kb-grid-drift pointer-events-none absolute inset-0 opacity-45"
                    />
                    <div
                        aria-hidden
                        className="kb-ambient-blob pointer-events-none absolute -top-32 right-[-8%] h-[420px] w-[420px] rounded-full bg-kb-accent/[0.045] blur-[110px]"
                    />
                    <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
                        <nav
                            aria-label="Breadcrumb"
                            className="kb-reveal flex items-center gap-2 font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted/70"
                        >
                            <a href="/" className="transition-colors hover:text-kb-fg">
                                Home
                            </a>
                            <span aria-hidden>/</span>
                            <span className="text-kb-muted">Tutorials</span>
                        </nav>

                        <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
                            <div className="kb-reveal" style={{ animationDelay: "0.06s" }}>
                                <p className="kb-kicker font-kb-mono text-[11px] uppercase tracking-[0.22em] text-kb-accent">
                                    The library
                                </p>
                                <h1 className="mt-4 max-w-2xl text-[2.7rem] leading-[1.04] text-kb-fg sm:text-6xl">
                                    Tutorials built to be{" "}
                                    <em className="text-kb-accent italic">
                                        read deeply.
                                    </em>
                                </h1>
                                <p className="mt-6 max-w-xl text-[1.0625rem] leading-[1.8] text-kb-muted">
                                    Long-form courses where every definition has a
                                    visual, every theorem has a proof or a derivation,
                                    and every lesson ends with practice worth doing.
                                </p>
                            </div>

                            <div
                                className="kb-reveal border-t border-kb-border pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
                                style={{ animationDelay: "0.14s" }}
                            >
                                <dl className="grid grid-cols-3 gap-4">
                                    <div>
                                        <dt className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/70">
                                            Courses
                                        </dt>
                                        <dd className="mt-1.5 font-kb-serif text-3xl text-kb-fg">
                                            {String(LIBRARY_STATS.courses).padStart(2, "0")}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/70">
                                            Modules
                                        </dt>
                                        <dd className="mt-1.5 font-kb-serif text-3xl text-kb-fg">
                                            {String(LIBRARY_STATS.modules).padStart(2, "0")}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/70">
                                            Reading
                                        </dt>
                                        <dd className="mt-1.5 font-kb-serif text-3xl text-kb-fg">
                                            {LIBRARY_STATS.hours}
                                            <span className="ml-1 font-kb-sans text-xs text-kb-muted">
                                                h
                                            </span>
                                        </dd>
                                    </div>
                                </dl>
                                <div className="kb-reveal kb-live-topline mt-5 overflow-hidden rounded-xl border border-kb-border bg-kb-surface-1/45 p-3">
                                    <div className="flex items-center justify-between px-1 font-kb-mono text-[9px] uppercase tracking-[0.16em] text-kb-muted/65">
                                        <span>Library constellation</span>
                                        <span className="text-kb-accent/80">28 modules</span>
                                    </div>
                                    <KnowledgePulse variant="library" className="mt-1" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {TRACKS.map((track, trackIndex) => {
                    const trackCourses = COURSES.filter(
                        (course) => course.trackSlug === track.slug,
                    );
                    const trackLessonCount = trackCourses.reduce(
                        (sum, course) => sum + course.lessonCount,
                        0,
                    );
                    return (
                        <section
                            key={track.slug}
                            className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20"
                        >
                            <div className="kb-scroll-reveal flex items-end justify-between gap-4">
                                <div>
                                    <p className="kb-kicker font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                        Track {String(trackIndex + 1).padStart(2, "0")} ·{" "}
                                        {track.name}
                                    </p>
                                    <h2 className="mt-2 text-3xl text-kb-fg">
                                        {track.name}
                                    </h2>
                                </div>
                                <span className="hidden font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/70 sm:block">
                                    {String(track.courseCount).padStart(2, "0")}{" "}
                                    {track.courseCount === 1 ? "course" : "courses"} ·{" "}
                                    {trackLessonCount} pages
                                </span>
                            </div>

                            <div className="mt-8 grid gap-6">
                                {trackCourses.map((course) => (
                                    <a
                                        key={course.id}
                                        href={course.href}
                                        className="kb-lift kb-scroll-reveal kb-live-topline group grid overflow-hidden rounded-2xl border border-kb-border bg-kb-surface-1 transition-colors hover:border-kb-accent/40 lg:grid-cols-[1.25fr_0.75fr]"
                                    >
                                        <div className="p-7 sm:p-10">
                                            <div className="flex flex-wrap gap-2">
                                                {[
                                                    course.status,
                                                    "Theory-first",
                                                    "Interactive labs",
                                                    "English",
                                                ].map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className={`rounded-full border px-3 py-1 font-kb-mono text-[10px] uppercase tracking-[0.14em] ${
                                                            tag === course.status
                                                                ? "border-kb-success/35 bg-kb-success/[0.07] text-kb-success"
                                                                : "border-kb-border bg-kb-bg/50 text-kb-muted"
                                                        }`}
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                            <h3 className="mt-6 max-w-xl font-kb-serif text-3xl leading-tight text-kb-fg group-hover:text-kb-accent sm:text-4xl">
                                                {course.title}
                                            </h3>
                                            <p className="mt-4 max-w-xl text-[15px] leading-[1.8] text-kb-muted">
                                                {course.description}
                                            </p>
                                            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                                                <span className="inline-flex items-center gap-2 rounded-lg bg-kb-accent px-4 py-2.5 text-sm font-semibold text-kb-accent-fg">
                                                    Open course
                                                    <span
                                                        aria-hidden
                                                        className="transition-transform group-hover:translate-x-0.5"
                                                    >
                                                        →
                                                    </span>
                                                </span>
                                                <span className="font-kb-mono text-[11px] text-kb-muted/80">
                                                    Start from high-school algebra
                                                </span>
                                            </div>
                                        </div>

                                        <div className="border-t border-kb-border bg-kb-bg/35 p-6 sm:p-8 lg:border-t-0 lg:border-l">
                                            <p className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-muted/70">
                                                Course at a glance
                                            </p>
                                            <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-kb-border bg-kb-border">
                                                {[
                                                    ["Modules", course.moduleCount],
                                                    ["Pages", course.lessonCount],
                                                    ["Labs", course.labCount],
                                                    ["Hours", course.hours],
                                                ].map(([label, value]) => (
                                                    <div
                                                        key={label}
                                                        className="bg-kb-surface-1/85 px-4 py-4"
                                                    >
                                                        <dt className="font-kb-mono text-[9px] uppercase tracking-[0.14em] text-kb-muted/70">
                                                            {label}
                                                        </dt>
                                                        <dd className="mt-1 font-kb-serif text-2xl text-kb-fg">
                                                            {value}
                                                        </dd>
                                                    </div>
                                                ))}
                                            </dl>
                                            <ol className="mt-4 space-y-2">
                                                {course.phases?.map((phase) => (
                                                    <li
                                                        key={phase.range}
                                                        className="flex items-center gap-3 border-b border-kb-border/60 pb-2 text-[13px] text-kb-muted last:border-b-0 last:pb-0"
                                                    >
                                                        <span className="w-16 shrink-0 font-kb-mono text-[10px] text-kb-accent">
                                                            {phase.range}
                                                        </span>
                                                        <span className="leading-snug">
                                                            {phase.title}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ol>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </section>
                    );
                })}

                <section className="border-t border-kb-border bg-kb-surface-1/30">
                    <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
                        <div className="kb-scroll-reveal kb-lift rounded-2xl border border-dashed border-kb-border px-6 py-8 sm:px-9">
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <p className="kb-kicker font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-muted/70">
                                        Library structure
                                    </p>
                                    <h3 className="mt-2 font-kb-serif text-xl text-kb-fg/90">
                                        Organized by track, published as complete courses
                                    </h3>
                                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-kb-muted">
                                        Further tracks will appear here as complete
                                        courses. The mathematics track houses the full
                                        sequence from first notation to modern
                                        optimization and optimal control.
                                    </p>
                                </div>
                                <a
                                    href="/en/tutorials/math/"
                                    className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-kb-border px-4 py-2.5 text-sm text-kb-fg transition-colors hover:border-kb-muted/60 hover:bg-kb-surface-2/50"
                                >
                                    Mathematics track →
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="border-t border-kb-border">
                    <div className="kb-scroll-reveal mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="kb-kicker font-kb-mono text-[11px] uppercase tracking-[0.2em] text-kb-accent">
                                Begin here
                            </p>
                            <h2 className="mt-2 font-kb-serif text-2xl text-kb-fg sm:text-3xl">
                                Ready to read deep learning properly?
                            </h2>
                            <p className="mt-2 max-w-xl text-sm leading-relaxed text-kb-muted">
                                Module M0 takes about an hour and sets up the
                                notation, study habits and verification workflow for
                                the rest of the course.
                            </p>
                        </div>
                        <a
                            href={lessonHref("why-deep-math")}
                            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-kb-accent px-5 py-3 text-sm font-semibold text-kb-accent-fg transition-colors hover:bg-[#e2b568] md:self-auto"
                        >
                            Start L0.1 →
                        </a>
                    </div>
                </section>
            </main>
            <SiteFooter />
        </div>
    );
}
