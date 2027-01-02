"use client";

import { useMemo, useState } from "react";
import { scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabButton, LabNumber, LabReadout } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

const W = 460;
const H = 420;
const LIMIT = 4.5;
const xScale = scaleLinear().domain([-LIMIT, LIMIT]).range([24, W - 16]);
const yScale = scaleLinear().domain([-LIMIT, LIMIT]).range([H - 24, 16]);

type Matrix = { a: number; b: number; c: number; d: number };

const PRESETS: { label: string; matrix: Matrix }[] = [
    { label: "Identity", matrix: { a: 1, b: 0, c: 0, d: 1 } },
    { label: "Rotation 30°", matrix: { a: 0.87, b: -0.5, c: 0.5, d: 0.87 } },
    { label: "Shear", matrix: { a: 1, b: 1, c: 0, d: 1 } },
    { label: "Reflection", matrix: { a: 1, b: 0, c: 0, d: -1 } },
    { label: "Singular", matrix: { a: 1, b: 2, c: 0.5, d: 1 } },
];

export function MatrixTransformLab() {
    const [m, setM] = useState<Matrix>({ a: 1, b: 0.6, c: 0, d: 1 });

    const info = useMemo(() => {
        const det = m.a * m.d - m.b * m.c;
        const frob = Math.hypot(m.a, m.b, m.c, m.d);
        const rank = Math.abs(det) > 1e-8 ? 2 : frob > 1e-8 ? 1 : 0;
        const trace = m.a + m.d;
        return { det, rank, trace };
    }, [m]);

    const singular = Math.abs(info.det) <= 1e-8;

    function transform(x: number, y: number): [number, number] {
        return [m.a * x + m.b * y, m.c * x + m.d * y];
    }

    const lines = [-3, -2, -1, 0, 1, 2, 3];
    const unitSquare: [number, number][] = [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
    ].map(([x, y]) => transform(x, y));

    return (
        <div className="space-y-5">
            <div className="grid gap-5 md:grid-cols-[1.15fr_1fr] md:items-start">
                <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                    <ZoomablePlotFrame legend={[{ label: "original grid", color: "#B8AFA4" }, { label: "transformed grid", color: "#D6A756" }, { label: "Ae₁", color: "#D6A756" }, { label: "Ae₂", color: "#8AB4D9" }]}>
<svg
                        viewBox={`0 0 ${W} ${H}`}
                        role="img"
                        aria-label={`Grid transformed by the matrix with determinant ${info.det.toFixed(2)} and rank ${info.rank}.`}
                        className="h-auto w-full"
                    >
                        <defs>
                            <clipPath id="kb-matrix-clip">
                                <rect x={24} y={16} width={W - 40} height={H - 40} />
                            </clipPath>
                        </defs>
                        <g clipPath="url(#kb-matrix-clip)">
                            {/* original grid */}
                            {lines.map((v) => (
                                <g key={`orig-${v}`}>
                                    <line
                                        x1={xScale(v)}
                                        y1={yScale(-LIMIT)}
                                        x2={xScale(v)}
                                        y2={yScale(LIMIT)}
                                        stroke="#B8AFA4"
                                        strokeOpacity={0.22}
                                        strokeWidth={0.6}
                                    />
                                    <line
                                        x1={xScale(-LIMIT)}
                                        y1={yScale(v)}
                                        x2={xScale(LIMIT)}
                                        y2={yScale(v)}
                                        stroke="#B8AFA4"
                                        strokeOpacity={0.22}
                                        strokeWidth={0.6}
                                    />
                                </g>
                            ))}
                            <line x1={xScale(-LIMIT)} y1={yScale(0)} x2={xScale(LIMIT)} y2={yScale(0)} stroke="#B8AFA4" strokeOpacity={0.45} strokeWidth={1} />
                            <line x1={xScale(0)} y1={yScale(-LIMIT)} x2={xScale(0)} y2={yScale(LIMIT)} stroke="#B8AFA4" strokeOpacity={0.45} strokeWidth={1} />

                            {/* transformed grid */}
                            {lines.map((v) => {
                                const [vx1, vy1] = transform(v, -LIMIT);
                                const [vx2, vy2] = transform(v, LIMIT);
                                const [hx1, hy1] = transform(-LIMIT, v);
                                const [hx2, hy2] = transform(LIMIT, v);
                                return (
                                    <g key={`trans-${v}`}>
                                        <line
                                            x1={xScale(vx1)}
                                            y1={yScale(vy1)}
                                            x2={xScale(vx2)}
                                            y2={yScale(vy2)}
                                            stroke="#D6A756"
                                            strokeOpacity={0.28}
                                            strokeWidth={0.8}
                                        />
                                        <line
                                            x1={xScale(hx1)}
                                            y1={yScale(hy1)}
                                            x2={xScale(hx2)}
                                            y2={yScale(hy2)}
                                            stroke="#D6A756"
                                            strokeOpacity={0.28}
                                            strokeWidth={0.8}
                                        />
                                    </g>
                                );
                            })}

                            {/* image of the unit square */}
                            <polygon
                                points={unitSquare
                                    .map(([x, y]) => `${xScale(x)},${yScale(y)}`)
                                    .join(" ")}
                                fill={singular ? "#D6A756" : "#D6A756"}
                                fillOpacity={singular ? 0.05 : 0.14}
                                stroke="#D6A756"
                                strokeWidth={1.3}
                            />

                            {/* images of basis vectors */}
                            {[
                                { x: m.a, y: m.c, color: "#D6A756", label: "Ae₁" },
                                { x: m.b, y: m.d, color: "#8AB4D9", label: "Ae₂" },
                            ].map(({ x, y, color, label }) => (
                                <g key={label}>
                                    <line
                                        x1={xScale(0)}
                                        y1={yScale(0)}
                                        x2={xScale(x)}
                                        y2={yScale(y)}
                                        stroke={color}
                                        strokeWidth={2.2}
                                        strokeLinecap="round"
                                    />
                                    <circle cx={xScale(x)} cy={yScale(y)} r={4} fill={color} />
                                    <text
                                        x={xScale(x) + 8}
                                        y={yScale(y) - 6}
                                        fontSize="11"
                                        fontFamily="ui-monospace, monospace"
                                        fill={color}
                                    >
                                        {label}
                                    </text>
                                </g>
                            ))}
                        </g>
                    </svg>
</ZoomablePlotFrame>
                    <p className="px-2 pb-1 text-center text-[11px] text-kb-muted">
                        Ochre grid: the image of the integer grid under A. The shaded cell is the image of the unit square; ochre Ae₁ and blue Ae₂ are the images of the standard basis vectors.
                    </p>
                </div>

                <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {PRESETS.map((preset) => (
                            <LabButton
                                key={preset.label}
                                active={
                                    Math.abs(preset.matrix.a - m.a) < 0.01 &&
                                    Math.abs(preset.matrix.b - m.b) < 0.01 &&
                                    Math.abs(preset.matrix.c - m.c) < 0.01 &&
                                    Math.abs(preset.matrix.d - m.d) < 0.01
                                }
                                onClick={() => setM(preset.matrix)}
                            >
                                {preset.label}
                            </LabButton>
                        ))}
                    </div>

                    <div className="space-y-3 rounded-xl border border-kb-border bg-kb-surface-2/35 p-4">
                        <div className="flex items-center justify-center gap-2 font-kb-serif text-kb-fg">
                            <span>A =</span>
                            <span className="grid grid-cols-2 gap-x-5 gap-y-2 rounded-lg border border-kb-border bg-kb-bg/55 px-4 py-3 font-kb-mono text-sm">
                                <span className="text-kb-accent">{formatNumber(m.a, 2)}</span>
                                <span className="text-[#8AB4D9]">{formatNumber(m.b, 2)}</span>
                                <span className="text-kb-accent">{formatNumber(m.c, 2)}</span>
                                <span className="text-[#8AB4D9]">{formatNumber(m.d, 2)}</span>
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <LabNumber label="a" value={m.a} min={-3} max={3} step={0.1} onChange={(v) => setM({ ...m, a: v })} />
                            <LabNumber label="b" value={m.b} min={-3} max={3} step={0.1} onChange={(v) => setM({ ...m, b: v })} />
                            <LabNumber label="c" value={m.c} min={-3} max={3} step={0.1} onChange={(v) => setM({ ...m, c: v })} />
                            <LabNumber label="d" value={m.d} min={-3} max={3} step={0.1} onChange={(v) => setM({ ...m, d: v })} />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <LabReadout label="det A" value={formatNumber(info.det, 3)} accent />
                        <LabReadout label="trace A" value={formatNumber(info.trace, 2)} />
                        <LabReadout label="rank A" value={String(info.rank)} />
                    </div>

                    <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm leading-relaxed text-kb-muted">
                        <p className="flex flex-wrap items-center gap-1.5">
                            <Tex tex={`A\\begin{pmatrix}1\\\\0\\end{pmatrix} = \\begin{pmatrix}${formatNumber(m.a, 2)}\\\\${formatNumber(m.c, 2)}\\end{pmatrix}`} />
                            <span className="text-kb-muted/60">·</span>
                            <Tex tex={`A\\begin{pmatrix}0\\\\1\\end{pmatrix} = \\begin{pmatrix}${formatNumber(m.b, 2)}\\\\${formatNumber(m.d, 2)}\\end{pmatrix}`} />
                        </p>
                        <p className="mt-2 text-xs">
                            {info.rank === 2
                                ? `|det A| > 0, so A is invertible and preserves orientation when det A > 0. Areas scale by |det A| = ${formatNumber(Math.abs(info.det), 2)}.`
                                : info.rank === 1
                                  ? "det A = 0: the plane collapses onto a line. The kernel is the line of directions mapped to 0."
                                  : "A is the zero matrix: every vector collapses to the origin."}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
