"use client";

import React, { useEffect, useRef, useState } from "react";

export type FrameLegendItem = {
    label: string;
    color: string;
    dashed?: boolean;
};

const MIN_SCALE = 0.35;
const MAX_SCALE = 8;

function clamp(v: number, lo: number, hi: number) {
    return Math.min(hi, Math.max(lo, v));
}

/**
 * Wraps a legacy SVG lab with independent X/Y cursor zoom, drag panning,
 * reset controls, a colour legend and a live cursor readout. It keeps the
 * original SVG untouched so all existing hands-on controls continue to work.
 */
export function ZoomablePlotFrame({
    children,
    legend,
    hint = "Ctrl/⌘+scroll to zoom · Shift X · Alt Y · drag to pan · double-click to reset",
    panWithLeftButton = true,
}: {
    children: React.ReactNode;
    legend: FrameLegendItem[];
    hint?: string;
    panWithLeftButton?: boolean;
}) {
    const stageRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);
    const [sx, setSx] = useState(1);
    const [sy, setSy] = useState(1);
    const [tx, setTx] = useState(0);
    const [ty, setTy] = useState(0);
    const [drag, setDrag] = useState(false);
    const [hover, setHover] = useState<{ u: number; v: number; svgX: number; svgY: number } | null>(null);

    const stateRef = useRef({ sx, sy, tx, ty });
    useEffect(() => {
        stateRef.current = { sx, sy, tx, ty };
    }, [sx, sy, tx, ty]);

    function reset() {
        setSx(1);
        setSy(1);
        setTx(0);
        setTy(0);
    }

    function zoomBy(axis: "x" | "y" | "both", factor: number) {
        if (axis !== "y") setSx((v) => clamp(v / factor, MIN_SCALE, MAX_SCALE));
        if (axis !== "x") setSy((v) => clamp(v / factor, MIN_SCALE, MAX_SCALE));
    }

    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return;
        const onWheel = (event: WheelEvent) => {
            // Keep normal page scrolling intact; only capture deliberate
            // zoom gestures (Ctrl/⌘ + wheel or trackpad pinch).
            if (!event.ctrlKey && !event.metaKey) return;
            const rect = stage.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return;
            const u = (event.clientX - rect.left) / rect.width;
            const v = (event.clientY - rect.top) / rect.height;
            let axis: "x" | "y" | "both" = "both";
            if (event.shiftKey || v > 0.84) axis = "x";
            else if (event.altKey || u < 0.12) axis = "y";
            event.preventDefault();
            const rawDelta = event.deltaMode === 1 ? event.deltaY * 33 : event.deltaY;
            const delta = clamp(rawDelta, -140, 140);
            zoomBy(axis, Math.exp(delta * 0.0022));
        };
        stage.addEventListener("wheel", onWheel, { passive: false });
        return () => stage.removeEventListener("wheel", onWheel);
    }, []);

    const dragRef = useRef<{
        pointerId: number;
        startX: number;
        startY: number;
        tx: number;
        ty: number;
    } | null>(null);

    const readPointer = (event: React.PointerEvent<HTMLDivElement>) => {
        const stage = stageRef.current;
        if (!stage) return null;
        const rect = stage.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return null;
        const cu = (event.clientX - rect.left) / rect.width;
        const cv = (event.clientY - rect.top) / rect.height;
        const current = stateRef.current;
        // Invert the CSS transform around the stage centre.
        const u = clamp(0.5 + (cu - 0.5 - current.tx / 100) / current.sx, 0, 1);
        const v = clamp(0.5 + (cv - 0.5 - current.ty / 100) / current.sy, 0, 1);
        const svg = innerRef.current?.querySelector("svg");
        let svgX = u;
        let svgY = v;
        if (svg) {
            const vb = svg.viewBox?.baseVal;
            const width = vb && vb.width > 0 ? vb.width : 640;
            const height = vb && vb.height > 0 ? vb.height : 400;
            svgX = (vb?.x ?? 0) + u * width;
            svgY = (vb?.y ?? 0) + v * height;
        }
        return { u, v, svgX, svgY };
    };

    return (
        <div className="relative">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-1">
                <div className="flex flex-wrap items-center gap-2" aria-label="Graph legend">
                    {legend.map((item) => (
                        <span
                            key={item.label}
                            className="inline-flex items-center gap-1.5 rounded-md border border-kb-border/70 bg-kb-surface-2/40 px-2 py-1 font-kb-mono text-[10px] text-kb-muted"
                        >
                            <span
                                aria-hidden
                                className="inline-block h-0.5 w-3.5 rounded-full"
                                style={{
                                    background: item.dashed
                                        ? `repeating-linear-gradient(90deg, ${item.color} 0 3px, transparent 3px 5px)`
                                        : item.color,
                                }}
                            />
                            {item.label}
                        </span>
                    ))}
                </div>
                <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Zoom controls">
                    <button
                        type="button"
                        aria-label="Zoom out X"
                        onClick={() => zoomBy("x", 1 / 0.8)}
                        className="rounded border border-kb-border bg-kb-surface-2/50 px-2 py-1 font-kb-mono text-[10px] text-kb-muted transition-colors hover:border-kb-muted/60 hover:text-kb-fg"
                    >
                        X−
                    </button>
                    <button
                        type="button"
                        aria-label="Zoom in X"
                        onClick={() => zoomBy("x", 0.8)}
                        className="rounded border border-kb-border bg-kb-surface-2/50 px-2 py-1 font-kb-mono text-[10px] text-kb-muted transition-colors hover:border-kb-muted/60 hover:text-kb-fg"
                    >
                        X+
                    </button>
                    <button
                        type="button"
                        aria-label="Zoom out Y"
                        onClick={() => zoomBy("y", 1 / 0.8)}
                        className="rounded border border-kb-border bg-kb-surface-2/50 px-2 py-1 font-kb-mono text-[10px] text-kb-muted transition-colors hover:border-kb-muted/60 hover:text-kb-fg"
                    >
                        Y−
                    </button>
                    <button
                        type="button"
                        aria-label="Zoom in Y"
                        onClick={() => zoomBy("y", 0.8)}
                        className="rounded border border-kb-border bg-kb-surface-2/50 px-2 py-1 font-kb-mono text-[10px] text-kb-muted transition-colors hover:border-kb-muted/60 hover:text-kb-fg"
                    >
                        Y+
                    </button>
                    <button
                        type="button"
                        aria-label="Reset zoom"
                        onClick={reset}
                        className="rounded border border-kb-border bg-kb-surface-2/50 px-2 py-1 font-kb-mono text-[10px] text-kb-muted transition-colors hover:border-kb-accent/60 hover:text-kb-accent"
                    >
                        Reset
                    </button>
                </div>
            </div>

            <div
                ref={stageRef}
                className={`relative touch-pan-y select-none overflow-hidden ${
                    drag ? "cursor-grabbing" : panWithLeftButton ? "cursor-grab" : "cursor-crosshair"
                }`}
                onPointerDown={(event) => {
                    const allow = panWithLeftButton
                        ? event.button === 0
                        : event.button === 1 || event.button === 2;
                    if (!allow) return;
                    const stage = stageRef.current;
                    if (!stage) return;
                    const rect = stage.getBoundingClientRect();
                    dragRef.current = {
                        pointerId: event.pointerId,
                        startX: (event.clientX - rect.left) / (rect.width || 1),
                        startY: (event.clientY - rect.top) / (rect.height || 1),
                        tx: stateRef.current.tx,
                        ty: stateRef.current.ty,
                    };
                    stage.setPointerCapture?.(event.pointerId);
                    setDrag(true);
                }}
                onPointerMove={(event) => {
                    const position = readPointer(event);
                    if (position) setHover(position);
                    const current = dragRef.current;
                    if (!current || current.pointerId !== event.pointerId) return;
                    const stage = stageRef.current;
                    if (!stage) return;
                    const rect = stage.getBoundingClientRect();
                    const du = (event.clientX - rect.left) / (rect.width || 1) - current.startX;
                    const dv = (event.clientY - rect.top) / (rect.height || 1) - current.startY;
                    setTx(current.tx + du * 100);
                    setTy(current.ty + dv * 100);
                }}
                onPointerUp={(event) => {
                    if (dragRef.current?.pointerId !== event.pointerId) return;
                    dragRef.current = null;
                    setDrag(false);
                    stageRef.current?.releasePointerCapture?.(event.pointerId);
                }}
                onPointerCancel={() => {
                    dragRef.current = null;
                    setDrag(false);
                }}
                onPointerLeave={() => {
                    if (!dragRef.current) setHover(null);
                }}
                onDoubleClick={reset}
            >
                <div
                    ref={innerRef}
                    style={{
                        transform: `translate(${tx}%, ${ty}%) scale(${sx}, ${sy})`,
                        transformOrigin: "center center",
                        transition: drag ? "none" : "transform 140ms ease-out",
                    }}
                >
                    {children}
                </div>

                {hover && (
                    <>
                        <div
                            aria-hidden
                            className="pointer-events-none absolute z-10 border-l border-dashed border-kb-muted/35"
                            style={{ left: `${hover.u * 100}%`, top: 0, bottom: 0 }}
                        />
                        <div
                            aria-hidden
                            className="pointer-events-none absolute z-10 border-t border-dashed border-kb-muted/35"
                            style={{ top: `${hover.v * 100}%`, left: 0, right: 0 }}
                        />
                        <div
                            role="tooltip"
                            className="pointer-events-none absolute z-20 rounded-lg border border-kb-border bg-kb-surface-2/95 px-2.5 py-1.5 font-kb-mono text-[10px] text-kb-muted shadow-lg shadow-black/30"
                            style={{
                                left: `${hover.u * 100}%`,
                                top: `${hover.v * 100}%`,
                                transform: `translate(${hover.u > 0.7 ? "-105%" : "12px"}, ${
                                    hover.v > 0.7 ? "-110%" : "12px"
                                })`,
                            }}
                        >
                            <div className="text-kb-fg">
                                x ≈ {hover.svgX.toFixed(1)} · y ≈ {hover.svgY.toFixed(1)}
                            </div>
                            <div className="mt-0.5 text-[9px] text-kb-muted/70">
                                svg x/y · {Math.round(hover.u * 100)}%, {Math.round(hover.v * 100)}%
                            </div>
                        </div>
                    </>
                )}
            </div>
            <p className="mt-1.5 px-1 font-kb-mono text-[10px] text-kb-muted/55">{hint}</p>
        </div>
    );
}
