"use client";

import { useMemo, useState } from "react";
import { scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabReadout, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

const W = 460;
const H = 420;
const LIMIT = 4.5;
const xScale = scaleLinear().domain([-LIMIT, LIMIT]).range([24, W - 16]);
const yScale = scaleLinear().domain([-LIMIT, LIMIT]).range([H - 24, 16]);

function classify(l1: number, l2: number) {
    const hi = Math.max(l1, l2);
    const lo = Math.min(l1, l2);
    const eps = 1e-6;
    if (hi < -eps) return "Negative definite";
    if (lo > eps) return "Positive definite";
    if (lo >= -eps && hi <= eps) return "Zero matrix";
    if (lo >= -eps) return "Positive semidefinite";
    if (hi <= eps) return "Negative semidefinite";
    return "Indefinite";
}

export function EigenExplorerLab() {
    const [a, setA] = useState(2);
    const [b, setB] = useState(1);
    const [c, setC] = useState(1);

    const data = useMemo(() => {
        const theta = 0.5 * Math.atan2(2 * b, a - c);
        const cos = Math.cos(theta);
        const sin = Math.sin(theta);
        const v1 = { x: cos, y: sin };
        const v2 = { x: -sin, y: cos };
        const l1 = a * cos * cos + 2 * b * cos * sin + c * sin * sin;
        const l2 = a * sin * sin - 2 * b * sin * cos + c * cos * cos;
        const trace = a + c;
        const det = a * c - b * b;

        const ellipse: [number, number][] = [];
        for (let i = 0; i <= 160; i++) {
            const t = (i / 160) * Math.PI * 2;
            const ux = Math.cos(t);
            const uy = Math.sin(t);
            ellipse.push([a * ux + b * uy, b * ux + c * uy]);
        }
        return { v1, v2, l1, l2, trace, det, ellipse, classification: classify(l1, l2) };
    }, [a, b, c]);

    const lineEnd = (v: { x: number; y: number }, sign: number) => ({
        x: sign * v.x * LIMIT,
        y: sign * v.y * LIMIT,
    });

    const eig1 = lineEnd(data.v1, 1);
    const eig2 = lineEnd(data.v2, 1);
    const eig1n = lineEnd(data.v1, -1);
    const eig2n = lineEnd(data.v2, -1);

    return (
        <div className="space-y-5">
            <div className="grid gap-5 md:grid-cols-[1.15fr_1fr] md:items-start">
                <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                    <ZoomablePlotFrame legend={[{ label: "unit circle", color: "#B8AFA4" }, { label: "transformed ellipse", color: "#8FB89A" }, { label: "eigenline v₁", color: "#D6A756" }, { label: "eigenline v₂", color: "#8AB4D9" }]}>
<svg
                        viewBox={`0 0 ${W} ${H}`}
                        role="img"
                        aria-label={`Symmetric matrix [[${a}, ${b}], [${b}, ${c}]] with eigenvalues ${data.l1.toFixed(2)} and ${data.l2.toFixed(2)}.`}
                        className="h-auto w-full"
                    >
                        <defs>
                            <clipPath id="kb-eigen-clip">
                                <rect x={24} y={16} width={W - 40} height={H - 40} />
                            </clipPath>
                        </defs>
                        <g clipPath="url(#kb-eigen-clip)">
                            {[-4, -3, -2, -1, 1, 2, 3, 4].map((v) => (
                                <g key={v}>
                                    <line x1={xScale(v)} y1={yScale(-LIMIT)} x2={xScale(v)} y2={yScale(LIMIT)} stroke="#38332E" strokeWidth={0.6} />
                                    <line x1={xScale(-LIMIT)} y1={yScale(v)} x2={xScale(LIMIT)} y2={yScale(v)} stroke="#38332E" strokeWidth={0.6} />
                                </g>
                            ))}
                            <line x1={xScale(-LIMIT)} y1={yScale(0)} x2={xScale(LIMIT)} y2={yScale(0)} stroke="#6b625a" strokeWidth={1} />
                            <line x1={xScale(0)} y1={yScale(-LIMIT)} x2={xScale(0)} y2={yScale(LIMIT)} stroke="#6b625a" strokeWidth={1} />

                            {/* unit circle reference */}
                            <ellipse
                                cx={xScale(0)}
                                cy={yScale(0)}
                                rx={Math.abs(xScale(1) - xScale(0))}
                                ry={Math.abs(yScale(1) - yScale(0))}
                                fill="none"
                                stroke="#B8AFA4"
                                strokeOpacity={0.4}
                                strokeDasharray="4 5"
                            />

                            {/* eigenlines */}
                            <line x1={xScale(eig1n.x)} y1={yScale(eig1n.y)} x2={xScale(eig1.x)} y2={yScale(eig1.y)} stroke="#D6A756" strokeWidth={1.6} strokeOpacity={0.7} />
                            <line x1={xScale(eig2n.x)} y1={yScale(eig2n.y)} x2={xScale(eig2.x)} y2={yScale(eig2.y)} stroke="#8AB4D9" strokeWidth={1.6} strokeOpacity={0.7} />

                            {/* image of unit circle = ellipse */}
                            <polyline
                                points={data.ellipse
                                    .map(([x, y]) => `${xScale(x)},${yScale(y)}`)
                                    .join(" ")}
                                fill="none"
                                stroke="#8FB89A"
                                strokeWidth={2}
                                strokeLinejoin="round"
                            />

                            {/* eigenvector directions on the transformed ellipse */}
                            {[
                                { v: data.v1, l: data.l1, color: "#D6A756", label: "v₁" },
                                { v: data.v2, l: data.l2, color: "#8AB4D9", label: "v₂" },
                            ].map(({ v, l, color, label }) => {
                                const px = l * v.x;
                                const py = l * v.y;
                                return (
                                    <g key={label}>
                                        <line x1={xScale(0)} y1={yScale(0)} x2={xScale(px)} y2={yScale(py)} stroke={color} strokeWidth={2.2} />
                                        <circle cx={xScale(px)} cy={yScale(py)} r={4} fill={color} />
                                        <text x={xScale(px) + 8} y={yScale(py) - 7} fontSize="11" fontFamily="ui-monospace, monospace" fill={color}>
                                            {label}
                                        </text>
                                    </g>
                                );
                            })}
                        </g>
                    </svg>
</ZoomablePlotFrame>
                    <p className="px-2 pb-1 text-center text-[11px] text-kb-muted">
                        The green ellipse is the image of the unit circle. Eigenvectors are stretched by λ and keep their direction.
                    </p>
                </div>

                <div className="space-y-4">
                    <div className="rounded-xl border border-kb-border bg-kb-surface-2/35 p-4">
                        <p className="mb-3 text-center font-kb-serif text-sm text-kb-fg">
                            A ={" "}
                            <Tex
                                tex={`\\begin{pmatrix} ${formatNumber(a, 2)} & ${formatNumber(b, 2)} \\\\ ${formatNumber(b, 2)} & ${formatNumber(c, 2)} \\end{pmatrix}`}
                                className="text-kb-accent"
                            />
                        </p>
                        <div className="space-y-3">
                            <LabSlider label="a = A₁₁" value={a} min={-2} max={3} step={0.1} onChange={setA} format={(v) => formatNumber(v, 2)} />
                            <LabSlider label="b = A₁₂ = A₂₁" value={b} min={-3} max={3} step={0.1} onChange={setB} format={(v) => formatNumber(v, 2)} />
                            <LabSlider label="c = A₂₂" value={c} min={-2} max={3} step={0.1} onChange={setC} format={(v) => formatNumber(v, 2)} />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <LabReadout label="λ₁ (max)" value={formatNumber(data.l1, 3)} accent />
                        <LabReadout label="λ₂ (min)" value={formatNumber(data.l2, 3)} />
                        <LabReadout label="trace = λ₁ + λ₂" value={formatNumber(data.trace, 2)} />
                        <LabReadout label="det = λ₁λ₂" value={formatNumber(data.det, 3)} />
                    </div>

                    <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm leading-relaxed text-kb-muted">
                        <p>
                            Eigenvalues:{" "}
                            <Tex tex={`\\lambda_{1,2} = \\frac{${formatNumber(data.trace, 2)} \\pm \\sqrt{${formatNumber(data.trace * data.trace - 4 * data.det, 2)}}}{2}`} className="text-kb-accent" />
                        </p>
                        <p className="mt-2 text-xs">
                            <span className="font-kb-mono text-kb-fg">{data.classification}</span>{" "}
                            — for a symmetric matrix both eigenvalues are real and the eigenvectors are orthogonal. The ellipse semi-axis lengths are |λ₁| and |λ₂|.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
