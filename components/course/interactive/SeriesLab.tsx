"use client";

import { useMemo, useState } from "react";
import { Math as Tex } from "@/components/math/Math";
import { formatNumber, LabSlider } from "./LabBits";
import {
    GRAPH_COLORS,
    ZoomableGraph,
    type GraphMarker,
    type GraphPoint,
    type GraphSeries,
} from "./ZoomableGraph";

export function SeriesLab() {
    const [r, setR] = useState(0.5);
    const [n, setN] = useState(10);

    const data = useMemo(() => {
        const values: number[] = [];
        let sum = 0;
        for (let k = 0; k <= n; k++) {
            sum += Math.pow(r, k);
            values.push(sum);
        }
        return values;
    }, [r, n]);

    const converges = Math.abs(r) < 1;
    const limit = converges ? 1 / (1 - r) : null;
    const last = data[data.length - 1];

    const candidates = [...data, ...(limit !== null ? [limit] : [])];
    let min = Math.min(...candidates, 0);
    let max = Math.max(...candidates, 0);
    if (max - min < 1) {
        max += 0.5;
        min -= 0.5;
    }
    const pad = (max - min) * 0.12;
    min -= pad;
    max += pad;

    const xMax = Math.max(1, n);
    const points: Array<GraphPoint | null> = data.map((v, k) =>
        Number.isFinite(v) ? [k, v] : null,
    );

    const series: GraphSeries[] = [
        {
            id: "partial-sums",
            label: "partial sums S_k",
            color: GRAPH_COLORS.ochre,
            points,
            width: 2,
        },
    ];

    if (limit !== null && Number.isFinite(limit)) {
        series.push({
            id: "limit",
            label: `limit L = ${formatNumber(limit, 3)}`,
            color: GRAPH_COLORS.sage,
            points: [
                [0, limit],
                [xMax, limit],
            ],
            dashed: true,
            width: 1.4,
        });
    }

    const markers: GraphMarker[] =
        Number.isFinite(last) && Number.isFinite(n)
            ? [
                  {
                      id: "last-partial-sum",
                      x: n,
                      y: last,
                      color: GRAPH_COLORS.paper,
                      size: 4.5,
                      tooltip: `S_${n} = ${formatNumber(last, 4)}`,
                  },
              ]
            : [];

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-kb-serif text-sm text-kb-fg">
                    <Tex tex="S_N = \sum_{k=0}^{N} r^k" />
                    <span className="text-kb-muted">with</span>
                    <Tex tex="r =" className="text-kb-accent" />
                    <span className="font-kb-mono text-xs text-kb-accent">
                        {formatNumber(r, 2)}
                    </span>
                </div>
                <div className="rounded-md border border-kb-border bg-kb-surface-2/60 px-3 py-1.5 font-kb-mono text-xs">
                    {converges ? (
                        <span className="text-kb-success">
                            converges → {formatNumber(limit ?? 0, 4)}
                        </span>
                    ) : (
                        <span className="text-kb-danger">diverges (|r| ≥ 1)</span>
                    )}
                </div>
            </div>

            <ZoomableGraph
                ariaLabel={`Partial sums of the geometric series with ratio ${r.toFixed(2)} up to N=${n}.`}
                series={series}
                markers={markers}
                xDomain={[0, xMax]}
                yDomain={[min, max]}
                xLabel="k"
                yLabel="partial sum S_k"
                height={320}
                xTickCount={7}
                xTickFormat={(value) =>
                    Number.isInteger(value) ? String(value) : formatNumber(value, 1)
                }
                yTickFormat={(value) => formatNumber(value, 1)}
                formatX={(value) => formatNumber(value, 0)}
                formatY={(value) => formatNumber(value, 4)}
            />

            <div className="grid gap-4 sm:grid-cols-2">
                <LabSlider
                    label="ratio r"
                    value={r}
                    min={-1.2}
                    max={1.2}
                    step={0.02}
                    onChange={setR}
                    format={(v) => formatNumber(v, 2)}
                />
                <LabSlider
                    label="last index N"
                    value={n}
                    min={1}
                    max={30}
                    step={1}
                    onChange={(v) => setN(Math.round(v))}
                    format={(v) => v.toFixed(0)}
                />
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-3 py-2.5">
                    <p className="text-[11px] uppercase tracking-wider text-kb-muted">
                        partial sum S_N
                    </p>
                    <p className="mt-1 font-kb-mono text-kb-accent">
                        {formatNumber(last, 5)}
                    </p>
                </div>
                <div className="rounded-lg border border-kb-border bg-kb-surface-2/45 px-3 py-2.5">
                    <p className="text-[11px] uppercase tracking-wider text-kb-muted">
                        exact formula
                    </p>
                    <p className="mt-1 flex items-center gap-1 font-kb-serif text-kb-fg">
                        <Tex tex="\frac{1-r^{N+1}}{1-r}" />
                    </p>
                </div>
            </div>
        </div>
    );
}
