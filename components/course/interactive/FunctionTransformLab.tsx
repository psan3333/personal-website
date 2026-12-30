"use client";

import { useMemo, useState } from "react";
import { line, scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabButton, LabSlider } from "./LabBits";

type BaseKey = "square" | "abs" | "sqrt" | "sigmoid";
type Pt = [number, number];

const W = 640;
const H = 400;
const PAD = 32;
const X_MIN = -4;
const X_MAX = 4;
const Y_MIN = -4;
const Y_MAX = 4;

const xScale = scaleLinear().domain([X_MIN, X_MAX]).range([PAD, W - PAD]);
const yScale = scaleLinear().domain([Y_MIN, Y_MAX]).range([H - 24, 24]);
const curve = line<Pt>()
    .x((d) => xScale(d[0]))
    .y((d) => yScale(d[1]));

function toSegments(samples: (Pt | null)[]): string[] {
    const segments: string[] = [];
    let run: Pt[] = [];
    const flush = () => {
        if (run.length > 1) {
            const d = curve(run);
            if (d) segments.push(d);
        }
        run = [];
    };
    for (const pt of samples) {
        if (pt) {
            run.push(pt);
        } else {
            flush();
        }
    }
    flush();
    return segments;
}

const BASES: Record<
    BaseKey,
    { label: string; tex: string; fn: (x: number) => number | null }
> = {
    square: {
        label: "x²",
        tex: "x^2",
        fn: (x) => x * x,
    },
    abs: {
        label: "|x|",
        tex: "|x|",
        fn: (x) => Math.abs(x),
    },
    sqrt: {
        label: "√x",
        tex: "\\sqrt{x}",
        fn: (x) => (x < 0 ? null : Math.sqrt(x)),
    },
    sigmoid: {
        label: "σ(x)",
        tex: "\\sigma(x)",
        fn: (x) => 1 / (1 + Math.exp(-x)),
    },
};

export function FunctionTransformLab() {
    const [baseKey, setBaseKey] = useState<BaseKey>("square");
    const [a, setA] = useState(1);
    const [b, setB] = useState(1);
    const [h, setH] = useState(0);
    const [k, setK] = useState(0);

    const base = BASES[baseKey];

    const { original, transformed } = useMemo(() => {
        const orig: (Pt | null)[] = [];
        const trans: (Pt | null)[] = [];
        const samples = 400;

        for (let i = 0; i <= samples; i++) {
            const xv = X_MIN + (i / samples) * (X_MAX - X_MIN);

            const yBase = base.fn(xv);
            orig.push(
                yBase !== null &&
                    Number.isFinite(yBase) &&
                    yBase >= Y_MIN &&
                    yBase <= Y_MAX
                    ? [xv, yBase]
                    : null,
            );

            const yInner = base.fn(b * (xv - h));
            if (yInner !== null && Number.isFinite(yInner)) {
                const yv = a * yInner + k;
                trans.push(
                    Number.isFinite(yv) && yv >= Y_MIN && yv <= Y_MAX
                        ? [xv, yv]
                        : null,
                );
            } else {
                trans.push(null);
            }
        }

        return {
            original: toSegments(orig),
            transformed: toSegments(trans),
        };
    }, [a, b, base, h, k]);

    const gridValues = [-3, -2, -1, 0, 1, 2, 3];
    const labelValues = [-4, -2, 0, 2, 4];

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                    {(Object.keys(BASES) as BaseKey[]).map((key) => (
                        <LabButton
                            key={key}
                            active={baseKey === key}
                            onClick={() => setBaseKey(key)}
                        >
                            {BASES[key].label}
                        </LabButton>
                    ))}
                </div>
                <div className="flex items-center gap-2 text-sm text-kb-muted">
                    <span>f(x) =</span>
                    <span className="flex items-center gap-1 font-kb-serif text-kb-fg">
                        <Tex tex="a" />
                        <Tex tex={base.tex} />
                        <Tex tex="\left(b(x-h)\right) + k" />
                    </span>
                </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55">
                <svg
                    viewBox={`0 0 ${W} ${H}`}
                    role="img"
                    aria-label="Graph of the original function and the transformed function."
                    className="h-auto w-full"
                >
                    <defs>
                        <clipPath id="transform-plot-clip">
                            <rect x={PAD} y={24} width={W - 2 * PAD} height={352} />
                        </clipPath>
                    </defs>
                    {gridValues.map((v) => (
                        <g key={v}>
                            <line
                                x1={xScale(v)}
                                y1={24}
                                x2={xScale(v)}
                                y2={376}
                                stroke="#38332E"
                                strokeWidth={v === 0 ? 1.1 : 0.6}
                                strokeDasharray={v === 0 ? undefined : "2 5"}
                            />
                            <line
                                x1={PAD}
                                y1={yScale(v)}
                                x2={W - PAD}
                                y2={yScale(v)}
                                stroke="#38332E"
                                strokeWidth={v === 0 ? 1.1 : 0.6}
                                strokeDasharray={v === 0 ? undefined : "2 5"}
                            />
                        </g>
                    ))}
                    <g clipPath="url(#transform-plot-clip)">
                        {original.map((d, index) => (
                            <path
                                key={`o-${index}`}
                                d={d}
                                fill="none"
                                stroke="#B8AFA4"
                                strokeWidth={1.5}
                                strokeDasharray="5 5"
                                opacity={0.6}
                            />
                        ))}
                        {transformed.map((d, index) => (
                            <path
                                key={`t-${index}`}
                                d={d}
                                fill="none"
                                stroke="#D6A756"
                                strokeWidth={2.6}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        ))}
                    </g>
                    {labelValues.map((v) => (
                        <text
                            key={`x-${v}`}
                            x={xScale(v)}
                            y={394}
                            textAnchor="middle"
                            fontSize="10"
                            fontFamily="ui-monospace, monospace"
                            fill="#B8AFA4"
                        >
                            {v}
                        </text>
                    ))}
                    {labelValues.map((v) => (
                        <text
                            key={`y-${v}`}
                            x={18}
                            y={yScale(v) + 3}
                            textAnchor="middle"
                            fontSize="10"
                            fontFamily="ui-monospace, monospace"
                            fill="#B8AFA4"
                        >
                            {v}
                        </text>
                    ))}
                </svg>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <LabSlider
                    label="vertical stretch a"
                    value={a}
                    min={-2}
                    max={2}
                    step={0.1}
                    onChange={setA}
                    format={(v) => formatNumber(v, 1)}
                />
                <LabSlider
                    label="horizontal scale b"
                    value={b}
                    min={0.5}
                    max={2}
                    step={0.1}
                    onChange={setB}
                    format={(v) => formatNumber(v, 1)}
                />
                <LabSlider
                    label="horizontal shift h"
                    value={h}
                    min={-3}
                    max={3}
                    step={0.25}
                    onChange={setH}
                    format={(v) => formatNumber(v, 2)}
                />
                <LabSlider
                    label="vertical shift k"
                    value={k}
                    min={-3}
                    max={3}
                    step={0.25}
                    onChange={setK}
                    format={(v) => formatNumber(v, 2)}
                />
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-kb-muted">
                <span className="flex items-center gap-2">
                    <span className="inline-block h-0.5 w-5 border-t border-dashed border-kb-muted" />
                    original f(x)
                </span>
                <span className="flex items-center gap-2">
                    <span className="inline-block h-0.5 w-5 bg-kb-accent" />
                    transformed a·f(b(x−h))+k
                </span>
            </div>
        </div>
    );
}
