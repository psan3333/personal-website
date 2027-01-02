"use client";

import { useMemo, useRef, useState } from "react";
import { scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabReadout, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

const W = 480;
const H = 420;
const LIMIT = 4;
const xScale = scaleLinear().domain([-LIMIT, LIMIT]).range([28, W - 20]);
const yScale = scaleLinear().domain([-LIMIT, LIMIT]).range([H - 28, 20]);

type Vec = { x: number; y: number };

function clamp(v: number) {
    return Math.min(LIMIT - 0.25, Math.max(-LIMIT + 0.25, v));
}

export function VectorPlaygroundLab() {
    const [a, setA] = useState<Vec>({ x: 2, y: 1 });
    const [b, setB] = useState<Vec>({ x: -1, y: 2 });
    const [drag, setDrag] = useState<"a" | "b" | null>(null);
    const svgRef = useRef<SVGSVGElement>(null);

    const derived = useMemo(() => {
        const normA = Math.hypot(a.x, a.y);
        const normB = Math.hypot(b.x, b.y);
        const dot = a.x * b.x + a.y * b.y;
        const det = a.x * b.y - a.y * b.x;
        const cos =
            normA > 1e-9 && normB > 1e-9
                ? Math.max(-1, Math.min(1, dot / (normA * normB)))
                : 0;
        const angle = (Math.acos(cos) * 180) / Math.PI;
        const b2 = normB * normB;
        const projScalar = b2 > 1e-9 ? dot / b2 : 0;
        const proj = { x: projScalar * b.x, y: projScalar * b.y };
        const sum = { x: a.x + b.x, y: a.y + b.y };
        const diff = { x: a.x - b.x, y: a.y - b.y };
        return { normA, normB, dot, det, angle, proj, projScalar, sum, diff };
    }, [a, b]);

    const independent = Math.abs(derived.det) > 1e-6;

    function pointerToVec(event: React.PointerEvent<SVGSVGElement>): Vec | null {
        const svg = svgRef.current;
        if (!svg) return null;
        const rect = svg.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return null;
        const px = ((event.clientX - rect.left) / rect.width) * W;
        const py = ((event.clientY - rect.top) / rect.height) * H;
        return { x: clamp(xScale.invert(px)), y: clamp(yScale.invert(py)) };
    }

    function handleMove(event: React.PointerEvent<SVGSVGElement>) {
        if (!drag) return;
        const next = pointerToVec(event);
        if (!next) return;
        if (drag === "a") setA(next);
        else setB(next);
    }

    function arrow(from: Vec, to: Vec, color: string, width = 2.2) {
        const x1 = xScale(from.x);
        const y1 = yScale(from.y);
        const x2 = xScale(to.x);
        const y2 = yScale(to.y);
        const angle = Math.atan2(y2 - y1, x2 - x1);
        const head = 10;
        const hx = x2 - head * Math.cos(angle);
        const hy = y2 - head * Math.sin(angle);
        return (
            <g>
                <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={color}
                    strokeWidth={width}
                    strokeLinecap="round"
                />
                <path
                    d={`M ${x2} ${y2} L ${hx + 4 * Math.sin(angle)} ${hy - 4 * Math.cos(angle)} L ${hx - 4 * Math.sin(angle)} ${hy + 4 * Math.cos(angle)} Z`}
                    fill={color}
                />
            </g>
        );
    }

    const controls: { key: "a" | "b"; label: string; vec: Vec; set: (v: Vec) => void }[] = [
        { key: "a", label: "Vector a", vec: a, set: setA },
        { key: "b", label: "Vector b", vec: b, set: setB },
    ];

    return (
        <div className="space-y-5">
            <div className="grid gap-5 md:grid-cols-[1.15fr_1fr] md:items-start">
                <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                    <ZoomablePlotFrame legend={[{ label: "a", color: "#D6A756" }, { label: "b", color: "#8AB4D9" }, { label: "a + b", color: "#8FB89A" }, { label: "projection of a onto b", color: "#D48A6A" }]} panWithLeftButton={false}>
<svg
                        ref={svgRef}
                        viewBox={`0 0 ${W} ${H}`}
                        role="img"
                        aria-label={`Vector plot. a = (${a.x.toFixed(2)}, ${a.y.toFixed(2)}), b = (${b.x.toFixed(2)}, ${b.y.toFixed(2)}).`}
                        className="h-auto w-full touch-pan-y select-none"
                        onPointerMove={handleMove}
                        onPointerUp={() => setDrag(null)}
                        onPointerLeave={() => setDrag(null)}
                    >
                        {[-4, -3, -2, -1, 1, 2, 3, 4].map((v) => (
                            <g key={v}>
                                <line x1={xScale(v)} y1={yScale(-LIMIT)} x2={xScale(v)} y2={yScale(LIMIT)} stroke="#38332E" strokeWidth={0.6} />
                                <line x1={xScale(-LIMIT)} y1={yScale(v)} x2={xScale(LIMIT)} y2={yScale(v)} stroke="#38332E" strokeWidth={0.6} />
                            </g>
                        ))}
                        <line x1={xScale(-LIMIT)} y1={yScale(0)} x2={xScale(LIMIT)} y2={yScale(0)} stroke="#6b625a" strokeWidth={1.1} />
                        <line x1={xScale(0)} y1={yScale(-LIMIT)} x2={xScale(0)} y2={yScale(LIMIT)} stroke="#6b625a" strokeWidth={1.1} />

                        {independent && (
                            <polygon
                                points={[
                                    [0, 0],
                                    [a.x, a.y],
                                    [derived.sum.x, derived.sum.y],
                                    [b.x, b.y],
                                ]
                                    .map(([px, py]) => `${xScale(px)},${yScale(py)}`)
                                    .join(" ")}
                                fill="#D6A756"
                                fillOpacity={0.1}
                                stroke="#D6A756"
                                strokeOpacity={0.35}
                                strokeDasharray="4 4"
                            />
                        )}

                        {/* projection of a onto b */}
                        {derived.normB > 1e-6 && (
                            <g>
                                <line
                                    x1={xScale(a.x)}
                                    y1={yScale(a.y)}
                                    x2={xScale(derived.proj.x)}
                                    y2={yScale(derived.proj.y)}
                                    stroke="#D48A6A"
                                    strokeWidth={1.2}
                                    strokeDasharray="4 3"
                                />
                                <circle
                                    cx={xScale(derived.proj.x)}
                                    cy={yScale(derived.proj.y)}
                                    r={3.5}
                                    fill="#D48A6A"
                                />
                            </g>
                        )}

                        {/* span line when dependent */}
                        {!independent && derived.normA > 1e-6 && (
                            <line
                                x1={xScale((-a.x / Math.hypot(a.x, a.y)) * LIMIT)}
                                y1={yScale((-a.y / Math.hypot(a.x, a.y)) * LIMIT)}
                                x2={xScale((a.x / Math.hypot(a.x, a.y)) * LIMIT)}
                                y2={yScale((a.y / Math.hypot(a.x, a.y)) * LIMIT)}
                                stroke="#D6A756"
                                strokeOpacity={0.35}
                                strokeWidth={2}
                            />
                        )}

                        {arrow({ x: 0, y: 0 }, a, "#D6A756")}
                        {arrow({ x: 0, y: 0 }, b, "#8AB4D9")}
                        {arrow({ x: 0, y: 0 }, derived.sum, "#8FB89A", 1.6)}

                        <circle
                            cx={xScale(a.x)}
                            cy={yScale(a.y)}
                            r={9}
                            fill="#D6A756"
                            fillOpacity={drag === "a" ? 0.35 : 0.15}
                            className="cursor-grab"
                            onPointerDown={(event) => {
                                event.currentTarget.setPointerCapture?.(event.pointerId);
                                setDrag("a");
                            }}
                        />
                        <circle
                            cx={xScale(b.x)}
                            cy={yScale(b.y)}
                            r={9}
                            fill="#8AB4D9"
                            fillOpacity={drag === "b" ? 0.35 : 0.15}
                            className="cursor-grab"
                            onPointerDown={(event) => {
                                event.currentTarget.setPointerCapture?.(event.pointerId);
                                setDrag("b");
                            }}
                        />

                        <text x={xScale(a.x) + 12} y={yScale(a.y) - 10} fontSize="12" fontFamily="ui-monospace, monospace" fill="#D6A756">
                            a
                        </text>
                        <text x={xScale(b.x) + 12} y={yScale(b.y) - 10} fontSize="12" fontFamily="ui-monospace, monospace" fill="#8AB4D9">
                            b
                        </text>
                        {Math.abs(derived.sum.x) <= LIMIT - 0.4 &&
                            Math.abs(derived.sum.y) <= LIMIT - 0.4 && (
                                <text x={xScale(derived.sum.x) + 10} y={yScale(derived.sum.y) + 16} fontSize="11" fontFamily="ui-monospace, monospace" fill="#8FB89A">
                                    a+b
                                </text>
                            )}
                    </svg>
</ZoomablePlotFrame>
                    <p className="px-2 pb-1 text-center text-[11px] text-kb-muted">
                        Drag the vector tips in the plane, or use the sliders.
                    </p>
                </div>

                <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        {controls.map(({ key, label, vec, set }) => (
                            <div key={key} className="space-y-3 rounded-lg border border-kb-border bg-kb-surface-2/35 p-3">
                                <p className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted">
                                    {label}
                                </p>
                                <LabSlider
                                    label={`${key}_x`}
                                    value={vec.x}
                                    min={-3.75}
                                    max={3.75}
                                    step={0.25}
                                    onChange={(v) => set({ ...vec, x: v })}
                                    format={(v) => formatNumber(v, 2)}
                                />
                                <LabSlider
                                    label={`${key}_y`}
                                    value={vec.y}
                                    min={-3.75}
                                    max={3.75}
                                    step={0.25}
                                    onChange={(v) => set({ ...vec, y: v })}
                                    format={(v) => formatNumber(v, 2)}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <LabReadout label="‖a‖" value={formatNumber(derived.normA, 3)} />
                        <LabReadout label="‖b‖" value={formatNumber(derived.normB, 3)} />
                        <LabReadout label="a · b" value={formatNumber(derived.dot, 3)} accent />
                        <LabReadout label="angle" value={`${formatNumber(derived.angle, 1)}°`} />
                        <LabReadout label="det(a, b)" value={formatNumber(derived.det, 3)} />
                        <LabReadout
                            label="projection of a on b"
                            value={`${formatNumber(derived.projScalar, 2)} b`}
                        />
                    </div>

                    <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm leading-relaxed text-kb-muted">
                        <p className="flex flex-wrap items-center gap-1.5">
                            <Tex tex="a + b" /> = ({formatNumber(derived.sum.x, 2)},{" "}
                            {formatNumber(derived.sum.y, 2)})
                        </p>
                        <p className="mt-1 flex flex-wrap items-center gap-1.5">
                            <Tex tex="\operatorname{proj}_b a" /> = (
                            {formatNumber(derived.proj.x, 2)},{" "}
                            {formatNumber(derived.proj.y, 2)})
                        </p>
                        <p className="mt-2 text-xs">
                            {independent
                                ? "The vectors are linearly independent, so their span is the whole plane."
                                : "The vectors are collinear, so their span is a single line through the origin."}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
