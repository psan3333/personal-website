"use client";

import { useMemo, useState } from "react";
import { line, scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabReadout, LabSelect, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

type Model = "exponential" | "logistic";
type Pt = [number, number];

const W = 640;
const H = 360;
const PAD = { left: 42, right: 18, top: 18, bottom: 32 };
const T_END = 6;

export function OdeExplorerLab() {
    const [model, setModel] = useState<Model>("logistic");
    const [r, setR] = useState(0.9);
    const [k, setK] = useState(3);
    const [y0, setY0] = useState(0.6);

    const calc = useMemo(() => {
        const derivative = (y: number) => {
            if (model === "exponential") return r * y;
            return r * y * (1 - y / k);
        };

        const yMax =
            model === "logistic"
                ? Math.max(5.5, k + 1, y0 + 0.5)
                : 8;
        const xScale = scaleLinear().domain([0, T_END]).range([PAD.left, W - PAD.right]);
        const yScale = scaleLinear().domain([0, yMax]).range([H - PAD.bottom, PAD.top]);

        const steps = 240;
        const dt = T_END / steps;
        const points: Pt[] = [];
        const pathPoints: (Pt | null)[] = [];
        let y = y0;
        let diverged = false;
        points.push([0, y]);
        pathPoints.push(y <= yMax ? [0, y] : null);

        for (let i = 1; i <= steps; i++) {
            const k1 = derivative(y);
            const k2 = derivative(y + (dt / 2) * k1);
            const k3 = derivative(y + (dt / 2) * k2);
            const k4 = derivative(y + dt * k3);
            y = y + (dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
            if (!Number.isFinite(y) || Math.abs(y) > 1e6) {
                diverged = true;
                break;
            }
            const t = i * dt;
            points.push([t, y]);
            pathPoints.push(y >= 0 && y <= yMax ? [t, y] : null);
        }

        const curve = line<Pt>()
            .x((d) => xScale(d[0]))
            .y((d) => yScale(d[1]));
        const segments: string[] = [];
        let run: Pt[] = [];
        for (const pt of pathPoints) {
            if (pt) {
                run.push(pt);
            } else if (run.length > 1) {
                const d = curve(run);
                if (d) segments.push(d);
                run = [];
            } else {
                run = [];
            }
        }
        if (run.length > 1) {
            const d = curve(run);
            if (d) segments.push(d);
        }

        // Slope field segments on a bounded 7 x 6 grid.
        const slots: { x1: number; y1: number; x2: number; y2: number }[] = [];
        for (let ti = 0; ti <= 6; ti++) {
            const t = (ti / 6) * T_END;
            for (let yi = 0; yi <= 6; yi++) {
                const yv = (yi / 6) * yMax;
                const slope = derivative(yv);
                const norm = Math.hypot(1, slope);
                if (!Number.isFinite(norm) || norm === 0) continue;
                const cx = xScale(t);
                const cy = yScale(yv);
                const len = 8;
                const dx = (len * 1) / norm;
                const dy = (-len * slope) / norm;
                slots.push({ x1: cx - dx, y1: cy - dy, x2: cx + dx, y2: cy + dy });
            }
        }

        return {
            xScale,
            yScale,
            yMax,
            yFinal: y,
            diverged,
            segments,
            slots,
            derivativeAtStart: derivative(y0),
            equilibriumLabel:
                model === "exponential" ? "y = 0" : `y = 0 and y = ${formatNumber(k, 1)}`,
            fTex:
                model === "exponential"
                    ? `y'(t) = ${formatNumber(r, 2)}\\,y`
                    : `y'(t) = ${formatNumber(r, 2)}\\,y\\left(1 - \\frac{y}{${formatNumber(k, 1)}}\\right)`,
        };
    }, [k, model, r, y0]);

    function changeModel(next: Model) {
        setModel(next);
        if (next === "logistic" && r < 0.1) setR(0.9);
    }

    const { xScale, yScale } = calc;
    const xTicks = [0, 1, 2, 3, 4, 5, 6];
    const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * calc.yMax);

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <LabSelect
                    label="model"
                    value={model}
                    onChange={changeModel}
                    options={[
                        { value: "logistic", label: "logistic growth" },
                        { value: "exponential", label: "exponential y′ = r y" },
                    ]}
                />
                <LabSlider
                    label={model === "exponential" ? "rate r" : "growth rate r"}
                    value={r}
                    min={model === "exponential" ? -0.8 : 0.1}
                    max={model === "exponential" ? 0.8 : 2}
                    step={0.05}
                    onChange={setR}
                    format={(v) => formatNumber(v, 2)}
                />
                {model === "logistic" ? (
                    <LabSlider label="carrying capacity K" value={k} min={1} max={6} step={0.1} onChange={setK} format={(v) => formatNumber(v, 1)} />
                ) : (
                    <div className="rounded-lg border border-kb-border bg-kb-surface-2/35 px-3 py-2 text-xs text-kb-muted">
                        No carrying capacity in the exponential model: growth is unbounded when r &gt; 0.
                    </div>
                )}
                <LabSlider label="initial value y(0)" value={y0} min={0.1} max={4} step={0.1} onChange={setY0} format={(v) => formatNumber(v, 1)} />
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                <ZoomablePlotFrame
                    legend={[
                        { label: "solution", color: "#D6A756" },
                        { label: "slope field", color: "#8AB4D9" },
                        ...(model === "logistic"
                            ? [{ label: "equilibrium K", color: "#8FB89A" }]
                            : []),
                    ]}
                >
<svg
                    viewBox={`0 0 ${W} ${H}`}
                    role="img"
                    aria-label={`Solution curve of the ${model} differential equation with y zero equals ${y0.toFixed(1)}. Value at t equals 6 is ${calc.yFinal.toFixed(3)}.`}
                    className="h-auto w-full"
                >
                    <defs>
                        <clipPath id="kb-ode-clip">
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
                            <line x1={xScale(t)} y1={PAD.top} x2={xScale(t)} y2={H - PAD.bottom} stroke="#38332E" strokeWidth={0.5} strokeDasharray="2 5" />
                            <text x={xScale(t)} y={H - 14} textAnchor="middle" fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {t}
                            </text>
                        </g>
                    ))}
                    {yTicks.map((t, i) => (
                        <g key={i}>
                            <line x1={PAD.left} y1={yScale(t)} x2={W - PAD.right} y2={yScale(t)} stroke="#38332E" strokeWidth={t === 0 ? 1 : 0.4} strokeDasharray={t === 0 ? undefined : "2 5"} />
                            <text x={PAD.left - 6} y={yScale(t) + 3} textAnchor="end" fontSize="9" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {formatNumber(t, 1)}
                            </text>
                        </g>
                    ))}

                    <g clipPath="url(#kb-ode-clip)">
                        {calc.slots.map((slot, i) => (
                            <line
                                key={i}
                                x1={slot.x1}
                                y1={slot.y1}
                                x2={slot.x2}
                                y2={slot.y2}
                                stroke="#8AB4D9"
                                strokeOpacity={0.38}
                                strokeWidth={1}
                            />
                        ))}

                        {model === "logistic" && (
                            <line
                                x1={PAD.left}
                                y1={yScale(k)}
                                x2={W - PAD.right}
                                y2={yScale(k)}
                                stroke="#8FB89A"
                                strokeOpacity={0.65}
                                strokeDasharray="5 4"
                                strokeWidth={1.2}
                            />
                        )}

                        {calc.segments.map((d, i) => (
                            <path key={i} d={d} fill="none" stroke="#D6A756" strokeWidth={2.6} strokeLinecap="round" />
                        ))}

                        {!calc.diverged && calc.yFinal >= 0 && calc.yFinal <= calc.yMax && (
                            <circle cx={xScale(T_END)} cy={yScale(calc.yFinal)} r={4.5} fill="#D6A756" />
                        )}
                    </g>

                    <text x={PAD.left + 6} y={PAD.top + 12} fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                        slope field dy/dt
                    </text>
                    <text
                        x={(PAD.left + W - PAD.right) / 2}
                        y={H - 2}
                        textAnchor="middle"
                        fontSize="10"
                        fontFamily="ui-monospace, monospace"
                        fill="#B8AFA4"
                    >
                        time t
                    </text>
                    <text
                        transform={`translate(11 ${(PAD.top + H - PAD.bottom) / 2}) rotate(-90)`}
                        textAnchor="middle"
                        fontSize="10"
                        fontFamily="ui-monospace, monospace"
                        fill="#B8AFA4"
                    >
                        y
                    </text>
                </svg>
</ZoomablePlotFrame>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <LabReadout
                    label="y(T), T = 6"
                    value={calc.diverged ? "diverged" : formatNumber(calc.yFinal, 4)}
                    accent
                />
                <LabReadout label="initial slope y′(0)" value={formatNumber(calc.derivativeAtStart, 3)} />
                <LabReadout label="equilibria" value={calc.equilibriumLabel} />
                <LabReadout
                    label="stability"
                    value={
                        model === "logistic"
                            ? r > 0
                                ? "K attracting, 0 repelling"
                                : "0 attracting"
                            : r > 0
                              ? "0 repelling"
                              : r < 0
                                ? "0 attracting"
                                : "neutral"
                    }
                />
            </div>

            <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm leading-relaxed text-kb-muted">
                <p className="flex flex-wrap items-center gap-2">
                    <Tex tex={calc.fTex} className="text-kb-accent" />
                    <span className="text-kb-muted/60">·</span>
                    <Tex tex={`y(0) = ${formatNumber(y0, 1)}`} />
                </p>
                <p className="mt-1 text-xs">
                    The curve is computed by a fourth-order Runge–Kutta method with 240 bounded steps. Notice how trajectories follow the slope field.
                </p>
            </div>
        </div>
    );
}
