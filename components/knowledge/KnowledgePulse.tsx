import { COURSE, CURRICULUM_PHASES } from "@/lib/course/data";

const PHASE_COLORS = ["#D6A756", "#8FB89A", "#8AB4D9", "#D48A6A", "#B49BC8"];

const PHASE_BOUNDS: [number, number][] = [
    [0, 2],
    [3, 8],
    [9, 12],
    [13, 18],
    [19, 27],
];

type Variant = "curriculum" | "track" | "library";

function phaseOfModule(index: number): number {
    for (let p = 0; p < PHASE_BOUNDS.length; p++) {
        if (index >= PHASE_BOUNDS[p][0] && index <= PHASE_BOUNDS[p][1]) return p;
    }
    return PHASE_BOUNDS.length - 1;
}

function smoothPath(points: [number, number][]): string {
    if (points.length === 0) return "";
    let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
    for (let i = 0; i < points.length - 1; i++) {
        const [x0, y0] = points[i];
        const [x1, y1] = points[i + 1];
        const cx = (x0 + x1) / 2;
        d += ` C ${cx.toFixed(1)} ${y0.toFixed(1)}, ${cx.toFixed(1)} ${y1.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    }
    return d;
}

function CurriculumPulse() {
    const modules = COURSE.modules;
    const W = 900;
    const H = 214;
    const points: [number, number][] = modules.map((_, index) => {
        const x = 58 + (index / (modules.length - 1)) * (W - 116);
        const y = 104 + Math.sin(index * 0.62) * 34;
        return [x, y];
    });
    const path = smoothPath(points);

    return (
        <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="Animated dependency map of the 28 course modules in five phases, with a travelling signal along the curriculum path."
            className="h-auto w-full"
        >
            <defs>
                <linearGradient id="kb-pulse-curriculum" x1="0" x2="1">
                    <stop offset="0%" stopColor={PHASE_COLORS[0]} />
                    <stop offset="35%" stopColor={PHASE_COLORS[1]} />
                    <stop offset="60%" stopColor={PHASE_COLORS[2]} />
                    <stop offset="80%" stopColor={PHASE_COLORS[3]} />
                    <stop offset="100%" stopColor={PHASE_COLORS[4]} />
                </linearGradient>
            </defs>

            {CURRICULUM_PHASES.map((phase, index) => {
                const [first, last] = PHASE_BOUNDS[index];
                const x1 = points[first][0] - 17;
                const x2 = points[last][0] + 17;
                return (
                    <g key={phase.range}>
                        <rect
                            x={x1}
                            y={20}
                            width={Math.max(24, x2 - x1)}
                            height={H - 40}
                            rx={10}
                            fill={PHASE_COLORS[index]}
                            fillOpacity={0.045}
                            stroke={PHASE_COLORS[index]}
                            strokeOpacity={0.16}
                        />
                        <text
                            x={(x1 + x2) / 2}
                            y={14}
                            textAnchor="middle"
                            fontSize="10.5"
                            fontFamily="ui-monospace, monospace"
                            fill={PHASE_COLORS[index]}
                            letterSpacing="1.2"
                        >
                            {phase.range}
                        </text>
                    </g>
                );
            })}

            <path
                className="kb-dash-flow"
                d={path}
                fill="none"
                stroke="url(#kb-pulse-curriculum)"
                strokeWidth={1.7}
                strokeOpacity={0.7}
                strokeDasharray="4 7"
            />

            {modules.map((module, index) => {
                const [x, y] = points[index];
                const phase = phaseOfModule(index);
                const color = PHASE_COLORS[phase];
                const lessons = module.lessons.length;
                const barHeight = 4 + (lessons - 5) * 3;
                return (
                    <g key={module.id}>
                        <rect
                            className="kb-pulse-bar"
                            x={x - 4.5}
                            y={196 - barHeight}
                            width={9}
                            height={barHeight}
                            rx={2}
                            fill={color}
                            fillOpacity={0.45}
                            style={{ animationDelay: `${index * 0.09}s` }}
                        />
                        <circle
                            className="kb-pulse-node"
                            cx={x}
                            cy={y}
                            r={lessons >= 7 ? 5.4 : 4.3}
                            fill={color}
                            stroke="#161514"
                            strokeWidth={1.2}
                            style={{ animationDelay: `${index * 0.11}s` }}
                        />
                        <text
                            x={x}
                            y={y - 12}
                            textAnchor="middle"
                            fontSize="9.5"
                            fontFamily="ui-monospace, monospace"
                            fill="#B8AFA4"
                        >
                            {module.id}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}

const TRACK_GROUPS = [
    { label: "M0", title: "Orientation", modules: [0] },
    { label: "M1–M2", title: "Foundations", modules: [1, 2] },
    { label: "M3–M8", title: "Linear algebra & geometry", modules: [3, 4, 5, 6, 7, 8] },
    { label: "M9–M12", title: "Calculus & matrix calculus", modules: [9, 10, 11, 12] },
    { label: "M13–M18", title: "Probability & learning", modules: [13, 14, 15, 16, 17, 18] },
    { label: "M19–M27", title: "Optimization & advanced", modules: [19, 20, 21, 22, 23, 24, 25, 26, 27] },
];

function TrackPulse() {
    const W = 900;
    const H = 224;
    const centers: [number, number][] = TRACK_GROUPS.map((_, index) => [
        70 + index * 152,
        112 + Math.sin(index * 1.1) * 18,
    ]);
    const path = smoothPath(centers);

    return (
        <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="Animated track map connecting the six prerequisite layers from orientation to optimization and advanced foundations."
            className="h-auto w-full"
        >
            <path
                className="kb-draw-path"
                d={path}
                pathLength={1}
                fill="none"
                stroke="#38332E"
                strokeWidth={2}
            />
            <path
                className="kb-dash-flow"
                d={path}
                fill="none"
                stroke={PHASE_COLORS[0]}
                strokeWidth={1.6}
                strokeDasharray="3 8"
                strokeOpacity={0.8}
            />

            {TRACK_GROUPS.map((group, index) => {
                const [cx, cy] = centers[index];
                const color = PHASE_COLORS[Math.min(PHASE_COLORS.length - 1, Math.floor(index * 0.8))];
                return (
                    <g key={group.label}>
                        <circle
                            cx={cx}
                            cy={cy}
                            r={30}
                            fill="none"
                            stroke={color}
                            strokeOpacity={0.25}
                            strokeDasharray="3 5"
                        />
                        <circle
                            className="kb-pulse-node"
                            cx={cx}
                            cy={cy}
                            r={17}
                            fill="#1e1c1a"
                            stroke={color}
                            strokeWidth={1.4}
                            style={{ animationDelay: `${index * 0.32}s` }}
                        />
                        <text
                            x={cx}
                            y={cy + 3.5}
                            textAnchor="middle"
                            fontSize="9"
                            fontFamily="ui-monospace, monospace"
                            fill={color}
                        >
                            {group.label}
                        </text>
                        {group.modules.map((moduleIndex, dotIndex) => {
                            const angle = (dotIndex / Math.max(1, group.modules.length)) * Math.PI * 2 + 0.5;
                            const radius = 37;
                            return (
                                <circle
                                    key={moduleIndex}
                                    cx={cx + Math.cos(angle) * radius}
                                    cy={cy + Math.sin(angle) * radius}
                                    r={2.6}
                                    fill={color}
                                    fillOpacity={0.75}
                                    className="kb-pulse-node"
                                    style={{
                                        animationDelay: `${0.12 * (moduleIndex + 1)}s`,
                                    }}
                                />
                            );
                        })}
                        <text
                            x={cx}
                            y={cy + 61}
                            textAnchor="middle"
                            fontSize="9.5"
                            fontFamily="ui-monospace, monospace"
                            fill="#F2EEE8"
                        >
                            {group.title}
                        </text>
                        <text
                            x={cx}
                            y={cy + 76}
                            textAnchor="middle"
                            fontSize="8.5"
                            fontFamily="ui-monospace, monospace"
                            fill="#B8AFA4"
                        >
                            {group.modules.length} {group.modules.length === 1 ? "module" : "modules"}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}

function LibraryPulse() {
    const W = 420;
    const H = 286;
    const cx = W / 2;
    const cy = H / 2;
    const modules = COURSE.modules;
    const radius = 102;
    const ring = 70;

    return (
        <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="Animated radial map of the 28 mathematics modules in five phases surrounding the central course."
            className="h-auto w-full"
        >
            <circle cx={cx} cy={cy} r={radius + 18} fill="none" stroke="#38332E" strokeWidth={1} strokeDasharray="2 6" />
            <circle cx={cx} cy={cy} r={ring} fill="none" stroke="#38332E" strokeWidth={1} />
            <circle
                cx={cx}
                cy={cy}
                r={ring - 10}
                fill="#1e1c1a"
                stroke="#D6A756"
                strokeOpacity={0.35}
                strokeWidth={1.2}
            />
            <text
                x={cx}
                y={cy - 6}
                textAnchor="middle"
                fontSize="11"
                fontFamily="ui-monospace, monospace"
                fill="#D6A756"
            >
                M0–M27
            </text>
            <text
                x={cx}
                y={cy + 11}
                textAnchor="middle"
                fontSize="9"
                fontFamily="ui-monospace, monospace"
                fill="#B8AFA4"
            >
                28 modules
            </text>

            <g className="kb-orbit-slow" style={{ transformOrigin: `${cx}px ${cy}px` }}>
                {modules.map((module, index) => {
                    const angle = (index / modules.length) * Math.PI * 2 - Math.PI / 2;
                    const phase = phaseOfModule(index);
                    const color = PHASE_COLORS[phase];
                    const x = cx + Math.cos(angle) * radius;
                    const y = cy + Math.sin(angle) * radius;
                    const lessons = module.lessons.length;
                    return (
                        <g key={module.id}>
                            <line
                                x1={cx + Math.cos(angle) * (ring - 10)}
                                y1={cy + Math.sin(angle) * (ring - 10)}
                                x2={x}
                                y2={y}
                                stroke={color}
                                strokeOpacity={0.16}
                                strokeWidth={1}
                            />
                            <circle
                                className="kb-pulse-node"
                                cx={x}
                                cy={y}
                                r={lessons >= 7 ? 5.2 : 4}
                                fill={color}
                                stroke="#161514"
                                strokeWidth={1}
                                style={{ animationDelay: `${index * 0.12}s` }}
                            />
                        </g>
                    );
                })}
            </g>

            {CURRICULUM_PHASES.map((phase, index) => (
                <g key={phase.range}>
                    <circle cx={18} cy={28 + index * 19} r={3.2} fill={PHASE_COLORS[index]} />
                    <text
                        x={29}
                        y={31 + index * 19}
                        fontSize="8.5"
                        fontFamily="ui-monospace, monospace"
                        fill="#B8AFA4"
                    >
                        {phase.range}
                    </text>
                </g>
            ))}
        </svg>
    );
}

export function KnowledgePulse({
    variant,
    className,
}: {
    variant: Variant;
    className?: string;
}) {
    if (variant === "library") {
        return (
            <div className={className} aria-hidden={false}>
                <LibraryPulse />
            </div>
        );
    }

    return (
        <div className={className} aria-hidden={false}>
            <p className="mb-2 font-kb-mono text-[9px] uppercase tracking-[0.14em] text-kb-muted/45 lg:hidden">
                Scroll sideways to explore
            </p>
            <div className="-mx-1 overflow-x-auto px-1 pb-1 [overscroll-behavior-x:contain] [scrollbar-width:thin]">
                <div className="min-w-[860px] lg:min-w-0">
                    {variant === "curriculum" ? <CurriculumPulse /> : <TrackPulse />}
                </div>
            </div>
        </div>
    );
}
