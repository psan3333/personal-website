"use client";

import { useEffect, useRef } from "react";

type NetNode = {
    x: number;
    y: number;
    z: number;
    layer: number;
    size: number;
    color: string;
};

type NetEdge = {
    from: number;
    to: number;
    phase: number;
    weight: number;
    color: string;
};

const LAYER_SIZES = [4, 7, 8, 6, 3];
const LAYER_COLORS = ["#62c8dd", "#5bd6a2", "#5bd6a2", "#5bd6a2", "#e7b45a"];

const rgbCache = new Map<string, [number, number, number]>();

function rgba(hex: string, alpha: number) {
    let rgb = rgbCache.get(hex);
    if (!rgb) {
        const value = Number.parseInt(hex.slice(1), 16);
        rgb = [(value >> 16) & 255, (value >> 8) & 255, value & 255];
        rgbCache.set(hex, rgb);
    }
    const clamped = Math.max(0, Math.min(1, alpha));
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${clamped.toFixed(3)})`;
}

function clamp(value: number, min = 0, max = 1) {
    return Math.min(max, Math.max(min, value));
}

function buildNetwork() {
    const nodes: NetNode[] = [];
    const layers: number[][] = [];
    const layerCount = LAYER_SIZES.length;
    const layerSpan = 2.05;

    for (let layer = 0; layer < layerCount; layer++) {
        const count = LAYER_SIZES[layer];
        const x = -layerSpan + (layer / (layerCount - 1)) * layerSpan * 2;
        const indices: number[] = [];

        for (let index = 0; index < count; index++) {
            const spread = 1.12;
            const y =
                count === 1
                    ? 0
                    : -spread + (index / (count - 1)) * spread * 2;
            const z =
                Math.sin((layer + 1) * 1.37 + index * 0.91) * 0.52 +
                (layer - (layerCount - 1) / 2) * 0.1;

            indices.push(nodes.length);
            nodes.push({
                x,
                y,
                z,
                layer,
                size: 3.2 + ((index + layer) % 3) * 0.55,
                color: LAYER_COLORS[layer],
            });
        }

        layers.push(indices);
    }

    const edges: NetEdge[] = [];

    for (let layer = 0; layer < layerCount - 1; layer++) {
        for (const from of layers[layer]) {
            for (const to of layers[layer + 1]) {
                // Drop a few weak links so the mesh reads as a trained graph, not a grid.
                if ((from * 7 + to * 13 + layer * 5) % 17 === 0) continue;

                edges.push({
                    from,
                    to,
                    phase: ((from * 0.173 + to * 0.291 + layer * 0.113) % 1 + 1) % 1,
                    weight: 0.55 + ((from * 3 + to * 5 + layer) % 7) / 12,
                    color: LAYER_COLORS[layer],
                });
            }
        }
    }

    return { nodes, edges };
}

const NETWORK = buildNetwork();

export function NeuralNetField({ label }: { label: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const stage = stageRef.current;
        if (!canvas || !stage) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const reduceQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );
        let reduce = reduceQuery.matches;
        let raf = 0;
        let visible = true;
        let width = 0;
        let height = 0;
        let elapsed = 0;
        let lastStamp = 0;
        let pointerTargetX = 0;
        let pointerTargetY = 0;
        let pointerX = 0;
        let pointerY = 0;

        const resize = () => {
            const rect = stage.getBoundingClientRect();
            width = Math.max(1, Math.round(rect.width));
            height = Math.max(1, Math.round(rect.height));
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const draw = (time: number, animate: boolean) => {
            if (!width || !height) return;

            ctx.clearRect(0, 0, width, height);

            const cx = width / 2;
            const cy = height / 2 - 4;
            const portrait = width < height * 1.1;
            const baseScale = portrait
                ? Math.min(width / 4.4, height / 5.6)
                : Math.min(width / 5.6, height / 3.6);
            const perspective = 7.2;
            const layerCount = LAYER_SIZES.length;
            const lastLayer = layerCount - 1;

            const cycle = animate ? (time * 0.00006) % 1 : 1;
            const wavePos = animate
                ? Math.min(1, cycle / 0.82) * lastLayer
                : lastLayer * 0.52;

            const idleYaw = animate
                ? 0.26 + Math.sin(time * 0.00016) * 0.24
                : 0.3;
            const yaw = idleYaw + (animate ? pointerX * 0.4 : 0);
            const pitch = -0.06 + (animate ? pointerY * 0.22 : 0);
            const cosY = Math.cos(yaw);
            const sinY = Math.sin(yaw);
            const cosX = Math.cos(pitch);
            const sinX = Math.sin(pitch);

            const projected = NETWORK.nodes.map((node) => {
                const rawX = portrait ? node.y : node.x;
                const rawY = portrait ? node.x * 0.94 : node.y;

                const x1 = rawX * cosY - node.z * sinY;
                const z1 = rawX * sinY + node.z * cosY;
                const y1 = rawY * cosX - z1 * sinX;
                const z2 = rawY * sinX + z1 * cosX;
                const scale = perspective / (perspective - z2);

                return {
                    x: cx + x1 * baseScale * scale,
                    y: cy + y1 * baseScale * scale,
                    z: z2,
                    scale,
                    node,
                };
            });

            // Connections first so nodes sit on top of the mesh.
            for (const edge of NETWORK.edges) {
                const a = projected[edge.from];
                const b = projected[edge.to];
                const avgZ = (a.z + b.z) / 2;
                const depth = clamp((avgZ + 2.4) / 4.8);
                const midLayer = NETWORK.nodes[edge.from].layer + 0.5;
                const wave = Math.exp(
                    -((wavePos - midLayer) * (wavePos - midLayer)) / 0.55,
                );

                const alpha =
                    0.045 + depth * 0.11 + wave * 0.28 * edge.weight;
                ctx.strokeStyle = rgba(edge.color, alpha);
                ctx.lineWidth = 0.6 + depth * 0.45 + wave * 0.5;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();

                if (animate) {
                    const pulse = (cycle * 1.35 + edge.phase) % 1;
                    const eased = pulse * pulse * (3 - 2 * pulse);
                    const px = a.x + (b.x - a.x) * eased;
                    const py = a.y + (b.y - a.y) * eased;
                    const pulseAlpha =
                        (0.06 + wave * 0.58) * (0.65 + edge.weight * 0.35);

                    if (pulseAlpha > 0.12) {
                        ctx.fillStyle = rgba(edge.color, pulseAlpha);
                        ctx.beginPath();
                        ctx.arc(
                            px,
                            py,
                            1 + wave * 0.65 + depth * 0.45,
                            0,
                            Math.PI * 2,
                        );
                        ctx.fill();
                    }
                }
            }

            // Painter's order: far nodes first.
            const sortedNodes = [...projected].sort((a, b) => a.z - b.z);

            for (const point of sortedNodes) {
                const { node } = point;
                const near = clamp((point.z + 2.4) / 4.8);
                const activation = Math.exp(
                    -((wavePos - node.layer) * (wavePos - node.layer)) / 0.62,
                );
                const radius =
                    node.size *
                    (0.72 + near * 0.42) *
                    (0.9 + activation * 0.34);

                // Outer instrument ring — gives the node diagram a measured, HUD-like read.
                ctx.strokeStyle = rgba(
                    node.color,
                    0.1 + activation * 0.36,
                );
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.arc(
                    point.x,
                    point.y,
                    radius + 4.4 + activation * 2.6,
                    0,
                    Math.PI * 2,
                );
                ctx.stroke();

                ctx.fillStyle = rgba(
                    node.color,
                    0.14 + activation * 0.58 + near * 0.06,
                );
                ctx.beginPath();
                ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
                ctx.fill();

                ctx.strokeStyle = rgba(
                    node.color,
                    Math.min(1, 0.5 + near * 0.28 + activation * 0.32),
                );
                ctx.lineWidth = 1.05 + activation * 0.45;
                ctx.beginPath();
                ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
                ctx.stroke();

                if (activation > 0.52) {
                    ctx.fillStyle = rgba(
                        "#e9fff6",
                        (activation - 0.5) * 0.75,
                    );
                    ctx.beginPath();
                    ctx.arc(
                        point.x,
                        point.y,
                        radius * 0.4,
                        0,
                        Math.PI * 2,
                    );
                    ctx.fill();
                }
            }
        };

        const shouldRun = () => !reduce && visible && !document.hidden;

        const frame = (stamp: number) => {
            if (!shouldRun()) {
                raf = 0;
                return;
            }

            if (!lastStamp) lastStamp = stamp;
            const dt = Math.min(50, stamp - lastStamp);
            lastStamp = stamp;
            elapsed += dt;

            pointerX += (pointerTargetX - pointerX) * 0.055;
            pointerY += (pointerTargetY - pointerY) * 0.055;

            draw(elapsed, true);
            raf = requestAnimationFrame(frame);
        };

        const stop = () => {
            if (raf) cancelAnimationFrame(raf);
            raf = 0;
            lastStamp = 0;
        };

        const start = () => {
            if (raf || !shouldRun()) return;
            lastStamp = 0;
            raf = requestAnimationFrame(frame);
        };

        const renderStatic = () => {
            stop();
            draw(0, false);
        };

        const onPointerMove = (event: PointerEvent) => {
            if (reduce) return;
            const rect = stage.getBoundingClientRect();
            pointerTargetX =
                ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            pointerTargetY =
                ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        };

        const onPointerLeave = () => {
            pointerTargetX = 0;
            pointerTargetY = 0;
        };

        const onVisibilityChange = () => {
            if (document.hidden) {
                stop();
            } else {
                start();
            }
        };

        const onMotionChange = () => {
            reduce = reduceQuery.matches;
            pointerTargetX = 0;
            pointerTargetY = 0;
            pointerX = 0;
            pointerY = 0;

            if (reduce) {
                renderStatic();
            } else {
                start();
            }
        };

        resize();
        if (reduce) draw(0, false);

        stage.addEventListener("pointermove", onPointerMove);
        stage.addEventListener("pointerleave", onPointerLeave);
        document.addEventListener("visibilitychange", onVisibilityChange);
        reduceQuery.addEventListener("change", onMotionChange);

        let resizeObserver: ResizeObserver | null = null;
        if (typeof ResizeObserver !== "undefined") {
            resizeObserver = new ResizeObserver(() => {
                resize();
                if (!raf) draw(elapsed, false);
            });
            resizeObserver.observe(stage);
        }

        let intersectionObserver: IntersectionObserver | null = null;
        if (typeof IntersectionObserver !== "undefined") {
            intersectionObserver = new IntersectionObserver(
                (entries) => {
                    visible = entries.some((entry) => entry.isIntersecting);
                    if (visible) {
                        start();
                    } else {
                        stop();
                    }
                },
                { threshold: 0.05 },
            );
            intersectionObserver.observe(stage);
        } else {
            start();
        }

        return () => {
            stop();
            resizeObserver?.disconnect();
            intersectionObserver?.disconnect();
            stage.removeEventListener("pointermove", onPointerMove);
            stage.removeEventListener("pointerleave", onPointerLeave);
            document.removeEventListener(
                "visibilitychange",
                onVisibilityChange,
            );
            reduceQuery.removeEventListener("change", onMotionChange);
        };
    }, []);

    return (
        <div ref={stageRef} className="relative h-full w-full">
            <canvas
                ref={canvasRef}
                className="block h-full w-full"
                role="img"
                aria-label={label}
            />
        </div>
    );
}
