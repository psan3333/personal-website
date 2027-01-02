"use client";

import { useMemo, useState } from "react";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabReadout, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

const W = 640;
const BAR_X = 108;
const BAR_W = 508;

function pct(v: number) {
    return `${(v * 100).toFixed(1)}%`;
}

export function BayesUpdateLab() {
    const [prior, setPrior] = useState(0.05);
    const [sensitivity, setSensitivity] = useState(0.9);
    const [fpr, setFpr] = useState(0.08);

    const calc = useMemo(() => {
        const pPos = sensitivity * prior + fpr * (1 - prior);
        const posterior = pPos > 1e-12 ? (sensitivity * prior) / pPos : 0;
        const N = 1000;
        const withCondition = Math.round(N * prior);
        const withoutCondition = N - withCondition;
        const truePos = Math.round(withCondition * sensitivity);
        const falsePos = Math.round(withoutCondition * fpr);
        const totalPos = truePos + falsePos;
        const freqPosterior = totalPos > 0 ? truePos / totalPos : 0;
        const likelihoodRatio = fpr > 1e-9 ? sensitivity / fpr : Infinity;
        return {
            pPos,
            posterior,
            N,
            withCondition,
            withoutCondition,
            truePos,
            falsePos,
            totalPos,
            freqPosterior,
            likelihoodRatio,
        };
    }, [fpr, prior, sensitivity]);

    const hasConditionW = (calc.withCondition / calc.N) * BAR_W;
    const tpW = (calc.truePos / calc.N) * BAR_W;
    const fpW = (calc.falsePos / calc.N) * BAR_W;
    const postW = calc.posterior * BAR_W;
    const priorW = prior * BAR_W;

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
                <LabSlider
                    label="prior P(H)"
                    value={prior}
                    min={0.01}
                    max={0.95}
                    step={0.01}
                    onChange={setPrior}
                    format={pct}
                />
                <LabSlider
                    label="sensitivity P(+|H)"
                    value={sensitivity}
                    min={0.5}
                    max={1}
                    step={0.01}
                    onChange={setSensitivity}
                    format={pct}
                />
                <LabSlider
                    label="false positive P(+|¬H)"
                    value={fpr}
                    min={0.01}
                    max={0.4}
                    step={0.01}
                    onChange={setFpr}
                    format={pct}
                />
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-3">
                <ZoomablePlotFrame legend={[{ label: "true positives", color: "#D6A756" }, { label: "false positives", color: "#8AB4D9" }, { label: "prior / population", color: "#B8AFA4" }]}>
<svg
                    viewBox={`0 0 ${W} 236`}
                    role="img"
                    aria-label={`Among ${calc.N} people, ${calc.withCondition} have the condition and ${calc.truePos} of ${calc.totalPos} positive tests are true positives. Posterior probability is ${(calc.posterior * 100).toFixed(1)} percent.`}
                    className="h-auto w-full"
                >
                    <text x={12} y={54} fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                        condition
                    </text>
                    <rect x={BAR_X} y={36} width={BAR_W} height={28} rx={4} fill="#38332E" fillOpacity={0.45} />
                    <rect x={BAR_X} y={36} width={hasConditionW} height={28} rx={3} fill="#D6A756" />
                    <text x={BAR_X + BAR_W} y={28} textAnchor="end" fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                        {calc.withCondition} / {calc.N} with H
                    </text>

                    <text x={12} y={104} fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                        test +
                    </text>
                    <rect x={BAR_X} y={86} width={BAR_W} height={28} rx={4} fill="#38332E" fillOpacity={0.45} />
                    <rect x={BAR_X} y={86} width={tpW} height={28} rx={2} fill="#D6A756" />
                    <rect x={BAR_X + tpW} y={86} width={fpW} height={28} rx={2} fill="#8AB4D9" />
                    <text x={BAR_X + BAR_W} y={78} textAnchor="end" fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                        {calc.totalPos} / {calc.N} test positive
                    </text>

                    <text x={12} y={154} fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                        prior
                    </text>
                    <rect x={BAR_X} y={138} width={BAR_W} height={18} rx={4} fill="#38332E" fillOpacity={0.45} />
                    <rect x={BAR_X} y={138} width={priorW} height={18} rx={3} fill="#B8AFA4" fillOpacity={0.75} />

                    <text x={12} y={190} fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                        posterior
                    </text>
                    <rect x={BAR_X} y={174} width={BAR_W} height={18} rx={4} fill="#38332E" fillOpacity={0.45} />
                    <rect x={BAR_X} y={174} width={postW} height={18} rx={3} fill="#D6A756" />

                    <circle cx={BAR_X + 8} cy={220} r={4} fill="#D6A756" />
                    <text x={BAR_X + 18} y={224} fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                        true positives: {calc.truePos}
                    </text>
                    <circle cx={BAR_X + 170} cy={220} r={4} fill="#8AB4D9" />
                    <text x={BAR_X + 180} y={224} fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                        false positives: {calc.falsePos}
                    </text>
                    <text x={BAR_X + 340} y={224} fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                        out of {calc.N} people
                    </text>
                </svg>
</ZoomablePlotFrame>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <LabReadout label="P(H | +)" value={pct(calc.posterior)} accent />
                <LabReadout label="prior P(H)" value={pct(prior)} />
                <LabReadout label="P(+)" value={pct(calc.pPos)} />
                <LabReadout
                    label="likelihood ratio"
                    value={Number.isFinite(calc.likelihoodRatio) ? formatNumber(calc.likelihoodRatio, 1) : "∞"}
                />
            </div>

            <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm leading-relaxed text-kb-muted">
                <p className="flex flex-wrap items-center gap-2">
                    <Tex
                        tex={`P(H\\mid +) = \\frac{P(+\\mid H)P(H)}{P(+)} = \\frac{${formatNumber(sensitivity * prior, 4)}}{${formatNumber(calc.pPos, 4)}} \\approx ${formatNumber(calc.posterior, 4)}`}
                        className="text-kb-accent"
                    />
                </p>
                <p className="mt-2 text-xs">
                    Natural frequencies among {calc.N} people: {calc.truePos} true positives out of {calc.totalPos} positive tests ≈ {pct(calc.freqPosterior)}. A rare condition needs either very high sensitivity or a very low false-positive rate to make a positive test convincing.
                </p>
            </div>
        </div>
    );
}
