"use client";

import { useMemo, useRef, useState } from "react";
import { line, scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabReadout, LabSelect, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

type FnKey = "square" | "cubic" | "sine" | "abs" | "bell";
type Pt = [number, number];

const W = 640;
const H = 390;
const X_MIN = -2.2;
const X_MAX = 2.2;
const Y_MIN = -5;
const Y_MAX = 5;
const xScale = scaleLinear().domain([X_MIN, X_MAX]).range([40, W - 22]);
const yScale = scaleLinear().domain([Y_MIN, Y_MAX]).range([H - 34, 20]);
const curve = line<Pt>()
    .x((d) => xScale(d[0]))
    .y((d) => yScale(d[1]));

const FUNCTIONS: Record<
    FnKey,
    {
        label: string;
        tex: string;
        f: (x: number) => number;
        df: (x: number) => number;
    }
> = {
    square: { label: "x²", tex: "x^2", f: (x) => x * x, df: (x) => 2 * x },
    cubic: {
        label: "x³ − 3x",
        tex: "x^3 - 3x",
        f: (x) => x * x * x - 3 * x,
        df: (x) => 3 * x * x - 3,
    },
    sine: { label: "sin x", tex: "\\sin x", f: Math.sin, df: Math.cos },
    abs: { label: "|x|", tex: "|x|", f: Math.abs, df: (x) => (x > 0 ? 1 : -1) },
    bell: {
        label: "1 / (1 + x²)",
        tex: "\\frac{1}{1+x^2}",
        f: (x) => 1 / (1 + x * x),
        df: (x) => (-2 * x) / (1 + x * x) ** 2,
    },
};

const X_TICKS = [-2, -1, 0, 1, 2];
const Y_TICKS = [-4, -2, 0, 2, 4];

function clamp(v: number, lo: number, hi: number) {
    return Math.min(hi, Math.max(lo, v));
}

export function DerivativeExplorerLab() {
    const [fnKey, setFnKey] = useState<FnKey>("cubic");
    const [x0, setX0] = useState(1);
    const [h, setH] = useState(0.6);
    const [dragging, setDragging] = useState(false);
    const svgRef = useRef<SVGSVGElement>(null);
    const fn = FUNCTIONS[fnKey];

    const data = useMemo(() => {
        const raw: (Pt | null)[] = [];
        const steps = 240;
        for (let i = 0; i <= steps; i++) {
            const x = X_MIN + ((X_MAX - X_MIN) * i) / steps;
            const y = fn.f(x);
            raw.push(Number.isFinite(y) && y >= Y_MIN - 1 && y <= Y_MAX + 1 ? [x, y] : null);
        }
        const segments: string[] = [];
        let run: Pt[] = [];
        for (const pt of raw) {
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

        const y0 = fn.f(x0);
        const x1 = clamp(x0 + h, X_MIN, X_MAX);
        const y1 = fn.f(x1);
        const hEff = x1 - x0;
        const secant = Math.abs(hEff) > 1e-9 ? (y1 - y0) / hEff : 0;
        const derivative = fn.df(x0);
        const slope = derivative;
        return { segments, y0, x1, y1, secant, derivative, slope, hEff };
    }, [fn, x0, h]);

    function linePoints(x: number, y: number, slope: number) {
        const dx = 2.2;
        return {
            x1: xScale(x - dx),
            y1: yScale(y - slope * dx),
            x2: xScale(x + dx),
            y2: yScale(y + slope * dx),
        };
    }

    const differentiable = !(fnKey === "abs" && Math.abs(x0) < 1e-9);
    const tangentLine =
        differentiable && Number.isFinite(data.derivative) && Math.abs(data.derivative) < 50
            ? linePoints(x0, data.y0, data.derivative)
            : null;
    const secantLine =
        Number.isFinite(data.secant) && Math.abs(data.secant) < 50
            ? linePoints(x0, data.y0, data.secant)
            : null;

    function handleMove(event: React.PointerEvent<SVGSVGElement>) {
        if (!dragging) return;
        const svg = svgRef.current;
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        if (rect.width === 0) return;
        const px = ((event.clientX - rect.left) / rect.width) * W;
        const next = clamp(xScale.invert(px), X_MIN, X_MAX);
        setX0(Math.round(next * 20) / 20);
    }

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <LabSelect
                    label="function f"
                    value={fnKey}
                    onChange={setFnKey}
                    options={(Object.keys(FUNCTIONS) as FnKey[]).map((key) => ({
                        value: key,
                        label: FUNCTIONS[key].label,
                    }))}
                />
                <LabSlider label="point x₀" value={x0} min={-2} max={2} step={0.05} onChange={setX0} format={(v) => formatNumber(v, 2)} />
                <LabSlider label="step h" value={h} min={0.05} max={1.2} step={0.05} onChange={setH} format={(v) => formatNumber(v, 2)} />
                <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-3 py-2">
                    <div className="text-[11px] uppercase tracking-wider text-kb-muted">secant slope</div>
                    <div className="mt-1 font-kb-mono text-sm text-kb-accent">
                        {formatNumber(data.secant, 3)}
                    </div>
                </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                <ZoomablePlotFrame legend={[{ label: "f(x)", color: "#B8AFA4" }, { label: "tangent", color: "#8FB89A" }, { label: "secant", color: "#8AB4D9" }]} panWithLeftButton={false}>
<svg
                    ref={svgRef}
                    viewBox={`0 0 ${W} ${H}`}
                    role="img"
                    aria-label={`Graph of ${fn.label}, with the tangent and secant line at x zero equals ${formatNumber(x0, 2)}.`}
                    className="h-auto w-full touch-pan-y select-none"
                    onPointerMove={handleMove}
                    onPointerUp={() => setDragging(false)}
                    onPointerLeave={() => setDragging(false)}
                >
                    <defs>
                        <clipPath id="kb-deriv-clip">
                            <rect x={40} y={20} width={W - 62} height={H - 54} />
                        </clipPath>
                    </defs>
                    {X_TICKS.map((t) => (
                        <g key={`x-${t}`}>
                            <line x1={xScale(t)} y1={20} x2={xScale(t)} y2={H - 34} stroke="#38332E" strokeWidth={t === 0 ? 1 : 0.5} strokeDasharray={t === 0 ? undefined : "2 5"} />
                            <text x={xScale(t)} y={H - 16} textAnchor="middle" fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {t}
                            </text>
                        </g>
                    ))}
                    {Y_TICKS.map((t) => (
                        <g key={`y-${t}`}>
                            <line x1={40} y1={yScale(t)} x2={W - 22} y2={yScale(t)} stroke="#38332E" strokeWidth={t === 0 ? 1 : 0.5} strokeDasharray={t === 0 ? undefined : "2 5"} />
                            <text x={30} y={yScale(t) + 3} textAnchor="middle" fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {t}
                            </text>
                        </g>
                    ))}

                    <g clipPath="url(#kb-deriv-clip)">
                        {data.segments.map((d, i) => (
                            <path key={i} d={d} fill="none" stroke="#B8AFA4" strokeWidth={2} strokeLinecap="round" />
                        ))}

                        {secantLine && (
                            <g>
                                <line
                                    x1={secantLine.x1}
                                    y1={secantLine.y1}
                                    x2={secantLine.x2}
                                    y2={secantLine.y2}
                                    stroke="#8AB4D9"
                                    strokeWidth={1.5}
                                    strokeDasharray="6 4"
                                />
                                <circle cx={xScale(data.x1)} cy={yScale(data.y1)} r={4.5} fill="#8AB4D9" />
                                <line
                                    x1={xScale(data.x1)}
                                    y1={yScale(data.y1)}
                                    x2={xScale(data.x1)}
                                    y2={yScale(data.y0)}
                                    stroke="#8AB4D9"
                                    strokeWidth={0.9}
                                    strokeOpacity={0.5}
                                    strokeDasharray="3 3"
                                />
                                <line
                                    x1={xScale(x0)}
                                    y1={yScale(data.y0)}
                                    x2={xScale(data.x1)}
                                    y2={yScale(data.y0)}
                                    stroke="#8AB4D9"
                                    strokeWidth={0.9}
                                    strokeOpacity={0.5}
                                    strokeDasharray="3 3"
                                />
                            </g>
                        )}

                        {tangentLine && (
                            <line
                                x1={tangentLine.x1}
                                y1={tangentLine.y1}
                                x2={tangentLine.x2}
                                y2={tangentLine.y2}
                                stroke="#8FB89A"
                                strokeWidth={2}
                            />
                        )}

                        <circle
                            cx={xScale(x0)}
                            cy={yScale(data.y0)}
                            r={10}
                            fill="#D6A756"
                            fillOpacity={dragging ? 0.35 : 0.15}
                            className="cursor-ew-resize"
                            onPointerDown={(event) => {
                                event.currentTarget.setPointerCapture?.(event.pointerId);
                                setDragging(true);
                            }}
                        />
                        <circle cx={xScale(x0)} cy={yScale(data.y0)} r={4.5} fill="#D6A756" />
                    </g>
                </svg>
</ZoomablePlotFrame>
                <p className="px-2 pb-1 text-center text-[11px] text-kb-muted">
                    Drag the ochre point to move x₀. The dashed blue line is the secant through x₀ and x₀ + h.
                </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <LabReadout label="f(x₀)" value={formatNumber(data.y0, 4)} />
                <LabReadout
                    label="f′(x₀)"
                    value={differentiable ? formatNumber(data.derivative, 4) : "undefined"}
                    accent
                />
                <LabReadout label="secant slope" value={formatNumber(data.secant, 4)} />
                <LabReadout
                    label="error |secant − f′|"
                    value={differentiable ? formatNumber(Math.abs(data.secant - data.derivative), 4) : "—"}
                />
            </div>

            <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm leading-relaxed text-kb-muted">
                <p className="flex flex-wrap items-center gap-2">
                    <Tex tex={`f(x_0 + h) - f(x_0) = ${formatNumber(data.y1 - data.y0, 3)}`} />
                    <span className="text-kb-muted/60">·</span>
                    <Tex tex={`\\frac{f(x_0+h)-f(x_0)}{h} = ${formatNumber(data.secant, 3)}`} />
                </p>
                <p className="mt-1 text-xs">
                    {differentiable
                        ? "As h → 0 the secant slope approaches the tangent slope f′(x₀)."
                        : "|x| is continuous at 0 but has no derivative there: left and right slopes are −1 and +1."}
                </p>
            </div>
        </div>
    );
}
