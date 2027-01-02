import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroFigure } from "@/components/knowledge/HeroFigure";
import { KnowledgePulse } from "@/components/knowledge/KnowledgePulse";
import { SiteFooter } from "@/components/knowledge/SiteFooter";
import { SiteHeader } from "@/components/knowledge/SiteHeader";
import {
    COURSE,
    COURSE_HREF,
    CURRICULUM_PHASES,
    lessonHref,
} from "@/lib/course/data";
import {
    FEATURED_COURSES,
    LIBRARY_STATS,
    OTHER_COURSES,
    TRACKS,
} from "@/lib/courses";
import { homeGraph } from "@/lib/seo";
import { SITE_DESCRIPTION, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
    title: "psan3333 — Mathematics for Deep Learning in Depth",
    description: SITE_DESCRIPTION,
    alternates: { canonical: absoluteUrl("/") },
    openGraph: {
        title: "psan3333 — Mathematics for Deep Learning in Depth",
        description: SITE_DESCRIPTION,
        url: absoluteUrl("/"),
        siteName: "psan3333",
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "psan3333 — Mathematics for Deep Learning in Depth",
        description: SITE_DESCRIPTION,
    },
};

const features = [
    {
        title: "Theory first",
        text: "Definitions, propositions and proofs are developed properly — not reduced to a list of formulas to memorize.",
    },
    {
        title: "Interactive labs",
        text: "Manipulate functions, series, conics, matrices and truth tables directly in the page. Build intuition before the formal statement.",
    },
    {
        title: "Applied practice",
        text: "Homework ties each idea to a concrete problem, including derivations and sanity checks from modern ML papers.",
    },
    {
        title: "Structured reference",
        text: "Every lesson has a stable URL and a fixed place in the curriculum — built to be found and revisited.",
    },
];

const methodSteps = [
    {
        number: "01",
        title: "Start with the question",
        text: "Each lesson opens with the claim or problem that makes the mathematics necessary. You always know what you are trying to understand.",
    },
    {
        number: "02",
        title: "See it move",
        text: "An interactive lab lets you change parameters and test predictions. The visual is a tool for thinking, not decoration.",
    },
    {
        number: "03",
        title: "Make it precise",
        text: "Definitions, propositions and worked derivations turn the intuition into statements you can use in a proof or read in a paper.",
    },
    {
        number: "04",
        title: "Use it, check it",
        text: "Practice tasks ask you to prove, compute and verify. Hints and full solution sketches are available after a genuine attempt.",
    },
];

const principles = [
    "Pure mathematics, developed in dependency order — no gaps and no hand-waving.",
    "Machine learning appears inside the mathematics as worked examples, not as a separate track.",
    "Every formula connects to a visual, a derivation and a check you can perform.",
    "Written to be read deeply, not skimmed: typography, spacing and pace are part of the product.",
];

export default function Home() {
    return (
        <div id="top" className="knowledge-shell relative min-h-screen overflow-x-clip">
            <JsonLd data={homeGraph()} />
            <div className="kb-scroll-progress" aria-hidden />
            <SiteHeader />

            <main>
                {/* ---------------------------------------------------------- */}
                {/* Hero                                                       */}
                {/* ---------------------------------------------------------- */}
                <section className="relative overflow-hidden">
                    <div
                        aria-hidden
                        className="kb-grid-bg kb-grid-drift pointer-events-none absolute inset-x-0 top-0 h-[640px] opacity-50"
                    />
                    <div
                        aria-hidden
                        className="kb-ambient-blob pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-kb-accent/[0.05] blur-[120px]"
                    />
                    <div
                        aria-hidden
                        className="kb-ambient-blob pointer-events-none absolute -bottom-32 left-[-8%] h-[420px] w-[420px] rounded-full bg-kb-accent-2/[0.035] blur-[110px]"
                        style={{ animationDelay: "-6s" }}
                    />

                    <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-5 pt-16 pb-16 sm:px-8 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:pt-24 lg:pb-24">
                        <div className="kb-reveal">
                            <div className="flex items-center gap-3">
                                <span className="h-px w-8 bg-kb-accent/70" />
                                <p className="font-kb-mono text-[11px] uppercase tracking-[0.22em] text-kb-accent">
                                    Knowledge library · Mathematics &amp; computing
                                </p>
                            </div>

                            <h1 className="mt-7 max-w-2xl text-[2.7rem] leading-[1.03] font-normal tracking-[-0.03em] text-kb-fg sm:text-6xl lg:text-[4.35rem]">
                                The mathematics behind deep learning,{" "}
                                <em className="font-kb-serif text-kb-accent italic">
                                    built from first principles.
                                </em>
                            </h1>

                            <p className="mt-7 max-w-xl text-[1.0625rem] leading-[1.8] text-kb-muted sm:text-lg">
                                A library of deep, theory-first courses. Begin with{" "}
                                <span className="text-kb-fg">
                                    Math for Deep Learning in Depth
                                </span>{" "}
                                — twenty-eight modules that take you from high-school
                                algebra to the analysis, probability and optimization
                                behind modern machine learning papers.
                            </p>

                            <div className="mt-9 flex flex-wrap items-center gap-3.5">
                                <a
                                    href={lessonHref("why-deep-math")}
                                    className="group inline-flex items-center gap-2.5 rounded-lg bg-kb-accent px-5 py-3 text-sm font-semibold text-kb-accent-fg transition-colors hover:bg-[#e2b568]"
                                >
                                    Start with L0.1
                                    <span
                                        aria-hidden
                                        className="transition-transform group-hover:translate-x-0.5"
                                    >
                                        →
                                    </span>
                                </a>
                                <a
                                    href={COURSE_HREF}
                                    className="inline-flex items-center gap-2 rounded-lg border border-kb-border bg-kb-surface-1/60 px-5 py-3 text-sm font-medium text-kb-fg transition-colors hover:border-kb-muted/60 hover:bg-kb-surface-2/60"
                                >
                                    Explore the curriculum
                                </a>
                            </div>

                            <dl className="mt-12 grid max-w-lg grid-cols-2 gap-x-5 gap-y-6 border-t border-kb-border pt-6 sm:grid-cols-4">
                                {[
                                    ["Modules", LIBRARY_STATS.modules, "modules"],
                                    ["Pages", LIBRARY_STATS.lessons, "pages"],
                                    ["Labs", LIBRARY_STATS.labs, "interactive"],
                                    ["Reading", LIBRARY_STATS.hours, "hours"],
                                ].map(([label, value, unit]) => (
                                    <div key={label}>
                                        <dt className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/70">
                                            {label}
                                        </dt>
                                        <dd className="mt-1.5 font-kb-serif text-2xl text-kb-fg">
                                            {value}{" "}
                                            <span className="font-kb-sans text-xs text-kb-muted">
                                                {unit}
                                            </span>
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        <div className="kb-reveal lg:pl-2" style={{ animationDelay: "0.12s" }}>
                            <HeroFigure />
                        </div>
                    </div>
                </section>

                {/* ---------------------------------------------------------- */}
                {/* Feature strip                                              */}
                {/* ---------------------------------------------------------- */}
                <section
                    aria-label="What this library offers"
                    className="border-y border-kb-border bg-kb-surface-1/35"
                >
                    <div className="mx-auto grid w-full max-w-7xl gap-px px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
                        {features.map((feature, index) => (
                            <div
                                key={feature.title}
                                className={`kb-scroll-reveal kb-feature-cell group py-7 sm:py-8 ${
                                    index % 2 === 1
                                        ? "sm:border-l sm:border-kb-border sm:pl-6 lg:pl-7"
                                        : ""
                                } ${
                                    index > 0
                                        ? "lg:border-l lg:border-kb-border lg:pl-7"
                                        : ""
                                }`}
                            >
                                <div className="flex items-center gap-2.5">
                                    <span className="font-kb-mono text-[10px] text-kb-accent">
                                        0{index + 1}
                                    </span>
                                    <span className="kb-feature-line h-px w-5 bg-kb-border transition-all duration-300 group-hover:w-8 group-hover:bg-kb-accent/70" />
                                    <h2 className="font-kb-sans text-[13px] font-semibold tracking-wide text-kb-fg">
                                        {feature.title}
                                    </h2>
                                </div>
                                <p className="mt-2.5 text-[13px] leading-relaxed text-kb-muted">
                                    {feature.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ---------------------------------------------------------- */}
                {/* Course library                                             */}
                {/* ---------------------------------------------------------- */}
                <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="kb-kicker font-kb-mono text-[11px] uppercase tracking-[0.22em] text-kb-accent">
                                01 — Course library
                            </p>
                            <h2 className="mt-3 max-w-2xl text-3xl leading-tight text-kb-fg sm:text-[2.5rem]">
                                Deep courses, built in dependency order.
                            </h2>
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed text-kb-muted">
                            Each course is a complete sequence of lessons with
                            definitions, derivations, labs and practice. The catalog
                            grows by whole courses, never by stubs.
                        </p>
                    </div>

                    <div aria-hidden className="kb-flow-rule mt-7" />

                    <div className="mt-9 space-y-6">
                        {FEATURED_COURSES.map((course) => (
                            <article
                                key={course.id}
                                className="kb-lift kb-scroll-reveal kb-live-topline overflow-hidden rounded-2xl border border-kb-border bg-kb-surface-1"
                            >
                                <div className="grid lg:grid-cols-[1.12fr_0.88fr]">
                                    <div className="p-6 sm:p-9 lg:p-11">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="rounded-full border border-kb-success/35 bg-kb-success/[0.07] px-2.5 py-1 font-kb-mono text-[9px] uppercase tracking-[0.14em] text-kb-success">
                                                {course.status} · {course.moduleCount} modules
                                            </span>
                                            {["Mathematics", "Theory-first", "English"].map(
                                                (tag) => (
                                                    <span
                                                        key={tag}
                                                        className="rounded-full border border-kb-border bg-kb-bg/50 px-3 py-1 font-kb-mono text-[10px] uppercase tracking-[0.14em] text-kb-muted"
                                                    >
                                                        {tag}
                                                    </span>
                                                ),
                                            )}
                                        </div>

                                        <h3 className="mt-7 font-kb-serif text-3xl leading-tight text-kb-fg sm:text-[2.6rem]">
                                            <a
                                                href={course.href}
                                                className="transition-colors hover:text-kb-accent"
                                            >
                                                {course.title}
                                            </a>
                                        </h3>

                                        <p className="mt-5 font-kb-serif text-xl leading-snug text-kb-fg sm:text-[1.5rem]">
                                            Learn to read a deep learning paper the way a
                                            mathematician does: find the objects, state the
                                            assumptions, follow the argument.
                                        </p>

                                        <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-kb-muted">
                                            {course.description}
                                        </p>

                                        {course.outcomes && (
                                            <div className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                                                {course.outcomes.map((outcome) => (
                                                    <div key={outcome} className="flex gap-2.5">
                                                        <span className="mt-[3px] font-kb-mono text-[10px] text-kb-accent">
                                                            ✓
                                                        </span>
                                                        <span className="text-[13.5px] leading-relaxed text-kb-fg/80">
                                                            {outcome}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                                            <a
                                                href={course.href}
                                                className="group inline-flex items-center gap-2 rounded-lg bg-kb-accent px-5 py-3 text-sm font-semibold text-kb-accent-fg transition-colors hover:bg-[#e2b568]"
                                            >
                                                View the course
                                                <span
                                                    aria-hidden
                                                    className="transition-transform group-hover:translate-x-0.5"
                                                >
                                                    →
                                                </span>
                                            </a>
                                            <span className="font-kb-mono text-[11px] text-kb-muted/80">
                                                Prerequisite: high-school algebra only
                                            </span>
                                        </div>
                                    </div>

                                    <div className="border-t border-kb-border bg-kb-bg/35 p-5 sm:p-7 lg:border-t-0 lg:border-l">
                                        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-kb-border bg-kb-border">
                                            {[
                                                ["Modules", course.moduleCount],
                                                ["Pages", course.lessonCount],
                                                ["Interactive labs", course.labCount],
                                                ["Reading hours", course.hours],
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

                                        <p className="mt-6 px-1 font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-muted/70">
                                            Curriculum phases
                                        </p>
                                        <div className="mt-3 space-y-2">
                                            {course.phases?.map((phase) => (
                                                <a
                                                    key={phase.range}
                                                    href={`${COURSE_HREF}#syllabus`}
                                                    className="group flex items-center gap-3.5 rounded-xl border border-kb-border/80 bg-kb-surface-1/60 px-4 py-3 transition-colors hover:border-kb-accent/45 hover:bg-kb-surface-2/60"
                                                >
                                                    <span className="w-16 shrink-0 font-kb-mono text-[10px] text-kb-accent">
                                                        {phase.range}
                                                    </span>
                                                    <span className="min-w-0 flex-1 font-kb-serif text-[15px] leading-snug text-kb-fg group-hover:text-kb-accent">
                                                        {phase.title}
                                                    </span>
                                                    <span
                                                        aria-hidden
                                                        className="text-kb-muted/40 transition-colors group-hover:text-kb-accent"
                                                    >
                                                        →
                                                    </span>
                                                </a>
                                            ))}
                                        </div>

                                        <div className="mt-4 px-1">
                                            <a
                                                href={`${COURSE_HREF}#syllabus`}
                                                className="font-kb-mono text-[11px] uppercase tracking-[0.14em] text-kb-muted underline decoration-kb-border underline-offset-4 transition-colors hover:text-kb-fg"
                                            >
                                                Full syllabus &amp; module list
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    {OTHER_COURSES.length > 0 && (
                        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {OTHER_COURSES.map((course) => (
                                <a
                                    key={course.id}
                                    href={course.href}
                                    className="kb-lift kb-scroll-reveal group flex flex-col rounded-2xl border border-kb-border bg-kb-surface-1/70 p-6 transition-colors hover:border-kb-accent/45 hover:bg-kb-surface-2/50"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-accent">
                                            {course.track}
                                        </span>
                                        <span className="rounded-full border border-kb-success/35 bg-kb-success/[0.07] px-2.5 py-1 font-kb-mono text-[9px] uppercase tracking-[0.14em] text-kb-success">
                                            {course.status}
                                        </span>
                                    </div>
                                    <h3 className="mt-4 font-kb-serif text-2xl leading-tight text-kb-fg group-hover:text-kb-accent">
                                        {course.title}
                                    </h3>
                                    <p className="mt-3 text-[14px] leading-relaxed text-kb-muted">
                                        {course.description}
                                    </p>
                                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-kb-border/70 pt-4 font-kb-mono text-[10px] uppercase tracking-[0.12em] text-kb-muted/70">
                                        <span>
                                            {course.moduleCount} modules · {course.lessonCount}{" "}
                                            pages · {course.hours} h
                                        </span>
                                        <span
                                            aria-hidden
                                            className="text-kb-accent transition-transform group-hover:translate-x-0.5"
                                        >
                                            →
                                        </span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    )}

                    <div className="kb-scroll-reveal mt-8 flex flex-col gap-4 border-t border-kb-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/60">
                                Tracks
                            </span>
                            {TRACKS.map((track) => (
                                <a
                                    key={track.slug}
                                    href={track.href}
                                    className="rounded-full border border-kb-border bg-kb-bg/40 px-3 py-1 font-kb-mono text-[10px] uppercase tracking-[0.14em] text-kb-muted transition-colors hover:border-kb-accent/40 hover:text-kb-fg"
                                >
                                    {track.name} · {track.courseCount}{" "}
                                    {track.courseCount === 1 ? "course" : "courses"}
                                </a>
                            ))}
                        </div>
                        <a
                            href="/en/tutorials/"
                            className="font-kb-mono text-[11px] uppercase tracking-[0.14em] text-kb-muted underline decoration-kb-border underline-offset-4 transition-colors hover:text-kb-fg"
                        >
                            Browse all tutorials →
                        </a>
                    </div>
                </section>

                {/* ---------------------------------------------------------- */}
                {/* Curriculum map                                             */}
                {/* ---------------------------------------------------------- */}
                <section className="border-y border-kb-border bg-kb-surface-1/30">
                    <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="kb-kicker font-kb-mono text-[11px] uppercase tracking-[0.22em] text-kb-accent">
                                    02 — Curriculum map
                                </p>
                                <h2 className="mt-3 max-w-2xl text-3xl leading-tight text-kb-fg sm:text-[2.5rem]">
                                    One dependency chain, five phases.
                                </h2>
                            </div>
                            <p className="max-w-md text-sm leading-relaxed text-kb-muted">
                                The flagship course is complete from M0 to M27. Every
                                phase builds only on the phases before it, with a
                                checkpoint at the end of every module.
                            </p>
                        </div>

                        <div className="kb-scroll-reveal kb-live-topline mt-9 overflow-hidden rounded-2xl border border-kb-border bg-kb-bg/40 px-4 py-5 sm:px-7 sm:py-6">
                            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                                <p className="font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted/70">
                                    Dependency chain · {COURSE.modules.length} modules · {LIBRARY_STATS.lessons} pages
                                </p>
                                <p className="font-kb-mono text-[10px] text-kb-accent/80">
                                    one path, no gaps
                                </p>
                            </div>
                            <KnowledgePulse variant="curriculum" className="mt-3" />
                        </div>

                        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                            {CURRICULUM_PHASES.map((phase, index) => (
                                <article
                                    key={phase.range}
                                    className="kb-scroll-reveal kb-lift flex flex-col rounded-xl border border-kb-border/80 bg-kb-bg/45 p-5"
                                >
                                    <div className="flex items-center justify-between">
                                        <p className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-accent/85">
                                            {phase.range}
                                        </p>
                                        <span className="flex items-center gap-1.5 font-kb-mono text-[10px] text-kb-muted/45">
                                            <span
                                                aria-hidden
                                                className="kb-phase-dot h-1.5 w-1.5 rounded-full bg-kb-accent/80"
                                                style={{
                                                    animationDelay: `${index * 0.35}s`,
                                                }}
                                            />
                                            0{index + 1}
                                        </span>
                                    </div>
                                    <h3 className="mt-3 font-kb-serif text-lg leading-snug text-kb-fg/90">
                                        {phase.title}
                                    </h3>
                                    <p className="mt-2.5 text-[13px] leading-relaxed text-kb-muted">
                                        {phase.description}
                                    </p>
                                </article>
                            ))}
                        </div>

                        <div className="kb-scroll-reveal mt-7 flex flex-wrap items-center justify-between gap-4">
                            <p className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/60">
                                {COURSE.modules.length} modules · M0–M27 ·{" "}
                                {LIBRARY_STATS.lessons} pages · {COURSE.estimatedHours} h
                            </p>
                            <a
                                href={`${COURSE_HREF}#syllabus`}
                                className="font-kb-mono text-[11px] uppercase tracking-[0.14em] text-kb-fg underline decoration-kb-accent/60 underline-offset-4 transition-colors hover:text-kb-accent"
                            >
                                Open the full syllabus →
                            </a>
                        </div>
                    </div>
                </section>

                {/* ---------------------------------------------------------- */}
                {/* Method                                                     */}
                {/* ---------------------------------------------------------- */}
                <section>
                    <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
                        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                            <div className="kb-scroll-reveal">
                                <p className="kb-kicker font-kb-mono text-[11px] uppercase tracking-[0.22em] text-kb-accent">
                                    03 — How a lesson works
                                </p>
                                <h2 className="mt-3 text-3xl leading-tight text-kb-fg sm:text-[2.5rem]">
                                    A consistent rhythm,
                                    <br />
                                    built for understanding.
                                </h2>
                                <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-kb-muted">
                                    Every lesson follows the same structure, so you can
                                    spend your attention on the mathematics rather than
                                    figuring out how to read the page.
                                </p>
                                <div aria-hidden className="kb-flow-rule mt-7 max-w-xs" />
                            </div>

                            <ol className="grid gap-px overflow-hidden rounded-2xl border border-kb-border bg-kb-border sm:grid-cols-2">
                                {methodSteps.map((step) => (
                                    <li
                                        key={step.number}
                                        className="kb-scroll-reveal kb-step-item bg-kb-bg/80 p-6 sm:p-7"
                                    >
                                        <span className="font-kb-serif text-3xl text-kb-accent/80 italic">
                                            {step.number}
                                        </span>
                                        <h3 className="mt-4 font-kb-serif text-xl text-kb-fg">
                                            {step.title}
                                        </h3>
                                        <p className="mt-2.5 text-[13.5px] leading-[1.75] text-kb-muted">
                                            {step.text}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </section>

                {/* ---------------------------------------------------------- */}
                {/* Principles + CTA                                            */}
                {/* ---------------------------------------------------------- */}
                <section className="border-t border-kb-border bg-kb-surface-1/30">
                    <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
                        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
                            <div className="kb-scroll-reveal">
                                <p className="kb-kicker font-kb-mono text-[11px] uppercase tracking-[0.22em] text-kb-accent">
                                    04 — What makes this different
                                </p>
                                <h2 className="mt-3 max-w-lg text-3xl leading-tight text-kb-fg sm:text-[2.5rem]">
                                    Deep material, presented with care.
                                </h2>
                                <ul className="mt-7 space-y-0 border-t border-kb-border">
                                    {principles.map((principle, index) => (
                                        <li
                                            key={principle}
                                            className="kb-principle-row flex gap-4 border-b border-kb-border py-4"
                                        >
                                            <span className="mt-0.5 font-kb-mono text-[10px] text-kb-accent/80">
                                                0{index + 1}
                                            </span>
                                            <span className="text-[15px] leading-relaxed text-kb-fg/85">
                                                {principle}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="kb-lift kb-scroll-reveal kb-live-topline flex flex-col justify-between gap-8 overflow-hidden rounded-2xl border border-kb-accent/25 bg-kb-accent/[0.055] p-7 sm:p-10">
                                <div>
                                    <span className="kb-quote-mark font-kb-serif text-5xl leading-none text-kb-accent/60">
                                        “
                                    </span>
                                    <p className="mt-2 font-kb-serif text-[1.65rem] leading-[1.35] text-kb-fg sm:text-[1.9rem]">
                                        A formula is a compressed argument. When you can
                                        unpack it, you can tell what a paper actually
                                        claims — and when it is quietly assuming more than
                                        it says.
                                    </p>
                                </div>
                                <div className="border-t border-kb-accent/20 pt-6">
                                    <p className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                        From Lesson L0.1
                                    </p>
                                    <p className="mt-2 text-sm leading-relaxed text-kb-muted">
                                        Start at the beginning, or go straight to the
                                        course overview and pick a module.
                                    </p>
                                    <div className="mt-5 flex flex-wrap gap-3">
                                        <a
                                            href={lessonHref("why-deep-math")}
                                            className="inline-flex items-center gap-2 rounded-lg bg-kb-accent px-4 py-2.5 text-sm font-semibold text-kb-accent-fg transition-colors hover:bg-[#e2b568]"
                                        >
                                            Begin Lesson L0.1 →
                                        </a>
                                        <a
                                            href="/en/tutorials/"
                                            className="inline-flex items-center gap-2 rounded-lg border border-kb-border bg-kb-bg/30 px-4 py-2.5 text-sm text-kb-fg transition-colors hover:border-kb-muted/60"
                                        >
                                            All tutorials
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <SiteFooter />
        </div>
    );
}
