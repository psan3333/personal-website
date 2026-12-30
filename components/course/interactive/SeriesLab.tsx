"use client";

import { useMemo, useState } from "react";
import { curveMonotoneX, line, scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabSlider } from "./LabBits";

type Pt = [number, number];

export function SeriesLab() {
    const [r, setR] = useState(0.5);
    const [n, setN] = useState(10);

    const data = useMemo(() => {
        const values: number[] = [];
        let sum = 0;
        for (let k = 0; k <= n; k++) {
            sum += Math.pow(r, k);
            values.push(sum);
        }
        return values;
    }, [r, n]);

    const converges = Math.abs(r) < 1;
    const limit = converges ? 1 / (1 - r) : null;
    const last = data[data.length - 1];

    const candidates = [...data, ...(limit !== null ? [limit] : [])];
    let min = Math.min(...candidates, 0);
    let max = Math.max(...candidates, 0);
    if (max - min < 1) {
        max += 0.5;
        min -= 0.5;
    }
    const pad = (max - min) * 0.12;
    min -= pad;
    max += pad;

    const xScale = scaleLinear().domain([0, Math.max(1, n)]).range([42, 608]);
    const yScale = scaleLinear().domain([min, max]).range([290, 40]);

    const points: Pt[] = data.map((v, k) => [k, v]);
    const path = line<Pt>()
        .x((d) => xScale(d[0]))
        .y((d) => yScale(d[1]))
        .curve(curveMonotoneX)(points);

    const yGrid = [0, 0.25, 0.5, 0.75, 1].map((t) => max - t * (max - min));
    const xTicks = [0, 1, 2, 3, 5, n].filter(
        (v, idx, arr) => v <= n && arr.indexOf(v) === idx,
    );

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-kb-serif text-sm text-kb-fg">
                    <Tex tex="S_N = \sum_{k=0}^{N} r^k" />
                    <span className="text-kb-muted">with</span>
                    <Tex tex="r =" className="text-kb-accent" />
                    <span className="font-kb-mono text-xs text-kb-accent">
                        {formatNumber(r, 2)}
                    </span>
                </div>
                <div className="rounded-md border border-kb-border bg-kb-surface-2/60 px-3 py-1.5 font-kb-mono text-xs">
                    {converges ? (
                        <span className="text-kb-success">
                            converges → {formatNumber(limit ?? 0, 4)}
                        </span>
                    ) : (
                        <span className="text-kb-danger">diverges (|r| ≥ 1)</span>
                    )}
                </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55">
                <svg
                    viewBox="0 0 640 320"
                    role="img"
                    aria-label={`Partial sums of the geometric series with ratio ${r.toFixed(2)} up to N=${n}.`}
                    className="h-auto w-full"
                >
                    {yGrid.map((value) => {
                        const y = yScale(value);
                        return (
                            <g key={value}>
                                <line
                                    x1={42}
                                    y1={y}
                                    x2={608}
                                    y2={y}
                                    stroke="#38332E"
                                    strokeWidth={0.7}
                                    strokeDasharray="2 5"
                                />
                                <text
                                    x={36}
                                    y={y + 3}
                                    textAnchor="end"
                                    fontSize="9"
                                    fontFamily="ui-monospace, monospace"
                                    fill="#B8AFA4"
                                >
                                    {formatNumber(value, 1)}
                                </text>
                            </g>
                        );
                    })}
                    <line x1={42} y1={290} x2={608} y2={290} stroke="#38332E" strokeWidth={1.1} />
                    <line x1={42} y1={40} x2={42} y2={290} stroke="#38332E" strokeWidth={1.1} />

                    {limit !== null &&
                        Number.isFinite(limit) &&
                        limit >= min &&
                        limit <= max && (
                            <>
                                <line
                                    x1={42}
                                    y1={yScale(limit)}
                                    x2={608}
                                    y2={yScale(limit)}
                                    stroke="#8FB89A"
                                    strokeWidth={1.4}
                                    strokeDasharray="5 5"
                                />
                                <text
                                    x={602}
                                    y={yScale(limit) - 7}
                                    textAnchor="end"
                                    fontSize="10"
                                    fontFamily="ui-monospace, monospace"
                                    fill="#8FB89A"
                                >
                                    limit = {formatNumber(limit, 3)}
                                </text>
                            </>
                        )}

                    {path && (
                        <path
                            d={path}
                            fill="none"
                            stroke="#D6A756"
                            strokeWidth={2}
                        />
                    )}
                    {points.map(([k, v]) => (
                        <circle
                            key={k}
                            cx={xScale(k)}
                            cy={yScale(v)}
                            r={k === points.length - 1 ? 4.5 : 3}
                            fill={k === points.length - 1 ? "#F2EEE8" : "#D6A756"}
                            stroke="#161514"
                            strokeWidth={1}
                        />
                    ))}

                    {xTicks.map((k) => (
                        <text
                            key={k}
                            x={xScale(k)}
                            y={309}
                            textAnchor="middle"
                            fontSize="9"
                            fontFamily="ui-monospace, monospace"
                            fill="#B8AFA4"
                        >
                            {k}
                        </text>
                    ))}
                    <text
                        x={620}
                        y={304}
                        fontSize="9"
                        fontFamily="ui-monospace, monospace"
                        fill="#B8AFA4"
                    >
                        k
                    </text>
                </svg>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <LabSlider
                    label="ratio r"
                    value={r}
                    min={-1.2}
                    max={1.2}
                    step={0.02}
                    onChange={setR}
                    format={(v) => formatNumber(v, 2)}
                />
                <LabSlider
                    label="last index N"
                    value={n}
                    min={1}
                    max={30}
                    step={1}
                    onChange={(v) => setN(Math.round(v))}
                    format={(v) => v.toFixed(0)}
                />
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-3 py-2.5">
                    <p className="text-[11px] uppercase tracking-wider text-kb-muted">
                        partial sum S_N
                    </p>
                    <p className="mt-1 font-kb-mono text-kb-accent">
                        {formatNumber(last, 5)}
                    </p>
                </div>
                <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-3 py-2.5">
                    <p className="text-[11px] uppercase tracking-wider text-kb-muted">
                        exact formula
                    </p>
                    <p className="mt-1 flex items-center gap-1 font-kb-serif text-kb-fg">
                        <Tex tex="\frac{1-r^{N+1}}{1-r}" />
                    </p>
                </div>
            </div>
        </div>
    );
}
