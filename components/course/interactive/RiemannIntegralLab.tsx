"use client";

import { useMemo, useState } from "react";
import { line, scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabReadout, LabSelect, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

type FnKey = "square" | "sine" | "bell";
type Rule = "left" | "midpoint" | "right";
type Pt = [number, number];

const W = 640;
const H = 360;
const PAD = { left: 44, right: 18, top: 18, bottom: 34 };
const X_MIN = -2.2;
const X_MAX = 3.2;

const FUNCTIONS: Record<
    FnKey,
    { label: string; tex: string; f: (x: number) => number; exact: (a: number, b: number) => number }
> = {
    square: {
        label: "x²",
        tex: "x^2",
        f: (x) => x * x,
        exact: (a, b) => (b ** 3 - a ** 3) / 3,
    },
    sine: {
        label: "sin x",
        tex: "\\sin x",
        f: Math.sin,
        exact: (a, b) => Math.cos(a) - Math.cos(b),
    },
    bell: {
        label: "1/(1+x²)",
        tex: "\\frac{1}{1+x^2}",
        f: (x) => 1 / (1 + x * x),
        exact: (a, b) => Math.atan(b) - Math.atan(a),
    },
};

const xScale = scaleLinear().domain([X_MIN, X_MAX]).range([PAD.left, W - PAD.right]);

export function RiemannIntegralLab() {
    const [fnKey, setFnKey] = useState<FnKey>("square");
    const [rule, setRule] = useState<Rule>("midpoint");
    const [a, setA] = useState(0);
    const [b, setB] = useState(2);
    const [n, setN] = useState(8);

    const fn = FUNCTIONS[fnKey];

    const calc = useMemo(() => {
        const count = Math.max(1, Math.min(80, Math.round(n)));
        const dx = (b - a) / count;
        const rects: { x0: number; x1: number; height: number; sample: number }[] = [];
        let sum = 0;
        for (let i = 0; i < count; i++) {
            const x0 = a + i * dx;
            const x1 = x0 + dx;
            const sample = rule === "left" ? x0 : rule === "right" ? x1 : (x0 + x1) / 2;
            const height = fn.f(sample);
            sum += height * dx;
            rects.push({ x0, x1, height, sample });
        }
        const exact = fn.exact(a, b);

        let maxVal = 0.5;
        for (let i = 0; i <= 240; i++) {
            const x = X_MIN + ((X_MAX - X_MIN) * i) / 240;
            maxVal = Math.max(maxVal, fn.f(x));
        }
        const yMax = Math.ceil(maxVal * 1.12 * 10) / 10;
        const yScale = scaleLinear().domain([0, yMax]).range([H - PAD.bottom, PAD.top]);
        const plotLine = line<Pt>()
            .x((d) => xScale(d[0]))
            .y((d) => yScale(d[1]));

        const curve: Pt[] = [];
        for (let i = 0; i <= 300; i++) {
            const x = X_MIN + ((X_MAX - X_MIN) * i) / 300;
            curve.push([x, fn.f(x)]);
        }
        return {
            count,
            dx,
            rects,
            sum,
            exact,
            error: Math.abs(sum - exact),
            yScale,
            curvePath: plotLine(curve) ?? "",
        };
    }, [a, b, fn, n, rule]);

    const { yScale } = calc;
    const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * Number(yScale.domain()[1]));
    const xTicks = [-2, -1, 0, 1, 2, 3];

    function updateA(value: number) {
        const next = Math.min(2, Math.max(-2, value));
        setA(next);
        if (b < next + 0.2) setB(Math.min(3, next + 0.2));
    }

    function updateB(value: number) {
        const next = Math.min(3, Math.max(-2, value));
        setB(Math.max(a + 0.2, next));
    }

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <LabSelect
                    label="function f"
                    value={fnKey}
                    onChange={setFnKey}
                    options={(Object.keys(FUNCTIONS) as FnKey[]).map((key) => ({
                        value: key,
                        label: FUNCTIONS[key].label,
                    }))}
                />
                <LabSelect
                    label="sample point"
                    value={rule}
                    onChange={setRule}
                    options={[
                        { value: "left", label: "left endpoint" },
                        { value: "midpoint", label: "midpoint" },
                        { value: "right", label: "right endpoint" },
                    ]}
                />
                <LabSlider label="lower limit a" value={a} min={-2} max={2} step={0.1} onChange={updateA} format={(v) => formatNumber(v, 1)} />
                <LabSlider label="upper limit b" value={b} min={-2} max={3} step={0.1} onChange={updateB} format={(v) => formatNumber(v, 1)} />
                <LabSlider label="rectangles n" value={n} min={1} max={80} step={1} onChange={(v) => setN(Math.round(v))} format={(v) => v.toFixed(0)} />
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                <ZoomablePlotFrame legend={[{ label: "f(x)", color: "#8AB4D9" }, { label: "rectangles", color: "#D6A756" }, { label: "limits a, b", color: "#8FB89A" }]}>
<svg
                    viewBox={`0 0 ${W} ${H}`}
                    role="img"
                    aria-label={`Riemann sum with ${calc.count} rectangles of width ${calc.dx.toFixed(3)} approximating the integral from ${a} to ${b}. Sum equals ${calc.sum.toFixed(4)}, exact value ${calc.exact.toFixed(4)}.`}
                    className="h-auto w-full"
                >
                    <defs>
                        <clipPath id="kb-riemann-clip">
                            <rect
                                x={PAD.left}
                                y={PAD.top}
                                width={W - PAD.left - PAD.right}
                                height={H - PAD.top - PAD.bottom}
                            />
                        </clipPath>
                    </defs>
                    {xTicks.map((t) => (
                        <g key={`x-${t}`}>
                            <line
                                x1={xScale(t)}
                                y1={PAD.top}
                                x2={xScale(t)}
                                y2={H - PAD.bottom}
                                stroke="#38332E"
                                strokeWidth={t === 0 ? 1 : 0.5}
                                strokeDasharray={t === 0 ? undefined : "2 5"}
                            />
                            <text x={xScale(t)} y={H - 14} textAnchor="middle" fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {t}
                            </text>
                        </g>
                    ))}
                    {yTicks.map((t, i) => (
                        <g key={i}>
                            <line
                                x1={PAD.left}
                                y1={yScale(t)}
                                x2={W - PAD.right}
                                y2={yScale(t)}
                                stroke="#38332E"
                                strokeWidth={t === 0 ? 1 : 0.4}
                                strokeDasharray={t === 0 ? undefined : "2 5"}
                            />
                            <text x={PAD.left - 6} y={yScale(t) + 3} textAnchor="end" fontSize="9" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {formatNumber(t, 1)}
                            </text>
                        </g>
                    ))}

                    <g clipPath="url(#kb-riemann-clip)">
                        {calc.rects.map((rect, i) => {
                            const x = xScale(rect.x0);
                            const w = Math.max(0.5, xScale(rect.x1) - x);
                            const yTop = yScale(Math.max(0, rect.height));
                            const yZero = yScale(0);
                            const heightPx = Math.abs(yZero - yTop);
                            const y = Math.min(yTop, yZero);
                            return (
                                <rect
                                    key={i}
                                    x={x}
                                    y={y}
                                    width={w}
                                    height={heightPx}
                                    fill="#D6A756"
                                    fillOpacity={0.16}
                                    stroke="#D6A756"
                                    strokeOpacity={0.55}
                                    strokeWidth={0.8}
                                />
                            );
                        })}
                        <path d={calc.curvePath} fill="none" stroke="#8AB4D9" strokeWidth={2.2} />
                        <line x1={xScale(a)} y1={PAD.top} x2={xScale(a)} y2={H - PAD.bottom} stroke="#8FB89A" strokeWidth={1.2} />
                        <line x1={xScale(b)} y1={PAD.top} x2={xScale(b)} y2={H - PAD.bottom} stroke="#8FB89A" strokeWidth={1.2} />
                    </g>
                </svg>
</ZoomablePlotFrame>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <LabReadout label="Riemann sum" value={formatNumber(calc.sum, 5)} accent />
                <LabReadout
                    label={`exact ∫ from ${formatNumber(a, 1)} to ${formatNumber(b, 1)}`}
                    value={formatNumber(calc.exact, 5)}
                />
                <LabReadout label="|error|" value={formatNumber(calc.error, 5)} />
                <LabReadout label="rectangle width Δx" value={formatNumber(calc.dx, 4)} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm text-kb-muted">
                <p className="flex flex-wrap items-center gap-2">
                    <Tex tex={`\\sum_{i=1}^{${calc.count}} f(x_i^*)\\,\\Delta x = ${formatNumber(calc.sum, 4)}`} />
                    <span className="text-kb-muted/60">→</span>
                    <Tex tex={`\\int_{${formatNumber(a, 1)}}^{${formatNumber(b, 1)}} ${fn.tex}\\,dx = ${formatNumber(calc.exact, 4)}`} className="text-kb-accent" />
                </p>
                <p className="text-xs">
                    Increase n: every refinement shrinks the gap between the sum and the exact area.
                </p>
            </div>
        </div>
    );
}
