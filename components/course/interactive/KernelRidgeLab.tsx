"use client";

import { useMemo, useState } from "react";
import { line, scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabReadout, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

const W = 640;
const H = 360;
const PAD = { left: 44, right: 18, top: 18, bottom: 32 };

const DATA_X = [-1.8, -1.25, -0.7, -0.1, 0.55, 1.15, 1.7];
const DATA_Y = [0.15, 0.85, 1.35, 0.45, -0.9, -1.25, -0.55];

function solveLinearSystem(A: number[][], b: number[]): number[] {
    const n = b.length;
    const M = A.map((row, i) => [...row, b[i]]);
    for (let col = 0; col < n; col++) {
        let pivot = col;
        for (let r = col + 1; r < n; r++) {
            if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
        }
        if (Math.abs(M[pivot][col]) < 1e-12) continue;
        [M[col], M[pivot]] = [M[pivot], M[col]];
        const diag = M[col][col];
        for (let r = col + 1; r < n; r++) {
            const factor = M[r][col] / diag;
            if (factor === 0) continue;
            for (let c = col; c <= n; c++) {
                M[r][c] -= factor * M[col][c];
            }
        }
    }
    const x = new Array<number>(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        let s = M[i][n];
        for (let j = i + 1; j < n; j++) s -= M[i][j] * x[j];
        x[i] = Math.abs(M[i][i]) > 1e-12 ? s / M[i][i] : 0;
    }
    return x;
}

export function KernelRidgeLab() {
    const [lambda, setLambda] = useState(0.15);
    const [lengthScale, setLengthScale] = useState(0.6);

    const calc = useMemo(() => {
        const n = DATA_X.length;
        const kernel = (x: number, y: number) => {
            const d = x - y;
            return Math.exp(-(d * d) / (2 * lengthScale * lengthScale));
        };

        const K: number[][] = Array.from({ length: n }, (_, i) =>
            Array.from({ length: n }, (_, j) => kernel(DATA_X[i], DATA_X[j])),
        );
        const A = K.map((row, i) => row.map((v, j) => (i === j ? v + lambda : v)));
        const alpha = solveLinearSystem(A, DATA_Y);

        const predict = (x: number) =>
            alpha.reduce((sum, a, i) => sum + a * kernel(x, DATA_X[i]), 0);

        const fit: [number, number][] = [];
        for (let i = 0; i <= 160; i++) {
            const x = -2.4 + (4.8 * i) / 160;
            fit.push([x, predict(x)]);
        }
        const predictions = DATA_X.map(predict);
        const trainMse =
            predictions.reduce((acc, p, i) => acc + (p - DATA_Y[i]) ** 2, 0) / n;
        const alphaNorm = Math.hypot(...alpha);

        return { alpha, fit, trainMse, alphaNorm };
    }, [lambda, lengthScale]);

    const xScale = scaleLinear().domain([-2.4, 2.4]).range([PAD.left, W - PAD.right]);
    const yScale = scaleLinear().domain([-2, 2]).range([H - PAD.bottom, PAD.top]);
    const path =
        line<[number, number]>()
            .x((d) => xScale(d[0]))
            .y((d) => yScale(d[1]))(calc.fit) ?? "";

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
                <LabSlider
                    label="ridge penalty λ"
                    value={lambda}
                    min={0.01}
                    max={2}
                    step={0.01}
                    onChange={setLambda}
                    format={(v) => formatNumber(v, 2)}
                />
                <LabSlider
                    label="kernel length scale ℓ"
                    value={lengthScale}
                    min={0.2}
                    max={2}
                    step={0.05}
                    onChange={setLengthScale}
                    format={(v) => formatNumber(v, 2)}
                />
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                <ZoomablePlotFrame legend={[{ label: "fit", color: "#D6A756" }, { label: "data", color: "#8AB4D9" }]}>
<svg
                    viewBox={`0 0 ${W} ${H}`}
                    role="img"
                    aria-label={`Kernel ridge regression fit with lambda ${lambda.toFixed(2)} and length scale ${lengthScale.toFixed(2)}, training MSE ${calc.trainMse.toFixed(4)}.`}
                    className="h-auto w-full"
                >
                    <defs>
                        <clipPath id="kb-kernel-clip">
                            <rect x={PAD.left} y={PAD.top} width={W - PAD.left - PAD.right} height={H - PAD.top - PAD.bottom} />
                        </clipPath>
                    </defs>
                    {[-2, -1, 0, 1, 2].map((t) => (
                        <g key={`x-${t}`}>
                            <line x1={xScale(t)} y1={PAD.top} x2={xScale(t)} y2={H - PAD.bottom} stroke="#38332E" strokeWidth={t === 0 ? 1 : 0.5} strokeDasharray={t === 0 ? undefined : "2 5"} />
                            <text x={xScale(t)} y={H - 14} textAnchor="middle" fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {t}
                            </text>
                        </g>
                    ))}
                    {[-2, -1, 0, 1, 2].map((t) => (
                        <g key={`y-${t}`}>
                            <line x1={PAD.left} y1={yScale(t)} x2={W - PAD.right} y2={yScale(t)} stroke="#38332E" strokeWidth={t === 0 ? 1 : 0.4} strokeDasharray={t === 0 ? undefined : "2 5"} />
                            <text x={PAD.left - 8} y={yScale(t) + 3} textAnchor="end" fontSize="9" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {t}
                            </text>
                        </g>
                    ))}

                    <g clipPath="url(#kb-kernel-clip)">
                        <path d={path} fill="none" stroke="#D6A756" strokeWidth={2.4} strokeLinecap="round" />
                        {DATA_X.map((x, i) => (
                            <circle
                                key={i}
                                cx={xScale(x)}
                                cy={yScale(DATA_Y[i])}
                                r={5}
                                fill="#8AB4D9"
                                stroke="#1A1714"
                                strokeWidth={1.5}
                            />
                        ))}
                    </g>
                </svg>
</ZoomablePlotFrame>
                <p className="px-2 pb-1 text-center text-[11px] text-kb-muted">
                    Blue points: 7 fixed training observations. Ochre curve: kernel ridge predictor f(x).
                </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
                <LabReadout label="training MSE" value={formatNumber(calc.trainMse, 5)} accent />
                <LabReadout label="‖α‖₂" value={formatNumber(calc.alphaNorm, 3)} />
                <LabReadout label="effective flexibility" value={lambda < 0.1 ? "high" : lambda > 0.8 ? "strongly regularized" : "moderate"} />
            </div>

            <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm leading-relaxed text-kb-muted">
                <p className="flex flex-wrap items-center gap-2">
                    <Tex
                        tex={`(K + \\lambda I)\\alpha = y, \\quad f(x) = \\sum_{i=1}^{7} \\alpha_i \\exp\\!\\left(-\\frac{(x - x_i)^2}{2\\ell^2}\\right)`}
                        className="text-kb-accent"
                    />
                </p>
                <p className="mt-1 text-xs">
                    Larger λ shrinks the weights and smooths the fit (ridge). Larger ℓ makes each basis function wider; smaller ℓ lets the curve bend sharply near data points.
                </p>
            </div>
        </div>
    );
}
