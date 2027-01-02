export function HeroFigure() {
    const ochre = "#D6A756";
    const grid = "#38332E";
    const muted = "#B8AFA4";
    const sage = "#8FB89A";

    // f(x) = 0.34 x^2 + 0.55x - 0.35, plotted in a small editorial graph.
    const f = (x: number) => 0.34 * x * x + 0.55 * x - 0.35;

    const X_MIN = -3.2;
    const X_MAX = 3.2;
    const Y_MIN = -1.2;
    const Y_MAX = 5.2;
    const plot = { left: 46, right: 472, top: 26, bottom: 316 };
    const xToPx = (x: number) =>
        plot.left + ((x - X_MIN) / (X_MAX - X_MIN)) * (plot.right - plot.left);
    const yToPx = (y: number) =>
        plot.bottom - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * (plot.bottom - plot.top);

    const curveStart = -3.05;
    const curveEnd = 3.05;
    const points: string[] = [];
    for (let x = curveStart; x <= curveEnd + 1e-6; x += 0.05) {
        points.push(`${xToPx(x).toFixed(1)},${yToPx(f(x)).toFixed(1)}`);
    }

    // Tangent at x = 1.35: slope = 2*0.34*1.35 + 0.55 = 1.468
    const x0 = 1.35;
    const y0 = f(x0);
    const slope = 2 * 0.34 * x0 + 0.55;
    const tangentX1 = x0 - 1.25;
    const tangentX2 = x0 + 1.25;

    const gridX = [-3, -2, -1, 0, 1, 2, 3];
    const gridY = [-1, 0, 1, 2, 3, 4, 5];

    return (
        <div className="relative">
            <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-kb-accent/[0.045] blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-kb-border bg-kb-surface-1 shadow-2xl shadow-black/30">
                <div className="flex items-center justify-between border-b border-kb-border px-5 py-3.5">
                    <div className="flex items-center gap-2">
                        <span className="kb-status-pulse h-2 w-2 rounded-full bg-kb-accent" />
                        <span className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-muted">
                            Local linear approximation
                        </span>
                    </div>
                    <span className="font-kb-mono text-[10px] text-kb-muted/70">
                        L0.1
                    </span>
                </div>

                <div className="p-3 sm:p-4">
                    <svg
                        viewBox="0 0 500 350"
                        role="img"
                        aria-label="An animated graph of a convex function with a tangent line at a point, illustrating the derivative as a local linear approximation."
                        className="h-auto w-full"
                    >
                        <defs>
                            <linearGradient id="hero-curve-fill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={ochre} stopOpacity="0.2" />
                                <stop offset="100%" stopColor={ochre} stopOpacity="0" />
                            </linearGradient>
                            <clipPath id="hero-plot-clip">
                                <rect
                                    x={plot.left}
                                    y={plot.top}
                                    width={plot.right - plot.left}
                                    height={plot.bottom - plot.top}
                                />
                            </clipPath>
                        </defs>

                        {/* Grid */}
                        {gridX.map((v) => (
                            <line
                                key={`gx-${v}`}
                                x1={xToPx(v)}
                                y1={plot.top}
                                x2={xToPx(v)}
                                y2={plot.bottom}
                                stroke={grid}
                                strokeWidth={v === 0 ? 1.2 : 0.7}
                                strokeDasharray={v === 0 ? undefined : "2 5"}
                            />
                        ))}
                        {gridY.map((v) => (
                            <line
                                key={`gy-${v}`}
                                x1={plot.left}
                                y1={yToPx(v)}
                                x2={plot.right}
                                y2={yToPx(v)}
                                stroke={grid}
                                strokeWidth={v === 0 ? 1.2 : 0.7}
                                strokeDasharray={v === 0 ? undefined : "2 5"}
                            />
                        ))}

                        {/* Axis ticks */}
                        {gridX
                            .filter((v) => v !== 0)
                            .map((v) => (
                                <text
                                    key={`tx-${v}`}
                                    x={xToPx(v)}
                                    y={plot.bottom + 15}
                                    textAnchor="middle"
                                    fill={muted}
                                    fillOpacity="0.55"
                                    fontSize="8.5"
                                    fontFamily="ui-monospace, monospace"
                                >
                                    {v}
                                </text>
                            ))}
                        {gridY
                            .filter((v) => v !== 0)
                            .map((v) => (
                                <text
                                    key={`ty-${v}`}
                                    x={plot.left - 8}
                                    y={yToPx(v) + 3}
                                    textAnchor="end"
                                    fill={muted}
                                    fillOpacity="0.55"
                                    fontSize="8.5"
                                    fontFamily="ui-monospace, monospace"
                                >
                                    {v}
                                </text>
                            ))}

                        <g clipPath="url(#hero-plot-clip)">
                            {/* Area under the curve */}
                            <polygon
                                className="kb-hero-area"
                                points={`${xToPx(curveStart)},${plot.bottom} ${points.join(
                                    " ",
                                )} ${xToPx(curveEnd)},${plot.bottom}`}
                                fill="url(#hero-curve-fill)"
                            />

                            {/* Curve */}
                            <polyline
                                className="kb-hero-curve"
                                pathLength={1}
                                points={points.join(" ")}
                                fill="none"
                                stroke={ochre}
                                strokeWidth={2.4}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />

                            {/* Tangent line */}
                            <line
                                className="kb-dash-flow"
                                x1={xToPx(tangentX1)}
                                y1={yToPx(y0 + slope * (tangentX1 - x0))}
                                x2={xToPx(tangentX2)}
                                y2={yToPx(y0 + slope * (tangentX2 - x0))}
                                stroke={sage}
                                strokeWidth={1.7}
                                strokeDasharray="5 5"
                            />

                            {/* Secant hint */}
                            <line
                                x1={xToPx(x0 - 0.7)}
                                y1={yToPx(f(x0 - 0.7))}
                                x2={xToPx(x0 + 0.7)}
                                y2={yToPx(f(x0 + 0.7))}
                                stroke={muted}
                                strokeWidth={1}
                                strokeDasharray="2 4"
                                opacity="0.5"
                            />

                            {/* Point */}
                            <circle
                                className="kb-ping-ring"
                                cx={xToPx(x0)}
                                cy={yToPx(y0)}
                                r={11}
                                fill="none"
                                stroke={ochre}
                                strokeWidth={1}
                            />
                            <circle cx={xToPx(x0)} cy={yToPx(y0)} r={5} fill={ochre} />
                        </g>

                        {/* Labels */}
                        <text
                            x={xToPx(x0) - 10}
                            y={yToPx(y0) - 17}
                            textAnchor="end"
                            fill={ochre}
                            fontSize="11.5"
                            fontFamily="ui-monospace, monospace"
                        >
                            (x, f(x))
                        </text>
                        <text
                            x={plot.right - 10}
                            y={plot.bottom - 18}
                            textAnchor="end"
                            fill={sage}
                            fontSize="11"
                            fontFamily="ui-monospace, monospace"
                        >
                            slope = f′(x)
                        </text>
                        <text
                            x={xToPx(2.85)}
                            y={yToPx(f(2.85)) - 13}
                            textAnchor="end"
                            fill={ochre}
                            fontSize="14"
                            fontStyle="italic"
                            fontFamily="Georgia, serif"
                        >
                            f(x)
                        </text>

                        {/* Axis labels */}
                        <text
                            x={plot.right + 6}
                            y={plot.bottom + 4}
                            fill={muted}
                            fontSize="10"
                            fontFamily="ui-monospace, monospace"
                        >
                            x
                        </text>
                        <text
                            x={plot.left + 9}
                            y={plot.top + 8}
                            fill={muted}
                            fontSize="10"
                            fontFamily="ui-monospace, monospace"
                        >
                            y
                        </text>
                    </svg>
                </div>

                <div className="border-t border-kb-border bg-kb-surface-2/60 px-5 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="font-kb-serif text-lg leading-tight text-kb-fg">
                                Understand the claim, not just the code.
                            </p>
                            <p className="mt-1 text-xs text-kb-muted">
                                Every formula is paired with a visual, a derivation and a check you can run.
                            </p>
                        </div>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-kb-accent/40 text-sm text-kb-accent">
                            ∂
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
