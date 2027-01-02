"use client";

import { useMemo, useState } from "react";
import { line, scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabReadout, LabSelect, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

type Family = "normal" | "binomial" | "poisson" | "exponential";
type Pt = [number, number];

const W = 640;
const H = 340;
const PAD = { left: 48, right: 20, top: 18, bottom: 34 };

function logGamma(z: number): number {
    // Lanczos approximation, valid for z > 0 (sufficient precision for visualization).
    const cof = [
        76.18009172947146, -86.50532032941677, 24.01409824083091,
        -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5,
    ];
    const x = z;
    let y = z;
    let tmp = x + 5.5;
    tmp -= (x + 0.5) * Math.log(tmp);
    let ser = 1.000000000190015;
    for (let j = 0; j < 6; j++) {
        y += 1;
        ser += cof[j] / y;
    }
    return -tmp + Math.log((2.5066282746310005 * ser) / x);
}

function logFactorial(n: number): number {
    return logGamma(n + 1);
}

const FAMILY_META: Record<Family, { label: string; tex: string }> = {
    normal: { label: "Normal", tex: "\\mathcal{N}(\\mu,\\sigma^2)" },
    binomial: { label: "Binomial", tex: "\\operatorname{Bin}(n,p)" },
    poisson: { label: "Poisson", tex: "\\operatorname{Poisson}(\\lambda)" },
    exponential: { label: "Exponential", tex: "\\operatorname{Exp}(\\lambda)" },
};

export function DistributionExplorerLab() {
    const [family, setFamily] = useState<Family>("normal");
    const [mu, setMu] = useState(0);
    const [sigma, setSigma] = useState(1);
    const [n, setN] = useState(10);
    const [p, setP] = useState(0.5);
    const [lambda, setLambda] = useState(3);
    const [rate, setRate] = useState(1);

    const model = useMemo(() => {
        let mean = 0;
        let variance = 0;
        let kind: "curve" | "bars" = "curve";
        const curvePts: Pt[] = [];
        const bars: { k: number; prob: number }[] = [];
        let xMin = 0;
        let xMax = 1;
        let yMax = 1;

        if (family === "normal") {
            mean = mu;
            variance = sigma * sigma;
            xMin = mu - 4 * sigma;
            xMax = mu + 4 * sigma;
            for (let i = 0; i <= 180; i++) {
                const x = xMin + ((xMax - xMin) * i) / 180;
                const z = (x - mu) / sigma;
                const y = Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
                curvePts.push([x, y]);
                yMax = Math.max(yMax, y);
            }
        } else if (family === "binomial") {
            kind = "bars";
            mean = n * p;
            variance = n * p * (1 - p);
            xMin = -0.5;
            xMax = n + 0.5;
            for (let k = 0; k <= n; k++) {
                const logProb =
                    logFactorial(n) -
                    logFactorial(k) -
                    logFactorial(n - k) +
                    k * Math.log(p) +
                    (n - k) * Math.log(1 - p);
                const prob = Math.exp(logProb);
                bars.push({ k, prob });
                yMax = Math.max(yMax, prob);
            }
        } else if (family === "poisson") {
            kind = "bars";
            mean = lambda;
            variance = lambda;
            const kMax = Math.min(45, Math.max(10, Math.ceil(lambda + 4 * Math.sqrt(lambda))));
            xMin = -0.5;
            xMax = kMax + 0.5;
            for (let k = 0; k <= kMax; k++) {
                const logProb = -lambda + k * Math.log(lambda) - logFactorial(k);
                const prob = Math.exp(logProb);
                bars.push({ k, prob });
                yMax = Math.max(yMax, prob);
            }
        } else {
            mean = 1 / rate;
            variance = 1 / rate ** 2;
            xMin = 0;
            xMax = 4 / rate;
            for (let i = 0; i <= 160; i++) {
                const x = xMin + ((xMax - xMin) * i) / 160;
                const y = rate * Math.exp(-rate * x);
                curvePts.push([x, y]);
                yMax = Math.max(yMax, y);
            }
        }

        const yTop = yMax * 1.15;
        const xScale = scaleLinear().domain([xMin, xMax]).range([PAD.left, W - PAD.right]);
        const yScale = scaleLinear().domain([0, yTop]).range([H - PAD.bottom, PAD.top]);
        const pathLine = line<Pt>()
            .x((d) => xScale(d[0]))
            .y((d) => yScale(d[1]));
        const path = kind === "curve" ? (pathLine(curvePts) ?? "") : "";

        return {
            mean,
            variance,
            std: Math.sqrt(variance),
            kind,
            bars,
            xMin,
            xMax,
            yTop,
            xScale,
            yScale,
            path,
            xTicks: [0, 0.25, 0.5, 0.75, 1].map((t) => xMin + t * (xMax - xMin)),
            yTicks: [0, 0.5, 1].map((t) => t * yTop),
        };
    }, [family, lambda, mu, n, p, rate, sigma]);

    const { xScale, yScale } = model;
    const barWidth = model.kind === "bars" ? Math.max(2, Math.abs(xScale(1) - xScale(0)) * 0.72) : 0;

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <LabSelect
                    label="distribution"
                    value={family}
                    onChange={setFamily}
                    options={(Object.keys(FAMILY_META) as Family[]).map((key) => ({
                        value: key,
                        label: FAMILY_META[key].label,
                    }))}
                />
                {family === "normal" && (
                    <>
                        <LabSlider label="mean μ" value={mu} min={-4} max={4} step={0.25} onChange={setMu} format={(v) => formatNumber(v, 2)} />
                        <LabSlider label="std dev σ" value={sigma} min={0.25} max={2.5} step={0.05} onChange={setSigma} format={(v) => formatNumber(v, 2)} />
                    </>
                )}
                {family === "binomial" && (
                    <>
                        <LabSlider label="trials n" value={n} min={1} max={30} step={1} onChange={(v) => setN(Math.round(v))} format={(v) => v.toFixed(0)} />
                        <LabSlider label="success prob p" value={p} min={0.05} max={0.95} step={0.05} onChange={setP} format={(v) => formatNumber(v, 2)} />
                    </>
                )}
                {family === "poisson" && (
                    <LabSlider label="rate λ" value={lambda} min={0.5} max={12} step={0.5} onChange={setLambda} format={(v) => formatNumber(v, 1)} />
                )}
                {family === "exponential" && (
                    <LabSlider label="rate λ" value={rate} min={0.25} max={3} step={0.25} onChange={setRate} format={(v) => formatNumber(v, 2)} />
                )}
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                <ZoomablePlotFrame legend={[{ label: model.kind === "curve" ? "density" : "probability mass", color: "#D6A756" }]}>
<svg
                    viewBox={`0 0 ${W} ${H}`}
                    role="img"
                    aria-label={`${FAMILY_META[family].label} distribution plot with mean ${model.mean.toFixed(2)} and variance ${model.variance.toFixed(2)}.`}
                    className="h-auto w-full"
                >
                    {model.yTicks.map((t, i) => (
                        <g key={`y-${i}`}>
                            <line
                                x1={PAD.left}
                                y1={yScale(t)}
                                x2={W - PAD.right}
                                y2={yScale(t)}
                                stroke="#38332E"
                                strokeWidth={i === 0 ? 1 : 0.5}
                                strokeDasharray={i === 0 ? undefined : "3 5"}
                            />
                            <text x={PAD.left - 8} y={yScale(t) + 3} textAnchor="end" fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {formatNumber(t, 2)}
                            </text>
                        </g>
                    ))}
                    {model.xTicks.map((t, i) => (
                        <g key={`x-${i}`}>
                            <line x1={xScale(t)} y1={H - PAD.bottom} x2={xScale(t)} y2={H - PAD.bottom + 4} stroke="#6b625a" />
                            <text x={xScale(t)} y={H - 14} textAnchor="middle" fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                                {formatNumber(t, 1)}
                            </text>
                        </g>
                    ))}

                    {model.kind === "curve" ? (
                        <path d={model.path} fill="none" stroke="#D6A756" strokeWidth={2.4} />
                    ) : (
                        model.bars.map((bar) => {
                            const x = xScale(bar.k);
                            const y = yScale(bar.prob);
                            return (
                                <rect
                                    key={bar.k}
                                    x={x - barWidth / 2}
                                    y={y}
                                    width={barWidth}
                                    height={Math.max(0, yScale(0) - y)}
                                    rx={model.bars.length > 20 ? 1 : 3}
                                    fill="#D6A756"
                                    fillOpacity={0.75}
                                    stroke="#D6A756"
                                    strokeOpacity={0.9}
                                    strokeWidth={0.6}
                                >
                                    <title>{`k = ${bar.k}: P = ${bar.prob.toFixed(5)}`}</title>
                                </rect>
                            );
                        })
                    )}
                </svg>
</ZoomablePlotFrame>
            </div>

            <div className="grid gap-3 sm:grid-cols-4">
                <LabReadout label="family" value={FAMILY_META[family].label} accent />
                <LabReadout label="mean" value={formatNumber(model.mean, 3)} />
                <LabReadout label="variance" value={formatNumber(model.variance, 3)} />
                <LabReadout label="std dev" value={formatNumber(model.std, 3)} />
            </div>

            <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm leading-relaxed text-kb-muted">
                <p className="flex flex-wrap items-center gap-2">
                    <Tex tex={FAMILY_META[family].tex} className="text-kb-accent" />
                    <span className="text-kb-muted/60">·</span>
                    <Tex tex={`\\mathbb{E}[X] = ${formatNumber(model.mean, 3)}, \\quad \\operatorname{Var}(X) = ${formatNumber(model.variance, 3)}`} />
                </p>
                <p className="mt-1 text-xs">
                    {family === "normal" && "The bell curve is centered at μ; larger σ spreads the mass and lowers the peak."}
                    {family === "binomial" && "Bar heights are P(X = k) = C(n,k) pᵏ (1−p)ⁿ⁻ᵏ for k = 0, …, n."}
                    {family === "poisson" && "Bar heights are P(X = k) = e^(−λ) λᵏ / k! for the displayed range of k."}
                    {family === "exponential" && "The density is λe^(−λx) on x ≥ 0; the mean is 1/λ and the variance is 1/λ²."}
                </p>
            </div>
        </div>
    );
}
