"use client";

import { useMemo, useState } from "react";
import { line, scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabButton, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

type Shape = "circle" | "ellipse" | "parabola" | "hyperbola";
type Pt = [number, number];

const W = 600;
const H = 360;
const X_LIMIT = 6.3;
const Y_LIMIT = 3.7;

const xScale = scaleLinear().domain([-X_LIMIT, X_LIMIT]).range([16, 584]);
const yScale = scaleLinear().domain([-Y_LIMIT, Y_LIMIT]).range([348, 12]);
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

function sampleCurve(
    fn: (t: number) => [number, number],
    t0: number,
    t1: number,
    steps = 200,
): (Pt | null)[] {
    const samples: (Pt | null)[] = [];
    for (let i = 0; i <= steps; i++) {
        const t = t0 + ((t1 - t0) * i) / steps;
        const [x, y] = fn(t);
        samples.push(
            Number.isFinite(x) &&
                Number.isFinite(y) &&
                Math.abs(x) <= X_LIMIT &&
                Math.abs(y) <= Y_LIMIT
                ? [x, y]
                : null,
        );
    }
    return samples;
}

export function ConicLab() {
    const [shape, setShape] = useState<Shape>("ellipse");
    const [a, setA] = useState(2);
    const [b, setB] = useState(1.2);

    const paths = useMemo(() => {
        const result: string[] = [];

        if (shape === "circle") {
            result.push(
                ...toSegments(
                    sampleCurve((t) => [a * Math.cos(t), a * Math.sin(t)], 0, Math.PI * 2, 240),
                ),
            );
        } else if (shape === "ellipse") {
            result.push(
                ...toSegments(
                    sampleCurve((t) => [a * Math.cos(t), b * Math.sin(t)], 0, Math.PI * 2, 240),
                ),
            );
        } else if (shape === "parabola") {
            result.push(
                ...toSegments(
                    sampleCurve((t) => [t, (t * t) / (4 * a)], -5, 5, 220),
                ),
            );
        } else {
            result.push(
                ...toSegments(
                    sampleCurve((t) => [a * Math.cosh(t), b * Math.sinh(t)], -1.9, 1.9, 160),
                ),
                ...toSegments(
                    sampleCurve((t) => [-a * Math.cosh(t), b * Math.sinh(t)], -1.9, 1.9, 160),
                ),
            );
        }
        return result;
    }, [a, b, shape]);

    const equation =
        shape === "circle"
            ? `x^2 + y^2 = ${formatNumber(a * a, 2)}`
            : shape === "ellipse"
              ? `\\frac{x^2}{${formatNumber(a * a, 2)}} + \\frac{y^2}{${formatNumber(b * b, 2)}} = 1`
              : shape === "parabola"
                ? `x^2 = ${formatNumber(4 * a, 2)}y`
                : `\\frac{x^2}{${formatNumber(a * a, 2)}} - \\frac{y^2}{${formatNumber(b * b, 2)}} = 1`;

    const gridValues = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
                {(
                    [
                        ["circle", "Circle"],
                        ["ellipse", "Ellipse"],
                        ["parabola", "Parabola"],
                        ["hyperbola", "Hyperbola"],
                    ] as [Shape, string][]
                ).map(([key, label]) => (
                    <LabButton
                        key={key}
                        active={shape === key}
                        onClick={() => setShape(key)}
                    >
                        {label}
                    </LabButton>
                ))}
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55">
                <ZoomablePlotFrame legend={[{ label: "conic curve", color: "#D6A756" }, { label: "axes / guides", color: "#B8AFA4" }]}>
<svg
                    viewBox={`0 0 ${W} ${H}`}
                    role="img"
                    aria-label={`Graph of a ${shape} in the coordinate plane.`}
                    className="h-auto w-full"
                >
                    <defs>
                        <clipPath id="conic-clip">
                            <rect x={16} y={12} width={568} height={336} />
                        </clipPath>
                    </defs>
                    {gridValues.map((v) => (
                        <g key={v}>
                            <line
                                x1={xScale(v)}
                                y1={12}
                                x2={xScale(v)}
                                y2={348}
                                stroke={v === 0 ? "#B8AFA4" : "#38332E"}
                                strokeOpacity={v === 0 ? 0.45 : 1}
                                strokeWidth={v === 0 ? 1.2 : 0.5}
                                strokeDasharray={v === 0 ? undefined : "2 5"}
                            />
                            <line
                                x1={20}
                                y1={yScale(v)}
                                x2={580}
                                y2={yScale(v)}
                                stroke={v === 0 ? "#B8AFA4" : "#38332E"}
                                strokeOpacity={v === 0 ? 0.45 : 1}
                                strokeWidth={v === 0 ? 1.2 : 0.5}
                                strokeDasharray={v === 0 ? undefined : "2 5"}
                            />
                        </g>
                    ))}
                    <g clipPath="url(#conic-clip)">
                        {paths.map((d, idx) => (
                            <path
                                key={idx}
                                d={d}
                                fill="none"
                                stroke="#D6A756"
                                strokeWidth={2.4}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        ))}
                    </g>
                    <text
                        x={586}
                        y={174}
                        fontSize="10"
                        fontFamily="ui-monospace, monospace"
                        fill="#B8AFA4"
                    >
                        x
                    </text>
                    <text
                        x={304}
                        y={20}
                        fontSize="10"
                        fontFamily="ui-monospace, monospace"
                        fill="#B8AFA4"
                    >
                        y
                    </text>
                </svg>
</ZoomablePlotFrame>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <LabSlider
                    label={shape === "circle" ? "radius a" : "semi-axis a"}
                    value={a}
                    min={0.5}
                    max={3}
                    step={0.1}
                    onChange={setA}
                    format={(v) => formatNumber(v, 1)}
                />
                {shape !== "circle" && shape !== "parabola" && (
                    <LabSlider
                        label="semi-axis b"
                        value={b}
                        min={0.5}
                        max={2.5}
                        step={0.1}
                        onChange={setB}
                        format={(v) => formatNumber(v, 1)}
                    />
                )}
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm">
                <span className="text-xs uppercase tracking-wider text-kb-muted">
                    equation
                </span>
                <Tex tex={equation} className="text-kb-accent" />
            </div>
        </div>
    );
}
