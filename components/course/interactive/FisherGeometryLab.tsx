"use client";

import { useMemo, useState } from "react";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabReadout, LabSlider } from "./LabBits";

type Prob = [number, number, number];

const W = 640;
const H = 400;
// Vertices e1 (top), e2 (left), e3 (right) in the probability simplex.
const V1: [number, number] = [320, 48];
const V2: [number, number] = [104, 336];
const V3: [number, number] = [536, 336];

function project(p: Prob): [number, number] {
    return [
        p[0] * V1[0] + p[1] * V2[0] + p[2] * V3[0],
        p[0] * V1[1] + p[1] * V2[1] + p[2] * V3[1],
    ];
}

function normalize(raw: Prob): Prob {
    const total = raw[0] + raw[1] + raw[2];
    return [raw[0] / total, raw[1] / total, raw[2] / total];
}

function kl(q: Prob, p: Prob): number {
    let value = 0;
    for (let i = 0; i < 3; i++) {
        const pi = Math.max(p[i], 1e-12);
        value += q[i] * Math.log(q[i] / pi);
    }
    return value;
}

function projectSimplex(v: Prob): Prob {
    const u = [...v].sort((a, b) => b - a);
    let rho = 0;
    let cumulative = 0;
    for (let i = 0; i < 3; i++) {
        cumulative += u[i];
        const t = (cumulative - 1) / (i + 1);
        if (u[i] - t > 0) rho = i;
    }
    const theta = (u.slice(0, rho + 1).reduce((s, x) => s + x, 0) - 1) / (rho + 1);
    return v.map((x) => Math.max(x - theta, 0)) as Prob;
}

function polyline(points: Prob[]): string {
    return points
        .map((p, i) => {
            const [x, y] = project(p);
            return `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
        })
        .join(" ");
}

const UNIFORM: Prob = [1 / 3, 1 / 3, 1 / 3];

export function FisherGeometryLab() {
    const [w1, setW1] = useState(0.7);
    const [w2, setW2] = useState(0.2);
    const [w3, setW3] = useState(0.1);
    const [lr, setLr] = useState(0.35);
    const [steps, setSteps] = useState(12);

    const model = useMemo(() => {
        const q = normalize([w1, w2, w3]);
        const count = Math.max(1, Math.min(40, Math.round(steps)));
        const natural: Prob[] = [UNIFORM];
        const euclidean: Prob[] = [UNIFORM];
        let pn: Prob = [...UNIFORM] as Prob;
        let pe: Prob = [...UNIFORM] as Prob;

        for (let t = 0; t < count; t++) {
            // Fisher natural gradient of KL(q || p): p <- p + eta (q - p).
            pn = pn.map((v, i) => v + lr * (q[i] - v)) as Prob;
            natural.push(pn);

            // Euclidean gradient on the simplex, projected back onto the simplex.
            const g = pe.map((v, i) => -q[i] / Math.max(v, 1e-4)) as Prob;
            const mean = (g[0] + g[1] + g[2]) / 3;
            const candidate = pe.map((v, i) => v - lr * (g[i] - mean)) as Prob;
            pe = projectSimplex(candidate);
            euclidean.push(pe);
        }

        const gridLines: { a: [number, number]; b: [number, number] }[] = [];
        for (let coord = 0; coord < 3; coord++) {
            for (const t of [0.25, 0.5, 0.75]) {
                const other = [(coord + 1) % 3, (coord + 2) % 3];
                const pA = [0, 0, 0] as Prob;
                const pB = [0, 0, 0] as Prob;
                pA[coord] = t;
                pA[other[0]] = 1 - t;
                pB[coord] = t;
                pB[other[1]] = 1 - t;
                gridLines.push({ a: project(pA), b: project(pB) });
            }
        }

        return {
            q,
            count,
            natural,
            euclidean,
            naturalPath: polyline(natural),
            euclideanPath: polyline(euclidean),
            naturalFinal: pn,
            euclideanFinal: pe,
            naturalKL: kl(q, pn),
            euclideanKL: kl(q, pe),
            gridLines,
        };
    }, [lr, steps, w1, w2, w3]);

    const qScreen = project(model.q);
    const startScreen = project(UNIFORM);
    const e1 = project([1, 0, 0]);
    const e2 = project([0, 1, 0]);
    const e3 = project([0, 0, 1]);

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <LabSlider label="target weight 1" value={w1} min={0.05} max={1} step={0.05} onChange={setW1} format={(v) => formatNumber(v, 2)} />
                <LabSlider label="target weight 2" value={w2} min={0.05} max={1} step={0.05} onChange={setW2} format={(v) => formatNumber(v, 2)} />
                <LabSlider label="target weight 3" value={w3} min={0.05} max={1} step={0.05} onChange={setW3} format={(v) => formatNumber(v, 2)} />
                <LabSlider label="step η" value={lr} min={0.05} max={1} step={0.05} onChange={setLr} format={(v) => formatNumber(v, 2)} />
                <LabSlider label="iterations" value={steps} min={1} max={40} step={1} onChange={(v) => setSteps(Math.round(v))} format={(v) => v.toFixed(0)} />
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                <svg
                    viewBox={`0 0 ${W} ${H}`}
                    role="img"
                    aria-label={`Probability simplex showing natural-gradient and projected Euclidean-gradient paths from the uniform distribution toward target (${model.q.map((x) => x.toFixed(2)).join(", ")}).`}
                    className="h-auto w-full"
                >
                    <defs>
                        <clipPath id="kb-fisher-simplex-clip">
                            <polygon points={`${e1.join(",")} ${e2.join(",")} ${e3.join(",")}`} />
                        </clipPath>
                    </defs>

                    <polygon
                        points={`${e1.join(",")} ${e2.join(",")} ${e3.join(",")}`}
                        fill="#1A1714"
                        stroke="#6b625a"
                        strokeWidth={1.4}
                    />

                    <g clipPath="url(#kb-fisher-simplex-clip)">
                        {model.gridLines.map((line, i) => (
                            <line
                                key={i}
                                x1={line.a[0]}
                                y1={line.a[1]}
                                x2={line.b[0]}
                                y2={line.b[1]}
                                stroke="#38332E"
                                strokeWidth={0.7}
                            />
                        ))}
                    </g>

                    <path d={model.euclideanPath} fill="none" stroke="#8AB4D9" strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
                    <path d={model.naturalPath} fill="none" stroke="#D6A756" strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round" />

                    {model.euclidean.map((p, i) => {
                        const [x, y] = project(p);
                        return <circle key={`e-${i}`} cx={x} cy={y} r={i === 0 ? 0 : 2.1} fill="#8AB4D9" opacity={0.8} />;
                    })}
                    {model.natural.map((p, i) => {
                        const [x, y] = project(p);
                        return <circle key={`n-${i}`} cx={x} cy={y} r={i === 0 ? 0 : 2.1} fill="#D6A756" opacity={0.85} />;
                    })}

                    <circle cx={startScreen[0]} cy={startScreen[1]} r={5.5} fill="#F2EEE8" stroke="#1A1714" strokeWidth={1.5} />
                    <g transform={`translate(${qScreen[0]} ${qScreen[1]}) rotate(45)`}>
                        <rect x={-6} y={-6} width={12} height={12} fill="#8FB89A" stroke="#1A1714" strokeWidth={1.5} />
                    </g>

                    <text x={e1[0]} y={e1[1] - 12} textAnchor="middle" fontSize="12" fontFamily="ui-monospace, monospace" fill="#B8AFA4">e₁</text>
                    <text x={e2[0] - 14} y={e2[1] + 4} textAnchor="end" fontSize="12" fontFamily="ui-monospace, monospace" fill="#B8AFA4">e₂</text>
                    <text x={e3[0] + 14} y={e3[1] + 4} textAnchor="start" fontSize="12" fontFamily="ui-monospace, monospace" fill="#B8AFA4">e₃</text>

                    <g transform="translate(444 54)">
                        <line x1={0} y1={0} x2={20} y2={0} stroke="#D6A756" strokeWidth={2.6} />
                        <text x={26} y={4} fontSize="11" fontFamily="ui-monospace, monospace" fill="#B8AFA4">natural</text>
                        <line x1={0} y1={18} x2={20} y2={18} stroke="#8AB4D9" strokeWidth={2.4} />
                        <text x={26} y={22} fontSize="11" fontFamily="ui-monospace, monospace" fill="#B8AFA4">Euclidean</text>
                        <circle cx={6} cy={38} r={4.5} fill="#F2EEE8" />
                        <text x={26} y={42} fontSize="11" fontFamily="ui-monospace, monospace" fill="#B8AFA4">start</text>
                        <rect x={1} y={51} width={10} height={10} transform="rotate(45 6 56)" fill="#8FB89A" />
                        <text x={26} y={60} fontSize="11" fontFamily="ui-monospace, monospace" fill="#B8AFA4">target q</text>
                    </g>
                </svg>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <LabReadout label="target q" value={model.q.map((x) => x.toFixed(3)).join("  ")} accent />
                <LabReadout label="natural KL" value={formatNumber(model.naturalKL, 4)} />
                <LabReadout label="Euclidean KL" value={formatNumber(model.euclideanKL, 4)} />
                <LabReadout label="steps · η" value={`${model.count} · ${formatNumber(lr, 2)}`} />
            </div>

            <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm leading-relaxed text-kb-muted">
                <p className="flex flex-wrap items-center gap-2">
                    <Tex tex="\mathbb{E}_p[\nabla \log p\,\nabla\log p^T]" className="text-kb-accent" />
                    <span className="text-kb-muted/60">·</span>
                    <span>natural update blends p toward q: p ← p + η(q − p); the projected Euclidean step bends and slows near the boundary.</span>
                </p>
                <p className="mt-1 text-xs text-kb-muted/80">
                    Start is uniform. At η = 1 the natural update reaches q in one step; decreasing η traces the straight natural-gradient flow in the simplex.
                </p>
            </div>
        </div>
    );
}
