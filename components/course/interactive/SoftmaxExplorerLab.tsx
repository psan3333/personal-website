"use client";

import { useMemo, useState } from "react";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabReadout, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

const CLASSES = ["z₁", "z₂", "z₃", "z₄"];
const COLORS = ["#D6A756", "#8AB4D9", "#8FB89A", "#C98B7A"];

export function SoftmaxExplorerLab() {
    const [logits, setLogits] = useState<number[]>([2, 1, 0, -1]);
    const [temperature, setTemperature] = useState(1);

    const data = useMemo(() => {
        const scaled = logits.map((z) => z / temperature);
        const max = Math.max(...scaled);
        const exps = scaled.map((z) => Math.exp(z - max));
        const sum = exps.reduce((acc, v) => acc + v, 0);
        const probs = exps.map((v) => v / sum);
        const entropy = -probs.reduce(
            (acc, p) => acc + (p > 0 ? p * Math.log(p) : 0),
            0,
        );
        const top = probs.indexOf(Math.max(...probs));
        return { probs, entropy, top, maxProb: Math.max(...probs), sum };
    }, [logits, temperature]);

    function updateLogit(index: number, value: number) {
        setLogits((current) =>
            current.map((z, i) => (i === index ? value : z)),
        );
    }

    return (
        <div className="space-y-5">
            <div className="grid gap-5 md:grid-cols-[1.05fr_1fr] md:items-start">
                <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        {logits.map((z, i) => (
                            <LabSlider
                                key={CLASSES[i]}
                                label={`logit ${CLASSES[i]}`}
                                value={z}
                                min={-4}
                                max={4}
                                step={0.1}
                                onChange={(v) => updateLogit(i, v)}
                                format={(v) => formatNumber(v, 1)}
                            />
                        ))}
                    </div>
                    <div className="rounded-xl border border-kb-border bg-kb-surface-2/35 p-4">
                        <LabSlider
                            label="temperature T"
                            value={temperature}
                            min={0.2}
                            max={3}
                            step={0.05}
                            onChange={setTemperature}
                            format={(v) => formatNumber(v, 2)}
                        />
                        <p className="mt-2 text-xs leading-relaxed text-kb-muted">
                            T &lt; 1 sharpens the distribution toward the largest logit; T &gt; 1 smooths it toward uniform.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <LabReadout
                            label="predicted class"
                            value={CLASSES[data.top]}
                            accent
                        />
                        <LabReadout
                            label="max probability"
                            value={formatNumber(data.maxProb, 4)}
                        />
                        <LabReadout
                            label="entropy H(p)"
                            value={`${formatNumber(data.entropy, 4)} nats`}
                        />
                        <LabReadout
                            label="log-sum-exp"
                            value={formatNumber(Math.log(data.sum) + Math.max(...logits.map((z) => z / temperature)), 4)}
                        />
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-3">
                    <ZoomablePlotFrame legend={[{ label: "z₁", color: "#D6A756" }, { label: "z₂", color: "#8AB4D9" }, { label: "z₃", color: "#8FB89A" }, { label: "z₄", color: "#C98B7A" }]}>
<svg
                        viewBox="0 0 460 280"
                        role="img"
                        aria-label={`Softmax probabilities: ${CLASSES.map((name, i) => `${name} ${(data.probs[i] * 100).toFixed(1)} percent`).join(", ")}.`}
                        className="h-auto w-full"
                    >
                        {data.probs.map((p, i) => {
                            const y = 26 + i * 62;
                            const width = Math.max(2, p * 280);
                            const isTop = i === data.top;
                            return (
                                <g key={CLASSES[i]}>
                                    <text
                                        x={16}
                                        y={y + 24}
                                        fontSize="13"
                                        fontFamily="ui-monospace, monospace"
                                        fill={COLORS[i]}
                                    >
                                        {CLASSES[i]}
                                    </text>
                                    <rect
                                        x={58}
                                        y={y}
                                        width={280}
                                        height={34}
                                        rx={5}
                                        fill="#38332E"
                                        fillOpacity={0.5}
                                    />
                                    <rect
                                        x={58}
                                        y={y}
                                        width={width}
                                        height={34}
                                        rx={5}
                                        fill={COLORS[i]}
                                        fillOpacity={isTop ? 0.95 : 0.7}
                                    />
                                    <text
                                        x={58 + 280 + 12}
                                        y={y + 22}
                                        fontSize="12"
                                        fontFamily="ui-monospace, monospace"
                                        fill={isTop ? "#F2EEE8" : "#B8AFA4"}
                                        fontWeight={isTop ? 700 : 400}
                                    >
                                        {(p * 100).toFixed(1)}%
                                    </text>
                                </g>
                            );
                        })}
                    </svg>
</ZoomablePlotFrame>
                </div>
            </div>

            <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-4 py-3 text-sm leading-relaxed text-kb-muted">
                <p className="flex flex-wrap items-center gap-2">
                    <Tex
                        tex={`p_i = \\frac{e^{z_i / T}}{\\sum_{j=1}^{4} e^{z_j / T}}`}
                        className="text-kb-accent"
                    />
                    <span className="text-kb-muted/60">·</span>
                    <Tex
                        tex={`\\sum_i p_i = ${formatNumber(data.probs.reduce((a, b) => a + b, 0), 4)}`}
                    />
                </p>
                <p className="mt-1 text-xs">
                    Softmax is shift-invariant: adding the same constant to every logit leaves p unchanged. Dividing by T changes the effective scale of the logits.
                </p>
            </div>
        </div>
    );
}
