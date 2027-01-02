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

function solveLinearMatrix(A: number[][], b: number[]): number[] {
    const n = b.length;
    const M = A.map((row, i) => [...row, b[i]]);
    for (let col = 0; col < n; col++) {
        let pivot = col;
        for (let r = col + 1; r < n; r++) {
            if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
        }
        [M[col], M[pivot]] = [M[pivot], M[col]];
        const diagonal = M[col][col] || 1e-12;
        for (let r = col + 1; r < n; r++) {
            const factor = M[r][col] / diagonal;
            for (let c = col; c <= n; c++) M[r][c] -= factor * M[col][c];
        }
    }
    const x = new Array<number>(n).fill(0);
    for (let r = n - 1; r >= 0; r--) {
        let sum = M[r][n];
        for (let c = r + 1; c < n; c++) sum -= M[r][c] * x[c];
        x[r] = sum / (M[r][r] || 1e-12);
    }
    return x;
}

function seeded(seed: number): () => number {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function gaussianPair(rand: () => number): [number, number] {
    const u = Math.max(1e-9, rand());
    const v = rand();
    const r = Math.sqrt(-2 * Math.log(u));
    return [r * Math.cos(2 * Math.PI * v), r * Math.sin(2 * Math.PI * v)];
}

/* ------------------------------------------------- concentration bounds */

export function ConcentrationBoundsLab() {
    const [n, setN] = useState(30);
    const [delta, setDelta] = useState(0.25);
    const [dist, setDist] = useState<"bernoulli" | "gaussian">("bernoulli");

    const curves = useMemo(() => {
        const markov: GraphPoint[] = [];
        const chebyshev: GraphPoint[] = [];
        const hoeffding: GraphPoint[] = [];
        const gaussian: GraphPoint[] = [];
        for (let i = 1; i <= 60; i++) {
            const d = i / 100;
            const variance = dist === "bernoulli" ? 0.25 : 1;
            markov.push([d, Math.min(1, Math.sqrt(variance / n) / d)]);
            chebyshev.push([d, Math.min(1, variance / (n * d * d))]);
            hoeffding.push([d, Math.min(1, 2 * Math.exp(-2 * n * d * d))]);
            gaussian.push([d, Math.min(1, Math.exp(-n * d * d / (2 * variance)))]);
        }
        return { markov, chebyshev, hoeffding, gaussian };
    }, [n, dist]);

    const bound = (name: "markov" | "chebyshev" | "hoeffding" | "gaussian", d: number) => {
        const variance = dist === "bernoulli" ? 0.25 : 1;
        if (d <= 0) return 1;
        if (name === "markov") return Math.min(1, Math.sqrt(variance / n) / d);
        if (name === "chebyshev") return Math.min(1, variance / (n * d * d));
        if (name === "hoeffding") return Math.min(1, 2 * Math.exp(-2 * n * d * d));
        return Math.min(1, Math.exp(-n * d * d / (2 * variance)));
    };

    const series: GraphSeries[] = [
        { id: "markov", label: "Markov", color: GRAPH_COLORS.muted, points: curves.markov, width: 1.5 },
        { id: "cheb", label: "Chebyshev", color: GRAPH_COLORS.blue, points: curves.chebyshev, width: 2 },
        { id: "hoeff", label: "Hoeffding / Chernoff", color: GRAPH_COLORS.ochre, points: curves.hoeffding, width: 2.2 },
        { id: "gauss", label: "Sub-Gaussian", color: GRAPH_COLORS.sage, points: curves.gaussian, dashed: true, width: 1.8 },
    ];

    const markers: GraphMarker[] = [
        { id: "delta", x: delta, y: bound("hoeffding", delta), color: GRAPH_COLORS.paper, size: 5, label: "δ" },
    ];

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
                <LabSelect
                    label="Variable model"
                    value={dist}
                    options={[
                        { value: "bernoulli", label: "Bounded Bernoulli (var 1/4)" },
                        { value: "gaussian", label: "Standard Gaussian (var 1)" },
                    ]}
                    onChange={setDist}
                />
                <LabSlider label="samples n" value={n} min={2} max={200} step={1} format={(v) => String(Math.round(v))} onChange={setN} />
                <LabSlider label="deviation δ" value={delta} min={0.02} max={0.6} step={0.01} onChange={setDelta} />
            </div>

            <ZoomableGraph
                ariaLabel="Tail probability upper bounds as a function of deviation"
                series={series}
                markers={markers}
                xDomain={[0, 0.6]}
                yDomain={[0, 1]}
                xLabel="deviation δ"
                yLabel="tail bound"
                resetKey={`${dist}-${n}`}
            />

            <div className="grid gap-3 sm:grid-cols-4">
                <LabReadout label="Markov" value={formatNumber(bound("markov", delta), 4)} />
                <LabReadout label="Chebyshev" value={formatNumber(bound("chebyshev", delta), 4)} />
                <LabReadout label="Hoeffding" value={formatNumber(bound("hoeffding", delta), 4)} accent />
                <LabReadout label="Sub-Gaussian" value={formatNumber(bound("gaussian", delta), 4)} />
            </div>
            <p className="font-kb-mono text-[10px] text-kb-muted/65">
                Exponential bounds beat polynomial ones for small δ; all curves become trivial above 1 and clip there.
            </p>
        </div>
    );
}

/* --------------------------------------------------------- bias-variance */

const BV_X_TRAIN = Array.from({ length: 24 }, (_, i) => -1 + (2 * i) / 23);
const BV_X_TEST = Array.from({ length: 41 }, (_, i) => -1 + (2 * i) / 40);

function polyFeatures(xs: number[], degree: number): number[][] {
    return xs.map((x) => Array.from({ length: degree + 1 }, (_, j) => Math.pow(x, j)));
}

function biasVarianceAt(degree: number, lambda: number, sigma: number) {
    const xtr = polyFeatures(BV_X_TRAIN, degree);
    const xte = polyFeatures(BV_X_TEST, degree);
    const d = degree + 1;
    const fTrain = BV_X_TRAIN.map((x) => Math.sin(2 * x));
    const fTest = BV_X_TEST.map((x) => Math.sin(2 * x));
    const XtX = Array.from({ length: d }, () => new Array<number>(d).fill(0));
    for (let i = 0; i < xtr.length; i++) {
        for (let j = 0; j < d; j++) {
            for (let k = 0; k < d; k++) XtX[j][k] += xtr[i][j] * xtr[i][k];
        }
    }
    const XtXreg = XtX.map((row, i) => row.map((v, j) => v + (i === j ? lambda : 0)));
    const Xty = new Array<number>(d).fill(0);
    for (let i = 0; i < xtr.length; i++) {
        for (let j = 0; j < d; j++) Xty[j] += xtr[i][j] * fTrain[i];
    }
    const beta = solveLinearMatrix(XtXreg, Xty);
    const invColumns: number[][] = [];
    for (let j = 0; j < d; j++) {
        const e = new Array<number>(d).fill(0);
        e[j] = 1;
        invColumns.push(solveLinearMatrix(XtXreg, e));
    }
    let bias2 = 0;
    let variance = 0;
    for (let t = 0; t < xte.length; t++) {
        const x = xte[t];
        const pred = x.reduce((sum, v, j) => sum + v * beta[j], 0);
        bias2 += (pred - fTest[t]) ** 2;
        const v = x.map((_, j) => invColumns[j].reduce((sum, colVal, k) => sum + colVal * x[k], 0));
        let vXtv = 0;
        for (let j = 0; j < d; j++) {
            for (let k = 0; k < d; k++) vXtv += v[j] * XtX[j][k] * v[k];
        }
        variance += sigma * sigma * vXtv;
    }
    bias2 /= xte.length;
    variance /= xte.length;
    return { bias2, variance, noise: sigma * sigma, total: bias2 + variance + sigma * sigma };
}

export function BiasVarianceLab() {
    const [degree, setDegree] = useState(5);
    const [logLambda, setLogLambda] = useState(1);
    const [sigma, setSigma] = useState(0.35);

    const lambda = Math.pow(10, logLambda);
    const current = useMemo(() => biasVarianceAt(degree, lambda, sigma), [degree, lambda, sigma]);

    const curves = useMemo(() => {
        const bias: GraphPoint[] = [];
        const variance: GraphPoint[] = [];
        const total: GraphPoint[] = [];
        for (let i = -4; i <= 4; i += 0.25) {
            const res = biasVarianceAt(degree, Math.pow(10, i), sigma);
            bias.push([i, res.bias2]);
            variance.push([i, res.variance]);
            total.push([i, res.total]);
        }
        return { bias, variance, total };
    }, [degree, sigma]);

    const maxTotal = Math.max(
        ...curves.total.map((point) => point[1]),
        sigma * sigma,
        0.5,
    );

    const series: GraphSeries[] = [
        { id: "bias", label: "bias²", color: GRAPH_COLORS.blue, points: curves.bias, width: 2 },
        { id: "variance", label: "variance", color: GRAPH_COLORS.coral, points: curves.variance, width: 2 },
        { id: "noise", label: "irreducible noise σ²", color: GRAPH_COLORS.muted, points: [[-4, sigma * sigma], [4, sigma * sigma]], dashed: true, width: 1.5 },
        { id: "total", label: "test risk", color: GRAPH_COLORS.ochre, points: curves.total, width: 2.4 },
    ];

    const markers: GraphMarker[] = [
        { id: "current", x: logLambda, y: current.total, color: GRAPH_COLORS.paper, size: 5, label: "λ" },
    ];

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
                <LabSlider label="polynomial degree" value={degree} min={1} max={9} step={1} format={(v) => String(Math.round(v))} onChange={setDegree} />
                <LabSlider label="log₁₀ λ" value={logLambda} min={-4} max={4} step={0.1} onChange={setLogLambda} />
                <LabSlider label="noise σ" value={sigma} min={0} max={0.8} step={0.02} onChange={setSigma} />
            </div>

            <ZoomableGraph
                ariaLabel="Bias-variance decomposition of ridge regression test risk versus regularization strength"
                series={series}
                markers={markers}
                xDomain={[-4, 4]}
                yDomain={[0, maxTotal * 1.12]}
                xLabel="log₁₀ λ"
                yLabel="expected squared error"
                resetKey={`${degree}-${sigma}`}
                xTickFormat={(v) => formatNumber(v, 1)}
                yTickFormat={(v) => formatNumber(v, 2)}
            />

            <div className="grid gap-3 sm:grid-cols-4">
                <LabReadout label="bias²" value={formatNumber(current.bias2, 5)} />
                <LabReadout label="variance" value={formatNumber(current.variance, 5)} />
                <LabReadout label="noise" value={formatNumber(current.noise, 5)} />
                <LabReadout label="test risk" value={formatNumber(current.total, 5)} accent />
            </div>
            <p className="font-kb-mono text-[10px] text-kb-muted/65">
                Increase degree to raise variance and lower bias; slide λ right to trade both against shrinkage bias.
            </p>
        </div>
    );
}

/* --------------------------------------------------- optimizer compare */

type Trajectory = {
    name: string;
    color: string;
    losses: number[];
    diverged: boolean;
};

function runOptimizers(condition: number, lr: number, beta: number, steps: number): Trajectory[] {
    const kappa = condition;
    const start = [1.5, 1.0];
    const loss = (x: number, y: number) => 0.5 * (kappa * x * x + y * y);

    const gd = { x: start[0], y: start[1] };
    const mom = { x: start[0], y: start[1], vx: 0, vy: 0 };
    const nest = { x: start[0], y: start[1], vx: 0, vy: 0 };
    const adam = { x: start[0], y: start[1], mx: 0, my: 0, vx: 0, vy: 0 };

    const gdLosses: number[] = [loss(start[0], start[1])];
    const momLosses: number[] = [loss(start[0], start[1])];
    const nestLosses: number[] = [loss(start[0], start[1])];
    const adamLosses: number[] = [loss(start[0], start[1])];
    const clampLoss = (v: number) => (Number.isFinite(v) && v > 0 ? v : 1e12);

    for (let t = 1; t <= steps; t++) {
        // GD
        gd.x -= lr * kappa * gd.x;
        gd.y -= lr * gd.y;
        const gdL = clampLoss(loss(gd.x, gd.y));
        gdLosses.push(gdL);
        if (gdL >= 1e12) {
            gd.x = 1e6;
            gd.y = 1e6;
        }

        // Heavy ball
        mom.vx = beta * mom.vx + kappa * mom.x;
        mom.vy = beta * mom.vy + mom.y;
        mom.x -= lr * mom.vx;
        mom.y -= lr * mom.vy;
        const momL = clampLoss(loss(mom.x, mom.y));
        momLosses.push(momL);
        if (momL >= 1e12) {
            mom.x = 1e6;
            mom.y = 1e6;
        }

        // Nesterov lookahead (momentum buffer stores gradient sums)
        const lookX = nest.x - lr * beta * nest.vx;
        const lookY = nest.y - lr * beta * nest.vy;
        nest.vx = beta * nest.vx + kappa * lookX;
        nest.vy = beta * nest.vy + lookY;
        nest.x -= lr * nest.vx;
        nest.y -= lr * nest.vy;
        const nestL = clampLoss(loss(nest.x, nest.y));
        nestLosses.push(nestL);
        if (nestL >= 1e12) {
            nest.x = 1e6;
            nest.y = 1e6;
        }

        // Adam
        const gx = kappa * adam.x;
        const gy = adam.y;
        adam.mx = 0.9 * adam.mx + 0.1 * gx;
        adam.my = 0.9 * adam.my + 0.1 * gy;
        adam.vx = 0.999 * adam.vx + 0.001 * gx * gx;
        adam.vy = 0.999 * adam.vy + 0.001 * gy * gy;
        const mHatX = adam.mx / (1 - Math.pow(0.9, t));
        const mHatY = adam.my / (1 - Math.pow(0.9, t));
        const vHatX = adam.vx / (1 - Math.pow(0.999, t));
        const vHatY = adam.vy / (1 - Math.pow(0.999, t));
        adam.x -= lr * mHatX / (Math.sqrt(vHatX) + 1e-8);
        adam.y -= lr * mHatY / (Math.sqrt(vHatY) + 1e-8);
        const adamL = clampLoss(loss(adam.x, adam.y));
        adamLosses.push(adamL);
        if (adamL >= 1e12) {
            adam.x = 1e6;
            adam.y = 1e6;
        }
    }

    return [
        { name: "GD", color: GRAPH_COLORS.ochre, losses: gdLosses, diverged: gdLosses[gdLosses.length - 1] >= 1e12 },
        { name: "Heavy-ball", color: GRAPH_COLORS.sage, losses: momLosses, diverged: momLosses[momLosses.length - 1] >= 1e12 },
        { name: "Nesterov", color: GRAPH_COLORS.blue, losses: nestLosses, diverged: nestLosses[nestLosses.length - 1] >= 1e12 },
        { name: "Adam", color: GRAPH_COLORS.coral, losses: adamLosses, diverged: adamLosses[adamLosses.length - 1] >= 1e12 },
    ];
}

export function OptimizerCompareLab() {
    const [condition, setCondition] = useState(12);
    const [lr, setLr] = useState(0.05);
    const [beta, setBeta] = useState(0.85);
    const [steps, setSteps] = useState(60);

    const runs = useMemo(
        () => runOptimizers(condition, lr, beta, steps),
        [condition, lr, beta, steps],
    );

    const series: GraphSeries[] = runs.map((run) => ({
        id: run.name,
        label: run.diverged ? `${run.name} (diverged)` : run.name,
        color: run.color,
        points: run.losses.map((v, i) => [i, Math.max(-12, Math.min(12, Math.log10(v)))]),
        width: 2,
    }));

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-4">
                <LabSlider label="condition number κ" value={condition} min={1} max={50} step={1} format={(v) => String(Math.round(v))} onChange={setCondition} />
                <LabSlider label="learning rate η" value={lr} min={0.001} max={0.2} step={0.001} onChange={setLr} />
                <LabSlider label="momentum β" value={beta} min={0} max={0.98} step={0.02} onChange={setBeta} />
                <LabSlider label="iterations" value={steps} min={10} max={120} step={5} format={(v) => String(Math.round(v))} onChange={setSteps} />
            </div>

            <ZoomableGraph
                ariaLabel="Log loss trajectories of gradient descent, momentum, Nesterov and Adam on an ill-conditioned quadratic"
                series={series}
                xDomain={[0, steps]}
                yDomain={[-12, 3]}
                xLabel="iteration k"
                yLabel="log₁₀ loss"
                resetKey={`${condition}-${lr}-${beta}-${steps}`}
                xTickFormat={(v) => formatNumber(v, 0)}
                yTickFormat={(v) => formatNumber(v, 0)}
            />

            <div className="grid gap-3 sm:grid-cols-4">
                {runs.map((run) => (
                    <LabReadout
                        key={run.name}
                        label={run.name}
                        value={run.diverged ? "diverged" : formatNumber(run.losses[run.losses.length - 1], 6)}
                        accent={run.name === "GD"}
                    />
                ))}
            </div>
            <p className="font-kb-mono text-[10px] text-kb-muted/65">
                Try κ = 40 with η = 0.04: GD zig-zags while momentum smooths the fast direction. Increase η too far to see divergence.
            </p>
        </div>
    );
}

/* ----------------------------------------------------------- Brownian SDE */

export function BrownianSdeLab() {
    const [mode, setMode] = useState<"brownian" | "gbm" | "ou" | "markov">("brownian");
    const [steps, setSteps] = useState(120);
    const [mu, setMu] = useState(0.1);
    const [sigma, setSigma] = useState(0.35);
    const [uniform, setUniform] = useState(0.25);

    const model = useMemo(() => {
        const dt = 1 / steps;
        const series: GraphSeries[] = [];
        const rand = seeded(42);
        if (mode === "markov") {
            const p01 = 0.05 + uniform * 0.5;
            const p10 = 0.05 + (1 - uniform) * 0.5;
            const stationary = p10 / (p01 + p10);
            const fromState1: GraphPoint[] = [];
            const fromState2: GraphPoint[] = [];
            let p1 = 0;
            let p2 = 1;
            for (let i = 0; i <= steps; i++) {
                fromState1.push([i * 0.02, p1]);
                fromState2.push([i * 0.02, p2]);
                p1 = p1 * (1 - p01) + (1 - p1) * p10;
                p2 = p2 * (1 - p01) + (1 - p2) * p10;
            }
            series.push(
                { id: "from2", label: "start in state 2", color: GRAPH_COLORS.ochre, points: fromState2, width: 2.2 },
                { id: "from1", label: "start in state 1", color: GRAPH_COLORS.blue, points: fromState1, width: 2 },
                { id: "stat", label: `stationary ${formatNumber(stationary, 3)}`, color: GRAPH_COLORS.sage, points: [[0, stationary], [steps * 0.02, stationary]], dashed: true, width: 1.5 },
            );
            return { series, readout: stationary, secondary: p01, label: "stationary π₂" };
        }

        const pathCount = 4;
        const paths: number[][] = [];
        for (let p = 0; p < pathCount; p++) paths.push([mode === "gbm" ? 1 : 0]);
        for (let i = 1; i <= steps; i++) {
            for (let p = 0; p < pathCount; p++) {
                const z = gaussianPair(rand)[0];
                const prev = paths[p][i - 1];
                if (mode === "brownian") {
                    paths[p].push(prev + sigma * Math.sqrt(dt) * z);
                } else if (mode === "gbm") {
                    paths[p].push(prev * Math.exp((mu - 0.5 * sigma * sigma) * dt + sigma * Math.sqrt(dt) * z));
                } else {
                    paths[p].push(prev + (mu - prev) * dt + sigma * Math.sqrt(dt) * z);
                }
            }
        }
        paths.forEach((path, p) => {
            series.push({
                id: `path-${p}`,
                label: `sample path ${p + 1}`,
                color: [GRAPH_COLORS.ochre, GRAPH_COLORS.sage, GRAPH_COLORS.blue, GRAPH_COLORS.coral][p],
                points: path.map((v, i) => [i * dt, v]),
                width: 1.5,
            });
        });
        // Mean and ±2σ envelope
        const meanPath: GraphPoint[] = [];
        const upper: GraphPoint[] = [];
        const lower: GraphPoint[] = [];
        const start = mode === "gbm" ? 1 : 0;
        for (let i = 0; i <= steps; i++) {
            const t = i * dt;
            if (mode === "brownian") {
                const sd = sigma * Math.sqrt(t);
                meanPath.push([t, 0]);
                upper.push([t, 2 * sd]);
                lower.push([t, -2 * sd]);
            } else if (mode === "gbm") {
                const mean = Math.exp(mu * t);
                const factor = Math.exp(2 * mu * t) * (Math.exp(sigma * sigma * t) - 1);
                const sd = Math.sqrt(factor);
                meanPath.push([t, mean]);
                upper.push([t, mean + 2 * sd]);
                lower.push([t, Math.max(0, mean - 2 * sd)]);
            } else {
                const mean = mu + (start - mu) * Math.exp(-t);
                const sd = sigma * Math.sqrt((1 - Math.exp(-2 * t)) / 2);
                meanPath.push([t, mean]);
                upper.push([t, mean + 2 * sd]);
                lower.push([t, mean - 2 * sd]);
            }
        }
        series.push(
            { id: "mean", label: "mean path", color: GRAPH_COLORS.paper, points: meanPath, width: 2, dashed: true },
            { id: "upper", label: "+2σ envelope", color: GRAPH_COLORS.muted, points: upper, width: 1.2, dashed: true },
            { id: "lower", label: "−2σ envelope", color: GRAPH_COLORS.muted, points: lower, width: 1.2, dashed: true },
        );
        const finalPath = paths[0];
        let qv = 0;
        for (let i = 1; i < finalPath.length; i++) qv += (finalPath[i] - finalPath[i - 1]) ** 2;
        return {
            series,
            readout: finalPath[finalPath.length - 1],
            secondary: qv,
            label: "endpoint of path 1",
        };
    }, [mode, steps, mu, sigma, uniform]);

    const timeMax = mode === "markov" ? steps * 0.02 : 1;
    const yValues = model.series.flatMap((s) => s.points.filter((p): p is GraphPoint => p !== null).map((p) => p[1]));
    const yMin = Math.min(...yValues, 0);
    const yMax = Math.max(...yValues, 1);

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <LabSelect
                    label="Process"
                    value={mode}
                    options={[
                        { value: "brownian", label: "Brownian motion" },
                        { value: "gbm", label: "Geometric Brownian motion" },
                        { value: "ou", label: "Ornstein–Uhlenbeck" },
                        { value: "markov", label: "Two-state Markov chain" },
                    ]}
                    onChange={setMode}
                />
                <LabSlider label="time steps" value={steps} min={20} max={240} step={10} format={(v) => String(Math.round(v))} onChange={setSteps} />
                <LabSlider
                    label={mode === "markov" ? "transition skew" : mode === "ou" ? "OU level μ" : "drift μ"}
                    value={mode === "markov" ? uniform : mu}
                    min={mode === "markov" ? 0.05 : mode === "ou" ? 0.05 : -0.5}
                    max={mode === "markov" ? 0.95 : 0.8}
                    step={0.05}
                    onChange={mode === "markov" ? setUniform : setMu}
                />
                {mode !== "markov" && (
                    <LabSlider label="volatility σ" value={sigma} min={0.05} max={0.9} step={0.05} onChange={setSigma} />
                )}
            </div>

            <ZoomableGraph
                ariaLabel={`${mode} stochastic process simulation with sample paths and mean envelope`}
                series={model.series}
                xDomain={[0, timeMax]}
                yDomain={[yMin - 0.1 * (yMax - yMin || 1), yMax + 0.1 * (yMax - yMin || 1)]}
                xLabel="time t"
                yLabel="value"
                resetKey={`${mode}-${steps}-${sigma}`}
                xTickFormat={(v) => formatNumber(v, 2)}
                yTickFormat={(v) => formatNumber(v, 2)}
            />

            <div className="grid gap-3 sm:grid-cols-3">
                <LabReadout label={model.label} value={formatNumber(model.readout, 5)} accent />
                <LabReadout
                  label={mode === "markov" ? "p01" : mode === "brownian" ? "quadratic variation" : "final time"}
                  value={mode === "markov" ? formatNumber(model.secondary, 4) : mode === "brownian" ? formatNumber(model.secondary, 4) : formatNumber(timeMax, 2)}
                />
                <LabReadout label="paths / states" value={mode === "markov" ? "2 states" : "4 paths"} />
            </div>
            <p className="font-kb-mono text-[10px] text-kb-muted/65">
              Seeded paths are deterministic. In Brownian mode, quadratic variation stays near σ²T.
            </p>
        </div>
    );
}

/* --------------------------------------------------------- kernel / GP */

const GP_X = [-2.2, -1.5, -0.8, -0.1, 0.6, 1.3, 2.0];
const GP_Y = [0.6, 1.1, 0.2, -0.4, 0.35, 0.9, 0.1];

function rbf(a: number, b: number, ell: number): number {
    return Math.exp(-((a - b) ** 2) / (2 * ell * ell));
}

export function KernelGpLab() {
    const [ell, setEll] = useState(0.7);
    const [noise, setNoise] = useState(0.15);
    const [probeX, setProbeX] = useState(0.2);

    const model = useMemo(() => {
        const n = GP_X.length;
        const K = GP_X.map((x, i) => GP_X.map((xp, j) => rbf(x, xp, ell) + (i === j ? noise + 1e-6 : 0)));
        const alpha = solveLinearMatrix(K, GP_Y);
        const gridCount = 120;
        const xs = Array.from({ length: gridCount + 1 }, (_, i) => -2.8 + (5.6 * i) / gridCount);
        const mean: GraphPoint[] = [];
        const upper: GraphPoint[] = [];
        const lower: GraphPoint[] = [];
        let logLik = 0;
        for (let i = 0; i < n; i++) {
            logLik -= 0.5 * GP_Y[i] * alpha[i];
        }
        // log marginal likelihood (dropping constants): -0.5 yᵀK⁻¹y - 0.5 log|K|
        let logDet = 0;
        const L = Array.from({ length: n }, () => new Array<number>(n).fill(0));
        const A = GP_X.map((x, i) => GP_X.map((xp, j) => rbf(x, xp, ell) + (i === j ? noise + 1e-6 : 0)));
        for (let i = 0; i < n; i++) {
            for (let j = 0; j <= i; j++) {
                let sum = A[i][j];
                for (let k = 0; k < j; k++) sum -= L[i][k] * L[j][k];
                if (i === j) {
                    L[i][j] = Math.sqrt(Math.max(sum, 1e-12));
                    logDet += 2 * Math.log(L[i][j]);
                } else {
                    L[i][j] = sum / (L[j][j] || 1e-12);
                }
            }
        }
        logLik -= 0.5 * logDet;
        for (const x of xs) {
            const ks = GP_X.map((xi) => rbf(x, xi, ell));
            const mu = ks.reduce((sum, k, i) => sum + k * alpha[i], 0);
            const v = solveLinearMatrix(
                K,
                ks,
            );
            const kxx = 1;
            const variance = Math.max(1e-6, kxx - ks.reduce((sum, k, i) => sum + k * v[i], 0));
            const sd = Math.sqrt(variance);
            mean.push([x, mu]);
            upper.push([x, mu + 2 * sd]);
            lower.push([x, mu - 2 * sd]);
        }
        const probeKs = GP_X.map((xi) => rbf(probeX, xi, ell));
        const probeMean = probeKs.reduce((sum, k, i) => sum + k * alpha[i], 0);
        const probeCov = solveLinearMatrix(K, probeKs);
        const probeSd = Math.sqrt(Math.max(1e-6, 1 - probeKs.reduce((sum, k, i) => sum + k * probeCov[i], 0)));
        return { mean, upper, lower, logLik, probeMean, probeSd };
    }, [ell, noise, probeX]);

    const series: GraphSeries[] = [
        { id: "mean", label: "posterior mean", color: GRAPH_COLORS.ochre, points: model.mean, width: 2.4 },
        { id: "upper", label: "mean + 2σ", color: GRAPH_COLORS.sage, points: model.upper, width: 1.2, dashed: true },
        { id: "lower", label: "mean − 2σ", color: GRAPH_COLORS.sage, points: model.lower, width: 1.2, dashed: true },
        { id: "data", label: "training data", color: GRAPH_COLORS.paper, points: GP_X.map((x, i) => [x, GP_Y[i]]), kind: "scatter", width: 4 },
    ];

    const markers: GraphMarker[] = [
        ...GP_X.map((x, i) => ({ id: `d-${i}`, x, y: GP_Y[i], color: GRAPH_COLORS.paper, size: 4, hidden: true, label: "data", tooltip: `(${x.toFixed(1)}, ${GP_Y[i].toFixed(2)})` })),
        { id: "probe", x: probeX, y: model.probeMean, color: GRAPH_COLORS.coral, size: 5, label: "probe" },
    ];

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
                <LabSlider label="lengthscale ℓ" value={ell} min={0.2} max={2} step={0.05} onChange={setEll} />
                <LabSlider label="noise variance" value={noise} min={0.005} max={0.6} step={0.005} onChange={setNoise} />
                <LabSlider label="probe x" value={probeX} min={-2.7} max={2.7} step={0.05} onChange={setProbeX} />
            </div>

            <ZoomableGraph
                ariaLabel="Gaussian process posterior mean and credible band through seven training points"
                series={series}
                markers={markers}
                xDomain={[-2.8, 2.8]}
                yDomain={[-2.5, 3]}
                xLabel="x"
                yLabel="f(x)"
                resetKey={`${ell}-${noise}`}
                xTickFormat={(v) => formatNumber(v, 1)}
                yTickFormat={(v) => formatNumber(v, 1)}
            />

            <div className="grid gap-3 sm:grid-cols-4">
                <LabReadout label="posterior mean at probe" value={formatNumber(model.probeMean, 4)} accent />
                <LabReadout label="posterior σ at probe" value={formatNumber(model.probeSd, 4)} />
                <LabReadout label="log marginal likelihood" value={formatNumber(model.logLik, 3)} />
                <LabReadout label="kernel RBF" value="exp(−Δ²/2ℓ²)" />
            </div>
            <p className="font-kb-mono text-[10px] text-kb-muted/65">
                Small ℓ lets the mean wiggle between points; large ℓ underfits. Noise controls how closely the band narrows at data.
            </p>
        </div>
    );
}

/* ---------------------------------------------------------- DFT / aliasing */

export function DftAliasingLab() {
    const [mode, setMode] = useState<"alias" | "dft">("alias");
    const [freq, setFreq] = useState(2.3);
    const [sampling, setSampling] = useState(6);
    const [amplitude, setAmplitude] = useState(0.5);

    const aliasData = useMemo(() => {
        const continuous: GraphPoint[] = [];
        const alias: GraphPoint[] = [];
        const samples: GraphPoint[] = [];
        for (let i = 0; i <= 240; i++) {
            const t = (2 * i) / 240;
            continuous.push([t, Math.sin(2 * Math.PI * freq * t)]);
            const aliasFreq = Math.abs(freq - sampling * Math.round(freq / sampling));
            alias.push([t, Math.sin(2 * Math.PI * aliasFreq * t)]);
        }
        for (let j = 0; j <= Math.floor(2 * sampling); j++) {
            const ts = j / sampling;
            samples.push([ts, Math.sin(2 * Math.PI * freq * ts)]);
        }
        return { continuous, alias, samples, aliasFreq: Math.abs(freq - sampling * Math.round(freq / sampling)), nyquist: sampling / 2 };
    }, [freq, sampling]);

    const dftData = useMemo(() => {
        const n = 32;
        const t = Array.from({ length: n }, (_, i) => i / n);
        const signal = t.map((ti) => Math.sin(2 * Math.PI * freq * ti) + amplitude * Math.sin(2 * Math.PI * (3 * freq + 1) * ti));
        const mags: GraphPoint[] = [];
        for (let k = 0; k < n / 2; k++) {
            let re = 0;
            let im = 0;
            for (let i = 0; i < n; i++) {
                const angle = (-2 * Math.PI * k * i) / n;
                re += signal[i] * Math.cos(angle);
                im += signal[i] * Math.sin(angle);
            }
            mags.push([k, Math.hypot(re, im) / n]);
        }
        return mags;
    }, [freq, amplitude]);

    const aliasSeries: GraphSeries[] = [
        { id: "cont", label: `continuous sin(2π·${freq.toFixed(2)}t)`, color: GRAPH_COLORS.ochre, points: aliasData.continuous, width: 2 },
        { id: "alias", label: `alias sin(2π·${aliasData.aliasFreq.toFixed(2)}t)`, color: GRAPH_COLORS.coral, points: aliasData.alias, dashed: true, width: 1.8 },
        { id: "samples", label: "samples at f_s", color: GRAPH_COLORS.paper, points: aliasData.samples, kind: "scatter", width: 4 },
    ];

    const dftSeries: GraphSeries[] = [
        { id: "dft", label: "|DFT| / N", color: GRAPH_COLORS.ochre, points: dftData, width: 2.2 },
    ];
    const dominantBin =
        dftData.reduce(
            (best, point, index) => (point[1] > dftData[best][1] ? index : best),
            0,
        ) ?? 0;
    const dftMax = Math.max(...dftData.map((point) => point[1]), 0.2);

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
                <LabSelect
                    label="Mode"
                    value={mode}
                    options={[
                        { value: "alias", label: "Sampling and aliasing" },
                        { value: "dft", label: "DFT magnitude spectrum" },
                    ]}
                    onChange={setMode}
                />
                <LabSlider label="signal frequency f" value={freq} min={0.2} max={12} step={0.1} onChange={setFreq} />
                {mode === "alias" ? (
                    <LabSlider label="sampling rate f_s" value={sampling} min={1} max={20} step={0.5} onChange={setSampling} />
                ) : (
                    <LabSlider label="second tone amplitude" value={amplitude} min={0} max={1} step={0.05} onChange={setAmplitude} />
                )}
            </div>

            {mode === "alias" ? (
                <ZoomableGraph
                    ariaLabel="Continuous signal, its samples and the aliased frequency reconstruction"
                    series={aliasSeries}
                    xDomain={[0, 2]}
                    yDomain={[-1.4, 1.4]}
                    xLabel="time t"
                    yLabel="amplitude"
                    resetKey={`${freq}-${sampling}`}
                    xTickFormat={(v) => formatNumber(v, 2)}
                    yTickFormat={(v) => formatNumber(v, 2)}
                />
            ) : (
                <ZoomableGraph
                    ariaLabel="DFT magnitude spectrum of a two-tone signal"
                    series={dftSeries}
                    xDomain={[0, 16]}
                    yDomain={[0, dftMax * 1.15]}
                    xLabel="frequency bin k"
                    yLabel="|X_k| / N"
                    resetKey={`${freq}-${amplitude}`}
                    xTickFormat={(v) => formatNumber(v, 0)}
                    yTickFormat={(v) => formatNumber(v, 2)}
                />
            )}

            <div className="grid gap-3 sm:grid-cols-3">
                {mode === "alias" ? (
                    <>
                        <LabReadout label="Nyquist f_s/2" value={formatNumber(aliasData.nyquist, 2)} />
                        <LabReadout label="alias frequency" value={formatNumber(aliasData.aliasFreq, 3)} accent />
                        <LabReadout label="aliased?" value={aliasData.aliasFreq < freq - 1e-6 ? "yes" : "no"} />
                    </>
                ) : (
                    <>
                        <LabReadout label="sampling N" value="32" />
                        <LabReadout label="bin resolution" value="f_s / N" accent />
                        <LabReadout label="dominant bin" value={String(dominantBin)} />
                    </>
                )}
            </div>
        </div>
    );
}

/* --------------------------------------------------- variational / Euler */

export function VariationalEulerLab() {
    const [mode, setMode] = useState<"euler" | "elbo">("euler");
    const [amplitude, setAmplitude] = useState(0.8);
    const [m, setM] = useState(0.5);
    const [s, setS] = useState(0.7);

    const eulerData = useMemo(() => {
        // J(a) = 0.5 a^2 ∫ cos^2(πx) dx + ∫ 0.5*a^2 sin^2(πx) dx = 0.5*a^2*(0.5 + 0.5) = 0.5 a^2
        const curve: GraphPoint[] = [];
        for (let i = -30; i <= 30; i++) {
            const a = i / 10;
            curve.push([a, 0.5 * a * a]);
        }
        return { curve, current: 0.5 * amplitude * amplitude, stationary: 0 };
    }, [amplitude]);

    const elboData = useMemo(() => {
        const exactMean = 0.7;
        const exactSd = 0.35;
        const qCurve: GraphPoint[] = [];
        const pCurve: GraphPoint[] = [];
        for (let i = 0; i <= 120; i++) {
            const w = -2 + (5 * i) / 120;
            const q = Math.exp(-((w - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
            const p = Math.exp(-((w - exactMean) ** 2) / (2 * exactSd * exactSd)) / (exactSd * Math.sqrt(2 * Math.PI));
            qCurve.push([w, q]);
            pCurve.push([w, p]);
        }
        // KL(q||p) for Gaussians minus log evidence constant; use normalized ELBO proxy
        const kl =
            Math.log(exactSd / s) +
            (s * s + (m - exactMean) ** 2) / (2 * exactSd * exactSd) -
            0.5;
        const maxDensity = Math.max(
            ...qCurve.map((point) => point[1]),
            ...pCurve.map((point) => point[1]),
        );
        return { qCurve, pCurve, kl, maxDensity };
    }, [m, s]);

    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
                <LabSelect
                    label="Variational view"
                    value={mode}
                    options={[
                        { value: "euler", label: "Euler–Lagrange functional J(a)" },
                        { value: "elbo", label: "Gaussian variational family" },
                    ]}
                    onChange={setMode}
                />
                {mode === "euler" ? (
                    <LabSlider label="trial amplitude a" value={amplitude} min={-2} max={2} step={0.05} onChange={setAmplitude} />
                ) : (
                    <>
                        <LabSlider label="q mean m" value={m} min={-1} max={2} step={0.05} onChange={setM} />
                        <LabSlider label="q std s" value={s} min={0.1} max={1.5} step={0.05} onChange={setS} />
                    </>
                )}
            </div>

            {mode === "euler" ? (
                <ZoomableGraph
                    ariaLabel="Euler-Lagrange functional value as a function of trial amplitude"
                    series={[{ id: "j", label: "J(a) = ½a²", color: GRAPH_COLORS.ochre, points: eulerData.curve, width: 2.2 }]}
                    markers={[{ id: "current", x: amplitude, y: eulerData.current, color: GRAPH_COLORS.coral, size: 5, label: "a" }]}
                    xDomain={[-3, 3]}
                    yDomain={[0, 4.5]}
                    xLabel="amplitude a"
                    yLabel="functional J(a)"
                    resetKey="euler"
                />
            ) : (
                <ZoomableGraph
                    ariaLabel="Variational Gaussian q compared with exact posterior p"
                    series={[
                        { id: "p", label: "exact posterior p(w)", color: GRAPH_COLORS.sage, points: elboData.pCurve, width: 2.2 },
                        { id: "q", label: `variational q(w) ~ N(${m.toFixed(2)}, ${s.toFixed(2)}²)`, color: GRAPH_COLORS.ochre, points: elboData.qCurve, width: 2, dashed: true },
                    ]}
                    markers={[{ id: "mean", x: m, y: 0.01, color: GRAPH_COLORS.coral, size: 4, label: "E_q[w]" }]}
                    xDomain={[-2, 3]}
                    yDomain={[0, Math.max(1.3, elboData.maxDensity * 1.1)]}
                    xLabel="w"
                    yLabel="density"
                    resetKey="elbo"
                />
            )}

            <div className="grid gap-3 sm:grid-cols-3">
                {mode === "euler" ? (
                    <>
                        <LabReadout label="J(a)" value={formatNumber(eulerData.current, 4)} accent />
                        <LabReadout label="J'(a) = a" value={formatNumber(amplitude, 4)} />
                        <LabReadout label="stationary a*" value="0.0000" />
                    </>
                ) : (
                    <>
                        <LabReadout label="KL(q ‖ p)" value={formatNumber(elboData.kl, 4)} accent />
                        <LabReadout label="q mean / std" value={`${formatNumber(m, 2)} / ${formatNumber(s, 2)}`} />
                        <LabReadout label="exact mean / std" value="0.70 / 0.35" />
                    </>
                )}
            </div>
            <p className="font-kb-mono text-[10px] text-kb-muted/65">
                {mode === "euler"
                    ? "The stationary amplitude solves J'(a)=0; the curve is convex, so it is the global minimizer."
                    : "Minimizing KL(q‖p) makes q match both the posterior mean and its spread."}
            </p>
        </div>
    );
}
