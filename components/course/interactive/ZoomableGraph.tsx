"use client";

import React, {
    useCallback,
    useEffect,
    useId,
    useMemo,
    useRef,
    useState,
} from "react";
import { line, scaleLinear } from "d3";
import type { ScaleLinear } from "d3";

export const GRAPH_COLORS = {
    ochre: "#D6A756",
    sage: "#8FB89A",
    blue: "#8AB4D9",
    coral: "#D48A6A",
    lilac: "#B49BC8",
    gold: "#D6C17A",
    paper: "#F2EEE8",
    muted: "#B8AFA4",
} as const;

export type GraphPoint = [number, number];

export type GraphSeries = {
    id: string;
    label: string;
    color?: string;
    points: Array<GraphPoint | null>;
    kind?: "line" | "bar" | "scatter";
    dashed?: boolean;
    width?: number;
    barWidth?: number;
    hideLegend?: boolean;
};

export type GraphMarker = {
    id: string;
    x: number;
    y: number;
    label?: string;
    color?: string;
    shape?: "circle" | "square" | "diamond";
    size?: number;
    hidden?: boolean;
    tooltip?: string;
    labelDx?: number;
    labelDy?: number;
};

export type GraphLegendItem = {
    id: string;
    label: string;
    color: string;
    dashed?: boolean;
};

export type GraphPlotBox = {
    left: number;
    right: number;
    top: number;
    bottom: number;
    width: number;
    height: number;
};

export type GraphContext = {
    xScale: ScaleLinear<number, number>;
    yScale: ScaleLinear<number, number>;
    xDomain: [number, number];
    yDomain: [number, number];
    W: number;
    H: number;
    plot: GraphPlotBox;
    toX: (value: number) => number;
    toY: (value: number) => number;
};

export type GraphTooltipValues = {
    series: GraphSeries;
    y: number;
};

export type GraphTooltipInfo = {
    x: number;
    y: number;
    values: GraphTooltipValues[];
    marker?: GraphMarker;
};

export type ZoomableGraphProps = {
    ariaLabel: string;
    series?: GraphSeries[];
    xDomain: [number, number];
    yDomain: [number, number];
    xLabel?: string;
    yLabel?: string;
    markers?: GraphMarker[];
    legendItems?: GraphLegendItem[];
    hideAxes?: boolean;
    hideLegend?: boolean;
    renderMarkers?: boolean;
    children?: (ctx: GraphContext) => React.ReactNode;
    tooltip?: (info: GraphTooltipInfo) => React.ReactNode;
    xTickCount?: number;
    yTickCount?: number;
    xTickFormat?: (value: number) => string;
    yTickFormat?: (value: number) => string;
    formatX?: (value: number) => string;
    formatY?: (value: number) => string;
    height?: number;
    resetKey?: string | number;
    showControls?: boolean;
    className?: string;
};

type ViewDomain = { x0: number; x1: number; y0: number; y1: number };

const MARGIN = { left: 56, right: 20, top: 20, bottom: 42 };
const DIAGRAM_MARGIN = { left: 8, right: 8, top: 8, bottom: 8 };
const MIN_ZOOM = 0.01;
const MAX_ZOOM = 20;
const EMPTY_HIDDEN = new Set<string>();

function clamp(value: number, lo: number, hi: number) {
    return Math.min(hi, Math.max(lo, value));
}

function niceNumber(value: number, digits = 3): string {
    if (!Number.isFinite(value)) return value > 0 ? "∞" : "−∞";
    if (Math.abs(value) < 1e-12) return "0";
    const abs = Math.abs(value);
    let text: string;
    if (abs >= 10000 || abs < 0.001) {
        text = value.toExponential(Math.min(2, digits)).replace("e+", "e");
    } else {
        const rounded = Number(value.toPrecision(digits));
        text = rounded.toString();
        if (text.includes("e")) {
            text = rounded.toFixed(0);
        } else if (text.includes(".")) {
            text = text.replace(/\.?0+$/, "");
        }
    }
    return text.replace("-", "−");
}

function zoomAxis(
    lo: number,
    hi: number,
    baseLo: number,
    baseHi: number,
    factor: number,
    anchor: number,
): [number, number] {
    const baseSpan = baseHi - baseLo || 1;
    const span = hi - lo || baseSpan;
    const nextSpan = clamp(span * factor, baseSpan * MIN_ZOOM, baseSpan * MAX_ZOOM);
    const t = clamp((anchor - lo) / span, 0, 1);
    let nextLo = anchor - t * nextSpan;
    let nextHi = nextLo + nextSpan;
    const minEdge = baseLo - baseSpan;
    const maxEdge = baseHi + baseSpan;
    if (nextLo < minEdge) {
        nextLo = minEdge;
        nextHi = nextLo + nextSpan;
    }
    if (nextHi > maxEdge) {
        nextHi = maxEdge;
        nextLo = nextHi - nextSpan;
    }
    return [nextLo, nextHi];
}

function constrainAxis(
    lo: number,
    hi: number,
    baseLo: number,
    baseHi: number,
): [number, number] {
    const center = (lo + hi) / 2;
    const nextCenter = clamp(center, baseLo, baseHi);
    const shift = nextCenter - center;
    return [lo + shift, hi + shift];
}

function interpolateSeries(series: GraphSeries, x: number): number | null {
    const points = series.points.filter(
        (point): point is GraphPoint =>
            point !== null && Number.isFinite(point[0]) && Number.isFinite(point[1]),
    );
    if (points.length === 0) return null;

    if (series.kind === "bar") {
        let best = points[0];
        for (const point of points) {
            if (Math.abs(point[0] - x) < Math.abs(best[0] - x)) best = point;
        }
        return best[1];
    }

    if (series.kind === "scatter") {
        let best = points[0];
        for (const point of points) {
            if (Math.abs(point[0] - x) < Math.abs(best[0] - x)) best = point;
        }
        return best[1];
    }

    const sorted = [...points].sort((a, b) => a[0] - b[0]);
    if (x <= sorted[0][0]) return x < sorted[0][0] - 1e-9 ? null : sorted[0][1];
    if (x >= sorted[sorted.length - 1][0]) {
        return x > sorted[sorted.length - 1][0] + 1e-9
            ? null
            : sorted[sorted.length - 1][1];
    }
    for (let i = 0; i < sorted.length - 1; i++) {
        const [x0, y0] = sorted[i];
        const [x1, y1] = sorted[i + 1];
        if (x >= x0 && x <= x1) {
            if (x1 === x0) return y0;
            const t = (x - x0) / (x1 - x0);
            return y0 + t * (y1 - y0);
        }
    }
    return null;
}

function splitSegments(points: Array<GraphPoint | null>): GraphPoint[][] {
    const segments: GraphPoint[][] = [];
    let current: GraphPoint[] = [];
    for (const point of points) {
        if (
            point &&
            Number.isFinite(point[0]) &&
            Number.isFinite(point[1])
        ) {
            current.push(point);
        } else if (current.length > 0) {
            segments.push(current);
            current = [];
        }
    }
    if (current.length > 0) segments.push(current);
    return segments;
}

function markerPath(
    shape: GraphMarker["shape"],
    size: number,
): string | null {
    if (shape === "diamond") {
        return `M0,${-size} L${size},0 L0,${size} L${-size},0 Z`;
    }
    if (shape === "square") {
        return `M${-size},${-size} H${size} V${size} H${-size} Z`;
    }
    return null;
}

export function ZoomableGraph({
    ariaLabel,
    series = [],
    xDomain,
    yDomain,
    xLabel,
    yLabel,
    markers = [],
    legendItems,
    hideAxes = false,
    hideLegend = false,
    renderMarkers = true,
    children,
    tooltip,
    xTickCount = 7,
    yTickCount = 6,
    xTickFormat,
    yTickFormat,
    formatX,
    formatY,
    height = 340,
    resetKey,
    showControls = true,
    className,
}: ZoomableGraphProps) {
    const W = 660;
    const H = height;
    const plot: GraphPlotBox = useMemo(() => {
        const setup = hideAxes ? DIAGRAM_MARGIN : MARGIN;
        return {
            ...setup,
            width: W - setup.left - setup.right,
            height: H - setup.top - setup.bottom,
        };
    }, [hideAxes, H]);

    const [xMin, xMax] = xDomain;
    const [yMin, yMax] = yDomain;
    const base = useMemo(
        () => ({ x0: xMin, x1: xMax, y0: yMin, y1: yMax }),
        [xMin, xMax, yMin, yMax],
    );
    const resetId = `${resetKey ?? ""}|${xMin}|${xMax}|${yMin}|${yMax}`;
    const [state, setState] = useState<{
        key: string;
        view: ViewDomain;
        hidden: Set<string>;
    }>(() => ({ key: resetId, view: base, hidden: new Set() }));
    const [hover, setHover] = useState<{
        px: number;
        py: number;
        x: number;
        y: number;
    } | null>(null);
    const [dragging, setDragging] = useState(false);

    const stale = state.key !== resetId;
    const view = stale ? base : state.view;
    const hidden = stale ? EMPTY_HIDDEN : state.hidden;

    const setView = useCallback(
        (updater: ViewDomain | ((current: ViewDomain) => ViewDomain)) => {
            setState((prev) => {
                const current =
                    prev.key === resetId
                        ? prev
                        : { key: resetId, view: base, hidden: new Set<string>() };
                const nextView =
                    typeof updater === "function" ? updater(current.view) : updater;
                const [x0, x1] = constrainAxis(
                    nextView.x0,
                    nextView.x1,
                    base.x0,
                    base.x1,
                );
                const [y0, y1] = constrainAxis(
                    nextView.y0,
                    nextView.y1,
                    base.y0,
                    base.y1,
                );
                return {
                    key: resetId,
                    view: { x0, x1, y0, y1 },
                    hidden: current.hidden,
                };
            });
        },
        [resetId, base],
    );
    const setHidden = useCallback(
        (updater: Set<string> | ((current: Set<string>) => Set<string>)) => {
            setState((prev) => {
                const current =
                    prev.key === resetId
                        ? prev
                        : { key: resetId, view: base, hidden: new Set<string>() };
                const nextHidden =
                    typeof updater === "function" ? updater(current.hidden) : updater;
                return { key: resetId, view: current.view, hidden: nextHidden };
            });
        },
        [resetId, base],
    );

    const xScale = useMemo(
        () =>
            scaleLinear()
                .domain([view.x0, view.x1])
                .range([plot.left, W - plot.right]),
        [view.x0, view.x1, plot.left, plot.right],
    );
    const yScale = useMemo(
        () =>
            scaleLinear()
                .domain([view.y0, view.y1])
                .range([H - plot.bottom, plot.top]),
        [view.y0, view.y1, plot.top, plot.bottom, H],
    );

    const viewRef = useRef(view);
    const baseRef = useRef(base);
    const xScaleRef = useRef(xScale);
    const yScaleRef = useRef(yScale);
    const plotRef = useRef(plot);
    useEffect(() => {
        viewRef.current = view;
        baseRef.current = base;
        xScaleRef.current = xScale;
        yScaleRef.current = yScale;
        plotRef.current = plot;
    }, [view, base, xScale, yScale, plot]);

    const svgRef = useRef<SVGSVGElement>(null);
    const clipId = `kb-zg-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

    const applyZoom = useCallback(
        (target: "x" | "y" | "both", factor: number, anchorX?: number, anchorY?: number) => {
            setView((current) => {
                const b = baseRef.current;
                const cx = anchorX ?? (current.x0 + current.x1) / 2;
                const cy = anchorY ?? (current.y0 + current.y1) / 2;
                const next = { ...current };
                if (target === "x" || target === "both") {
                    const [nx0, nx1] = zoomAxis(current.x0, current.x1, b.x0, b.x1, factor, cx);
                    next.x0 = nx0;
                    next.x1 = nx1;
                }
                if (target === "y" || target === "both") {
                    const [ny0, ny1] = zoomAxis(current.y0, current.y1, b.y0, b.y1, factor, cy);
                    next.y0 = ny0;
                    next.y1 = ny1;
                }
                return next;
            });
        },
        [setView],
    );

    // Native non-passive wheel listener: capture deliberate zoom gestures
    // (Ctrl/⌘ + wheel or trackpad pinch) while letting ordinary wheel input
    // scroll the lesson page.
    useEffect(() => {
        const svg = svgRef.current;
        if (!svg) return;
        const onWheel = (event: WheelEvent) => {
            if (!event.ctrlKey && !event.metaKey) return;
            const rect = svg.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return;
            const px = ((event.clientX - rect.left) / rect.width) * W;
            const py = ((event.clientY - rect.top) / rect.height) * H;
            const p = plotRef.current;
            const overXAxis = px >= p.left && px <= W - p.right && py > H - p.bottom;
            const overYAxis = py >= p.top && py <= H - p.bottom && px < p.left;
            const inPlot =
                px >= p.left && px <= W - p.right && py >= p.top && py <= H - p.bottom;
            if (!inPlot && !overXAxis && !overYAxis) return;

            let target: "x" | "y" | "both" = "both";
            if (overXAxis || event.shiftKey) target = "x";
            else if (overYAxis || event.altKey) target = "y";

            event.preventDefault();
            const rawDelta = event.deltaMode === 1 ? event.deltaY * 33 : event.deltaY;
            const delta = clamp(rawDelta, -140, 140);
            const factor = Math.exp(delta * 0.0022);
            const anchorX = xScaleRef.current.invert(clamp(px, p.left, W - p.right));
            const anchorY = yScaleRef.current.invert(clamp(py, p.top, H - p.bottom));
            applyZoom(target, factor, anchorX, anchorY);
        };
        svg.addEventListener("wheel", onWheel, { passive: false });
        return () => svg.removeEventListener("wheel", onWheel);
    }, [W, H, applyZoom]);

    const visibleSeries = useMemo(
        () => series.filter((item) => !hidden.has(item.id)),
        [series, hidden],
    );

    const legend: GraphLegendItem[] = useMemo(() => {
        if (legendItems) return legendItems;
        const fromSeries = series
            .filter((item) => !item.hideLegend)
            .map((item) => ({
                id: item.id,
                label: item.label,
                color: item.color ?? GRAPH_COLORS.ochre,
                dashed: item.dashed,
            }));
        if (fromSeries.length > 0) return fromSeries;
        return markers
            .filter((marker) => !marker.hidden && marker.label)
            .map((marker) => ({
                id: marker.id,
                label: marker.label ?? marker.id,
                color: marker.color ?? GRAPH_COLORS.ochre,
            }));
    }, [legendItems, series, markers]);

    const xt = useMemo(() => xScale.ticks(xTickCount), [xScale, xTickCount]);
    const yt = useMemo(() => yScale.ticks(yTickCount), [yScale, yTickCount]);
    const fmtXAxis = xTickFormat ?? ((value: number) => niceNumber(value, 3));
    const fmtYAxis = yTickFormat ?? ((value: number) => niceNumber(value, 3));
    const fmtXValue = formatX ?? ((value: number) => niceNumber(value, 4));
    const fmtYValue = formatY ?? ((value: number) => niceNumber(value, 4));

    const hoverInfo: GraphTooltipInfo | null = useMemo(() => {
        if (!hover) return null;
        const values: GraphTooltipValues[] = [];
        for (const item of visibleSeries) {
            const y = interpolateSeries(item, hover.x);
            if (y !== null && Number.isFinite(y)) {
                if (item.kind === "scatter") {
                    const nearest = item.points.find((point) => {
                        if (!point || !Number.isFinite(point[0]) || !Number.isFinite(point[1])) {
                            return false;
                        }
                        return Math.abs(point[0] - hover.x) <= ((item.barWidth ?? (base.x1 - base.x0) / 20) || 0.05);
                    });
                    if (!nearest) continue;
                }
                values.push({ series: item, y });
            }
        }
        let nearestMarker: GraphMarker | undefined;
        let bestDistance = 18;
        for (const marker of markers) {
            if (marker.hidden) continue;
            const dx = xScale(marker.x) - hover.px;
            const dy = yScale(marker.y) - hover.py;
            const distance = Math.hypot(dx, dy);
            if (distance < bestDistance) {
                bestDistance = distance;
                nearestMarker = marker;
            }
        }
        return { x: hover.x, y: hover.y, values, marker: nearestMarker };
    }, [hover, visibleSeries, markers, xScale, yScale, base.x0, base.x1]);

    const pointerPosition = (event: React.PointerEvent<SVGSVGElement>) => {
        const svg = svgRef.current;
        if (!svg) return null;
        const rect = svg.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return null;
        return {
            px: ((event.clientX - rect.left) / rect.width) * W,
            py: ((event.clientY - rect.top) / rect.height) * H,
        };
    };

    const dragRef = useRef<{
        pointerId: number;
        startPx: number;
        startPy: number;
        startView: ViewDomain;
    } | null>(null);

    const handlePointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
        if (event.button !== 0) return;
        const position = pointerPosition(event);
        if (!position) return;
        const p = plot;
        if (
            position.px < p.left ||
            position.px > W - p.right ||
            position.py < p.top ||
            position.py > H - p.bottom
        ) {
            return;
        }
        event.currentTarget.setPointerCapture?.(event.pointerId);
        dragRef.current = {
            pointerId: event.pointerId,
            startPx: position.px,
            startPy: position.py,
            startView: viewRef.current,
        };
        setDragging(true);
    };

    const handlePointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
        const position = pointerPosition(event);
        if (!position) return;
        const drag = dragRef.current;
        if (drag && drag.pointerId === event.pointerId) {
            const p = plotRef.current;
            const dx = ((position.px - drag.startPx) / p.width) * (drag.startView.x1 - drag.startView.x0);
            const dy = ((position.py - drag.startPy) / p.height) * (drag.startView.y1 - drag.startView.y0);
            setView({
                x0: drag.startView.x0 - dx,
                x1: drag.startView.x1 - dx,
                y0: drag.startView.y0 + dy,
                y1: drag.startView.y1 + dy,
            });
            return;
        }
        const p = plotRef.current;
        if (
            position.px < p.left ||
            position.px > W - p.right ||
            position.py < p.top ||
            position.py > H - p.bottom
        ) {
            setHover(null);
            return;
        }
        setHover({
            px: position.px,
            py: position.py,
            x: xScaleRef.current.invert(position.px),
            y: yScaleRef.current.invert(position.py),
        });
    };

    const endDrag = (event?: React.PointerEvent<SVGSVGElement>) => {
        if (event && dragRef.current && event.pointerId !== dragRef.current.pointerId) return;
        dragRef.current = null;
        setDragging(false);
        if (event) event.currentTarget.releasePointerCapture?.(event.pointerId);
    };

    const handleKeyDown = (event: React.KeyboardEvent<SVGSVGElement>) => {
        const stepX = (view.x1 - view.x0) * 0.12;
        const stepY = (view.y1 - view.y0) * 0.12;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            const direction = event.key === "ArrowLeft" ? -1 : 1;
            setView((v) => ({
                ...v,
                x0: v.x0 + direction * stepX,
                x1: v.x1 + direction * stepX,
            }));
        } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
            event.preventDefault();
            const direction = event.key === "ArrowUp" ? 1 : -1;
            setView((v) => ({
                ...v,
                y0: v.y0 + direction * stepY,
                y1: v.y1 + direction * stepY,
            }));
        } else if (event.key === "+" || event.key === "=") {
            event.preventDefault();
            applyZoom("both", 0.8);
        } else if (event.key === "-" || event.key === "_") {
            event.preventDefault();
            applyZoom("both", 1.25);
        } else if (event.key === "r" || event.key === "R" || event.key === "0") {
            event.preventDefault();
            setView(base);
        }
    };

    const lineGenerator = useMemo(
        () =>
            line<GraphPoint>()
                .x((point) => xScale(point[0]))
                .y((point) => yScale(point[1])),
        [xScale, yScale],
    );

    const px = hover?.px ?? 0;
    const py = hover?.py ?? 0;
    const tooltipNode =
        hover && hoverInfo
            ? tooltip
                ? tooltip(hoverInfo)
                : hoverInfo.values.length > 0 || hoverInfo.marker
                  ? (
                        <div className="space-y-1">
                            <div className="font-kb-mono text-[10px] text-kb-muted">
                                x = {fmtXValue(hoverInfo.x)}
                            </div>
                            {hoverInfo.values.map(({ series: item, y }) => (
                                <div
                                    key={item.id}
                                    className="flex items-center gap-1.5 whitespace-nowrap font-kb-mono text-[11px] text-kb-fg"
                                >
                                    <span
                                        className="inline-block h-1.5 w-3 rounded-full"
                                        style={{ backgroundColor: item.color ?? GRAPH_COLORS.ochre }}
                                    />
                                    <span className="text-kb-muted">{item.label}:</span>
                                    <span>{fmtYValue(y)}</span>
                                </div>
                            ))}
                            {hoverInfo.marker && (
                                <div className="whitespace-nowrap font-kb-mono text-[11px]" style={{ color: hoverInfo.marker.color ?? GRAPH_COLORS.ochre }}>
                                    {hoverInfo.marker.label ?? hoverInfo.marker.id}
                                    {hoverInfo.marker.tooltip ? ` · ${hoverInfo.marker.tooltip}` : ""}
                                </div>
                            )}
                        </div>
                    )
                  : null
            : null;

    const tooltipLeft =
        px < plot.left ? plot.left : px > W - plot.right ? W - plot.right : px;
    const horizontalShift = tooltipLeft < W * 0.28 ? "0%" : tooltipLeft > W * 0.72 ? "-100%" : "-50%";

    return (
        <div className={className}>
            {(!hideLegend && (legend.length > 0 || showControls)) && (
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    {!hideLegend && legend.length > 0 ? (
                        <div className="flex flex-wrap items-center gap-2" aria-label="Graph legend">
                            {legend.map((item) => {
                                const canToggle = series.some((s) => s.id === item.id);
                                const isHidden = hidden.has(item.id);
                                const content = (
                                    <>
                                        <span
                                            aria-hidden
                                            className={`inline-block h-0.5 w-4 rounded-full ${
                                                item.dashed ? "opacity-70" : ""
                                            }`}
                                            style={{
                                                background: item.dashed
                                                    ? `repeating-linear-gradient(90deg, ${item.color} 0 4px, transparent 4px 7px)`
                                                    : item.color,
                                            }}
                                        />
                                        <span className={isHidden ? "line-through opacity-50" : ""}>
                                            {item.label}
                                        </span>
                                    </>
                                );
                                return canToggle ? (
                                    <button
                                        key={item.id}
                                        type="button"
                                        aria-pressed={!isHidden}
                                        aria-label={`Toggle ${item.label}`}
                                        onClick={() =>
                                            setHidden((current) => {
                                                const next = new Set(current);
                                                if (next.has(item.id)) next.delete(item.id);
                                                else next.add(item.id);
                                                return next;
                                            })
                                        }
                                        className="inline-flex items-center gap-1.5 rounded-md border border-kb-border/80 bg-kb-surface-2/40 px-2 py-1 font-kb-mono text-[10px] text-kb-muted transition-colors hover:border-kb-muted/50 hover:text-kb-fg"
                                    >
                                        {content}
                                    </button>
                                ) : (
                                    <span
                                        key={item.id}
                                        className="inline-flex items-center gap-1.5 rounded-md border border-kb-border/60 bg-kb-surface-2/30 px-2 py-1 font-kb-mono text-[10px] text-kb-muted"
                                    >
                                        {content}
                                    </span>
                                );
                            })}
                        </div>
                    ) : (
                        <span className="font-kb-mono text-[10px] uppercase tracking-[0.14em] text-kb-muted/60">
                            Drag to pan · Ctrl/⌘+scroll to zoom
                        </span>
                    )}
                    {showControls && (
                        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Zoom controls">
                            {(["X", "Y"] as const).map((axis) => (
                                <React.Fragment key={axis}>
                                    <button
                                        type="button"
                                        aria-label={`Zoom out ${axis}`}
                                        onClick={() =>
                                            applyZoom(
                                                axis === "X" ? "x" : "y",
                                                axis === "X" ? 1.35 : 1.35,
                                            )
                                        }
                                        className="rounded border border-kb-border bg-kb-surface-2/50 px-2 py-1 font-kb-mono text-[10px] text-kb-muted transition-colors hover:border-kb-muted/60 hover:text-kb-fg"
                                    >
                                        {axis}−
                                    </button>
                                    <button
                                        type="button"
                                        aria-label={`Zoom in ${axis}`}
                                        onClick={() =>
                                            applyZoom(
                                                axis === "X" ? "x" : "y",
                                                axis === "X" ? 0.74 : 0.74,
                                            )
                                        }
                                        className="rounded border border-kb-border bg-kb-surface-2/50 px-2 py-1 font-kb-mono text-[10px] text-kb-muted transition-colors hover:border-kb-muted/60 hover:text-kb-fg"
                                    >
                                        {axis}+
                                    </button>
                                </React.Fragment>
                            ))}
                            <button
                                type="button"
                                aria-label="Reset zoom"
                                onClick={() => {
                                    setView(base);
                                    setHover(null);
                                }}
                                className="rounded border border-kb-border bg-kb-surface-2/50 px-2 py-1 font-kb-mono text-[10px] text-kb-muted transition-colors hover:border-kb-accent/60 hover:text-kb-accent"
                            >
                                Reset
                            </button>
                        </div>
                    )}
                </div>
            )}

            <div className="relative overflow-hidden rounded-xl border border-kb-border bg-kb-bg/55 p-2">
                <div className="relative">
                    <svg
                        ref={svgRef}
                        viewBox={`0 0 ${W} ${H}`}
                        role="img"
                        aria-label={ariaLabel}
                        tabIndex={0}
                        className={`h-auto w-full touch-pan-y select-none outline-none ${
                            dragging ? "cursor-grabbing" : "cursor-crosshair"
                        }`}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={endDrag}
                        onPointerCancel={endDrag}
                        onPointerLeave={(event) => {
                            if (!dragRef.current) setHover(null);
                            if (dragRef.current) endDrag(event);
                        }}
                        onDoubleClick={() => setView(base)}
                        onKeyDown={handleKeyDown}
                    >
                        <defs>
                            <clipPath id={clipId}>
                                <rect
                                    x={plot.left}
                                    y={plot.top}
                                    width={plot.width}
                                    height={plot.height}
                                />
                            </clipPath>
                        </defs>

                        {!hideAxes && (
                            <g aria-hidden>
                                {xt.map((tick) => (
                                    <g key={`x-${tick}`}>
                                        <line
                                            x1={xScale(tick)}
                                            y1={plot.top}
                                            x2={xScale(tick)}
                                            y2={H - plot.bottom}
                                            stroke="#38332E"
                                            strokeWidth={Math.abs(tick) < 1e-9 ? 1 : 0.55}
                                            strokeDasharray={Math.abs(tick) < 1e-9 ? undefined : "2 5"}
                                        />
                                        <text
                                            x={xScale(tick)}
                                            y={H - plot.bottom + 15}
                                            textAnchor="middle"
                                            fontSize="10"
                                            fontFamily="ui-monospace, monospace"
                                            fill={GRAPH_COLORS.muted}
                                        >
                                            {fmtXAxis(tick)}
                                        </text>
                                    </g>
                                ))}
                                {yt.map((tick) => (
                                    <g key={`y-${tick}`}>
                                        <line
                                            x1={plot.left}
                                            y1={yScale(tick)}
                                            x2={W - plot.right}
                                            y2={yScale(tick)}
                                            stroke="#38332E"
                                            strokeWidth={Math.abs(tick) < 1e-9 ? 1 : 0.55}
                                            strokeDasharray={Math.abs(tick) < 1e-9 ? undefined : "2 5"}
                                        />
                                        <text
                                            x={plot.left - 7}
                                            y={yScale(tick) + 3}
                                            textAnchor="end"
                                            fontSize="10"
                                            fontFamily="ui-monospace, monospace"
                                            fill={GRAPH_COLORS.muted}
                                        >
                                            {fmtYAxis(tick)}
                                        </text>
                                    </g>
                                ))}
                                {xLabel && (
                                    <text
                                        x={plot.left + plot.width / 2}
                                        y={H - 5}
                                        textAnchor="middle"
                                        fontSize="10"
                                        fontFamily="ui-monospace, monospace"
                                        fill={GRAPH_COLORS.muted}
                                    >
                                        {xLabel}
                                    </text>
                                )}
                                {yLabel && (
                                    <text
                                        transform={`translate(13 ${plot.top + plot.height / 2}) rotate(-90)`}
                                        textAnchor="middle"
                                        fontSize="10"
                                        fontFamily="ui-monospace, monospace"
                                        fill={GRAPH_COLORS.muted}
                                    >
                                        {yLabel}
                                    </text>
                                )}
                            </g>
                        )}

                        <g clipPath={`url(#${clipId})`}>
                            {visibleSeries.map((item) => {
                                const color = item.color ?? GRAPH_COLORS.ochre;
                                if (item.kind === "bar") {
                                    const span = base.x1 - base.x0;
                                    const barWidth =
                                        item.barWidth ?? span / Math.max(1, item.points.length) * 0.64;
                                    const baselineData = clamp(0, view.y0, view.y1);
                                    const basePix = yScale(baselineData);
                                    return (
                                        <g key={item.id}>
                                            {item.points.map((point, index) => {
                                                if (!point || !Number.isFinite(point[1])) return null;
                                                const xPix = xScale(point[0] - barWidth / 2);
                                                const widthPx = Math.max(
                                                    1,
                                                    Math.abs(xScale(point[0] + barWidth / 2) - xScale(point[0] - barWidth / 2)),
                                                );
                                                const yPix = yScale(point[1]);
                                                return (
                                                    <rect
                                                        key={index}
                                                        x={xPix}
                                                        y={Math.min(yPix, basePix)}
                                                        width={widthPx}
                                                        height={Math.max(1, Math.abs(basePix - yPix))}
                                                        fill={color}
                                                        fillOpacity={0.72}
                                                        stroke={color}
                                                        strokeWidth={0.7}
                                                    />
                                                );
                                            })}
                                        </g>
                                    );
                                }
                                if (item.kind === "scatter") {
                                    return (
                                        <g key={item.id}>
                                            {item.points.map((point, index) => {
                                                if (!point || !Number.isFinite(point[1])) return null;
                                                return (
                                                    <circle
                                                        key={index}
                                                        cx={xScale(point[0])}
                                                        cy={yScale(point[1])}
                                                        r={item.width ?? 3.2}
                                                        fill={color}
                                                        fillOpacity={0.85}
                                                    />
                                                );
                                            })}
                                        </g>
                                    );
                                }
                                const segments = splitSegments(item.points);
                                return (
                                    <g key={item.id}>
                                        {segments.map((segment, index) => {
                                            const d = lineGenerator(segment);
                                            if (!d) return null;
                                            return (
                                                <path
                                                    key={index}
                                                    d={d}
                                                    fill="none"
                                                    stroke={color}
                                                    strokeWidth={item.width ?? 2.2}
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeDasharray={item.dashed ? "6 4" : undefined}
                                                />
                                            );
                                        })}
                                    </g>
                                );
                            })}

                            {children?.({
                                xScale,
                                yScale,
                                xDomain: [view.x0, view.x1],
                                yDomain: [view.y0, view.y1],
                                W,
                                H,
                                plot,
                                toX: (value: number) => xScale(value),
                                toY: (value: number) => yScale(value),
                            })}

                            {renderMarkers &&
                                markers
                                    .filter((marker) => !marker.hidden)
                                    .map((marker) => {
                                        const color = marker.color ?? GRAPH_COLORS.ochre;
                                        const size = marker.size ?? 5;
                                        const cx = xScale(marker.x);
                                        const cy = yScale(marker.y);
                                        const diamond = markerPath(marker.shape, size);
                                        return (
                                            <g key={marker.id}>
                                                {diamond ? (
                                                    <path
                                                        d={diamond}
                                                        transform={`translate(${cx} ${cy})`}
                                                        fill={color}
                                                        stroke="#161514"
                                                        strokeWidth={1.2}
                                                    />
                                                ) : (
                                                    <circle
                                                        cx={cx}
                                                        cy={cy}
                                                        r={size}
                                                        fill={color}
                                                        stroke="#161514"
                                                        strokeWidth={1.2}
                                                    />
                                                )}
                                                {marker.label && (
                                                    <text
                                                        x={cx + (marker.labelDx ?? 8)}
                                                        y={cy + (marker.labelDy ?? -8)}
                                                        fontSize="11"
                                                        fontFamily="ui-monospace, monospace"
                                                        fill={color}
                                                    >
                                                        {marker.label}
                                                    </text>
                                                )}
                                            </g>
                                        );
                                    })}

                            {hoverInfo &&
                                hover &&
                                hoverInfo.values.map(({ series: item, y }) => (
                                    <circle
                                        key={`hover-${item.id}`}
                                        cx={xScale(hoverInfo.x)}
                                        cy={yScale(y)}
                                        r={4}
                                        fill={item.color ?? GRAPH_COLORS.ochre}
                                        stroke="#161514"
                                        strokeWidth={1.4}
                                        pointerEvents="none"
                                    />
                                ))}
                        </g>

                        {hover && !dragging && (
                            <line
                                aria-hidden
                                x1={px}
                                y1={plot.top}
                                x2={px}
                                y2={H - plot.bottom}
                                stroke={GRAPH_COLORS.muted}
                                strokeOpacity={0.28}
                                strokeDasharray="3 4"
                                pointerEvents="none"
                            />
                        )}
                    </svg>

                    {tooltipNode && hover && (
                        <div
                            role="tooltip"
                            className="pointer-events-none absolute z-10 max-w-[260px] rounded-lg border border-kb-border bg-kb-surface-2/95 px-3 py-2 shadow-lg shadow-black/30"
                            style={{
                                left: `${(tooltipLeft / W) * 100}%`,
                                top: `${(py / H) * 100}%`,
                                transform: `translate(${horizontalShift}, ${py > H * 0.38 ? "calc(-100% - 12px)" : "14px"})`,
                            }}
                        >
                            {tooltipNode}
                        </div>
                    )}
                </div>
            </div>
            <p className="mt-1.5 px-1 font-kb-mono text-[10px] text-kb-muted/55">
                Ctrl/⌘+scroll to zoom · Shift X · Alt Y · drag to pan · double-click to reset
            </p>
        </div>
    );
}
