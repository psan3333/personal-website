"use client";

import { useMemo, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";

const PHASE_COLORS = ["#D6A756", "#8FB89A", "#8AB4D9", "#D48A6A", "#B49BC8"] as const;
const PHASE_BOUNDS: [number, number][] = [
    [0, 2],
    [3, 8],
    [9, 12],
    [13, 18],
    [19, 27],
];
const PHASE_TITLES = [
    "Foundations",
    "Linear algebra",
    "Calculus",
    "Probability",
    "Advanced",
] as const;
const PHASE_RANGES = ["M0–M2", "M3–M8", "M9–M12", "M13–M18", "M19–M27"] as const;

const SHORT_TITLES: Record<string, string> = {
    M0: "Orientation",
    M1: "Real Numbers",
    M2: "Sets & Proof",
    M3: "Vector Spaces",
    M4: "Matrices",
    M5: "Inner Products",
    M6: "Eigen / SVD",
    M7: "Quadratic Forms",
    M8: "Tensors",
    M9: "Analysis I",
    M10: "Topology of Rⁿ",
    M11: "ODEs & Dynamics",
    M12: "Matrix Calculus",
    M13: "Probability",
    M14: "Measure Theory",
    M15: "Statistics",
    M16: "Information",
    M17: "Concentration",
    M18: "Learning Theory",
    M19: "Convex Analysis",
    M20: "Optimization",
    M21: "Stochastic Opt.",
    M22: "Stochastic Proc.",
    M23: "Optimal Transport",
    M24: "Functional Anal.",
    M25: "Manifolds",
    M26: "Fourier Analysis",
    M27: "Variational Calc.",
};

// Cross-topic prerequisites shown in addition to the main M0 → M1 → … → M27
// spine. Each one connects a module to a module in the next phase column so
// it can be routed through the gap between those columns.
export const TOPIC_GRAPH_BRIDGES: [number, number][] = [
    [6, 12], // spectral theory → matrix calculus
    [10, 14], // topology of Rⁿ → measure theory
    [16, 23], // information theory → optimal transport
    [17, 21], // concentration → stochastic optimization
];

export type TopicGraphModule = {
    id: string;
    index: number;
    layer: number;
    title: string;
    subtitle: string;
    description: string;
    lessonCount: number;
    minutes: number;
    startId: string;
    startTitle: string;
    startHref: string;
};

type Point = { x: number; y: number };

const W = 920;
const H = 552;
const COLUMN_CENTERS = [92, 276, 460, 644, 828];
const COLUMN_HALF = 82;
const NODE_HALF_W = 76;
const NODE_HALF_H = 17;
const NODE_STEP_Y = 48;
const NODE_CENTER_Y = 298;
const NODE_TOP = 78;
const NODE_BOTTOM = 522;

function phaseOf(index: number): number {
    for (let phase = 0; phase < PHASE_BOUNDS.length; phase++) {
        if (index >= PHASE_BOUNDS[phase][0] && index <= PHASE_BOUNDS[phase][1]) {
            return phase;
        }
    }
    return PHASE_BOUNDS.length - 1;
}

function nodePosition(index: number): Point {
    const phase = phaseOf(index);
    const [start, end] = PHASE_BOUNDS[phase];
    const count = end - start + 1;
    const offset = index - start;
    const firstY = NODE_CENTER_Y - ((count - 1) * NODE_STEP_Y) / 2;
    return {
        x: COLUMN_CENTERS[phase],
        y: firstY + offset * NODE_STEP_Y,
    };
}

function arrowHead(x: number, y: number, angle: number, size = 7): string {
    const left = angle + Math.PI - 0.48;
    const right = angle + Math.PI + 0.48;
    return [
        `M ${x.toFixed(2)} ${y.toFixed(2)}`,
        `L ${(x + Math.cos(left) * size).toFixed(2)} ${(y + Math.sin(left) * size).toFixed(2)}`,
        `L ${(x + Math.cos(right) * size).toFixed(2)} ${(y + Math.sin(right) * size).toFixed(2)}`,
        "Z",
    ].join(" ");
}

type GraphEdge = {
    from: number;
    to: number;
    kind: "spine" | "bridge";
    d: string;
    arrow: string;
};

function roundedRoute(sx: number, sy: number, laneX: number, ex: number, ey: number): string {
    if (Math.abs(ey - sy) < 0.5) {
        return `M ${sx} ${sy} L ${ex - 2} ${ey}`;
    }
    const direction = ey > sy ? 1 : -1;
    const radius = Math.max(
        0,
        Math.min(
            8,
            Math.abs(ey - sy) / 2,
            Math.abs(laneX - sx) / 2,
            Math.abs(ex - laneX) / 2,
        ),
    );
    return [
        `M ${sx} ${sy}`,
        `L ${(laneX - radius).toFixed(2)} ${sy}`,
        `Q ${laneX} ${sy} ${laneX} ${(sy + direction * radius).toFixed(2)}`,
        `L ${laneX} ${(ey - direction * radius).toFixed(2)}`,
        `Q ${laneX} ${ey} ${(laneX + radius).toFixed(2)} ${ey}`,
        `L ${(ex - 2).toFixed(2)} ${ey}`,
    ].join(" ");
}

function edgeGeometry(): GraphEdge[] {
    const pairs: Array<{
        from: number;
        to: number;
        kind: "spine" | "bridge";
        laneOffset: number;
    }> = [];

    for (let index = 0; index < 28 - 1; index++) {
        pairs.push({ from: index, to: index + 1, kind: "spine", laneOffset: 0 });
    }

    const bridgeCounts = new Map<number, number>();
    for (const [from, to] of TOPIC_GRAPH_BRIDGES) {
        const gap = phaseOf(from);
        const order = bridgeCounts.get(gap) ?? 0;
        bridgeCounts.set(gap, order + 1);
        const laneOffset = order === 0 ? 6 : order === 1 ? -6 : 0;
        pairs.push({ from, to, kind: "bridge", laneOffset });
    }

    return pairs.map(({ from, to, kind, laneOffset }) => {
        const a = nodePosition(from);
        const b = nodePosition(to);
        const colA = phaseOf(from);
        const colB = phaseOf(to);

        if (colA === colB) {
            const startY = a.y + NODE_HALF_H + 1;
            const endY = b.y - NODE_HALF_H - 1;
            return {
                from,
                to,
                kind,
                d: `M ${a.x} ${startY} L ${a.x} ${endY - 2}`,
                arrow: arrowHead(a.x, endY, Math.PI / 2),
            };
        }

        const laneX = (COLUMN_CENTERS[colA] + COLUMN_CENTERS[colB]) / 2 + laneOffset;
        const sx = a.x + NODE_HALF_W;
        const ex = b.x - NODE_HALF_W;
        return {
            from,
            to,
            kind,
            d: roundedRoute(sx, a.y, laneX, ex, b.y),
            arrow: arrowHead(ex, b.y, 0),
        };
    });
}

function PanelLink({
    href,
    children,
    primary,
}: {
    href: string;
    children: ReactNode;
    primary?: boolean;
}) {
    return (
        <a
            href={href}
            className={
                primary
                    ? "inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-kb-accent px-3 py-2 text-center text-xs font-semibold text-kb-accent-fg transition-colors hover:bg-[#e2b568]"
                    : "inline-flex items-center justify-center gap-1.5 rounded-lg border border-kb-border bg-kb-surface-2/45 px-3 py-2 text-center text-xs text-kb-muted transition-colors hover:border-kb-muted/60 hover:text-kb-fg"
            }
        >
            {children}
        </a>
    );
}

export function CourseTopicGraph({ modules }: { modules: TopicGraphModule[] }) {
    const [activeId, setActiveId] = useState<string>("M0");

    const activeIndex = Math.max(
        0,
        modules.findIndex((module) => module.id === activeId),
    );
    const active = modules[activeIndex] ?? modules[0];

    const edges = useMemo(() => edgeGeometry(), []);

    const connected = useMemo(() => {
        const incoming: number[] = [];
        const outgoing: number[] = [];
        const neighbours = new Set<number>([activeIndex]);
        for (const edge of edges) {
            if (edge.from === activeIndex) {
                outgoing.push(edge.to);
                neighbours.add(edge.to);
            }
            if (edge.to === activeIndex) {
                incoming.push(edge.from);
                neighbours.add(edge.from);
            }
        }
        return { incoming, outgoing, neighbours };
    }, [activeIndex, edges]);

    const activePhase = phaseOf(activeIndex);
    const activeColor = PHASE_COLORS[activePhase];

    const select = (module: TopicGraphModule) => setActiveId(module.id);
    const onNodeKeyDown = (
        event: KeyboardEvent<SVGGElement>,
        module: TopicGraphModule,
    ) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            select(module);
        }
    };

    return (
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_296px] xl:items-start">
            <div className="min-w-0 overflow-x-auto rounded-2xl border border-kb-border bg-kb-bg/45 p-2 sm:p-3">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-2 pb-2 font-kb-mono text-[9px] uppercase tracking-[0.13em] text-kb-muted/60">
                    <span className="inline-flex items-center gap-1.5">
                        <span
                            aria-hidden
                            className="inline-block h-0.5 w-4 rounded-full bg-[#8a7e72]"
                        />
                        Core path
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <span
                            aria-hidden
                            className="inline-block h-0.5 w-4 rounded-full"
                            style={{
                                background:
                                    "repeating-linear-gradient(90deg, #8a7e72 0 3px, transparent 3px 6px)",
                            }}
                        />
                        Cross-topic link
                    </span>
                    <span className="ml-auto normal-case tracking-normal text-kb-muted/45 xl:hidden">
                        Scroll sideways to explore
                    </span>
                    <span className="hidden normal-case tracking-normal text-kb-muted/45 xl:inline">
                        Hover, tap or focus a module
                    </span>
                </div>
                <svg
                    viewBox={`0 0 ${W} ${H}`}
                    role="group"
                    aria-label="Directed prerequisite graph of the 28 course modules in five phase columns. Hover, tap or focus a module to inspect its details."
                    className="kb-topic-graph mx-auto block h-auto min-w-[800px] w-full"
                >
                    {/* Phase columns */}
                    {PHASE_COLORS.map((color, phase) => {
                        const cx = COLUMN_CENTERS[phase];
                        const isActive = phase === activePhase;
                        return (
                            <g key={PHASE_RANGES[phase]}>
                                <rect
                                    x={cx - COLUMN_HALF}
                                    y={NODE_TOP}
                                    width={COLUMN_HALF * 2}
                                    height={NODE_BOTTOM - NODE_TOP}
                                    rx={14}
                                    fill={color}
                                    fillOpacity={isActive ? 0.085 : 0.032}
                                    stroke={color}
                                    strokeOpacity={isActive ? 0.38 : 0.14}
                                    className="kb-topic-graph-column"
                                />
                                <text
                                    x={cx}
                                    y={28}
                                    textAnchor="middle"
                                    className="kb-topic-graph-range"
                                    fill={color}
                                >
                                    {PHASE_RANGES[phase]}
                                </text>
                                <text
                                    x={cx}
                                    y={48}
                                    textAnchor="middle"
                                    className="kb-topic-graph-phase"
                                >
                                    {PHASE_TITLES[phase]}
                                </text>
                            </g>
                        );
                    })}

                    {/* Directed edges */}
                    <g aria-hidden="true">
                        {edges.map((edge) => {
                            const incident =
                                edge.from === activeIndex || edge.to === activeIndex;
                            const edgeColor = incident ? activeColor : "#8a7e72";
                            return (
                                <g
                                    key={`${edge.from}-${edge.to}-${edge.kind}`}
                                    className={`kb-topic-graph-edge${
                                        incident ? " kb-topic-graph-edge-active" : ""
                                    }`}
                                >
                                    <path
                                        d={edge.d}
                                        fill="none"
                                        stroke={edgeColor}
                                        strokeWidth={
                                            incident ? 2.1 : edge.kind === "bridge" ? 1.1 : 1.35
                                        }
                                        strokeOpacity={
                                            incident ? 0.95 : edge.kind === "bridge" ? 0.58 : 0.55
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeDasharray={edge.kind === "bridge" ? "4 5" : undefined}
                                    />
                                    <path
                                        d={edge.arrow}
                                        fill={edgeColor}
                                        fillOpacity={incident ? 1 : 0.72}
                                    />
                                </g>
                            );
                        })}
                    </g>

                    {/* Module vertices */}
                    {modules.map((module, index) => {
                        const point = nodePosition(index);
                        const phase = phaseOf(index);
                        const color = PHASE_COLORS[phase];
                        const isActive = index === activeIndex;
                        const isNeighbour = connected.neighbours.has(index);
                        return (
                            <g
                                key={module.id}
                                role="button"
                                tabIndex={0}
                                aria-label={`${module.id}: ${module.title}. Show module details`}
                                aria-pressed={isActive}
                                onPointerEnter={() => select(module)}
                                onFocus={() => select(module)}
                                onClick={() => select(module)}
                                onKeyDown={(event) => onNodeKeyDown(event, module)}
                                className={`kb-topic-graph-node${
                                    isActive ? " kb-topic-graph-node-active" : ""
                                }`}
                                style={
                                    {
                                        opacity: isActive || isNeighbour ? 1 : 0.44,
                                    } as CSSProperties
                                }
                            >
                                <rect
                                    x={point.x - NODE_HALF_W}
                                    y={point.y - NODE_HALF_H}
                                    width={NODE_HALF_W * 2}
                                    height={NODE_HALF_H * 2}
                                    rx={10}
                                    fill={isActive ? color : isNeighbour ? "#272420" : "#1d1b19"}
                                    stroke={color}
                                    strokeOpacity={isActive ? 1 : isNeighbour ? 0.62 : 0.4}
                                    strokeWidth={isActive ? 1.7 : 1}
                                />
                                {isActive && (
                                    <rect
                                        x={point.x - NODE_HALF_W - 4}
                                        y={point.y - NODE_HALF_H - 4}
                                        width={(NODE_HALF_W + 4) * 2}
                                        height={(NODE_HALF_H + 4) * 2}
                                        rx={13}
                                        fill="none"
                                        stroke={color}
                                        strokeOpacity={0.35}
                                        strokeWidth={1}
                                    />
                                )}
                                <text
                                    x={point.x - NODE_HALF_W + 11}
                                    y={point.y + 3.4}
                                    className="kb-topic-graph-id"
                                    fill={isActive ? "#1a1714" : color}
                                >
                                    {module.id}
                                </text>
                                <text
                                    x={point.x - NODE_HALF_W + 43}
                                    y={point.y + 3.2}
                                    className="kb-topic-graph-label"
                                    fill={isActive ? "#1a1714" : "#e4ddd4"}
                                >
                                    {SHORT_TITLES[module.id] ?? module.title}
                                </text>
                            </g>
                        );
                    })}
                </svg>
            </div>

            <aside
                aria-live="polite"
                aria-label={`Details for module ${active.id}`}
                className="kb-topic-graph-panel flex min-h-[260px] flex-col rounded-2xl border border-kb-border bg-kb-surface-1/70 p-5"
                style={{ "--kb-graph-accent": activeColor } as CSSProperties}
            >
                <div key={active.id} className="kb-topic-graph-panel-inner flex flex-1 flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="kb-topic-graph-badge">{active.id}</span>
                        <span className="font-kb-mono text-[9px] uppercase tracking-[0.14em] text-kb-muted/60">
                            Phase {activePhase + 1} · {PHASE_RANGES[activePhase]}
                        </span>
                    </div>

                    <h3 className="mt-4 font-kb-serif text-[1.4rem] leading-tight text-kb-fg">
                        {active.title}
                    </h3>
                    <p className="mt-2 font-kb-serif text-[14px] leading-snug text-kb-fg/65 italic">
                        {active.subtitle}
                    </p>
                    <p className="mt-3 text-[12.5px] leading-[1.65] text-kb-muted">
                        {active.description}
                    </p>

                    <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-kb-border/70 py-3">
                        {[
                            ["Lessons", String(active.lessonCount)],
                            ["Reading", `${active.minutes} min`],
                            ["Layer", String(active.layer)],
                        ].map(([label, value]) => (
                            <div key={label}>
                                <dt className="font-kb-mono text-[8.5px] uppercase tracking-[0.12em] text-kb-muted/55">
                                    {label}
                                </dt>
                                <dd className="mt-1 font-kb-mono text-xs text-kb-fg">
                                    {value}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-3.5 space-y-1.5 text-[11px] leading-relaxed text-kb-muted">
                        <p>
                            <span className="font-kb-mono text-[9px] uppercase tracking-[0.12em] text-kb-muted/55">
                                Builds on{" "}
                            </span>
                            {connected.incoming.length > 0
                                ? connected.incoming
                                      .map((index) => modules[index]?.id)
                                      .filter(Boolean)
                                      .join(", ")
                                : "High-school algebra"}
                        </p>
                        <p>
                            <span className="font-kb-mono text-[9px] uppercase tracking-[0.12em] text-kb-muted/55">
                                Unlocks{" "}
                            </span>
                            {connected.outgoing.length > 0
                                ? connected.outgoing
                                      .map((index) => modules[index]?.id)
                                      .filter(Boolean)
                                      .join(", ")
                                : "The rest of the course"}
                        </p>
                    </div>

                    <p className="mt-3.5 rounded-lg border border-kb-border/70 bg-kb-bg/45 px-3 py-2 text-[11px] leading-relaxed text-kb-muted">
                        <span className="font-kb-mono text-[9px] uppercase tracking-[0.12em] text-kb-muted/55">
                            Starts with{" "}
                        </span>
                        {active.startId} · {active.startTitle}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-2 pt-3.5">
                        <PanelLink href={`#module-${active.id.toLowerCase()}`}>
                            Open module ↓
                        </PanelLink>
                        <PanelLink href={active.startHref} primary>
                            Start {active.startId} →
                        </PanelLink>
                    </div>
                </div>
            </aside>
        </div>
    );
}
