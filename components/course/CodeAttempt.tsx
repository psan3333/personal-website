"use client";

import { useRef, useState } from "react";

export function CodeAttempt({
    id,
    starter,
}: {
    id: string;
    starter: string;
}) {
    const [attempt, setAttempt] = useState(starter);
    const [copied, setCopied] = useState(false);

    async function copyAttempt() {
        try {
            await navigator.clipboard.writeText(attempt);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
        } catch {
            setCopied(false);
        }
    }

    function reset() {
        setAttempt(starter);
        setCopied(false);
    }

    return (
        <div>
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                <label
                    htmlFor={id}
                    className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted"
                >
                    Your attempt
                </label>
                <div className="flex items-center gap-1.5">
                    <button
                        type="button"
                        onClick={copyAttempt}
                        className="rounded border border-kb-border bg-kb-surface-2/50 px-2 py-1 font-kb-mono text-[10px] text-kb-muted transition-colors hover:border-kb-muted/60 hover:text-kb-fg"
                    >
                        {copied ? "Copied" : "Copy"}
                    </button>
                    <button
                        type="button"
                        onClick={reset}
                        className="rounded border border-kb-border bg-kb-surface-2/50 px-2 py-1 font-kb-mono text-[10px] text-kb-muted transition-colors hover:border-kb-muted/60 hover:text-kb-fg"
                    >
                        Reset
                    </button>
                </div>
            </div>
            <textarea
                id={id}
                value={attempt}
                onChange={(event) => setAttempt(event.target.value)}
                spellCheck={false}
                rows={Math.min(18, Math.max(6, attempt.split("\n").length + 1))}
                className="kb-code block w-full resize-y rounded-xl border border-kb-border bg-kb-bg/75 p-3.5 font-kb-mono text-[12.5px] leading-relaxed text-kb-fg outline-none transition-colors focus:border-kb-accent/60"
            />
        </div>
    );
}

export function CodeActionButtons({ hasHint }: { hasHint: boolean }) {
    const [showHint, setShowHint] = useState(false);
    const [showSolution, setShowSolution] = useState(false);
    const rowRef = useRef<HTMLDivElement>(null);

    function panel(selector: string) {
        return (
            rowRef.current
                ?.closest<HTMLElement>("[data-coding-exercise]")
                ?.querySelector<HTMLElement>(selector) ?? null
        );
    }

    return (
        <div ref={rowRef} className="flex flex-wrap items-center gap-2">
            {hasHint && (
                <button
                    type="button"
                    aria-expanded={showHint}
                    onClick={() => {
                        const next = !showHint;
                        setShowHint(next);
                        const target = panel("[data-code-hint]");
                        if (target) target.hidden = !next;
                    }}
                    className="rounded-md border border-kb-border bg-kb-surface-2/50 px-2.5 py-1.5 font-kb-mono text-[11px] text-kb-accent transition-colors hover:border-kb-accent/50"
                >
                    {showHint ? "Hide hint" : "Hint"}
                </button>
            )}
            <button
                type="button"
                aria-expanded={showSolution}
                onClick={() => {
                    const next = !showSolution;
                    setShowSolution(next);
                    const target = panel("[data-code-solution]");
                    if (target) target.hidden = !next;
                }}
                className="rounded-md border border-kb-accent/45 bg-kb-accent/10 px-2.5 py-1.5 font-kb-mono text-[11px] text-kb-accent transition-colors hover:bg-kb-accent/15"
            >
                {showSolution ? "Hide solution" : "Reveal solution"}
            </button>
        </div>
    );
}
