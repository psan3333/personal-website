"use client";

import { useMemo, useState } from "react";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabReadout, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

const N_BINS = 5;
const SOURCE = [0.3, 0.4, 0.2, 0.1, 0];
const W = 640;
const H = 356;
const ROW_X = 86;
const ROW_W = 524;
const TOP_BASE = 120;
const BOTTOM_BASE = 242;
const MAX_BAR = 88;

function transportPlan(source: number[], target: number[]) {
    const plan = Array.from({ length: source.length }, () =>
        new Array<number>(target.length).fill(0),
    );
    let i = 0;
    let j = 0;
    let sRem = source[0] ?? 0;
    let tRem = target[0] ?? 0;
    let guard = 0;
    while (i < source.length && j < target.length && guard < 100) {
        guard++;
        const mass = Math.min(sRem, tRem);
        plan[i][j] += mass;
        sRem -= mass;
        tRem -= mass;
        if (sRem <= 1e-12) {
            i++;
            sRem = source[i] ?? 0;
        }
        if (tRem <= 1e-12) {
            j++;
            tRem = target[j] ?? 0;
        }
    }
    return plan;
}

export function OptimalTransportLab() {
    const [skew, setSkew] = useState(0.7);
    const [mix, setMix] = useState(0.5);

    const calc = useMemo(() => {
        const raw = Array.from({ length: N_BINS }, (_, i) =>
            Math.exp(skew * (i - (N_BINS - 1) / 2)),
        );
        const rawSum = raw.reduce((a, b) => a + b, 0);
        const target = raw.map((v) => v / rawSum);
        const plan = transportPlan(SOURCE, target);
        let w1 = 0;
        let activePairs = 0;
        for (let i = 0; i < N_BINS; i++) {
            for (let j = 0; j < N_BINS; j++) {
                if (plan[i][j] > 1e-9) {
                    activePairs++;
                    w1 += plan[i][j] * Math.abs(i - j);
                }
            }
        }
        const mixture = SOURCE.map((s, i) => (1 - mix) * s + mix * target[i]);
        const maxWeight = Math.max(1e-6, ...SOURCE, ...target);
        return { target, plan, w1, activePairs, mixture, maxWeight };
    }, [mix, skew]);

    const binX = (i: number) => ROW_X + ((i + 0.5) / N_BINS) * ROW_W;
    const barW = (ROW_W / N_BINS) * 0.52;
    const barH = (w: number) => (w / calc.maxWeight) * MAX_BAR;

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
                <LabSlider
                    label="target skew (positive = heavier on the right)"
                    value={skew}
                    min={-1.5}
                    max={1.5}
                    step={0.1}
                    onChange={setSkew}
                    format={(v) => formatNumber(v, 1)}
                />
                <LabSlider
                    label="mixture t in (1−t)μ + tν"
                    value={mix}
                    min={0}
                    max={1}
                    step={0.05}
                    onChange={setMix}
                    format={(v) => formatNumber(v, 2)}
                />
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                <ZoomablePlotFrame legend={[{ label: "source", color: "#D6A756" }, { label: "target", color: "#8AB4D9" }, { label: "coupling", color: "#8FB89A" }]}>
<svg
                    viewBox={`0 0 ${W} ${H}`}
                    role="img"
                    aria-label={`Optimal transport between a fixed source distribution and a target distribution with skew ${skew.toFixed(1)}. Wasserstein-1 distance is ${calc.w1.toFixed(3)}.`}
                    className="h-auto w-full"
                >
                    <text x={14} y={26} fontSize="10" fontFamily="ui-monospace, monospace" fill="#D6A756">
                        source μ
                    </text>
                    <text x={14} y={H - 10} fontSize="10" fontFamily="ui-monospace, monospace" fill="#8AB4D9">
                        target ν
                    </text>
                    <rect
                        x={W / 2 - 152}
                        y={164}
                        width={304}
                        height={22}
                        rx={5}
                        fill="#141210"
                        fillOpacity={0.72}
                    />
                    <text x={W / 2} y={179} textAnchor="middle" fontSize="10" fontFamily="ui-monospace, monospace" fill="#8FB89A">
                        monotone transport plan π* (line width ∝ mass)
                    </text>

                    {/* flow curves for the transport plan */}
                    {calc.plan.flatMap((row, i) =>
                        row.map((mass, j) => {
                            if (mass <= 1e-9) return null;
                            const x1 = binX(i);
                            const x2 = binX(j);
                            const y1 = TOP_BASE + 1;
                            const y2 = BOTTOM_BASE - 1;
                            const strokeW = 0.8 + (mass / Math.max(...SOURCE)) * 15;
                            return (
                                <path
                                    key={`flow-${i}-${j}`}
                                    d={`M ${x1} ${y1} C ${x1} ${y1 + 70}, ${x2} ${y2 - 70}, ${x2} ${y2}`}
                                    fill="none"
                                    stroke="#8FB89A"
                                    strokeWidth={strokeW}
                                    strokeOpacity={0.22 + Math.min(0.5, mass * 2)}
                                />
                            );
                        }),
                    )}

                    {/* source bars */}
                    {SOURCE.map((w, i) => {
                        const h = barH(w);
                        const x = binX(i) - barW / 2;
                        return (
                            <g key={`s-${i}`}>
                                <rect
                                    x={x}
                                    y={TOP_BASE - h}
                                    width={barW}
                                    height={h}
                                    rx={3}
                                    fill="#D6A756"
                                    fillOpacity={0.78}
                                />
                                <text
                                    x={binX(i)}
                                    y={TOP_BASE - h - 6}
                                    textAnchor="middle"
                                    fontSize="10"
                                    fontFamily="ui-monospace, monospace"
                                    fill="#B8AFA4"
                                >
                                    {(w * 100).toFixed(0)}%
                                </text>
                                <text
                                    x={binX(i)}
                                    y={TOP_BASE + 15}
                                    textAnchor="middle"
                                    fontSize="10"
                                    fontFamily="ui-monospace, monospace"
                                    fill="#D8D0C6"
                                    stroke="#141210"
                                    strokeWidth={2.5}
                                    paintOrder="stroke"
                                >
                                    x={i}
                                </text>
                            </g>
                        );
                    })}

                    {/* target bars */}
                    {calc.target.map((w, i) => {
                        const h = barH(w);
                        const x = binX(i) - barW / 2;
                        return (
                            <g key={`t-${i}`}>
                                <rect
                                    x={x}
                                    y={BOTTOM_BASE}
                                    width={barW}
                                    height={h}
                                    rx={3}
                                    fill="#8AB4D9"
                                    fillOpacity={0.72}
                                />
                                <text
                                    x={binX(i)}
                                    y={BOTTOM_BASE + h + 14}
                                    textAnchor="middle"
                                    fontSize="10"
                                    fontFamily="ui-monospace, monospace"
                                    fill="#B8AFA4"
                                >
                                    {(w * 100).toFixed(0)}%
                                </text>
                            </g>
                        );
                    })}
                </svg>
</ZoomablePlotFrame>
            </div>

            <div className="rounded-xl border border-kb-border bg-kb-surface-2/35 p-4">
                <p className="text-[11px] uppercase tracking-wider text-kb-muted">
                    Mixture (1−t)μ + tν
                </p>
                <div className="mt-3 grid grid-cols-5 gap-2">
                    {calc.mixture.map((w, i) => (
                        <div key={i} className="space-y-1.5">
                            <div className="flex h-20 items-end rounded-md bg-kb-bg/60 p-1">
                                <div
                                    className="w-full rounded-sm bg-kb-accent/75"
                                    style={{ height: `${Math.max(3, (w / calc.maxWeight) * 100)}%` }}
                                />
                            </div>
                            <p className="text-center font-kb-mono text-[10px] text-kb-muted">
                                {(w * 100).toFixed(1)}%
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
                <LabReadout label="W₁(μ, ν)" value={formatNumber(calc.w1, 4)} accent />
                <LabReadout label="active transport pairs" value={String(calc.activePairs)} />
                <LabReadout
                    label="target masses sum"
                    value={formatNumber(calc.target.reduce((a, b) => a + b, 0), 4)}
                />
            </div>

            <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm leading-relaxed text-kb-muted">
                <p className="flex flex-wrap items-center gap-2">
                    <Tex
                        tex={`W_1(\\mu,\\nu) = \\inf_{\\pi \\in \\Pi(\\mu,\\nu)} \\sum_{i,j} \\pi_{ij}\\,|i-j| = ${formatNumber(calc.w1, 4)}`}
                        className="text-kb-accent"
                    />
                </p>
                <p className="mt-1 text-xs">
                    In one dimension the optimal coupling is monotone: mass moves from left to right without crossing. The greedy plan above fills bins in order, and the cost equals ∫|F_μ(t) − F_ν(t)| dt.
                </p>
            </div>
        </div>
    );
}
