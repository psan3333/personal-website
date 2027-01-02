"use client";

import { useMemo, useState } from "react";
import { line, scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabReadout, LabSelect, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

type FnKey = "quadratic" | "double-well";
type Pt = [number, number];

const W = 640;
const H = 370;
const PAD = { left: 46, right: 20, top: 18, bottom: 34 };
const X_MIN = -2.2;
const X_MAX = 2.2;

const FUNCTIONS: Record<
    FnKey,
    {
        label: string;
        tex: string;
        f: (x: number) => number;
        df: (x: number) => number;
    }
> = {
    quadratic: {
        label: "x²",
        tex: "x^2",
        f: (x) => x * x,
        df: (x) => 2 * x,
    },
    "double-well": {
        label: "(x² − 1)²",
        tex: "(x^2 - 1)^2",
        f: (x) => (x * x - 1) ** 2,
        df: (x) => 4 * x * (x * x - 1),
    },
};

export function GradientDescentLab() {
    const [fnKey, setFnKey] = useState<FnKey>("double-well");
    const [x0, setX0] = useState(-1.8);
    const [lr, setLr] = useState(0.08);
    const [steps, setSteps] = useState(20);

    const fn = FUNCTIONS[fnKey];

    const calc = useMemo(() => {
        const count = Math.max(1, Math.min(40, Math.round(steps)));
        let x = x0;
        const xs: number[] = [x];
        let diverged = false;
        for (let i = 0; i < count; i++) {
            const next = x - lr * fn.df(x);
            if (!Number.isFinite(next) || Math.abs(next) > 1e4) {
                diverged = true;
                break;
            }
            x = next;
            xs.push(x);
        }

        // Bounded curve sampling.
        const curvePts: Pt[] = [];
        for (let i = 0; i <= 300; i++) {
            const xv = X_MIN + ((X_MAX - X_MIN) * i) / 300;
            curvePts.push([xv, fn.f(xv)]);
        }
        const values = curvePts.map((p) => p[1]);
        const yMin = Math.min(0, ...values);
        const yMax = Math.max(1, ...values);
        const yLo = yMin - 0.08 * (yMax - yMin);
        const yHi = yMax + 0.1 * (yMax - yMin);

        const xScale = scaleLinear().domain([X_MIN, X_MAX]).range([PAD.left, W - PAD.right]);
        const yScale = scaleLinear().domain([yLo, yHi]).range([H - PAD.bottom, PAD.top]);
        const curve = line<Pt>()
            .x((d) => xScale(d[0]))
            .y((d) => yScale(d[1]));
        const trail = xs
            .filter((v) => Math.abs(v) <= X_MAX)
            .map((v) => ({ x: v, y: fn.f(v) }));

        return {
            count,
            xs,
            xFinal: x,
            fFinal: fn.f(x),
            gradFinal: fn.df(x),
            diverged,
            converged: !diverged && Math.abs(fn.df(x)) < 1e-2,
            yLo,
            yHi,
            path: curve(curvePts) ?? "",
            xScale,
            yScale,
            trail,
        };
    }, [fn, lr, steps, x0]);

    const { xScale, yScale } = calc;
    const xTicks = [-2, -1, 0, 1, 2];
    const yTicks = [0, 0.25, 0.5, 0.75, 1].map(
        (t) => calc.yLo + t * (calc.yHi - calc.yLo),
    );

    const status = calc.diverged
        ? "diverged — learning rate too large"
        : calc.converged
          ? "near a stationary point (|f′| < 0.01)"
          : "still descending";

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <LabSelect
                    label="objective f(x)"
                    value={fnKey}
                    onChange={setFnKey}
                    options={(Object.keys(FUNCTIONS) as FnKey[]).map((key) => ({
                        value: key,
                        label: FUNCTIONS[key].label,
                    }))}
                />
                <LabSlider label="start x₀" value={x0} min={-2} max={2} step={0.05} onChange={setX0} format={(v) => formatNumber(v, 2)} />
                <LabSlider label="learning rate η" value={lr} min={0.01} max={1.2} step={0.01} onChange={setLr} format={(v) => formatNumber(v, 2)} />
                <LabSlider label="iterations" value={steps} min={1} max={40} step={1} onChange={(v) => setSteps(Math.round(v))} format={(v) => v.toFixed(0)} />
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                <ZoomablePlotFrame legend={[{ label: "objective", color: "#B8AFA4" }, { label: "iterates", color: "#D6A756" }, { label: "minimum", color: "#8FB89A" }]}>
<svg
                    viewBox={`0 0 ${W} ${H}`}
                    role="img"
                    aria-label={`Gradient descent on ${fn.label} from x zero equals ${x0.toFixed(2)} with learning rate ${lr.toFixed(2)}, ending at x equals ${calc.xFinal.toFixed(4)}.`}
                    className="h-auto w-full"
                >
                    <defs>
                        <clipPath id="kb-gd-clip">
                            <rect x={PAD.left} y={PAD.top} width={W - PAD.left - PAD.right} height={H - PAD.top - PAD.bottom} />
                        </clipPath>
                    </defs>
                    {xTicks.map((t) => (
                        <g key={`x-${t}`}>
                            <line x1={xScale(t)} y1={PAD.top} x2={xScale(t)} y2={H - PAD.bottom} stroke="#38332E" strokeWidth={t === 0 ? 1 : 0.5} strokeDasharray={t === 0 ? undefined : "2 5"} />
                            <text x={xScale(t)} y={H - 14} textAnchor="middle" fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {t}
                            </text>
                        </g>
                    ))}
                    {yTicks.map((t, i) => (
                        <g key={i}>
                            <line x1={PAD.left} y1={yScale(t)} x2={W - PAD.right} y2={yScale(t)} stroke="#38332E" strokeWidth={0.4} strokeDasharray="2 5" />
                            <text x={PAD.left - 6} y={yScale(t) + 3} textAnchor="end" fontSize="9" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {formatNumber(t, 1)}
                            </text>
                        </g>
                    ))}

                    <g clipPath="url(#kb-gd-clip)">
                        <path d={calc.path} fill="none" stroke="#B8AFA4" strokeWidth={2} />

                        {(fnKey === "quadratic" ? [0] : [-1, 1]).map((xMin) => (
                            <g key={`min-${xMin}`}>
                                <circle
                                    cx={xScale(xMin)}
                                    cy={yScale(fn.f(xMin))}
                                    r={5.5}
                                    fill="none"
                                    stroke="#8FB89A"
                                    strokeWidth={1.6}
                                />
                                <circle
                                    cx={xScale(xMin)}
                                    cy={yScale(fn.f(xMin))}
                                    r={1.8}
                                    fill="#8FB89A"
                                />
                            </g>
                        ))}

                        {calc.trail.map((pt, i) => {
                            const isLast = i === calc.trail.length - 1;
                            return (
                                <g key={i}>
                                    {i > 0 && (
                                        <line
                                            x1={xScale(calc.trail[i - 1].x)}
                                            y1={yScale(calc.trail[i - 1].y)}
                                            x2={xScale(pt.x)}
                                            y2={yScale(pt.y)}
                                            stroke="#D6A756"
                                            strokeWidth={1.1}
                                            strokeOpacity={0.55}
                                        />
                                    )}
                                    <circle
                                        cx={xScale(pt.x)}
                                        cy={yScale(pt.y)}
                                        r={isLast ? 5 : 2.6}
                                        fill="#D6A756"
                                        fillOpacity={isLast ? 1 : 0.65}
                                    />
                                </g>
                            );
                        })}
                    </g>
                </svg>
</ZoomablePlotFrame>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <LabReadout label="x after steps" value={calc.diverged ? "escaped" : formatNumber(calc.xFinal, 5)} accent />
                <LabReadout label="f(x)" value={calc.diverged ? "—" : formatNumber(calc.fFinal, 5)} />
                <LabReadout label="|f′(x)|" value={calc.diverged ? "—" : formatNumber(Math.abs(calc.gradFinal), 5)} />
                <LabReadout label="status" value={status} />
            </div>

            <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm leading-relaxed text-kb-muted">
                <p className="flex flex-wrap items-center gap-2">
                    <Tex tex={`x_{k+1} = x_k - \\eta\\, f'(x_k), \\quad f(x) = ${fn.tex}`} className="text-kb-accent" />
                </p>
                <p className="mt-1 text-xs">
                    Small η gives steady descent; too large η overshoots and can oscillate or diverge. The update uses only the local derivative, never the global minimum.
                </p>
            </div>
        </div>
    );
}
