import type { DepthExpansion } from "@/lib/course/depth";

export const m9Expansion: Record<string, DepthExpansion> = {
    "L9.1": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Single-variable analysis supplies the logical engine behind limits, continuity, differentiation and integration. Completeness and compactness explain when optima and fixed points exist, Taylor remainders control approximation error, and convergence tests decide which infinite processes are meaningful. For “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”, anchor every manipulation in the display labelled “Characterization of the supremum”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Use completeness to establish existence of suprema and infima. Prove convergence of monotone and recursive sequences. Distinguish convergence from the Cauchy property and apply Bolzano–Weierstrass.",
                    "A compact orientation is this: Completeness of ℝ guarantees suprema/infima and converts the Cauchy condition into convergence; monotone bounded sequences converge; and every bounded sequence has a convergent subsequence. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "State the precise quantifiers of every limit or convergence claim, then test examples and counterexamples. When a formula is differentiated or integrated, track domains and remainder terms; when a series or quadrature is approximated, give an explicit error bound rather than only a numerical value. The danger with “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Spaces of sequences and the Archimedean property”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”, labelled “Characterization of the supremum”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Characterization of the supremum”.",
                "steps": [
                    "Formal anchor: Every nonempty subset of $\\mathbb{R}$ bounded above has a supremum. Every nondecreasing sequence bounded above converges to $\\sup_n a_n$; every nonincreasing sequence bounded below converges to $\\inf_n a_n$. A sequence in $\\mathbb{R}$ converges iff it is Cauchy. Every bounded sequence in $\\mathbb{R}$ has a convergent subsequence. Consequently a bounded sequence has a limit iff all its convergent subsequences share the same limit.",
                    "Type the objects in “Characterization of the supremum” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Use completeness to establish existence of suprema and infima.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass” and verify Uses midpoint sampling for the Riemann sum."
                ],
                "result": "A complete answer identifies all objects in “Characterization of the supremum”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, completeness and sup/inf, convergence and Cauchy sequences, monotone convergence, subsequences, Bolzano–Weierstrass and nested intervals determines how pipelines behave at scale. Completeness of ℝ guarantees suprema/infima and converts the Cauchy condition into convergence; monotone bounded sequences converge; and every bounded sequence has a convergent subsequence.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Characterization of the supremum”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Characterization of the supremum”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, completeness and sup/inf, convergence and Cauchy sequences, monotone convergence, subsequences, Bolzano–Weierstrass and nested intervals determines how pipelines behave at scale. Completeness of ℝ guarantees suprema/infima and converts the Cauchy condition into convergence; monotone bounded sequences converge; and every bounded sequence has a convergent subsequence.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Characterization of the supremum”. The lesson's worked example “Spaces of sequences and the Archimedean property” provides the canonical calculation: (a) $S$ is nonempty since $1 \\in S$, and bounded above by $2$ since $x^2 < 2$ and $x>0$ imply $x < 2$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”: Boundedness alone does not imply convergence: $(-1)^n$ is bounded but divergent; Bolzano–Weierstrass guarantees a convergent subsequence, not the whole sequence. Monotone convergence requires both monotonicity and a bound; an unbounded increasing sequence diverges to $+\\infty$. The Cauchy property is about all pairs $m,n \\ge N$, not just consecutive differences: $a_n = \\log n$ has $a_{n+1}-a_n \\to 0$ but is not Cauchy. When passing to the limit in a recursion, prove the limit exists first before writing $L = f(L)$; otherwise the manipulation is unjustified. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass” to compute the diagnostic; check that Uses midpoint sampling for the Riemann sum. Also verify: Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                ],
                "result": "The worked diagnostic connects “Characterization of the supremum” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Characterization of the supremum” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”: Boundedness alone does not imply convergence: $(-1)^n$ is bounded but divergent; Bolzano–Weierstrass guarantees a convergent subsequence, not the whole sequence. Monotone convergence requires both monotonicity and a bound; an unbounded increasing sequence diverges to $+\\infty$. The Cauchy property is about all pairs $m,n \\ge N$, not just consecutive differences: $a_n = \\log n$ has $a_{n+1}-a_n \\to 0$ but is not Cauchy. When passing to the limit in a recursion, prove the limit exists first before writing $L = f(L)$; otherwise the manipulation is unjustified.",
            "Skipping the type, domain or quantifier audit for “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”: Uses midpoint sampling for the Riemann sum."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Characterization of the supremum”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Characterization of the supremum” asserts in “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: Every nonempty subset of $\\mathbb{R}$ bounded above has a supremum. Every nondecreasing sequence bounded above converges to $\\sup_n a_n$; every nonincreasing sequence bounded below converges to $\\inf_n a_n$. A sequence in $\\mathbb{R}$ converges iff it is Cauchy. Every bounded sequence in $\\mathbb{R}$ has a convergent subsequence. Consequently a bounded sequence has a limit iff all its convergent subsequences share the same limit.",
                                "Read the display “Characterization of the supremum” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Use completeness to establish existence of suprema and infima. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Characterization of the supremum” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Characterization of the supremum” in “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Characterization of the supremum”. Use the first objective as a checklist: Use completeness to establish existence of suprema and infima.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”: Boundedness alone does not imply convergence: $(-1)^n$ is bounded but divergent; Bolzano–Weierstrass guarantees a convergent subsequence, not the whole sequence. Monotone convergence requires both monotonicity and a bound; an unbounded increasing sequence diverges to $+\\infty$. The Cauchy property is about all pairs $m,n \\ge N$, not just consecutive differences: $a_n = \\log n$ has $a_{n+1}-a_n \\to 0$ but is not Cauchy. When passing to the limit in a recursion, prove the limit exists first before writing $L = f(L)$; otherwise the manipulation is unjustified.",
                                "Repair the argument by restoring the missing hypothesis before applying “Characterization of the supremum”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Characterization of the supremum” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass” is not a single formula but a chain of precise implications: Use completeness to establish existence of suprema and infima.",
                                "Prove convergence of monotone and recursive sequences.",
                                "Completeness of ℝ guarantees suprema/infima and converts the Cauchy condition into convergence; monotone bounded sequences converge; and every bounded sequence has a convergent subsequence.",
                                "Package the derivation as the display “Characterization of the supremum”, then verify that the final step matches the formal anchor: Every nonempty subset of $\\mathbb{R}$ bounded above has a supremum. Every nondecreasing sequence bounded above converges to $\\sup_n a_n$; every nonincreasing sequence bounded below converges to $\\inf_n a_n$. A sequence in $\\mathbb{R}$ converges iff it is Cauchy. Every bounded sequence in $\\mathbb{R}$ has a convergent subsequence. Consequently a bounded sequence has a limit iff all its convergent subsequences share the same limit."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Characterization of the supremum” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Spaces of sequences and the Archimedean property” is correct by matching each of its transitions to “Characterization of the supremum”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Spaces of sequences and the Archimedean property” obtains: If $s^2 > 2$, choose $\\delta \\in (0,1)$ with $\\delta < (s^2-2)/(2s)$.",
                                "Each transition must respect the types and hypotheses in “Characterization of the supremum”. The subtle failure to test is: Watch the hidden hypothesis in “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”: Boundedness alone does not imply convergence: $(-1)^n$ is bounded but divergent; Bolzano–Weierstrass guarantees a convergent subsequence, not the whole sequence. Monotone convergence requires both monotonicity and a bound; an unbounded increasing sequence diverges to $+\\infty$. The Cauchy property is about all pairs $m,n \\ge N$, not just consecutive differences: $a_n = \\log n$ has $a_{n+1}-a_n \\to 0$ but is not Cauchy. When passing to the limit in a recursion, prove the limit exists first before writing $L = f(L)$; otherwise the manipulation is unjustified.",
                                "Implement or outline the diagnostic in “Coding lab: Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”. Verify Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                            ],
                            "result": "The audit matches every transition of “Spaces of sequences and the Archimedean property” to “Characterization of the supremum”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”: Boundedness alone does not imply convergence: $(-1)^n$ is bounded but divergent; Bolzano–Weierstrass guarantees a convergent subsequence, not the whole sequence. Monotone convergence requires both monotonicity and a bound; an unbounded increasing sequence diverges to $+\\infty$. The Cauchy property is about all pairs $m,n \\ge N$, not just consecutive differences: $a_n = \\log n$ has $a_{n+1}-a_n \\to 0$ but is not Cauchy. When passing to the limit in a recursion, prove the limit exists first before writing $L = f(L)$; otherwise the manipulation is unjustified.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Characterization of the supremum” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Characterization of the supremum” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Characterization of the supremum”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Spaces of sequences and the Archimedean property” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Spaces of sequences and the Archimedean property”, whose outcome is: If $s^2 > 2$, choose $\\delta \\in (0,1)$ with $\\delta < (s^2-2)/(2s)$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Characterization of the supremum”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Uses midpoint sampling for the Riemann sum."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Characterization of the supremum”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass” into a concrete modelling task. The lesson's connection is: “In modern machine learning, completeness and sup/inf, convergence and Cauchy sequences, monotone convergence, subsequences, Bolzano–Weierstrass and nested intervals determines how pipelines behave at scale. Completeness of ℝ guarantees suprema/infima and converts the Cauchy condition into convergence; monotone bounded sequences converge; and every bounded sequence has a convergent subsequence.” Specify the data or distribution, the quantity computed using “Characterization of the supremum”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, completeness and sup/inf, convergence and Cauchy sequences, monotone convergence, subsequences, Bolzano–Weierstrass and nested intervals determines how pipelines behave at scale. Completeness of ℝ guarantees suprema/infima and converts the Cauchy condition into convergence; monotone bounded sequences converge; and every bounded sequence has a convergent subsequence.",
                                "Map every component of the model to an object in “Characterization of the supremum”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”. Validate it with: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”: Boundedness alone does not imply convergence: $(-1)^n$ is bounded but divergent; Bolzano–Weierstrass guarantees a convergent subsequence, not the whole sequence. Monotone convergence requires both monotonicity and a bound; an unbounded increasing sequence diverges to $+\\infty$. The Cauchy property is about all pairs $m,n \\ge N$, not just consecutive differences: $a_n = \\log n$ has $a_{n+1}-a_n \\to 0$ but is not Cauchy. When passing to the limit in a recursion, prove the limit exists first before writing $L = f(L)$; otherwise the manipulation is unjustified.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Characterization of the supremum”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”. Choose one prerequisite idea from Single-Variable Calculus & Analysis Foundations, combine it explicitly with “Characterization of the supremum”, implement or outline “Coding lab: Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Completeness, sup/inf, sequences, limits, Cauchy sequences and Bolzano–Weierstrass; continuity, uniform continuity, IVT, EVT and compactness; derivatives, mean value theorems, L'Hôpital and Taylor polynomials with remainder; series, absolute/conditional convergence, power series and uniform convergence; Riemann integration, the fundamental theorem, improper integrals and numerical integration; elementary separable/linear differential equations, exponential growth/decay and asymptotics.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Characterization of the supremum” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass” and run the checks: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Real Numbers, Completeness, Sequences, Limits and Bolzano–Weierstrass”: Boundedness alone does not imply convergence: $(-1)^n$ is bounded but divergent; Bolzano–Weierstrass guarantees a convergent subsequence, not the whole sequence. Monotone convergence requires both monotonicity and a bound; an unbounded increasing sequence diverges to $+\\infty$. The Cauchy property is about all pairs $m,n \\ge N$, not just consecutive differences: $a_n = \\log n$ has $a_{n+1}-a_n \\to 0$ but is not Cauchy. When passing to the limit in a recursion, prove the limit exists first before writing $L = f(L)$; otherwise the manipulation is unjustified.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Single-Variable Calculus & Analysis Foundations to “Characterization of the supremum”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L9.2": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Single-variable analysis supplies the logical engine behind limits, continuity, differentiation and integration. Completeness and compactness explain when optima and fixed points exist, Taylor remainders control approximation error, and convergence tests decide which infinite processes are meaningful. For “Continuity, Uniform Continuity, the IVT, EVT and Compactness”, anchor every manipulation in the display labelled “Sequential characterization of continuity”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Prove continuity or discontinuity of functions using epsilon–delta and sequential criteria. Distinguish pointwise from uniform continuity and verify uniform continuity on compact sets. Apply the intermediate value, extreme value and Heine–Cantor theorems.",
                    "A compact orientation is this: Continuity on compact sets yields boundedness, attainment of extrema and uniform continuity; the intermediate value theorem reflects completeness of ℝ and turns sign changes into roots. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "State the precise quantifiers of every limit or convergence claim, then test examples and counterexamples. When a formula is differentiated or integrated, track domains and remainder terms; when a series or quadrature is approximated, give an explicit error bound rather than only a numerical value. The danger with “Continuity, Uniform Continuity, the IVT, EVT and Compactness” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Equivalence of continuity criteria and discontinuities”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Continuity, Uniform Continuity, the IVT, EVT and Compactness”, labelled “Sequential characterization of continuity”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Sequential characterization of continuity”.",
                "steps": [
                    "Formal anchor: Let $f:K\\to\\mathbb{R}$ be continuous with $K\\subseteq\\mathbb{R}$ compact. Then $f$ is bounded, attains its maximum and minimum on $K$, and is uniformly continuous on $K$. If $f:[a,b]\\to\\mathbb{R}$ is continuous, then for every $y$ between $f(a)$ and $f(b)$ there exists $c\\in[a,b]$ with $f(c)=y$; in particular, a continuous function changing sign on $[a,b]$ has a zero in $(a,b)$. Also, a continuous function on a compact set preserves compactness, and the image of a connected interval is an interval.",
                    "Type the objects in “Sequential characterization of continuity” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Prove continuity or discontinuity of functions using epsilon–delta and sequential criteria.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Continuity, Uniform Continuity, the IVT, EVT and Compactness” and verify Uses midpoint sampling for the Riemann sum."
                ],
                "result": "A complete answer identifies all objects in “Sequential characterization of continuity”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Continuity, Uniform Continuity, the IVT, EVT and Compactness”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Continuity, Uniform Continuity, the IVT, EVT and Compactness” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, pointwise and uniform continuity, compactness and Heine–Borel in R, extreme value and intermediate value theorems, and continuity on compact sets determines how pipelines behave at scale. Continuity on compact sets yields boundedness, attainment of extrema and uniform continuity; the intermediate value theorem reflects completeness of ℝ and turns sign changes into roots.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Sequential characterization of continuity”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Sequential characterization of continuity”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, pointwise and uniform continuity, compactness and Heine–Borel in R, extreme value and intermediate value theorems, and continuity on compact sets determines how pipelines behave at scale. Continuity on compact sets yields boundedness, attainment of extrema and uniform continuity; the intermediate value theorem reflects completeness of ℝ and turns sign changes into roots.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Sequential characterization of continuity”. The lesson's worked example “Equivalence of continuity criteria and discontinuities” provides the canonical calculation: (a) Fix $c\\in\\mathbb{R}$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Continuity, Uniform Continuity, the IVT, EVT and Compactness”: Continuity at every point of a noncompact domain does not imply uniform continuity: the pointwise $\\delta$ can shrink from point to point. The extreme value theorem requires both continuity and compactness of the domain; on an open interval $(0,1)$, $f(x)=1/x$ is continuous but unbounded and attains no extrema. The intermediate value theorem guarantees existence of a root or crossing, not uniqueness; monotonicity or strict convexity must be proved separately. Continuity is not necessary for attaining extrema or for the IVT (e.g. monotone jump functions), so hypotheses should be checked rather than treated as automatic. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Continuity, Uniform Continuity, the IVT, EVT and Compactness” to compute the diagnostic; check that Uses midpoint sampling for the Riemann sum. Also verify: Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                ],
                "result": "The worked diagnostic connects “Sequential characterization of continuity” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Sequential characterization of continuity” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Continuity, Uniform Continuity, the IVT, EVT and Compactness”: Continuity at every point of a noncompact domain does not imply uniform continuity: the pointwise $\\delta$ can shrink from point to point. The extreme value theorem requires both continuity and compactness of the domain; on an open interval $(0,1)$, $f(x)=1/x$ is continuous but unbounded and attains no extrema. The intermediate value theorem guarantees existence of a root or crossing, not uniqueness; monotonicity or strict convexity must be proved separately. Continuity is not necessary for attaining extrema or for the IVT (e.g. monotone jump functions), so hypotheses should be checked rather than treated as automatic.",
            "Skipping the type, domain or quantifier audit for “Continuity, Uniform Continuity, the IVT, EVT and Compactness”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Continuity, Uniform Continuity, the IVT, EVT and Compactness”: Uses midpoint sampling for the Riemann sum."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Continuity, Uniform Continuity, the IVT, EVT and Compactness”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Sequential characterization of continuity”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Sequential characterization of continuity” asserts in “Continuity, Uniform Continuity, the IVT, EVT and Compactness”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: Let $f:K\\to\\mathbb{R}$ be continuous with $K\\subseteq\\mathbb{R}$ compact. Then $f$ is bounded, attains its maximum and minimum on $K$, and is uniformly continuous on $K$. If $f:[a,b]\\to\\mathbb{R}$ is continuous, then for every $y$ between $f(a)$ and $f(b)$ there exists $c\\in[a,b]$ with $f(c)=y$; in particular, a continuous function changing sign on $[a,b]$ has a zero in $(a,b)$. Also, a continuous function on a compact set preserves compactness, and the image of a connected interval is an interval.",
                                "Read the display “Sequential characterization of continuity” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Prove continuity or discontinuity of functions using epsilon–delta and sequential criteria. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Sequential characterization of continuity” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Sequential characterization of continuity” in “Continuity, Uniform Continuity, the IVT, EVT and Compactness”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Sequential characterization of continuity”. Use the first objective as a checklist: Prove continuity or discontinuity of functions using epsilon–delta and sequential criteria.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Continuity, Uniform Continuity, the IVT, EVT and Compactness”: Continuity at every point of a noncompact domain does not imply uniform continuity: the pointwise $\\delta$ can shrink from point to point. The extreme value theorem requires both continuity and compactness of the domain; on an open interval $(0,1)$, $f(x)=1/x$ is continuous but unbounded and attains no extrema. The intermediate value theorem guarantees existence of a root or crossing, not uniqueness; monotonicity or strict convexity must be proved separately. Continuity is not necessary for attaining extrema or for the IVT (e.g. monotone jump functions), so hypotheses should be checked rather than treated as automatic.",
                                "Repair the argument by restoring the missing hypothesis before applying “Sequential characterization of continuity”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Sequential characterization of continuity” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Continuity, Uniform Continuity, the IVT, EVT and Compactness” is not a single formula but a chain of precise implications: Prove continuity or discontinuity of functions using epsilon–delta and sequential criteria.",
                                "Distinguish pointwise from uniform continuity and verify uniform continuity on compact sets.",
                                "Continuity on compact sets yields boundedness, attainment of extrema and uniform continuity; the intermediate value theorem reflects completeness of ℝ and turns sign changes into roots.",
                                "Package the derivation as the display “Sequential characterization of continuity”, then verify that the final step matches the formal anchor: Let $f:K\\to\\mathbb{R}$ be continuous with $K\\subseteq\\mathbb{R}$ compact. Then $f$ is bounded, attains its maximum and minimum on $K$, and is uniformly continuous on $K$. If $f:[a,b]\\to\\mathbb{R}$ is continuous, then for every $y$ between $f(a)$ and $f(b)$ there exists $c\\in[a,b]$ with $f(c)=y$; in particular, a continuous function changing sign on $[a,b]$ has a zero in $(a,b)$. Also, a continuous function on a compact set preserves compactness, and the image of a connected interval is an interval."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Sequential characterization of continuity” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Equivalence of continuity criteria and discontinuities” is correct by matching each of its transitions to “Sequential characterization of continuity”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Equivalence of continuity criteria and discontinuities” obtains: (b) On any interval $I$ with at least two points, there are points $x<y$ in $I$ with $x$ rational and $y$ irrational, giving $f(x)=0<1=f(y)$, and points $x'<y'$ with $x'$ irrational and $y'$ rational, giving $f(x')=1>0=f(y')$; hence $f$ is neither increasing nor decreasing on any interval, i.e.",
                                "Each transition must respect the types and hypotheses in “Sequential characterization of continuity”. The subtle failure to test is: Watch the hidden hypothesis in “Continuity, Uniform Continuity, the IVT, EVT and Compactness”: Continuity at every point of a noncompact domain does not imply uniform continuity: the pointwise $\\delta$ can shrink from point to point. The extreme value theorem requires both continuity and compactness of the domain; on an open interval $(0,1)$, $f(x)=1/x$ is continuous but unbounded and attains no extrema. The intermediate value theorem guarantees existence of a root or crossing, not uniqueness; monotonicity or strict convexity must be proved separately. Continuity is not necessary for attaining extrema or for the IVT (e.g. monotone jump functions), so hypotheses should be checked rather than treated as automatic.",
                                "Implement or outline the diagnostic in “Coding lab: Continuity, Uniform Continuity, the IVT, EVT and Compactness”. Verify Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                            ],
                            "result": "The audit matches every transition of “Equivalence of continuity criteria and discontinuities” to “Sequential characterization of continuity”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Continuity, Uniform Continuity, the IVT, EVT and Compactness” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Continuity, Uniform Continuity, the IVT, EVT and Compactness”: Continuity at every point of a noncompact domain does not imply uniform continuity: the pointwise $\\delta$ can shrink from point to point. The extreme value theorem requires both continuity and compactness of the domain; on an open interval $(0,1)$, $f(x)=1/x$ is continuous but unbounded and attains no extrema. The intermediate value theorem guarantees existence of a root or crossing, not uniqueness; monotonicity or strict convexity must be proved separately. Continuity is not necessary for attaining extrema or for the IVT (e.g. monotone jump functions), so hypotheses should be checked rather than treated as automatic.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Sequential characterization of continuity” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Sequential characterization of continuity” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Sequential characterization of continuity”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Equivalence of continuity criteria and discontinuities” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Equivalence of continuity criteria and discontinuities”, whose outcome is: (b) On any interval $I$ with at least two points, there are points $x<y$ in $I$ with $x$ rational and $y$ irrational, giving $f(x)=0<1=f(y)$, and points $x'<y'$ with $x'$ irrational and $y'$ rational, giving $f(x')=1>0=f(y')$; hence $f$ is neither increasing nor decreasing on any interval, i.e.",
                                "Perturb a single input or parameter and read the predicted scaling from “Sequential characterization of continuity”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Uses midpoint sampling for the Riemann sum."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Sequential characterization of continuity”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Continuity, Uniform Continuity, the IVT, EVT and Compactness” into a concrete modelling task. The lesson's connection is: “In modern machine learning, pointwise and uniform continuity, compactness and Heine–Borel in R, extreme value and intermediate value theorems, and continuity on compact sets determines how pipelines behave at scale. Continuity on compact sets yields boundedness, attainment of extrema and uniform continuity; the intermediate value theorem reflects completeness of ℝ and turns sign changes into roots.” Specify the data or distribution, the quantity computed using “Sequential characterization of continuity”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, pointwise and uniform continuity, compactness and Heine–Borel in R, extreme value and intermediate value theorems, and continuity on compact sets determines how pipelines behave at scale. Continuity on compact sets yields boundedness, attainment of extrema and uniform continuity; the intermediate value theorem reflects completeness of ℝ and turns sign changes into roots.",
                                "Map every component of the model to an object in “Sequential characterization of continuity”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Continuity, Uniform Continuity, the IVT, EVT and Compactness”. Validate it with: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Continuity, Uniform Continuity, the IVT, EVT and Compactness”: Continuity at every point of a noncompact domain does not imply uniform continuity: the pointwise $\\delta$ can shrink from point to point. The extreme value theorem requires both continuity and compactness of the domain; on an open interval $(0,1)$, $f(x)=1/x$ is continuous but unbounded and attains no extrema. The intermediate value theorem guarantees existence of a root or crossing, not uniqueness; monotonicity or strict convexity must be proved separately. Continuity is not necessary for attaining extrema or for the IVT (e.g. monotone jump functions), so hypotheses should be checked rather than treated as automatic.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Sequential characterization of continuity”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Continuity, Uniform Continuity, the IVT, EVT and Compactness”. Choose one prerequisite idea from Single-Variable Calculus & Analysis Foundations, combine it explicitly with “Sequential characterization of continuity”, implement or outline “Coding lab: Continuity, Uniform Continuity, the IVT, EVT and Compactness”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Completeness, sup/inf, sequences, limits, Cauchy sequences and Bolzano–Weierstrass; continuity, uniform continuity, IVT, EVT and compactness; derivatives, mean value theorems, L'Hôpital and Taylor polynomials with remainder; series, absolute/conditional convergence, power series and uniform convergence; Riemann integration, the fundamental theorem, improper integrals and numerical integration; elementary separable/linear differential equations, exponential growth/decay and asymptotics.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Sequential characterization of continuity” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Continuity, Uniform Continuity, the IVT, EVT and Compactness” and run the checks: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Continuity, Uniform Continuity, the IVT, EVT and Compactness”: Continuity at every point of a noncompact domain does not imply uniform continuity: the pointwise $\\delta$ can shrink from point to point. The extreme value theorem requires both continuity and compactness of the domain; on an open interval $(0,1)$, $f(x)=1/x$ is continuous but unbounded and attains no extrema. The intermediate value theorem guarantees existence of a root or crossing, not uniqueness; monotonicity or strict convexity must be proved separately. Continuity is not necessary for attaining extrema or for the IVT (e.g. monotone jump functions), so hypotheses should be checked rather than treated as automatic.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Single-Variable Calculus & Analysis Foundations to “Sequential characterization of continuity”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L9.3": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Single-variable analysis supplies the logical engine behind limits, continuity, differentiation and integration. Completeness and compactness explain when optima and fixed points exist, Taylor remainders control approximation error, and convergence tests decide which infinite processes are meaningful. For “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”, anchor every manipulation in the display labelled “Product, quotient and chain rules”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Compute derivatives using product, quotient and chain rules and prove differentiability implies continuity. Apply Rolle's theorem, the mean value theorem and L'Hôpital's rule with verified hypotheses. Expand functions in Taylor polynomials and bound errors using remainder formulas.",
                    "A compact orientation is this: Derivatives linearize functions locally; Rolle, MVT and Cauchy MVT control global behavior from derivative information; L'Hôpital converts indeterminate limits into derivative ratios; and Taylor's theorem with remainder provides polynomial approximation with explicit error bounds. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "State the precise quantifiers of every limit or convergence claim, then test examples and counterexamples. When a formula is differentiated or integrated, track domains and remainder terms; when a series or quadrature is approximated, give an explicit error bound rather than only a numerical value. The danger with “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Proofs from Rolle's theorem and monotonicity”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”, labelled “Product, quotient and chain rules”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Product, quotient and chain rules”.",
                "steps": [
                    "Formal anchor: $f'(a) = \\lim_{h\\to0}\\frac{f(a+h)-f(a)}{h}$ if the limit exists. Rolle's theorem assumes $f$ continuous on $[a,b]$, differentiable on $(a,b)$, and $f(a)=f(b)$, and concludes $f'(c)=0$ for some $c\\in(a,b)$. The mean value theorem drops $f(a)=f(b)$ and concludes $f(b)-f(a)=f'(c)(b-a)$. For $f$ $(n+1)$ times differentiable near $a$, the degree-$n$ Taylor polynomial is $P_n(x)=\\sum_{k=0}^n \\frac{f^{(k)}(a)}{k!}(x-a)^k$, with Lagrange remainder $R_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-a)^{n+1}$ for some $\\xi$ between $a$ and $x$.",
                    "Type the objects in “Product, quotient and chain rules” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Compute derivatives using product, quotient and chain rules and prove differentiability implies continuity.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders” and verify Uses midpoint sampling for the Riemann sum."
                ],
                "result": "A complete answer identifies all objects in “Product, quotient and chain rules”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, differentiability and rules, chain rule, Rolle and mean value theorems, Cauchy MVT, L'Hôpital's rule, Taylor polynomials and Lagrange/integral remainder forms determines how pipelines behave at scale. Derivatives linearize functions locally; Rolle, MVT and Cauchy MVT control global behavior from derivative information; L'Hôpital converts indeterminate limits into derivative ratios; and Taylor's theorem with remainder provides polynomial approximation with explicit error bounds.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Product, quotient and chain rules”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Product, quotient and chain rules”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, differentiability and rules, chain rule, Rolle and mean value theorems, Cauchy MVT, L'Hôpital's rule, Taylor polynomials and Lagrange/integral remainder forms determines how pipelines behave at scale. Derivatives linearize functions locally; Rolle, MVT and Cauchy MVT control global behavior from derivative information; L'Hôpital converts indeterminate limits into derivative ratios; and Taylor's theorem with remainder provides polynomial approximation with explicit error bounds.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Product, quotient and chain rules”. The lesson's worked example “Proofs from Rolle's theorem and monotonicity” provides the canonical calculation: (a) If $f$ is constant on $[a,b]$, then $f'=0$ everywhere and any $c\\in(a,b)$ works.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”: Differentiability is stronger than continuity: a continuous function need not be differentiable, and a function can be differentiable without having a continuous derivative. The mean value theorem requires continuity on the closed interval and differentiability on the open interval; applying it to discontinuous or unbounded functions invalid. L'Hôpital's rule applies only to indeterminate forms and requires differentiability near the point (not necessarily at the point itself) and a finite/infinite limit of the derivative ratio; it can fail if that limit does not exist (e.g. $x\\sin(1/x)$ ratios) even when the original limit exists. Taylor expansions in $x$ require a base point and a radius of convergence; truncating without a remainder estimate gives no rigorous error bound. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders” to compute the diagnostic; check that Uses midpoint sampling for the Riemann sum. Also verify: Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                ],
                "result": "The worked diagnostic connects “Product, quotient and chain rules” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Product, quotient and chain rules” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”: Differentiability is stronger than continuity: a continuous function need not be differentiable, and a function can be differentiable without having a continuous derivative. The mean value theorem requires continuity on the closed interval and differentiability on the open interval; applying it to discontinuous or unbounded functions invalid. L'Hôpital's rule applies only to indeterminate forms and requires differentiability near the point (not necessarily at the point itself) and a finite/infinite limit of the derivative ratio; it can fail if that limit does not exist (e.g. $x\\sin(1/x)$ ratios) even when the original limit exists. Taylor expansions in $x$ require a base point and a radius of convergence; truncating without a remainder estimate gives no rigorous error bound.",
            "Skipping the type, domain or quantifier audit for “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”: Uses midpoint sampling for the Riemann sum."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Product, quotient and chain rules”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Product, quotient and chain rules” asserts in “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: $f'(a) = \\lim_{h\\to0}\\frac{f(a+h)-f(a)}{h}$ if the limit exists. Rolle's theorem assumes $f$ continuous on $[a,b]$, differentiable on $(a,b)$, and $f(a)=f(b)$, and concludes $f'(c)=0$ for some $c\\in(a,b)$. The mean value theorem drops $f(a)=f(b)$ and concludes $f(b)-f(a)=f'(c)(b-a)$. For $f$ $(n+1)$ times differentiable near $a$, the degree-$n$ Taylor polynomial is $P_n(x)=\\sum_{k=0}^n \\frac{f^{(k)}(a)}{k!}(x-a)^k$, with Lagrange remainder $R_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-a)^{n+1}$ for some $\\xi$ between $a$ and $x$.",
                                "Read the display “Product, quotient and chain rules” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Compute derivatives using product, quotient and chain rules and prove differentiability implies continuity. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Product, quotient and chain rules” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Product, quotient and chain rules” in “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Product, quotient and chain rules”. Use the first objective as a checklist: Compute derivatives using product, quotient and chain rules and prove differentiability implies continuity.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”: Differentiability is stronger than continuity: a continuous function need not be differentiable, and a function can be differentiable without having a continuous derivative. The mean value theorem requires continuity on the closed interval and differentiability on the open interval; applying it to discontinuous or unbounded functions invalid. L'Hôpital's rule applies only to indeterminate forms and requires differentiability near the point (not necessarily at the point itself) and a finite/infinite limit of the derivative ratio; it can fail if that limit does not exist (e.g. $x\\sin(1/x)$ ratios) even when the original limit exists. Taylor expansions in $x$ require a base point and a radius of convergence; truncating without a remainder estimate gives no rigorous error bound.",
                                "Repair the argument by restoring the missing hypothesis before applying “Product, quotient and chain rules”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Product, quotient and chain rules” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders” is not a single formula but a chain of precise implications: Compute derivatives using product, quotient and chain rules and prove differentiability implies continuity.",
                                "Apply Rolle's theorem, the mean value theorem and L'Hôpital's rule with verified hypotheses.",
                                "Derivatives linearize functions locally; Rolle, MVT and Cauchy MVT control global behavior from derivative information; L'Hôpital converts indeterminate limits into derivative ratios; and Taylor's theorem with remainder provides polynomial approximation with explicit error bounds.",
                                "Package the derivation as the display “Product, quotient and chain rules”, then verify that the final step matches the formal anchor: $f'(a) = \\lim_{h\\to0}\\frac{f(a+h)-f(a)}{h}$ if the limit exists. Rolle's theorem assumes $f$ continuous on $[a,b]$, differentiable on $(a,b)$, and $f(a)=f(b)$, and concludes $f'(c)=0$ for some $c\\in(a,b)$. The mean value theorem drops $f(a)=f(b)$ and concludes $f(b)-f(a)=f'(c)(b-a)$. For $f$ $(n+1)$ times differentiable near $a$, the degree-$n$ Taylor polynomial is $P_n(x)=\\sum_{k=0}^n \\frac{f^{(k)}(a)}{k!}(x-a)^k$, with Lagrange remainder $R_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-a)^{n+1}$ for some $\\xi$ between $a$ and $x$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Product, quotient and chain rules” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Proofs from Rolle's theorem and monotonicity” is correct by matching each of its transitions to “Product, quotient and chain rules”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Proofs from Rolle's theorem and monotonicity” obtains: (b) Fix $x_0\\in I$.",
                                "Each transition must respect the types and hypotheses in “Product, quotient and chain rules”. The subtle failure to test is: Watch the hidden hypothesis in “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”: Differentiability is stronger than continuity: a continuous function need not be differentiable, and a function can be differentiable without having a continuous derivative. The mean value theorem requires continuity on the closed interval and differentiability on the open interval; applying it to discontinuous or unbounded functions invalid. L'Hôpital's rule applies only to indeterminate forms and requires differentiability near the point (not necessarily at the point itself) and a finite/infinite limit of the derivative ratio; it can fail if that limit does not exist (e.g. $x\\sin(1/x)$ ratios) even when the original limit exists. Taylor expansions in $x$ require a base point and a radius of convergence; truncating without a remainder estimate gives no rigorous error bound.",
                                "Implement or outline the diagnostic in “Coding lab: Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”. Verify Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                            ],
                            "result": "The audit matches every transition of “Proofs from Rolle's theorem and monotonicity” to “Product, quotient and chain rules”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”: Differentiability is stronger than continuity: a continuous function need not be differentiable, and a function can be differentiable without having a continuous derivative. The mean value theorem requires continuity on the closed interval and differentiability on the open interval; applying it to discontinuous or unbounded functions invalid. L'Hôpital's rule applies only to indeterminate forms and requires differentiability near the point (not necessarily at the point itself) and a finite/infinite limit of the derivative ratio; it can fail if that limit does not exist (e.g. $x\\sin(1/x)$ ratios) even when the original limit exists. Taylor expansions in $x$ require a base point and a radius of convergence; truncating without a remainder estimate gives no rigorous error bound.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Product, quotient and chain rules” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Product, quotient and chain rules” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Product, quotient and chain rules”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Proofs from Rolle's theorem and monotonicity” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Proofs from Rolle's theorem and monotonicity”, whose outcome is: (b) Fix $x_0\\in I$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Product, quotient and chain rules”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Uses midpoint sampling for the Riemann sum."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Product, quotient and chain rules”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders” into a concrete modelling task. The lesson's connection is: “In modern machine learning, differentiability and rules, chain rule, Rolle and mean value theorems, Cauchy MVT, L'Hôpital's rule, Taylor polynomials and Lagrange/integral remainder forms determines how pipelines behave at scale. Derivatives linearize functions locally; Rolle, MVT and Cauchy MVT control global behavior from derivative information; L'Hôpital converts indeterminate limits into derivative ratios; and Taylor's theorem with remainder provides polynomial approximation with explicit error bounds.” Specify the data or distribution, the quantity computed using “Product, quotient and chain rules”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, differentiability and rules, chain rule, Rolle and mean value theorems, Cauchy MVT, L'Hôpital's rule, Taylor polynomials and Lagrange/integral remainder forms determines how pipelines behave at scale. Derivatives linearize functions locally; Rolle, MVT and Cauchy MVT control global behavior from derivative information; L'Hôpital converts indeterminate limits into derivative ratios; and Taylor's theorem with remainder provides polynomial approximation with explicit error bounds.",
                                "Map every component of the model to an object in “Product, quotient and chain rules”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”. Validate it with: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”: Differentiability is stronger than continuity: a continuous function need not be differentiable, and a function can be differentiable without having a continuous derivative. The mean value theorem requires continuity on the closed interval and differentiability on the open interval; applying it to discontinuous or unbounded functions invalid. L'Hôpital's rule applies only to indeterminate forms and requires differentiability near the point (not necessarily at the point itself) and a finite/infinite limit of the derivative ratio; it can fail if that limit does not exist (e.g. $x\\sin(1/x)$ ratios) even when the original limit exists. Taylor expansions in $x$ require a base point and a radius of convergence; truncating without a remainder estimate gives no rigorous error bound.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Product, quotient and chain rules”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”. Choose one prerequisite idea from Single-Variable Calculus & Analysis Foundations, combine it explicitly with “Product, quotient and chain rules”, implement or outline “Coding lab: Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Completeness, sup/inf, sequences, limits, Cauchy sequences and Bolzano–Weierstrass; continuity, uniform continuity, IVT, EVT and compactness; derivatives, mean value theorems, L'Hôpital and Taylor polynomials with remainder; series, absolute/conditional convergence, power series and uniform convergence; Riemann integration, the fundamental theorem, improper integrals and numerical integration; elementary separable/linear differential equations, exponential growth/decay and asymptotics.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Product, quotient and chain rules” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders” and run the checks: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Derivatives, the Mean Value Theorems, L'Hôpital and Taylor Remainders”: Differentiability is stronger than continuity: a continuous function need not be differentiable, and a function can be differentiable without having a continuous derivative. The mean value theorem requires continuity on the closed interval and differentiability on the open interval; applying it to discontinuous or unbounded functions invalid. L'Hôpital's rule applies only to indeterminate forms and requires differentiability near the point (not necessarily at the point itself) and a finite/infinite limit of the derivative ratio; it can fail if that limit does not exist (e.g. $x\\sin(1/x)$ ratios) even when the original limit exists. Taylor expansions in $x$ require a base point and a radius of convergence; truncating without a remainder estimate gives no rigorous error bound.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Single-Variable Calculus & Analysis Foundations to “Product, quotient and chain rules”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L9.4": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Single-variable analysis supplies the logical engine behind limits, continuity, differentiation and integration. Completeness and compactness explain when optima and fixed points exist, Taylor remainders control approximation error, and convergence tests decide which infinite processes are meaningful. For “Series, Convergence Tests, Power Series and Uniform Convergence”, anchor every manipulation in the display labelled “p-series and alternating harmonic series”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Determine convergence, absolute convergence and conditional convergence of series using standard tests. Compute radii and intervals of convergence of power series and justify termwise operations. Distinguish pointwise from uniform convergence and apply the Weierstrass M-test.",
                    "A compact orientation is this: Series convergence is controlled by partial sums and comparison/integral/ratio/root/Dirichlet tests; absolute convergence permits rearrangement, conditionally convergent series do not; power series have a radius of convergence with termwise calculus inside; and uniform convergence (verified by the M-test) legitimizes exchanging limits, sums and integrals. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "State the precise quantifiers of every limit or convergence claim, then test examples and counterexamples. When a formula is differentiated or integrated, track domains and remainder terms; when a series or quadrature is approximated, give an explicit error bound rather than only a numerical value. The danger with “Series, Convergence Tests, Power Series and Uniform Convergence” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Convergence tests and error estimates”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Series, Convergence Tests, Power Series and Uniform Convergence”, labelled “p-series and alternating harmonic series”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “p-series and alternating harmonic series”.",
                "steps": [
                    "Formal anchor: The series $\\sum_{k=1}^\\infty a_k$ converges if $S_n=\\sum_{k=1}^n a_k$ converges, and converges absolutely if $\\sum|a_k|<\\infty$. A power series $\\sum_{k=0}^\\infty c_k(x-a)^k$ has radius of convergence $R^{-1}=\\limsup_{k\\to\\infty}|c_k|^{1/k}$, converging absolutely for $|x-a|<R$. A sequence of functions $f_n$ converges uniformly to $f$ on $E$ if $\\sup_{x\\in E}|f_n(x)-f(x)|\\to0$. The series $\\sum f_k$ converges uniformly on $E$ if its partial sums do; the Weierstrass M-test assumes $|f_k(x)|\\le M_k$ on $E$ with $\\sum M_k<\\infty$.",
                    "Type the objects in “p-series and alternating harmonic series” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Determine convergence, absolute convergence and conditional convergence of series using standard tests.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Series, Convergence Tests, Power Series and Uniform Convergence” and verify Uses midpoint sampling for the Riemann sum."
                ],
                "result": "A complete answer identifies all objects in “p-series and alternating harmonic series”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Series, Convergence Tests, Power Series and Uniform Convergence”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Series, Convergence Tests, Power Series and Uniform Convergence” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, series and partial sums, comparison/integral/ratio/root/Dirichlet tests, absolute and conditional convergence, rearrangement, power series and radius of convergence, uniform convergence of function sequences and series determines how pipelines behave at scale. Series convergence is controlled by partial sums and comparison/integral/ratio/root/Dirichlet tests; absolute convergence permits rearrangement, conditionally convergent series do not; power series have a radius of convergence with termwise calculus inside; and uniform convergence (verified by the M-test) legitimizes exchanging limits, sums and integrals.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “p-series and alternating harmonic series”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “p-series and alternating harmonic series”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, series and partial sums, comparison/integral/ratio/root/Dirichlet tests, absolute and conditional convergence, rearrangement, power series and radius of convergence, uniform convergence of function sequences and series determines how pipelines behave at scale. Series convergence is controlled by partial sums and comparison/integral/ratio/root/Dirichlet tests; absolute convergence permits rearrangement, conditionally convergent series do not; power series have a radius of convergence with termwise calculus inside; and uniform convergence (verified by the M-test) legitimizes exchanging limits, sums and integrals.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “p-series and alternating harmonic series”. The lesson's worked example “Convergence tests and error estimates” provides the canonical calculation: (a) Ratio $\\frac{(k+1)^2/2^{k+1}}{k^2/2^k}=\\frac{(k+1)^2}{2k^2}\\to\\frac12<1$, so the series converges; terms are positive, hence absolutely.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Series, Convergence Tests, Power Series and Uniform Convergence”: $a_k\\to0$ is necessary but far from sufficient (harmonic series). Ratio and root tests are inconclusive when the limit is $1$; e.g. $\\sum1/k$ and $\\sum1/k^2$ both have ratio limit $1$. Rearranging a conditionally convergent series changes the sum; only absolute convergence licenses arbitrary reordering. A power series may converge at one or both endpoints, and termwise differentiation can fail at endpoints. Pointwise convergence does not preserve continuity or allow interchange of limit and integral; uniform convergence is needed, and the M-test is sufficient but not necessary for uniform convergence. When using the Lagrange form of Taylor remainder or expanding a function in a Maclaurin series, check the radius of convergence and remain within it. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Series, Convergence Tests, Power Series and Uniform Convergence” to compute the diagnostic; check that Uses midpoint sampling for the Riemann sum. Also verify: Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                ],
                "result": "The worked diagnostic connects “p-series and alternating harmonic series” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “p-series and alternating harmonic series” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Series, Convergence Tests, Power Series and Uniform Convergence”: $a_k\\to0$ is necessary but far from sufficient (harmonic series). Ratio and root tests are inconclusive when the limit is $1$; e.g. $\\sum1/k$ and $\\sum1/k^2$ both have ratio limit $1$. Rearranging a conditionally convergent series changes the sum; only absolute convergence licenses arbitrary reordering. A power series may converge at one or both endpoints, and termwise differentiation can fail at endpoints. Pointwise convergence does not preserve continuity or allow interchange of limit and integral; uniform convergence is needed, and the M-test is sufficient but not necessary for uniform convergence. When using the Lagrange form of Taylor remainder or expanding a function in a Maclaurin series, check the radius of convergence and remain within it.",
            "Skipping the type, domain or quantifier audit for “Series, Convergence Tests, Power Series and Uniform Convergence”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Series, Convergence Tests, Power Series and Uniform Convergence”: Uses midpoint sampling for the Riemann sum."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Series, Convergence Tests, Power Series and Uniform Convergence”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “p-series and alternating harmonic series”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “p-series and alternating harmonic series” asserts in “Series, Convergence Tests, Power Series and Uniform Convergence”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The series $\\sum_{k=1}^\\infty a_k$ converges if $S_n=\\sum_{k=1}^n a_k$ converges, and converges absolutely if $\\sum|a_k|<\\infty$. A power series $\\sum_{k=0}^\\infty c_k(x-a)^k$ has radius of convergence $R^{-1}=\\limsup_{k\\to\\infty}|c_k|^{1/k}$, converging absolutely for $|x-a|<R$. A sequence of functions $f_n$ converges uniformly to $f$ on $E$ if $\\sup_{x\\in E}|f_n(x)-f(x)|\\to0$. The series $\\sum f_k$ converges uniformly on $E$ if its partial sums do; the Weierstrass M-test assumes $|f_k(x)|\\le M_k$ on $E$ with $\\sum M_k<\\infty$.",
                                "Read the display “p-series and alternating harmonic series” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Determine convergence, absolute convergence and conditional convergence of series using standard tests. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “p-series and alternating harmonic series” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “p-series and alternating harmonic series” in “Series, Convergence Tests, Power Series and Uniform Convergence”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “p-series and alternating harmonic series”. Use the first objective as a checklist: Determine convergence, absolute convergence and conditional convergence of series using standard tests.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Series, Convergence Tests, Power Series and Uniform Convergence”: $a_k\\to0$ is necessary but far from sufficient (harmonic series). Ratio and root tests are inconclusive when the limit is $1$; e.g. $\\sum1/k$ and $\\sum1/k^2$ both have ratio limit $1$. Rearranging a conditionally convergent series changes the sum; only absolute convergence licenses arbitrary reordering. A power series may converge at one or both endpoints, and termwise differentiation can fail at endpoints. Pointwise convergence does not preserve continuity or allow interchange of limit and integral; uniform convergence is needed, and the M-test is sufficient but not necessary for uniform convergence. When using the Lagrange form of Taylor remainder or expanding a function in a Maclaurin series, check the radius of convergence and remain within it.",
                                "Repair the argument by restoring the missing hypothesis before applying “p-series and alternating harmonic series”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “p-series and alternating harmonic series” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Series, Convergence Tests, Power Series and Uniform Convergence” is not a single formula but a chain of precise implications: Determine convergence, absolute convergence and conditional convergence of series using standard tests.",
                                "Compute radii and intervals of convergence of power series and justify termwise operations.",
                                "Series convergence is controlled by partial sums and comparison/integral/ratio/root/Dirichlet tests; absolute convergence permits rearrangement, conditionally convergent series do not; power series have a radius of convergence with termwise calculus inside; and uniform convergence (verified by the M-test) legitimizes exchanging limits, sums and integrals.",
                                "Package the derivation as the display “p-series and alternating harmonic series”, then verify that the final step matches the formal anchor: The series $\\sum_{k=1}^\\infty a_k$ converges if $S_n=\\sum_{k=1}^n a_k$ converges, and converges absolutely if $\\sum|a_k|<\\infty$. A power series $\\sum_{k=0}^\\infty c_k(x-a)^k$ has radius of convergence $R^{-1}=\\limsup_{k\\to\\infty}|c_k|^{1/k}$, converging absolutely for $|x-a|<R$. A sequence of functions $f_n$ converges uniformly to $f$ on $E$ if $\\sup_{x\\in E}|f_n(x)-f(x)|\\to0$. The series $\\sum f_k$ converges uniformly on $E$ if its partial sums do; the Weierstrass M-test assumes $|f_k(x)|\\le M_k$ on $E$ with $\\sum M_k<\\infty$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “p-series and alternating harmonic series” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Convergence tests and error estimates” is correct by matching each of its transitions to “p-series and alternating harmonic series”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Convergence tests and error estimates” obtains: Since $b_k\\ge 1/\\sqrt k$ and $\\sum k^{-1/2}$ diverges ($p=1/2\\le1$), comparison shows $\\sum b_k$ diverges, so the convergence is conditional.",
                                "Each transition must respect the types and hypotheses in “p-series and alternating harmonic series”. The subtle failure to test is: Watch the hidden hypothesis in “Series, Convergence Tests, Power Series and Uniform Convergence”: $a_k\\to0$ is necessary but far from sufficient (harmonic series). Ratio and root tests are inconclusive when the limit is $1$; e.g. $\\sum1/k$ and $\\sum1/k^2$ both have ratio limit $1$. Rearranging a conditionally convergent series changes the sum; only absolute convergence licenses arbitrary reordering. A power series may converge at one or both endpoints, and termwise differentiation can fail at endpoints. Pointwise convergence does not preserve continuity or allow interchange of limit and integral; uniform convergence is needed, and the M-test is sufficient but not necessary for uniform convergence. When using the Lagrange form of Taylor remainder or expanding a function in a Maclaurin series, check the radius of convergence and remain within it.",
                                "Implement or outline the diagnostic in “Coding lab: Series, Convergence Tests, Power Series and Uniform Convergence”. Verify Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                            ],
                            "result": "The audit matches every transition of “Convergence tests and error estimates” to “p-series and alternating harmonic series”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Series, Convergence Tests, Power Series and Uniform Convergence” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Series, Convergence Tests, Power Series and Uniform Convergence”: $a_k\\to0$ is necessary but far from sufficient (harmonic series). Ratio and root tests are inconclusive when the limit is $1$; e.g. $\\sum1/k$ and $\\sum1/k^2$ both have ratio limit $1$. Rearranging a conditionally convergent series changes the sum; only absolute convergence licenses arbitrary reordering. A power series may converge at one or both endpoints, and termwise differentiation can fail at endpoints. Pointwise convergence does not preserve continuity or allow interchange of limit and integral; uniform convergence is needed, and the M-test is sufficient but not necessary for uniform convergence. When using the Lagrange form of Taylor remainder or expanding a function in a Maclaurin series, check the radius of convergence and remain within it.",
                                "Construct a concrete object that keeps every remaining hypothesis of “p-series and alternating harmonic series” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “p-series and alternating harmonic series” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “p-series and alternating harmonic series”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Convergence tests and error estimates” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Convergence tests and error estimates”, whose outcome is: Since $b_k\\ge 1/\\sqrt k$ and $\\sum k^{-1/2}$ diverges ($p=1/2\\le1$), comparison shows $\\sum b_k$ diverges, so the convergence is conditional.",
                                "Perturb a single input or parameter and read the predicted scaling from “p-series and alternating harmonic series”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Uses midpoint sampling for the Riemann sum."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “p-series and alternating harmonic series”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Series, Convergence Tests, Power Series and Uniform Convergence” into a concrete modelling task. The lesson's connection is: “In modern machine learning, series and partial sums, comparison/integral/ratio/root/Dirichlet tests, absolute and conditional convergence, rearrangement, power series and radius of convergence, uniform convergence of function sequences and series determines how pipelines behave at scale. Series convergence is controlled by partial sums and comparison/integral/ratio/root/Dirichlet tests; absolute convergence permits rearrangement, conditionally convergent series do not; power series have a radius of convergence with termwise calculus inside; and uniform convergence (verified by the M-test) legitimizes exchanging limits, sums and integrals.” Specify the data or distribution, the quantity computed using “p-series and alternating harmonic series”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, series and partial sums, comparison/integral/ratio/root/Dirichlet tests, absolute and conditional convergence, rearrangement, power series and radius of convergence, uniform convergence of function sequences and series determines how pipelines behave at scale. Series convergence is controlled by partial sums and comparison/integral/ratio/root/Dirichlet tests; absolute convergence permits rearrangement, conditionally convergent series do not; power series have a radius of convergence with termwise calculus inside; and uniform convergence (verified by the M-test) legitimizes exchanging limits, sums and integrals.",
                                "Map every component of the model to an object in “p-series and alternating harmonic series”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Series, Convergence Tests, Power Series and Uniform Convergence”. Validate it with: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Series, Convergence Tests, Power Series and Uniform Convergence”: $a_k\\to0$ is necessary but far from sufficient (harmonic series). Ratio and root tests are inconclusive when the limit is $1$; e.g. $\\sum1/k$ and $\\sum1/k^2$ both have ratio limit $1$. Rearranging a conditionally convergent series changes the sum; only absolute convergence licenses arbitrary reordering. A power series may converge at one or both endpoints, and termwise differentiation can fail at endpoints. Pointwise convergence does not preserve continuity or allow interchange of limit and integral; uniform convergence is needed, and the M-test is sufficient but not necessary for uniform convergence. When using the Lagrange form of Taylor remainder or expanding a function in a Maclaurin series, check the radius of convergence and remain within it.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “p-series and alternating harmonic series”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Series, Convergence Tests, Power Series and Uniform Convergence”. Choose one prerequisite idea from Single-Variable Calculus & Analysis Foundations, combine it explicitly with “p-series and alternating harmonic series”, implement or outline “Coding lab: Series, Convergence Tests, Power Series and Uniform Convergence”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Completeness, sup/inf, sequences, limits, Cauchy sequences and Bolzano–Weierstrass; continuity, uniform continuity, IVT, EVT and compactness; derivatives, mean value theorems, L'Hôpital and Taylor polynomials with remainder; series, absolute/conditional convergence, power series and uniform convergence; Riemann integration, the fundamental theorem, improper integrals and numerical integration; elementary separable/linear differential equations, exponential growth/decay and asymptotics.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “p-series and alternating harmonic series” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Series, Convergence Tests, Power Series and Uniform Convergence” and run the checks: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Series, Convergence Tests, Power Series and Uniform Convergence”: $a_k\\to0$ is necessary but far from sufficient (harmonic series). Ratio and root tests are inconclusive when the limit is $1$; e.g. $\\sum1/k$ and $\\sum1/k^2$ both have ratio limit $1$. Rearranging a conditionally convergent series changes the sum; only absolute convergence licenses arbitrary reordering. A power series may converge at one or both endpoints, and termwise differentiation can fail at endpoints. Pointwise convergence does not preserve continuity or allow interchange of limit and integral; uniform convergence is needed, and the M-test is sufficient but not necessary for uniform convergence. When using the Lagrange form of Taylor remainder or expanding a function in a Maclaurin series, check the radius of convergence and remain within it.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Single-Variable Calculus & Analysis Foundations to “p-series and alternating harmonic series”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L9.5": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Single-variable analysis supplies the logical engine behind limits, continuity, differentiation and integration. Completeness and compactness explain when optima and fixed points exist, Taylor remainders control approximation error, and convergence tests decide which infinite processes are meaningful. For “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”, anchor every manipulation in the display labelled “Fundamental theorem of calculus (both parts)”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Decide Riemann integrability using Darboux sums and prove basic properties. Apply both parts of the fundamental theorem of calculus and standard integration techniques. Test convergence of improper integrals and estimate definite integrals with quadrature error bounds.",
                    "A compact orientation is this: The Riemann integral is a controlled limit of sums, continuous functions are integrable, the fundamental theorem links area functions to antiderivatives, improper integrals require limit convergence at each singular endpoint or infinity, and quadrature error bounds quantify numerical approximation. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "State the precise quantifiers of every limit or convergence claim, then test examples and counterexamples. When a formula is differentiated or integrated, track domains and remainder terms; when a series or quadrature is approximated, give an explicit error bound rather than only a numerical value. The danger with “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Integrability, FTC and Leibniz rule”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”, labelled “Fundamental theorem of calculus (both parts)”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Fundamental theorem of calculus (both parts)”.",
                "steps": [
                    "Formal anchor: For a partition $P$ of $[a,b]$, the Riemann sum is $\\sum_{k=1}^n f(x_k^*)\\Delta x_k$. The function $f$ is Riemann integrable if these sums converge to the same limit $\\int_a^b f$ as $\\|P\\|\\to0$; equivalently $\\overline{S}(P)-\\underline{S}(P)\\to0$. If $f$ is continuous on $[a,b]$, then $F(x)=\\int_a^x f(t)\\,dt$ satisfies $F'=f$, and $\\int_a^b f = G(b)-G(a)$ for any antiderivative $G$. An improper integral over $[a,\\infty)$ is $\\lim_{R\\to\\infty}\\int_a^R f$; an endpoint singularity at $a$ is handled by $\\lim_{\\varepsilon\\to0^+}\\int_{a+\\varepsilon}^b f$.",
                    "Type the objects in “Fundamental theorem of calculus (both parts)” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Decide Riemann integrability using Darboux sums and prove basic properties.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature” and verify Uses midpoint sampling for the Riemann sum."
                ],
                "result": "A complete answer identifies all objects in “Fundamental theorem of calculus (both parts)”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, darboux/Riemann sums, integrability of continuous and monotone functions, fundamental theorem of calculus, integration techniques, improper integrals, convergence comparisons and quadrature error bounds determines how pipelines behave at scale. The Riemann integral is a controlled limit of sums, continuous functions are integrable, the fundamental theorem links area functions to antiderivatives, improper integrals require limit convergence at each singular endpoint or infinity, and quadrature error bounds quantify numerical approximation.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Fundamental theorem of calculus (both parts)”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Fundamental theorem of calculus (both parts)”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, darboux/Riemann sums, integrability of continuous and monotone functions, fundamental theorem of calculus, integration techniques, improper integrals, convergence comparisons and quadrature error bounds determines how pipelines behave at scale. The Riemann integral is a controlled limit of sums, continuous functions are integrable, the fundamental theorem links area functions to antiderivatives, improper integrals require limit convergence at each singular endpoint or infinity, and quadrature error bounds quantify numerical approximation.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Fundamental theorem of calculus (both parts)”. The lesson's worked example “Integrability, FTC and Leibniz rule” provides the canonical calculation: (a) Let $|f|\\le M$ and let $D=\\{d_1,\\dots,d_m\\}$ be the discontinuity set.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”: The fundamental theorem requires continuity of the integrand (or suitable integrability plus an antiderivative condition); applying $G(b)-G(a)$ to functions with interior singularities (e.g. $1/x^2$ on $[-1,1]$) gives nonsense because the integral diverges. Riemann integrability is not preserved by taking pointwise limits; and an improper integral over $(-\\infty,\\infty)$ must converge separately on both tails, not merely as a symmetric principal value. When using comparison, establish nonnegativity on the whole range and handle singularities at both endpoints separately. Quadrature error formulas require the stated derivatives and only give worst-case bounds; for oscillatory or peaked integrands, uniform mesh rules may need very large $n$. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature” to compute the diagnostic; check that Uses midpoint sampling for the Riemann sum. Also verify: Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                ],
                "result": "The worked diagnostic connects “Fundamental theorem of calculus (both parts)” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Fundamental theorem of calculus (both parts)” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”: The fundamental theorem requires continuity of the integrand (or suitable integrability plus an antiderivative condition); applying $G(b)-G(a)$ to functions with interior singularities (e.g. $1/x^2$ on $[-1,1]$) gives nonsense because the integral diverges. Riemann integrability is not preserved by taking pointwise limits; and an improper integral over $(-\\infty,\\infty)$ must converge separately on both tails, not merely as a symmetric principal value. When using comparison, establish nonnegativity on the whole range and handle singularities at both endpoints separately. Quadrature error formulas require the stated derivatives and only give worst-case bounds; for oscillatory or peaked integrands, uniform mesh rules may need very large $n$.",
            "Skipping the type, domain or quantifier audit for “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”: Uses midpoint sampling for the Riemann sum."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Fundamental theorem of calculus (both parts)”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Fundamental theorem of calculus (both parts)” asserts in “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For a partition $P$ of $[a,b]$, the Riemann sum is $\\sum_{k=1}^n f(x_k^*)\\Delta x_k$. The function $f$ is Riemann integrable if these sums converge to the same limit $\\int_a^b f$ as $\\|P\\|\\to0$; equivalently $\\overline{S}(P)-\\underline{S}(P)\\to0$. If $f$ is continuous on $[a,b]$, then $F(x)=\\int_a^x f(t)\\,dt$ satisfies $F'=f$, and $\\int_a^b f = G(b)-G(a)$ for any antiderivative $G$. An improper integral over $[a,\\infty)$ is $\\lim_{R\\to\\infty}\\int_a^R f$; an endpoint singularity at $a$ is handled by $\\lim_{\\varepsilon\\to0^+}\\int_{a+\\varepsilon}^b f$.",
                                "Read the display “Fundamental theorem of calculus (both parts)” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Decide Riemann integrability using Darboux sums and prove basic properties. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Fundamental theorem of calculus (both parts)” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Fundamental theorem of calculus (both parts)” in “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Fundamental theorem of calculus (both parts)”. Use the first objective as a checklist: Decide Riemann integrability using Darboux sums and prove basic properties.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”: The fundamental theorem requires continuity of the integrand (or suitable integrability plus an antiderivative condition); applying $G(b)-G(a)$ to functions with interior singularities (e.g. $1/x^2$ on $[-1,1]$) gives nonsense because the integral diverges. Riemann integrability is not preserved by taking pointwise limits; and an improper integral over $(-\\infty,\\infty)$ must converge separately on both tails, not merely as a symmetric principal value. When using comparison, establish nonnegativity on the whole range and handle singularities at both endpoints separately. Quadrature error formulas require the stated derivatives and only give worst-case bounds; for oscillatory or peaked integrands, uniform mesh rules may need very large $n$.",
                                "Repair the argument by restoring the missing hypothesis before applying “Fundamental theorem of calculus (both parts)”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Fundamental theorem of calculus (both parts)” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature” is not a single formula but a chain of precise implications: Decide Riemann integrability using Darboux sums and prove basic properties.",
                                "Apply both parts of the fundamental theorem of calculus and standard integration techniques.",
                                "The Riemann integral is a controlled limit of sums, continuous functions are integrable, the fundamental theorem links area functions to antiderivatives, improper integrals require limit convergence at each singular endpoint or infinity, and quadrature error bounds quantify numerical approximation.",
                                "Package the derivation as the display “Fundamental theorem of calculus (both parts)”, then verify that the final step matches the formal anchor: For a partition $P$ of $[a,b]$, the Riemann sum is $\\sum_{k=1}^n f(x_k^*)\\Delta x_k$. The function $f$ is Riemann integrable if these sums converge to the same limit $\\int_a^b f$ as $\\|P\\|\\to0$; equivalently $\\overline{S}(P)-\\underline{S}(P)\\to0$. If $f$ is continuous on $[a,b]$, then $F(x)=\\int_a^x f(t)\\,dt$ satisfies $F'=f$, and $\\int_a^b f = G(b)-G(a)$ for any antiderivative $G$. An improper integral over $[a,\\infty)$ is $\\lim_{R\\to\\infty}\\int_a^R f$; an endpoint singularity at $a$ is handled by $\\lim_{\\varepsilon\\to0^+}\\int_{a+\\varepsilon}^b f$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Fundamental theorem of calculus (both parts)” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Integrability, FTC and Leibniz rule” is correct by matching each of its transitions to “Fundamental theorem of calculus (both parts)”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Integrability, FTC and Leibniz rule” obtains: For this partition, the contribution to $\\overline{S}(P)-\\underline{S}(P)$ from pieces intersecting $J_i$ is at most $2M\\sum|J_i|<\\varepsilon/2$ (the intervals containing pieces may add at most two extra tiny pieces per $J_i$; absorb into constants or choose total length < ε/(8M) to be safe).",
                                "Each transition must respect the types and hypotheses in “Fundamental theorem of calculus (both parts)”. The subtle failure to test is: Watch the hidden hypothesis in “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”: The fundamental theorem requires continuity of the integrand (or suitable integrability plus an antiderivative condition); applying $G(b)-G(a)$ to functions with interior singularities (e.g. $1/x^2$ on $[-1,1]$) gives nonsense because the integral diverges. Riemann integrability is not preserved by taking pointwise limits; and an improper integral over $(-\\infty,\\infty)$ must converge separately on both tails, not merely as a symmetric principal value. When using comparison, establish nonnegativity on the whole range and handle singularities at both endpoints separately. Quadrature error formulas require the stated derivatives and only give worst-case bounds; for oscillatory or peaked integrands, uniform mesh rules may need very large $n$.",
                                "Implement or outline the diagnostic in “Coding lab: Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”. Verify Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                            ],
                            "result": "The audit matches every transition of “Integrability, FTC and Leibniz rule” to “Fundamental theorem of calculus (both parts)”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”: The fundamental theorem requires continuity of the integrand (or suitable integrability plus an antiderivative condition); applying $G(b)-G(a)$ to functions with interior singularities (e.g. $1/x^2$ on $[-1,1]$) gives nonsense because the integral diverges. Riemann integrability is not preserved by taking pointwise limits; and an improper integral over $(-\\infty,\\infty)$ must converge separately on both tails, not merely as a symmetric principal value. When using comparison, establish nonnegativity on the whole range and handle singularities at both endpoints separately. Quadrature error formulas require the stated derivatives and only give worst-case bounds; for oscillatory or peaked integrands, uniform mesh rules may need very large $n$.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Fundamental theorem of calculus (both parts)” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Fundamental theorem of calculus (both parts)” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Fundamental theorem of calculus (both parts)”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Integrability, FTC and Leibniz rule” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Integrability, FTC and Leibniz rule”, whose outcome is: For this partition, the contribution to $\\overline{S}(P)-\\underline{S}(P)$ from pieces intersecting $J_i$ is at most $2M\\sum|J_i|<\\varepsilon/2$ (the intervals containing pieces may add at most two extra tiny pieces per $J_i$; absorb into constants or choose total length < ε/(8M) to be safe).",
                                "Perturb a single input or parameter and read the predicted scaling from “Fundamental theorem of calculus (both parts)”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Uses midpoint sampling for the Riemann sum."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Fundamental theorem of calculus (both parts)”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature” into a concrete modelling task. The lesson's connection is: “In modern machine learning, darboux/Riemann sums, integrability of continuous and monotone functions, fundamental theorem of calculus, integration techniques, improper integrals, convergence comparisons and quadrature error bounds determines how pipelines behave at scale. The Riemann integral is a controlled limit of sums, continuous functions are integrable, the fundamental theorem links area functions to antiderivatives, improper integrals require limit convergence at each singular endpoint or infinity, and quadrature error bounds quantify numerical approximation.” Specify the data or distribution, the quantity computed using “Fundamental theorem of calculus (both parts)”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, darboux/Riemann sums, integrability of continuous and monotone functions, fundamental theorem of calculus, integration techniques, improper integrals, convergence comparisons and quadrature error bounds determines how pipelines behave at scale. The Riemann integral is a controlled limit of sums, continuous functions are integrable, the fundamental theorem links area functions to antiderivatives, improper integrals require limit convergence at each singular endpoint or infinity, and quadrature error bounds quantify numerical approximation.",
                                "Map every component of the model to an object in “Fundamental theorem of calculus (both parts)”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”. Validate it with: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”: The fundamental theorem requires continuity of the integrand (or suitable integrability plus an antiderivative condition); applying $G(b)-G(a)$ to functions with interior singularities (e.g. $1/x^2$ on $[-1,1]$) gives nonsense because the integral diverges. Riemann integrability is not preserved by taking pointwise limits; and an improper integral over $(-\\infty,\\infty)$ must converge separately on both tails, not merely as a symmetric principal value. When using comparison, establish nonnegativity on the whole range and handle singularities at both endpoints separately. Quadrature error formulas require the stated derivatives and only give worst-case bounds; for oscillatory or peaked integrands, uniform mesh rules may need very large $n$.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Fundamental theorem of calculus (both parts)”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”. Choose one prerequisite idea from Single-Variable Calculus & Analysis Foundations, combine it explicitly with “Fundamental theorem of calculus (both parts)”, implement or outline “Coding lab: Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Completeness, sup/inf, sequences, limits, Cauchy sequences and Bolzano–Weierstrass; continuity, uniform continuity, IVT, EVT and compactness; derivatives, mean value theorems, L'Hôpital and Taylor polynomials with remainder; series, absolute/conditional convergence, power series and uniform convergence; Riemann integration, the fundamental theorem, improper integrals and numerical integration; elementary separable/linear differential equations, exponential growth/decay and asymptotics.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Fundamental theorem of calculus (both parts)” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature” and run the checks: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Riemann Integration, the Fundamental Theorem, Improper Integrals and Numerical Quadrature”: The fundamental theorem requires continuity of the integrand (or suitable integrability plus an antiderivative condition); applying $G(b)-G(a)$ to functions with interior singularities (e.g. $1/x^2$ on $[-1,1]$) gives nonsense because the integral diverges. Riemann integrability is not preserved by taking pointwise limits; and an improper integral over $(-\\infty,\\infty)$ must converge separately on both tails, not merely as a symmetric principal value. When using comparison, establish nonnegativity on the whole range and handle singularities at both endpoints separately. Quadrature error formulas require the stated derivatives and only give worst-case bounds; for oscillatory or peaked integrands, uniform mesh rules may need very large $n$.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Single-Variable Calculus & Analysis Foundations to “Fundamental theorem of calculus (both parts)”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L9.6": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Single-variable analysis supplies the logical engine behind limits, continuity, differentiation and integration. Completeness and compactness explain when optima and fixed points exist, Taylor remainders control approximation error, and convergence tests decide which infinite processes are meaningful. For “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”, anchor every manipulation in the display labelled “Exponential growth and decay”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Solve separable and first-order linear initial value problems. Model exponential growth/decay and identify equilibrium behavior. Compare growth rates and use asymptotic notation rigorously.",
                    "A compact orientation is this: Separable and linear first-order ODEs are solved by integration and integrating factors; exponentials describe constant-rate growth/decay and relaxation to stable equilibria; and asymptotic notation, Taylor expansions and linearization organize long-time and limiting behavior. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "State the precise quantifiers of every limit or convergence claim, then test examples and counterexamples. When a formula is differentiated or integrated, track domains and remainder terms; when a series or quadrature is approximated, give an explicit error bound rather than only a numerical value. The danger with “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Linear and separable IVPs with qualitative analysis”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”, labelled “Exponential growth and decay”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Exponential growth and decay”.",
                "steps": [
                    "Formal anchor: A first-order ODE $y'=f(x,y)$ with $y(x_0)=y_0$ is an initial value problem. A linear first-order ODE is $y'+p(x)y=q(x)$, with integrating factor $\\mu(x)=e^{\\int p(x)\\,dx}$ and solution $\\mu y = \\mu(x_0)y_0 + \\int_{x_0}^x \\mu(s)q(s)\\,ds$. An autonomous equation $y'=F(y)$ has equilibria at roots $F(y^*)=0$; $y^*$ is locally asymptotically stable if $F'(y^*)<0$ and unstable if $F'(y^*)>0$. Asymptotic notation: $f=O(g)$ if $|f|\\le C|g|$ eventually; $f=o(g)$ if $f/g\\to0$; $f=\\Theta(g)$ if $f=O(g)$ and $g=O(f)$.",
                    "Type the objects in “Exponential growth and decay” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Solve separable and first-order linear initial value problems.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning” and verify Uses midpoint sampling for the Riemann sum."
                ],
                "result": "A complete answer identifies all objects in “Exponential growth and decay”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, separable and first-order linear ODEs, integrating factors, initial value problems, exponential growth/decay, logistic preview, equilibrium and stability intuition, and asymptotic comparison of functions determines how pipelines behave at scale. Separable and linear first-order ODEs are solved by integration and integrating factors; exponentials describe constant-rate growth/decay and relaxation to stable equilibria; and asymptotic notation, Taylor expansions and linearization organize long-time and limiting behavior.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Exponential growth and decay”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Exponential growth and decay”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, separable and first-order linear ODEs, integrating factors, initial value problems, exponential growth/decay, logistic preview, equilibrium and stability intuition, and asymptotic comparison of functions determines how pipelines behave at scale. Separable and linear first-order ODEs are solved by integration and integrating factors; exponentials describe constant-rate growth/decay and relaxation to stable equilibria; and asymptotic notation, Taylor expansions and linearization organize long-time and limiting behavior.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Exponential growth and decay”. The lesson's worked example “Linear and separable IVPs with qualitative analysis” provides the canonical calculation: (a) Separate $y\\,dy=t\\,dt$ and integrate: $\\frac12 y^2 = \\frac12 t^2+C$, so $y^2=t^2+2C$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”: Separating variables and dividing by $h(y)$ can discard equilibrium solutions where $h(y)=0$; always check constant solutions separately. The integrating-factor formula assumes the equation is already in standard form $y'+p(x)y=q(x)$ and that $\\mu$ is positive on the interval. An equilibrium of $y'=F(y)$ with $F'(y^*)=0$ is not classified by linearization; nonlinear terms decide stability. Exponential growth models do not persist forever in finite resources (hence logistic saturation), and $e^x$ eventually dominates any polynomial, so comparing only finitely many values can mislead. In asymptotic notation, Big-O and little-o require specifying the limit point and domain, and constants can hide large factors relevant in practice. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning” to compute the diagnostic; check that Uses midpoint sampling for the Riemann sum. Also verify: Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                ],
                "result": "The worked diagnostic connects “Exponential growth and decay” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Exponential growth and decay” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”: Separating variables and dividing by $h(y)$ can discard equilibrium solutions where $h(y)=0$; always check constant solutions separately. The integrating-factor formula assumes the equation is already in standard form $y'+p(x)y=q(x)$ and that $\\mu$ is positive on the interval. An equilibrium of $y'=F(y)$ with $F'(y^*)=0$ is not classified by linearization; nonlinear terms decide stability. Exponential growth models do not persist forever in finite resources (hence logistic saturation), and $e^x$ eventually dominates any polynomial, so comparing only finitely many values can mislead. In asymptotic notation, Big-O and little-o require specifying the limit point and domain, and constants can hide large factors relevant in practice.",
            "Skipping the type, domain or quantifier audit for “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”: Uses midpoint sampling for the Riemann sum."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Exponential growth and decay”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Exponential growth and decay” asserts in “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: A first-order ODE $y'=f(x,y)$ with $y(x_0)=y_0$ is an initial value problem. A linear first-order ODE is $y'+p(x)y=q(x)$, with integrating factor $\\mu(x)=e^{\\int p(x)\\,dx}$ and solution $\\mu y = \\mu(x_0)y_0 + \\int_{x_0}^x \\mu(s)q(s)\\,ds$. An autonomous equation $y'=F(y)$ has equilibria at roots $F(y^*)=0$; $y^*$ is locally asymptotically stable if $F'(y^*)<0$ and unstable if $F'(y^*)>0$. Asymptotic notation: $f=O(g)$ if $|f|\\le C|g|$ eventually; $f=o(g)$ if $f/g\\to0$; $f=\\Theta(g)$ if $f=O(g)$ and $g=O(f)$.",
                                "Read the display “Exponential growth and decay” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Solve separable and first-order linear initial value problems. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Exponential growth and decay” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Exponential growth and decay” in “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Exponential growth and decay”. Use the first objective as a checklist: Solve separable and first-order linear initial value problems.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”: Separating variables and dividing by $h(y)$ can discard equilibrium solutions where $h(y)=0$; always check constant solutions separately. The integrating-factor formula assumes the equation is already in standard form $y'+p(x)y=q(x)$ and that $\\mu$ is positive on the interval. An equilibrium of $y'=F(y)$ with $F'(y^*)=0$ is not classified by linearization; nonlinear terms decide stability. Exponential growth models do not persist forever in finite resources (hence logistic saturation), and $e^x$ eventually dominates any polynomial, so comparing only finitely many values can mislead. In asymptotic notation, Big-O and little-o require specifying the limit point and domain, and constants can hide large factors relevant in practice.",
                                "Repair the argument by restoring the missing hypothesis before applying “Exponential growth and decay”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Exponential growth and decay” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning” is not a single formula but a chain of precise implications: Solve separable and first-order linear initial value problems.",
                                "Model exponential growth/decay and identify equilibrium behavior.",
                                "Separable and linear first-order ODEs are solved by integration and integrating factors; exponentials describe constant-rate growth/decay and relaxation to stable equilibria; and asymptotic notation, Taylor expansions and linearization organize long-time and limiting behavior.",
                                "Package the derivation as the display “Exponential growth and decay”, then verify that the final step matches the formal anchor: A first-order ODE $y'=f(x,y)$ with $y(x_0)=y_0$ is an initial value problem. A linear first-order ODE is $y'+p(x)y=q(x)$, with integrating factor $\\mu(x)=e^{\\int p(x)\\,dx}$ and solution $\\mu y = \\mu(x_0)y_0 + \\int_{x_0}^x \\mu(s)q(s)\\,ds$. An autonomous equation $y'=F(y)$ has equilibria at roots $F(y^*)=0$; $y^*$ is locally asymptotically stable if $F'(y^*)<0$ and unstable if $F'(y^*)>0$. Asymptotic notation: $f=O(g)$ if $|f|\\le C|g|$ eventually; $f=o(g)$ if $f/g\\to0$; $f=\\Theta(g)$ if $f=O(g)$ and $g=O(f)$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Exponential growth and decay” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Linear and separable IVPs with qualitative analysis” is correct by matching each of its transitions to “Exponential growth and decay”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Linear and separable IVPs with qualitative analysis” obtains: Integrate: $e^{2t}y=e^t+C$, so $y=e^{-t}+Ce^{-2t}$.",
                                "Each transition must respect the types and hypotheses in “Exponential growth and decay”. The subtle failure to test is: Watch the hidden hypothesis in “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”: Separating variables and dividing by $h(y)$ can discard equilibrium solutions where $h(y)=0$; always check constant solutions separately. The integrating-factor formula assumes the equation is already in standard form $y'+p(x)y=q(x)$ and that $\\mu$ is positive on the interval. An equilibrium of $y'=F(y)$ with $F'(y^*)=0$ is not classified by linearization; nonlinear terms decide stability. Exponential growth models do not persist forever in finite resources (hence logistic saturation), and $e^x$ eventually dominates any polynomial, so comparing only finitely many values can mislead. In asymptotic notation, Big-O and little-o require specifying the limit point and domain, and constants can hide large factors relevant in practice.",
                                "Implement or outline the diagnostic in “Coding lab: Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”. Verify Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                            ],
                            "result": "The audit matches every transition of “Linear and separable IVPs with qualitative analysis” to “Exponential growth and decay”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”: Separating variables and dividing by $h(y)$ can discard equilibrium solutions where $h(y)=0$; always check constant solutions separately. The integrating-factor formula assumes the equation is already in standard form $y'+p(x)y=q(x)$ and that $\\mu$ is positive on the interval. An equilibrium of $y'=F(y)$ with $F'(y^*)=0$ is not classified by linearization; nonlinear terms decide stability. Exponential growth models do not persist forever in finite resources (hence logistic saturation), and $e^x$ eventually dominates any polynomial, so comparing only finitely many values can mislead. In asymptotic notation, Big-O and little-o require specifying the limit point and domain, and constants can hide large factors relevant in practice.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Exponential growth and decay” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Exponential growth and decay” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Exponential growth and decay”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Linear and separable IVPs with qualitative analysis” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Linear and separable IVPs with qualitative analysis”, whose outcome is: Integrate: $e^{2t}y=e^t+C$, so $y=e^{-t}+Ce^{-2t}$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Exponential growth and decay”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Uses midpoint sampling for the Riemann sum."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Exponential growth and decay”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning” into a concrete modelling task. The lesson's connection is: “In modern machine learning, separable and first-order linear ODEs, integrating factors, initial value problems, exponential growth/decay, logistic preview, equilibrium and stability intuition, and asymptotic comparison of functions determines how pipelines behave at scale. Separable and linear first-order ODEs are solved by integration and integrating factors; exponentials describe constant-rate growth/decay and relaxation to stable equilibria; and asymptotic notation, Taylor expansions and linearization organize long-time and limiting behavior.” Specify the data or distribution, the quantity computed using “Exponential growth and decay”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, separable and first-order linear ODEs, integrating factors, initial value problems, exponential growth/decay, logistic preview, equilibrium and stability intuition, and asymptotic comparison of functions determines how pipelines behave at scale. Separable and linear first-order ODEs are solved by integration and integrating factors; exponentials describe constant-rate growth/decay and relaxation to stable equilibria; and asymptotic notation, Taylor expansions and linearization organize long-time and limiting behavior.",
                                "Map every component of the model to an object in “Exponential growth and decay”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”. Validate it with: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”: Separating variables and dividing by $h(y)$ can discard equilibrium solutions where $h(y)=0$; always check constant solutions separately. The integrating-factor formula assumes the equation is already in standard form $y'+p(x)y=q(x)$ and that $\\mu$ is positive on the interval. An equilibrium of $y'=F(y)$ with $F'(y^*)=0$ is not classified by linearization; nonlinear terms decide stability. Exponential growth models do not persist forever in finite resources (hence logistic saturation), and $e^x$ eventually dominates any polynomial, so comparing only finitely many values can mislead. In asymptotic notation, Big-O and little-o require specifying the limit point and domain, and constants can hide large factors relevant in practice.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Exponential growth and decay”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”. Choose one prerequisite idea from Single-Variable Calculus & Analysis Foundations, combine it explicitly with “Exponential growth and decay”, implement or outline “Coding lab: Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Completeness, sup/inf, sequences, limits, Cauchy sequences and Bolzano–Weierstrass; continuity, uniform continuity, IVT, EVT and compactness; derivatives, mean value theorems, L'Hôpital and Taylor polynomials with remainder; series, absolute/conditional convergence, power series and uniform convergence; Riemann integration, the fundamental theorem, improper integrals and numerical integration; elementary separable/linear differential equations, exponential growth/decay and asymptotics.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Exponential growth and decay” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning” and run the checks: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Elementary Differential Equations, Exponential Growth/Decay and Asymptotic Reasoning”: Separating variables and dividing by $h(y)$ can discard equilibrium solutions where $h(y)=0$; always check constant solutions separately. The integrating-factor formula assumes the equation is already in standard form $y'+p(x)y=q(x)$ and that $\\mu$ is positive on the interval. An equilibrium of $y'=F(y)$ with $F'(y^*)=0$ is not classified by linearization; nonlinear terms decide stability. Exponential growth models do not persist forever in finite resources (hence logistic saturation), and $e^x$ eventually dominates any polynomial, so comparing only finitely many values can mislead. In asymptotic notation, Big-O and little-o require specifying the limit point and domain, and constants can hide large factors relevant in practice.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Single-Variable Calculus & Analysis Foundations to “Exponential growth and decay”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "C9": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Single-variable analysis supplies the logical engine behind limits, continuity, differentiation and integration. Completeness and compactness explain when optima and fixed points exist, Taylor remainders control approximation error, and convergence tests decide which infinite processes are meaningful. For “Checkpoint: Single-Variable Calculus & Analysis Foundations”, anchor every manipulation in the display labelled “Geometric contraction estimate”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Prove convergence, continuity, Taylor-error and series statements rigorously. Compute derivatives, integrals, limits, series expansions and ODE solutions accurately. Analyze convergence of a recursive iteration arising in optimization.",
                    "A compact orientation is this: You can prove convergence, continuity, Taylor-error and series statements rigorously, compute derivatives, integrals, series and ODE solutions, and apply monotonicity plus contraction/energy arguments to prove convergence of an optimization iteration. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "State the precise quantifiers of every limit or convergence claim, then test examples and counterexamples. When a formula is differentiated or integrated, track domains and remainder terms; when a series or quadrature is approximated, give an explicit error bound rather than only a numerical value. The danger with “Checkpoint: Single-Variable Calculus & Analysis Foundations” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Proof: convergence, continuity and Taylor error”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Checkpoint: Single-Variable Calculus & Analysis Foundations”, labelled “Geometric contraction estimate”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Geometric contraction estimate”.",
                "steps": [
                    "Formal anchor: The central mechanism of “Checkpoint: Single-Variable Calculus & Analysis Foundations” is not a single formula but a chain of precise implications: Prove convergence, continuity, Taylor-error and series statements rigorously.",
                    "Type the objects in “Geometric contraction estimate” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Prove convergence, continuity, Taylor-error and series statements rigorously.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Checkpoint: Single-Variable Calculus & Analysis Foundations” and verify Uses midpoint sampling for the Riemann sum."
                ],
                "result": "A complete answer identifies all objects in “Geometric contraction estimate”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Checkpoint: Single-Variable Calculus & Analysis Foundations”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Checkpoint: Single-Variable Calculus & Analysis Foundations” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, mixed review of completeness and sequence convergence, continuity and uniform continuity, derivatives and mean value theorems, Taylor errors, series and power series, Riemann integration and improper integrals, elementary ODEs and asymptotic reasoning determines how pipelines behave at scale. You can prove convergence, continuity, Taylor-error and series statements rigorously, compute derivatives, integrals, series and ODE solutions, and apply monotonicity plus contraction/energy arguments to prove convergence of an optimization iteration.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Geometric contraction estimate”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Geometric contraction estimate”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, mixed review of completeness and sequence convergence, continuity and uniform continuity, derivatives and mean value theorems, Taylor errors, series and power series, Riemann integration and improper integrals, elementary ODEs and asymptotic reasoning determines how pipelines behave at scale. You can prove convergence, continuity, Taylor-error and series statements rigorously, compute derivatives, integrals, series and ODE solutions, and apply monotonicity plus contraction/energy arguments to prove convergence of an optimization iteration.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Geometric contraction estimate”. The lesson's worked example “Proof: convergence, continuity and Taylor error” provides the canonical calculation: (a) For any $n\\ge1$, $a_{n+1}=\\frac12(a_n+c/a_n)\\ge\\sqrt{a_n\\cdot c/a_n}=\\sqrt c$ by AM–GM, and $a_{n+1}-a_n = \\frac{c-a_n^2}{2a_n}$; since $a_n\\ge\\sqrt c$ for $n\\ge2$, the sequence is nonincreasing from $n=2$ onward (and $a_2\\ge\\sqrt c$).",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Checkpoint: Single-Variable Calculus & Analysis Foundations”: Check hypotheses before citing theorems: continuity for FTC, compactness for EVT/Heine–Cantor, nonnegativity for comparison tests, and convergence of the derivative ratio for L'Hôpital. Distinguish pointwise from uniform convergence and absolute from conditional convergence. When solving ODEs, do not drop equilibrium solutions when dividing by a factor, and verify initial conditions. In asymptotics, specify the limiting process and keep track of leading terms and error orders; cancelling leading terms can require higher-order Taylor expansion or a different argument. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Checkpoint: Single-Variable Calculus & Analysis Foundations” to compute the diagnostic; check that Uses midpoint sampling for the Riemann sum. Also verify: Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                ],
                "result": "The worked diagnostic connects “Geometric contraction estimate” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Geometric contraction estimate” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Checkpoint: Single-Variable Calculus & Analysis Foundations”: Check hypotheses before citing theorems: continuity for FTC, compactness for EVT/Heine–Cantor, nonnegativity for comparison tests, and convergence of the derivative ratio for L'Hôpital. Distinguish pointwise from uniform convergence and absolute from conditional convergence. When solving ODEs, do not drop equilibrium solutions when dividing by a factor, and verify initial conditions. In asymptotics, specify the limiting process and keep track of leading terms and error orders; cancelling leading terms can require higher-order Taylor expansion or a different argument.",
            "Skipping the type, domain or quantifier audit for “Checkpoint: Single-Variable Calculus & Analysis Foundations”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Checkpoint: Single-Variable Calculus & Analysis Foundations”: Uses midpoint sampling for the Riemann sum."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Checkpoint: Single-Variable Calculus & Analysis Foundations”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Geometric contraction estimate”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Geometric contraction estimate” asserts in “Checkpoint: Single-Variable Calculus & Analysis Foundations”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Checkpoint: Single-Variable Calculus & Analysis Foundations” is not a single formula but a chain of precise implications: Prove convergence, continuity, Taylor-error and series statements rigorously.",
                                "Read the display “Geometric contraction estimate” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Prove convergence, continuity, Taylor-error and series statements rigorously. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Geometric contraction estimate” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Geometric contraction estimate” in “Checkpoint: Single-Variable Calculus & Analysis Foundations”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Geometric contraction estimate”. Use the first objective as a checklist: Prove convergence, continuity, Taylor-error and series statements rigorously.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Checkpoint: Single-Variable Calculus & Analysis Foundations”: Check hypotheses before citing theorems: continuity for FTC, compactness for EVT/Heine–Cantor, nonnegativity for comparison tests, and convergence of the derivative ratio for L'Hôpital. Distinguish pointwise from uniform convergence and absolute from conditional convergence. When solving ODEs, do not drop equilibrium solutions when dividing by a factor, and verify initial conditions. In asymptotics, specify the limiting process and keep track of leading terms and error orders; cancelling leading terms can require higher-order Taylor expansion or a different argument.",
                                "Repair the argument by restoring the missing hypothesis before applying “Geometric contraction estimate”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Geometric contraction estimate” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Checkpoint: Single-Variable Calculus & Analysis Foundations” is not a single formula but a chain of precise implications: Prove convergence, continuity, Taylor-error and series statements rigorously.",
                                "Compute derivatives, integrals, limits, series expansions and ODE solutions accurately.",
                                "You can prove convergence, continuity, Taylor-error and series statements rigorously, compute derivatives, integrals, series and ODE solutions, and apply monotonicity plus contraction/energy arguments to prove convergence of an optimization iteration.",
                                "Package the derivation as the display “Geometric contraction estimate”, then verify that the final step matches the formal anchor: The central mechanism of “Checkpoint: Single-Variable Calculus & Analysis Foundations” is not a single formula but a chain of precise implications: Prove convergence, continuity, Taylor-error and series statements rigorously."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Geometric contraction estimate” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Proof: convergence, continuity and Taylor error” is correct by matching each of its transitions to “Geometric contraction estimate”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Proof: convergence, continuity and Taylor error” obtains: Since $f$ maps $[0,1]$ into $[0,1]$, $f(0)\\ge0$ so $g(0)\\ge0$, and $f(1)\\le1$ so $g(1)\\le0$.",
                                "Each transition must respect the types and hypotheses in “Geometric contraction estimate”. The subtle failure to test is: Watch the hidden hypothesis in “Checkpoint: Single-Variable Calculus & Analysis Foundations”: Check hypotheses before citing theorems: continuity for FTC, compactness for EVT/Heine–Cantor, nonnegativity for comparison tests, and convergence of the derivative ratio for L'Hôpital. Distinguish pointwise from uniform convergence and absolute from conditional convergence. When solving ODEs, do not drop equilibrium solutions when dividing by a factor, and verify initial conditions. In asymptotics, specify the limiting process and keep track of leading terms and error orders; cancelling leading terms can require higher-order Taylor expansion or a different argument.",
                                "Implement or outline the diagnostic in “Coding lab: Checkpoint: Single-Variable Calculus & Analysis Foundations”. Verify Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero."
                            ],
                            "result": "The audit matches every transition of “Proof: convergence, continuity and Taylor error” to “Geometric contraction estimate”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Checkpoint: Single-Variable Calculus & Analysis Foundations” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Checkpoint: Single-Variable Calculus & Analysis Foundations”: Check hypotheses before citing theorems: continuity for FTC, compactness for EVT/Heine–Cantor, nonnegativity for comparison tests, and convergence of the derivative ratio for L'Hôpital. Distinguish pointwise from uniform convergence and absolute from conditional convergence. When solving ODEs, do not drop equilibrium solutions when dividing by a factor, and verify initial conditions. In asymptotics, specify the limiting process and keep track of leading terms and error orders; cancelling leading terms can require higher-order Taylor expansion or a different argument.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Geometric contraction estimate” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Geometric contraction estimate” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Geometric contraction estimate”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Proof: convergence, continuity and Taylor error” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Proof: convergence, continuity and Taylor error”, whose outcome is: Since $f$ maps $[0,1]$ into $[0,1]$, $f(0)\\ge0$ so $g(0)\\ge0$, and $f(1)\\le1$ so $g(1)\\le0$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Geometric contraction estimate”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Uses midpoint sampling for the Riemann sum."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Geometric contraction estimate”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Checkpoint: Single-Variable Calculus & Analysis Foundations” into a concrete modelling task. The lesson's connection is: “In modern machine learning, mixed review of completeness and sequence convergence, continuity and uniform continuity, derivatives and mean value theorems, Taylor errors, series and power series, Riemann integration and improper integrals, elementary ODEs and asymptotic reasoning determines how pipelines behave at scale. You can prove convergence, continuity, Taylor-error and series statements rigorously, compute derivatives, integrals, series and ODE solutions, and apply monotonicity plus contraction/energy arguments to prove convergence of an optimization iteration.” Specify the data or distribution, the quantity computed using “Geometric contraction estimate”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, mixed review of completeness and sequence convergence, continuity and uniform continuity, derivatives and mean value theorems, Taylor errors, series and power series, Riemann integration and improper integrals, elementary ODEs and asymptotic reasoning determines how pipelines behave at scale. You can prove convergence, continuity, Taylor-error and series statements rigorously, compute derivatives, integrals, series and ODE solutions, and apply monotonicity plus contraction/energy arguments to prove convergence of an optimization iteration.",
                                "Map every component of the model to an object in “Geometric contraction estimate”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Checkpoint: Single-Variable Calculus & Analysis Foundations”. Validate it with: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Checkpoint: Single-Variable Calculus & Analysis Foundations”: Check hypotheses before citing theorems: continuity for FTC, compactness for EVT/Heine–Cantor, nonnegativity for comparison tests, and convergence of the derivative ratio for L'Hôpital. Distinguish pointwise from uniform convergence and absolute from conditional convergence. When solving ODEs, do not drop equilibrium solutions when dividing by a factor, and verify initial conditions. In asymptotics, specify the limiting process and keep track of leading terms and error orders; cancelling leading terms can require higher-order Taylor expansion or a different argument.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Geometric contraction estimate”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Checkpoint: Single-Variable Calculus & Analysis Foundations”. Choose one prerequisite idea from Single-Variable Calculus & Analysis Foundations, combine it explicitly with “Geometric contraction estimate”, implement or outline “Coding lab: Checkpoint: Single-Variable Calculus & Analysis Foundations”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Completeness, sup/inf, sequences, limits, Cauchy sequences and Bolzano–Weierstrass; continuity, uniform continuity, IVT, EVT and compactness; derivatives, mean value theorems, L'Hôpital and Taylor polynomials with remainder; series, absolute/conditional convergence, power series and uniform convergence; Riemann integration, the fundamental theorem, improper integrals and numerical integration; elementary separable/linear differential equations, exponential growth/decay and asymptotics.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Geometric contraction estimate” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Checkpoint: Single-Variable Calculus & Analysis Foundations” and run the checks: Uses midpoint sampling for the Riemann sum; Central difference matches 3*x0^2 - 1 within 1e-4; Handles n >= 1 without division by zero",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Checkpoint: Single-Variable Calculus & Analysis Foundations”: Check hypotheses before citing theorems: continuity for FTC, compactness for EVT/Heine–Cantor, nonnegativity for comparison tests, and convergence of the derivative ratio for L'Hôpital. Distinguish pointwise from uniform convergence and absolute from conditional convergence. When solving ODEs, do not drop equilibrium solutions when dividing by a factor, and verify initial conditions. In asymptotics, specify the limiting process and keep track of leading terms and error orders; cancelling leading terms can require higher-order Taylor expansion or a different argument.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Single-Variable Calculus & Analysis Foundations to “Geometric contraction estimate”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    }
};
