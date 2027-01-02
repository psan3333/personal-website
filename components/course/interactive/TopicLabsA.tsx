"use client";

import { useMemo, useState } from "react";
import { formatNumber, LabReadout, LabSelect, LabSlider } from "./LabBits";
import {
    GRAPH_COLORS,
    ZoomableGraph,
    type GraphMarker,
    type GraphPoint,
    type GraphSeries,
} from "./ZoomableGraph";

function grid<T>(rows: number, cols: number, fn: (r: number, c: number) => T): T[][] {
    return Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => fn(r, c)),
    );
}

/* ---------------------------------------------------------------- tensor */

const TENSOR_SHAPE = [2, 3, 3] as const;

function tensorAt(i: number, j: number, k: number): number {
    return Math.sin((i + 1) * 0.7) + (j + 1) * 1.4 - (k + 1) * 0.8 + i * j * 0.2;
}

export function TensorSlicesLab() {
    const [axis, setAxis] = useState<"0" | "1" | "2">("0");
    const [index, setIndex] = useState(0);
    const [preset, setPreset] = useState<"structured" | "outer">("structured");

    const valueAt = (i: number, j: number, k: number) =>
        preset === "outer" ? (i + 1) * (j + 1) * 0.5 - (k + 1) * 0.3 : tensorAt(i, j, k);

    const axisIndex = Number(axis);
    const shape = TENSOR_SHAPE[axisIndex];
    const safeIndex = Math.min(index, shape - 1);
    const rows = axisIndex === 0 ? TENSOR_SHAPE[1] : TENSOR_SHAPE[0];
    const cols = axisIndex === 2 ? TENSOR_SHAPE[1] : TENSOR_SHAPE[2];

    const values = useMemo(() => {
        return grid(rows, cols, (r, c) => {
            if (axisIndex === 0) return valueAt(safeIndex, r, c);
            if (axisIndex === 1) return valueAt(r, safeIndex, c);
            return valueAt(r, c, safeIndex);
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [axisIndex, safeIndex, preset]);

    const flat = values.flat();
    const min = Math.min(...flat);
    const max = Math.max(...flat);
    const norm = Math.sqrt(flat.reduce((sum, v) => sum + v * v, 0));
    const colorFor = (value: number) => {
        const t = (value - min) / (max - min || 1);
        return `color-mix(in srgb, ${GRAPH_COLORS.ochre} ${Math.round(18 + t * 72)}%, #23211f)`;
    };
    const textColorFor = (value: number) => {
        const t = (value - min) / (max - min || 1);
        return t > 0.55 ? "#1A1714" : "#F2EEE8";
    };

    const markers: GraphMarker[] = values.flatMap((row, r) =>
        row.map((value, c) => ({
            id: `cell-${r}-${c}`,
            x: c + 0.5,
            y: r + 0.5,
            hidden: true,
            label: `(${r + 1}, ${c + 1})`,
            tooltip: `value ${formatNumber(value, 3)}`,
        })),
    );

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
                <LabSelect
                    label="Unfolding preset"
                    value={preset}
                    options={[
                        { value: "structured", label: "Structured tensor" },
                        { value: "outer", label: "Rank-1-like tensor" },
                    ]}
                    onChange={setPreset}
                />
                <LabSelect
                    label="Slice axis"
                    value={axis}
                    options={[
                        { value: "0", label: "Axis 0 · i" },
                        { value: "1", label: "Axis 1 · j" },
                        { value: "2", label: "Axis 2 · k" },
                    ]}
                    onChange={(value) => {
                        setAxis(value);
                        setIndex(0);
                    }}
                />
                <LabSlider
                    label={`Slice index ${axisIndex === 0 ? "i" : axisIndex === 1 ? "j" : "k"}`}
                    value={safeIndex}
                    min={0}
                    max={shape - 1}
                    step={1}
                    format={(value) => String(Math.round(value))}
                    onChange={setIndex}
                />
            </div>

            <ZoomableGraph
                ariaLabel={`Tensor slice along axis ${axis} at index ${safeIndex}`}
                xDomain={[0, cols]}
                yDomain={[0, rows]}
                hideAxes
                renderMarkers={false}
                height={300}
                resetKey={`${axis}-${safeIndex}-${preset}`}
                markers={markers}
                legendItems={[
                    {
                        id: "low",
                        label: "low slice value (darker)",
                        color: `color-mix(in srgb, ${GRAPH_COLORS.ochre} 18%, #23211f)`,
                    },
                    { id: "high", label: "high slice value (brighter)", color: GRAPH_COLORS.ochre },
                ]}
                tooltip={({ x, y }) => {
                    const c = Math.floor(x);
                    const r = Math.floor(y);
                    if (r < 0 || c < 0 || r >= rows || c >= cols) return null;
                    const value = values[r][c];
                    const multi =
                        axisIndex === 0
                            ? `(${safeIndex + 1}, ${r + 1}, ${c + 1})`
                            : axisIndex === 1
                              ? `(${r + 1}, ${safeIndex + 1}, ${c + 1})`
                              : `(${r + 1}, ${c + 1}, ${safeIndex + 1})`;
                    return (
                        <div className="space-y-1 font-kb-mono text-[11px]">
                            <div className="text-kb-muted">entry {multi}</div>
                            <div className="text-kb-fg">value = {formatNumber(value, 4)}</div>
                            <div className="text-kb-muted/80">
                                normalized = {formatNumber((value - min) / (max - min || 1), 3)}
                            </div>
                        </div>
                    );
                }}
            >
                {({ xScale, yScale }) =>
                    values.map((row, r) =>
                        row.map((value, c) => (
                            <g key={`${r}-${c}`}>
                                <rect
                                    x={xScale(c) + 2}
                                    y={yScale(r + 1) + 2}
                                    width={Math.max(1, xScale(c + 1) - xScale(c) - 4)}
                                    height={Math.max(1, yScale(r) - yScale(r + 1) - 4)}
                                    rx={7}
                                    fill={colorFor(value)}
                                    stroke="#2c2925"
                                    strokeWidth={1}
                                />
                                <text
                                    x={(xScale(c) + xScale(c + 1)) / 2}
                                    y={(yScale(r) + yScale(r + 1)) / 2 + 4}
                                    textAnchor="middle"
                                    fontSize={12}
                                    fontFamily="ui-monospace, monospace"
                                    fill={textColorFor(value)}
                                    pointerEvents="none"
                                >
                                    {formatNumber(value, 2)}
                                </text>
                            </g>
                        )),
                    )
                }
            </ZoomableGraph>

            <div className="grid gap-3 sm:grid-cols-3">
                <LabReadout label="Tensor shape" value={`${TENSOR_SHAPE.join(" × ")}`} />
                <LabReadout
                    label="Slice shape"
                    value={`${rows} × ${cols}`}
                    accent
                />
                <LabReadout label="Slice Frobenius norm" value={formatNumber(norm, 3)} />
            </div>
            <p className="font-kb-mono text-[10px] text-kb-muted/65">
                Hover a cell for its multi-index · low values darker, high values brighter · zoom/pan enabled
            </p>
        </div>
    );
}

/* ----------------------------------------------------------- limit explorer */

export function LimitExplorerLab() {
    const [mode, setMode] = useState<"geometric" | "harmonic" | "euler" | "growth">(
        "geometric",
    );
    const [param, setParam] = useState(0.7);
    const [nMax, setNMax] = useState(40);

    const data = useMemo(() => {
        const points: GraphPoint[] = [];
        const points2: GraphPoint[] = [];
        let acc = 0;
        for (let n = 1; n <= nMax; n++) {
            if (mode === "geometric") {
                acc += Math.pow(param, n - 1);
                points.push([n, acc]);
                points2.push([n, 1 / (1 - param)]);
            } else if (mode === "harmonic") {
                acc += 1 / n;
                points.push([n, acc]);
                points2.push([n, Math.log(n) + 0.5772156649]);
            } else if (mode === "euler") {
                const value = Math.pow(1 + param / n, n);
                points.push([n, value]);
                points2.push([n, Math.exp(param)]);
            } else {
                points.push([n, Math.log10(Math.pow(n, 1 + Math.abs(param) * 2))]);
                points2.push([n, Math.log10(Math.pow(1.5 + Math.abs(param), n))]);
            }
        }
        return { points, points2 };
    }, [mode, param, nMax]);

    const last =
        mode === "growth"
            ? Math.pow(nMax, 1 + Math.abs(param) * 2)
            : (data.points[data.points.length - 1]?.[1] ?? 0);
    const limit =
        mode === "geometric" && Math.abs(param) < 1
            ? 1 / (1 - param)
            : mode === "euler"
              ? Math.exp(param)
              : null;

    const yMaxRaw = Math.max(
        ...data.points.map((p) => p[1]),
        ...data.points2.slice(-1).map((p) => p[1]),
    );
    const yMax = Number.isFinite(yMaxRaw) ? Math.max(2, yMaxRaw * 1.1) : 10;
    const yMin = Math.min(0, ...data.points.map((p) => p[1]));

    const series: GraphSeries[] = [
        {
            id: "sequence",
            label:
                mode === "harmonic"
                    ? "partial sum H_n"
                    : mode === "geometric"
                      ? "partial sum S_n"
                      : mode === "growth"
                        ? "polynomial n^(1+2s)"
                        : "sequence a_n",
            color: GRAPH_COLORS.ochre,
            points: data.points,
            width: 2.2,
        },
    ];
    if (mode === "geometric") {
        if (Math.abs(param) < 1) {
            const limitValue = 1 / (1 - param);
            series.push({
                id: "reference",
                label: "limit 1/(1−r)",
                color: GRAPH_COLORS.sage,
                points: [
                    [1, limitValue],
                    [nMax, limitValue],
                ],
                dashed: true,
                width: 1.6,
            });
        }
    } else if (mode === "harmonic") {
        series.push({
            id: "reference",
            label: "log n + γ reference",
            color: GRAPH_COLORS.sage,
            points: data.points2,
            dashed: true,
            width: 1.6,
        });
    } else if (mode === "euler") {
        const limitValue = Math.exp(param);
        series.push({
            id: "reference",
            label: "limit e^a",
            color: GRAPH_COLORS.sage,
            points: [
                [1, limitValue],
                [nMax, limitValue],
            ],
            dashed: true,
            width: 1.6,
        });
    } else {
        series.push({
            id: "exponential",
            label: "a^n comparison",
            color: GRAPH_COLORS.blue,
            points: data.points2,
            dashed: true,
            width: 1.6,
        });
    }

    const markers: GraphMarker[] = [
        { id: "last", x: nMax, y: last, color: GRAPH_COLORS.paper, size: 4, label: "N", hidden: true },
    ];

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
                <LabSelect
                    label="Exploration"
                    value={mode}
                    options={[
                        { value: "geometric", label: "Geometric partial sums" },
                        { value: "harmonic", label: "Harmonic H_n vs log n" },
                        { value: "euler", label: "(1 + a/n)^n → e^a" },
                        { value: "growth", label: "Polynomial vs exponential" },
                    ]}
                    onChange={(value) => {
                        setMode(value);
                        if (value === "geometric") setParam(0.7);
                        if (value === "euler") setParam(1);
                        if (value === "growth") setParam(0.5);
                        if (value === "harmonic") setParam(1);
                    }}
                />
                <LabSlider
                    label={mode === "geometric" ? "ratio r" : mode === "euler" ? "a" : "scale"}
                    value={param}
                    min={mode === "geometric" ? -1.2 : 0.1}
                    max={mode === "geometric" ? 1.2 : mode === "growth" ? 1.2 : 3}
                    step={0.05}
                    onChange={setParam}
                />
                <LabSlider
                    label="terms N"
                    value={nMax}
                    min={5}
                    max={120}
                    step={1}
                    format={(value) => String(Math.round(value))}
                    onChange={setNMax}
                />
            </div>

            <ZoomableGraph
                ariaLabel={`Limit explorer showing ${mode} behavior up to N=${nMax}`}
                series={series}
                markers={markers}
                xDomain={[1, nMax]}
                yDomain={[Math.min(-1, yMin), Math.min(yMax, 1e4)]}
                xLabel="n (terms)"
                yLabel={mode === "growth" ? "log₁₀ value" : "value"}
                resetKey={`${mode}-${nMax}`}
                formatX={(v) => formatNumber(v, 1)}
                formatY={(v) => formatNumber(v, 3)}
            />

            <div className="grid gap-3 sm:grid-cols-3">
                <LabReadout label="Value at N" value={formatNumber(last, 5)} accent />
                <LabReadout
                    label="Limiting value"
                    value={
                        limit !== null
                            ? formatNumber(limit, 5)
                            : mode === "harmonic"
                              ? "∞ (diverges)"
                              : mode === "growth"
                                ? "see curves"
                                : "diverges"
                    }
                />
                <LabReadout
                    label="Distance from limit"
                    value={
                        limit !== null
                            ? formatNumber(Math.abs(last - limit), 6)
                            : "n/a"
                    }
                />
            </div>
        </div>
    );
}

/* ---------------------------------------------------------------- taylor */

type TaylorFn = "sin" | "exp" | "log" | "geometric";

function taylorValue(fn: TaylorFn, x: number, degree: number, center: number): number {
    let sum = 0;
    let factorial = 1;
    for (let k = 0; k <= degree; k++) {
        if (k > 0) factorial *= k;
        const delta = x - center;
        if (fn === "sin") {
            const derivative =
                k % 4 === 0 ? Math.sin(center) : k % 4 === 1 ? Math.cos(center) : k % 4 === 2 ? -Math.sin(center) : -Math.cos(center);
            sum += (derivative * Math.pow(delta, k)) / factorial;
        } else if (fn === "exp") {
            sum += (Math.exp(center) * Math.pow(delta, k)) / factorial;
        } else if (fn === "log") {
            const coeff = (Math.pow(-1, k - 1) / k) * Math.pow(1 + center, -k);
            if (k === 0) sum += Math.log(1 + center);
            else sum += coeff * Math.pow(delta, k);
        } else {
            const r = 1 / (1 - center);
            if (k === 0) sum += r;
            else sum += Math.pow(r, k + 1) * Math.pow(delta, k);
        }
    }
    return sum;
}

function taylorTruth(fn: TaylorFn, x: number): number | null {
    if (fn === "sin") return Math.sin(x);
    if (fn === "exp") return Math.exp(x);
    if (fn === "log") return x > -1 ? Math.log(1 + x) : null;
    return Math.abs(x - 1) > 0.02 ? 1 / (1 - x) : null;
}

export function TaylorLab() {
    const [fn, setFn] = useState<TaylorFn>("sin");
    const [degree, setDegree] = useState(3);
    const [center, setCenter] = useState(0);
    const [probe, setProbe] = useState(0.8);

    const [xMin, xMax] =
        fn === "log"
            ? [-0.9, 2.5]
            : fn === "geometric"
              ? [-1.5, 0.9]
              : fn === "exp"
                ? [-2.5, 2.5]
                : [-3.2, 3.2];
    const yRange: [number, number] =
        fn === "exp"
            ? [-1, 14]
            : fn === "log"
              ? [-3, 2]
              : fn === "geometric"
                ? [-1, 12]
                : [-2.2, 2.2];

    const { target, approx, errorAtProbe, truthAtProbe, approxAtProbe } = useMemo(() => {
        const targetPoints: Array<GraphPoint | null> = [];
        const approxPoints: Array<GraphPoint | null> = [];
        const count = 220;
        for (let i = 0; i <= count; i++) {
            const x = xMin + ((xMax - xMin) * i) / count;
            const y = taylorTruth(fn, x);
            targetPoints.push(y !== null && Number.isFinite(y) && Math.abs(y) < 50 ? [x, y] : null);
            const t = taylorValue(fn, x, degree, center);
            approxPoints.push(Number.isFinite(t) && Math.abs(t) < 50 ? [x, t] : null);
        }
        const truthProbe = taylorTruth(fn, probe);
        const approxProbe = taylorValue(fn, probe, degree, center);
        return {
            target: targetPoints,
            approx: approxPoints,
            truthAtProbe: truthProbe,
            approxAtProbe: approxProbe,
            errorAtProbe: truthProbe !== null ? Math.abs(truthProbe - approxProbe) : NaN,
        };
    }, [fn, degree, center, probe, xMin, xMax]);

    const series: GraphSeries[] = [
        { id: "truth", label: `f(x) = ${fn === "log" ? "ln(1+x)" : fn === "geometric" ? "1/(1−x)" : `${fn}(x)`}`, color: GRAPH_COLORS.sage, points: target, width: 2.2 },
        { id: "taylor", label: `T_${degree}(x) at a = ${formatNumber(center, 2)}`, color: GRAPH_COLORS.ochre, points: approx, dashed: true, width: 2 },
    ];

    const markers: GraphMarker[] =
        truthAtProbe !== null && Number.isFinite(truthAtProbe)
            ? [
                  {
                      id: "probe-truth",
                      x: probe,
                      y: truthAtProbe,
                      color: GRAPH_COLORS.sage,
                      size: 4.5,
                      label: "f(x)",
                      labelDy: -10,
                  },
                  {
                      id: "probe-approx",
                      x: probe,
                      y: approxAtProbe,
                      color: GRAPH_COLORS.ochre,
                      size: 4.5,
                      label: "T_n(x)",
                      labelDy: 20,
                  },
              ]
            : [];

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <LabSelect
                    label="Function"
                    value={fn}
                    options={[
                        { value: "sin", label: "sin x" },
                        { value: "exp", label: "e^x" },
                        { value: "log", label: "ln(1+x)" },
                        { value: "geometric", label: "1/(1−x)" },
                    ]}
                    onChange={(value) => {
                        setFn(value);
                        setProbe(value === "log" ? 0.5 : value === "geometric" ? 0.4 : 0.8);
                        setCenter(value === "log" || value === "geometric" ? 0 : 0);
                    }}
                />
                <LabSlider label="degree n" value={degree} min={0} max={10} step={1} format={(v) => String(Math.round(v))} onChange={setDegree} />
                <LabSlider
                    label="center a"
                    value={center}
                    min={fn === "log" ? -0.5 : fn === "geometric" ? -0.6 : -1.5}
                    max={fn === "log" ? 0.5 : fn === "geometric" ? 0.5 : 1.5}
                    step={0.1}
                    onChange={setCenter}
                />
                <LabSlider
                    label="probe x"
                    value={probe}
                    min={xMin + 0.2}
                    max={xMax - 0.2}
                    step={0.05}
                    onChange={setProbe}
                />
            </div>

            <ZoomableGraph
                ariaLabel={`Taylor polynomial of degree ${degree} compared with ${fn}`}
                series={series}
                markers={markers}
                xDomain={[xMin, xMax]}
                yDomain={yRange}
                xLabel="x"
                yLabel="y"
                resetKey={`${fn}-${degree}-${center}`}
                xTickFormat={(v) => formatNumber(v, 2)}
                yTickFormat={(v) => formatNumber(v, 2)}
            />

            <div className="grid gap-3 sm:grid-cols-4">
                <LabReadout label="f(probe)" value={truthAtProbe !== null ? formatNumber(truthAtProbe, 5) : "undefined"} />
                <LabReadout label="T_n(probe)" value={formatNumber(approxAtProbe, 5)} accent />
                <LabReadout label="|f − T_n|" value={Number.isFinite(errorAtProbe) ? formatNumber(errorAtProbe, 6) : "undefined"} />
                <LabReadout
                    label="Radius hint"
                    value={fn === "geometric" ? "R = 1" : fn === "log" ? "R = 1" : "R = ∞"}
                />
            </div>
            <p className="font-kb-mono text-[10px] text-kb-muted/65">
                Increase n near a to watch local agreement become global; move a to see the expansion re-center.
            </p>
        </div>
    );
}

/* ------------------------------------------------------------ vector field */

type FieldPreset = "rotation" | "source" | "shear" | "saddle";

function vectorAt(preset: FieldPreset, x: number, y: number, strength: number): [number, number] {
    if (preset === "rotation") return [-strength * y, strength * x];
    if (preset === "source") return [strength * x, strength * y];
    if (preset === "shear") return [strength * y, 0];
    return [strength * x, -strength * y];
}

export function VectorFieldLab() {
    const [preset, setPreset] = useState<FieldPreset>("rotation");
    const [strength, setStrength] = useState(1);
    const [probeX, setProbeX] = useState(1.2);
    const [probeY, setProbeY] = useState(0.8);

    const arrows = useMemo(() => {
        const list: { x: number; y: number; u: number; v: number }[] = [];
        for (let x = -2.5; x <= 2.5; x += 0.5) {
            for (let y = -2.5; y <= 2.5; y += 0.5) {
                const [u, v] = vectorAt(preset, x, y, strength);
                if (Math.hypot(u, v) > 1e-6) list.push({ x, y, u, v });
            }
        }
        return list;
    }, [preset, strength]);

    const [pu, pv] = vectorAt(preset, probeX, probeY, strength);
    const div =
        preset === "source"
            ? 2 * strength
            : preset === "rotation"
              ? 0
              : preset === "shear"
                ? 0
                : 0;
    const curl =
        preset === "rotation"
            ? 2 * strength
            : preset === "shear"
              ? -strength
              : 0;

    const markers: GraphMarker[] = [
        { id: "probe", x: probeX, y: probeY, color: GRAPH_COLORS.coral, size: 5, label: "probe" },
    ];

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <LabSelect
                    label="Field preset"
                    value={preset}
                    options={[
                        { value: "rotation", label: "Rotation (−y, x)" },
                        { value: "source", label: "Source (x, y)" },
                        { value: "shear", label: "Shear (y, 0)" },
                        { value: "saddle", label: "Saddle (x, −y)" },
                    ]}
                    onChange={setPreset}
                />
                <LabSlider label="strength" value={strength} min={-2} max={2} step={0.1} onChange={setStrength} />
                <LabSlider label="probe x" value={probeX} min={-2.5} max={2.5} step={0.1} onChange={setProbeX} />
                <LabSlider label="probe y" value={probeY} min={-2.5} max={2.5} step={0.1} onChange={setProbeY} />
            </div>

            <ZoomableGraph
                ariaLabel={`Vector field ${preset} with probe at (${probeX.toFixed(2)}, ${probeY.toFixed(2)})`}
                xDomain={[-3, 3]}
                yDomain={[-3, 3]}
                xLabel="x"
                yLabel="y"
                markers={markers}
                legendItems={[
                    { id: "field", label: "vector field", color: GRAPH_COLORS.ochre },
                    { id: "probe", label: "probe point", color: GRAPH_COLORS.coral },
                ]}
                resetKey={`${preset}-${strength}`}
                tooltip={({ x, y }) => {
                    const [u, v] = vectorAt(preset, x, y, strength);
                    return (
                        <div className="space-y-1 font-kb-mono text-[11px]">
                            <div className="text-kb-muted">
                                ({formatNumber(x, 2)}, {formatNumber(y, 2)})
                            </div>
                            <div className="text-kb-fg">
                                F = ({formatNumber(u, 2)}, {formatNumber(v, 2)})
                            </div>
                            <div className="text-kb-muted">|F| = {formatNumber(Math.hypot(u, v), 3)}</div>
                        </div>
                    );
                }}
            >
                {({ toX, toY }) =>
                    arrows.map((arrow, i) => {
                        const length = Math.hypot(arrow.u, arrow.v);
                        const reach = 0.16 + 0.22 * Math.tanh(length);
                        const x1 = toX(arrow.x + (arrow.u / length) * reach);
                        const y1 = toY(arrow.y + (arrow.v / length) * reach);
                        return (
                            <g key={i}>
                                <line
                                    x1={toX(arrow.x)}
                                    y1={toY(arrow.y)}
                                    x2={x1}
                                    y2={y1}
                                    stroke={GRAPH_COLORS.ochre}
                                    strokeOpacity={0.55}
                                    strokeWidth={1.4}
                                />
                                <circle cx={x1} cy={y1} r={2} fill={GRAPH_COLORS.ochre} fillOpacity={0.75} />
                            </g>
                        );
                    })
                }
            </ZoomableGraph>

            <div className="grid gap-3 sm:grid-cols-4">
                <LabReadout label="F(probe)" value={`(${formatNumber(pu, 2)}, ${formatNumber(pv, 2)})`} accent />
                <LabReadout label="speed |F|" value={formatNumber(Math.hypot(pu, pv), 3)} />
                <LabReadout label="divergence" value={formatNumber(div, 2)} />
                <LabReadout label="curl" value={formatNumber(curl, 2)} />
            </div>
        </div>
    );
}

/* ------------------------------------------------------------ autodiff */

export function AutodiffGraphLab() {
    const [x, setX] = useState(0.8);
    const [y, setY] = useState(0.6);
    const [mode, setMode] = useState<"forward" | "backward">("forward");

    const f = (a: number, b: number) => Math.sin(a * b) + a * a * b;
    const p = x * y;
    const s = Math.sin(p);
    const q = x * x * y;
    const value = s + q;
    const dx = y * Math.cos(p) + 2 * x * y;
    const dy = x * Math.cos(p) + x * x;
    const h = 1e-5;
    const fdX = (f(x + h, y) - f(x - h, y)) / (2 * h);
    const fdY = (f(x, y + h) - f(x, y - h)) / (2 * h);

    const nodes = [
        { id: "x", x: 0.9, y: 2.7, label: "x", value: x, local: "input", adjoint: dx },
        { id: "y", x: 0.9, y: 1.4, label: "y", value: y, local: "input", adjoint: dy },
        { id: "p", x: 2.7, y: 2.5, label: "p = xy", value: p, local: `dp/dx=${y.toFixed(3)}, dp/dy=${x.toFixed(3)}`, adjoint: Math.cos(p) },
        { id: "sin", x: 4.5, y: 2.7, label: "sin(p)", value: s, local: `cos(p)=${Math.cos(p).toFixed(3)}`, adjoint: 1 },
        { id: "q", x: 2.7, y: 1.2, label: "q = x²y", value: q, local: "2xy, x²", adjoint: 1 },
        { id: "out", x: 6.2, y: 1.9, label: "f = sin(p)+q", value, local: "sum", adjoint: 1 },
    ];
    const nodeMap = Object.fromEntries(nodes.map((node) => [node.id, node]));

    const edges: [string, string][] = [
        ["x", "p"],
        ["y", "p"],
        ["p", "sin"],
        ["x", "q"],
        ["y", "q"],
        ["sin", "out"],
        ["q", "out"],
    ];
    const markers: GraphMarker[] = nodes.map((node) => ({
        id: node.id,
        x: node.x,
        y: node.y,
        hidden: true,
        label: node.label,
        tooltip: `${formatNumber(node.value, 4)} · ${node.local}`,
    }));

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
                <LabSlider label="x" value={x} min={-1.5} max={1.5} step={0.05} onChange={setX} />
                <LabSlider label="y" value={y} min={-1.5} max={1.5} step={0.05} onChange={setY} />
                <LabSelect
                    label="Pass to highlight"
                    value={mode}
                    options={[
                        { value: "forward", label: "Forward values" },
                        { value: "backward", label: "Backward adjoints" },
                    ]}
                    onChange={setMode}
                />
            </div>

            <ZoomableGraph
                ariaLabel="Computation graph for f(x,y)=sin(xy)+x^2 y with forward values and backward adjoints"
                xDomain={[0, 7]}
                yDomain={[0.5, 3.3]}
                hideAxes
                renderMarkers={false}
                height={300}
                resetKey={mode}
                markers={markers}
                legendItems={[
                    { id: "op", label: "operation node", color: GRAPH_COLORS.ochre },
                    { id: "input", label: "input node", color: GRAPH_COLORS.sage },
                    { id: "adj", label: "adjoint pass", color: GRAPH_COLORS.coral },
                ]}
                tooltip={({ x: hx, y: hy }) => {
                    let best = nodes[0];
                    let bestDist = Infinity;
                    for (const node of nodes) {
                        const d = Math.hypot(node.x - hx, node.y - hy);
                        if (d < bestDist) {
                            bestDist = d;
                            best = node;
                        }
                    }
                    if (bestDist > 0.9) return null;
                    return (
                        <div className="space-y-1 font-kb-mono text-[11px]">
                            <div className="text-kb-fg">{best.label}</div>
                            <div className="text-kb-accent">value = {formatNumber(best.value, 5)}</div>
                            <div className="text-kb-muted">{best.local}</div>
                            <div className="text-kb-muted">adjoint = {formatNumber(best.adjoint, 5)}</div>
                        </div>
                    );
                }}
            >
                {({ toX, toY }) => (
                    <g>
                        {edges.map(([from, to], i) => {
                            const a = nodeMap[from];
                            const b = nodeMap[to];
                            return (
                                <line
                                    key={i}
                                    x1={toX(a.x)}
                                    y1={toY(a.y)}
                                    x2={toX(b.x)}
                                    y2={toY(b.y)}
                                    stroke={mode === "forward" ? GRAPH_COLORS.ochre : GRAPH_COLORS.coral}
                                    strokeOpacity={0.45}
                                    strokeWidth={1.6}
                                    strokeDasharray={mode === "backward" ? "5 4" : undefined}
                                />
                            );
                        })}
                        {nodes.map((node) => (
                            <g key={node.id}>
                                <rect
                                    x={toX(node.x) - 42}
                                    y={toY(node.y) - 21}
                                    width={84}
                                    height={42}
                                    rx={10}
                                    fill="#1d1b19"
                                    stroke={node.id === "x" || node.id === "y" ? GRAPH_COLORS.sage : GRAPH_COLORS.ochre}
                                    strokeOpacity={0.75}
                                />
                                <text x={toX(node.x)} y={toY(node.y) - 4} textAnchor="middle" fontSize={10} fill="#F2EEE8" fontFamily="ui-monospace, monospace">
                                    {node.label}
                                </text>
                                <text x={toX(node.x)} y={toY(node.y) + 11} textAnchor="middle" fontSize={9} fill={mode === "forward" ? GRAPH_COLORS.ochre : GRAPH_COLORS.coral} fontFamily="ui-monospace, monospace">
                                    {mode === "forward"
                                        ? formatNumber(node.value, 3)
                                        : formatNumber(node.adjoint, 3)}
                                </text>
                            </g>
                        ))}
                    </g>
                )}
            </ZoomableGraph>

            <div className="grid gap-3 sm:grid-cols-4">
                <LabReadout label="f(x,y)" value={formatNumber(value, 5)} accent />
                <LabReadout label="∂f/∂x" value={formatNumber(dx, 5)} />
                <LabReadout label="∂f/∂y" value={formatNumber(dy, 5)} />
                <LabReadout
                    label="finite-diff error"
                    value={formatNumber(Math.max(Math.abs(dx - fdX), Math.abs(dy - fdY)), 7)}
                />
            </div>
        </div>
    );
}

/* -------------------------------------------------------- clt / convolution */

type CltDist = "uniform" | "bernoulli" | "exponential";

function baseDistribution(dist: CltDist): { xs: number[]; ps: number[] } {
    if (dist === "uniform") {
        const xs = Array.from({ length: 9 }, (_, i) => i / 8);
        return { xs, ps: xs.map(() => 1 / xs.length) };
    }
    if (dist === "bernoulli") return { xs: [0, 1], ps: [0.5, 0.5] };
    const xs = [0.25, 0.75, 1.25, 1.75, 2.25];
    const raw = [0.25, 0.45, 0.7, 0.95, 1.35];
    const total = raw.reduce((a, b) => a + b, 0);
    return { xs, ps: raw.map((v) => v / total) };
}

function convolve(a: { xs: number[]; ps: number[] }, b: { xs: number[]; ps: number[] }) {
    const map = new Map<number, number>();
    for (let i = 0; i < a.xs.length; i++) {
        for (let j = 0; j < b.xs.length; j++) {
            const key = Math.round((a.xs[i] + b.xs[j]) * 1e6) / 1e6;
            map.set(key, (map.get(key) ?? 0) + a.ps[i] * b.ps[j]);
        }
    }
    const xs = [...map.keys()].sort((u, v) => u - v);
    return { xs, ps: xs.map((x) => map.get(x) ?? 0) };
}

export function CltConvolutionLab() {
    const [dist, setDist] = useState<CltDist>("uniform");
    const [n, setN] = useState(4);

    const model = useMemo(() => {
        const base = baseDistribution(dist);
        const mean = base.xs.reduce((sum, x, i) => sum + x * base.ps[i], 0);
        const variance = base.xs.reduce((sum, x, i) => sum + (x - mean) ** 2 * base.ps[i], 0);
        let current = base;
        for (let i = 1; i < n; i++) current = convolve(current, base);
        const totalMean = mean * n;
        const totalSd = Math.sqrt(variance * n);
        const zSd = Math.sqrt(variance);
        const zValues = current.xs.map((x) => (x - totalMean) / (totalSd || 1));
        const ordered = [...zValues].sort((a, b) => a - b);
        let minSpacing = Infinity;
        for (let i = 1; i < ordered.length; i++) {
            const gap = ordered[i] - ordered[i - 1];
            if (gap > 1e-9) minSpacing = Math.min(minSpacing, gap);
        }
        if (!Number.isFinite(minSpacing)) minSpacing = (base.xs[1] ?? 1) - base.xs[0] || 1;
        const histogram: Array<GraphPoint | null> = current.xs.map((x, i) => [
            zValues[i],
            current.ps[i] / minSpacing,
        ]);
        const barWidth = Math.min(0.32, Math.max(0.035, minSpacing * 0.82));
        return { mean, variance, totalMean, totalSd, zSd, histogram, barWidth };
    }, [dist, n]);

    const normalPoints: GraphPoint[] = [];
    for (let z = -4; z <= 4.001; z += 0.12) {
        normalPoints.push([z, Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI)]);
    }

    const series: GraphSeries[] = [
        {
            id: "sum",
            label: `normalized sum of ${n} variables`,
            color: GRAPH_COLORS.ochre,
            points: model.histogram,
            kind: "bar",
            barWidth: model.barWidth,
        },
        {
            id: "normal",
            label: "standard normal density",
            color: GRAPH_COLORS.sage,
            points: normalPoints,
            width: 2,
            dashed: true,
        },
    ];

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
                <LabSelect
                    label="Parent distribution"
                    value={dist}
                    options={[
                        { value: "uniform", label: "Discrete uniform" },
                        { value: "bernoulli", label: "Bernoulli(1/2)" },
                        { value: "exponential", label: "Skewed discrete" },
                    ]}
                    onChange={setDist}
                />
                <LabSlider label="number of terms n" value={n} min={1} max={12} step={1} format={(v) => String(Math.round(v))} onChange={setN} />
            </div>

            <ZoomableGraph
                ariaLabel={`Distribution of a normalized sum of ${n} ${dist} variables versus standard normal`}
                series={series}
                xDomain={[-4, 4]}
                yDomain={[0, 0.9]}
                xLabel="z = (S_n − nμ) / (σ√n)"
                yLabel="density"
                resetKey={`${dist}-${n}`}
                showControls
            />

            <div className="grid gap-3 sm:grid-cols-3">
                <LabReadout label="parent mean μ" value={formatNumber(model.mean, 4)} />
                <LabReadout label="parent variance σ²" value={formatNumber(model.variance, 4)} />
                <LabReadout label="sum standard deviation √(nσ²)" value={formatNumber(model.totalSd, 4)} accent />
            </div>
            <p className="font-kb-mono text-[10px] text-kb-muted/65">
                Bars are exact convolution probabilities after standardization; the dashed curve is N(0,1).
            </p>
        </div>
    );
}

/* --------------------------------------------------------------- entropy */

export function EntropyExplorerLab() {
    const [q, setQ] = useState(0.35);
    const [p0, setP0] = useState(0.65);

    const binaryEntropy = (p: number) => {
        if (p <= 0 || p >= 1) return 0;
        return -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
    };
    const crossEntropy = (p: number, qq: number) => {
        const c = Math.min(1 - 1e-6, Math.max(1e-6, qq));
        const pp = Math.min(1 - 1e-9, Math.max(1e-9, p));
        return -(pp * Math.log2(c) + (1 - pp) * Math.log2(1 - c));
    };

    const curves = useMemo(() => {
        const h: GraphPoint[] = [];
        const ce: GraphPoint[] = [];
        const kl: GraphPoint[] = [];
        for (let i = 1; i < 100; i++) {
            const p = i / 100;
            const hp = binaryEntropy(p);
            const c = crossEntropy(p, q);
            h.push([p, hp]);
            ce.push([p, c]);
            kl.push([p, c - hp]);
        }
        return { h, ce, kl };
    }, [q]);

    const series: GraphSeries[] = [
        { id: "entropy", label: "H(p)", color: GRAPH_COLORS.sage, points: curves.h, width: 2.2 },
        { id: "cross", label: `H(p, q=${formatNumber(q, 2)})`, color: GRAPH_COLORS.ochre, points: curves.ce, width: 2 },
        { id: "kl", label: "KL(p ‖ q)", color: GRAPH_COLORS.coral, points: curves.kl, dashed: true, width: 1.8 },
    ];

    const markers: GraphMarker[] = [
        { id: "p", x: p0, y: crossEntropy(p0, q), color: GRAPH_COLORS.paper, size: 5, label: "current p" },
        { id: "q", x: q, y: crossEntropy(q, q), color: GRAPH_COLORS.sage, size: 5, label: "q" },
    ];

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
                <LabSlider label="true probability p" value={p0} min={0.01} max={0.99} step={0.01} onChange={setP0} />
                <LabSlider label="model probability q" value={q} min={0.01} max={0.99} step={0.01} onChange={setQ} />
            </div>

            <ZoomableGraph
                ariaLabel="Binary entropy, cross-entropy and KL divergence as functions of p"
                series={series}
                markers={markers}
                xDomain={[0, 1]}
                yDomain={[0, 7]}
                xLabel="p"
                yLabel="bits"
                resetKey={`${q}`}
                xTickFormat={(v) => formatNumber(v, 1)}
                yTickFormat={(v) => formatNumber(v, 1)}
            />

            <div className="grid gap-3 sm:grid-cols-4">
                <LabReadout label="H(p)" value={formatNumber(binaryEntropy(p0), 4)} />
                <LabReadout label="H(p, q)" value={formatNumber(crossEntropy(p0, q), 4)} accent />
                <LabReadout label="KL(p ‖ q)" value={formatNumber(crossEntropy(p0, q) - binaryEntropy(p0), 4)} />
                <LabReadout
                    label="JS(p, q)"
                    value={formatNumber(
                        0.5 * (crossEntropy(p0, (p0 + q) / 2) - binaryEntropy(p0)) +
                            0.5 * (crossEntropy(q, (p0 + q) / 2) - binaryEntropy(q)),
                        4,
                    )}
                />
            </div>
            <p className="font-kb-mono text-[10px] text-kb-muted/65">
                Cross-entropy touches entropy exactly when q = p; KL is always nonnegative and zero there.
            </p>
        </div>
    );
}
