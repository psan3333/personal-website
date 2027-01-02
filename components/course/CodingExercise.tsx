import { InlineText } from "@/components/math/InlineText";
import { CodeActionButtons, CodeAttempt } from "@/components/course/CodeAttempt";
import type { CodeLanguage } from "@/lib/course/types";

const LANGUAGE_LABEL: Record<CodeLanguage, string> = {
    python: "Python",
    javascript: "JavaScript",
    pseudocode: "Pseudocode",
};

export function CodingExercise({
    title,
    prompt,
    language,
    starter,
    solution,
    hint,
    checks = [],
    embedded = false,
    id,
}: {
    title: string;
    prompt: string;
    language: CodeLanguage;
    starter: string;
    solution: string;
    hint?: string;
    checks?: string[];
    embedded?: boolean;
    id?: string;
}) {
    const codeId =
        id ??
        `code-${title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-${
            starter.length
        }`;

    return (
        <section
            data-coding-exercise
            aria-label={`Coding exercise: ${title}`}
            className={
                embedded
                    ? "overflow-hidden bg-kb-surface-1"
                    : "my-8 overflow-hidden rounded-2xl border border-kb-border bg-kb-surface-1"
            }
        >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-kb-border bg-kb-surface-2/45 px-5 py-3">
                <div className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded border border-kb-accent-2/45 font-kb-mono text-[10px] text-kb-accent-2">
                        {"</>"}
                    </span>
                    <h4 className="font-kb-serif text-base text-kb-fg">{title}</h4>
                </div>
                <span className="font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted">
                    Coding lab · {LANGUAGE_LABEL[language]}
                </span>
            </div>

            <div className="space-y-4 p-5">
                <div className="text-[15px] leading-[1.75] text-kb-fg/88">
                    <InlineText text={prompt} />
                </div>

                <CodeAttempt id={codeId} starter={starter} />

                {checks.length > 0 && (
                    <div>
                        <p className="font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted">
                            Self-check
                        </p>
                        <ul className="mt-2 space-y-1.5">
                            {checks.map((check, index) => (
                                <li key={index}>
                                    <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-relaxed text-kb-muted">
                                        <input
                                            type="checkbox"
                                            className="mt-1 h-3.5 w-3.5 shrink-0 accent-[var(--kb-accent)]"
                                        />
                                        <span className="min-w-0 flex-1">
                                            <InlineText text={check} />
                                        </span>
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <CodeActionButtons hasHint={Boolean(hint)} />

                {hint && (
                    <div
                        data-code-hint
                        hidden
                        className="rounded-lg border border-kb-border/80 bg-kb-bg/45 px-3.5 py-2.5 text-sm leading-relaxed text-kb-muted"
                    >
                        <InlineText text={hint} />
                    </div>
                )}

                <div data-code-solution hidden>
                    <p className="mb-1.5 font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-accent-2">
                        Reference solution
                    </p>
                    <pre className="kb-code overflow-x-auto rounded-xl border border-kb-border bg-kb-bg/75 p-3.5 font-kb-mono text-[12.5px] leading-relaxed text-kb-fg/90">
                        <code>{solution}</code>
                    </pre>
                </div>
            </div>
        </section>
    );
}
