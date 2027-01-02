import type { ReactNode } from "react";

export const MODULE_PHASE_COLORS = [
    "#D6A756",
    "#8FB89A",
    "#8AB4D9",
    "#D48A6A",
    "#B49BC8",
] as const;

const PHASE_BOUNDS: [number, number][] = [
    [0, 2],
    [3, 8],
    [9, 12],
    [13, 18],
    [19, 27],
];

export function modulePhaseIndex(moduleIndex: number): number {
    for (let phase = 0; phase < PHASE_BOUNDS.length; phase++) {
        if (
            moduleIndex >= PHASE_BOUNDS[phase][0] &&
            moduleIndex <= PHASE_BOUNDS[phase][1]
        ) {
            return phase;
        }
    }
    return PHASE_BOUNDS.length - 1;
}

function arrowHead(
    x: number,
    y: number,
    angle: number,
    size = 5.5,
): string {
    const left = angle + Math.PI - 0.45;
    const right = angle + Math.PI + 0.45;
    return [
        `M ${x.toFixed(2)} ${y.toFixed(2)}`,
        `L ${(x + Math.cos(left) * size).toFixed(2)} ${(y + Math.sin(left) * size).toFixed(2)}`,
        `L ${(x + Math.cos(right) * size).toFixed(2)} ${(y + Math.sin(right) * size).toFixed(2)}`,
        "Z",
    ].join(" ");
}

function Arrow({
    x1,
    y1,
    x2,
    y2,
    className = "kb-topic-line kb-topic-slide",
}: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    className?: string;
}) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    return (
        <g>
            <line className={className} x1={x1} y1={y1} x2={x2} y2={y2} />
            <path
                className="kb-topic-dot kb-topic-pop"
                d={arrowHead(x2, y2, angle)}
            />
        </g>
    );
}

function Draw({
    d,
    soft = false,
}: {
    d: string;
    soft?: boolean;
}) {
    return (
        <path
            className={`kb-topic-line kb-topic-draw${soft ? " kb-topic-soft" : ""}`}
            pathLength={1}
            d={d}
        />
    );
}

function motif(moduleId: string): ReactNode {
    switch (moduleId) {
        case "M0":
            return (
                <>
                    <Draw soft d="M 16 14 H 204 V 82 H 16 Z" />
                    <Draw d="M 72 28 H 190" />
                    <Draw d="M 72 45 H 170" />
                    <Draw d="M 72 62 H 154" />
                    <text
                        x="36"
                        y="55"
                        textAnchor="middle"
                        className="kb-topic-symbol"
                        fontSize="24"
                    >
                        ∑
                    </text>
                    <rect
                        className="kb-topic-dot kb-topic-pop"
                        x="164"
                        y="63"
                        width="9"
                        height="14"
                        rx="1.5"
                    />
                </>
            );
        case "M1":
            return (
                <>
                    <Draw soft d="M 20 82 H 204 M 42 86 V 10" />
                    <Draw d="M 54 26 Q 120 100 186 34" />
                    <path
                        className="kb-topic-soft kb-topic-slide"
                        d="M 78 65 H 162"
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="120" cy="65" r="4" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="70" cy="48" r="2.6" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="168" cy="42" r="2.6" />
                </>
            );
        case "M2":
            return (
                <>
                    <circle
                        className="kb-topic-line kb-topic-draw"
                        pathLength={1}
                        cx="88"
                        cy="48"
                        r="27"
                    />
                    <circle
                        className="kb-topic-line kb-topic-draw"
                        pathLength={1}
                        cx="122"
                        cy="48"
                        r="27"
                    />
                    <ellipse
                        className="kb-topic-area kb-topic-pop"
                        cx="105"
                        cy="48"
                        rx="9"
                        ry="21"
                    />
                    <Draw soft d="M 164 30 H 186 M 164 48 H 186 M 164 66 H 186" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="194" cy="30" r="3" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="194" cy="48" r="3" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="194" cy="66" r="3" />
                </>
            );
        case "M3":
            return (
                <>
                    <Draw
                        soft
                        d="M 20 18 H 200 M 20 48 H 200 M 20 78 H 200 M 44 10 V 88 M 80 10 V 88 M 116 10 V 88 M 152 10 V 88 M 188 10 V 88"
                    />
                    <polygon
                        className="kb-topic-area kb-topic-pop"
                        points="60,78 148,34 128,46 40,78"
                    />
                    <Draw d="M 60 78 L 148 34" />
                    <Draw d="M 60 78 L 92 30" />
                    <path
                        className="kb-topic-dot kb-topic-pop"
                        d={arrowHead(148, 34, Math.atan2(-44, 88))}
                    />
                    <path
                        className="kb-topic-dot kb-topic-pop"
                        d={arrowHead(92, 30, Math.atan2(-48, 32))}
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="60" cy="78" r="3" />
                </>
            );
        case "M4": {
            const cells = Array.from({ length: 9 }, (_, index) => {
                const row = Math.floor(index / 3);
                const col = index % 3;
                const diagonal = row === col;
                return (
                    <rect
                        key={index}
                        className={
                            diagonal
                                ? "kb-topic-cell kb-topic-pop"
                                : "kb-topic-soft kb-topic-slide"
                        }
                        x={62 + col * 30}
                        y={18 + row * 20}
                        width="24"
                        height="14"
                        rx="2"
                    />
                );
            });
            return (
                <>
                    <Draw soft d="M 58 16 H 44 V 80 H 58 M 132 16 H 146 V 80 H 132" />
                    {cells}
                    <Draw soft d="M 166 34 H 194 M 166 48 H 186 M 166 62 H 194" />
                </>
            );
        }
        case "M5":
            return (
                <>
                    <Draw soft d="M 26 76 H 198 M 32 84 V 12" />
                    <Draw d="M 32 76 L 152 28" />
                    <Draw d="M 32 76 L 178 68" />
                    <path
                        className="kb-topic-dot kb-topic-pop"
                        d={arrowHead(152, 28, Math.atan2(-48, 120))}
                    />
                    <path
                        className="kb-topic-dot kb-topic-pop"
                        d={arrowHead(178, 68, Math.atan2(-8, 146))}
                    />
                    <path
                        className="kb-topic-soft kb-topic-slide"
                        d="M 152 28 V 76 M 152 68 H 160 V 76"
                    />
                    <Draw d="M 78 57 A 50 50 0 0 0 82 73" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="32" cy="76" r="3" />
                </>
            );
        case "M6":
            return (
                <>
                    <ellipse
                        className="kb-topic-line kb-topic-draw"
                        pathLength={1}
                        cx="104"
                        cy="48"
                        rx="62"
                        ry="23"
                    />
                    <Draw soft d="M 28 48 H 180 M 104 14 V 82" />
                    <Draw d="M 104 48 L 166 48" />
                    <Draw d="M 104 48 L 104 25" />
                    <path
                        className="kb-topic-dot kb-topic-pop"
                        d={arrowHead(166, 48, 0)}
                    />
                    <path
                        className="kb-topic-dot kb-topic-pop"
                        d={arrowHead(104, 25, -Math.PI / 2)}
                    />
                    <ellipse
                        className="kb-topic-soft kb-topic-slide"
                        cx="104"
                        cy="48"
                        rx="40"
                        ry="12"
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="104" cy="48" r="3" />
                </>
            );
        case "M7":
            return (
                <>
                    <g transform="rotate(-16 100 48)">
                        <ellipse
                            className="kb-topic-line kb-topic-draw"
                            pathLength={1}
                            cx="100"
                            cy="48"
                            rx="58"
                            ry="25"
                        />
                        <ellipse
                            className="kb-topic-soft kb-topic-slide"
                            cx="100"
                            cy="48"
                            rx="40"
                            ry="17"
                        />
                        <ellipse
                            className="kb-topic-soft kb-topic-slide"
                            cx="100"
                            cy="48"
                            rx="22"
                            ry="9"
                        />
                    </g>
                    <Draw d="M 100 48 L 166 22" />
                    <path
                        className="kb-topic-dot kb-topic-pop"
                        d={arrowHead(166, 22, Math.atan2(-26, 66))}
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="100" cy="48" r="3.5" />
                </>
            );
        case "M8":
            return (
                <>
                    <g transform="translate(48 24) skewY(-8)">
                        <rect
                            className="kb-topic-cell kb-topic-pop"
                            x="0"
                            y="0"
                            width="48"
                            height="46"
                            rx="2"
                        />
                        <rect
                            className="kb-topic-soft kb-topic-slide"
                            x="54"
                            y="0"
                            width="48"
                            height="46"
                            rx="2"
                        />
                    </g>
                    <g transform="translate(152 40) skewY(10)">
                        <rect
                            className="kb-topic-soft kb-topic-slide"
                            x="0"
                            y="0"
                            width="34"
                            height="40"
                            rx="2"
                        />
                    </g>
                    <Draw soft d="M 32 82 H 194" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="70" cy="74" r="2.6" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="116" cy="74" r="2.6" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="162" cy="74" r="2.6" />
                </>
            );
        case "M9":
            return (
                <>
                    <Draw soft d="M 22 80 H 198 M 32 86 V 12" />
                    <rect
                        className="kb-topic-area kb-topic-slide"
                        x="92"
                        y="36"
                        width="72"
                        height="36"
                        rx="2"
                    />
                    <Draw d="M 28 70 C 66 70 88 20 178 24" />
                    <path
                        className="kb-topic-soft kb-topic-slide"
                        d="M 78 80 L 166 24"
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="118" cy="34" r="4" />
                </>
            );
        case "M10":
            return (
                <>
                    <Draw soft d="M 20 80 H 198 M 28 86 V 12" />
                    <Arrow x1={44} y1={30} x2={68} y2={22} />
                    <Arrow x1={92} y1={24} x2={114} y2={34} />
                    <Arrow x1={144} y1={32} x2={166} y2={20} />
                    <Arrow x1={54} y1={64} x2={74} y2={52} />
                    <Arrow x1={108} y1={64} x2={128} y2={46} />
                    <Arrow x1={164} y1={66} x2={184} y2={52} />
                    <Draw d="M 40 72 C 74 16 142 16 182 58" />
                </>
            );
        case "M11":
            return (
                <>
                    <path
                        className="kb-topic-soft kb-topic-draw"
                        pathLength={1}
                        d="M 26 20 C 70 20 78 48 110 48 M 194 76 C 150 76 142 48 110 48"
                    />
                    <Draw d="M 38 78 C 82 56 72 24 110 48 C 146 72 160 34 186 20" />
                    <path
                        className="kb-topic-soft kb-topic-slide"
                        d="M 110 24 V 72 M 86 48 H 134"
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="110" cy="48" r="4.5" />
                </>
            );
        case "M12":
            return (
                <>
                    <Draw soft d="M 46 48 H 76 M 142 48 H 180" />
                    <path
                        className="kb-topic-soft kb-topic-flow"
                        d="M 84 28 L 126 44 M 84 68 L 126 52"
                    />
                    <circle className="kb-topic-line kb-topic-pop" cx="34" cy="48" r="11" />
                    <circle className="kb-topic-line kb-topic-pop" cx="86" cy="26" r="10" />
                    <circle className="kb-topic-line kb-topic-pop" cx="86" cy="70" r="10" />
                    <circle className="kb-topic-line kb-topic-pop" cx="136" cy="48" r="11" />
                    <circle className="kb-topic-line kb-topic-pop" cx="192" cy="48" r="11" />
                    <text x="34" y="51" textAnchor="middle" className="kb-topic-label">
                        x
                    </text>
                    <text x="86" y="29" textAnchor="middle" className="kb-topic-label">
                        W
                    </text>
                    <text x="86" y="73" textAnchor="middle" className="kb-topic-label">
                        b
                    </text>
                    <text x="136" y="51" textAnchor="middle" className="kb-topic-label">
                        ∂L
                    </text>
                </>
            );
        case "M13": {
            const bars = [
                [38, 14],
                [58, 28],
                [78, 48],
                [98, 60],
                [118, 44],
                [138, 26],
                [158, 13],
            ];
            return (
                <>
                    <Draw soft d="M 24 80 H 198" />
                    {bars.map(([x, height], index) => (
                        <rect
                            key={x}
                            className="kb-topic-grow"
                            x={x}
                            y={80 - height}
                            width="15"
                            height={height}
                            rx="2"
                            fill="currentColor"
                            fillOpacity={0.16 + index * 0.015}
                            stroke="currentColor"
                            strokeOpacity="0.35"
                        />
                    ))}
                    <Draw d="M 28 76 C 58 76 76 14 104 14 C 134 14 152 76 186 76" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="104" cy="14" r="3.5" />
                </>
            );
        }
        case "M14":
            return (
                <>
                    <Draw soft d="M 22 80 H 198 M 30 86 V 12" />
                    <rect
                        className="kb-topic-cell kb-topic-pop"
                        x="34"
                        y="28"
                        width="46"
                        height="36"
                        rx="2"
                    />
                    <rect
                        className="kb-topic-cell kb-topic-slide"
                        x="82"
                        y="20"
                        width="54"
                        height="44"
                        rx="2"
                        style={{ opacity: 0.7 }}
                    />
                    <rect
                        className="kb-topic-soft kb-topic-slide"
                        x="138"
                        y="12"
                        width="44"
                        height="52"
                        rx="2"
                    />
                    <path
                        className="kb-topic-soft kb-topic-slide"
                        d="M 34 70 V 76 H 182 V 70"
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="128" cy="34" r="2.6" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="156" cy="48" r="2.6" />
                </>
            );
        case "M15":
            return (
                <>
                    <Draw soft d="M 22 80 H 198 M 30 86 V 12" />
                    <rect
                        className="kb-topic-area kb-topic-slide"
                        x="96"
                        y="30"
                        width="22"
                        height="46"
                        rx="2"
                    />
                    <Draw d="M 36 76 C 64 76 78 20 106 20 C 140 20 152 76 184 76" />
                    <path
                        className="kb-topic-soft kb-topic-slide"
                        d="M 107 80 V 24"
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="107" cy="20" r="4.5" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="62" cy="76" r="2.4" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="156" cy="76" r="2.4" />
                </>
            );
        case "M16":
            return (
                <>
                    <Draw soft d="M 22 78 H 198" />
                    <Draw d="M 34 74 C 54 74 60 20 86 20 C 110 20 118 74 138 74" />
                    <path
                        className="kb-topic-soft kb-topic-flow"
                        d="M 78 74 C 98 74 104 30 128 30 C 152 30 160 74 184 74"
                    />
                    <Arrow
                        x1={84}
                        y1={14}
                        x2={128}
                        y2={14}
                        className="kb-topic-soft kb-topic-slide"
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="86" cy="20" r="3.5" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="128" cy="30" r="3.5" />
                </>
            );
        case "M17":
            return (
                <>
                    <Draw soft d="M 22 80 H 198 M 30 86 V 12" />
                    <path
                        className="kb-topic-area kb-topic-pop"
                        d="M 152 76 C 164 68 172 38 184 18 L 196 76 Z"
                    />
                    <Draw d="M 30 76 C 62 76 74 18 106 18 C 138 18 150 76 182 76" />
                    <path
                        className="kb-topic-soft kb-topic-flow"
                        d="M 152 16 V 78"
                    />
                    <path
                        className="kb-topic-soft kb-topic-slide"
                        d="M 70 42 H 148 M 82 56 H 136 M 94 70 H 124"
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="106" cy="18" r="4" />
                </>
            );
        case "M18":
            return (
                <>
                    <Draw soft d="M 22 80 H 198 M 30 86 V 12" />
                    <Draw d="M 36 26 C 86 54 130 68 186 74" />
                    <path
                        className="kb-topic-line kb-topic-draw"
                        pathLength={1}
                        d="M 36 24 C 82 66 124 72 154 46 C 170 32 178 26 188 22"
                    />
                    <path
                        className="kb-topic-area kb-topic-slide"
                        d="M 132 56 C 146 52 160 42 172 32 L 172 62 C 158 62 144 60 132 56 Z"
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="154" cy="46" r="3.5" />
                </>
            );
        case "M19":
            return (
                <>
                    <Draw soft d="M 22 86 H 198 M 32 88 V 10" />
                    <path
                        className="kb-topic-area kb-topic-pop"
                        d="M 30 26 Q 110 126 190 26 L 190 12 L 30 12 Z"
                    />
                    <Draw d="M 30 26 Q 110 126 190 26" />
                    <path
                        className="kb-topic-soft kb-topic-slide"
                        d="M 72 84 L 170 38"
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="110" cy="76" r="4.5" />
                    <path
                        className="kb-topic-soft kb-topic-slide"
                        d="M 110 76 V 88"
                    />
                </>
            );
        case "M20": {
            const path = [
                [36, 22],
                [64, 42],
                [92, 32],
                [122, 54],
                [154, 44],
                [174, 58],
            ];
            const d = path
                .map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x} ${y}`)
                .join(" ");
            return (
                <>
                    <ellipse
                        className="kb-topic-soft kb-topic-slide"
                        cx="108"
                        cy="48"
                        rx="66"
                        ry="26"
                        transform="rotate(-12 108 48)"
                    />
                    <ellipse
                        className="kb-topic-soft kb-topic-slide"
                        cx="108"
                        cy="48"
                        rx="42"
                        ry="16"
                        transform="rotate(-12 108 48)"
                    />
                    <Draw d={d} />
                    {path.map(([x, y], index) => (
                        <circle
                            key={`${x}-${y}`}
                            className="kb-topic-dot kb-topic-pop"
                            cx={x}
                            cy={y}
                            r={index === path.length - 1 ? 4 : 2.6}
                        />
                    ))}
                </>
            );
        }
        case "M21":
            return (
                <>
                    <ellipse
                        className="kb-topic-soft kb-topic-slide"
                        cx="110"
                        cy="46"
                        rx="64"
                        ry="25"
                        transform="rotate(-10 110 46)"
                    />
                    <path
                        className="kb-topic-soft kb-topic-flow"
                        d="M 34 22 C 82 28 110 58 176 58"
                    />
                    <Draw d="M 34 22 L 52 38 L 68 30 L 90 54 L 110 44 L 132 66 L 152 50 L 176 58" />
                    <circle
                        className="kb-topic-line kb-topic-pop"
                        cx="176"
                        cy="58"
                        r="6"
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="176" cy="58" r="2.5" />
                </>
            );
        case "M22":
            return (
                <>
                    <Draw soft d="M 22 80 H 198" />
                    <path
                        className="kb-topic-soft kb-topic-slide"
                        d="M 28 54 L 46 40 L 62 52 L 82 30 L 100 46 L 118 22 L 136 50 L 154 34 L 174 58 L 190 42"
                    />
                    <Draw d="M 28 54 L 48 62 L 66 44 L 88 60 L 108 34 L 128 48 L 146 26 L 164 44 L 182 32 L 192 38" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="192" cy="38" r="3.5" />
                </>
            );
        case "M23":
            return (
                <>
                    <Draw d="M 38 42 C 88 46 136 34 182 38" />
                    <Draw d="M 38 76 C 92 82 132 68 182 74" />
                    <path
                        className="kb-topic-soft kb-topic-flow"
                        d="M 38 24 C 90 20 132 30 182 22 M 38 60 C 90 68 134 54 182 54"
                    />
                    {[24, 42, 60, 76].map((y) => (
                        <circle
                            key={`left-${y}`}
                            className="kb-topic-dot kb-topic-pop"
                            cx="38"
                            cy={y}
                            r="3"
                        />
                    ))}
                    {[22, 38, 54, 74].map((y) => (
                        <circle
                            key={`right-${y}`}
                            className="kb-topic-dot kb-topic-pop"
                            cx="182"
                            cy={y}
                            r="3"
                        />
                    ))}
                    <Draw soft d="M 30 88 H 190" />
                </>
            );
        case "M24":
            return (
                <>
                    <Draw soft d="M 22 80 H 198 M 30 86 V 12" />
                    <Draw d="M 28 64 C 58 64 66 26 98 26 C 130 26 142 58 186 58" />
                    <circle
                        className="kb-topic-line kb-topic-draw"
                        pathLength={1}
                        cx="162"
                        cy="30"
                        r="16"
                    />
                    <circle
                        className="kb-topic-soft kb-topic-slide"
                        cx="162"
                        cy="30"
                        r="8"
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="64" cy="56" r="3" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="98" cy="26" r="3.5" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="152" cy="51" r="3" />
                </>
            );
        case "M25":
            return (
                <>
                    <path
                        className="kb-topic-soft kb-topic-slide"
                        d="M 26 70 C 66 38 132 38 196 66 M 32 48 C 76 18 142 20 190 42"
                    />
                    <Draw d="M 46 64 C 92 28 136 58 174 36" />
                    <Draw d="M 110 44 L 148 24" />
                    <path
                        className="kb-topic-dot kb-topic-pop"
                        d={arrowHead(148, 24, Math.atan2(-20, 38))}
                    />
                    <circle className="kb-topic-dot kb-topic-pop" cx="110" cy="44" r="3.5" />
                </>
            );
        case "M26": {
            const bars = [
                [154, 16],
                [163, 34],
                [172, 22],
                [181, 40],
                [190, 14],
            ];
            return (
                <>
                    <Draw d="M 24 52 C 36 14 48 14 60 52 C 72 90 84 90 96 52 C 108 14 120 14 132 52 C 138 64 144 64 150 56" />
                    <path
                        className="kb-topic-soft kb-topic-slide"
                        d="M 24 52 C 34 34 44 34 54 52 C 64 70 74 70 84 52 C 94 34 104 34 114 52 C 124 70 134 70 144 52"
                    />
                    {bars.map(([x, height], index) => (
                        <rect
                            key={x}
                            className="kb-topic-grow"
                            x={x}
                            y={82 - height}
                            width="6"
                            height={height}
                            rx="1.5"
                            fill="currentColor"
                            fillOpacity={0.2 + index * 0.025}
                            stroke="currentColor"
                            strokeOpacity="0.35"
                        />
                    ))}
                    <Draw soft d="M 152 82 H 198" />
                </>
            );
        }
        case "M27":
            return (
                <>
                    <Draw soft d="M 22 86 H 198 M 26 22 V 86" />
                    <path
                        className="kb-topic-soft kb-topic-flow"
                        d="M 36 66 L 186 42"
                    />
                    <Draw d="M 36 66 C 86 86 118 24 186 42" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="36" cy="66" r="3.5" />
                    <circle className="kb-topic-dot kb-topic-pop" cx="186" cy="42" r="3.5" />
                    <circle
                        className="kb-topic-line kb-topic-pop"
                        cx="112"
                        cy="51"
                        r="6.5"
                    />
                </>
            );
        default:
            return <Draw soft d="M 24 48 H 196" />;
    }
}

export function ModuleTopicVisual({
    moduleId,
    className,
}: {
    moduleId: string;
    className?: string;
}) {
    const moduleIndex = Number.parseInt(moduleId.replace("M", ""), 10);
    const phase = modulePhaseIndex(
        Number.isNaN(moduleIndex) ? 0 : moduleIndex,
    );

    return (
        <div
            aria-hidden="true"
            className={`kb-topic-visual${className ? ` ${className}` : ""}`}
            style={{ color: MODULE_PHASE_COLORS[phase] }}
        >
            <svg
                viewBox="0 0 220 96"
                role="presentation"
                focusable="false"
                preserveAspectRatio="xMidYMid meet"
            >
                {motif(moduleId)}
            </svg>
        </div>
    );
}
