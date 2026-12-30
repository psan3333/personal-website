"use client";

import { useState } from "react";
import { InlineText } from "@/components/math/InlineText";

export function DerivationSteps({
    title,
    steps,
}: {
    title: string;
    steps: { title: string; text: string }[];
}) {
    const [revealed, setRevealed] = useState(1);
    const allRevealed = revealed >= steps.length;

    return (
        <div className="rounded-xl border border-kb-border bg-kb-surface-1 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-kb-serif text-lg text-kb-fg">{title}</h4>
                <span className="font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted">
                    {Math.min(revealed, steps.length)} / {steps.length} steps
                </span>
            </div>

            <ol className="mt-4 space-y-3">
                {steps.slice(0, revealed).map((step, index) => (
                    <li
                        key={index}
                        className="flex gap-3 rounded-lg border border-kb-border/80 bg-kb-bg/45 px-3.5 py-3"
                    >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-kb-accent/45 font-kb-mono text-[10px] text-kb-accent">
                            {index + 1}
                        </span>
                        <div>
                            <p className="text-sm font-medium text-kb-fg">
                                <InlineText text={step.title} />
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-kb-muted">
                                <InlineText text={step.text} />
                            </p>
                        </div>
                    </li>
                ))}
            </ol>

            <div className="mt-4 flex items-center gap-3">
                {!allRevealed ? (
                    <button
                        type="button"
                        onClick={() => setRevealed((v) => Math.min(v + 1, steps.length))}
                        className="rounded-lg border border-kb-accent/50 bg-kb-accent/10 px-3.5 py-2 text-sm font-medium text-kb-accent transition-colors hover:bg-kb-accent/15"
                    >
                        Reveal step {revealed + 1}
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={() => setRevealed(1)}
                        className="rounded-lg border border-kb-border px-3.5 py-2 text-sm text-kb-muted transition-colors hover:text-kb-fg"
                    >
                        Restart
                    </button>
                )}
            </div>
        </div>
    );
}
