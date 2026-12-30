export function HeroFigure() {
    const ochre = "#D6A756";
    const grid = "#38332E";
    const muted = "#B8AFA4";
    const sage = "#8FB89A";

    // f(x) = 0.34 x^2 + 0.55x - 0.35, plotted in a small editorial graph.
    const f = (x: number) => 0.34 * x * x + 0.55 * x - 0.35;
    const xToPx = (x: number) => 250 + x * 52;
    const yToPx = (y: number) => 235 - y * 52;

    const points: string[] = [];
    for (let x = -3.8; x <= 3.8; x += 0.08) {
        points.push(`${xToPx(x).toFixed(1)},${yToPx(f(x)).toFixed(1)}`);
    }

    // Tangent at x = 1.5: slope = 2*0.34*1.5 + 0.55 = 1.57
    const x0 = 1.5;
    const y0 = f(x0);
    const slope = 2 * 0.34 * x0 + 0.55;
    const tangentX1 = x0 - 1.7;
    const tangentX2 = x0 + 1.25;

    return (
        <div className="relative">
            <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-kb-accent/[0.045] blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-kb-border bg-kb-surface-1 shadow-2xl shadow-black/30">
                <div className="flex items-center justify-between border-b border-kb-border px-5 py-3.5">
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-kb-accent" />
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
                        aria-label="A graph of a convex function with a tangent line at a point, illustrating the derivative as a local linear approximation."
                        className="h-auto w-full"
                    >
                        <defs>
                            <linearGradient id="hero-curve-fill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={ochre} stopOpacity="0.16" />
                                <stop offset="100%" stopColor={ochre} stopOpacity="0" />
                            </linearGradient>
                        </defs>

                        {/* Grid */}
                        {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
                            <g key={v}>
                                <line
                                    x1={xToPx(v)}
                                    y1={20}
                                    x2={xToPx(v)}
                                    y2={330}
                                    stroke={grid}
                                    strokeWidth={v === 0 ? 1.2 : 0.7}
                                    strokeDasharray={v === 0 ? undefined : "2 5"}
                                />
                                <line
                                    x1={40}
                                    y1={yToPx(v)}
                                    x2={460}
                                    y2={yToPx(v)}
                                    stroke={grid}
                                    strokeWidth={v === 0 ? 1.2 : 0.7}
                                    strokeDasharray={v === 0 ? undefined : "2 5"}
                                />
                            </g>
                        ))}

                        {/* Area under the curve */}
                        <polygon
                            points={`${xToPx(-3.8)},${yToPx(0)} ${points.join(" ")} ${xToPx(3.8)},${yToPx(0)}`}
                            fill="url(#hero-curve-fill)"
                        />

                        {/* Curve */}
                        <polyline
                            points={points.join(" ")}
                            fill="none"
                            stroke={ochre}
                            strokeWidth={2.4}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                        {/* Tangent line */}
                        <line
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
                            x1={xToPx(x0 - 0.8)}
                            y1={yToPx(f(x0 - 0.8))}
                            x2={xToPx(x0 + 0.8)}
                            y2={yToPx(f(x0 + 0.8))}
                            stroke={muted}
                            strokeWidth={1}
                            strokeDasharray="2 4"
                            opacity="0.55"
                        />

                        {/* Point */}
                        <circle cx={xToPx(x0)} cy={yToPx(y0)} r={5} fill={ochre} />
                        <circle
                            cx={xToPx(x0)}
                            cy={yToPx(y0)}
                            r={11}
                            fill="none"
                            stroke={ochre}
                            strokeWidth={1}
                            opacity={0.45}
                        />

                        {/* Labels */}
                        <text
                            x={xToPx(x0) - 6}
                            y={yToPx(f(x0)) - 18}
                            fill={ochre}
                            fontSize="12"
                            fontFamily="ui-monospace, monospace"
                        >
                            (x, f(x))
                        </text>
                        <text
                            x={xToPx(x0 + 0.63)}
                            y={yToPx(f(x0)) + 36}
                            fill={sage}
                            fontSize="11"
                            fontFamily="ui-monospace, monospace"
                        >
                            slope = f′(x)
                        </text>
                        <text
                            x={xToPx(3.15)}
                            y={yToPx(f(3.15)) - 16}
                            fill={ochre}
                            fontSize="13"
                            fontStyle="italic"
                            fontFamily="Georgia, serif"
                        >
                            f(x)
                        </text>

                        {/* Axis labels */}
                        <text x={456} y={250} fill={muted} fontSize="10" fontFamily="ui-monospace, monospace">
                            x
                        </text>
                        <text x={262} y={26} fill={muted} fontSize="10" fontFamily="ui-monospace, monospace">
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
