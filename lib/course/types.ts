export type InteractiveName =
    | "absolute-value"
    | "function-transform"
    | "unit-circle"
    | "series"
    | "conic"
    | "set-venn"
    | "logic"
    | "binomial"
    | "vector-playground"
    | "matrix-transform"
    | "eigen-explorer"
    | "derivative-explorer"
    | "riemann-integral"
    | "ode-explorer"
    | "gradient-descent"
    | "distribution-explorer"
    | "bayes-update"
    | "softmax-explorer"
    | "fourier-series"
    | "kernel-ridge"
    | "optimal-transport"
    | "fisher-geometry"
    | "tensor-slices"
    | "limit-explorer"
    | "taylor-lab"
    | "vector-field"
    | "autodiff-graph"
    | "clt-convolution"
    | "entropy-explorer"
    | "concentration-bounds"
    | "bias-variance"
    | "optimizer-compare"
    | "brownian-sde"
    | "kernel-gp"
    | "dft-aliasing"
    | "variational-euler";

export type CalloutTone = "insight" | "warning" | "dl";

export type CodeLanguage = "python" | "javascript" | "pseudocode";

export type Task = {
    title: string;
    prompt: string;
    criteria: string[];
    hint?: string;
    solution?: string;
};

export type LadderTier = "warm-up" | "core" | "challenge" | "real-world";

export type LadderProblem = {
    title: string;
    prompt: string;
    hint?: string;
    steps: string[];
    result?: string;
};

export type LadderGroup = {
    tier: LadderTier;
    title: string;
    problems: LadderProblem[];
};

export type ExampleVariant = {
    title: string;
    text: string;
    hint?: string;
    steps?: string[];
    result?: string;
};

export type CodeVariant = {
    title: string;
    prompt: string;
    language: CodeLanguage;
    starter: string;
    solution: string;
    hint?: string;
    checks?: string[];
};

export type PrerequisiteBridgeBlock = {
    type: "prerequisite-bridge";
    title: string;
    intro: string;
    assumes: string[];
    glossary: { term: string; meaning: string }[];
    check: { question: string; answer: string };
    links?: { label: string; href: string }[];
};

export type Block =
    | { type: "p"; text: string }
    | { type: "subheading"; text: string }
    | { type: "formula"; tex: string; label?: string }
    | { type: "list"; ordered?: boolean; items: string[] }
    | {
          type: "table";
          headers: string[];
          rows: string[][];
          caption?: string;
      }
    | { type: "definition"; title: string; text: string; tex?: string }
    | { type: "theorem"; title: string; text: string; tex?: string }
    | {
          type: "example";
          title: string;
          text: string;
          hint?: string;
          steps?: string[];
          result?: string;
          variants?: ExampleVariant[];
      }
    | PrerequisiteBridgeBlock
    | { type: "callout"; tone: CalloutTone; title: string; text: string }
    | { type: "interactive"; name: InteractiveName; caption?: string }
    | {
          type: "quiz";
          question: string;
          options: string[];
          answer: number;
          explanation: string;
      }
    | {
          type: "steps";
          title: string;
          steps: { title: string; text: string }[];
      }
    | { type: "homework"; title?: string; tasks: Task[] }
    | {
          type: "problem-ladder";
          title: string;
          intro?: string;
          groups: LadderGroup[];
      }
    | {
          type: "code";
          title: string;
          prompt: string;
          language: CodeLanguage;
          starter: string;
          solution: string;
          hint?: string;
          checks?: string[];
          variants?: CodeVariant[];
      };

export type LessonSection = {
    id: string;
    title: string;
    blocks: Block[];
};

export type Lesson = {
    id: string;
    slug: string;
    title: string;
    description: string;
    durationMinutes: number;
    level: "beginner" | "intermediate";
    kind?: "lesson" | "checkpoint";
    objectives: string[];
    sections: LessonSection[];
    takeaway?: string;
};

export type Module = {
    id: string;
    layer: number;
    title: string;
    subtitle: string;
    description: string;
    published: boolean;
    lessons: Lesson[];
};

export type LessonLocation = {
    lesson: Lesson;
    module: Module;
    index: number;
    total: number;
    previous?: Lesson & { moduleId: string };
    next?: Lesson & { moduleId: string };
};
