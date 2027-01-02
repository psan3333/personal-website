"use client";

import { useState } from "react";
import { scaleLinear } from "d3";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

const x = scaleLinear().domain([-8, 8]).range([36, 604]);

export function AbsoluteValueLab() {
    const [a, setA] = useState(1);
    const [r, setR] = useState(2);

    const left = a - r;
    const right = a + r;
    const lo = -8;
    const hi = 8;
    const ticks = [-8, -6, -4, -2, 0, 2, 4, 6, 8];

    const clampedLeft = Math.max(lo, left);
    const clampedRight = Math.min(hi, right);

    return (
        <div className="grid gap-6 md:grid-cols-[1fr_1.4fr] md:items-center">
            <div className="space-y-4">
                <p className="text-sm leading-relaxed text-kb-muted">
                    The inequality{" "}
                    <Tex tex="|x - a| \le r" /> asks for every point within
                    distance <Tex tex="r" /> of <Tex tex="a" />. Drag the
                    controls to move the center and change the radius.
                </p>
                <LabSlider
                    label="Center a"
                    value={a}
                    min={-5}
                    max={5}
                    step={0.5}
                    onChange={setA}
                    format={(v) => formatNumber(v, 1)}
                />
                <LabSlider
                    label="Radius r"
                    value={r}
                    min={0}
                    max={5}
                    step={0.25}
                    onChange={setR}
                    format={(v) => formatNumber(v, 2)}
                />
            </div>

            <div className="rounded-xl border border-kb-border bg-kb-bg/55 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-kb-mono text-xs">
                    <span className="text-kb-muted">solution set</span>
                    <span className="text-kb-accent">
                        [{formatNumber(left, 2)}, {formatNumber(right, 2)}]
                    </span>
                </div>
                <ZoomablePlotFrame legend={[{ label: "center", color: "#B8AFA4" }, { label: "interval", color: "#D6A756" }, { label: "endpoints", color: "#8FB89A" }]}>
<svg
                    viewBox="0 0 640 110"
                    role="img"
                    aria-label={`Number line showing the interval from ${left.toFixed(2)} to ${right.toFixed(2)}.`}
                    className="h-auto w-full"
                >
                    <line x1={36} y1={58} x2={604} y2={58} stroke="#38332E" strokeWidth={1.5} />
                    {ticks.map((t) => (
                        <g key={t}>
                            <line
                                x1={x(t)}
                                y1={52}
                                x2={x(t)}
                                y2={64}
                                stroke="#B8AFA4"
                                strokeWidth={1}
                                opacity={0.65}
                            />
                            <text
                                x={x(t)}
                                y={86}
                                textAnchor="middle"
                                fontSize="10"
                                fontFamily="ui-monospace, monospace"
                                fill="#B8AFA4"
                            >
                                {t}
                            </text>
                        </g>
                    ))}

                    {clampedRight > clampedLeft && (
                        <rect
                            x={x(clampedLeft)}
                            y={48}
                            width={x(clampedRight) - x(clampedLeft)}
                            height={20}
                            rx={4}
                            fill="#D6A756"
                            opacity={0.22}
                        />
                    )}
                    <line
                        x1={x(clampedLeft)}
                        y1={42}
                        x2={x(clampedLeft)}
                        y2={74}
                        stroke="#8FB89A"
                        strokeWidth={2}
                    />
                    <line
                        x1={x(clampedRight)}
                        y1={42}
                        x2={x(clampedRight)}
                        y2={74}
                        stroke="#8FB89A"
                        strokeWidth={2}
                    />
                    <circle cx={x(Math.max(lo, Math.min(hi, a)))} cy={58} r={4.5} fill="#B8AFA4" />
                </svg>
</ZoomablePlotFrame>
                <p className="mt-2 text-center font-kb-mono text-xs text-kb-muted">
                    distance from x to {formatNumber(a, 1)} is at most {formatNumber(r, 2)}
                </p>
            </div>
        </div>
    );
}
