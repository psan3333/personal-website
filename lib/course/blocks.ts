import type {
    Block,
    CalloutTone,
    CodeLanguage,
    ExampleVariant,
    InteractiveName,
    LadderGroup,
    PrerequisiteBridgeBlock,
    Task,
} from "@/lib/course/types";

export const p = (text: string): Block => ({ type: "p", text });

export const subheading = (text: string): Block => ({ type: "subheading", text });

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
    options?: { hint?: string; steps?: string[]; result?: string; variants?: ExampleVariant[] },
): Block => ({
    type: "example",
    title,
    text,
    hint: options?.hint,
    steps: options?.steps,
    result: options?.result,
    variants: options?.variants,
});

export const prerequisiteBridge = (
    spec: Omit<PrerequisiteBridgeBlock, "type">,
): Block => ({ type: "prerequisite-bridge", ...spec });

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

export const problemLadder = (
    title: string,
    groups: LadderGroup[],
    intro?: string,
): Block => ({
    type: "problem-ladder",
    title,
    intro,
    groups,
});

export const code = (spec: {
    title: string;
    prompt: string;
    language: CodeLanguage;
    starter: string;
    solution: string;
    hint?: string;
    checks?: string[];
    variants?: {
        title: string;
        prompt: string;
        language: CodeLanguage;
        starter: string;
        solution: string;
        hint?: string;
        checks?: string[];
    }[];
}): Block => ({ type: "code", ...spec });
