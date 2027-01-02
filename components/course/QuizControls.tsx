"use client";

import { useEffect, useRef } from "react";

const OPTION_BASE =
    "border-kb-border bg-kb-surface-2/45 text-kb-fg/90 hover:border-kb-muted/60";
const OPTION_CORRECT =
    "border-kb-success/40 bg-kb-success/[0.06] text-kb-fg";
const OPTION_CHOSEN_CORRECT =
    "border-kb-success/70 bg-kb-success/10 text-kb-fg";
const OPTION_CHOSEN_WRONG =
    "border-kb-danger/60 bg-kb-danger/10 text-kb-fg";
const OPTION_MUTED =
    "border-kb-border/60 bg-transparent text-kb-muted/70";

function setOptionClasses(
    button: HTMLButtonElement,
    classes: string,
) {
    button.className = `flex w-full items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm leading-relaxed transition-colors disabled:cursor-default ${classes}`;
}

/**
 * Small client controller for the server-rendered quiz. Only the answer index
 * crosses the client boundary; question, options and explanation stay on the
 * server as HTML (including KaTeX output).
 */
export function QuizControls({ answer }: { answer: number }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const root = ref.current?.closest<HTMLElement>("[data-quiz]");
        if (!root) return;
        const buttons = Array.from(
            root.querySelectorAll<HTMLButtonElement>("[data-quiz-option]"),
        );
        const reset = root.querySelector<HTMLButtonElement>("[data-quiz-reset]");
        const feedback = root.querySelector<HTMLElement>("[data-quiz-feedback]");
        const correctNode = root.querySelector<HTMLElement>(
            "[data-quiz-correct-feedback]",
        );
        const incorrectNode = root.querySelector<HTMLElement>(
            "[data-quiz-incorrect-feedback]",
        );
        const capture = (node: HTMLElement | null) => {
            if (!node) return "";
            const html = node.innerHTML;
            node.remove();
            return html;
        };
        const correctHtml = capture(correctNode);
        const incorrectHtml = capture(incorrectNode);

        const clear = () => {
            buttons.forEach((button) => {
                button.disabled = false;
                setOptionClasses(button, OPTION_BASE);
            });
            if (reset) reset.hidden = true;
            if (feedback) feedback.replaceChildren();
        };

        const choose = (chosen: number) => {
            const correct = chosen === answer;
            buttons.forEach((button, index) => {
                button.disabled = true;
                if (index === chosen) {
                    setOptionClasses(
                        button,
                        correct ? OPTION_CHOSEN_CORRECT : OPTION_CHOSEN_WRONG,
                    );
                } else if (index === answer) {
                    setOptionClasses(button, OPTION_CORRECT);
                } else {
                    setOptionClasses(button, OPTION_MUTED);
                }
            });
            if (reset) reset.hidden = false;
            if (feedback) {
                feedback.innerHTML = correct ? correctHtml : incorrectHtml;
            }
        };

        const onOptionClick = (event: Event) => {
            const button = (event.target as HTMLElement).closest<HTMLButtonElement>(
                "[data-quiz-option]",
            );
            if (!button || button.disabled) return;
            choose(Number(button.dataset.quizOption));
        };

        const onReset = () => clear();

        root.addEventListener("click", onOptionClick);
        reset?.addEventListener("click", onReset);
        return () => {
            root.removeEventListener("click", onOptionClick);
            reset?.removeEventListener("click", onReset);
        };
    }, [answer]);

    return <div ref={ref} hidden aria-hidden />;
}
