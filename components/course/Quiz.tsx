"use client";

import { useState } from "react";
import { InlineText } from "@/components/math/InlineText";

export function Quiz({
    question,
    options,
    answer,
    explanation,
}: {
    question: string;
    options: string[];
    answer: number;
    explanation: string;
}) {
    const [selected, setSelected] = useState<number | null>(null);
    const answered = selected !== null;
    const isCorrect = selected === answer;

    return (
        <div className="rounded-xl border border-kb-border bg-kb-surface-1 p-5">
            <div className="flex items-center justify-between gap-3">
                <span className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                    Quick check
                </span>
                {answered && (
                    <button
                        type="button"
                        onClick={() => setSelected(null)}
                        className="text-xs text-kb-muted underline decoration-kb-muted/40 underline-offset-4 transition-colors hover:text-kb-fg"
                    >
                        Try again
                    </button>
                )}
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-kb-fg">
                <InlineText text={question} />
            </p>

            <div className="mt-4 space-y-2">
                {options.map((option, index) => {
                    const isChosen = selected === index;
                    const isAnswer = index === answer;
                    let classes =
                        "border-kb-border bg-kb-surface-2/45 text-kb-fg/90 hover:border-kb-muted/60";
                    if (answered) {
                        if (isChosen && isAnswer) {
                            classes = "border-kb-success/70 bg-kb-success/10 text-kb-fg";
                        } else if (isChosen && !isAnswer) {
                            classes = "border-kb-danger/60 bg-kb-danger/10 text-kb-fg";
                        } else if (isAnswer) {
                            classes = "border-kb-success/40 bg-kb-success/[0.06] text-kb-fg";
                        } else {
                            classes = "border-kb-border/60 bg-transparent text-kb-muted/70";
                        }
                    }
                    return (
                        <button
                            key={index}
                            type="button"
                            disabled={answered}
                            onClick={() => setSelected(index)}
                            className={`flex w-full items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm leading-relaxed transition-colors disabled:cursor-default ${classes}`}
                        >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current font-kb-mono text-[10px] opacity-75">
                                {String.fromCharCode(65 + index)}
                            </span>
                            <span>
                                <InlineText text={option} />
                            </span>
                        </button>
                    );
                })}
            </div>

            {answered && (
                <div
                    aria-live="polite"
                    className={`mt-4 rounded-lg border px-3.5 py-3 text-sm leading-relaxed ${
                        isCorrect
                            ? "border-kb-success/40 bg-kb-success/[0.07] text-kb-fg/90"
                            : "border-kb-warning/40 bg-kb-warning/[0.07] text-kb-fg/90"
                    }`}
                >
                    <p className="mb-1 font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted">
                        {isCorrect ? "Correct" : "Not quite"}
                    </p>
                    <p>
                        <InlineText text={explanation} />
                    </p>
                </div>
            )}
        </div>
    );
}
