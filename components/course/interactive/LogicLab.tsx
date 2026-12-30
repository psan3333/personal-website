"use client";

import { useState } from "react";
import { Math } from "@/components/math/Math";
import { LabButton } from "./LabBits";

type ExprKey = "notP" | "and" | "or" | "implies" | "contrapositive" | "iff";

const EXPRESSIONS: Record<
    ExprKey,
    { label: string; tex: string; evaluate: (p: boolean, q: boolean) => boolean }
> = {
    notP: {
        label: "¬P",
        tex: "\\neg P",
        evaluate: (p) => !p,
    },
    and: {
        label: "P ∧ Q",
        tex: "P \\land Q",
        evaluate: (p, q) => p && q,
    },
    or: {
        label: "P ∨ Q",
        tex: "P \\lor Q",
        evaluate: (p, q) => p || q,
    },
    implies: {
        label: "P → Q",
        tex: "P \\implies Q",
        evaluate: (p, q) => !p || q,
    },
    contrapositive: {
        label: "¬Q → ¬P",
        tex: "\\neg Q \\implies \\neg P",
        evaluate: (p, q) => q || !p,
    },
    iff: {
        label: "P ↔ Q",
        tex: "P \\iff Q",
        evaluate: (p, q) => p === q,
    },
};

const ROWS: [boolean, boolean][] = [
    [false, false],
    [false, true],
    [true, false],
    [true, true],
];

export function LogicLab() {
    const [p, setP] = useState(true);
    const [q, setQ] = useState(false);
    const [expr, setExpr] = useState<ExprKey>("implies");
    const current = EXPRESSIONS[expr];

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
                {(
                    Object.keys(EXPRESSIONS) as ExprKey[]
                ).map((key) => (
                    <LabButton key={key} active={expr === key} onClick={() => setExpr(key)}>
                        {EXPRESSIONS[key].label}
                    </LabButton>
                ))}
            </div>

            <div className="grid gap-5 md:grid-cols-[1fr_1.25fr]">
                <div className="space-y-3">
                    <p className="text-sm leading-relaxed text-kb-muted">
                        Set the truth values of the two propositions, then read
                        the value of the selected expression in the highlighted row.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <button
                            type="button"
                            role="switch"
                            aria-checked={p}
                            onClick={() => setP((v) => !v)}
                            className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                                p
                                    ? "border-kb-accent/60 bg-kb-accent/12 text-kb-fg"
                                    : "border-kb-border bg-kb-surface-2/60 text-kb-muted"
                            }`}
                        >
                            <span className="font-kb-serif italic">P</span>
                            <span className="font-kb-mono text-xs">
                                {p ? "true" : "false"}
                            </span>
                            <span
                                className={`relative h-4 w-7 rounded-full transition-colors ${
                                    p ? "bg-kb-accent" : "bg-kb-surface-3"
                                }`}
                            >
                                <span
                                    className={`absolute top-0.5 h-3 w-3 rounded-full bg-kb-bg transition-transform ${
                                        p ? "left-3.5" : "left-0.5"
                                    }`}
                                />
                            </span>
                        </button>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={q}
                            onClick={() => setQ((v) => !v)}
                            className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                                q
                                    ? "border-kb-accent/60 bg-kb-accent/12 text-kb-fg"
                                    : "border-kb-border bg-kb-surface-2/60 text-kb-muted"
                            }`}
                        >
                            <span className="font-kb-serif italic">Q</span>
                            <span className="font-kb-mono text-xs">
                                {q ? "true" : "false"}
                            </span>
                            <span
                                className={`relative h-4 w-7 rounded-full transition-colors ${
                                    q ? "bg-kb-accent" : "bg-kb-surface-3"
                                }`}
                            >
                                <span
                                    className={`absolute top-0.5 h-3 w-3 rounded-full bg-kb-bg transition-transform ${
                                        q ? "left-3.5" : "left-0.5"
                                    }`}
                                />
                            </span>
                        </button>
                    </div>

                    <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3">
                        <p className="text-[11px] uppercase tracking-wider text-kb-muted">
                            current value of {current.label}
                        </p>
                        <p className="mt-1 flex items-center gap-2 font-kb-serif text-lg text-kb-accent">
                            <Math tex={current.tex} />
                            <span className="text-kb-muted">=</span>
                            <span className="font-kb-mono text-sm">
                                {current.evaluate(p, q) ? "true" : "false"}
                            </span>
                        </p>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55">
                    <table className="w-full text-center text-sm">
                        <thead>
                            <tr className="border-b border-kb-border text-[11px] uppercase tracking-wider text-kb-muted">
                                <th className="px-3 py-2.5 font-medium">P</th>
                                <th className="px-3 py-2.5 font-medium">Q</th>
                                <th className="px-3 py-2.5 font-medium">
                                    <Math tex={current.tex} />
                                </th>
                            </tr>
                        </thead>
                        <tbody className="font-kb-mono text-xs">
                            {ROWS.map(([rp, rq]) => {
                                const activeRow = rp === p && rq === q;
                                const val = current.evaluate(rp, rq);
                                return (
                                    <tr
                                        key={`${rp}-${rq}`}
                                        className={
                                            activeRow
                                                ? "bg-kb-accent/12 text-kb-fg"
                                                : "text-kb-muted"
                                        }
                                    >
                                        <td className="border-t border-kb-border/60 px-3 py-2.5">
                                            {rp ? "T" : "F"}
                                        </td>
                                        <td className="border-t border-kb-border/60 px-3 py-2.5">
                                            {rq ? "T" : "F"}
                                        </td>
                                        <td
                                            className={`border-t border-kb-border/60 px-3 py-2.5 font-semibold ${
                                                val ? "text-kb-success" : "text-kb-danger"
                                            }`}
                                        >
                                            {val ? "T" : "F"}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
