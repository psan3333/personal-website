"use client";

import { useState } from "react";
import { Math as Tex } from "@/components/math/Math";
import { LabSlider } from "./LabBits";

function binomial(n: number, k: number): number {
    if (k < 0 || k > n) return 0;
    const kk = Math.min(k, n - k);
    let result = 1;
    for (let i = 1; i <= kk; i++) {
        result = (result * (n - kk + i)) / i;
    }
    return Math.round(result);
}

export function BinomialLab() {
    const [n, setN] = useState(5);
    const [k, setK] = useState(2);

    const safeK = Math.min(k, n);
    const value = binomial(n, safeK);

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
                <LabSlider
                    label="n (items to choose from)"
                    value={n}
                    min={0}
                    max={10}
                    step={1}
                    onChange={(v) => {
                        const next = Math.round(v);
                        setN(next);
                        setK((current) => Math.min(current, next));
                    }}
                    format={(v) => v.toFixed(0)}
                />
                <LabSlider
                    label="k (items chosen)"
                    value={safeK}
                    min={0}
                    max={n}
                    step={1}
                    onChange={(v) => setK(Math.round(v))}
                    format={(v) => v.toFixed(0)}
                />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-kb-border bg-kb-surface-2/45 px-4 py-3.5">
                <div className="flex items-center gap-2 font-kb-serif text-lg text-kb-fg">
                    <Tex tex={`\\binom{${n}}{${safeK}}`} className="text-kb-accent" />
                    <span className="text-kb-muted">=</span>
                    <span className="font-kb-mono text-base text-kb-fg">{value}</span>
                </div>
                <p className="text-xs text-kb-muted">
                    {value} ways to choose {safeK} position{safeK === 1 ? "" : "s"} from {n}
                </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-kb-border bg-kb-bg/55 p-4">
                <div className="min-w-[420px] space-y-1.5">
                    {Array.from({ length: n + 1 }, (_, row) => (
                        <div
                            key={row}
                            className="flex items-center justify-center gap-1"
                            aria-label={`Pascal row ${row}`}
                        >
                            {Array.from({ length: row + 1 }, (_, col) => {
                                const isRow = row === n;
                                const isPicked = isRow && col === safeK;
                                return (
                                    <span
                                        key={col}
                                        className={`flex h-7 min-w-9 items-center justify-center rounded px-1.5 font-kb-mono text-[11px] transition-colors ${
                                            isPicked
                                                ? "bg-kb-accent font-bold text-kb-accent-fg"
                                                : isRow
                                                  ? "bg-kb-accent/12 text-kb-accent"
                                                  : "text-kb-muted/70"
                                        }`}
                                    >
                                        {binomial(row, col)}
                                    </span>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>

            <div className="rounded-lg border border-kb-border bg-kb-surface-2/40 px-4 py-3 text-sm text-kb-muted">
                <p>
                    Row <span className="font-kb-mono text-kb-accent">{n}</span>{" "}
                    gives the coefficients of <Tex tex={`(x+y)^{${n}}`} />. The
                    sum of every row is <Tex tex={`2^{${n}} = ${2 ** n}`} />.
                </p>
            </div>
        </div>
    );
}
