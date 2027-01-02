import type { CodingSpec, DeepDiveSpec, WorkedExampleSpec } from "@/lib/course/depth";

export type PrerequisiteBridgeSpec = {
    /** Plain-language orientation written for a reader with no prior exposure to this topic. */
    intro: string;
    /** The handful of earlier facts or skills the lesson genuinely relies on. */
    assumes: string[];
    /** Terms a newcomer must be able to decode before starting. */
    glossary: { term: string; meaning: string }[];
    /** A tiny warm-up with a worked answer. */
    check: { question: string; answer: string };
};

export type LessonPedagogy = {
    bridge: PrerequisiteBridgeSpec;
    /** Clean, lesson-specific theory bridge that replaces generic filler. */
    deepDive: DeepDiveSpec[];
    /**
     * Extra carousel examples keyed by the exact title of each original worked
     * example in the lesson source. Each entry must contain exactly 3 variants.
     */
    exampleVariants: Record<string, WorkedExampleSpec[]>;
    /** Exactly 3 additional variants for the lesson's depth worked example. */
    depthWorkedVariants: WorkedExampleSpec[];
    /** Lesson-specific pitfalls that replace repeated template bullets. */
    pitfalls: string[];
    /** Exactly 4 progressively harder coding labs on the lesson topic. */
    coding: CodingSpec[];
};
