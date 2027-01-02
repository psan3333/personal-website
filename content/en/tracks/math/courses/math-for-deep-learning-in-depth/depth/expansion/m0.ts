import type { DepthExpansion } from "@/lib/course/depth";

export const m0Expansion: Record<string, DepthExpansion> = {
    "L0.1": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Orientation material is easy to skim and costly to skip: it sets the standard for what counts as an explanation, which notation is being quantified, and how a numerical claim is verified. In this module the real object of study is the habit of turning a sentence from a paper into a typed mathematical statement and then into a falsifiable computation. For “Why Deep Math for Deep Learning”, anchor every manipulation in the display labelled “Gradient descent — one line, many assumptions”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Explain the difference between using a model and understanding a theoretical claim about it. Connect common paper questions to the mathematical tools that answer them. Describe how theory, visuals, computation and practice fit together in every lesson.",
                    "A compact orientation is this: Deep learning papers are arguments, not just recipes. The rest of this course teaches the objects, language and proof habits needed to reconstruct those arguments — and to notice when they break. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Practice here means slowing down: write one claim in symbols, list its hypotheses, implement one small numerical check, and record the result with enough detail that another reader could reproduce it. These habits make every later theorem easier to audit and every experiment easier to debug. The danger with “Why Deep Math for Deep Learning” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Translate a claim into assumptions”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Assumptions hidden in a convergence claim",
                "prompt": "A blog post claims: \"Adam always converges to the global minimum.\" Rewrite the claim as a precise if-then statement and name two assumptions that a rigorous theorem would need.",
                "hint": "Separate the algorithm, the function class and the meaning of convergence into three slots.",
                "steps": [
                    "A precise template is: if the objective $f$ belongs to a stated class (for example $L$-smooth and bounded below), the stochastic gradients satisfy stated unbiasedness and variance conditions, and the step-size schedule is chosen accordingly, then with probability one (or in expectation) the iterates reach a stationary point or a global minimizer.",
                    "The original sentence omits the function class, the noise model, the step schedule and even what \"converges\" means; for a nonconvex neural network objective, a stationary point need not be a global minimum.",
                    "The mathematical objects involved are the objective $f$, the stochastic oracle for $\\nabla f$, the step sizes $\\eta_t$ and the mode of convergence of $\\theta_t$."
                ],
                "result": "The claim is not a theorem as written; a rigorous version must quantify over an admissible class of objectives, an oracle model, a learning-rate schedule and a precise convergence mode."
            },
            {
                "title": "Gradient-descent sanity check for a quadratic",
                "prompt": "For $f(\\theta)=\\frac12(\\theta-3)^2$ with $\\theta_0=0$ and $\\eta=0.1$, compute $\\theta_3$ and decide whether the computation confirms or disproves convergence in general.",
                "hint": "Update by $\\theta_{t+1}=\\theta_t-\\eta f'(\\theta_t)$ with $f'(\\theta)=\\theta-3$.",
                "steps": [
                    "The recursion is $\\theta_{t+1}=\\theta_t-0.1(\\theta_t-3)=0.9\\theta_t+0.3$.",
                    "Starting from $0$ gives $\\theta_1=0.3$, $\\theta_2=0.57$ and $\\theta_3=0.813$; the exact fixed point is $\\theta^*=3$ and the error shrinks by factor $0.9$ each step.",
                    "This verifies the predicted convergence on one quadratic, but one trajectory on one function is evidence about this instance only; a proof needs an argument valid for every admissible objective and every starting point."
                ],
                "result": "$\\theta_3=0.813$, with $\\theta_t\\to 3$ geometrically because $|1-\\eta|=0.9<1$; the experiment illustrates, but does not prove, a general convergence theorem."
            }
        ],
        "pitfalls": [
            "Applying “Gradient descent — one line, many assumptions” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Why Deep Math for Deep Learning”: When you meet a theorem in a paper, underline its hypotheses and ask whether the model or algorithm in the paper actually satisfies them. Most gaps between theory and practice hide in the assumptions.",
            "Skipping the type, domain or quantifier audit for “Why Deep Math for Deep Learning”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Why Deep Math for Deep Learning”: Returns a pair (mean, finite-difference derivative)."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Why Deep Math for Deep Learning”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Gradient descent — one line, many assumptions”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Gradient descent — one line, many assumptions” asserts in “Why Deep Math for Deep Learning”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Why Deep Math for Deep Learning” is not a single formula but a chain of precise implications: Explain the difference between using a model and understanding a theoretical claim about it.",
                                "Read the display “Gradient descent — one line, many assumptions” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Explain the difference between using a model and understanding a theoretical claim about it. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Gradient descent — one line, many assumptions” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Gradient descent — one line, many assumptions” in “Why Deep Math for Deep Learning”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Gradient descent — one line, many assumptions”. Use the first objective as a checklist: Explain the difference between using a model and understanding a theoretical claim about it.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Why Deep Math for Deep Learning”: When you meet a theorem in a paper, underline its hypotheses and ask whether the model or algorithm in the paper actually satisfies them. Most gaps between theory and practice hide in the assumptions.",
                                "Repair the argument by restoring the missing hypothesis before applying “Gradient descent — one line, many assumptions”; otherwise the conclusion does not follow even if the algebra appears to go through."
                            ],
                            "result": "A complete answer supplies a checked instance and a near miss that isolates the hypothesis named in the caution, together with the repair."
                        }
                    ]
                },
                {
                    "tier": "core",
                    "title": "Reconstruct and audit the canonical calculation",
                    "problems": [
                        {
                            "title": "Reconstruct the derivation",
                            "prompt": "Rebuild the main derivation behind “Gradient descent — one line, many assumptions” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Why Deep Math for Deep Learning” is not a single formula but a chain of precise implications: Explain the difference between using a model and understanding a theoretical claim about it.",
                                "Connect common paper questions to the mathematical tools that answer them.",
                                "Deep learning papers are arguments, not just recipes.",
                                "The rest of this course teaches the objects, language and proof habits needed to reconstruct those arguments — and to notice when they break.",
                                "Package the derivation as the display “Gradient descent — one line, many assumptions”, then verify that the final step matches the formal anchor: The central mechanism of “Why Deep Math for Deep Learning” is not a single formula but a chain of precise implications: Explain the difference between using a model and understanding a theoretical claim about it."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Gradient descent — one line, many assumptions” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Translate a claim into assumptions” is correct by matching each of its transitions to “Gradient descent — one line, many assumptions”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Translate a claim into assumptions” obtains: Does \"converges\" mean $\\mathcal{L}(\\theta_t) \\to \\mathcal{L}^*$, $\\|\\nabla \\mathcal{L}(\\theta_t)\\| \\to 0$, or almost-sure convergence of the iterates?",
                                "Each transition must respect the types and hypotheses in “Gradient descent — one line, many assumptions”. The subtle failure to test is: Watch the hidden hypothesis in “Why Deep Math for Deep Learning”: When you meet a theorem in a paper, underline its hypotheses and ask whether the model or algorithm in the paper actually satisfies them. Most gaps between theory and practice hide in the assumptions.",
                                "Implement or outline the diagnostic in “Coding lab: Why Deep Math for Deep Learning”. Verify Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4."
                            ],
                            "result": "The audit matches every transition of “Translate a claim into assumptions” to “Gradient descent — one line, many assumptions”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Why Deep Math for Deep Learning” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Why Deep Math for Deep Learning”: When you meet a theorem in a paper, underline its hypotheses and ask whether the model or algorithm in the paper actually satisfies them. Most gaps between theory and practice hide in the assumptions.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Gradient descent — one line, many assumptions” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Gradient descent — one line, many assumptions” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Gradient descent — one line, many assumptions”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Translate a claim into assumptions” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Translate a claim into assumptions”, whose outcome is: Does \"converges\" mean $\\mathcal{L}(\\theta_t) \\to \\mathcal{L}^*$, $\\|\\nabla \\mathcal{L}(\\theta_t)\\| \\to 0$, or almost-sure convergence of the iterates?",
                                "Perturb a single input or parameter and read the predicted scaling from “Gradient descent — one line, many assumptions”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Returns a pair (mean, finite-difference derivative)."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Gradient descent — one line, many assumptions”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Why Deep Math for Deep Learning” into a concrete modelling task. The lesson's connection is: “This course does not contain standalone machine learning modules. Instead, a loss function appears as an example of convexity, a softmax Jacobian appears as a matrix-calculus exercise, and a generalization claim appears as an application of concentration inequalities.” Specify the data or distribution, the quantity computed using “Gradient descent — one line, many assumptions”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: This course does not contain standalone machine learning modules. Instead, a loss function appears as an example of convexity, a softmax Jacobian appears as a matrix-calculus exercise, and a generalization claim appears as an application of concentration inequalities.",
                                "Map every component of the model to an object in “Gradient descent — one line, many assumptions”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Why Deep Math for Deep Learning”. Validate it with: Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Why Deep Math for Deep Learning”: When you meet a theorem in a paper, underline its hypotheses and ask whether the model or algorithm in the paper actually satisfies them. Most gaps between theory and practice hide in the assumptions.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Gradient descent — one line, many assumptions”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Why Deep Math for Deep Learning”. Choose one prerequisite idea from Orientation, Notation & Study Method, combine it explicitly with “Gradient descent — one line, many assumptions”, implement or outline “Coding lab: Why Deep Math for Deep Learning”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Before the first theorem, you need a map. This module shows what theory buys you when reading DL papers, teaches the notation papers assume, and builds a repeatable study loop plus a numerical sanity-check workflow.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Gradient descent — one line, many assumptions” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Why Deep Math for Deep Learning” and run the checks: Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Why Deep Math for Deep Learning”: When you meet a theorem in a paper, underline its hypotheses and ask whether the model or algorithm in the paper actually satisfies them. Most gaps between theory and practice hide in the assumptions.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Orientation, Notation & Study Method to “Gradient descent — one line, many assumptions”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L0.2": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Orientation material is easy to skim and costly to skip: it sets the standard for what counts as an explanation, which notation is being quantified, and how a numerical claim is verified. In this module the real object of study is the habit of turning a sentence from a paper into a typed mathematical statement and then into a falsifiable computation. For “Mathematical Notation”, anchor every manipulation in the display labelled “Domain, codomain and the rule x ↦ f(x)”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Read and write sets, tuples, products and maps without ambiguity. Distinguish an object's type from its value: scalars, vectors, matrices, tensors and shapes. Decode indexed sums, products and quantified statements such as limits and definitions.",
                    "A compact orientation is this: Good notation is a type system for ideas: it tells you what objects exist, what operations are legal and which dependencies a statement hides. Before solving a problem, unpack the notation into objects, shapes and quantifiers. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Practice here means slowing down: write one claim in symbols, list its hypotheses, implement one small numerical check, and record the result with enough detail that another reader could reproduce it. These habits make every later theorem easier to audit and every experiment easier to debug. The danger with “Mathematical Notation” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Expand and factor”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Shape audit of a small token block",
                "prompt": "Let $X\\in\\mathbb{R}^{8\\times 12}$ be a batch of $8$ sequences with $12$ features, $W_Q\\in\\mathbb{R}^{12\\times 6}$ and $W_K\\in\\mathbb{R}^{12\\times 4}$. Which products are defined: $XW_Q$, $XW_K$, $XW_QW_K^T$, $X^TX$? Give each defined shape.",
                "hint": "Write dimensions next to every product and check that adjacent inner dimensions match.",
                "steps": [
                    "$XW_Q$: $(8\\times12)(12\\times6)\\to 8\\times6$; $XW_K$: $(8\\times12)(12\\times4)\\to 8\\times4$.",
                    "$W_QW_K^T$: $(12\\times6)(4\\times12)$ is undefined because $6\\ne4$, so the triple product is undefined.",
                    "$X^TX$: $(12\\times8)(8\\times12)\\to 12\\times12$, a feature-by-feature Gram matrix over the batch."
                ],
                "result": "Defined: $XW_Q\\in\\mathbb{R}^{8\\times6}$, $XW_K\\in\\mathbb{R}^{8\\times4}$ and $X^TX\\in\\mathbb{R}^{12\\times12}$; the triple product is undefined."
            },
            {
                "title": "Quantifiers in a generalization guarantee",
                "prompt": "Negate the statement: \"For every $\\delta\\in(0,1)$ there exists $N$ such that for all $n\\ge N$ and all hypotheses $h\\in\\mathcal H$, the true risk exceeds empirical risk by at most $\\delta$.\" Then explain what a failure of the statement means in practice.",
                "hint": "Negate quantifier by quantifier: $\\forall$ becomes $\\exists$ and the final inequality flips.",
                "steps": [
                    "The negation is: there exists $\\delta\\in(0,1)$ such that for every $N$ there exist $n\\ge N$ and $h\\in\\mathcal H$ with $R(h)>\\widehat R_n(h)+\\delta$.",
                    "In words, one fixed tolerance $\\delta$ can be violated by arbitrarily large samples for some hypothesis in the class.",
                    "This is a uniform-convergence failure: no single sample size guarantees the empirical-risk bound simultaneously for every hypothesis."
                ],
                "result": "The negation swaps the quantifier order and produces $\\exists\\delta>0\\,\\forall N\\,\\exists n\\ge N\\,\\exists h\\in\\mathcal H: R(h)>\\widehat R_n(h)+\\delta$."
            }
        ],
        "pitfalls": [
            "Applying “Domain, codomain and the rule x ↦ f(x)” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Mathematical Notation”: If a paper writes $y = Ax$ with $A \\in \\mathbb{R}^{m \\times n}$, then $x$ must live in $\\mathbb{R}^n$ and $y$ in $\\mathbb{R}^m$. Checking shapes catches many errors before any algebra begins.",
            "Skipping the type, domain or quantifier audit for “Mathematical Notation”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Mathematical Notation”: Returns a pair (mean, finite-difference derivative)."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Mathematical Notation”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Domain, codomain and the rule x ↦ f(x)”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Domain, codomain and the rule x ↦ f(x)” asserts in “Mathematical Notation”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: We write $f(n) = O(g(n))$ informally when $|f(n)|$ is bounded by a constant multiple of $|g(n)|$ for all sufficiently large $n$. The formal constants are defined in M2.5; for now, read $O(n^2)$ as \"grows no faster than a constant times $n^2$\".",
                                "Read the display “Domain, codomain and the rule x ↦ f(x)” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Read and write sets, tuples, products and maps without ambiguity. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Domain, codomain and the rule x ↦ f(x)” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Domain, codomain and the rule x ↦ f(x)” in “Mathematical Notation”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Domain, codomain and the rule x ↦ f(x)”. Use the first objective as a checklist: Read and write sets, tuples, products and maps without ambiguity.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Mathematical Notation”: If a paper writes $y = Ax$ with $A \\in \\mathbb{R}^{m \\times n}$, then $x$ must live in $\\mathbb{R}^n$ and $y$ in $\\mathbb{R}^m$. Checking shapes catches many errors before any algebra begins.",
                                "Repair the argument by restoring the missing hypothesis before applying “Domain, codomain and the rule x ↦ f(x)”; otherwise the conclusion does not follow even if the algebra appears to go through."
                            ],
                            "result": "A complete answer supplies a checked instance and a near miss that isolates the hypothesis named in the caution, together with the repair."
                        }
                    ]
                },
                {
                    "tier": "core",
                    "title": "Reconstruct and audit the canonical calculation",
                    "problems": [
                        {
                            "title": "Reconstruct the derivation",
                            "prompt": "Rebuild the main derivation behind “Domain, codomain and the rule x ↦ f(x)” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Mathematical Notation” is not a single formula but a chain of precise implications: Read and write sets, tuples, products and maps without ambiguity.",
                                "Distinguish an object's type from its value: scalars, vectors, matrices, tensors and shapes.",
                                "Good notation is a type system for ideas: it tells you what objects exist, what operations are legal and which dependencies a statement hides.",
                                "Before solving a problem, unpack the notation into objects, shapes and quantifiers.",
                                "Package the derivation as the display “Domain, codomain and the rule x ↦ f(x)”, then verify that the final step matches the formal anchor: We write $f(n) = O(g(n))$ informally when $|f(n)|$ is bounded by a constant multiple of $|g(n)|$ for all sufficiently large $n$. The formal constants are defined in M2.5; for now, read $O(n^2)$ as \"grows no faster than a constant times $n^2$\"."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Domain, codomain and the rule x ↦ f(x)” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Expand and factor” is correct by matching each of its transitions to “Domain, codomain and the rule x ↦ f(x)”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Expand and factor” obtains: Terms: $2,3,3,4,4,5$, sum $=21$. Factored: $\\sum_i i \\sum_j 1 + \\sum_i 1 \\sum_j j = 6\\cdot 2 + 3\\cdot 3 = 12+9=21$.",
                                "Each transition must respect the types and hypotheses in “Domain, codomain and the rule x ↦ f(x)”. The subtle failure to test is: Watch the hidden hypothesis in “Mathematical Notation”: If a paper writes $y = Ax$ with $A \\in \\mathbb{R}^{m \\times n}$, then $x$ must live in $\\mathbb{R}^n$ and $y$ in $\\mathbb{R}^m$. Checking shapes catches many errors before any algebra begins.",
                                "Implement or outline the diagnostic in “Coding lab: Mathematical Notation”. Verify Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4."
                            ],
                            "result": "The audit matches every transition of “Expand and factor” to “Domain, codomain and the rule x ↦ f(x)”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Mathematical Notation” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Mathematical Notation”: If a paper writes $y = Ax$ with $A \\in \\mathbb{R}^{m \\times n}$, then $x$ must live in $\\mathbb{R}^n$ and $y$ in $\\mathbb{R}^m$. Checking shapes catches many errors before any algebra begins.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Domain, codomain and the rule x ↦ f(x)” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Domain, codomain and the rule x ↦ f(x)” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Domain, codomain and the rule x ↦ f(x)”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Expand and factor” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Expand and factor”, whose outcome is: Terms: $2,3,3,4,4,5$, sum $=21$. Factored: $\\sum_i i \\sum_j 1 + \\sum_i 1 \\sum_j j = 6\\cdot 2 + 3\\cdot 3 = 12+9=21$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Domain, codomain and the rule x ↦ f(x)”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Returns a pair (mean, finite-difference derivative)."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Domain, codomain and the rule x ↦ f(x)”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Mathematical Notation” into a concrete modelling task. The lesson's connection is: “In modern machine learning, sets, tuples, maps, indices, sums, products and quantifiers: the notation that ML papers assume you can read fluently determines how pipelines behave at scale. Good notation is a type system for ideas: it tells you what objects exist, what operations are legal and which dependencies a statement hides. Before solving a problem, unpack the notation into objects, shapes and quantifiers.” Specify the data or distribution, the quantity computed using “Domain, codomain and the rule x ↦ f(x)”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, sets, tuples, maps, indices, sums, products and quantifiers: the notation that ML papers assume you can read fluently determines how pipelines behave at scale. Good notation is a type system for ideas: it tells you what objects exist, what operations are legal and which dependencies a statement hides. Before solving a problem, unpack the notation into objects, shapes and quantifiers.",
                                "Map every component of the model to an object in “Domain, codomain and the rule x ↦ f(x)”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Mathematical Notation”. Validate it with: Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Mathematical Notation”: If a paper writes $y = Ax$ with $A \\in \\mathbb{R}^{m \\times n}$, then $x$ must live in $\\mathbb{R}^n$ and $y$ in $\\mathbb{R}^m$. Checking shapes catches many errors before any algebra begins.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Domain, codomain and the rule x ↦ f(x)”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Mathematical Notation”. Choose one prerequisite idea from Orientation, Notation & Study Method, combine it explicitly with “Domain, codomain and the rule x ↦ f(x)”, implement or outline “Coding lab: Mathematical Notation”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Before the first theorem, you need a map. This module shows what theory buys you when reading DL papers, teaches the notation papers assume, and builds a repeatable study loop plus a numerical sanity-check workflow.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Domain, codomain and the rule x ↦ f(x)” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Mathematical Notation” and run the checks: Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Mathematical Notation”: If a paper writes $y = Ax$ with $A \\in \\mathbb{R}^{m \\times n}$, then $x$ must live in $\\mathbb{R}^n$ and $y$ in $\\mathbb{R}^m$. Checking shapes catches many errors before any algebra begins.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Orientation, Notation & Study Method to “Domain, codomain and the rule x ↦ f(x)”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L0.3": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Orientation material is easy to skim and costly to skip: it sets the standard for what counts as an explanation, which notation is being quantified, and how a numerical claim is verified. In this module the real object of study is the habit of turning a sentence from a paper into a typed mathematical statement and then into a falsifiable computation. For “How to Study Mathematics”, anchor every manipulation in the display labelled “Definition of convergence of a sequence”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Use the definition–example–counterexample triangle to understand a new concept. Read a theorem statement by separating hypotheses, conclusion and sharpness. Build a personal study loop with active recall, error logs and short verification checks.",
                    "A compact orientation is this: Understanding means being able to produce an example, spot a missing hypothesis, explain the proof's key move and check a claim numerically. Use the same loop in every module. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Practice here means slowing down: write one claim in symbols, list its hypotheses, implement one small numerical check, and record the result with enough detail that another reader could reproduce it. These habits make every later theorem easier to audit and every experiment easier to debug. The danger with “How to Study Mathematics” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Definition triangle”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Definition triangle for Lipschitz continuity",
                "prompt": "Give one example, one non-example and one boundary case for \"$f:\\mathbb{R}\\to\\mathbb{R}$ is $L$-Lipschitz with constant $L=2$\". Then state exactly which inequality is checked.",
                "hint": "Use $|f(x)-f(y)|\\le 2|x-y|$ for all $x,y$.",
                "steps": [
                    "Example: $f(x)=2x$ satisfies $|2x-2y|=2|x-y|$ with equality for every pair.",
                    "Non-example: $f(x)=3x$ fails because $x=1,y=0$ gives $3>2$; boundary case: $f(x)=2x$ is actually $L$-Lipschitz for every $L\\ge2$, and $L=2$ is the sharp constant.",
                    "The definition is a universal pairwise bound; checking one point or only a limit at infinity is not enough."
                ],
                "result": "The test is $|f(x)-f(y)|\\le2|x-y|$ for all $x,y$; boundary cases test equality and the smallest possible constant."
            },
            {
                "title": "Build a counterexample search plan",
                "prompt": "You suspect the claim \"every differentiable function has a continuous derivative\" is false. Write a three-step verification plan: choose a candidate, check its differentiability, and show the derivative is discontinuous at one explicit point.",
                "hint": "Start with a piecewise function whose pieces meet smoothly but whose derivative pieces do not.",
                "steps": [
                    "Choose $f(x)=x^2\\sin(1/x)$ for $x\\ne0$ and $f(0)=0$.",
                    "At $0$, $\\frac{f(h)-f(0)}{h}=h\\sin(1/h)\\to0$, so $f'(0)=0$; at $x\\ne0$ the derivative is $2x\\sin(1/x)-\\cos(1/x)$.",
                    "As $x\\to0$, the term $\\cos(1/x)$ oscillates between $-1$ and $1$, so $f'$ has no limit at $0$ and is not continuous there."
                ],
                "result": "The function is differentiable everywhere but $f'$ is discontinuous at $0$; the plan turns a vague doubt into a checkable counterexample."
            }
        ],
        "pitfalls": [
            "Applying “Definition of convergence of a sequence” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “How to Study Mathematics”: Compare \"increasing\" with \"strictly increasing\": constants are increasing but not strictly increasing. Many exam and paper distinctions live in one inequality symbol or one word like \"uniform\", \"continuous\" or \"Lebesgue\".",
            "Skipping the type, domain or quantifier audit for “How to Study Mathematics”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: How to Study Mathematics”: Returns a pair (mean, finite-difference derivative)."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “How to Study Mathematics”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Definition of convergence of a sequence”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Definition of convergence of a sequence” asserts in “How to Study Mathematics”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: A function $f$ is continuous at $a$ if for every $\\varepsilon > 0$ there exists $\\delta > 0$ such that whenever $|x-a|<\\delta$, we have $|f(x)-f(a)|<\\varepsilon$.",
                                "Read the display “Definition of convergence of a sequence” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Use the definition–example–counterexample triangle to understand a new concept. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Definition of convergence of a sequence” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Definition of convergence of a sequence” in “How to Study Mathematics”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Definition of convergence of a sequence”. Use the first objective as a checklist: Use the definition–example–counterexample triangle to understand a new concept.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “How to Study Mathematics”: Compare \"increasing\" with \"strictly increasing\": constants are increasing but not strictly increasing. Many exam and paper distinctions live in one inequality symbol or one word like \"uniform\", \"continuous\" or \"Lebesgue\".",
                                "Repair the argument by restoring the missing hypothesis before applying “Definition of convergence of a sequence”; otherwise the conclusion does not follow even if the algebra appears to go through."
                            ],
                            "result": "A complete answer supplies a checked instance and a near miss that isolates the hypothesis named in the caution, together with the repair."
                        }
                    ]
                },
                {
                    "tier": "core",
                    "title": "Reconstruct and audit the canonical calculation",
                    "problems": [
                        {
                            "title": "Reconstruct the derivation",
                            "prompt": "Rebuild the main derivation behind “Definition of convergence of a sequence” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “How to Study Mathematics” is not a single formula but a chain of precise implications: Use the definition–example–counterexample triangle to understand a new concept.",
                                "Read a theorem statement by separating hypotheses, conclusion and sharpness.",
                                "Understanding means being able to produce an example, spot a missing hypothesis, explain the proof's key move and check a claim numerically.",
                                "Use the same loop in every module.",
                                "Package the derivation as the display “Definition of convergence of a sequence”, then verify that the final step matches the formal anchor: A function $f$ is continuous at $a$ if for every $\\varepsilon > 0$ there exists $\\delta > 0$ such that whenever $|x-a|<\\delta$, we have $|f(x)-f(a)|<\\varepsilon$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Definition of convergence of a sequence” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Definition triangle” is correct by matching each of its transitions to “Definition of convergence of a sequence”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Definition triangle” obtains: Boundary case: $f(x)=3$ is increasing but not strictly increasing because $f(1)=f(2)$.",
                                "Each transition must respect the types and hypotheses in “Definition of convergence of a sequence”. The subtle failure to test is: Watch the hidden hypothesis in “How to Study Mathematics”: Compare \"increasing\" with \"strictly increasing\": constants are increasing but not strictly increasing. Many exam and paper distinctions live in one inequality symbol or one word like \"uniform\", \"continuous\" or \"Lebesgue\".",
                                "Implement or outline the diagnostic in “Coding lab: How to Study Mathematics”. Verify Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4."
                            ],
                            "result": "The audit matches every transition of “Definition triangle” to “Definition of convergence of a sequence”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “How to Study Mathematics” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “How to Study Mathematics”: Compare \"increasing\" with \"strictly increasing\": constants are increasing but not strictly increasing. Many exam and paper distinctions live in one inequality symbol or one word like \"uniform\", \"continuous\" or \"Lebesgue\".",
                                "Construct a concrete object that keeps every remaining hypothesis of “Definition of convergence of a sequence” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Definition of convergence of a sequence” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Definition of convergence of a sequence”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Definition triangle” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Definition triangle”, whose outcome is: Boundary case: $f(x)=3$ is increasing but not strictly increasing because $f(1)=f(2)$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Definition of convergence of a sequence”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Returns a pair (mean, finite-difference derivative)."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Definition of convergence of a sequence”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “How to Study Mathematics” into a concrete modelling task. The lesson's connection is: “A convergence guarantee in a paper is often stated with small hidden constants or asymptotic notation. A numerical experiment with increasing $n$ can show whether a formula is plausible — but it can never prove the universal statement over all $\\varepsilon$ and all $n$.” Specify the data or distribution, the quantity computed using “Definition of convergence of a sequence”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: A convergence guarantee in a paper is often stated with small hidden constants or asymptotic notation. A numerical experiment with increasing $n$ can show whether a formula is plausible — but it can never prove the universal statement over all $\\varepsilon$ and all $n$.",
                                "Map every component of the model to an object in “Definition of convergence of a sequence”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: How to Study Mathematics”. Validate it with: Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “How to Study Mathematics”: Compare \"increasing\" with \"strictly increasing\": constants are increasing but not strictly increasing. Many exam and paper distinctions live in one inequality symbol or one word like \"uniform\", \"continuous\" or \"Lebesgue\".”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Definition of convergence of a sequence”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “How to Study Mathematics”. Choose one prerequisite idea from Orientation, Notation & Study Method, combine it explicitly with “Definition of convergence of a sequence”, implement or outline “Coding lab: How to Study Mathematics”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Before the first theorem, you need a map. This module shows what theory buys you when reading DL papers, teaches the notation papers assume, and builds a repeatable study loop plus a numerical sanity-check workflow.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Definition of convergence of a sequence” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: How to Study Mathematics” and run the checks: Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “How to Study Mathematics”: Compare \"increasing\" with \"strictly increasing\": constants are increasing but not strictly increasing. Many exam and paper distinctions live in one inequality symbol or one word like \"uniform\", \"continuous\" or \"Lebesgue\".) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Orientation, Notation & Study Method to “Definition of convergence of a sequence”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L0.4": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Orientation material is easy to skim and costly to skip: it sets the standard for what counts as an explanation, which notation is being quantified, and how a numerical claim is verified. In this module the real object of study is the habit of turning a sentence from a paper into a typed mathematical statement and then into a falsifiable computation. For “The Computational Laboratory”, anchor every manipulation in the display labelled “Central finite difference — useful for sanity checks, not for exact proofs”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Distinguish a numerical sanity check from a mathematical proof. Design simple checks: small cases, finite differences, invariant comparisons and tolerance assertions. Recognize floating-point cancellation and reproducibility pitfalls.",
                    "A compact orientation is this: Use computation to ask sharper mathematical questions: test the smallest case, exploit an identity, perturb a parameter, and state your tolerance. A lab finds errors; a proof explains why the truth holds. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Practice here means slowing down: write one claim in symbols, list its hypotheses, implement one small numerical check, and record the result with enough detail that another reader could reproduce it. These habits make every later theorem easier to audit and every experiment easier to debug. The danger with “The Computational Laboratory” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Design three checks”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Finite-difference error budget",
                "prompt": "For $f(x)=e^x$ at $x=1$, estimate $f'(1)$ with the central difference at $h=10^{-3}$. Predict the truncation error scale and compare with $e$.",
                "hint": "The central difference is $(e^{1+h}-e^{1-h})/(2h)$ and its truncation error is $O(h^2)$.",
                "steps": [
                    "Using $h=10^{-3}$, the symmetric quotient equals $e\\cdot\\sinh(h)/h$.",
                    "Since $\\sinh(h)/h=1+h^2/6+O(h^4)$, the quotient differs from $e$ by about $e h^2/6\\approx2.718\\cdot10^{-6}/6\\approx4.53\\times10^{-7}$.",
                    "The numerical result is about $2.71828228$, agreeing with $e\\approx2.71828183$ to roughly $4.5\\times10^{-7}$, while floating-point rounding is much smaller at this $h$."
                ],
                "result": "The central difference gives approximately $2.71828228$, error about $4.5\\times10^{-7}$, matching the $O(h^2)$ truncation prediction; the check is evidence, not a proof of the formula."
            },
            {
                "title": "Reproducibility record for a Monte Carlo check",
                "prompt": "You estimate $\\mathbb E[Z]$ for $Z\\sim\\mathcal N(0,1)$ with $10^4$ samples and get $0.021$. Write the minimum record needed to reproduce the experiment and explain how you would test whether the result is plausible.",
                "hint": "Specify seed, sample size, generator, statistic, tolerance and a diagnostic.",
                "steps": [
                    "Record the distribution, generator call, exact seed, $n=10^4$, the estimator (sample mean) and the reported value.",
                    "The standard error of the mean is $1/\\sqrt{10^4}=0.01$, so $0.021$ is about $2.1$ standard errors from $0$; that is plausible, not alarming.",
                    "A second seed or a larger $n$ tests reproducibility; repeating with independent seeds should produce values scattered on the scale of the standard error."
                ],
                "result": "A reproducible record includes seed, generator, sample size and estimator; $|0.021|$ is about two standard errors, so the result is plausible and should be repeated on independent seeds."
            }
        ],
        "pitfalls": [
            "Applying “Central finite difference — useful for sanity checks, not for exact proofs” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “The Computational Laboratory”: One failed numerical test usually reveals a bug or a false conjecture. Many passing tests only increase confidence. They never establish a statement for all real numbers, all dimensions or all inputs.",
            "Skipping the type, domain or quantifier audit for “The Computational Laboratory”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: The Computational Laboratory”: Returns a pair (mean, finite-difference derivative)."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “The Computational Laboratory”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Central finite difference — useful for sanity checks, not for exact proofs”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Central finite difference — useful for sanity checks, not for exact proofs” asserts in “The Computational Laboratory”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “The Computational Laboratory” is not a single formula but a chain of precise implications: Distinguish a numerical sanity check from a mathematical proof.",
                                "Read the display “Central finite difference — useful for sanity checks, not for exact proofs” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Distinguish a numerical sanity check from a mathematical proof. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Central finite difference — useful for sanity checks, not for exact proofs” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Central finite difference — useful for sanity checks, not for exact proofs” in “The Computational Laboratory”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Central finite difference — useful for sanity checks, not for exact proofs”. Use the first objective as a checklist: Distinguish a numerical sanity check from a mathematical proof.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “The Computational Laboratory”: One failed numerical test usually reveals a bug or a false conjecture. Many passing tests only increase confidence. They never establish a statement for all real numbers, all dimensions or all inputs.",
                                "Repair the argument by restoring the missing hypothesis before applying “Central finite difference — useful for sanity checks, not for exact proofs”; otherwise the conclusion does not follow even if the algebra appears to go through."
                            ],
                            "result": "A complete answer supplies a checked instance and a near miss that isolates the hypothesis named in the caution, together with the repair."
                        }
                    ]
                },
                {
                    "tier": "core",
                    "title": "Reconstruct and audit the canonical calculation",
                    "problems": [
                        {
                            "title": "Reconstruct the derivation",
                            "prompt": "Rebuild the main derivation behind “Central finite difference — useful for sanity checks, not for exact proofs” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “The Computational Laboratory” is not a single formula but a chain of precise implications: Distinguish a numerical sanity check from a mathematical proof.",
                                "Design simple checks: small cases, finite differences, invariant comparisons and tolerance assertions.",
                                "Use computation to ask sharper mathematical questions: test the smallest case, exploit an identity, perturb a parameter, and state your tolerance.",
                                "A lab finds errors; a proof explains why the truth holds.",
                                "Package the derivation as the display “Central finite difference — useful for sanity checks, not for exact proofs”, then verify that the final step matches the formal anchor: The central mechanism of “The Computational Laboratory” is not a single formula but a chain of precise implications: Distinguish a numerical sanity check from a mathematical proof."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Central finite difference — useful for sanity checks, not for exact proofs” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Design three checks” is correct by matching each of its transitions to “Central finite difference — useful for sanity checks, not for exact proofs”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Design three checks” obtains: Boundary: as $x \\to 0^+$, $\\log x$ becomes large negative and cancellation in the sum matters.",
                                "Each transition must respect the types and hypotheses in “Central finite difference — useful for sanity checks, not for exact proofs”. The subtle failure to test is: Watch the hidden hypothesis in “The Computational Laboratory”: One failed numerical test usually reveals a bug or a false conjecture. Many passing tests only increase confidence. They never establish a statement for all real numbers, all dimensions or all inputs.",
                                "Implement or outline the diagnostic in “Coding lab: The Computational Laboratory”. Verify Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4."
                            ],
                            "result": "The audit matches every transition of “Design three checks” to “Central finite difference — useful for sanity checks, not for exact proofs”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “The Computational Laboratory” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “The Computational Laboratory”: One failed numerical test usually reveals a bug or a false conjecture. Many passing tests only increase confidence. They never establish a statement for all real numbers, all dimensions or all inputs.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Central finite difference — useful for sanity checks, not for exact proofs” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Central finite difference — useful for sanity checks, not for exact proofs” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Central finite difference — useful for sanity checks, not for exact proofs”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Design three checks” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Design three checks”, whose outcome is: Boundary: as $x \\to 0^+$, $\\log x$ becomes large negative and cancellation in the sum matters.",
                                "Perturb a single input or parameter and read the predicted scaling from “Central finite difference — useful for sanity checks, not for exact proofs”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Returns a pair (mean, finite-difference derivative)."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Central finite difference — useful for sanity checks, not for exact proofs”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “The Computational Laboratory” into a concrete modelling task. The lesson's connection is: “Gradient checking, comparing a custom layer to a library implementation, and testing numerical stability on tiny inputs are all the same mathematical habit: state what must be true, then try to falsify it with a carefully chosen experiment.” Specify the data or distribution, the quantity computed using “Central finite difference — useful for sanity checks, not for exact proofs”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: Gradient checking, comparing a custom layer to a library implementation, and testing numerical stability on tiny inputs are all the same mathematical habit: state what must be true, then try to falsify it with a carefully chosen experiment.",
                                "Map every component of the model to an object in “Central finite difference — useful for sanity checks, not for exact proofs”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: The Computational Laboratory”. Validate it with: Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “The Computational Laboratory”: One failed numerical test usually reveals a bug or a false conjecture. Many passing tests only increase confidence. They never establish a statement for all real numbers, all dimensions or all inputs.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Central finite difference — useful for sanity checks, not for exact proofs”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “The Computational Laboratory”. Choose one prerequisite idea from Orientation, Notation & Study Method, combine it explicitly with “Central finite difference — useful for sanity checks, not for exact proofs”, implement or outline “Coding lab: The Computational Laboratory”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Before the first theorem, you need a map. This module shows what theory buys you when reading DL papers, teaches the notation papers assume, and builds a repeatable study loop plus a numerical sanity-check workflow.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Central finite difference — useful for sanity checks, not for exact proofs” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: The Computational Laboratory” and run the checks: Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “The Computational Laboratory”: One failed numerical test usually reveals a bug or a false conjecture. Many passing tests only increase confidence. They never establish a statement for all real numbers, all dimensions or all inputs.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Orientation, Notation & Study Method to “Central finite difference — useful for sanity checks, not for exact proofs”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "C0": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Orientation material is easy to skim and costly to skip: it sets the standard for what counts as an explanation, which notation is being quantified, and how a numerical claim is verified. In this module the real object of study is the habit of turning a sentence from a paper into a typed mathematical statement and then into a falsifiable computation. For “Checkpoint: Orientation & Notation”, anchor every manipulation in the display labelled “Central finite difference — useful for sanity checks, not for exact proofs”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Translate a paper-style statement into explicit mathematical notation. Negate a quantified claim and identify its quantifier order. Plan a numerical verification with a clear criterion for success or failure.",
                    "A compact orientation is this: If you can translate, negate, dissect and try to falsify a claim, you have the core habits of the rest of the course. Next: make the algebra and functions automatic in M1. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Practice here means slowing down: write one claim in symbols, list its hypotheses, implement one small numerical check, and record the result with enough detail that another reader could reproduce it. These habits make every later theorem easier to audit and every experiment easier to debug. The danger with “Checkpoint: Orientation & Notation” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Notation translation”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Notation translation with a bias term",
                "prompt": "A model computes $Y=XW+\\mathbf 1 b^T$ with $X\\in\\mathbb{R}^{n\\times d}$, $W\\in\\mathbb{R}^{d\\times k}$ and $b\\in\\mathbb{R}^k$. Give the shape of $\\mathbf 1b^T$ and the shape of $Y$, and write the formula for the $i$-th row.",
                "hint": "$\\mathbf 1$ is the all-ones vector of length $n$; the outer product adds the same bias row to every example.",
                "steps": [
                    "$\\mathbf 1\\in\\mathbb{R}^{n}$ and $b^T\\in\\mathbb{R}^{1\\times k}$, so $\\mathbf 1b^T\\in\\mathbb{R}^{n\\times k}$.",
                    "$XW\\in\\mathbb{R}^{n\\times k}$, hence $Y\\in\\mathbb{R}^{n\\times k}$.",
                    "Row $i$ is $y_i^T=x_i^T W+b^T$; the bias is broadcast across all $n$ examples rather than being a separate scalar per row."
                ],
                "result": "$\\mathbf 1b^T\\in\\mathbb{R}^{n\\times k}$, $Y\\in\\mathbb{R}^{n\\times k}$ and $y_i^T=x_i^TW+b^T$."
            },
            {
                "title": "Verification plan for a quantifier claim",
                "prompt": "A paper says a training algorithm has \"uniform stability $\\beta_n$\". Design one deterministic test and one randomized test that could falsify a proposed formula $\\beta_n=1/n$ on a small dataset.",
                "hint": "Uniform stability compares two runs whose datasets differ in one example.",
                "steps": [
                    "Deterministic test: fix a tiny dataset, swap one label, train twice with fixed seed and compare the two resulting model parameters or losses; if the difference exceeds the claimed bound, the formula is false for that setup.",
                    "Randomized test: sample many pairs of neighboring datasets, compute the maximal loss change and report the empirical distribution against the predicted $1/n$ curve.",
                    "A failed bound refutes that implementation or hypothesis; passing many tests only supports plausibility because a universal bound still requires proof."
                ],
                "result": "Neighboring-dataset perturbation tests compare outputs under one-example replacement; failures refute, passes support but do not prove the universal bound."
            }
        ],
        "pitfalls": [
            "Applying “Central finite difference — useful for sanity checks, not for exact proofs” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Checkpoint: Orientation & Notation”: A failed test is a concrete refutation or bug report. A proof still needs an argument covering all cases; random tests are evidence only.",
            "Skipping the type, domain or quantifier audit for “Checkpoint: Orientation & Notation”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Checkpoint: Orientation & Notation”: Returns a pair (mean, finite-difference derivative)."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Checkpoint: Orientation & Notation”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Central finite difference — useful for sanity checks, not for exact proofs”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Central finite difference — useful for sanity checks, not for exact proofs” asserts in “Checkpoint: Orientation & Notation”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Checkpoint: Orientation & Notation” is not a single formula but a chain of precise implications: Translate a paper-style statement into explicit mathematical notation.",
                                "Read the display “Central finite difference — useful for sanity checks, not for exact proofs” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Translate a paper-style statement into explicit mathematical notation. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Central finite difference — useful for sanity checks, not for exact proofs” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Central finite difference — useful for sanity checks, not for exact proofs” in “Checkpoint: Orientation & Notation”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Central finite difference — useful for sanity checks, not for exact proofs”. Use the first objective as a checklist: Translate a paper-style statement into explicit mathematical notation.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Checkpoint: Orientation & Notation”: A failed test is a concrete refutation or bug report. A proof still needs an argument covering all cases; random tests are evidence only.",
                                "Repair the argument by restoring the missing hypothesis before applying “Central finite difference — useful for sanity checks, not for exact proofs”; otherwise the conclusion does not follow even if the algebra appears to go through."
                            ],
                            "result": "A complete answer supplies a checked instance and a near miss that isolates the hypothesis named in the caution, together with the repair."
                        }
                    ]
                },
                {
                    "tier": "core",
                    "title": "Reconstruct and audit the canonical calculation",
                    "problems": [
                        {
                            "title": "Reconstruct the derivation",
                            "prompt": "Rebuild the main derivation behind “Central finite difference — useful for sanity checks, not for exact proofs” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Checkpoint: Orientation & Notation” is not a single formula but a chain of precise implications: Translate a paper-style statement into explicit mathematical notation.",
                                "Negate a quantified claim and identify its quantifier order.",
                                "If you can translate, negate, dissect and try to falsify a claim, you have the core habits of the rest of the course.",
                                "Next: make the algebra and functions automatic in M1.",
                                "Package the derivation as the display “Central finite difference — useful for sanity checks, not for exact proofs”, then verify that the final step matches the formal anchor: The central mechanism of “Checkpoint: Orientation & Notation” is not a single formula but a chain of precise implications: Translate a paper-style statement into explicit mathematical notation."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Central finite difference — useful for sanity checks, not for exact proofs” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Notation translation” is correct by matching each of its transitions to “Central finite difference — useful for sanity checks, not for exact proofs”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Notation translation” obtains: State the conclusion in the same notation used in the prompt.",
                                "Each transition must respect the types and hypotheses in “Central finite difference — useful for sanity checks, not for exact proofs”. The subtle failure to test is: Watch the hidden hypothesis in “Checkpoint: Orientation & Notation”: A failed test is a concrete refutation or bug report. A proof still needs an argument covering all cases; random tests are evidence only.",
                                "Implement or outline the diagnostic in “Coding lab: Checkpoint: Orientation & Notation”. Verify Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4."
                            ],
                            "result": "The audit matches every transition of “Notation translation” to “Central finite difference — useful for sanity checks, not for exact proofs”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Checkpoint: Orientation & Notation” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Checkpoint: Orientation & Notation”: A failed test is a concrete refutation or bug report. A proof still needs an argument covering all cases; random tests are evidence only.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Central finite difference — useful for sanity checks, not for exact proofs” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Central finite difference — useful for sanity checks, not for exact proofs” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Central finite difference — useful for sanity checks, not for exact proofs”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Notation translation” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Notation translation”, whose outcome is: State the conclusion in the same notation used in the prompt.",
                                "Perturb a single input or parameter and read the predicted scaling from “Central finite difference — useful for sanity checks, not for exact proofs”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Returns a pair (mean, finite-difference derivative)."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Central finite difference — useful for sanity checks, not for exact proofs”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Checkpoint: Orientation & Notation” into a concrete modelling task. The lesson's connection is: “In modern machine learning, a short mixed check of notation, quantifiers, reading proofs and designing a numerical verification determines how pipelines behave at scale. If you can translate, negate, dissect and try to falsify a claim, you have the core habits of the rest of the course. Next: make the algebra and functions automatic in M1.” Specify the data or distribution, the quantity computed using “Central finite difference — useful for sanity checks, not for exact proofs”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, a short mixed check of notation, quantifiers, reading proofs and designing a numerical verification determines how pipelines behave at scale. If you can translate, negate, dissect and try to falsify a claim, you have the core habits of the rest of the course. Next: make the algebra and functions automatic in M1.",
                                "Map every component of the model to an object in “Central finite difference — useful for sanity checks, not for exact proofs”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Checkpoint: Orientation & Notation”. Validate it with: Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Checkpoint: Orientation & Notation”: A failed test is a concrete refutation or bug report. A proof still needs an argument covering all cases; random tests are evidence only.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Central finite difference — useful for sanity checks, not for exact proofs”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Checkpoint: Orientation & Notation”. Choose one prerequisite idea from Orientation, Notation & Study Method, combine it explicitly with “Central finite difference — useful for sanity checks, not for exact proofs”, implement or outline “Coding lab: Checkpoint: Orientation & Notation”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Before the first theorem, you need a map. This module shows what theory buys you when reading DL papers, teaches the notation papers assume, and builds a repeatable study loop plus a numerical sanity-check workflow.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Central finite difference — useful for sanity checks, not for exact proofs” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Checkpoint: Orientation & Notation” and run the checks: Returns a pair (mean, finite-difference derivative); Mean is computed as the sum divided by n for nonempty input; Derivative matches the analytical value 2*x0 within 1e-4",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Checkpoint: Orientation & Notation”: A failed test is a concrete refutation or bug report. A proof still needs an argument covering all cases; random tests are evidence only.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Orientation, Notation & Study Method to “Central finite difference — useful for sanity checks, not for exact proofs”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    }
};
