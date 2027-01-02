"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Small client controller for a server-rendered derivation. All step content
 * (including math) stays on the server; only the reveal count lives here.
 */
export function DerivationControls({ stepCount }: { stepCount: number }) {
    const [revealed, setRevealed] = useState(1);
    const ref = useRef<HTMLDivElement>(null);
    const allRevealed = revealed >= stepCount;

    useEffect(() => {
        const root = ref.current?.closest<HTMLElement>("[data-derivation]");
        if (!root) return;
        const steps = root.querySelectorAll<HTMLElement>(
            "[data-derivation-step]",
        );
        steps.forEach((step, index) => {
            step.hidden = index >= revealed;
        });
        const counter = root.querySelector<HTMLElement>(
            "[data-derivation-count]",
        );
        if (counter) {
            counter.textContent = `${Math.min(revealed, stepCount)} / ${stepCount} steps`;
        }
    }, [revealed, stepCount]);

    return (
        <div ref={ref} className="mt-4 flex items-center gap-3">
            {!allRevealed ? (
                <button
                    type="button"
                    onClick={() =>
                        setRevealed((value) => Math.min(value + 1, stepCount))
                    }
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
    );
}
