import { InlineText } from "@/components/math/InlineText";
import { DerivationControls } from "@/components/course/DerivationControls";

export function DerivationSteps({
    title,
    steps,
}: {
    title: string;
    steps: { title: string; text: string }[];
}) {
    return (
        <div
            data-derivation
            data-step-count={steps.length}
            className="rounded-xl border border-kb-border bg-kb-surface-1 p-5"
        >
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-kb-serif text-lg text-kb-fg">{title}</h4>
                <span
                    data-derivation-count
                    className="font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted"
                >
                    1 / {steps.length} steps
                </span>
            </div>

            <ol className="mt-4 space-y-3">
                {steps.map((step, index) => (
                    <li
                        key={index}
                        data-derivation-step
                        hidden={index !== 0}
                        className="flex gap-3 rounded-lg border border-kb-border/80 bg-kb-bg/45 px-3.5 py-3"
                    >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-kb-accent/45 font-kb-mono text-[10px] text-kb-accent">
                            {index + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-kb-fg">
                                <InlineText text={step.title} />
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-kb-muted">
                                <InlineText text={step.text} />
                            </p>
                        </div>
                    </li>
                ))}
            </ol>

            <DerivationControls stepCount={steps.length} />
        </div>
    );
}
