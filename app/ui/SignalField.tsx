"use client";

import { useEffect, useRef } from "react";

type Node = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    tone: 0 | 1;
};

const ACCENT = "91, 214, 162";
const ACCENT_2 = "98, 200, 221";

/**
 * Lightweight 2D node field rendered on canvas behind the hero.
 * Pauses off-screen and when the tab is hidden, and draws a single
 * static frame when the visitor prefers reduced motion.
 */
export function SignalField({ className = "" }: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );
        let width = 0;
        let height = 0;
        let nodes: Node[] = [];
        let frame = 0;
        let visible = true;
        let pageVisible = !document.hidden;
        let lastTime = 0;

        const buildNodes = () => {
            const count = Math.max(
                14,
                Math.min(34, Math.round((width * height) / 38000)),
            );
            nodes = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.16,
                vy: (Math.random() - 0.5) * 0.16,
                size: Math.random() * 1.5 + 0.7,
                tone: Math.random() > 0.78 ? 1 : 0,
            }));
        };

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            width = Math.max(1, rect.width);
            height = Math.max(1, rect.height);
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            buildNodes();
            draw(0, true);
        };

        const draw = (time: number, force = false) => {
            if (!force && (!visible || !pageVisible)) return;

            const delta = lastTime ? Math.min(32, time - lastTime) : 16;
            lastTime = time;

            ctx.clearRect(0, 0, width, height);

            if (!reducedMotion.matches && !force) {
                for (const node of nodes) {
                    node.x += node.vx * delta * 0.06;
                    node.y += node.vy * delta * 0.06;

                    if (node.x < -20) node.x = width + 20;
                    if (node.x > width + 20) node.x = -20;
                    if (node.y < -20) node.y = height + 20;
                    if (node.y > height + 20) node.y = -20;
                }
            }

            const maxDistance = Math.min(150, Math.max(95, width * 0.12));

            for (let i = 0; i < nodes.length; i += 1) {
                const a = nodes[i];

                for (let j = i + 1; j < nodes.length; j += 1) {
                    const b = nodes[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const distance = Math.hypot(dx, dy);

                    if (distance < maxDistance) {
                        const alpha = (1 - distance / maxDistance) * 0.16;
                        ctx.strokeStyle = `rgba(${ACCENT}, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 0.7;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }

            for (const node of nodes) {
                ctx.fillStyle =
                    node.tone === 1
                        ? `rgba(${ACCENT_2}, 0.55)`
                        : `rgba(${ACCENT}, 0.42)`;
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
                ctx.fill();
            }
        };

        const loop = (time: number) => {
            draw(time);
            if (visible && pageVisible && !reducedMotion.matches) {
                frame = window.requestAnimationFrame(loop);
            }
        };

        const start = () => {
            window.cancelAnimationFrame(frame);
            lastTime = 0;
            if (reducedMotion.matches) {
                draw(0, true);
            } else if (visible && pageVisible) {
                frame = window.requestAnimationFrame(loop);
            }
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                visible = entry.isIntersecting;
                if (visible) {
                    start();
                } else {
                    window.cancelAnimationFrame(frame);
                }
            },
            { threshold: 0.02 },
        );

        const onVisibilityChange = () => {
            pageVisible = !document.hidden;
            if (pageVisible) {
                start();
            } else {
                window.cancelAnimationFrame(frame);
            }
        };

        const onReducedMotionChange = () => {
            start();
        };

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
        observer.observe(canvas);
        document.addEventListener("visibilitychange", onVisibilityChange);
        reducedMotion.addEventListener("change", onReducedMotionChange);
        resize();

        return () => {
            window.cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            observer.disconnect();
            document.removeEventListener("visibilitychange", onVisibilityChange);
            reducedMotion.removeEventListener("change", onReducedMotionChange);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 h-full w-full opacity-70 ${className}`}
        />
    );
}
