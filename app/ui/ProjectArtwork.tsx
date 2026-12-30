const accent = "var(--pl-accent)";
const accent2 = "var(--pl-accent-2)";
const warning = "var(--pl-warning)";
const border = "var(--pl-border-strong)";
const muted = "var(--pl-fg-subtle)";

export function ProjectArtwork({ slug }: { slug: string }) {
    const patternId = `pl-grid-${slug}`;

    return (
        <svg
            viewBox="0 0 640 360"
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-hidden="true"
            focusable="false"
        >
            <defs>
                <pattern
                    id={patternId}
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                >
                    <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke={border}
                        strokeWidth="0.6"
                        opacity="0.42"
                    />
                </pattern>
            </defs>

            <rect width="640" height="360" fill={patternId ? `url(#${patternId})` : "none"} />

            {slug === "flat" ? (
                <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path
                        d="M 48 286 C 150 246 222 300 318 236 C 402 180 488 214 596 132"
                        stroke={accent}
                        strokeWidth="1.4"
                        strokeDasharray="5 8"
                        opacity="0.55"
                    />
                    <g stroke={border} strokeWidth="1.2" opacity="0.85">
                        <rect x="102" y="178" width="96" height="118" />
                        <rect x="206" y="124" width="122" height="172" />
                        <rect x="336" y="196" width="78" height="100" />
                        <rect x="422" y="154" width="104" height="142" />
                    </g>
                    <g stroke={accent} strokeWidth="1.2" opacity="0.8">
                        <path d="M 102 202 H 198 M 102 226 H 198 M 102 250 H 198" />
                        <path d="M 206 152 H 328 M 206 180 H 328 M 206 208 H 328 M 206 236 H 328 M 206 264 H 328" />
                        <path d="M 422 180 H 526 M 422 206 H 526 M 422 232 H 526 M 422 258 H 526" />
                    </g>
                    <g stroke={accent2} strokeWidth="1.5">
                        <path d="M 244 248 V 202 L 267 184 L 290 202 V 248 Z" />
                        <circle cx="267" cy="222" r="8" />
                    </g>
                    <g stroke={warning} strokeWidth="1.5">
                        <circle cx="483" cy="104" r="18" />
                        <circle cx="483" cy="104" r="31" opacity="0.4" />
                        <circle cx="483" cy="104" r="5" fill={warning} stroke="none" />
                        <path d="M 483 135 V 154" />
                    </g>
                    <g stroke={muted} strokeWidth="1" opacity="0.65">
                        <path d="M 48 48 H 178 M 48 48 V 64" />
                        <path d="M 592 312 H 462 M 592 312 V 296" />
                        <text x="48" y="84" fill={muted} stroke="none" fontSize="10" fontFamily="monospace" letterSpacing="2">
                            GEO.GRID / 55.75N
                        </text>
                    </g>
                </g>
            ) : null}

            {slug === "schedule" ? (
                <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <g stroke={border} strokeWidth="1.1" opacity="0.85">
                        <path d="M 72 64 V 286 H 576" />
                        <path d="M 72 118 H 576 M 72 172 H 576 M 72 228 H 576" opacity="0.5" />
                        <path d="M 160 64 V 286 M 248 64 V 286 M 336 64 V 286 M 424 64 V 286 M 512 64 V 286" opacity="0.5" />
                    </g>
                    <g stroke={accent} strokeWidth="1" opacity="0.82">
                        {[92, 132, 110, 164, 142, 194, 174].map((height, index) => (
                            <rect
                                key={height}
                                x={104 + index * 66}
                                y={286 - height}
                                width="34"
                                height={height}
                                fill={`color-mix(in srgb, ${accent} ${index % 2 === 0 ? "18%" : "8%"}, transparent)`}
                            />
                        ))}
                    </g>
                    <path
                        d="M 112 236 L 178 200 L 244 212 L 310 156 L 376 170 L 442 112 L 508 132 L 564 88"
                        stroke={accent2}
                        strokeWidth="2"
                    />
                    <g fill={accent2} stroke="none">
                        {[112, 178, 244, 310, 376, 442, 508, 564].map((x, index) => (
                            <circle
                                key={x}
                                cx={x}
                                cy={[236, 200, 212, 156, 170, 112, 132, 88][index]}
                                r="3.2"
                            />
                        ))}
                    </g>
                    <g stroke={warning} strokeWidth="1.3">
                        <rect x="436" y="34" width="118" height="60" rx="2" />
                        <path d="M 436 52 H 554 M 466 34 V 24 M 524 34 V 24" />
                        <path d="M 452 72 H 480 M 494 72 H 520" opacity="0.7" />
                    </g>
                    <text x="72" y="322" fill={muted} fontSize="10" fontFamily="monospace" letterSpacing="2">
                        ANALYTICS.OS / WEEK 27
                    </text>
                </g>
            ) : null}

            {slug === "collab-bot" ? (
                <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <g stroke={border} strokeWidth="1.2" opacity="0.8">
                        <path d="M 320 176 L 320 76 M 320 176 L 468 112 M 320 176 L 512 236 M 320 176 L 320 294 M 320 176 L 166 240 M 320 176 L 144 106" />
                    </g>
                    <g stroke={accent} strokeWidth="1.4">
                        <path d="M 320 138 L 354 158 V 198 L 320 218 L 286 198 V 158 Z" fill="color-mix(in srgb, var(--pl-accent) 10%, transparent)" />
                        <path d="M 306 178 H 334 M 320 164 V 192" />
                    </g>
                    <g fill="var(--pl-surface-2)" stroke={accent2} strokeWidth="1.5">
                        <circle cx="320" cy="76" r="14" />
                        <circle cx="468" cy="112" r="12" />
                        <circle cx="512" cy="236" r="16" />
                        <circle cx="320" cy="294" r="13" />
                        <circle cx="166" cy="240" r="15" />
                        <circle cx="144" cy="106" r="11" />
                    </g>
                    <g fill={accent2} stroke="none">
                        <circle cx="320" cy="76" r="3" />
                        <circle cx="468" cy="112" r="2.5" />
                        <circle cx="512" cy="236" r="3" />
                        <circle cx="320" cy="294" r="2.5" />
                        <circle cx="166" cy="240" r="3" />
                        <circle cx="144" cy="106" r="2.5" />
                    </g>
                    <g stroke={warning} strokeWidth="1.3">
                        <path d="M 92 162 H 204 V 198 H 138 L 120 214 V 198 H 92 Z" />
                        <path d="M 114 176 H 182 M 114 186 H 162" opacity="0.7" />
                        <path d="M 436 256 H 548 V 292 H 500 L 482 308 V 292 H 436 Z" />
                        <path d="M 458 270 H 526 M 458 280 H 504" opacity="0.7" />
                    </g>
                    <text x="48" y="322" fill={muted} fontSize="10" fontFamily="monospace" letterSpacing="2">
                        NODE.NETWORK / 06 PEERS
                    </text>
                </g>
            ) : null}

            {slug === "antibs" ? (
                <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="86" y="58" width="468" height="244" rx="4" stroke={border} strokeWidth="1.2" />
                    <path d="M 86 92 H 554" stroke={border} strokeWidth="1.2" />
                    <g fill={muted} stroke="none">
                        <circle cx="108" cy="75" r="3" />
                        <circle cx="122" cy="75" r="3" />
                        <circle cx="136" cy="75" r="3" />
                    </g>
                    <g stroke={border} strokeWidth="1" opacity="0.85">
                        {[0, 1, 2].map((row) =>
                            [0, 1, 2, 3].map((col) => (
                                <rect
                                    key={`${row}-${col}`}
                                    x={118 + col * 104}
                                    y={118 + row * 54}
                                    width="84"
                                    height="38"
                                    fill="color-mix(in srgb, var(--pl-surface-2) 55%, transparent)"
                                />
                            )),
                        )}
                    </g>
                    <g stroke={accent} strokeWidth="1.3">
                        <rect x="326" y="172" width="84" height="38" fill="color-mix(in srgb, var(--pl-accent) 10%, transparent)" />
                        <path d="M 344 191 H 392" />
                    </g>
                    <g stroke={warning} strokeWidth="1.6">
                        <circle cx="434" cy="191" r="46" fill="color-mix(in srgb, var(--pl-warning) 7%, transparent)" />
                        <path d="M 402 159 L 466 223" />
                    </g>
                    <g stroke={accent2} strokeWidth="1.5">
                        <path d="M 228 224 L 246 242 L 278 204" />
                    </g>
                    <path d="M 484 236 L 510 256 L 496 270 L 470 250 Z" fill={accent} stroke={accent} strokeWidth="1" />
                    <text x="86" y="332" fill={muted} fontSize="10" fontFamily="monospace" letterSpacing="2">
                        BLOCKLIST.ENGINE / CHROMIUM
                    </text>
                </g>
            ) : null}
        </svg>
    );
}
