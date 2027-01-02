import type { InteractiveName, LadderGroup } from "@/lib/course/types";

export type CodingSpec = {
    title: string;
    prompt: string;
    language: "python" | "javascript" | "pseudocode";
    starter: string;
    solution: string;
    hint?: string;
    checks?: string[];
};

export type WorkedExampleSpec = {
    title: string;
    prompt: string;
    hint?: string;
    steps: string[];
    result?: string | null;
};

export type DepthSpec = {
    focus: string;
    mechanism: string;
    formula?: { tex: string; label?: string };
    worked: WorkedExampleSpec;
    caution: string;
    ml: string;
    interactive: { name: InteractiveName; caption: string };
    coding: CodingSpec;
};

export type DeepDiveSpec = {
    heading: string;
    paragraphs: string[];
};

export type DepthExpansion = {
    deepDive: DeepDiveSpec[];
    extraWorked: WorkedExampleSpec[];
    pitfalls: string[];
    ladder: {
        intro: string;
        groups: LadderGroup[];
    };
};
