import { InlineText } from "@/components/math/InlineText";
import { QuizControls } from "@/components/course/QuizControls";

/**
 * Server-rendered quiz. Interactive feedback is cloned from hidden
 * server-rendered nodes by a tiny client controller, so the math markup never
 * has to be serialized as React props.
 */
export function Quiz({
    question,
    options,
    answer,
    explanation,
}: {
    question: string;
    options: string[];
    answer: number;
    explanation: string;
}) {
    return (
        <div
            data-quiz
            data-quiz-answer={answer}
            className="rounded-xl border border-kb-border bg-kb-surface-1 p-5"
        >
            <div className="flex items-center justify-between gap-3">
                <span className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                    Quick check
                </span>
                <button
                    type="button"
                    data-quiz-reset
                    hidden
                    className="text-xs text-kb-muted underline decoration-kb-muted/40 underline-offset-4 transition-colors hover:text-kb-fg"
                >
                    Try again
                </button>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-kb-fg">
                <InlineText text={question} />
            </p>

            <div className="mt-4 space-y-2">
                {options.map((option, index) => (
                    <button
                        key={index}
                        type="button"
                        data-quiz-option={index}
                        data-quiz-correct={index === answer ? "true" : "false"}
                        className="flex w-full items-start gap-3 rounded-lg border border-kb-border bg-kb-surface-2/45 px-3.5 py-2.5 text-left text-sm leading-relaxed text-kb-fg/90 transition-colors hover:border-kb-muted/60 disabled:cursor-default"
                    >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current font-kb-mono text-[10px] opacity-75">
                            {String.fromCharCode(65 + index)}
                        </span>
                        <span className="min-w-0 flex-1">
                            <InlineText text={option} />
                        </span>
                    </button>
                ))}
            </div>

            <div data-quiz-feedback aria-live="polite" />

            <div data-quiz-correct-feedback hidden>
                <div className="mt-4 rounded-lg border border-kb-success/40 bg-kb-success/[0.07] px-3.5 py-3 text-sm leading-relaxed text-kb-fg/90">
                    <p className="mb-1 font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted">
                        Correct
                    </p>
                    <p>
                        <InlineText text={explanation} />
                    </p>
                </div>
            </div>
            <div data-quiz-incorrect-feedback hidden>
                <div className="mt-4 rounded-lg border border-kb-warning/40 bg-kb-warning/[0.07] px-3.5 py-3 text-sm leading-relaxed text-kb-fg/90">
                    <p className="mb-1 font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted">
                        Not quite
                    </p>
                    <p>
                        <InlineText text={explanation} />
                    </p>
                </div>
            </div>

            <QuizControls answer={answer} />
        </div>
    );
}
