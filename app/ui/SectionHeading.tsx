import type { ReactNode } from "react";

export function SectionHeading({
    index,
    eyebrow,
    title,
    accent,
    description,
}: {
    index: string;
    eyebrow: string;
    title: ReactNode;
    accent?: ReactNode;
    description?: ReactNode;
}) {
    return (
        <div className="max-w-3xl">
            <div className="flex items-center gap-3 font-pl-mono text-[10px] uppercase tracking-[0.22em] text-pl-fg-subtle">
                <span className="text-pl-accent">[{index}]</span>
                <span
                    className="h-px w-8 bg-pl-border-strong"
                    aria-hidden="true"
                />
                <span>{eyebrow}</span>
            </div>
            <h2 className="mt-5 text-[clamp(2.15rem,5vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-pl-fg">
                {title}
                {accent ? (
                    <>
                        {" "}
                        <span className="text-pl-accent">{accent}</span>
                    </>
                ) : null}
            </h2>
            {description ? (
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-pl-fg-muted md:text-lg">
                    {description}
                </p>
            ) : null}
        </div>
    );
}
