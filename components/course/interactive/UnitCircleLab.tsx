"use client";

import { useState } from "react";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabButton, LabSlider } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

const cx = 180;
const cy = 180;
const R = 122;

export function UnitCircleLab() {
    const [degrees, setDegrees] = useState(45);
    const radians = (degrees * Math.PI) / 180;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    const px = cx + R * cos;
    const py = cy - R * sin;

    const arcRadius = 38;
    const largeArc = degrees > 180 ? 1 : 0;
    const arcX = cx + arcRadius * cos;
    const arcY = cy - arcRadius * Math.sin(degrees === 360 ? 360 * Math.PI / 180 : radians);

    return (
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-center">
            <div className="space-y-4">
                <p className="text-sm leading-relaxed text-kb-muted">
                    A point on the unit circle has coordinates{" "}
                    <Tex tex="(\cos\theta, \sin\theta)" />. The angle is measured
                    counterclockwise from the positive x-axis; <Tex tex="2\pi" />{" "}
                    radians is one full turn.
                </p>
                <LabSlider
                    label="angle θ"
                    value={degrees}
                    min={0}
                    max={360}
                    step={1}
                    onChange={setDegrees}
                    format={(v) => `${v.toFixed(0)}°`}
                />
                <div className="flex flex-wrap gap-2">
                    {[0, 30, 45, 60, 90, 180, 270].map((deg) => (
                        <LabButton
                            key={deg}
                            active={degrees === deg}
                            onClick={() => setDegrees(deg)}
                        >
                            {deg}°
                        </LabButton>
                    ))}
                </div>
                <dl className="grid grid-cols-2 gap-3 pt-1">
                    <div className="rounded-lg border border-kb-border bg-kb-surface-2/50 px-3 py-2.5">
                        <dt className="text-[11px] uppercase tracking-wider text-kb-muted">
                            radians
                        </dt>
                        <dd className="mt-1 font-kb-mono text-sm text-kb-fg">
                            {formatNumber(radians, 3)}
                        </dd>
                    </div>
                    <div className="rounded-lg border border-kb-border bg-kb-surface-2/50 px-3 py-2.5">
                        <dt className="text-[11px] uppercase tracking-wider text-kb-muted">
                            Euler form
                        </dt>
                        <dd className="mt-1 flex items-center gap-1 font-kb-serif text-sm text-kb-accent">
                            <Tex tex={`e^{i\\theta} = ${formatNumber(cos, 3)} ${sin >= 0 ? "+" : "−"} ${formatNumber(Math.abs(sin), 3)}i`} />
                        </dd>
                    </div>
                    <div className="rounded-lg border border-kb-border bg-kb-surface-2/50 px-3 py-2.5">
                        <dt className="text-[11px] uppercase tracking-wider text-kb-muted">
                            cos θ
                        </dt>
                        <dd className="mt-1 font-kb-mono text-sm text-kb-accent">
                            {formatNumber(cos, 3)}
                        </dd>
                    </div>
                    <div className="rounded-lg border border-kb-border bg-kb-surface-2/50 px-3 py-2.5">
                        <dt className="text-[11px] uppercase tracking-wider text-kb-muted">
                            sin θ
                        </dt>
                        <dd className="mt-1 font-kb-mono text-sm text-kb-accent">
                            {formatNumber(sin, 3)}
                        </dd>
                    </div>
                </dl>
            </div>

            <div className="rounded-xl border border-kb-border bg-kb-bg/55 p-3">
                <ZoomablePlotFrame legend={[{ label: "unit circle", color: "#B8AFA4" }, { label: "angle", color: "#D6A756" }, { label: "cos θ", color: "#8FB89A" }, { label: "sin θ", color: "#8AB4D9" }]}>
<svg
                    viewBox="0 0 360 360"
                    role="img"
                    aria-label={`Unit circle with an angle of ${degrees} degrees and coordinates cosine ${cos.toFixed(3)}, sine ${sin.toFixed(3)}.`}
                    className="mx-auto h-auto w-full max-w-[340px]"
                >
                    <line x1={30} y1={cy} x2={330} y2={cy} stroke="#38332E" strokeWidth={1.2} />
                    <line x1={cx} y1={30} x2={cx} y2={330} stroke="#38332E" strokeWidth={1.2} />
                    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#B8AFA4" strokeOpacity={0.5} strokeWidth={1.2} />
                    <circle cx={cx} cy={cy} r={3} fill="#B8AFA4" />

                    {/* Angle arc */}
                    {degrees > 0 && (degrees >= 360 ? (
                        <circle
                            cx={cx}
                            cy={cy}
                            r={arcRadius}
                            fill="none"
                            stroke="#D6A756"
                            strokeWidth={1.6}
                            opacity={0.85}
                        />
                    ) : (
                        <path
                            d={`M ${cx + arcRadius} ${cy} A ${arcRadius} ${arcRadius} 0 ${largeArc} 0 ${arcX} ${arcY}`}
                            fill="none"
                            stroke="#D6A756"
                            strokeWidth={1.6}
                            opacity={0.85}
                        />
                    ))}

                    {/* Radius and projections */}
                    <line x1={cx} y1={cy} x2={px} y2={py} stroke="#D6A756" strokeWidth={2} />
                    <line x1={px} y1={py} x2={px} y2={cy} stroke="#8FB89A" strokeWidth={1.2} strokeDasharray="4 4" />
                    <line x1={cx} y1={py} x2={px} y2={py} stroke="#8AB4D9" strokeWidth={1.2} strokeDasharray="4 4" />

                    <circle cx={px} cy={py} r={5} fill="#D6A756" />

                    <text x={px + (cos >= 0 ? 9 : -9)} y={py + (sin >= 0 ? -9 : 17)} textAnchor={cos >= 0 ? "start" : "end"} fontSize="11" fontFamily="ui-monospace, monospace" fill="#F2EEE8">
                        ({formatNumber(cos, 2)}, {formatNumber(sin, 2)})
                    </text>
                    <text x={(cx + R + 9)} y={cy + 4} fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                        1
                    </text>
                    <text x={cx - 14} y={cy - R - 5} fontSize="10" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                        1
                    </text>
                    <text x={px} y={cy + 18} textAnchor="middle" fontSize="10" fontFamily="ui-monospace, monospace" fill="#8FB89A">
                        cos θ
                    </text>
                    <text x={cx - 10} y={py + 3} textAnchor="end" fontSize="10" fontFamily="ui-monospace, monospace" fill="#8AB4D9">
                        sin θ
                    </text>
                </svg>
</ZoomablePlotFrame>
            </div>
        </div>
    );
}
