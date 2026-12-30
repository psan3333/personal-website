import React from "react";
import { InlineText } from "@/components/math/InlineText";
import { Math } from "@/components/math/Math";
import { InteractiveFigure } from "@/components/course/InteractiveFigure";
import { Quiz } from "@/components/course/Quiz";
import { DerivationSteps } from "@/components/course/DerivationSteps";
import type { Block, CalloutTone, Task } from "@/lib/course/types";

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
    steps,
    result,
}: {
    title: string;
    text: string;
    steps?: string[];
    result?: string;
}) {
    return (
        <div className="my-7 overflow-hidden rounded-xl border border-kb-border bg-kb-surface-1">
            <div className="flex items-center gap-2.5 border-b border-kb-border px-5 py-3">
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
                {steps && steps.length > 0 && (
                    <ol className="space-y-2.5">
                        {steps.map((step, index) => (
                            <li key={index} className="flex gap-3 text-[15px] leading-relaxed">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-kb-border bg-kb-surface-2 font-kb-mono text-[10px] text-kb-muted">
                                    {index + 1}
                                </span>
                                <span className="text-kb-fg/85">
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
                        <span className="text-kb-fg">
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
                                    <span className="mt-0.5 text-kb-accent-2">✓</span>
                                    <span>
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

export function BlockRenderer({ block }: { block: Block }) {
    switch (block.type) {
        case "p":
            return (
                <p className="my-4 text-[1.0625rem] leading-[1.82] text-kb-fg/90">
                    <InlineText text={block.text} />
                </p>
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

        case "table":
            return (
                <figure className="my-7 overflow-hidden rounded-xl border border-kb-border">
                    <div className="overflow-x-auto">
                        <table
                            className={`w-full border-collapse text-left text-sm ${
                                block.headers.length >= 4 ? "min-w-[540px]" : ""
                            }`}
                        >
                            <thead className="bg-kb-surface-2/80">
                                <tr>
                                    {block.headers.map((header, i) => (
                                        <th
                                            key={i}
                                            className="border-b border-kb-border px-4 py-3 font-kb-mono text-[10px] font-medium uppercase tracking-[0.14em] text-kb-muted"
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
                                                className="px-4 py-3 align-top leading-relaxed text-kb-fg/85"
                                            >
                                                <InlineText text={cell} />
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {block.caption && (
                        <figcaption className="border-t border-kb-border bg-kb-surface-1/60 px-4 py-2.5 text-xs text-kb-muted">
                            {block.caption}
                        </figcaption>
                    )}
                </figure>
            );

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

        case "example":
            return (
                <ExampleBlock
                    title={block.title}
                    text={block.text}
                    steps={block.steps}
                    result={block.result}
                />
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
                        <div>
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
                        question={<InlineText text={block.question} />}
                        options={block.options.map((option, index) => (
                            <InlineText key={index} text={option} />
                        ))}
                        answer={block.answer}
                        explanation={<InlineText text={block.explanation} />}
                    />
                </div>
            );

        case "steps":
            return (
                <div className="my-7">
                    <DerivationSteps
                        title={block.title}
                        steps={block.steps.map((step, index) => ({
                            title: <InlineText key={`title-${index}`} text={step.title} />,
                            text: <InlineText key={`text-${index}`} text={step.text} />,
                        }))}
                    />
                </div>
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
