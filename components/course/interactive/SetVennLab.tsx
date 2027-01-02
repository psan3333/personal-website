"use client";

import { useState } from "react";
import { Math } from "@/components/math/Math";
import { LabButton } from "./LabBits";
import { ZoomablePlotFrame } from "./ZoomablePlotFrame";

type Operation = "union" | "intersection" | "diff" | "complement";

const A = [1, 2, 3, 4];
const B = [3, 4, 5, 6];
const U = [1, 2, 3, 4, 5, 6, 7];

const POSITIONS: Record<number, { x: number; y: number; region: string }> = {
    1: { x: 106, y: 148, region: "A" },
    2: { x: 138, y: 206, region: "A" },
    3: { x: 205, y: 162, region: "AB" },
    4: { x: 205, y: 204, region: "AB" },
    5: { x: 286, y: 150, region: "B" },
    6: { x: 268, y: 208, region: "B" },
    7: { x: 388, y: 128, region: "U" },
};

function computeResult(op: Operation): number[] {
    if (op === "union") return U.filter((x) => A.includes(x) || B.includes(x));
    if (op === "intersection") return U.filter((x) => A.includes(x) && B.includes(x));
    if (op === "diff") return U.filter((x) => A.includes(x) && !B.includes(x));
    return U.filter((x) => !A.includes(x));
}

const LABELS: Record<Operation, string> = {
    union: "A \\cup B",
    intersection: "A \\cap B",
    diff: "A \\setminus B",
    complement: "A^{c}",
};

export function SetVennLab() {
    const [op, setOp] = useState<Operation>("union");
    const result = computeResult(op);

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                    {(
                        [
                            ["union", "Union"],
                            ["intersection", "Intersection"],
                            ["diff", "A minus B"],
                            ["complement", "Complement of A"],
                        ] as [Operation, string][]
                    ).map(([key, label]) => (
                        <LabButton key={key} active={op === key} onClick={() => setOp(key)}>
                            {label}
                        </LabButton>
                    ))}
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <Math tex={LABELS[op]} className="text-kb-accent" />
                    <span className="text-kb-muted">=</span>
                    <span className="font-kb-mono text-xs text-kb-fg">
                        {"{"}
                        {result.join(", ")}
                        {"}"}
                    </span>
                </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                <ZoomablePlotFrame legend={[{ label: "set A", color: "#D6A756" }, { label: "set B", color: "#8AB4D9" }, { label: "result", color: "#8FB89A" }]}>
<svg
                    viewBox="0 0 460 270"
                    role="img"
                    aria-label={`Venn diagram of sets A = {1,2,3,4} and B = {3,4,5,6} inside the universe {1,2,3,4,5,6,7}. Highlighted elements are ${result.join(", ")}.`}
                    className="mx-auto h-auto w-full max-w-[520px]"
                >
                    <rect x="18" y="18" width="424" height="234" rx="12" fill="none" stroke="#38332E" strokeWidth={1.2} />
                    <text x="428" y="40" textAnchor="end" fontSize="11" fontFamily="ui-monospace, monospace" fill="#B8AFA4">
                        U
                    </text>
                    <circle cx="172" cy="158" r="94" fill="#D6A756" fillOpacity={0.055} stroke="#D6A756" strokeWidth={1.4} />
                    <circle cx="242" cy="158" r="94" fill="#8AB4D9" fillOpacity={0.055} stroke="#8AB4D9" strokeWidth={1.4} />
                    <text x="76" y="102" fontSize="14" fontFamily="Georgia, serif" fontStyle="italic" fill="#D6A756">
                        A
                    </text>
                    <text x="334" y="102" fontSize="14" fontFamily="Georgia, serif" fontStyle="italic" fill="#8AB4D9">
                        B
                    </text>

                    {U.map((value) => {
                        const pos = POSITIONS[value];
                        const selected = result.includes(value);
                        return (
                            <g key={value}>
                                {selected && (
                                    <circle cx={pos.x} cy={pos.y} r={16} fill="#8FB89A" opacity={0.92} />
                                )}
                                <text
                                    x={pos.x}
                                    y={pos.y + 4}
                                    textAnchor="middle"
                                    fontSize="12"
                                    fontFamily="ui-monospace, monospace"
                                    fill={selected ? "#1A1714" : "#B8AFA4"}
                                    fontWeight={selected ? 700 : 400}
                                >
                                    {value}
                                </text>
                            </g>
                        );
                    })}
                </svg>
</ZoomablePlotFrame>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 text-xs text-kb-muted">
                <p>Elements highlighted in sage belong to the result set.</p>
                <p>Element 7 lies outside both A and B, but inside the universe U.</p>
            </div>
        </div>
    );
}
