import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/knowledge/SiteFooter";
import { SiteHeader } from "@/components/knowledge/SiteHeader";
import { KnowledgePulse } from "@/components/knowledge/KnowledgePulse";
import {
    CourseTopicGraph,
    type TopicGraphModule,
} from "@/components/knowledge/CourseTopicGraph";
import {
    MODULE_PHASE_COLORS,
    ModuleTopicVisual,
    modulePhaseIndex,
} from "@/components/knowledge/ModuleTopicVisual";
import {
    COURSE,
    COURSE_FAQS,
    COURSE_HREF,
    CURRICULUM_PHASES,
    LOCALE,
    TOTAL_INTERACTIVE_LABS,
    TOTAL_LADDER_PROBLEMS,
    TOTAL_LESSONS,
    TOTAL_MINUTES,
    TOTAL_MODULES,
    lessonHref,
} from "@/lib/course/data";
import { courseOverviewGraph } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
    return [{ locale: LOCALE }];
}

const TOPIC_GRAPH_MODULES: TopicGraphModule[] = COURSE.modules.map(
    (module, index) => {
        const first = module.lessons[0];
        return {
            id: module.id,
            index,
            layer: module.layer,
            title: module.title,
            subtitle: module.subtitle,
            description: module.description,
            lessonCount: module.lessons.length,
            minutes: module.lessons.reduce(
                (sum, lesson) => sum + lesson.durationMinutes,
                0,
            ),
            startId: first.id,
            startTitle: first.title,
            startHref: lessonHref(first.slug),
        };
    },
);

const COURSE_META_TITLE = `Math for Deep Learning in Depth — ${TOTAL_MODULES} Modules, ${TOTAL_LESSONS} Lessons | psan3333`;
const COURSE_META_DESCRIPTION = `A theory-first mathematics course for deep learning: ${TOTAL_MODULES} modules, ${TOTAL_LESSONS} lessons, ${TOTAL_INTERACTIVE_LABS} interactive labs and ${TOTAL_LADDER_PROBLEMS.toLocaleString("en-US")} solved problems — from high-school algebra to optimal control.`;

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    if (locale !== LOCALE) return {};
    return {
        title: COURSE_META_TITLE,
        description: COURSE_META_DESCRIPTION,
        keywords: [
            "mathematics for deep learning",
            "deep learning mathematics",
            "linear algebra for machine learning",
            "multivariable calculus",
            "probability theory",
            "convex optimization",
            "optimal transport",
            "information geometry",
            "statistical learning theory",
            "Fourier analysis",
        ],
        alternates: { canonical: absoluteUrl(COURSE_HREF) },
        openGraph: {
            title: COURSE_META_TITLE,
            description: COURSE_META_DESCRIPTION,
            url: absoluteUrl(COURSE_HREF),
            siteName: "psan3333",
            locale: "en_US",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: COURSE_META_TITLE,
            description: COURSE_META_DESCRIPTION,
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
        <div id="top" className="knowledge-shell relative min-h-screen overflow-x-clip">
            <JsonLd data={courseOverviewGraph()} />
            <div className="kb-scroll-progress" aria-hidden />
            <SiteHeader />

            <main>
                {/* Course hero */}
                <section className="relative overflow-hidden border-b border-kb-border">
                    <div
                        aria-hidden
                        className="kb-grid-bg kb-grid-drift pointer-events-none absolute inset-0 opacity-45"
                    />
                    <div
                        aria-hidden
                        className="kb-ambient-blob pointer-events-none absolute top-0 right-[-5%] h-[460px] w-[460px] rounded-full bg-kb-accent/[0.045] blur-[110px]"
                    />
                    <div
                        aria-hidden
                        className="kb-ambient-blob pointer-events-none absolute -bottom-24 left-[-6%] h-[360px] w-[360px] rounded-full bg-kb-accent-2/[0.03] blur-[100px]"
                        style={{ animationDelay: "-7s" }}
                    />

                    <div className="relative mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
                        <nav
                            aria-label="Breadcrumb"
                            className="kb-reveal flex flex-wrap items-center gap-2 font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted/70"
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

                        <div className="mt-10 grid gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-16">
                            <div className="kb-reveal" style={{ animationDelay: "0.06s" }}>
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
                                    <a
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
                                    </a>
                                    <a
                                        href="#syllabus"
                                        className="inline-flex items-center gap-2 rounded-lg border border-kb-border bg-kb-surface-1/60 px-5 py-3 text-sm font-medium text-kb-fg transition-colors hover:border-kb-muted/60 hover:bg-kb-surface-2/60"
                                    >
                                        Browse the syllabus
                                    </a>
                                </div>
                            </div>

                            <aside
                                className="kb-reveal kb-live-topline self-start overflow-hidden rounded-2xl border border-kb-border bg-kb-surface-1/85 p-6 backdrop-blur-sm sm:p-7"
                                style={{ animationDelay: "0.14s" }}
                            >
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
                                            `${TOTAL_MINUTES} min · ~${Math.round(TOTAL_MINUTES / 60)} h`,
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

                {/* Animated curriculum pulse */}
                <section className="border-b border-kb-border bg-kb-surface-1/25">
                    <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
                        <div className="kb-scroll-reveal kb-live-topline overflow-hidden rounded-2xl border border-kb-border bg-kb-bg/45 px-4 py-6 sm:px-7">
                            <div className="flex flex-col gap-2 px-1 sm:flex-row sm:items-end sm:justify-between">
                                <div>
                                    <p className="kb-kicker font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                        Curriculum pulse
                                    </p>
                                    <h2 className="mt-1.5 font-kb-serif text-2xl text-kb-fg">
                                        One dependency chain, from notation to optimal control
                                    </h2>
                                </div>
                                <p className="max-w-sm text-xs leading-relaxed text-kb-muted">
                                    Each dot is a module; bar height reflects lesson count.
                                    The signal travels through five phases in order — no
                                    module assumes material from a later one.
                                </p>
                            </div>
                            <KnowledgePulse variant="curriculum" className="mt-5" />
                            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 px-1 font-kb-mono text-[10px] text-kb-muted/70">
                                {CURRICULUM_PHASES.map((phase) => (
                                    <span key={phase.range}>
                                        <span className="text-kb-accent">{phase.range}</span>{" "}
                                        {phase.title}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Interactive topic dependency graph */}
                <section
                    id="topic-graph"
                    className="scroll-mt-20 border-b border-kb-border"
                >
                    <div className="mx-auto w-full max-w-7xl scroll-mt-20 px-5 py-12 sm:px-8 sm:py-14">
                        <div className="kb-scroll-reveal mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="kb-kicker font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                    Interactive topic graph
                                </p>
                                <h2 className="mt-2 font-kb-serif text-2xl leading-snug text-kb-fg sm:text-3xl">
                                    Every topic, and what it unlocks
                                </h2>
                            </div>
                            <p className="max-w-md text-sm leading-relaxed text-kb-muted">
                                Explore the {TOTAL_MODULES} modules as a directed graph.
                                Hover, tap or tab through a vertex to preview the module,
                                see its direct prerequisites and jump straight into it.
                                Solid arrows trace the core M0→M27 path; dashed arrows
                                mark cross-topic links.
                            </p>
                        </div>
                        <div className="kb-scroll-reveal kb-live-topline overflow-hidden rounded-2xl border border-kb-border bg-kb-surface-1/35 p-3 sm:p-5">
                            <CourseTopicGraph modules={TOPIC_GRAPH_MODULES} />
                        </div>
                    </div>
                </section>

                {/* Why this course */}
                <section className="border-b border-kb-border">
                    <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-14">
                        <div className="kb-scroll-reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="kb-kicker font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                    Built for depth
                                </p>
                                <h2 className="mt-2 font-kb-serif text-2xl text-kb-fg sm:text-3xl">
                                    A course designed to be understood, not skimmed.
                                </h2>
                            </div>
                            <p className="max-w-md text-sm leading-relaxed text-kb-muted">
                                Theory, worked examples, interactive labs and
                                increasingly hard practice are woven into every
                                lesson — one continuous path from notation to
                                research-level ML mathematics.
                            </p>
                        </div>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {[
                                {
                                    symbol: "∑",
                                    stat: `${TOTAL_MODULES} modules · ${TOTAL_LESSONS} pages`,
                                    title: "One dependency chain",
                                    copy: "Only high-school algebra is assumed. Every module builds on the previous one, with checkpoints that expose gaps before they compound.",
                                },
                                {
                                    symbol: "∂",
                                    stat: "3+ worked examples per lesson",
                                    title: "Theory with the work shown",
                                    copy: "Derivations, multiple fully solved examples with hints, and the subtle pitfalls that matter when reading modern papers.",
                                },
                                {
                                    symbol: "◈",
                                    stat: `${TOTAL_INTERACTIVE_LABS} interactive labs`,
                                    title: "See the geometry move",
                                    copy: "Adjust parameters in in-page visualizations — from eigenvectors and distributions to optimal transport and Brownian paths.",
                                },
                                {
                                    symbol: "↗",
                                    stat: `${TOTAL_LADDER_PROBLEMS.toLocaleString("en-US")} solved problems`,
                                    title: "Practice that ramps up",
                                    copy: "Every lesson ends with a four-tier ladder — warm-up, core, challenge and real-world — with hints and full solutions.",
                                },
                            ].map((item, index) => (
                                <article
                                    key={item.title}
                                    className="kb-lift kb-scroll-reveal group rounded-xl border border-kb-border bg-kb-bg/45 p-5"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <span
                                            aria-hidden
                                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-kb-accent/35 bg-kb-accent/[0.07] font-kb-serif text-lg text-kb-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105"
                                        >
                                            {item.symbol}
                                        </span>
                                        <span className="font-kb-mono text-[9px] uppercase tracking-[0.14em] text-kb-muted/55">
                                            0{index + 1}
                                        </span>
                                    </div>
                                    <p className="mt-4 font-kb-mono text-[10px] uppercase tracking-[0.12em] text-kb-accent/90">
                                        {item.stat}
                                    </p>
                                    <h3 className="mt-2 font-kb-serif text-lg leading-snug text-kb-fg">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-[13px] leading-[1.7] text-kb-muted">
                                        {item.copy}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Outcomes */}
                <section className="border-b border-kb-border bg-kb-surface-1/30">
                    <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
                        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
                            <div className="kb-scroll-reveal">
                                <p className="kb-kicker font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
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
                                        className="kb-scroll-reveal kb-step-item flex gap-4 bg-kb-bg/80 px-5 py-5"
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
                    <div className="kb-scroll-reveal flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="kb-kicker font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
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
                        {COURSE.modules.map((module, moduleIndex) => {
                            const moduleMinutes = module.lessons.reduce(
                                (sum, lesson) => sum + lesson.durationMinutes,
                                0,
                            );
                            const phaseIndex = modulePhaseIndex(moduleIndex);
                            const phaseColor = MODULE_PHASE_COLORS[phaseIndex];
                            return (
                                <article
                                    id={`module-${module.id.toLowerCase()}`}
                                    key={module.id}
                                    className="kb-module-card kb-scroll-reveal group overflow-hidden rounded-2xl border border-kb-border bg-kb-surface-1/55"
                                    style={
                                        {
                                            "--kb-topic-accent": phaseColor,
                                        } as CSSProperties
                                    }
                                >
                                    <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
                                        <div className="kb-module-panel flex flex-col border-b border-kb-border bg-kb-bg/35 p-6 sm:p-8 lg:border-r lg:border-b-0">
                                            <div className="flex items-center gap-3">
                                                <span className="kb-phase-badge flex h-9 w-9 items-center justify-center rounded-lg border font-kb-mono text-xs">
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
                                            <div
                                                aria-hidden="true"
                                                className="kb-topic-stage mt-6 flex flex-1 flex-col justify-center overflow-hidden rounded-xl border border-kb-border/80 bg-kb-bg/50 px-3 pb-3 pt-2.5"
                                            >
                                                <div className="flex items-center justify-between gap-3 font-kb-mono text-[9px] uppercase tracking-[0.16em] text-kb-muted/55">
                                                    <span>Topic map</span>
                                                    <span>{module.id}</span>
                                                </div>
                                                <ModuleTopicVisual
                                                    moduleId={module.id}
                                                    className="mt-1 h-[92px] w-full"
                                                />
                                            </div>
                                        </div>

                                        <ol className="divide-y divide-kb-border/70">
                                            {module.lessons.map((lesson) => {
                                                const isCheckpoint =
                                                    lesson.kind === "checkpoint";
                                                return (
                                                    <li key={lesson.slug}>
                                                        <a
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
                                                        </a>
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
                        <div className="kb-scroll-reveal flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="kb-kicker font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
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
                            {CURRICULUM_PHASES.map((item, index) => {
                                const phaseColor = MODULE_PHASE_COLORS[index];
                                const phaseModuleCount = COURSE.modules.filter(
                                    (_, moduleIndex) =>
                                        modulePhaseIndex(moduleIndex) === index,
                                ).length;
                                return (
                                    <div
                                        id={`phase-${index}`}
                                        key={item.range}
                                        className="kb-phase-card kb-scroll-reveal relative overflow-hidden rounded-xl border border-kb-border/80 bg-kb-bg/50 p-5"
                                        style={
                                            {
                                                "--kb-phase-color": phaseColor,
                                            } as CSSProperties
                                        }
                                    >
                                        <span
                                            aria-hidden
                                            className="absolute inset-x-0 top-0 h-px"
                                            style={{
                                                background: `linear-gradient(90deg, ${phaseColor}, transparent)`,
                                            }}
                                        />
                                        <div className="flex items-center justify-between">
                                            <p className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-accent/85">
                                                {item.range}
                                            </p>
                                            <span className="flex items-center gap-1.5 font-kb-mono text-[10px] text-kb-muted/45">
                                                <span
                                                    aria-hidden
                                                    className="kb-phase-dot h-1.5 w-1.5 rounded-full"
                                                    style={{
                                                        backgroundColor: phaseColor,
                                                        animationDelay: `${index * 0.35}s`,
                                                    }}
                                                />
                                                0{index + 1}
                                            </span>
                                        </div>
                                        <h3 className="mt-3 font-kb-serif text-lg leading-snug text-kb-fg/90">
                                            {item.title}
                                        </h3>
                                        <p className="mt-2.5 text-[13px] leading-relaxed text-kb-muted">
                                            {item.description}
                                        </p>
                                        <p className="mt-3 font-kb-mono text-[9px] uppercase tracking-[0.14em] text-kb-muted/50">
                                            {phaseModuleCount} modules
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        <p className="mt-6 font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/60">
                            {COURSE.modules.length} modules · M0–M27 · {TOTAL_LESSONS} pages ·{" "}
                            ~{COURSE.estimatedHours} h
                        </p>
                    </div>
                </section>

                {/* FAQ */}
                <section
                    id="faq"
                    className="border-b border-kb-border bg-kb-surface-1/30"
                >
                    <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
                        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
                            <div className="kb-scroll-reveal">
                                <p className="kb-kicker font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                    Course FAQ
                                </p>
                                <h2 className="mt-2.5 font-kb-serif text-2xl leading-snug text-kb-fg sm:text-3xl">
                                    Questions before you start
                                </h2>
                                <p className="mt-4 max-w-sm text-sm leading-relaxed text-kb-muted">
                                    Everything you need to know about the
                                    prerequisites, the format and what is inside
                                    each lesson.
                                </p>
                            </div>
                            <div className="space-y-3">
                                {COURSE_FAQS.map((item, index) => (
                                    <details
                                        key={item.question}
                                        className="kb-faq-item kb-scroll-reveal group rounded-xl border border-kb-border bg-kb-bg/55 px-5 py-4 open:border-kb-accent/35"
                                        open={index === 0}
                                    >
                                        <summary className="flex cursor-pointer items-center justify-between gap-4 text-left font-kb-serif text-[1.05rem] leading-snug text-kb-fg">
                                            <span>{item.question}</span>
                                            <span
                                                aria-hidden
                                                className="kb-faq-chevron shrink-0 font-kb-mono text-sm text-kb-accent transition-transform duration-200"
                                            >
                                                ▸
                                            </span>
                                        </summary>
                                        <p className="mt-3 max-w-3xl text-sm leading-[1.85] text-kb-muted">
                                            {item.answer}
                                        </p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
                    <div className="kb-lift kb-scroll-reveal kb-live-topline flex flex-col gap-7 overflow-hidden rounded-2xl border border-kb-accent/25 bg-kb-accent/[0.055] p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="kb-kicker font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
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
                        <a
                            href={lessonHref(firstLesson.slug)}
                            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-kb-accent px-5 py-3 text-sm font-semibold text-kb-accent-fg transition-colors hover:bg-[#e2b568] md:self-auto"
                        >
                            Begin {firstLesson.id} →
                        </a>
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
