import React from "react";
import { InlineText } from "@/components/math/InlineText";
import { Math } from "@/components/math/Math";
import { InteractiveFigure } from "@/components/course/InteractiveFigure";
import { Quiz } from "@/components/course/Quiz";
import { DerivationSteps } from "@/components/course/DerivationSteps";
import { CodingExercise } from "@/components/course/CodingExercise";
import { ContentCarousel } from "@/components/course/ContentCarousel";
import type { Block, CalloutTone, LadderGroup, LadderProblem, Task } from "@/lib/course/types";

function CalloutIcon({ tone }: { tone: CalloutTone }) {
    if (tone === "warning") {
        return (
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-kb-danger/50 font-kb-mono text-xs text-kb-danger">
                !
            </span>
        );
    }
    if (tone === "dl") {
        return (
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-kb-accent-2/60 font-kb-mono text-xs text-kb-accent-2">
                →
            </span>
        );
    }
    return (
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-kb-accent/50 font-kb-serif text-sm text-kb-accent">
            ◆
        </span>
    );
}

const CALLOUT_STYLES: Record<
    CalloutTone,
    { border: string; bg: string; label: string; labelColor: string }
> = {
    insight: {
        border: "border-l-kb-accent/80",
        bg: "bg-kb-accent/[0.055]",
        label: "Key idea",
        labelColor: "text-kb-accent",
    },
    warning: {
        border: "border-l-kb-danger/70",
        bg: "bg-kb-danger/[0.055]",
        label: "Watch out",
        labelColor: "text-kb-danger",
    },
    dl: {
        border: "border-l-kb-accent-2/80",
        bg: "bg-kb-accent-2/[0.055]",
        label: "Connection to ML/DL",
        labelColor: "text-kb-accent-2",
    },
};

function ExampleBlock({
    title,
    text,
    hint,
    steps,
    result,
    embedded = false,
}: {
    title: string;
    text: string;
    hint?: string;
    steps?: string[];
    result?: string;
    embedded?: boolean;
}) {
    return (
        <div
            className={
                embedded
                    ? ""
                    : "my-7 overflow-hidden rounded-xl border border-kb-border bg-kb-surface-1"
            }
        >
            <div
                className={
                    embedded
                        ? "flex items-center gap-2.5 px-5 pt-4 pb-1"
                        : "flex items-center gap-2.5 border-b border-kb-border px-5 py-3"
                }
            >
                <span className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                    Worked example
                </span>
                <span className="h-3 w-px bg-kb-border" />
                <h4 className="font-kb-serif text-base text-kb-fg">{title}</h4>
            </div>
            <div className="space-y-4 px-5 py-4">
                <p className="text-[15px] leading-[1.8] text-kb-fg/88">
                    <InlineText text={text} />
                </p>
                {hint && (
                    <details className="group rounded-lg border border-kb-border/80 bg-kb-bg/45 px-3.5 py-2.5">
                        <summary className="cursor-pointer list-none font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-accent marker:hidden">
                            <span className="inline-flex items-center gap-2">
                                <span className="text-[11px] transition-transform group-open:rotate-90">
                                    ▸
                                </span>
                                Hint
                            </span>
                        </summary>
                        <p className="mt-2 text-sm leading-relaxed text-kb-muted">
                            <InlineText text={hint} />
                        </p>
                    </details>
                )}
                {steps && steps.length > 0 && (
                    <ol className="space-y-2.5">
                        {steps.map((step, index) => (
                            <li key={index} className="flex gap-3 text-[15px] leading-relaxed">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-kb-border bg-kb-surface-2 font-kb-mono text-[10px] text-kb-muted">
                                    {index + 1}
                                </span>
                                <span className="min-w-0 flex-1 text-kb-fg/85">
                                    <InlineText text={step} />
                                </span>
                            </li>
                        ))}
                    </ol>
                )}
                {result && (
                    <div className="flex flex-wrap items-baseline gap-2 rounded-lg border border-kb-accent/25 bg-kb-accent/[0.06] px-3.5 py-2.5 text-sm">
                        <span className="font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-accent">
                            Result
                        </span>
                        <span className="min-w-0 max-w-full text-kb-fg">
                            <InlineText text={result} />
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

function TaskItem({ task, index }: { task: Task; index: number }) {
    return (
        <li className="rounded-xl border border-kb-border bg-kb-surface-1 p-4">
            <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-kb-accent/45 font-kb-mono text-[10px] text-kb-accent">
                    {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                    <h4 className="font-kb-serif text-lg text-kb-fg">{task.title}</h4>
                    <p className="mt-2 text-[15px] leading-[1.75] text-kb-fg/85">
                        <InlineText text={task.prompt} />
                    </p>
                    <div className="mt-3">
                        <p className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted">
                            Acceptance criteria
                        </p>
                        <ul className="mt-1.5 space-y-1">
                            {task.criteria.map((criterion, i) => (
                                <li
                                    key={i}
                                    className="flex gap-2 text-sm leading-relaxed text-kb-muted"
                                >
                                    <span className="mt-0.5 shrink-0 text-kb-accent-2">✓</span>
                                    <span className="min-w-0 flex-1">
                                        <InlineText text={criterion} />
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {(task.hint || task.solution) && (
                        <div className="mt-3 space-y-2">
                            {task.hint && (
                                <details className="group rounded-lg border border-kb-border/80 bg-kb-bg/45 px-3.5 py-2.5">
                                    <summary className="cursor-pointer list-none text-sm font-medium text-kb-accent marker:hidden">
                                        <span className="inline-flex items-center gap-2">
                                            <span className="font-kb-mono text-xs transition-transform group-open:rotate-90">
                                                ▸
                                            </span>
                                            Hint
                                        </span>
                                    </summary>
                                    <p className="mt-2 text-sm leading-relaxed text-kb-muted">
                                        <InlineText text={task.hint} />
                                    </p>
                                </details>
                            )}
                            {task.solution && (
                                <details className="group rounded-lg border border-kb-border/80 bg-kb-bg/45 px-3.5 py-2.5">
                                    <summary className="cursor-pointer list-none text-sm font-medium text-kb-muted marker:hidden">
                                        <span className="inline-flex items-center gap-2">
                                            <span className="font-kb-mono text-xs transition-transform group-open:rotate-90">
                                                ▸
                                            </span>
                                            Solution sketch
                                        </span>
                                    </summary>
                                    <p className="mt-2 text-sm leading-relaxed text-kb-muted">
                                        <InlineText text={task.solution} />
                                    </p>
                                </details>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </li>
    );
}


const TIER_META: Record<
    LadderGroup["tier"],
    { label: string; badge: string; rule: string; chip: string }
> = {
    "warm-up": {
        label: "Warm-up",
        badge: "border-kb-accent/40 bg-kb-accent/[0.08] text-kb-accent",
        rule: "border-kb-accent/35",
        chip: "text-kb-accent",
    },
    core: {
        label: "Core",
        badge: "border-kb-accent-2/40 bg-kb-accent-2/[0.08] text-kb-accent-2",
        rule: "border-kb-accent-2/35",
        chip: "text-kb-accent-2",
    },
    challenge: {
        label: "Challenge",
        badge: "border-kb-warning/45 bg-kb-warning/[0.08] text-kb-warning",
        rule: "border-kb-warning/35",
        chip: "text-kb-warning",
    },
    "real-world": {
        label: "Real-world",
        badge: "border-kb-danger/40 bg-kb-danger/[0.07] text-kb-danger",
        rule: "border-kb-danger/30",
        chip: "text-kb-danger",
    },
};

function LadderProblemCard({
    problem,
    index,
}: {
    problem: LadderProblem;
    index: number;
}) {
    return (
        <li className="rounded-xl border border-kb-border bg-kb-surface-1/85 p-4 sm:p-5">
            <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-kb-border bg-kb-surface-2 font-kb-mono text-[10px] text-kb-muted">
                    {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                    <h4 className="font-kb-serif text-[1.05rem] leading-snug text-kb-fg">
                        {problem.title}
                    </h4>
                    <p className="mt-2 text-[15px] leading-[1.78] text-kb-fg/88">
                        <InlineText text={problem.prompt} />
                    </p>
                    <div className="mt-3.5 space-y-2">
                        {problem.hint && (
                            <details className="group rounded-lg border border-kb-border/80 bg-kb-bg/45 px-3.5 py-2.5">
                                <summary className="cursor-pointer list-none font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-accent marker:hidden">
                                    <span className="inline-flex items-center gap-2">
                                        <span className="text-[11px] transition-transform group-open:rotate-90">
                                            ▸
                                        </span>
                                        Hint
                                    </span>
                                </summary>
                                <p className="mt-2 text-sm leading-relaxed text-kb-muted">
                                    <InlineText text={problem.hint} />
                                </p>
                            </details>
                        )}
                        <details className="group rounded-lg border border-kb-border/80 bg-kb-bg/45 px-3.5 py-2.5">
                            <summary className="cursor-pointer list-none font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-accent-2 marker:hidden">
                                <span className="inline-flex items-center gap-2">
                                    <span className="text-[11px] transition-transform group-open:rotate-90">
                                        ▸
                                    </span>
                                    Full solution
                                </span>
                            </summary>
                            <div className="mt-3 space-y-3">
                                <ol className="space-y-2">
                                    {problem.steps.map((step, stepIndex) => (
                                        <li
                                            key={stepIndex}
                                            className="flex gap-2.5 text-sm leading-relaxed text-kb-fg/85"
                                        >
                                            <span className="mt-0.5 font-kb-mono text-[10px] text-kb-muted">
                                                {stepIndex + 1}.
                                            </span>
                                            <span className="min-w-0 flex-1">
                                                <InlineText text={step} />
                                            </span>
                                        </li>
                                    ))}
                                </ol>
                                {problem.result && (
                                    <div className="flex flex-wrap items-baseline gap-2 rounded-lg border border-kb-accent/25 bg-kb-accent/[0.06] px-3 py-2 text-sm">
                                        <span className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-accent">
                                            Answer
                                        </span>
                                        <span className="min-w-0 max-w-full text-kb-fg">
                                            <InlineText text={problem.result} />
                                        </span>
                                    </div>
                                )}
                            </div>
                        </details>
                    </div>
                </div>
            </div>
        </li>
    );
}

function ProblemLadder({
    title,
    intro,
    groups,
}: {
    title: string;
    intro?: string;
    groups: LadderGroup[];
}) {
    const total = groups.reduce((sum, group) => sum + group.problems.length, 0);
    return (
        <section
            aria-label={title}
            className="my-9 overflow-hidden rounded-2xl border border-kb-border bg-kb-surface-1/45"
        >
            <div className="border-b border-kb-border bg-kb-surface-2/35 px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <p className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                            Example ladder · ascending difficulty
                        </p>
                        <h3 className="mt-1 font-kb-serif text-2xl text-kb-fg">{title}</h3>
                    </div>
                    <span className="font-kb-mono text-[10px] uppercase tracking-[0.14em] text-kb-muted">
                        {groups.length} tiers · {total} solved problems
                    </span>
                </div>
                {intro && (
                    <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-kb-muted">
                        <InlineText text={intro} />
                    </p>
                )}
            </div>
            <div className="space-y-7 p-5 sm:p-6">
                {groups.map((group, groupIndex) => (
                    <div
                        key={group.tier}
                        className={`border-l-2 pl-4 sm:pl-5 ${TIER_META[group.tier].rule}`}
                    >
                        <div className="flex flex-wrap items-center gap-2">
                            <span
                                className={`rounded-full border px-2.5 py-1 font-kb-mono text-[9px] uppercase tracking-[0.16em] ${TIER_META[group.tier].badge}`}
                            >
                                Tier {groupIndex + 1} · {TIER_META[group.tier].label}
                            </span>
                            <h4 className={`font-kb-mono text-[10px] uppercase tracking-[0.16em] ${TIER_META[group.tier].chip}`}>
                                {group.title}
                            </h4>
                        </div>
                        <ol className="mt-3 space-y-3">
                            {group.problems.map((problem, problemIndex) => (
                                <LadderProblemCard
                                    key={`${group.tier}-${problemIndex}`}
                                    problem={problem}
                                    index={problemIndex}
                                />
                            ))}
                        </ol>
                    </div>
                ))}
            </div>
        </section>
    );
}

export function BlockRenderer({ block }: { block: Block }) {
    switch (block.type) {
        case "p":
            return (
                <p className="my-4 text-[1.0625rem] leading-[1.82] text-kb-fg/90">
                    <InlineText text={block.text} />
                </p>
            );

        case "subheading":
            return (
                <div className="mt-10 mb-3 flex items-center gap-3 first:mt-0">
                    <span className="h-px w-5 bg-kb-accent/70" aria-hidden />
                    <h3 className="font-kb-serif text-xl text-kb-fg">
                        <InlineText text={block.text} />
                    </h3>
                </div>
            );

        case "formula":
            return (
                <figure className="my-6 overflow-x-auto rounded-xl border border-kb-border bg-kb-surface-1/75 px-4 py-4 text-center sm:px-5 sm:py-5">
                    <div className="text-kb-fg">
                        <Math tex={block.tex} display />
                    </div>
                    {block.label && (
                        <figcaption className="mt-3 font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted">
                            {block.label}
                        </figcaption>
                    )}
                </figure>
            );

        case "list":
            return block.ordered ? (
                <ol className="kb-bullets kb-bullets-decimal my-4 space-y-1.5">
                    {block.items.map((item, i) => (
                        <li key={i}>
                            <InlineText text={item} />
                        </li>
                    ))}
                </ol>
            ) : (
                <ul className="kb-bullets my-4 space-y-1.5">
                    {block.items.map((item, i) => (
                        <li key={i}>
                            <InlineText text={item} />
                        </li>
                    ))}
                </ul>
            );

        case "table": {
            const wide = block.headers.length >= 4;
            const label = block.caption ?? "Data table";
            return (
                <figure className="kb-table-figure my-7 overflow-hidden rounded-xl border border-kb-border">
                    {wide && (
                        <div className="kb-table-hint items-center justify-end gap-1.5 border-b border-kb-border/70 bg-kb-surface-2/70 px-3 py-1.5 font-kb-mono text-[10px] uppercase tracking-[0.14em] text-kb-muted">
                            <span>Swipe to see all columns</span>
                            <span aria-hidden="true">→</span>
                        </div>
                    )}
                    <div className="kb-table-frame">
                        {wide && <span className="kb-table-fade" aria-hidden="true" />}
                        <div
                            className="kb-table-scroll"
                            role="region"
                            aria-label={label}
                            tabIndex={wide ? 0 : undefined}
                        >
                        <table
                            className={`kb-table w-full border-collapse text-left text-sm [font-variant-numeric:tabular-nums] ${
                                block.headers.length >= 6
                                    ? "min-w-[560px]"
                                    : wide
                                      ? "min-w-[520px]"
                                      : ""
                            }`}
                        >
                            <thead className="bg-kb-surface-2/80">
                                <tr>
                                    {block.headers.map((header, i) => (
                                        <th
                                            key={i}
                                            scope="col"
                                            className="border-b border-kb-border px-3 py-2.5 align-bottom font-kb-mono text-[10px] font-medium uppercase tracking-[0.14em] text-kb-muted sm:px-4 sm:py-3"
                                        >
                                            <InlineText text={header} />
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {block.rows.map((row, r) => (
                                    <tr
                                        key={r}
                                        className="border-b border-kb-border/60 last:border-b-0 odd:bg-kb-surface-1/35"
                                    >
                                        {row.map((cell, c) => (
                                            <td
                                                key={c}
                                                className="px-3 py-2.5 align-top leading-relaxed text-kb-fg/85 sm:px-4 sm:py-3"
                                            >
                                                <InlineText text={cell} />
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        </div>
                    </div>
                    {block.caption && (
                        <figcaption className="border-t border-kb-border bg-kb-surface-1/60 px-3 py-2.5 text-xs text-kb-muted sm:px-4">
                            {block.caption}
                        </figcaption>
                    )}
                </figure>
            );
        }

        case "definition":
            return (
                <div className="my-7 rounded-xl border border-kb-border border-l-2 border-l-kb-accent bg-kb-surface-1/80 px-5 py-4">
                    <div className="flex items-center gap-2">
                        <span className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                            Definition
                        </span>
                    </div>
                    <h4 className="mt-1.5 font-kb-serif text-lg text-kb-fg">
                        {block.title}
                    </h4>
                    <p className="mt-2 text-[15px] leading-[1.8] text-kb-fg/88">
                        <InlineText text={block.text} />
                    </p>
                    {block.tex && (
                        <div className="mt-3 overflow-x-auto rounded-lg border border-kb-border/70 bg-kb-bg/40 px-3 py-3 text-center sm:px-4">
                            <Math tex={block.tex} display />
                        </div>
                    )}
                </div>
            );

        case "theorem":
            return (
                <div className="my-7 rounded-xl border border-kb-border border-l-2 border-l-kb-accent-2 bg-kb-surface-1/80 px-5 py-4">
                    <span className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent-2">
                        Proposition
                    </span>
                    <h4 className="mt-1.5 font-kb-serif text-lg text-kb-fg">
                        {block.title}
                    </h4>
                    <p className="mt-2 text-[15px] leading-[1.8] text-kb-fg/88">
                        <InlineText text={block.text} />
                    </p>
                    {block.tex && (
                        <div className="mt-3 overflow-x-auto rounded-lg border border-kb-border/70 bg-kb-bg/40 px-3 py-3 text-center sm:px-4">
                            <Math tex={block.tex} display />
                        </div>
                    )}
                </div>
            );

        case "example": {
            const variants = block.variants ?? [];
            if (variants.length === 0) {
                return (
                    <ExampleBlock
                        title={block.title}
                        text={block.text}
                        hint={block.hint}
                        steps={block.steps}
                        result={block.result}
                    />
                );
            }
            const items = [
                {
                    title: block.title,
                    content: (
                        <ExampleBlock
                            title={block.title}
                            text={block.text}
                            hint={block.hint}
                            steps={block.steps}
                            result={block.result}
                            embedded
                        />
                    ),
                },
                ...variants.map((variant) => ({
                    title: variant.title,
                    content: (
                        <ExampleBlock
                            title={variant.title}
                            text={variant.text}
                            hint={variant.hint}
                            steps={variant.steps}
                            result={variant.result}
                            embedded
                        />
                    ),
                })),
            ];
            return (
                <ContentCarousel
                    label="Worked examples"
                    items={items}
                    itemNoun="example"
                />
            );
        }

        case "prerequisite-bridge":
            return (
                <section
                    aria-label="Before you start"
                    className="my-7 overflow-hidden rounded-2xl border border-kb-border bg-kb-surface-1/75"
                >
                    <div className="border-b border-kb-border bg-kb-surface-2/35 px-5 py-3.5 sm:px-6">
                        <p className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent-2">
                            Before you start · zero-prerequisite bridge
                        </p>
                        <h4 className="mt-1 font-kb-serif text-xl text-kb-fg">
                            {block.title}
                        </h4>
                    </div>
                    <div className="space-y-5 px-5 py-5 sm:px-6">
                        <p className="text-[15px] leading-[1.8] text-kb-fg/88">
                            <InlineText text={block.intro} />
                        </p>
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            <div className="min-w-0">
                                <p className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted">
                                    What this assumes
                                </p>
                                <ul className="mt-2 space-y-2">
                                    {block.assumes.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex gap-2 text-sm leading-relaxed text-kb-fg/82"
                                        >
                                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-kb-accent-2/80" />
                                            <span className="min-w-0 flex-1">
                                                <InlineText text={item} />
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="min-w-0">
                                <p className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted">
                                    Words you need
                                </p>
                                <dl className="mt-2 space-y-2.5">
                                    {block.glossary.map((item, index) => (
                                        <div key={index}>
                                            <dt className="font-kb-serif text-sm text-kb-fg">
                                                {item.term}
                                            </dt>
                                            <dd className="text-sm leading-relaxed text-kb-muted">
                                                <InlineText text={item.meaning} />
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </div>
                        <details className="group rounded-lg border border-kb-border/80 bg-kb-bg/45 px-3.5 py-2.5">
                            <summary className="cursor-pointer list-none font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-accent marker:hidden">
                                <span className="inline-flex items-center gap-2">
                                    <span className="text-[11px] transition-transform group-open:rotate-90">
                                        ▸
                                    </span>
                                    Quick self-check
                                </span>
                            </summary>
                            <div className="mt-2 space-y-1.5 text-sm leading-relaxed">
                                <p className="text-kb-fg/88">
                                    <InlineText text={block.check.question} />
                                </p>
                                <p className="text-kb-muted">
                                    <InlineText text={block.check.answer} />
                                </p>
                            </div>
                        </details>
                        {block.links && block.links.length > 0 && (
                            <div>
                                <p className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted">
                                    Earlier lessons to review
                                </p>
                                <ul className="mt-2 flex flex-wrap gap-2">
                                    {block.links.map((link) => (
                                        <li key={link.href}>
                                            <a
                                                href={link.href}
                                                className="inline-flex rounded-md border border-kb-border bg-kb-bg/35 px-2.5 py-1.5 text-xs text-kb-fg/80 transition-colors hover:border-kb-accent/45 hover:text-kb-accent"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </section>
            );

        case "callout": {
            const style = CALLOUT_STYLES[block.tone];
            return (
                <aside
                    className={`my-7 rounded-xl border border-kb-border border-l-2 ${style.border} ${style.bg} px-5 py-4`}
                >
                    <div className="flex items-start gap-3">
                        <div className="mt-0.5 shrink-0">
                            <CalloutIcon tone={block.tone} />
                        </div>
                        <div className="min-w-0 flex-1">
                            <p
                                className={`font-kb-mono text-[10px] uppercase tracking-[0.18em] ${style.labelColor}`}
                            >
                                {style.label}
                            </p>
                            <h4 className="mt-1 font-kb-serif text-base text-kb-fg">
                                {block.title}
                            </h4>
                            <p className="mt-1.5 text-[15px] leading-[1.78] text-kb-fg/85">
                                <InlineText text={block.text} />
                            </p>
                        </div>
                    </div>
                </aside>
            );
        }

        case "interactive":
            return <InteractiveFigure name={block.name} caption={block.caption} />;

        case "quiz":
            return (
                <div className="my-7">
                    <Quiz
                        question={block.question}
                        options={block.options}
                        answer={block.answer}
                        explanation={block.explanation}
                    />
                </div>
            );

        case "steps":
            return (
                <div className="my-7">
                    <DerivationSteps
                        title={block.title}
                        steps={block.steps.map((step) => ({
                            title: step.title,
                            text: step.text,
                        }))}
                    />
                </div>
            );

        case "code": {
            const codeItems = [
                {
                    title: block.title,
                    language: block.language,
                    prompt: block.prompt,
                    starter: block.starter,
                    solution: block.solution,
                    hint: block.hint,
                    checks: block.checks,
                },
                ...(block.variants ?? []).map((variant) => ({
                    title: variant.title,
                    language: variant.language,
                    prompt: variant.prompt,
                    starter: variant.starter,
                    solution: variant.solution,
                    hint: variant.hint,
                    checks: variant.checks,
                })),
            ];
            if (codeItems.length === 1) {
                const only = codeItems[0];
                return (
                    <CodingExercise
                        title={only.title}
                        prompt={only.prompt}
                        language={only.language}
                        starter={only.starter}
                        solution={only.solution}
                        hint={only.hint}
                        checks={only.checks}
                    />
                );
            }
            const blockKey =
                block.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
            return (
                <ContentCarousel
                    label="Coding labs"
                    itemNoun="exercise"
                    items={codeItems.map((item, index) => ({
                        title: item.title,
                        content: (
                            <CodingExercise
                                title={item.title}
                                prompt={item.prompt}
                                language={item.language}
                                starter={item.starter}
                                solution={item.solution}
                                hint={item.hint}
                                checks={item.checks}
                                embedded
                                id={`code-${blockKey}-${index}`}
                            />
                        ),
                    }))}
                />
            );
        }

        case "problem-ladder":
            return (
                <ProblemLadder
                    title={block.title}
                    intro={block.intro}
                    groups={block.groups}
                />
            );

        case "homework":
            return (
                <section
                    aria-label={block.title ?? "Practice"}
                    className="my-9 rounded-2xl border border-kb-border bg-kb-surface-1/55 p-5 sm:p-6"
                >
                    <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                        <div>
                            <p className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                                Practice
                            </p>
                            <h3 className="mt-1 font-kb-serif text-2xl text-kb-fg">
                                {block.title ?? "Apply what you learned"}
                            </h3>
                        </div>
                        <span className="font-kb-mono text-[10px] text-kb-muted">
                            {block.tasks.length} task{block.tasks.length === 1 ? "" : "s"}
                        </span>
                    </div>
                    <ul className="space-y-3">
                        {block.tasks.map((task, index) => (
                            <TaskItem key={index} task={task} index={index} />
                        ))}
                    </ul>
                </section>
            );

        default:
            return null;
    }
}
