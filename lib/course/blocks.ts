import type {
    Block,
    CalloutTone,
    InteractiveName,
    Task,
} from "@/lib/course/types";

export const p = (text: string): Block => ({ type: "p", text });

export const formula = (tex: string, label?: string): Block => ({
    type: "formula",
    tex,
    label,
});

export const list = (items: string[], ordered = false): Block => ({
    type: "list",
    items,
    ordered,
});

export const table = (
    headers: string[],
    rows: string[][],
    caption?: string,
): Block => ({ type: "table", headers, rows, caption });

export const definition = (
    title: string,
    text: string,
    tex?: string,
): Block => ({ type: "definition", title, text, tex });

export const theorem = (
    title: string,
    text: string,
    tex?: string,
): Block => ({ type: "theorem", title, text, tex });

export const example = (
    title: string,
    text: string,
    options?: { steps?: string[]; result?: string },
): Block => ({
    type: "example",
    title,
    text,
    steps: options?.steps,
    result: options?.result,
});

export const callout = (
    tone: CalloutTone,
    title: string,
    text: string,
): Block => ({ type: "callout", tone, title, text });

export const interactive = (
    name: InteractiveName,
    caption?: string,
): Block => ({ type: "interactive", name, caption });

export const quiz = (
    question: string,
    options: string[],
    answer: number,
    explanation: string,
): Block => ({ type: "quiz", question, options, answer, explanation });

export const steps = (
    title: string,
    items: { title: string; text: string }[],
): Block => ({ type: "steps", title, steps: items });

export const homework = (tasks: Task[], title?: string): Block => ({
    type: "homework",
    title,
    tasks,
});
