import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/knowledge/SiteFooter";
import { SiteHeader } from "@/components/knowledge/SiteHeader";
import { KnowledgePulse } from "@/components/knowledge/KnowledgePulse";
import {
    COURSE,
    COURSE_HREF,
    LOCALE,
    TOTAL_LESSONS,
    lessonHref,
} from "@/lib/course/data";
import { COURSES, LIBRARY_STATS } from "@/lib/courses";
import { trackGraph } from "@/lib/seo";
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
        title: "Mathematics — Tutorials — psan3333",
        description:
            "The mathematics track: a theory-first path from high-school algebra to the analysis, probability and optimization behind deep learning.",
        alternates: { canonical: absoluteUrl("/en/tutorials/math") },
        openGraph: {
            title: "Mathematics — Tutorials — psan3333",
            description:
                "A theory-first mathematics track from high-school algebra to the mathematics of deep learning.",
            url: absoluteUrl("/en/tutorials/math"),
            siteName: "psan3333",
            locale: "en_US",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: "Mathematics — Tutorials — psan3333",
            description:
                "A theory-first mathematics track from high-school algebra to the mathematics of deep learning.",
        },
    };
}

const layers = [
    {
        number: "0",
        title: "Orientation",
        text: "How to read theory, the notation papers assume, and a verification workflow.",
        status: "Complete",
        modules: "M0",
    },
    {
        number: "1",
        title: "Foundations: precalculus & proof",
        text: "Algebra, functions, series, geometry, sets, logic, induction, counting and asymptotics.",
        status: "Complete",
        modules: "M1–M2",
    },
    {
        number: "2–4",
        title: "Linear algebra & geometry",
        text: "Vector spaces, matrices, inner products, spectral theory, SVD and tensor algebra.",
        status: "Complete",
        modules: "M3–M8",
    },
    {
        number: "5–6",
        title: "Calculus, ODEs & matrix calculus",
        text: "Single- and multivariable calculus, differential equations, matrix calculus and differentiation theory.",
        status: "Complete",
        modules: "M9–M12",
    },
    {
        number: "7–8",
        title: "Probability, information & learning theory",
        text: "Probability, measure theory, statistics, information theory, concentration and statistical learning theory.",
        status: "Complete",
        modules: "M13–M18",
    },
    {
        number: "9",
        title: "Optimization & advanced foundations",
        text: "Convex analysis, stochastic optimization, stochastic calculus, optimal transport, functional analysis, geometry, Fourier analysis and optimal control.",
        status: "Complete",
        modules: "M19–M27",
    },
];

export default async function MathTrackPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    if (locale !== LOCALE) notFound();

    const course = COURSES[0];
    const firstLesson = COURSE.modules[0].lessons[0];
    const trackLessonCount = COURSES.reduce(
        (sum, item) => sum + item.lessonCount,
        0,
    );

    return (
        <div id="top" className="knowledge-shell relative min-h-screen overflow-x-clip">
            <JsonLd data={trackGraph()} />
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
                        className="kb-ambient-blob pointer-events-none absolute -top-28 right-[-6%] h-[420px] w-[420px] rounded-full bg-kb-accent-2/[0.04] blur-[110px]"
                    />
                    <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
                        <nav
                            aria-label="Breadcrumb"
                            className="kb-reveal flex items-center gap-2 font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted/70"
                        >
                            <a href="/" className="transition-colors hover:text-kb-fg">
                                Home
                            </a>
                            <span aria-hidden>/</span>
                            <a
                                href="/en/tutorials/"
                                className="transition-colors hover:text-kb-fg"
                            >
                                Tutorials
                            </a>
                            <span aria-hidden>/</span>
                            <span className="text-kb-muted">Mathematics</span>
                        </nav>

                        <div className="mt-9 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
                            <div className="kb-reveal" style={{ animationDelay: "0.06s" }}>
                                <p className="kb-kicker font-kb-mono text-[11px] uppercase tracking-[0.22em] text-kb-accent">
                                    Track 01 · Mathematics
                                </p>
                                <h1 className="mt-4 max-w-2xl text-[2.7rem] leading-[1.04] text-kb-fg sm:text-6xl">
                                    The language of{" "}
                                    <em className="text-kb-accent italic">
                                        rigorous models.
                                    </em>
                                </h1>
                                <p className="mt-6 max-w-xl text-[1.0625rem] leading-[1.8] text-kb-muted">
                                    Mathematics is the track that everything else in
                                    the library depends on. It starts with high-school
                                    algebra and builds, layer by layer, the tools used
                                    in modern machine learning theory.
                                </p>
                            </div>
                            <div
                                className="kb-reveal kb-live-topline overflow-hidden rounded-xl border border-kb-border bg-kb-surface-1/70 p-5"
                                style={{ animationDelay: "0.14s" }}
                            >
                                <p className="font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted/70">
                                    In this track
                                </p>
                                <dl className="mt-4 grid grid-cols-3 gap-4">
                                    <div>
                                        <dt className="font-kb-mono text-[10px] text-kb-muted/60">
                                            Courses
                                        </dt>
                                        <dd className="mt-1 font-kb-serif text-2xl text-kb-fg">
                                            {String(COURSES.length).padStart(2, "0")}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="font-kb-mono text-[10px] text-kb-muted/60">
                                            Pages
                                        </dt>
                                        <dd className="mt-1 font-kb-serif text-2xl text-kb-fg">
                                            {trackLessonCount}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="font-kb-mono text-[10px] text-kb-muted/60">
                                            Modules
                                        </dt>
                                        <dd className="mt-1 font-kb-serif text-2xl text-kb-fg">
                                            {LIBRARY_STATS.modules}
                                        </dd>
                                    </div>
                                </dl>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="border-b border-kb-border bg-kb-surface-1/25">
                    <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
                        <div className="kb-scroll-reveal kb-live-topline overflow-hidden rounded-2xl border border-kb-border bg-kb-bg/45 px-4 py-6 sm:px-7">
                            <div className="flex flex-col gap-2 px-1 sm:flex-row sm:items-end sm:justify-between">
                                <div>
                                    <p className="kb-kicker font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                        Track map
                                    </p>
                                    <h2 className="mt-1.5 font-kb-serif text-2xl text-kb-fg">
                                        Six layers, one continuous argument
                                    </h2>
                                </div>
                                <p className="max-w-sm text-xs leading-relaxed text-kb-muted">
                                    A live view of the prerequisite chain: every outer dot
                                    is a module, grouped by the phase that introduces it.
                                </p>
                            </div>
                            <KnowledgePulse variant="track" className="mt-4" />
                        </div>
                    </div>
                </section>

                <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
                    <p className="kb-kicker kb-scroll-reveal font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                        Course
                    </p>
                    <div className="kb-lift kb-scroll-reveal kb-live-topline group mt-5 overflow-hidden rounded-2xl border border-kb-border bg-kb-surface-1 transition-colors hover:border-kb-accent/40">
                        <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
                            <div className="p-7 sm:p-10">
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <span className="rounded-full border border-kb-success/35 bg-kb-success/[0.07] px-2.5 py-1 font-kb-mono text-[9px] uppercase tracking-[0.14em] text-kb-success">
                                        {course.status} · {course.moduleCount} modules
                                    </span>
                                    <span className="font-kb-mono text-[10px] uppercase tracking-[0.14em] text-kb-muted/70">
                                        Theory-first · English
                                    </span>
                                </div>
                                <h2 className="mt-5 font-kb-serif text-3xl leading-tight text-kb-fg sm:text-4xl">
                                    <a
                                        href={course.href}
                                        className="transition-colors hover:text-kb-accent"
                                    >
                                        {course.title}
                                    </a>
                                </h2>
                                <p className="mt-4 max-w-xl text-[15px] leading-[1.8] text-kb-muted">
                                    {course.description}
                                </p>
                                <div className="mt-7 flex flex-wrap items-center gap-4">
                                    <a
                                        href={course.href}
                                        className="inline-flex items-center gap-2 rounded-lg bg-kb-accent px-4 py-2.5 text-sm font-semibold text-kb-accent-fg transition-colors hover:bg-[#e2b568]"
                                    >
                                        Open course
                                        <span
                                            aria-hidden
                                            className="transition-transform group-hover:translate-x-0.5"
                                        >
                                            →
                                        </span>
                                    </a>
                                    <span className="font-kb-mono text-[11px] text-kb-muted/80">
                                        {course.lessonCount} pages · {course.labCount} labs
                                        · ~{course.hours} h
                                    </span>
                                </div>
                            </div>
                            <div className="border-t border-kb-border bg-kb-bg/35 p-7 sm:p-9 lg:border-t-0 lg:border-l">
                                <p className="font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted/70">
                                    Curriculum phases
                                </p>
                                <ol className="mt-4 space-y-3">
                                    {course.phases?.map((phase) => (
                                        <li
                                            key={phase.range}
                                            className="flex items-start gap-3.5"
                                        >
                                            <span className="mt-0.5 w-16 shrink-0 font-kb-mono text-[10px] text-kb-accent">
                                                {phase.range}
                                            </span>
                                            <span className="font-kb-serif text-base leading-snug text-kb-fg">
                                                {phase.title}
                                            </span>
                                        </li>
                                    ))}
                                </ol>
                                <a
                                    href={lessonHref(firstLesson.slug)}
                                    className="mt-6 inline-block font-kb-mono text-[10px] uppercase tracking-[0.14em] text-kb-muted underline decoration-kb-border underline-offset-4 transition-colors hover:text-kb-fg"
                                >
                                    Or jump straight to L0.1
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="border-y border-kb-border bg-kb-surface-1/30">
                    <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
                        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
                            <div className="kb-scroll-reveal">
                                <p className="kb-kicker font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                    Prerequisite layers
                                </p>
                                <h2 className="mt-2.5 text-3xl leading-tight text-kb-fg sm:text-[2.4rem]">
                                    From algebra to advanced foundations.
                                </h2>
                                <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-kb-muted">
                                    Each layer depends only on the ones above it. The
                                    full path is complete: {LIBRARY_STATS.modules} modules,{" "}
                                    {TOTAL_LESSONS} pages and a checkpoint at the end of
                                    every module.
                                </p>
                                <div className="mt-6 rounded-xl border border-kb-border bg-kb-bg/40 p-5">
                                    <p className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/70">
                                        Course map
                                    </p>
                                    <p className="mt-2 text-[13px] leading-relaxed text-kb-muted">
                                        Five phases in one dependency chain, from
                                        orientation and notation through calculus of
                                        variations and optimal control.
                                    </p>
                                    <div className="mt-4 flex flex-wrap gap-3">
                                        <a
                                            href={lessonHref(firstLesson.slug)}
                                            className="inline-flex items-center gap-2 rounded-lg bg-kb-accent px-4 py-2.5 text-sm font-semibold text-kb-accent-fg transition-colors hover:bg-[#e2b568]"
                                        >
                                            Begin L0.1 →
                                        </a>
                                        <a
                                            href={`${COURSE_HREF}#syllabus`}
                                            className="inline-flex items-center gap-2 rounded-lg border border-kb-border px-4 py-2.5 text-sm text-kb-fg transition-colors hover:border-kb-muted/60 hover:bg-kb-surface-2/50"
                                        >
                                            Full syllabus
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <ol className="space-y-3">
                                {layers.map((layer, layerIndex) => (
                                    <li
                                        key={layer.number}
                                        className="kb-lift kb-scroll-reveal grid gap-4 rounded-xl border border-kb-border bg-kb-bg/45 p-5 sm:grid-cols-[4.2rem_1fr_auto] sm:items-center sm:gap-5 sm:px-6"
                                    >
                                        <div>
                                            <p className="flex items-center gap-1.5 font-kb-mono text-[9px] uppercase tracking-[0.14em] text-kb-muted/55">
                                                <span
                                                    aria-hidden
                                                    className="kb-phase-dot h-1 w-1 rounded-full bg-kb-accent/80"
                                                    style={{
                                                        animationDelay: `${layerIndex * 0.4}s`,
                                                    }}
                                                />
                                                Layer
                                            </p>
                                            <p className="mt-0.5 font-kb-serif text-2xl text-kb-accent/90">
                                                {layer.number}
                                            </p>
                                        </div>
                                        <div>
                                            <div className="flex flex-wrap items-baseline gap-x-3">
                                                <h3 className="font-kb-serif text-lg text-kb-fg">
                                                    {layer.title}
                                                </h3>
                                                <span className="font-kb-mono text-[10px] text-kb-muted/60">
                                                    {layer.modules}
                                                </span>
                                            </div>
                                            <p className="mt-1 text-[13.5px] leading-relaxed text-kb-muted">
                                                {layer.text}
                                            </p>
                                        </div>
                                        <span className="self-start rounded-full border border-kb-success/35 bg-kb-success/[0.07] px-2.5 py-1 font-kb-mono text-[9px] uppercase tracking-[0.14em] text-kb-success sm:self-center">
                                            {layer.status}
                                        </span>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </section>

                <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
                    <div className="kb-lift kb-scroll-reveal kb-live-topline flex flex-col gap-7 overflow-hidden rounded-2xl border border-kb-accent/25 bg-kb-accent/[0.055] p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="kb-kicker font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                Start reading
                            </p>
                            <h2 className="mt-2.5 max-w-xl font-kb-serif text-2xl leading-snug text-kb-fg sm:text-3xl">
                                Every result in the course is built, not assumed.
                            </h2>
                            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-kb-muted">
                                Open Lesson L0.1 to see how the course works and why
                                theory pays for itself when you read a paper.
                            </p>
                        </div>
                        <a
                            href={lessonHref(firstLesson.slug)}
                            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-kb-accent px-5 py-3 text-sm font-semibold text-kb-accent-fg transition-colors hover:bg-[#e2b568] md:self-auto"
                        >
                            Begin L0.1 →
                        </a>
                    </div>
                </section>
            </main>
            <SiteFooter />
        </div>
    );
}
