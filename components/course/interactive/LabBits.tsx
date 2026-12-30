"use client";

export function LabSlider({
    label,
    value,
    min,
    max,
    step,
    onChange,
    format,
}: {
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    onChange: (value: number) => void;
    format?: (value: number) => string;
}) {
    return (
        <label className="block">
            <span className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-medium tracking-wide text-kb-muted">
                    {label}
                </span>
                <span className="font-kb-mono text-xs text-kb-accent">
                    {format ? format(value) : value.toFixed(2)}
                </span>
            </span>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(event) => onChange(Number(event.target.value))}
                className="kb-range mt-2.5"
            />
        </label>
    );
}

export function LabButton({
    active,
    onClick,
    children,
}: {
    active?: boolean;
    onClick: () => void;
    children: React.ReactNode;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={active}
            className={
                active
                    ? "rounded-md border border-kb-accent/60 bg-kb-accent/15 px-2.5 py-1.5 font-kb-mono text-[11px] text-kb-accent transition-colors"
                    : "rounded-md border border-kb-border bg-kb-surface-2/60 px-2.5 py-1.5 font-kb-mono text-[11px] text-kb-muted transition-colors hover:border-kb-muted/60 hover:text-kb-fg"
            }
        >
            {children}
        </button>
    );
}

export function formatNumber(value: number, digits = 2): string {
    if (!Number.isFinite(value)) return value > 0 ? "∞" : "−∞";
    if (Math.abs(value) < 10 ** -(digits + 1)) return "0";
    return value.toFixed(digits).replace("-", "−");
}

export function LabNumber({
    label,
    value,
    min,
    max,
    step = 0.1,
    onChange,
    suffix,
}: {
    label: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    onChange: (value: number) => void;
    suffix?: string;
}) {
    return (
        <label className="block">
            <span className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-medium tracking-wide text-kb-muted">
                    {label}
                </span>
                {suffix && (
                    <span className="font-kb-mono text-[10px] text-kb-muted/70">
                        {suffix}
                    </span>
                )}
            </span>
            <input
                type="number"
                value={Number.isFinite(value) ? Number(value.toFixed(3)) : 0}
                min={min}
                max={max}
                step={step}
                onChange={(event) => {
                    const raw = Number(event.target.value);
                    if (!Number.isFinite(raw)) return;
                    const clamped = Math.min(max, Math.max(min, raw));
                    onChange(clamped);
                }}
                className="mt-2 w-full rounded-md border border-kb-border bg-kb-bg/70 px-2.5 py-1.5 font-kb-mono text-xs text-kb-fg outline-none transition-colors focus:border-kb-accent/70"
            />
        </label>
    );
}

export function LabSelect<T extends string>({
    label,
    value,
    options,
    onChange,
}: {
    label: string;
    value: T;
    options: { value: T; label: string }[];
    onChange: (value: T) => void;
}) {
    return (
        <label className="block">
            <span className="text-xs font-medium tracking-wide text-kb-muted">
                {label}
            </span>
            <select
                value={value}
                onChange={(event) => onChange(event.target.value as T)}
                className="mt-2 w-full rounded-md border border-kb-border bg-kb-bg/70 px-2.5 py-1.5 font-kb-mono text-xs text-kb-fg outline-none transition-colors focus:border-kb-accent/70"
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </label>
    );
}

export function LabReadout({
    label,
    value,
    accent,
}: {
    label: string;
    value: string;
    accent?: boolean;
}) {
    return (
        <div className="rounded-lg border border-kb-border bg-kb-surface-2/50 px-3 py-2.5">
            <div className="text-[11px] uppercase tracking-wider text-kb-muted">
                {label}
            </div>
            <div
                className={`mt-1 font-kb-mono text-sm ${
                    accent ? "text-kb-accent" : "text-kb-fg"
                }`}
            >
                {value}
            </div>
        </div>
    );
}
