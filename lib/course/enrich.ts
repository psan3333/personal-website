import { DEPTH_BY_ID } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/depth";
import { DEPTH_EXPANSION_BY_ID } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/depth/expansion";
import { PEDAGOGY_BY_ID } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/pedagogy";
import {
    callout,
    code,
    example,
    formula,
    interactive,
    list,
    p,
    prerequisiteBridge,
    problemLadder,
    subheading,
} from "@/lib/course/blocks";
import { LESSON_ORDER } from "@/lib/course/lesson-order";
import type { Block, Lesson } from "@/lib/course/types";

export const DEPTH_EXTRA_MINUTES = 8;

const LESSON_BASE_HREF = "/en/tutorials/math/math-for-deep-learning-in-depth/";

function bridgeLinks(lessonId: string) {
    const index = LESSON_ORDER.findIndex((entry) => entry.id === lessonId);
    if (index < 0) return [];
    const current = LESSON_ORDER[index];
    const links: { label: string; href: string }[] = [];
    const seen = new Set<string>();
    const add = (entry: (typeof LESSON_ORDER)[number]) => {
        if (entry.id === lessonId || seen.has(entry.id)) return;
        seen.add(entry.id);
        links.push({
            label: `${entry.id} · ${entry.title}`,
            href: `${LESSON_BASE_HREF}${entry.slug}/`,
        });
    };
    if (index > 0) add(LESSON_ORDER[index - 1]);
    const moduleFirst = LESSON_ORDER.find(
        (entry) =>
            entry.moduleId === current.moduleId &&
            entry.id !== lessonId &&
            LESSON_ORDER.indexOf(entry) < index,
    );
    if (moduleFirst) add(moduleFirst);
    const priorModuleCheckpoint = [...LESSON_ORDER]
        .slice(0, index)
        .reverse()
        .find(
            (entry) =>
                entry.moduleId !== current.moduleId &&
                entry.id.startsWith("C"),
        );
    if (priorModuleCheckpoint) add(priorModuleCheckpoint);
    return links.slice(0, 3);
}

const INTERACTIVE_CAPTIONS: Record<string, string> = {
    "absolute-value": "Drag the centre and radius to see how absolute value measures distance and how the inequality region changes.",
    "autodiff-graph": "Inspect the computation graph and watch how local derivatives combine along each path.",
    "bayes-update": "Shift the prior and likelihood controls and watch the posterior update through Bayes' rule.",
    "bias-variance": "Change model complexity and sample size to see how bias and variance trade off.",
    binomial: "Adjust trials and success probability to compare exact binomial probabilities with their shape.",
    "brownian-sde": "Vary drift, volatility and time step to compare sample paths with the limiting diffusion.",
    "clt-convolution": "Convolve repeated copies of a distribution and watch the sum approach a bell shape.",
    "concentration-bounds": "Move the confidence and tolerance controls to compare exact tails with concentration bounds.",
    conic: "Change the quadratic coefficients to see how eigenvalues determine ellipses, parabolas and hyperbolas.",
    "derivative-explorer": "Scrub the point and compare secant slopes with the tangent derivative.",
    "dft-aliasing": "Change sampling rate and frequency to see how aliasing folds a signal to a lower frequency.",
    "distribution-explorer": "Adjust distribution parameters and compare the density, moments and tail probabilities.",
    "eigen-explorer": "Apply a matrix to vectors and watch eigenvectors keep their direction while stretching or shrinking.",
    "entropy-explorer": "Shift the probability distribution to compare Shannon entropy, cross-entropy and KL divergence.",
    "fisher-geometry": "Move the distribution parameters to see how the Fisher metric stretches local distance.",
    "fourier-series": "Change the number of partial sums and inspect how the approximation approaches a periodic function.",
    "function-transform": "Modify shifts, scales and reflections to track how each transformation changes the graph.",
    "gradient-descent": "Choose a learning rate and starting point to follow gradient steps across the loss surface.",
    "kernel-gp": "Move length-scale and noise controls to see the prior and posterior functions change.",
    "kernel-ridge": "Tune the ridge penalty and kernel width to compare fitted curves and the effect of regularization.",
    "limit-explorer": "Step toward the target and inspect one-sided behavior, including logarithmic scales near singularities.",
    logic: "Toggle propositional variables to evaluate compound statements and spot logical equivalences.",
    "matrix-transform": "Change matrix entries and watch how the transformation moves the basis vectors and a test shape.",
    "ode-explorer": "Adjust coefficients and initial conditions to compare numerical trajectories with the ODE solution.",
    "optimal-transport": "Move the two distributions and compare the transport plan with the optimal cost.",
    "optimizer-compare": "Run optimizers on the same objective and compare their paths and step behavior.",
    "riemann-integral": "Increase the number of rectangles to see Riemann sums converge to the integral.",
    series: "Change the ratio or parameter and inspect partial sums against the convergence threshold.",
    "set-venn": "Toggle set operations to see membership, unions, intersections and complements on a Venn diagram.",
    "taylor-lab": "Change the centre and polynomial degree to compare Taylor approximations with the target function.",
    "tensor-slices": "Slice and permute tensor axes to track how shapes change under matrix and tensor operations.",
    "unit-circle": "Rotate around the unit circle to connect angles, coordinates, sine and cosine.",
    "variational-euler": "Adjust the curve and functional parameters to see which path extremizes the action.",
    "vector-field": "Move the sample point to compare the vector field, flow direction and local linearization.",
    "vector-playground": "Add and scale vectors to inspect sums, projections, lengths and angles in the plane.",
};

function cleanMechanism(text: string) {
    return text
        .replace(
            /^The central mechanism of “[^”]+” is not a single formula but a chain of precise implications:\s*/,
            "",
        )
        .trim();
}

function cleanCaution(text: string) {
    return text
        .replace(/^Watch the hidden hypothesis in “[^”]+”:\s*/, "")
        .trim();
}

function cleanMl(text: string) {
    return text
        .replace(
            /^In modern machine learning, .*? determines how pipelines behave at scale\.\s*/,
            "",
        )
        .trim();
}

const GENERIC_WORKED_STEPS = new Set([
    "Check that the result satisfies the original statement and every domain or shape constraint.",
    "State the conclusion in the same notation used in the prompt.",
]);

function cleanWorkedSteps(steps: string[]) {
    const kept = steps.filter((step) => !GENERIC_WORKED_STEPS.has(step.trim()));
    return kept.length > 0 ? kept : steps;
}

function addExampleVariants(lesson: Lesson): Lesson {
    const pedagogy = PEDAGOGY_BY_ID[lesson.id];
    if (!pedagogy) return lesson;

    return {
        ...lesson,
        sections: lesson.sections.map((section) => ({
            ...section,
            blocks: section.blocks.map((block) => {
                if (block.type !== "example") return block;
                const variants = pedagogy.exampleVariants[block.title];
                if (!variants || variants.length === 0) return block;
                return {
                    ...block,
                    variants: variants.map((variant) => ({
                        title: variant.title,
                        text: variant.prompt,
                        hint: variant.hint,
                        steps: variant.steps,
                        result: variant.result ?? undefined,
                    })),
                };
            }),
        })),
    };
}

/**
 * Adds a prerequisite bridge, carousel variants for every worked example,
 * clean lesson-specific theory/pitfalls, and four progressively harder
 * coding labs. The original lesson content is untouched except that each
 * original worked example receives extra carousel slides.
 */
export function enrichLesson(originalLesson: Lesson): Lesson {
    const spec = DEPTH_BY_ID[originalLesson.id];
    if (!spec) return originalLesson;
    const expansion = DEPTH_EXPANSION_BY_ID[originalLesson.id];
    const pedagogy = PEDAGOGY_BY_ID[originalLesson.id];
    const lesson = addExampleVariants(originalLesson);
    const focus = spec.focus.trim() || originalLesson.title;

    const deepDive = (
        pedagogy
            ? pedagogy.deepDive
            : expansion
              ? expansion.deepDive
              : []
    ).flatMap((subsection) => [
        subheading(subsection.heading),
        ...subsection.paragraphs.map((paragraph) => p(paragraph)),
    ]);

    const extraWorked = pedagogy
        ? []
        : (expansion?.extraWorked ?? []).map((worked) =>
              example(worked.title, worked.prompt, {
                  hint: worked.hint,
                  steps: worked.steps,
                  result: worked.result ?? undefined,
              }),
          );

    const pitfalls = pedagogy
        ? pedagogy.pitfalls
        : (expansion?.pitfalls ?? []);

    const codingSpecs = pedagogy?.coding ?? [spec.coding];
    const [primaryCoding, ...variantCoding] = codingSpecs;

    const interactiveCaption =
        INTERACTIVE_CAPTIONS[spec.interactive.name] ?? spec.interactive.caption;

    const blocks: Block[] = [
        p(cleanMechanism(spec.mechanism)),
        ...(spec.formula ? [formula(spec.formula.tex, spec.formula.label)] : []),
        ...deepDive,
        example(spec.worked.title, spec.worked.prompt, {
            hint: spec.worked.hint,
            steps: cleanWorkedSteps(spec.worked.steps),
            result: spec.worked.result ?? undefined,
            variants: pedagogy
                ? pedagogy.depthWorkedVariants.map((variant) => ({
                      title: variant.title,
                      text: variant.prompt,
                      hint: variant.hint,
                      steps: cleanWorkedSteps(variant.steps),
                      result: variant.result ?? undefined,
                  }))
                : undefined,
        }),
        ...extraWorked,
        ...(pitfalls.length
            ? [
                  subheading("Pitfalls to check before moving on"),
                  list(pitfalls),
              ]
            : []),
        callout("warning", "Where it gets subtle", cleanCaution(spec.caution)),
        callout("dl", "Connection to ML", cleanMl(spec.ml)),
        interactive(spec.interactive.name, interactiveCaption),
        code({
            title: primaryCoding.title,
            prompt: primaryCoding.prompt,
            language: primaryCoding.language,
            starter: primaryCoding.starter,
            solution: primaryCoding.solution,
            hint: primaryCoding.hint,
            checks: primaryCoding.checks,
            variants: variantCoding.map((variant) => ({
                title: variant.title,
                prompt: variant.prompt,
                language: variant.language,
                starter: variant.starter,
                solution: variant.solution,
                hint: variant.hint,
                checks: variant.checks,
            })),
        }),
        ...(expansion?.ladder
            ? [
                  problemLadder(
                      focus,
                      expansion.ladder.groups,
                      expansion.ladder.intro,
                  ),
              ]
            : []),
    ];

    const sections = [
        ...(pedagogy
            ? [
                  {
                      id: "before-you-start",
                      title: "Before you start: prerequisite bridge",
                      blocks: [
                          prerequisiteBridge({
                              title: `Getting ready for ${focus}`,
                              intro: pedagogy.bridge.intro,
                              assumes: pedagogy.bridge.assumes,
                              glossary: pedagogy.bridge.glossary,
                              check: pedagogy.bridge.check,
                              links: bridgeLinks(originalLesson.id),
                          }),
                      ],
                  },
              ]
            : []),
        ...lesson.sections,
        {
            id: "in-depth",
            title: `In depth: ${focus}`,
            blocks,
        },
    ];

    return {
        ...lesson,
        durationMinutes: originalLesson.durationMinutes + DEPTH_EXTRA_MINUTES,
        sections,
    };
}
