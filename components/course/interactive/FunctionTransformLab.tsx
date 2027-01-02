"use client";

import { useMemo, useState } from "react";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabButton, LabSlider } from "./LabBits";
import { GRAPH_COLORS, ZoomableGraph, type GraphPoint, type GraphSeries } from "./ZoomableGraph";

type BaseKey = "square" | "abs" | "sqrt" | "sigmoid";

const X_MIN = -4;
const X_MAX = 4;

const BASES: Record<
    BaseKey,
    {
        label: string;
        tex: string;
        fn: (x: number) => number | null;
        yDomain: [number, number];
    }
> = {
    square: { label: "x²", tex: "x^2", fn: (x) => x * x, yDomain: [-1, 12] },
    abs: { label: "|x|", tex: "|x|", fn: (x) => Math.abs(x), yDomain: [-0.5, 6] },
    sqrt: { label: "√x", tex: "\\sqrt{x}", fn: (x) => (x < 0 ? null : Math.sqrt(x)), yDomain: [-0.5, 3.5] },
    sigmoid: {
        label: "σ(x)",
        tex: "\\sigma(x)",
        fn: (x) => 1 / (1 + Math.exp(-x)),
        yDomain: [-0.35, 1.35],
    },
};

export function FunctionTransformLab() {
    const [baseKey, setBaseKey] = useState<BaseKey>("sigmoid");
    const [a, setA] = useState(1);
    const [b, setB] = useState(1);
    const [h, setH] = useState(0);
    const [k, setK] = useState(0);

    const base = BASES[baseKey];

    const { original, transformed } = useMemo(() => {
        const orig: Array<GraphPoint | null> = [];
        const trans: Array<GraphPoint | null> = [];
        const samples = 320;
        for (let i = 0; i <= samples; i++) {
            const xv = X_MIN + (i / samples) * (X_MAX - X_MIN);
            const yBase = base.fn(xv);
            orig.push(yBase !== null && Number.isFinite(yBase) ? [xv, yBase] : null);

            const yInner = base.fn(b * (xv - h));
            if (yInner !== null && Number.isFinite(yInner)) {
                const yv = a * yInner + k;
                trans.push(Number.isFinite(yv) ? [xv, yv] : null);
            } else {
                trans.push(null);
            }
        }
        return { original: orig, transformed: trans };
    }, [a, b, base, h, k]);

    const series: GraphSeries[] = [
        {
            id: "original",
            label: `original f(x) = ${base.label}`,
            color: GRAPH_COLORS.muted,
            points: original,
            width: 1.6,
            dashed: true,
        },
        {
            id: "transformed",
            label: "transformed a·f(b(x−h))+k",
            color: GRAPH_COLORS.ochre,
            points: transformed,
            width: 2.5,
        },
    ];

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                    {(Object.keys(BASES) as BaseKey[]).map((key) => (
                        <LabButton key={key} active={baseKey === key} onClick={() => setBaseKey(key)}>
                            {BASES[key].label}
                        </LabButton>
                    ))}
                </div>
                <div className="flex items-center gap-2 text-sm text-kb-muted">
                    <span>f(x) =</span>
                    <span className="flex items-center gap-1 font-kb-serif text-kb-fg">
                        <Tex tex="a" />
                        <Tex tex={base.tex} />
                        <Tex tex="\left(b(x-h)\right) + k" />
                    </span>
                </div>
            </div>

            <ZoomableGraph
                ariaLabel="Graph of the original function and the transformed function."
                series={series}
                xDomain={[X_MIN, X_MAX]}
                yDomain={base.yDomain}
                xLabel="x"
                yLabel="y"
                resetKey={baseKey}
                xTickFormat={(value) => formatNumber(value, 1)}
                yTickFormat={(value) => formatNumber(value, 2)}
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <LabSlider label="vertical stretch a" value={a} min={-2} max={2} step={0.1} onChange={setA} format={(v) => formatNumber(v, 1)} />
                <LabSlider label="horizontal scale b" value={b} min={0.5} max={2} step={0.1} onChange={setB} format={(v) => formatNumber(v, 1)} />
                <LabSlider label="horizontal shift h" value={h} min={-3} max={3} step={0.25} onChange={setH} format={(v) => formatNumber(v, 2)} />
                <LabSlider label="vertical shift k" value={k} min={-3} max={3} step={0.25} onChange={setK} format={(v) => formatNumber(v, 2)} />
            </div>

            <p className="font-kb-mono text-[10px] text-kb-muted/65">
                Each base function uses a y-domain fitted to its range instead of forcing equal Ox/Oy scaling; zoom each axis independently with X±, Y± or Shift/Alt + scroll.
            </p>
        </div>
    );
}
