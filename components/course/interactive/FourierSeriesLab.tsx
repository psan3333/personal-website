"use client";

import { useMemo, useState } from "react";
import { line, scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabReadout, LabSelect, LabSlider } from "./LabBits";

type WaveKey = "square" | "sawtooth" | "triangle";
type Pt = [number, number];

const W = 640;
const H = 360;
const PAD = { left: 44, right: 18, top: 18, bottom: 32 };

const WAVES: Record<
    WaveKey,
    {
        label: string;
        tex: string;
        target: (x: number) => number;
        series: (x: number, cutoff: number) => number;
    }
> = {
    square: {
        label: "square wave",
        tex: "\\operatorname{sgn}(\\sin x)",
        target: (x) => (x > 0 ? 1 : x < 0 ? -1 : 0),
        series: (x, cutoff) => {
            let sum = 0;
            for (let k = 1; k <= cutoff; k += 2) {
                sum += Math.sin(k * x) / k;
            }
            return (4 / Math.PI) * sum;
        },
    },
    sawtooth: {
        label: "sawtooth x on (−π, π)",
        tex: "x",
        target: (x) => x,
        series: (x, cutoff) => {
            let sum = 0;
            for (let k = 1; k <= cutoff; k++) {
                sum += (((k % 2 === 1 ? 1 : -1) * Math.sin(k * x)) / k);
            }
            return 2 * sum;
        },
    },
    triangle: {
        label: "triangle wave",
        tex: "\\frac{2}{\\pi}\\arcsin(\\sin x)",
        target: (x) => (2 / Math.PI) * Math.asin(Math.sin(x)),
        series: (x, cutoff) => {
            let sum = 0;
            for (let k = 1; k <= cutoff; k += 2) {
                const sign = ((k - 1) / 2) % 2 === 0 ? 1 : -1;
                sum += (sign * Math.sin(k * x)) / (k * k);
            }
            return (8 / (Math.PI * Math.PI)) * sum;
        },
    },
};

const xScale = scaleLinear().domain([-Math.PI, Math.PI]).range([PAD.left, W - PAD.right]);
const yScale = scaleLinear().domain([-4, 4]).range([H - PAD.bottom, PAD.top]);

export function FourierSeriesLab() {
    const [waveKey, setWaveKey] = useState<WaveKey>("square");
    const [cutoff, setCutoff] = useState(9);
    const wave = WAVES[waveKey];

    const calc = useMemo(() => {
        const samples = 320;
        const partial: Pt[] = [];
        const targetRegular: Pt[] = [];
        const targetLeft: Pt[] = [];
        const targetRight: Pt[] = [];
        let sqError = 0;
        let count = 0;

        for (let i = 0; i <= samples; i++) {
            const x = -Math.PI + ((2 * Math.PI) * i) / samples;
            const approx = wave.series(x, cutoff);
            const exact = wave.target(x);
            partial.push([x, approx]);
            if (waveKey === "square") {
                if (x < 0) targetLeft.push([x, exact]);
                if (x > 0) targetRight.push([x, exact]);
            } else {
                targetRegular.push([x, exact]);
            }
            // Exclude a small neighborhood of a jump from the RMS measure.
            if (!(waveKey === "square" && Math.abs(x) < 0.08) && !(waveKey === "sawtooth" && Math.abs(Math.abs(x) - Math.PI) < 0.08)) {
                sqError += (approx - exact) ** 2;
                count++;
            }
        }

        const lineGen = line<Pt>()
            .x((d) => xScale(d[0]))
            .y((d) => yScale(d[1]));
        return {
            partial: lineGen(partial) ?? "",
            targetRegular: lineGen(targetRegular) ?? "",
            targetLeft: lineGen(targetLeft) ?? "",
            targetRight: lineGen(targetRight) ?? "",
            rms: Math.sqrt(sqError / Math.max(1, count)),
            terms: waveKey === "sawtooth" ? cutoff : Math.ceil(cutoff / 2),
        };
    }, [cutoff, wave, waveKey]);

    const xTicks = [-Math.PI, -Math.PI / 2, 0, Math.PI / 2, Math.PI];
    const xLabels = ["−π", "−π/2", "0", "π/2", "π"];
    const yTicks = [-4, -2, 0, 2, 4];

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
                <LabSelect
                    label="waveform"
                    value={waveKey}
                    onChange={setWaveKey}
                    options={(Object.keys(WAVES) as WaveKey[]).map((key) => ({
                        value: key,
                        label: WAVES[key].label,
                    }))}
                />
                <LabSlider
                    label="cutoff harmonic N"
                    value={cutoff}
                    min={1}
                    max={40}
                    step={1}
                    onChange={(v) => setCutoff(Math.round(v))}
                    format={(v) => v.toFixed(0)}
                />
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                <svg
                    viewBox={`0 0 ${W} ${H}`}
                    role="img"
                    aria-label={`Fourier partial sum of the ${wave.label} up to harmonic ${cutoff}, with RMS error ${calc.rms.toFixed(3)}.`}
                    className="h-auto w-full"
                >
                    {xTicks.map((t, i) => (
                        <g key={i}>
                            <line x1={xScale(t)} y1={PAD.top} x2={xScale(t)} y2={H - PAD.bottom} stroke="#38332E" strokeWidth={0.5} strokeDasharray="2 5" />
                            <text x={xScale(t)} y={H - 14} textAnchor="middle" fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {xLabels[i]}
                            </text>
                        </g>
                    ))}
                    {yTicks.map((t) => (
                        <g key={t}>
                            <line x1={PAD.left} y1={yScale(t)} x2={W - PAD.right} y2={yScale(t)} stroke="#38332E" strokeWidth={t === 0 ? 1 : 0.4} strokeDasharray={t === 0 ? undefined : "2 5"} />
                            <text x={PAD.left - 8} y={yScale(t) + 3} textAnchor="end" fontSize="9" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {t}
                            </text>
                        </g>
                    ))}

                    <defs>
                        <clipPath id="kb-fourier-clip">
                            <rect x={PAD.left} y={PAD.top} width={W - PAD.left - PAD.right} height={H - PAD.top - PAD.bottom} />
                        </clipPath>
                    </defs>
                    <g clipPath="url(#kb-fourier-clip)">
                        {waveKey === "square" ? (
                            <>
                                <path d={calc.targetLeft} fill="none" stroke="#8AB4D9" strokeWidth={1.6} strokeDasharray="5 5" opacity={0.8} />
                                <path d={calc.targetRight} fill="none" stroke="#8AB4D9" strokeWidth={1.6} strokeDasharray="5 5" opacity={0.8} />
                            </>
                        ) : (
                            <path d={calc.targetRegular} fill="none" stroke="#8AB4D9" strokeWidth={1.6} strokeDasharray="5 5" opacity={0.8} />
                        )}
                        <path d={calc.partial} fill="none" stroke="#D6A756" strokeWidth={2.2} strokeLinejoin="round" />
                    </g>
                </svg>
                <div className="flex flex-wrap items-center justify-center gap-4 px-2 pb-1 text-[11px] text-kb-muted">
                    <span className="flex items-center gap-1.5">
                        <span className="inline-block h-0.5 w-5 border-t-2 border-dashed border-[#8AB4D9]" />
                        target f(x)
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="inline-block h-0.5 w-5 bg-[#D6A756]" />
                        Fourier partial sum
                    </span>
                </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
                <LabReadout label="harmonics included" value={String(calc.terms)} accent />
                <LabReadout label="RMS error on (−π, π)" value={formatNumber(calc.rms, 4)} />
                <LabReadout
                    label="overshoot near jumps"
                    value={waveKey === "triangle" ? "none (continuous)" : "Gibbs phenomenon"}
                />
            </div>

            <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm leading-relaxed text-kb-muted">
                <p className="flex flex-wrap items-center gap-2">
                    <Tex
                        tex={
                            waveKey === "square"
                                ? "\\operatorname{sgn}(\\sin x) = \\frac{4}{\\pi}\\sum_{k\\ \\mathrm{odd}} \\frac{\\sin kx}{k}"
                                : waveKey === "sawtooth"
                                  ? "x = 2\\sum_{k=1}^{\\infty} \\frac{(-1)^{k+1}\\sin kx}{k}"
                                  : "\\frac{2}{\\pi}\\arcsin(\\sin x) = \\frac{8}{\\pi^2}\\sum_{k\\ \\mathrm{odd}} \\frac{(-1)^{(k-1)/2}\\sin kx}{k^2}"
                        }
                        className="text-kb-accent"
                    />
                </p>
                <p className="mt-1 text-xs">
                    More terms reduce the RMS error. For discontinuous waves the partial sums always overshoot near the jump (Gibbs phenomenon), while the triangle wave is continuous with absolutely summable coefficients.
                </p>
            </div>
        </div>
    );
}
