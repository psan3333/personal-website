import type { DepthExpansion } from "@/lib/course/depth";

export const m10Expansion: Record<string, DepthExpansion> = {
    "L10.1": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Multivariable calculus replaces one-dimensional intuition with geometry in several dimensions. The total derivative is a linear map, the Jacobian tracks local volume and sensitivity, the Hessian classifies curvature, and the chain rule organizes compositions of layers and losses. For “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”, anchor every manipulation in the display labelled “Norm equivalences”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Work with open balls, open/closed sets and equivalent norms on Rⁿ. Use sequential compactness and Heine–Borel in Rⁿ. Prove continuity and limits of functions and maps between Euclidean spaces.",
                    "A compact orientation is this: Norms on ℝⁿ are equivalent, so topology and continuity are norm-independent; compactness in ℝⁿ means closed and bounded, and sequential criteria reduce multivariable limits and continuity to convergence along sequences. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For each derivative, distinguish partial, directional and total derivatives by writing the objects and shapes. Draw level sets for two-dimensional examples, check the Hessian on explicit directions, and verify change-of-variables formulas with the absolute Jacobian determinant; this prevents sign and orientation mistakes. The danger with “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Topology proofs in Euclidean space”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”, labelled “Norm equivalences”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Norm equivalences”.",
                "steps": [
                    "Formal anchor: $U\\subseteq\\mathbb{R}^n$ is open if $\\forall x\\in U\\ \\exists r>0:\\ B(x,r)\\subseteq U$; $F$ is closed if $\\mathbb{R}^n\\setminus F$ is open. $K$ is compact if every open cover has a finite subcover, equivalently every sequence in $K$ has a subsequence converging to a point of $K$; by Heine–Borel, $K$ is compact iff it is closed and bounded. $f:D\\to\\mathbb{R}^m$ is continuous at $a\\in D$ if for every $\\varepsilon>0$ there is $\\delta>0$ such that $x\\in D$ and $\\|x-a\\|<\\delta$ imply $\\|f(x)-f(a)\\|<\\varepsilon$.",
                    "Type the objects in “Norm equivalences” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Work with open balls, open/closed sets and equivalent norms on Rⁿ.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity” and verify Partial derivatives are 2xy + cos(x) and x^2."
                ],
                "result": "A complete answer identifies all objects in “Norm equivalences”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, norms and equivalent norms on Rⁿ, open and closed sets, closure/interior/boundary, compactness and Heine–Borel, sequential limits and continuity of multivariable maps determines how pipelines behave at scale. Norms on ℝⁿ are equivalent, so topology and continuity are norm-independent; compactness in ℝⁿ means closed and bounded, and sequential criteria reduce multivariable limits and continuity to convergence along sequences.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Norm equivalences”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Norm equivalences”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, norms and equivalent norms on Rⁿ, open and closed sets, closure/interior/boundary, compactness and Heine–Borel, sequential limits and continuity of multivariable maps determines how pipelines behave at scale. Norms on ℝⁿ are equivalent, so topology and continuity are norm-independent; compactness in ℝⁿ means closed and bounded, and sequential criteria reduce multivariable limits and continuity to convergence along sequences.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Norm equivalences”. The lesson's worked example “Topology proofs in Euclidean space” provides the canonical calculation: (a) Let $p\\notin\\overline B(a,r)$, so $\\rho=\\|p-a\\|>r$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”: Open and closed are not opposites: a set can be neither or both (e.g. $[0,1)\\subset\\mathbb{R}$ is neither open nor closed; $\\emptyset$ and $\\mathbb{R}^n$ are both). A set is not compact merely because it is bounded: $(0,1)$ and $\\{1/n\\}$ are bounded but not closed, hence not compact. For multivariable limits, checking along a few lines is not enough to prove existence; all paths must agree, while two paths with different limits prove nonexistence. Pointwise partial derivatives do not imply continuity or differentiability in several variables (see L10.2). Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity” to compute the diagnostic; check that Partial derivatives are 2xy + cos(x) and x^2. Also verify: Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                ],
                "result": "The worked diagnostic connects “Norm equivalences” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Norm equivalences” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”: Open and closed are not opposites: a set can be neither or both (e.g. $[0,1)\\subset\\mathbb{R}$ is neither open nor closed; $\\emptyset$ and $\\mathbb{R}^n$ are both). A set is not compact merely because it is bounded: $(0,1)$ and $\\{1/n\\}$ are bounded but not closed, hence not compact. For multivariable limits, checking along a few lines is not enough to prove existence; all paths must agree, while two paths with different limits prove nonexistence. Pointwise partial derivatives do not imply continuity or differentiability in several variables (see L10.2).",
            "Skipping the type, domain or quantifier audit for “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”: Partial derivatives are 2xy + cos(x) and x^2."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Norm equivalences”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Norm equivalences” asserts in “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: $U\\subseteq\\mathbb{R}^n$ is open if $\\forall x\\in U\\ \\exists r>0:\\ B(x,r)\\subseteq U$; $F$ is closed if $\\mathbb{R}^n\\setminus F$ is open. $K$ is compact if every open cover has a finite subcover, equivalently every sequence in $K$ has a subsequence converging to a point of $K$; by Heine–Borel, $K$ is compact iff it is closed and bounded. $f:D\\to\\mathbb{R}^m$ is continuous at $a\\in D$ if for every $\\varepsilon>0$ there is $\\delta>0$ such that $x\\in D$ and $\\|x-a\\|<\\delta$ imply $\\|f(x)-f(a)\\|<\\varepsilon$.",
                                "Read the display “Norm equivalences” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Work with open balls, open/closed sets and equivalent norms on Rⁿ. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Norm equivalences” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Norm equivalences” in “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Norm equivalences”. Use the first objective as a checklist: Work with open balls, open/closed sets and equivalent norms on Rⁿ.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”: Open and closed are not opposites: a set can be neither or both (e.g. $[0,1)\\subset\\mathbb{R}$ is neither open nor closed; $\\emptyset$ and $\\mathbb{R}^n$ are both). A set is not compact merely because it is bounded: $(0,1)$ and $\\{1/n\\}$ are bounded but not closed, hence not compact. For multivariable limits, checking along a few lines is not enough to prove existence; all paths must agree, while two paths with different limits prove nonexistence. Pointwise partial derivatives do not imply continuity or differentiability in several variables (see L10.2).",
                                "Repair the argument by restoring the missing hypothesis before applying “Norm equivalences”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Norm equivalences” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity” is not a single formula but a chain of precise implications: Work with open balls, open/closed sets and equivalent norms on Rⁿ.",
                                "Use sequential compactness and Heine–Borel in Rⁿ.",
                                "Norms on ℝⁿ are equivalent, so topology and continuity are norm-independent; compactness in ℝⁿ means closed and bounded, and sequential criteria reduce multivariable limits and continuity to convergence along sequences.",
                                "Package the derivation as the display “Norm equivalences”, then verify that the final step matches the formal anchor: $U\\subseteq\\mathbb{R}^n$ is open if $\\forall x\\in U\\ \\exists r>0:\\ B(x,r)\\subseteq U$; $F$ is closed if $\\mathbb{R}^n\\setminus F$ is open. $K$ is compact if every open cover has a finite subcover, equivalently every sequence in $K$ has a subsequence converging to a point of $K$; by Heine–Borel, $K$ is compact iff it is closed and bounded. $f:D\\to\\mathbb{R}^m$ is continuous at $a\\in D$ if for every $\\varepsilon>0$ there is $\\delta>0$ such that $x\\in D$ and $\\|x-a\\|<\\delta$ imply $\\|f(x)-f(a)\\|<\\varepsilon$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Norm equivalences” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Topology proofs in Euclidean space” is correct by matching each of its transitions to “Norm equivalences”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Topology proofs in Euclidean space” obtains: If $\\|x-a\\|<r$, take $B(x,r-\\|x-a\\|)\\subseteq B(a,r)$, so the open ball is contained in the interior; since the open ball is open, it equals the interior.",
                                "Each transition must respect the types and hypotheses in “Norm equivalences”. The subtle failure to test is: Watch the hidden hypothesis in “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”: Open and closed are not opposites: a set can be neither or both (e.g. $[0,1)\\subset\\mathbb{R}$ is neither open nor closed; $\\emptyset$ and $\\mathbb{R}^n$ are both). A set is not compact merely because it is bounded: $(0,1)$ and $\\{1/n\\}$ are bounded but not closed, hence not compact. For multivariable limits, checking along a few lines is not enough to prove existence; all paths must agree, while two paths with different limits prove nonexistence. Pointwise partial derivatives do not imply continuity or differentiability in several variables (see L10.2).",
                                "Implement or outline the diagnostic in “Coding lab: Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”. Verify Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                            ],
                            "result": "The audit matches every transition of “Topology proofs in Euclidean space” to “Norm equivalences”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”: Open and closed are not opposites: a set can be neither or both (e.g. $[0,1)\\subset\\mathbb{R}$ is neither open nor closed; $\\emptyset$ and $\\mathbb{R}^n$ are both). A set is not compact merely because it is bounded: $(0,1)$ and $\\{1/n\\}$ are bounded but not closed, hence not compact. For multivariable limits, checking along a few lines is not enough to prove existence; all paths must agree, while two paths with different limits prove nonexistence. Pointwise partial derivatives do not imply continuity or differentiability in several variables (see L10.2).",
                                "Construct a concrete object that keeps every remaining hypothesis of “Norm equivalences” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Norm equivalences” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Norm equivalences”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Topology proofs in Euclidean space” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Topology proofs in Euclidean space”, whose outcome is: If $\\|x-a\\|<r$, take $B(x,r-\\|x-a\\|)\\subseteq B(a,r)$, so the open ball is contained in the interior; since the open ball is open, it equals the interior.",
                                "Perturb a single input or parameter and read the predicted scaling from “Norm equivalences”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Partial derivatives are 2xy + cos(x) and x^2."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Norm equivalences”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity” into a concrete modelling task. The lesson's connection is: “In modern machine learning, norms and equivalent norms on Rⁿ, open and closed sets, closure/interior/boundary, compactness and Heine–Borel, sequential limits and continuity of multivariable maps determines how pipelines behave at scale. Norms on ℝⁿ are equivalent, so topology and continuity are norm-independent; compactness in ℝⁿ means closed and bounded, and sequential criteria reduce multivariable limits and continuity to convergence along sequences.” Specify the data or distribution, the quantity computed using “Norm equivalences”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, norms and equivalent norms on Rⁿ, open and closed sets, closure/interior/boundary, compactness and Heine–Borel, sequential limits and continuity of multivariable maps determines how pipelines behave at scale. Norms on ℝⁿ are equivalent, so topology and continuity are norm-independent; compactness in ℝⁿ means closed and bounded, and sequential criteria reduce multivariable limits and continuity to convergence along sequences.",
                                "Map every component of the model to an object in “Norm equivalences”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”. Validate it with: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”: Open and closed are not opposites: a set can be neither or both (e.g. $[0,1)\\subset\\mathbb{R}$ is neither open nor closed; $\\emptyset$ and $\\mathbb{R}^n$ are both). A set is not compact merely because it is bounded: $(0,1)$ and $\\{1/n\\}$ are bounded but not closed, hence not compact. For multivariable limits, checking along a few lines is not enough to prove existence; all paths must agree, while two paths with different limits prove nonexistence. Pointwise partial derivatives do not imply continuity or differentiability in several variables (see L10.2).”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Norm equivalences”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”. Choose one prerequisite idea from Multivariable Calculus & Vector Analysis, combine it explicitly with “Norm equivalences”, implement or outline “Coding lab: Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Topology of Rⁿ, open/closed sets, compactness and continuity; partial derivatives, total derivative, Jacobians, Hessians and chain rule; implicit/inverse function theorems and change of variables; second-order Taylor expansion, critical points and convexity; multiple integrals, Fubini and polar/spherical coordinates; vector calculus, line/surface integrals, divergence, curl, Green/Stokes/divergence theorems and integration by parts.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Norm equivalences” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity” and run the checks: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Topology of Rⁿ, Open and Closed Sets, Compactness, Sequences and Continuity”: Open and closed are not opposites: a set can be neither or both (e.g. $[0,1)\\subset\\mathbb{R}$ is neither open nor closed; $\\emptyset$ and $\\mathbb{R}^n$ are both). A set is not compact merely because it is bounded: $(0,1)$ and $\\{1/n\\}$ are bounded but not closed, hence not compact. For multivariable limits, checking along a few lines is not enough to prove existence; all paths must agree, while two paths with different limits prove nonexistence. Pointwise partial derivatives do not imply continuity or differentiability in several variables (see L10.2).) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Multivariable Calculus & Vector Analysis to “Norm equivalences”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L10.2": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Multivariable calculus replaces one-dimensional intuition with geometry in several dimensions. The total derivative is a linear map, the Jacobian tracks local volume and sensitivity, the Hessian classifies curvature, and the chain rule organizes compositions of layers and losses. For “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”, anchor every manipulation in the display labelled “Jacobian matrix of f: Rⁿ → Rᵐ”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Distinguish partial derivatives from differentiability and compute total derivatives. Apply the multivariable chain rule in matrix and index form. Compute Jacobians and Hessians and use differentiability to bound function increments.",
                    "A compact orientation is this: Differentiability means a best linear approximation with a unique total derivative; continuous partials guarantee it, the chain rule composes Jacobians, the gradient gives steepest ascent, and the Hessian encodes second-order curvature. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For each derivative, distinguish partial, directional and total derivatives by writing the objects and shapes. Draw level sets for two-dimensional examples, check the Hessian on explicit directions, and verify change-of-variables formulas with the absolute Jacobian determinant; this prevents sign and orientation mistakes. The danger with “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Differentiability, continuity and partial derivatives”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”, labelled “Jacobian matrix of f: Rⁿ → Rᵐ”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Jacobian matrix of f: Rⁿ → Rᵐ”.",
                "steps": [
                    "Formal anchor: $f:D\\subseteq\\mathbb{R}^n\\to\\mathbb{R}^m$ is differentiable at $a$ if there exists a linear map $Df(a):\\mathbb{R}^n\\to\\mathbb{R}^m$ with $f(a+h)=f(a)+Df(a)h+o(\\|h\\|)$. Its matrix in standard bases is the Jacobian $J_f(a)=(\\partial_j f_i(a))\\in\\mathbb{R}^{m\\times n}$. For scalar $f$, $\\nabla f=(\\partial_1 f,\\dots,\\partial_n f)^T$ and the Hessian is $H_f=(\\partial_{ij}f)$. $f\\in C^1$ means all first partial derivatives exist and are continuous; $f\\in C^2$ means all second partials exist and are continuous (then $H_f$ is symmetric).",
                    "Type the objects in “Jacobian matrix of f: Rⁿ → Rᵐ” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Distinguish partial derivatives from differentiability and compute total derivatives.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule” and verify Partial derivatives are 2xy + cos(x) and x^2."
                ],
                "result": "A complete answer identifies all objects in “Jacobian matrix of f: Rⁿ → Rᵐ”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, partial and directional derivatives, differentiability and total derivative, Jacobian matrices, chain rule, gradient and Hessian, mean value inequalities and C¹ criteria determines how pipelines behave at scale. Differentiability means a best linear approximation with a unique total derivative; continuous partials guarantee it, the chain rule composes Jacobians, the gradient gives steepest ascent, and the Hessian encodes second-order curvature.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Jacobian matrix of f: Rⁿ → Rᵐ”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Jacobian matrix of f: Rⁿ → Rᵐ”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, partial and directional derivatives, differentiability and total derivative, Jacobian matrices, chain rule, gradient and Hessian, mean value inequalities and C¹ criteria determines how pipelines behave at scale. Differentiability means a best linear approximation with a unique total derivative; continuous partials guarantee it, the chain rule composes Jacobians, the gradient gives steepest ascent, and the Hessian encodes second-order curvature.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Jacobian matrix of f: Rⁿ → Rᵐ”. The lesson's worked example “Differentiability, continuity and partial derivatives” provides the canonical calculation: (a) By AM–GM, $|xy|\\le\\frac12(x^2+y^2)$, so $|f(x,y)|\\le\\frac12\\sqrt{x^2+y^2}\\to0$, hence $f$ is continuous at $(0,0)$ with $f(0,0)=0$; it is continuous elsewhere as a quotient with nonzero denominator.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”: Existence of partial derivatives or all directional derivatives does not imply differentiability or even continuity; the total derivative requires a single linear map approximating $f$ in all directions with $o(\\|h\\|)$ error. The chain rule requires differentiability at the relevant points, not just existence of partials; matrix order matters because $J_{f\\circ g}=J_f(g)J_g$. The gradient is a column vector and transforms under coordinate changes differently from its components; do not conflate the Hessian with the Jacobian of the gradient unless the function is $C^2$ (then $J_{\\nabla f}=H_f$). Mixed partials need not commute without continuity assumptions, though $C^2$ suffices. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule” to compute the diagnostic; check that Partial derivatives are 2xy + cos(x) and x^2. Also verify: Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                ],
                "result": "The worked diagnostic connects “Jacobian matrix of f: Rⁿ → Rᵐ” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Jacobian matrix of f: Rⁿ → Rᵐ” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”: Existence of partial derivatives or all directional derivatives does not imply differentiability or even continuity; the total derivative requires a single linear map approximating $f$ in all directions with $o(\\|h\\|)$ error. The chain rule requires differentiability at the relevant points, not just existence of partials; matrix order matters because $J_{f\\circ g}=J_f(g)J_g$. The gradient is a column vector and transforms under coordinate changes differently from its components; do not conflate the Hessian with the Jacobian of the gradient unless the function is $C^2$ (then $J_{\\nabla f}=H_f$). Mixed partials need not commute without continuity assumptions, though $C^2$ suffices.",
            "Skipping the type, domain or quantifier audit for “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”: Partial derivatives are 2xy + cos(x) and x^2."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Jacobian matrix of f: Rⁿ → Rᵐ”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Jacobian matrix of f: Rⁿ → Rᵐ” asserts in “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: $f:D\\subseteq\\mathbb{R}^n\\to\\mathbb{R}^m$ is differentiable at $a$ if there exists a linear map $Df(a):\\mathbb{R}^n\\to\\mathbb{R}^m$ with $f(a+h)=f(a)+Df(a)h+o(\\|h\\|)$. Its matrix in standard bases is the Jacobian $J_f(a)=(\\partial_j f_i(a))\\in\\mathbb{R}^{m\\times n}$. For scalar $f$, $\\nabla f=(\\partial_1 f,\\dots,\\partial_n f)^T$ and the Hessian is $H_f=(\\partial_{ij}f)$. $f\\in C^1$ means all first partial derivatives exist and are continuous; $f\\in C^2$ means all second partials exist and are continuous (then $H_f$ is symmetric).",
                                "Read the display “Jacobian matrix of f: Rⁿ → Rᵐ” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Distinguish partial derivatives from differentiability and compute total derivatives. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Jacobian matrix of f: Rⁿ → Rᵐ” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Jacobian matrix of f: Rⁿ → Rᵐ” in “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Jacobian matrix of f: Rⁿ → Rᵐ”. Use the first objective as a checklist: Distinguish partial derivatives from differentiability and compute total derivatives.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”: Existence of partial derivatives or all directional derivatives does not imply differentiability or even continuity; the total derivative requires a single linear map approximating $f$ in all directions with $o(\\|h\\|)$ error. The chain rule requires differentiability at the relevant points, not just existence of partials; matrix order matters because $J_{f\\circ g}=J_f(g)J_g$. The gradient is a column vector and transforms under coordinate changes differently from its components; do not conflate the Hessian with the Jacobian of the gradient unless the function is $C^2$ (then $J_{\\nabla f}=H_f$). Mixed partials need not commute without continuity assumptions, though $C^2$ suffices.",
                                "Repair the argument by restoring the missing hypothesis before applying “Jacobian matrix of f: Rⁿ → Rᵐ”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Jacobian matrix of f: Rⁿ → Rᵐ” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule” is not a single formula but a chain of precise implications: Distinguish partial derivatives from differentiability and compute total derivatives.",
                                "Apply the multivariable chain rule in matrix and index form.",
                                "Differentiability means a best linear approximation with a unique total derivative; continuous partials guarantee it, the chain rule composes Jacobians, the gradient gives steepest ascent, and the Hessian encodes second-order curvature.",
                                "Package the derivation as the display “Jacobian matrix of f: Rⁿ → Rᵐ”, then verify that the final step matches the formal anchor: $f:D\\subseteq\\mathbb{R}^n\\to\\mathbb{R}^m$ is differentiable at $a$ if there exists a linear map $Df(a):\\mathbb{R}^n\\to\\mathbb{R}^m$ with $f(a+h)=f(a)+Df(a)h+o(\\|h\\|)$. Its matrix in standard bases is the Jacobian $J_f(a)=(\\partial_j f_i(a))\\in\\mathbb{R}^{m\\times n}$. For scalar $f$, $\\nabla f=(\\partial_1 f,\\dots,\\partial_n f)^T$ and the Hessian is $H_f=(\\partial_{ij}f)$. $f\\in C^1$ means all first partial derivatives exist and are continuous; $f\\in C^2$ means all second partials exist and are continuous (then $H_f$ is symmetric)."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Jacobian matrix of f: Rⁿ → Rᵐ” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Differentiability, continuity and partial derivatives” is correct by matching each of its transitions to “Jacobian matrix of f: Rⁿ → Rᵐ”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Differentiability, continuity and partial derivatives” obtains: Therefore $f$ is not differentiable at $(0,0)$ despite being continuous and having both partials.",
                                "Each transition must respect the types and hypotheses in “Jacobian matrix of f: Rⁿ → Rᵐ”. The subtle failure to test is: Watch the hidden hypothesis in “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”: Existence of partial derivatives or all directional derivatives does not imply differentiability or even continuity; the total derivative requires a single linear map approximating $f$ in all directions with $o(\\|h\\|)$ error. The chain rule requires differentiability at the relevant points, not just existence of partials; matrix order matters because $J_{f\\circ g}=J_f(g)J_g$. The gradient is a column vector and transforms under coordinate changes differently from its components; do not conflate the Hessian with the Jacobian of the gradient unless the function is $C^2$ (then $J_{\\nabla f}=H_f$). Mixed partials need not commute without continuity assumptions, though $C^2$ suffices.",
                                "Implement or outline the diagnostic in “Coding lab: Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”. Verify Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                            ],
                            "result": "The audit matches every transition of “Differentiability, continuity and partial derivatives” to “Jacobian matrix of f: Rⁿ → Rᵐ”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”: Existence of partial derivatives or all directional derivatives does not imply differentiability or even continuity; the total derivative requires a single linear map approximating $f$ in all directions with $o(\\|h\\|)$ error. The chain rule requires differentiability at the relevant points, not just existence of partials; matrix order matters because $J_{f\\circ g}=J_f(g)J_g$. The gradient is a column vector and transforms under coordinate changes differently from its components; do not conflate the Hessian with the Jacobian of the gradient unless the function is $C^2$ (then $J_{\\nabla f}=H_f$). Mixed partials need not commute without continuity assumptions, though $C^2$ suffices.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Jacobian matrix of f: Rⁿ → Rᵐ” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Jacobian matrix of f: Rⁿ → Rᵐ” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Jacobian matrix of f: Rⁿ → Rᵐ”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Differentiability, continuity and partial derivatives” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Differentiability, continuity and partial derivatives”, whose outcome is: Therefore $f$ is not differentiable at $(0,0)$ despite being continuous and having both partials.",
                                "Perturb a single input or parameter and read the predicted scaling from “Jacobian matrix of f: Rⁿ → Rᵐ”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Partial derivatives are 2xy + cos(x) and x^2."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Jacobian matrix of f: Rⁿ → Rᵐ”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule” into a concrete modelling task. The lesson's connection is: “In modern machine learning, partial and directional derivatives, differentiability and total derivative, Jacobian matrices, chain rule, gradient and Hessian, mean value inequalities and C¹ criteria determines how pipelines behave at scale. Differentiability means a best linear approximation with a unique total derivative; continuous partials guarantee it, the chain rule composes Jacobians, the gradient gives steepest ascent, and the Hessian encodes second-order curvature.” Specify the data or distribution, the quantity computed using “Jacobian matrix of f: Rⁿ → Rᵐ”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, partial and directional derivatives, differentiability and total derivative, Jacobian matrices, chain rule, gradient and Hessian, mean value inequalities and C¹ criteria determines how pipelines behave at scale. Differentiability means a best linear approximation with a unique total derivative; continuous partials guarantee it, the chain rule composes Jacobians, the gradient gives steepest ascent, and the Hessian encodes second-order curvature.",
                                "Map every component of the model to an object in “Jacobian matrix of f: Rⁿ → Rᵐ”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”. Validate it with: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”: Existence of partial derivatives or all directional derivatives does not imply differentiability or even continuity; the total derivative requires a single linear map approximating $f$ in all directions with $o(\\|h\\|)$ error. The chain rule requires differentiability at the relevant points, not just existence of partials; matrix order matters because $J_{f\\circ g}=J_f(g)J_g$. The gradient is a column vector and transforms under coordinate changes differently from its components; do not conflate the Hessian with the Jacobian of the gradient unless the function is $C^2$ (then $J_{\\nabla f}=H_f$). Mixed partials need not commute without continuity assumptions, though $C^2$ suffices.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Jacobian matrix of f: Rⁿ → Rᵐ”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”. Choose one prerequisite idea from Multivariable Calculus & Vector Analysis, combine it explicitly with “Jacobian matrix of f: Rⁿ → Rᵐ”, implement or outline “Coding lab: Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Topology of Rⁿ, open/closed sets, compactness and continuity; partial derivatives, total derivative, Jacobians, Hessians and chain rule; implicit/inverse function theorems and change of variables; second-order Taylor expansion, critical points and convexity; multiple integrals, Fubini and polar/spherical coordinates; vector calculus, line/surface integrals, divergence, curl, Green/Stokes/divergence theorems and integration by parts.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Jacobian matrix of f: Rⁿ → Rᵐ” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule” and run the checks: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Partial Derivatives, Total Derivative, Jacobians, Hessians and the Chain Rule”: Existence of partial derivatives or all directional derivatives does not imply differentiability or even continuity; the total derivative requires a single linear map approximating $f$ in all directions with $o(\\|h\\|)$ error. The chain rule requires differentiability at the relevant points, not just existence of partials; matrix order matters because $J_{f\\circ g}=J_f(g)J_g$. The gradient is a column vector and transforms under coordinate changes differently from its components; do not conflate the Hessian with the Jacobian of the gradient unless the function is $C^2$ (then $J_{\\nabla f}=H_f$). Mixed partials need not commute without continuity assumptions, though $C^2$ suffices.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Multivariable Calculus & Vector Analysis to “Jacobian matrix of f: Rⁿ → Rᵐ”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L10.3": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Multivariable calculus replaces one-dimensional intuition with geometry in several dimensions. The total derivative is a linear map, the Jacobian tracks local volume and sensitivity, the Hessian classifies curvature, and the chain rule organizes compositions of layers and losses. For “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”, anchor every manipulation in the display labelled “Derivative of an inverse map”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: State and apply the implicit and inverse function theorems under verified hypotheses. Compute derivatives of implicitly defined functions and inverse maps. Use the change-of-variables formula with the Jacobian determinant in polar, spherical and general coordinates.",
                    "A compact orientation is this: Invertibility of the derivative (or the relevant partial derivative block) yields local diffeomorphisms and implicit functions with computable derivatives; Jacobian determinants measure local volume distortion and drive the change-of-variables formula in polar, spherical and general coordinates. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For each derivative, distinguish partial, directional and total derivatives by writing the objects and shapes. Draw level sets for two-dimensional examples, check the Hessian on explicit directions, and verify change-of-variables formulas with the absolute Jacobian determinant; this prevents sign and orientation mistakes. The danger with “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Implicit and inverse function computations”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”, labelled “Derivative of an inverse map”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Derivative of an inverse map”.",
                "steps": [
                    "Formal anchor: A $C^k$ map $f:U\\to\\mathbb{R}^n$ on an open set $U\\subseteq\\mathbb{R}^n$ is a local $C^k$-diffeomorphism at $a$ if there are open neighborhoods $V$ of $a$ and $W$ of $f(a)$ such that $f:V\\to W$ is a bijection with $C^k$ inverse. The implicit function theorem solves $F(x,y)=0$, $F(a,b)=0$ locally for $y=\\varphi(x)$ when $D_yF(a,b)$ is invertible. The change-of-variables formula for a $C^1$ diffeomorphism $\\Phi:U\\to V$ is $\\int_V f(y)\\,dy=\\int_U f(\\Phi(x))|\\det J_\\Phi(x)|\\,dx$.",
                    "Type the objects in “Derivative of an inverse map” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: State and apply the implicit and inverse function theorems under verified hypotheses.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables” and verify Partial derivatives are 2xy + cos(x) and x^2."
                ],
                "result": "A complete answer identifies all objects in “Derivative of an inverse map”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, the implicit and inverse function theorems, Jacobian criteria for local invertibility, local diffeomorphisms, change of variables in multiple integrals, polar/spherical Jacobians and composition of inverses determines how pipelines behave at scale. Invertibility of the derivative (or the relevant partial derivative block) yields local diffeomorphisms and implicit functions with computable derivatives; Jacobian determinants measure local volume distortion and drive the change-of-variables formula in polar, spherical and general coordinates.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Derivative of an inverse map”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Derivative of an inverse map”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, the implicit and inverse function theorems, Jacobian criteria for local invertibility, local diffeomorphisms, change of variables in multiple integrals, polar/spherical Jacobians and composition of inverses determines how pipelines behave at scale. Invertibility of the derivative (or the relevant partial derivative block) yields local diffeomorphisms and implicit functions with computable derivatives; Jacobian determinants measure local volume distortion and drive the change-of-variables formula in polar, spherical and general coordinates.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Derivative of an inverse map”. The lesson's worked example “Implicit and inverse function computations” provides the canonical calculation: (a) $F_x=3x^2-3y$, $F_y=3y^2-3x$ both vanish at $(0,0)$, so neither version of the scalar IFT applies.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”: The inverse and implicit function theorems are local: $\\det J_f\\ne0$ ensures a local inverse near a point, but does not make $f$ globally injective (polar coordinates are many-to-one on $r>0$, $\\theta\\in\\mathbb{R}$; $e^z$ is periodic). The implicit function theorem requires the correct partial Jacobian $D_yF$ to be invertible, not the full Jacobian $DF$. In change of variables, injectivity almost everywhere and the absolute value of the Jacobian determinant are essential; forgetting the Jacobian factor or using $\\det J$ without absolute value produces wrong signs or volumes. Boundary or exceptional sets of measure zero need checking separately, and multivalued inverse branches (e.g. $\\sqrt{}$) must be specified. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables” to compute the diagnostic; check that Partial derivatives are 2xy + cos(x) and x^2. Also verify: Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                ],
                "result": "The worked diagnostic connects “Derivative of an inverse map” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Derivative of an inverse map” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”: The inverse and implicit function theorems are local: $\\det J_f\\ne0$ ensures a local inverse near a point, but does not make $f$ globally injective (polar coordinates are many-to-one on $r>0$, $\\theta\\in\\mathbb{R}$; $e^z$ is periodic). The implicit function theorem requires the correct partial Jacobian $D_yF$ to be invertible, not the full Jacobian $DF$. In change of variables, injectivity almost everywhere and the absolute value of the Jacobian determinant are essential; forgetting the Jacobian factor or using $\\det J$ without absolute value produces wrong signs or volumes. Boundary or exceptional sets of measure zero need checking separately, and multivalued inverse branches (e.g. $\\sqrt{}$) must be specified.",
            "Skipping the type, domain or quantifier audit for “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”: Partial derivatives are 2xy + cos(x) and x^2."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Derivative of an inverse map”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Derivative of an inverse map” asserts in “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: A $C^k$ map $f:U\\to\\mathbb{R}^n$ on an open set $U\\subseteq\\mathbb{R}^n$ is a local $C^k$-diffeomorphism at $a$ if there are open neighborhoods $V$ of $a$ and $W$ of $f(a)$ such that $f:V\\to W$ is a bijection with $C^k$ inverse. The implicit function theorem solves $F(x,y)=0$, $F(a,b)=0$ locally for $y=\\varphi(x)$ when $D_yF(a,b)$ is invertible. The change-of-variables formula for a $C^1$ diffeomorphism $\\Phi:U\\to V$ is $\\int_V f(y)\\,dy=\\int_U f(\\Phi(x))|\\det J_\\Phi(x)|\\,dx$.",
                                "Read the display “Derivative of an inverse map” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: State and apply the implicit and inverse function theorems under verified hypotheses. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Derivative of an inverse map” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Derivative of an inverse map” in “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Derivative of an inverse map”. Use the first objective as a checklist: State and apply the implicit and inverse function theorems under verified hypotheses.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”: The inverse and implicit function theorems are local: $\\det J_f\\ne0$ ensures a local inverse near a point, but does not make $f$ globally injective (polar coordinates are many-to-one on $r>0$, $\\theta\\in\\mathbb{R}$; $e^z$ is periodic). The implicit function theorem requires the correct partial Jacobian $D_yF$ to be invertible, not the full Jacobian $DF$. In change of variables, injectivity almost everywhere and the absolute value of the Jacobian determinant are essential; forgetting the Jacobian factor or using $\\det J$ without absolute value produces wrong signs or volumes. Boundary or exceptional sets of measure zero need checking separately, and multivalued inverse branches (e.g. $\\sqrt{}$) must be specified.",
                                "Repair the argument by restoring the missing hypothesis before applying “Derivative of an inverse map”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Derivative of an inverse map” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables” is not a single formula but a chain of precise implications: State and apply the implicit and inverse function theorems under verified hypotheses.",
                                "Compute derivatives of implicitly defined functions and inverse maps.",
                                "Invertibility of the derivative (or the relevant partial derivative block) yields local diffeomorphisms and implicit functions with computable derivatives; Jacobian determinants measure local volume distortion and drive the change-of-variables formula in polar, spherical and general coordinates.",
                                "Package the derivation as the display “Derivative of an inverse map”, then verify that the final step matches the formal anchor: A $C^k$ map $f:U\\to\\mathbb{R}^n$ on an open set $U\\subseteq\\mathbb{R}^n$ is a local $C^k$-diffeomorphism at $a$ if there are open neighborhoods $V$ of $a$ and $W$ of $f(a)$ such that $f:V\\to W$ is a bijection with $C^k$ inverse. The implicit function theorem solves $F(x,y)=0$, $F(a,b)=0$ locally for $y=\\varphi(x)$ when $D_yF(a,b)$ is invertible. The change-of-variables formula for a $C^1$ diffeomorphism $\\Phi:U\\to V$ is $\\int_V f(y)\\,dy=\\int_U f(\\Phi(x))|\\det J_\\Phi(x)|\\,dx$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Derivative of an inverse map” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Implicit and inverse function computations” is correct by matching each of its transitions to “Derivative of an inverse map”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Implicit and inverse function computations” obtains: Compute partials with respect to $(u,v)$: $F_u=-2u$, $F_v=-2v$; $G_u=x$, $G_v=y$.",
                                "Each transition must respect the types and hypotheses in “Derivative of an inverse map”. The subtle failure to test is: Watch the hidden hypothesis in “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”: The inverse and implicit function theorems are local: $\\det J_f\\ne0$ ensures a local inverse near a point, but does not make $f$ globally injective (polar coordinates are many-to-one on $r>0$, $\\theta\\in\\mathbb{R}$; $e^z$ is periodic). The implicit function theorem requires the correct partial Jacobian $D_yF$ to be invertible, not the full Jacobian $DF$. In change of variables, injectivity almost everywhere and the absolute value of the Jacobian determinant are essential; forgetting the Jacobian factor or using $\\det J$ without absolute value produces wrong signs or volumes. Boundary or exceptional sets of measure zero need checking separately, and multivalued inverse branches (e.g. $\\sqrt{}$) must be specified.",
                                "Implement or outline the diagnostic in “Coding lab: Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”. Verify Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                            ],
                            "result": "The audit matches every transition of “Implicit and inverse function computations” to “Derivative of an inverse map”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”: The inverse and implicit function theorems are local: $\\det J_f\\ne0$ ensures a local inverse near a point, but does not make $f$ globally injective (polar coordinates are many-to-one on $r>0$, $\\theta\\in\\mathbb{R}$; $e^z$ is periodic). The implicit function theorem requires the correct partial Jacobian $D_yF$ to be invertible, not the full Jacobian $DF$. In change of variables, injectivity almost everywhere and the absolute value of the Jacobian determinant are essential; forgetting the Jacobian factor or using $\\det J$ without absolute value produces wrong signs or volumes. Boundary or exceptional sets of measure zero need checking separately, and multivalued inverse branches (e.g. $\\sqrt{}$) must be specified.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Derivative of an inverse map” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Derivative of an inverse map” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Derivative of an inverse map”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Implicit and inverse function computations” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Implicit and inverse function computations”, whose outcome is: Compute partials with respect to $(u,v)$: $F_u=-2u$, $F_v=-2v$; $G_u=x$, $G_v=y$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Derivative of an inverse map”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Partial derivatives are 2xy + cos(x) and x^2."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Derivative of an inverse map”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables” into a concrete modelling task. The lesson's connection is: “In modern machine learning, the implicit and inverse function theorems, Jacobian criteria for local invertibility, local diffeomorphisms, change of variables in multiple integrals, polar/spherical Jacobians and composition of inverses determines how pipelines behave at scale. Invertibility of the derivative (or the relevant partial derivative block) yields local diffeomorphisms and implicit functions with computable derivatives; Jacobian determinants measure local volume distortion and drive the change-of-variables formula in polar, spherical and general coordinates.” Specify the data or distribution, the quantity computed using “Derivative of an inverse map”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, the implicit and inverse function theorems, Jacobian criteria for local invertibility, local diffeomorphisms, change of variables in multiple integrals, polar/spherical Jacobians and composition of inverses determines how pipelines behave at scale. Invertibility of the derivative (or the relevant partial derivative block) yields local diffeomorphisms and implicit functions with computable derivatives; Jacobian determinants measure local volume distortion and drive the change-of-variables formula in polar, spherical and general coordinates.",
                                "Map every component of the model to an object in “Derivative of an inverse map”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”. Validate it with: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”: The inverse and implicit function theorems are local: $\\det J_f\\ne0$ ensures a local inverse near a point, but does not make $f$ globally injective (polar coordinates are many-to-one on $r>0$, $\\theta\\in\\mathbb{R}$; $e^z$ is periodic). The implicit function theorem requires the correct partial Jacobian $D_yF$ to be invertible, not the full Jacobian $DF$. In change of variables, injectivity almost everywhere and the absolute value of the Jacobian determinant are essential; forgetting the Jacobian factor or using $\\det J$ without absolute value produces wrong signs or volumes. Boundary or exceptional sets of measure zero need checking separately, and multivalued inverse branches (e.g. $\\sqrt{}$) must be specified.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Derivative of an inverse map”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”. Choose one prerequisite idea from Multivariable Calculus & Vector Analysis, combine it explicitly with “Derivative of an inverse map”, implement or outline “Coding lab: Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Topology of Rⁿ, open/closed sets, compactness and continuity; partial derivatives, total derivative, Jacobians, Hessians and chain rule; implicit/inverse function theorems and change of variables; second-order Taylor expansion, critical points and convexity; multiple integrals, Fubini and polar/spherical coordinates; vector calculus, line/surface integrals, divergence, curl, Green/Stokes/divergence theorems and integration by parts.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Derivative of an inverse map” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables” and run the checks: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Implicit and Inverse Function Theorems, Local Diffeomorphisms and Change of Variables”: The inverse and implicit function theorems are local: $\\det J_f\\ne0$ ensures a local inverse near a point, but does not make $f$ globally injective (polar coordinates are many-to-one on $r>0$, $\\theta\\in\\mathbb{R}$; $e^z$ is periodic). The implicit function theorem requires the correct partial Jacobian $D_yF$ to be invertible, not the full Jacobian $DF$. In change of variables, injectivity almost everywhere and the absolute value of the Jacobian determinant are essential; forgetting the Jacobian factor or using $\\det J$ without absolute value produces wrong signs or volumes. Boundary or exceptional sets of measure zero need checking separately, and multivalued inverse branches (e.g. $\\sqrt{}$) must be specified.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Multivariable Calculus & Vector Analysis to “Derivative of an inverse map”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L10.4": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Multivariable calculus replaces one-dimensional intuition with geometry in several dimensions. The total derivative is a linear map, the Jacobian tracks local volume and sensitivity, the Hessian classifies curvature, and the chain rule organizes compositions of layers and losses. For “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”, anchor every manipulation in the display labelled “Second-order Taylor expansion”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Expand smooth functions to second order and classify critical points via the Hessian. Use gradients and level sets to compute tangent directions and constrained extrema. State and use convexity and strong convexity criteria via Hessians.",
                    "A compact orientation is this: Second-order Taylor expansion reduces local classification to the Hessian's inertia; Lagrange multipliers handle regular constrained extrema; and convexity (Hessian positive semidefinite) makes tangent planes global lower bounds and critical points global minimizers. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For each derivative, distinguish partial, directional and total derivatives by writing the objects and shapes. Draw level sets for two-dimensional examples, check the Hessian on explicit directions, and verify change-of-variables formulas with the absolute Jacobian determinant; this prevents sign and orientation mistakes. The danger with “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Classifying critical points and degenerate cases”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”, labelled “Second-order Taylor expansion”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Second-order Taylor expansion”.",
                "steps": [
                    "Formal anchor: A point $x^*$ is critical for $f$ if $\\nabla f(x^*)=0$. For $f\\in C^2$, the Hessian at a critical point classifies nondegenerate local behavior: $H_f(x^*)\\succ0$ gives a strict local minimum, $H_f(x^*)\\prec0$ a strict local maximum, and indefinite $H_f(x^*)$ gives a saddle; semidefinite cases are inconclusive. A $C^2$ function $f$ on an open convex set $C$ is convex iff $H_f(x)\\succeq0$ for all $x\\in C$; it is $m$-strongly convex if $H_f(x)\\succeq mI$ ($m>0$) throughout $C$.",
                    "Type the objects in “Second-order Taylor expansion” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Expand smooth functions to second order and classify critical points via the Hessian.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity” and verify Partial derivatives are 2xy + cos(x) and x^2."
                ],
                "result": "A complete answer identifies all objects in “Second-order Taylor expansion”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, first- and second-order Taylor expansions, critical points, Hessian tests for local extrema and saddles, degenerate cases, level sets and Lagrange multipliers preview, gradient geometry, convexity and strong convexity determines how pipelines behave at scale. Second-order Taylor expansion reduces local classification to the Hessian's inertia; Lagrange multipliers handle regular constrained extrema; and convexity (Hessian positive semidefinite) makes tangent planes global lower bounds and critical points global minimizers.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Second-order Taylor expansion”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Second-order Taylor expansion”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, first- and second-order Taylor expansions, critical points, Hessian tests for local extrema and saddles, degenerate cases, level sets and Lagrange multipliers preview, gradient geometry, convexity and strong convexity determines how pipelines behave at scale. Second-order Taylor expansion reduces local classification to the Hessian's inertia; Lagrange multipliers handle regular constrained extrema; and convexity (Hessian positive semidefinite) makes tangent planes global lower bounds and critical points global minimizers.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Second-order Taylor expansion”. The lesson's worked example “Classifying critical points and degenerate cases” provides the canonical calculation: (a) $f_x=4x^3-4y=0$, $f_y=4y^3-4x=0$, so $y=x^3$ and $x^9=x$, i.e.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”: A critical point is not necessarily an extremum; saddle points and degenerate critical points are common. The Hessian test requires a symmetric Hessian (guaranteed for $C^2$ functions) and only classifies nondegenerate critical points; semidefinite Hessians require checking higher-order terms or values along curves. The gradient is orthogonal to level sets only where it is nonzero; at critical points level sets can be singular. Lagrange multipliers require constraint regularity (full-rank constraint Jacobian); singular constraint points need separate analysis. Convexity of $f$ does not imply every critical point is a global minimum if the domain is not convex; and $H\\succ0$ at one point only gives local curvature, not global convexity. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity” to compute the diagnostic; check that Partial derivatives are 2xy + cos(x) and x^2. Also verify: Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                ],
                "result": "The worked diagnostic connects “Second-order Taylor expansion” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Second-order Taylor expansion” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”: A critical point is not necessarily an extremum; saddle points and degenerate critical points are common. The Hessian test requires a symmetric Hessian (guaranteed for $C^2$ functions) and only classifies nondegenerate critical points; semidefinite Hessians require checking higher-order terms or values along curves. The gradient is orthogonal to level sets only where it is nonzero; at critical points level sets can be singular. Lagrange multipliers require constraint regularity (full-rank constraint Jacobian); singular constraint points need separate analysis. Convexity of $f$ does not imply every critical point is a global minimum if the domain is not convex; and $H\\succ0$ at one point only gives local curvature, not global convexity.",
            "Skipping the type, domain or quantifier audit for “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”: Partial derivatives are 2xy + cos(x) and x^2."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Second-order Taylor expansion”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Second-order Taylor expansion” asserts in “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: A point $x^*$ is critical for $f$ if $\\nabla f(x^*)=0$. For $f\\in C^2$, the Hessian at a critical point classifies nondegenerate local behavior: $H_f(x^*)\\succ0$ gives a strict local minimum, $H_f(x^*)\\prec0$ a strict local maximum, and indefinite $H_f(x^*)$ gives a saddle; semidefinite cases are inconclusive. A $C^2$ function $f$ on an open convex set $C$ is convex iff $H_f(x)\\succeq0$ for all $x\\in C$; it is $m$-strongly convex if $H_f(x)\\succeq mI$ ($m>0$) throughout $C$.",
                                "Read the display “Second-order Taylor expansion” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Expand smooth functions to second order and classify critical points via the Hessian. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Second-order Taylor expansion” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Second-order Taylor expansion” in “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Second-order Taylor expansion”. Use the first objective as a checklist: Expand smooth functions to second order and classify critical points via the Hessian.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”: A critical point is not necessarily an extremum; saddle points and degenerate critical points are common. The Hessian test requires a symmetric Hessian (guaranteed for $C^2$ functions) and only classifies nondegenerate critical points; semidefinite Hessians require checking higher-order terms or values along curves. The gradient is orthogonal to level sets only where it is nonzero; at critical points level sets can be singular. Lagrange multipliers require constraint regularity (full-rank constraint Jacobian); singular constraint points need separate analysis. Convexity of $f$ does not imply every critical point is a global minimum if the domain is not convex; and $H\\succ0$ at one point only gives local curvature, not global convexity.",
                                "Repair the argument by restoring the missing hypothesis before applying “Second-order Taylor expansion”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Second-order Taylor expansion” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity” is not a single formula but a chain of precise implications: Expand smooth functions to second order and classify critical points via the Hessian.",
                                "Use gradients and level sets to compute tangent directions and constrained extrema.",
                                "Second-order Taylor expansion reduces local classification to the Hessian's inertia; Lagrange multipliers handle regular constrained extrema; and convexity (Hessian positive semidefinite) makes tangent planes global lower bounds and critical points global minimizers.",
                                "Package the derivation as the display “Second-order Taylor expansion”, then verify that the final step matches the formal anchor: A point $x^*$ is critical for $f$ if $\\nabla f(x^*)=0$. For $f\\in C^2$, the Hessian at a critical point classifies nondegenerate local behavior: $H_f(x^*)\\succ0$ gives a strict local minimum, $H_f(x^*)\\prec0$ a strict local maximum, and indefinite $H_f(x^*)$ gives a saddle; semidefinite cases are inconclusive. A $C^2$ function $f$ on an open convex set $C$ is convex iff $H_f(x)\\succeq0$ for all $x\\in C$; it is $m$-strongly convex if $H_f(x)\\succeq mI$ ($m>0$) throughout $C$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Second-order Taylor expansion” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Classifying critical points and degenerate cases” is correct by matching each of its transitions to “Second-order Taylor expansion”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Classifying critical points and degenerate cases” obtains: At $(0,0)$: $H=\\begin{pmatrix}0&-4\\\\-4&0\\end{pmatrix}$, eigenvalues $\\pm4$, indefinite, so $(0,0)$ is a saddle.",
                                "Each transition must respect the types and hypotheses in “Second-order Taylor expansion”. The subtle failure to test is: Watch the hidden hypothesis in “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”: A critical point is not necessarily an extremum; saddle points and degenerate critical points are common. The Hessian test requires a symmetric Hessian (guaranteed for $C^2$ functions) and only classifies nondegenerate critical points; semidefinite Hessians require checking higher-order terms or values along curves. The gradient is orthogonal to level sets only where it is nonzero; at critical points level sets can be singular. Lagrange multipliers require constraint regularity (full-rank constraint Jacobian); singular constraint points need separate analysis. Convexity of $f$ does not imply every critical point is a global minimum if the domain is not convex; and $H\\succ0$ at one point only gives local curvature, not global convexity.",
                                "Implement or outline the diagnostic in “Coding lab: Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”. Verify Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                            ],
                            "result": "The audit matches every transition of “Classifying critical points and degenerate cases” to “Second-order Taylor expansion”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”: A critical point is not necessarily an extremum; saddle points and degenerate critical points are common. The Hessian test requires a symmetric Hessian (guaranteed for $C^2$ functions) and only classifies nondegenerate critical points; semidefinite Hessians require checking higher-order terms or values along curves. The gradient is orthogonal to level sets only where it is nonzero; at critical points level sets can be singular. Lagrange multipliers require constraint regularity (full-rank constraint Jacobian); singular constraint points need separate analysis. Convexity of $f$ does not imply every critical point is a global minimum if the domain is not convex; and $H\\succ0$ at one point only gives local curvature, not global convexity.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Second-order Taylor expansion” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Second-order Taylor expansion” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Second-order Taylor expansion”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Classifying critical points and degenerate cases” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Classifying critical points and degenerate cases”, whose outcome is: At $(0,0)$: $H=\\begin{pmatrix}0&-4\\\\-4&0\\end{pmatrix}$, eigenvalues $\\pm4$, indefinite, so $(0,0)$ is a saddle.",
                                "Perturb a single input or parameter and read the predicted scaling from “Second-order Taylor expansion”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Partial derivatives are 2xy + cos(x) and x^2."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Second-order Taylor expansion”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity” into a concrete modelling task. The lesson's connection is: “In modern machine learning, first- and second-order Taylor expansions, critical points, Hessian tests for local extrema and saddles, degenerate cases, level sets and Lagrange multipliers preview, gradient geometry, convexity and strong convexity determines how pipelines behave at scale. Second-order Taylor expansion reduces local classification to the Hessian's inertia; Lagrange multipliers handle regular constrained extrema; and convexity (Hessian positive semidefinite) makes tangent planes global lower bounds and critical points global minimizers.” Specify the data or distribution, the quantity computed using “Second-order Taylor expansion”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, first- and second-order Taylor expansions, critical points, Hessian tests for local extrema and saddles, degenerate cases, level sets and Lagrange multipliers preview, gradient geometry, convexity and strong convexity determines how pipelines behave at scale. Second-order Taylor expansion reduces local classification to the Hessian's inertia; Lagrange multipliers handle regular constrained extrema; and convexity (Hessian positive semidefinite) makes tangent planes global lower bounds and critical points global minimizers.",
                                "Map every component of the model to an object in “Second-order Taylor expansion”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”. Validate it with: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”: A critical point is not necessarily an extremum; saddle points and degenerate critical points are common. The Hessian test requires a symmetric Hessian (guaranteed for $C^2$ functions) and only classifies nondegenerate critical points; semidefinite Hessians require checking higher-order terms or values along curves. The gradient is orthogonal to level sets only where it is nonzero; at critical points level sets can be singular. Lagrange multipliers require constraint regularity (full-rank constraint Jacobian); singular constraint points need separate analysis. Convexity of $f$ does not imply every critical point is a global minimum if the domain is not convex; and $H\\succ0$ at one point only gives local curvature, not global convexity.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Second-order Taylor expansion”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”. Choose one prerequisite idea from Multivariable Calculus & Vector Analysis, combine it explicitly with “Second-order Taylor expansion”, implement or outline “Coding lab: Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Topology of Rⁿ, open/closed sets, compactness and continuity; partial derivatives, total derivative, Jacobians, Hessians and chain rule; implicit/inverse function theorems and change of variables; second-order Taylor expansion, critical points and convexity; multiple integrals, Fubini and polar/spherical coordinates; vector calculus, line/surface integrals, divergence, curl, Green/Stokes/divergence theorems and integration by parts.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Second-order Taylor expansion” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity” and run the checks: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Second-Order Taylor Expansion, Critical Points, Hessian Classification, Level Sets and Convexity”: A critical point is not necessarily an extremum; saddle points and degenerate critical points are common. The Hessian test requires a symmetric Hessian (guaranteed for $C^2$ functions) and only classifies nondegenerate critical points; semidefinite Hessians require checking higher-order terms or values along curves. The gradient is orthogonal to level sets only where it is nonzero; at critical points level sets can be singular. Lagrange multipliers require constraint regularity (full-rank constraint Jacobian); singular constraint points need separate analysis. Convexity of $f$ does not imply every critical point is a global minimum if the domain is not convex; and $H\\succ0$ at one point only gives local curvature, not global convexity.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Multivariable Calculus & Vector Analysis to “Second-order Taylor expansion”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L10.5": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Multivariable calculus replaces one-dimensional intuition with geometry in several dimensions. The total derivative is a linear map, the Jacobian tracks local volume and sensitivity, the Hessian classifies curvature, and the chain rule organizes compositions of layers and losses. For “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”, anchor every manipulation in the display labelled “Vertically simple domain”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Set up and evaluate multiple integrals using iterated integration and Fubini's theorem. Change variables in two and three dimensions and determine the correct domain and Jacobian. Compute volumes, moments, expectations of Gaussian/polynomial functions and exploit symmetry.",
                    "A compact orientation is this: Fubini/Tonelli justify iterated integration, change of variables inserts the absolute Jacobian determinant, and polar/cylindrical/spherical coordinates convert rotationally symmetric volume and expectation integrals into products of one-dimensional radial and angular integrals. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For each derivative, distinguish partial, directional and total derivatives by writing the objects and shapes. Draw level sets for two-dimensional examples, check the Hessian on explicit directions, and verify change-of-variables formulas with the absolute Jacobian determinant; this prevents sign and orientation mistakes. The danger with “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Iterated integrals, Fubini and domain splitting”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”, labelled “Vertically simple domain”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Vertically simple domain”.",
                "steps": [
                    "Formal anchor: For a rectangle $R=[a,b]\\times[c,d]$ and continuous $f$, the double integral is the common value of the iterated integrals $\\int_a^b\\int_c^d f(x,y)\\,dy\\,dx=\\int_c^d\\int_a^b f(x,y)\\,dx\\,dy$. Fubini's theorem extends this to product-measurable domains when $\\iint |f|<\\infty$; Tonelli's theorem allows the exchange for nonnegative measurable $f$ without finiteness. For a $C^1$ diffeomorphism $\\Phi$, $\\iint_{\\Phi(D)} f=\\iint_D f\\circ\\Phi\\,|\\det J_\\Phi|$; for polar, cylindrical and spherical coordinates the volume elements are $r\\,dr\\,d\\theta$, $r\\,dr\\,d\\theta\\,dz$, and $\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$.",
                    "Type the objects in “Vertically simple domain” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Set up and evaluate multiple integrals using iterated integration and Fubini's theorem.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry” and verify Partial derivatives are 2xy + cos(x) and x^2."
                ],
                "result": "A complete answer identifies all objects in “Vertically simple domain”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, double and triple integrals over rectangles and general regions, iterated integrals, Fubini/Tonelli, change of variables in polar, cylindrical and spherical coordinates, volume and expectation integrals, symmetry and separability determines how pipelines behave at scale. Fubini/Tonelli justify iterated integration, change of variables inserts the absolute Jacobian determinant, and polar/cylindrical/spherical coordinates convert rotationally symmetric volume and expectation integrals into products of one-dimensional radial and angular integrals.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Vertically simple domain”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Vertically simple domain”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, double and triple integrals over rectangles and general regions, iterated integrals, Fubini/Tonelli, change of variables in polar, cylindrical and spherical coordinates, volume and expectation integrals, symmetry and separability determines how pipelines behave at scale. Fubini/Tonelli justify iterated integration, change of variables inserts the absolute Jacobian determinant, and polar/cylindrical/spherical coordinates convert rotationally symmetric volume and expectation integrals into products of one-dimensional radial and angular integrals.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Vertically simple domain”. The lesson's worked example “Iterated integrals, Fubini and domain splitting” provides the canonical calculation: (a) The region is $0\\le y\\le1$, $0\\le x\\le y$; integrating in $x$ first gives $\\int_0^1\\int_0^y e^{y^2}\\,dx\\,dy=\\int_0^1 y e^{y^2}\\,dy=\\left[\\frac12 e^{y^2}\\right]_0^1=\\frac{e-1}{2}$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”: Fubini's theorem requires absolute integrability (or nonnegativity via Tonelli); blind order exchange for conditionally convergent integrands can give different answers. When changing variables, the Jacobian must be the absolute value and the domain must be transformed correctly, including splitting if the map is not injective (e.g. polar coordinates on a domain crossing the angle cut $\\theta=0/2\\pi$). In spherical coordinates, convention for $\\phi$ (polar vs azimuthal) matters: always state the ranges and the volume element consistently. Inner limits must depend on the correct outer variables; a common error is integrating $y$ from a function of $y$ or using wrong boundary curves. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry” to compute the diagnostic; check that Partial derivatives are 2xy + cos(x) and x^2. Also verify: Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                ],
                "result": "The worked diagnostic connects “Vertically simple domain” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Vertically simple domain” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”: Fubini's theorem requires absolute integrability (or nonnegativity via Tonelli); blind order exchange for conditionally convergent integrands can give different answers. When changing variables, the Jacobian must be the absolute value and the domain must be transformed correctly, including splitting if the map is not injective (e.g. polar coordinates on a domain crossing the angle cut $\\theta=0/2\\pi$). In spherical coordinates, convention for $\\phi$ (polar vs azimuthal) matters: always state the ranges and the volume element consistently. Inner limits must depend on the correct outer variables; a common error is integrating $y$ from a function of $y$ or using wrong boundary curves.",
            "Skipping the type, domain or quantifier audit for “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”: Partial derivatives are 2xy + cos(x) and x^2."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Vertically simple domain”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Vertically simple domain” asserts in “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For a rectangle $R=[a,b]\\times[c,d]$ and continuous $f$, the double integral is the common value of the iterated integrals $\\int_a^b\\int_c^d f(x,y)\\,dy\\,dx=\\int_c^d\\int_a^b f(x,y)\\,dx\\,dy$. Fubini's theorem extends this to product-measurable domains when $\\iint |f|<\\infty$; Tonelli's theorem allows the exchange for nonnegative measurable $f$ without finiteness. For a $C^1$ diffeomorphism $\\Phi$, $\\iint_{\\Phi(D)} f=\\iint_D f\\circ\\Phi\\,|\\det J_\\Phi|$; for polar, cylindrical and spherical coordinates the volume elements are $r\\,dr\\,d\\theta$, $r\\,dr\\,d\\theta\\,dz$, and $\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$.",
                                "Read the display “Vertically simple domain” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Set up and evaluate multiple integrals using iterated integration and Fubini's theorem. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Vertically simple domain” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Vertically simple domain” in “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Vertically simple domain”. Use the first objective as a checklist: Set up and evaluate multiple integrals using iterated integration and Fubini's theorem.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”: Fubini's theorem requires absolute integrability (or nonnegativity via Tonelli); blind order exchange for conditionally convergent integrands can give different answers. When changing variables, the Jacobian must be the absolute value and the domain must be transformed correctly, including splitting if the map is not injective (e.g. polar coordinates on a domain crossing the angle cut $\\theta=0/2\\pi$). In spherical coordinates, convention for $\\phi$ (polar vs azimuthal) matters: always state the ranges and the volume element consistently. Inner limits must depend on the correct outer variables; a common error is integrating $y$ from a function of $y$ or using wrong boundary curves.",
                                "Repair the argument by restoring the missing hypothesis before applying “Vertically simple domain”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Vertically simple domain” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry” is not a single formula but a chain of precise implications: Set up and evaluate multiple integrals using iterated integration and Fubini's theorem.",
                                "Change variables in two and three dimensions and determine the correct domain and Jacobian.",
                                "Fubini/Tonelli justify iterated integration, change of variables inserts the absolute Jacobian determinant, and polar/cylindrical/spherical coordinates convert rotationally symmetric volume and expectation integrals into products of one-dimensional radial and angular integrals.",
                                "Package the derivation as the display “Vertically simple domain”, then verify that the final step matches the formal anchor: For a rectangle $R=[a,b]\\times[c,d]$ and continuous $f$, the double integral is the common value of the iterated integrals $\\int_a^b\\int_c^d f(x,y)\\,dy\\,dx=\\int_c^d\\int_a^b f(x,y)\\,dx\\,dy$. Fubini's theorem extends this to product-measurable domains when $\\iint |f|<\\infty$; Tonelli's theorem allows the exchange for nonnegative measurable $f$ without finiteness. For a $C^1$ diffeomorphism $\\Phi$, $\\iint_{\\Phi(D)} f=\\iint_D f\\circ\\Phi\\,|\\det J_\\Phi|$; for polar, cylindrical and spherical coordinates the volume elements are $r\\,dr\\,d\\theta$, $r\\,dr\\,d\\theta\\,dz$, and $\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Vertically simple domain” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Iterated integrals, Fubini and domain splitting” is correct by matching each of its transitions to “Vertically simple domain”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Iterated integrals, Fubini and domain splitting” obtains: Direct check: $\\int_{-1}^1 x\\int_{x^2}^{2-x^2}y\\,dy\\,dx=\\int_{-1}^1 x\\cdot\\frac12[(2-x^2)^2-x^4]\\,dx=\\int_{-1}^1 x\\cdot\\frac12(4-4x^2)\\,dx=\\int_{-1}^1(2x-2x^3)\\,dx=0$.",
                                "Each transition must respect the types and hypotheses in “Vertically simple domain”. The subtle failure to test is: Watch the hidden hypothesis in “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”: Fubini's theorem requires absolute integrability (or nonnegativity via Tonelli); blind order exchange for conditionally convergent integrands can give different answers. When changing variables, the Jacobian must be the absolute value and the domain must be transformed correctly, including splitting if the map is not injective (e.g. polar coordinates on a domain crossing the angle cut $\\theta=0/2\\pi$). In spherical coordinates, convention for $\\phi$ (polar vs azimuthal) matters: always state the ranges and the volume element consistently. Inner limits must depend on the correct outer variables; a common error is integrating $y$ from a function of $y$ or using wrong boundary curves.",
                                "Implement or outline the diagnostic in “Coding lab: Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”. Verify Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                            ],
                            "result": "The audit matches every transition of “Iterated integrals, Fubini and domain splitting” to “Vertically simple domain”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”: Fubini's theorem requires absolute integrability (or nonnegativity via Tonelli); blind order exchange for conditionally convergent integrands can give different answers. When changing variables, the Jacobian must be the absolute value and the domain must be transformed correctly, including splitting if the map is not injective (e.g. polar coordinates on a domain crossing the angle cut $\\theta=0/2\\pi$). In spherical coordinates, convention for $\\phi$ (polar vs azimuthal) matters: always state the ranges and the volume element consistently. Inner limits must depend on the correct outer variables; a common error is integrating $y$ from a function of $y$ or using wrong boundary curves.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Vertically simple domain” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Vertically simple domain” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Vertically simple domain”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Iterated integrals, Fubini and domain splitting” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Iterated integrals, Fubini and domain splitting”, whose outcome is: Direct check: $\\int_{-1}^1 x\\int_{x^2}^{2-x^2}y\\,dy\\,dx=\\int_{-1}^1 x\\cdot\\frac12[(2-x^2)^2-x^4]\\,dx=\\int_{-1}^1 x\\cdot\\frac12(4-4x^2)\\,dx=\\int_{-1}^1(2x-2x^3)\\,dx=0$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Vertically simple domain”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Partial derivatives are 2xy + cos(x) and x^2."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Vertically simple domain”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry” into a concrete modelling task. The lesson's connection is: “In modern machine learning, double and triple integrals over rectangles and general regions, iterated integrals, Fubini/Tonelli, change of variables in polar, cylindrical and spherical coordinates, volume and expectation integrals, symmetry and separability determines how pipelines behave at scale. Fubini/Tonelli justify iterated integration, change of variables inserts the absolute Jacobian determinant, and polar/cylindrical/spherical coordinates convert rotationally symmetric volume and expectation integrals into products of one-dimensional radial and angular integrals.” Specify the data or distribution, the quantity computed using “Vertically simple domain”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, double and triple integrals over rectangles and general regions, iterated integrals, Fubini/Tonelli, change of variables in polar, cylindrical and spherical coordinates, volume and expectation integrals, symmetry and separability determines how pipelines behave at scale. Fubini/Tonelli justify iterated integration, change of variables inserts the absolute Jacobian determinant, and polar/cylindrical/spherical coordinates convert rotationally symmetric volume and expectation integrals into products of one-dimensional radial and angular integrals.",
                                "Map every component of the model to an object in “Vertically simple domain”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”. Validate it with: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”: Fubini's theorem requires absolute integrability (or nonnegativity via Tonelli); blind order exchange for conditionally convergent integrands can give different answers. When changing variables, the Jacobian must be the absolute value and the domain must be transformed correctly, including splitting if the map is not injective (e.g. polar coordinates on a domain crossing the angle cut $\\theta=0/2\\pi$). In spherical coordinates, convention for $\\phi$ (polar vs azimuthal) matters: always state the ranges and the volume element consistently. Inner limits must depend on the correct outer variables; a common error is integrating $y$ from a function of $y$ or using wrong boundary curves.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Vertically simple domain”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”. Choose one prerequisite idea from Multivariable Calculus & Vector Analysis, combine it explicitly with “Vertically simple domain”, implement or outline “Coding lab: Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Topology of Rⁿ, open/closed sets, compactness and continuity; partial derivatives, total derivative, Jacobians, Hessians and chain rule; implicit/inverse function theorems and change of variables; second-order Taylor expansion, critical points and convexity; multiple integrals, Fubini and polar/spherical coordinates; vector calculus, line/surface integrals, divergence, curl, Green/Stokes/divergence theorems and integration by parts.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Vertically simple domain” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry” and run the checks: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Multiple Integrals: Fubini, Change of Variables and Polar/Spherical Geometry”: Fubini's theorem requires absolute integrability (or nonnegativity via Tonelli); blind order exchange for conditionally convergent integrands can give different answers. When changing variables, the Jacobian must be the absolute value and the domain must be transformed correctly, including splitting if the map is not injective (e.g. polar coordinates on a domain crossing the angle cut $\\theta=0/2\\pi$). In spherical coordinates, convention for $\\phi$ (polar vs azimuthal) matters: always state the ranges and the volume element consistently. Inner limits must depend on the correct outer variables; a common error is integrating $y$ from a function of $y$ or using wrong boundary curves.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Multivariable Calculus & Vector Analysis to “Vertically simple domain”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L10.6": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Multivariable calculus replaces one-dimensional intuition with geometry in several dimensions. The total derivative is a linear map, the Jacobian tracks local volume and sensitivity, the Hessian classifies curvature, and the chain rule organizes compositions of layers and losses. For “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”, anchor every manipulation in the display labelled “Divergence and curl in R³”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Compute line and surface integrals and determine path independence of conservative fields. Compute divergence, curl and Laplacian and interpret them geometrically. Apply Green, Stokes and divergence theorems and vector integration by parts.",
                    "A compact orientation is this: Line and surface integrals measure work and flux; gradient fields are conservative exactly when circulation vanishes; divergence, curl and Laplacian encode source, rotation and diffusion; and Green, Stokes and divergence theorems convert derivative integrals to boundary integrals, enabling integration by parts in PDEs and probability. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For each derivative, distinguish partial, directional and total derivatives by writing the objects and shapes. Draw level sets for two-dimensional examples, check the Hessian on explicit directions, and verify change-of-variables formulas with the absolute Jacobian determinant; this prevents sign and orientation mistakes. The danger with “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Conservative fields, line integrals and Green's theorem”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”, labelled “Divergence and curl in R³”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Divergence and curl in R³”.",
                "steps": [
                    "Formal anchor: For a piecewise $C^1$ curve $\\gamma$, $\\int_\\gamma F\\cdot d\\gamma=\\int_a^b F(\\gamma(t))\\cdot\\gamma'(t)\\,dt$. On an oriented surface $S$, the flux is $\\iint_S F\\cdot dS=\\iint_D F(r(u,v))\\cdot(r_u\\times r_v)\\,du\\,dv$. In $\\mathbb{R}^3$, $\\operatorname{div}F=\\partial_iF_i$ (summation convention), $(\\nabla\\times F)_i=\\epsilon_{ijk}\\partial_jF_k$, and $\\Delta f=\\partial_{ii}f$. Green: $\\iint_D(\\partial_xQ-\\partial_yP)\\,dA=\\oint_{\\partial D}(Pdx+Qdy)$. Stokes: $\\iint_S(\\nabla\\times F)\\cdot dS=\\oint_{\\partial S}F\\cdot d\\gamma$. Divergence: $\\iiint_\\Omega\\operatorname{div}F\\,dV=\\iint_{\\partial\\Omega}F\\cdot dS$.",
                    "Type the objects in “Divergence and curl in R³” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Compute line and surface integrals and determine path independence of conservative fields.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems” and verify Partial derivatives are 2xy + cos(x) and x^2."
                ],
                "result": "A complete answer identifies all objects in “Divergence and curl in R³”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, vector fields, line integrals, conservative fields and potentials, surface integrals and flux, divergence and curl, Laplacian, Green/Stokes/divergence theorems, integration by parts and distributional preview determines how pipelines behave at scale. Line and surface integrals measure work and flux; gradient fields are conservative exactly when circulation vanishes; divergence, curl and Laplacian encode source, rotation and diffusion; and Green, Stokes and divergence theorems convert derivative integrals to boundary integrals, enabling integration by parts in PDEs and probability.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Divergence and curl in R³”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Divergence and curl in R³”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, vector fields, line integrals, conservative fields and potentials, surface integrals and flux, divergence and curl, Laplacian, Green/Stokes/divergence theorems, integration by parts and distributional preview determines how pipelines behave at scale. Line and surface integrals measure work and flux; gradient fields are conservative exactly when circulation vanishes; divergence, curl and Laplacian encode source, rotation and diffusion; and Green, Stokes and divergence theorems convert derivative integrals to boundary integrals, enabling integration by parts in PDEs and probability.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Divergence and curl in R³”. The lesson's worked example “Conservative fields, line integrals and Green's theorem” provides the canonical calculation: (a) $P=y\\cos x$, $Q=\\sin x+2y$; $\\partial_yP=\\cos x=\\partial_xQ$, and $\\mathbb{R}^2$ is simply connected, so $F$ is conservative.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”: Line integrals require orientation care: $\\int_\\gamma F\\cdot d\\gamma$ changes sign if $\\gamma$ is traversed backward, while scalar line integrals $\\int_\\gamma f\\,ds$ do not. Surface flux depends on the chosen normal orientation; for closed surfaces, outward is conventional in the divergence theorem, and Stokes' orientation must be consistent with the right-hand rule. Curl-free implies conservative only on simply connected domains: holes support nonzero circulation (vortex field). In the divergence theorem, the vector field must be $C^1$ on the entire region including the boundary neighborhood; singularities inside the domain (e.g. $F=x/\\|x\\|^3$ at the origin) invalidate a naive application, though removing a small ball and taking a limit can handle them. Boundary terms in integration by parts must be checked to vanish before dropping them on unbounded domains. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems” to compute the diagnostic; check that Partial derivatives are 2xy + cos(x) and x^2. Also verify: Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                ],
                "result": "The worked diagnostic connects “Divergence and curl in R³” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Divergence and curl in R³” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”: Line integrals require orientation care: $\\int_\\gamma F\\cdot d\\gamma$ changes sign if $\\gamma$ is traversed backward, while scalar line integrals $\\int_\\gamma f\\,ds$ do not. Surface flux depends on the chosen normal orientation; for closed surfaces, outward is conventional in the divergence theorem, and Stokes' orientation must be consistent with the right-hand rule. Curl-free implies conservative only on simply connected domains: holes support nonzero circulation (vortex field). In the divergence theorem, the vector field must be $C^1$ on the entire region including the boundary neighborhood; singularities inside the domain (e.g. $F=x/\\|x\\|^3$ at the origin) invalidate a naive application, though removing a small ball and taking a limit can handle them. Boundary terms in integration by parts must be checked to vanish before dropping them on unbounded domains.",
            "Skipping the type, domain or quantifier audit for “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”: Partial derivatives are 2xy + cos(x) and x^2."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Divergence and curl in R³”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Divergence and curl in R³” asserts in “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For a piecewise $C^1$ curve $\\gamma$, $\\int_\\gamma F\\cdot d\\gamma=\\int_a^b F(\\gamma(t))\\cdot\\gamma'(t)\\,dt$. On an oriented surface $S$, the flux is $\\iint_S F\\cdot dS=\\iint_D F(r(u,v))\\cdot(r_u\\times r_v)\\,du\\,dv$. In $\\mathbb{R}^3$, $\\operatorname{div}F=\\partial_iF_i$ (summation convention), $(\\nabla\\times F)_i=\\epsilon_{ijk}\\partial_jF_k$, and $\\Delta f=\\partial_{ii}f$. Green: $\\iint_D(\\partial_xQ-\\partial_yP)\\,dA=\\oint_{\\partial D}(Pdx+Qdy)$. Stokes: $\\iint_S(\\nabla\\times F)\\cdot dS=\\oint_{\\partial S}F\\cdot d\\gamma$. Divergence: $\\iiint_\\Omega\\operatorname{div}F\\,dV=\\iint_{\\partial\\Omega}F\\cdot dS$.",
                                "Read the display “Divergence and curl in R³” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Compute line and surface integrals and determine path independence of conservative fields. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Divergence and curl in R³” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Divergence and curl in R³” in “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Divergence and curl in R³”. Use the first objective as a checklist: Compute line and surface integrals and determine path independence of conservative fields.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”: Line integrals require orientation care: $\\int_\\gamma F\\cdot d\\gamma$ changes sign if $\\gamma$ is traversed backward, while scalar line integrals $\\int_\\gamma f\\,ds$ do not. Surface flux depends on the chosen normal orientation; for closed surfaces, outward is conventional in the divergence theorem, and Stokes' orientation must be consistent with the right-hand rule. Curl-free implies conservative only on simply connected domains: holes support nonzero circulation (vortex field). In the divergence theorem, the vector field must be $C^1$ on the entire region including the boundary neighborhood; singularities inside the domain (e.g. $F=x/\\|x\\|^3$ at the origin) invalidate a naive application, though removing a small ball and taking a limit can handle them. Boundary terms in integration by parts must be checked to vanish before dropping them on unbounded domains.",
                                "Repair the argument by restoring the missing hypothesis before applying “Divergence and curl in R³”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Divergence and curl in R³” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems” is not a single formula but a chain of precise implications: Compute line and surface integrals and determine path independence of conservative fields.",
                                "Compute divergence, curl and Laplacian and interpret them geometrically.",
                                "Line and surface integrals measure work and flux; gradient fields are conservative exactly when circulation vanishes; divergence, curl and Laplacian encode source, rotation and diffusion; and Green, Stokes and divergence theorems convert derivative integrals to boundary integrals, enabling integration by parts in PDEs and probability.",
                                "Package the derivation as the display “Divergence and curl in R³”, then verify that the final step matches the formal anchor: For a piecewise $C^1$ curve $\\gamma$, $\\int_\\gamma F\\cdot d\\gamma=\\int_a^b F(\\gamma(t))\\cdot\\gamma'(t)\\,dt$. On an oriented surface $S$, the flux is $\\iint_S F\\cdot dS=\\iint_D F(r(u,v))\\cdot(r_u\\times r_v)\\,du\\,dv$. In $\\mathbb{R}^3$, $\\operatorname{div}F=\\partial_iF_i$ (summation convention), $(\\nabla\\times F)_i=\\epsilon_{ijk}\\partial_jF_k$, and $\\Delta f=\\partial_{ii}f$. Green: $\\iint_D(\\partial_xQ-\\partial_yP)\\,dA=\\oint_{\\partial D}(Pdx+Qdy)$. Stokes: $\\iint_S(\\nabla\\times F)\\cdot dS=\\oint_{\\partial S}F\\cdot d\\gamma$. Divergence: $\\iiint_\\Omega\\operatorname{div}F\\,dV=\\iint_{\\partial\\Omega}F\\cdot dS$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Divergence and curl in R³” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Conservative fields, line integrals and Green's theorem” is correct by matching each of its transitions to “Divergence and curl in R³”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Conservative fields, line integrals and Green's theorem” obtains: (b) On $\\mathbb{R}^2\\setminus\\{0\\}$, $P=-y/(x^2+y^2)$, $Q=x/(x^2+y^2)$.",
                                "Each transition must respect the types and hypotheses in “Divergence and curl in R³”. The subtle failure to test is: Watch the hidden hypothesis in “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”: Line integrals require orientation care: $\\int_\\gamma F\\cdot d\\gamma$ changes sign if $\\gamma$ is traversed backward, while scalar line integrals $\\int_\\gamma f\\,ds$ do not. Surface flux depends on the chosen normal orientation; for closed surfaces, outward is conventional in the divergence theorem, and Stokes' orientation must be consistent with the right-hand rule. Curl-free implies conservative only on simply connected domains: holes support nonzero circulation (vortex field). In the divergence theorem, the vector field must be $C^1$ on the entire region including the boundary neighborhood; singularities inside the domain (e.g. $F=x/\\|x\\|^3$ at the origin) invalidate a naive application, though removing a small ball and taking a limit can handle them. Boundary terms in integration by parts must be checked to vanish before dropping them on unbounded domains.",
                                "Implement or outline the diagnostic in “Coding lab: Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”. Verify Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                            ],
                            "result": "The audit matches every transition of “Conservative fields, line integrals and Green's theorem” to “Divergence and curl in R³”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”: Line integrals require orientation care: $\\int_\\gamma F\\cdot d\\gamma$ changes sign if $\\gamma$ is traversed backward, while scalar line integrals $\\int_\\gamma f\\,ds$ do not. Surface flux depends on the chosen normal orientation; for closed surfaces, outward is conventional in the divergence theorem, and Stokes' orientation must be consistent with the right-hand rule. Curl-free implies conservative only on simply connected domains: holes support nonzero circulation (vortex field). In the divergence theorem, the vector field must be $C^1$ on the entire region including the boundary neighborhood; singularities inside the domain (e.g. $F=x/\\|x\\|^3$ at the origin) invalidate a naive application, though removing a small ball and taking a limit can handle them. Boundary terms in integration by parts must be checked to vanish before dropping them on unbounded domains.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Divergence and curl in R³” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Divergence and curl in R³” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Divergence and curl in R³”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Conservative fields, line integrals and Green's theorem” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Conservative fields, line integrals and Green's theorem”, whose outcome is: (b) On $\\mathbb{R}^2\\setminus\\{0\\}$, $P=-y/(x^2+y^2)$, $Q=x/(x^2+y^2)$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Divergence and curl in R³”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Partial derivatives are 2xy + cos(x) and x^2."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Divergence and curl in R³”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems” into a concrete modelling task. The lesson's connection is: “In modern machine learning, vector fields, line integrals, conservative fields and potentials, surface integrals and flux, divergence and curl, Laplacian, Green/Stokes/divergence theorems, integration by parts and distributional preview determines how pipelines behave at scale. Line and surface integrals measure work and flux; gradient fields are conservative exactly when circulation vanishes; divergence, curl and Laplacian encode source, rotation and diffusion; and Green, Stokes and divergence theorems convert derivative integrals to boundary integrals, enabling integration by parts in PDEs and probability.” Specify the data or distribution, the quantity computed using “Divergence and curl in R³”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, vector fields, line integrals, conservative fields and potentials, surface integrals and flux, divergence and curl, Laplacian, Green/Stokes/divergence theorems, integration by parts and distributional preview determines how pipelines behave at scale. Line and surface integrals measure work and flux; gradient fields are conservative exactly when circulation vanishes; divergence, curl and Laplacian encode source, rotation and diffusion; and Green, Stokes and divergence theorems convert derivative integrals to boundary integrals, enabling integration by parts in PDEs and probability.",
                                "Map every component of the model to an object in “Divergence and curl in R³”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”. Validate it with: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”: Line integrals require orientation care: $\\int_\\gamma F\\cdot d\\gamma$ changes sign if $\\gamma$ is traversed backward, while scalar line integrals $\\int_\\gamma f\\,ds$ do not. Surface flux depends on the chosen normal orientation; for closed surfaces, outward is conventional in the divergence theorem, and Stokes' orientation must be consistent with the right-hand rule. Curl-free implies conservative only on simply connected domains: holes support nonzero circulation (vortex field). In the divergence theorem, the vector field must be $C^1$ on the entire region including the boundary neighborhood; singularities inside the domain (e.g. $F=x/\\|x\\|^3$ at the origin) invalidate a naive application, though removing a small ball and taking a limit can handle them. Boundary terms in integration by parts must be checked to vanish before dropping them on unbounded domains.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Divergence and curl in R³”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”. Choose one prerequisite idea from Multivariable Calculus & Vector Analysis, combine it explicitly with “Divergence and curl in R³”, implement or outline “Coding lab: Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Topology of Rⁿ, open/closed sets, compactness and continuity; partial derivatives, total derivative, Jacobians, Hessians and chain rule; implicit/inverse function theorems and change of variables; second-order Taylor expansion, critical points and convexity; multiple integrals, Fubini and polar/spherical coordinates; vector calculus, line/surface integrals, divergence, curl, Green/Stokes/divergence theorems and integration by parts.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Divergence and curl in R³” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems” and run the checks: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Vector Calculus: Line and Surface Integrals, Divergence, Curl and Integral Theorems”: Line integrals require orientation care: $\\int_\\gamma F\\cdot d\\gamma$ changes sign if $\\gamma$ is traversed backward, while scalar line integrals $\\int_\\gamma f\\,ds$ do not. Surface flux depends on the chosen normal orientation; for closed surfaces, outward is conventional in the divergence theorem, and Stokes' orientation must be consistent with the right-hand rule. Curl-free implies conservative only on simply connected domains: holes support nonzero circulation (vortex field). In the divergence theorem, the vector field must be $C^1$ on the entire region including the boundary neighborhood; singularities inside the domain (e.g. $F=x/\\|x\\|^3$ at the origin) invalidate a naive application, though removing a small ball and taking a limit can handle them. Boundary terms in integration by parts must be checked to vanish before dropping them on unbounded domains.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Multivariable Calculus & Vector Analysis to “Divergence and curl in R³”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "C10": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Multivariable calculus replaces one-dimensional intuition with geometry in several dimensions. The total derivative is a linear map, the Jacobian tracks local volume and sensitivity, the Hessian classifies curvature, and the chain rule organizes compositions of layers and losses. For “Checkpoint: Multivariable Calculus & Vector Analysis”, anchor every manipulation in the display labelled “Multivariable chain rule”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Compute gradients, Jacobians and Hessians and classify critical points. Change variables in multiple integrals and apply inverse/implicit function theorems under verified hypotheses. Apply Green, Stokes and divergence theorems and derive chain-rule and pushforward density formulas as calculus exercises.",
                    "A compact orientation is this: You can compute gradients, Jacobians and Hessians, classify critical points, change variables in multiple integrals under verified hypotheses, apply the integral theorems of vector calculus, and derive the chain rule for composed maps and the pushforward density formula for invertible maps and flows. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For each derivative, distinguish partial, directional and total derivatives by writing the objects and shapes. Draw level sets for two-dimensional examples, check the Hessian on explicit directions, and verify change-of-variables formulas with the absolute Jacobian determinant; this prevents sign and orientation mistakes. The danger with “Checkpoint: Multivariable Calculus & Vector Analysis” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Gradients, Jacobians, Hessians and critical points”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Checkpoint: Multivariable Calculus & Vector Analysis”, labelled “Multivariable chain rule”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Multivariable chain rule”.",
                "steps": [
                    "Formal anchor: The central mechanism of “Checkpoint: Multivariable Calculus & Vector Analysis” is not a single formula but a chain of precise implications: Compute gradients, Jacobians and Hessians and classify critical points.",
                    "Type the objects in “Multivariable chain rule” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Compute gradients, Jacobians and Hessians and classify critical points.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Checkpoint: Multivariable Calculus & Vector Analysis” and verify Partial derivatives are 2xy + cos(x) and x^2."
                ],
                "result": "A complete answer identifies all objects in “Multivariable chain rule”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Checkpoint: Multivariable Calculus & Vector Analysis”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Checkpoint: Multivariable Calculus & Vector Analysis” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, mixed review of topology and continuity in Rⁿ, differentiability, Jacobians, Hessians and the chain rule, inverse/implicit function theorems and change of variables, critical point classification and convexity, multiple integrals, and vector calculus integral theorems determines how pipelines behave at scale. You can compute gradients, Jacobians and Hessians, classify critical points, change variables in multiple integrals under verified hypotheses, apply the integral theorems of vector calculus, and derive the chain rule for composed maps and the pushforward density formula for invertible maps and flows.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Multivariable chain rule”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Multivariable chain rule”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, mixed review of topology and continuity in Rⁿ, differentiability, Jacobians, Hessians and the chain rule, inverse/implicit function theorems and change of variables, critical point classification and convexity, multiple integrals, and vector calculus integral theorems determines how pipelines behave at scale. You can compute gradients, Jacobians and Hessians, classify critical points, change variables in multiple integrals under verified hypotheses, apply the integral theorems of vector calculus, and derive the chain rule for composed maps and the pushforward density formula for invertible maps and flows.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Multivariable chain rule”. The lesson's worked example “Gradients, Jacobians, Hessians and critical points” provides the canonical calculation: (a) Write $F=(F_1,F_2,F_3)$ with $F_1=xyz$, $F_2=x^2+y^2+z^2$, $F_3=\\sin(xz)$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Checkpoint: Multivariable Calculus & Vector Analysis”: Check every hypothesis before applying a theorem: differentiability needs the total-derivative remainder, the implicit function theorem needs invertibility of the partial Jacobian in the solved variables, and the inverse function theorem is local. In multiple integrals, use the absolute Jacobian determinant, account for non-injective coordinates by splitting the domain, and keep track of angle ranges. For critical points, a zero eigenvalue makes the Hessian test inconclusive; inspect higher-order terms or signs along curves. In vector calculus, orientations must be consistent (outward for closed surfaces, right-hand rule for Stokes), and singularities inside the domain invalidate naive applications of the divergence/Green theorems. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Checkpoint: Multivariable Calculus & Vector Analysis” to compute the diagnostic; check that Partial derivatives are 2xy + cos(x) and x^2. Also verify: Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                ],
                "result": "The worked diagnostic connects “Multivariable chain rule” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Multivariable chain rule” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Checkpoint: Multivariable Calculus & Vector Analysis”: Check every hypothesis before applying a theorem: differentiability needs the total-derivative remainder, the implicit function theorem needs invertibility of the partial Jacobian in the solved variables, and the inverse function theorem is local. In multiple integrals, use the absolute Jacobian determinant, account for non-injective coordinates by splitting the domain, and keep track of angle ranges. For critical points, a zero eigenvalue makes the Hessian test inconclusive; inspect higher-order terms or signs along curves. In vector calculus, orientations must be consistent (outward for closed surfaces, right-hand rule for Stokes), and singularities inside the domain invalidate naive applications of the divergence/Green theorems.",
            "Skipping the type, domain or quantifier audit for “Checkpoint: Multivariable Calculus & Vector Analysis”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Checkpoint: Multivariable Calculus & Vector Analysis”: Partial derivatives are 2xy + cos(x) and x^2."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Checkpoint: Multivariable Calculus & Vector Analysis”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Multivariable chain rule”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Multivariable chain rule” asserts in “Checkpoint: Multivariable Calculus & Vector Analysis”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Checkpoint: Multivariable Calculus & Vector Analysis” is not a single formula but a chain of precise implications: Compute gradients, Jacobians and Hessians and classify critical points.",
                                "Read the display “Multivariable chain rule” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Compute gradients, Jacobians and Hessians and classify critical points. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Multivariable chain rule” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Multivariable chain rule” in “Checkpoint: Multivariable Calculus & Vector Analysis”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Multivariable chain rule”. Use the first objective as a checklist: Compute gradients, Jacobians and Hessians and classify critical points.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Checkpoint: Multivariable Calculus & Vector Analysis”: Check every hypothesis before applying a theorem: differentiability needs the total-derivative remainder, the implicit function theorem needs invertibility of the partial Jacobian in the solved variables, and the inverse function theorem is local. In multiple integrals, use the absolute Jacobian determinant, account for non-injective coordinates by splitting the domain, and keep track of angle ranges. For critical points, a zero eigenvalue makes the Hessian test inconclusive; inspect higher-order terms or signs along curves. In vector calculus, orientations must be consistent (outward for closed surfaces, right-hand rule for Stokes), and singularities inside the domain invalidate naive applications of the divergence/Green theorems.",
                                "Repair the argument by restoring the missing hypothesis before applying “Multivariable chain rule”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Multivariable chain rule” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Checkpoint: Multivariable Calculus & Vector Analysis” is not a single formula but a chain of precise implications: Compute gradients, Jacobians and Hessians and classify critical points.",
                                "Change variables in multiple integrals and apply inverse/implicit function theorems under verified hypotheses.",
                                "You can compute gradients, Jacobians and Hessians, classify critical points, change variables in multiple integrals under verified hypotheses, apply the integral theorems of vector calculus, and derive the chain rule for composed maps and the pushforward density formula for invertible maps and flows.",
                                "Package the derivation as the display “Multivariable chain rule”, then verify that the final step matches the formal anchor: The central mechanism of “Checkpoint: Multivariable Calculus & Vector Analysis” is not a single formula but a chain of precise implications: Compute gradients, Jacobians and Hessians and classify critical points."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Multivariable chain rule” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Gradients, Jacobians, Hessians and critical points” is correct by matching each of its transitions to “Multivariable chain rule”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Gradients, Jacobians, Hessians and critical points” obtains: Since the derivative is not invertible, the inverse function theorem does not apply at $(1,1,0)$ (this does not by itself prove that $F$ is not locally invertible, only that this sufficient criterion fails).",
                                "Each transition must respect the types and hypotheses in “Multivariable chain rule”. The subtle failure to test is: Watch the hidden hypothesis in “Checkpoint: Multivariable Calculus & Vector Analysis”: Check every hypothesis before applying a theorem: differentiability needs the total-derivative remainder, the implicit function theorem needs invertibility of the partial Jacobian in the solved variables, and the inverse function theorem is local. In multiple integrals, use the absolute Jacobian determinant, account for non-injective coordinates by splitting the domain, and keep track of angle ranges. For critical points, a zero eigenvalue makes the Hessian test inconclusive; inspect higher-order terms or signs along curves. In vector calculus, orientations must be consistent (outward for closed surfaces, right-hand rule for Stokes), and singularities inside the domain invalidate naive applications of the divergence/Green theorems.",
                                "Implement or outline the diagnostic in “Coding lab: Checkpoint: Multivariable Calculus & Vector Analysis”. Verify Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient."
                            ],
                            "result": "The audit matches every transition of “Gradients, Jacobians, Hessians and critical points” to “Multivariable chain rule”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Checkpoint: Multivariable Calculus & Vector Analysis” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Checkpoint: Multivariable Calculus & Vector Analysis”: Check every hypothesis before applying a theorem: differentiability needs the total-derivative remainder, the implicit function theorem needs invertibility of the partial Jacobian in the solved variables, and the inverse function theorem is local. In multiple integrals, use the absolute Jacobian determinant, account for non-injective coordinates by splitting the domain, and keep track of angle ranges. For critical points, a zero eigenvalue makes the Hessian test inconclusive; inspect higher-order terms or signs along curves. In vector calculus, orientations must be consistent (outward for closed surfaces, right-hand rule for Stokes), and singularities inside the domain invalidate naive applications of the divergence/Green theorems.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Multivariable chain rule” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Multivariable chain rule” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Multivariable chain rule”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Gradients, Jacobians, Hessians and critical points” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Gradients, Jacobians, Hessians and critical points”, whose outcome is: Since the derivative is not invertible, the inverse function theorem does not apply at $(1,1,0)$ (this does not by itself prove that $F$ is not locally invertible, only that this sufficient criterion fails).",
                                "Perturb a single input or parameter and read the predicted scaling from “Multivariable chain rule”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Partial derivatives are 2xy + cos(x) and x^2."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Multivariable chain rule”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Checkpoint: Multivariable Calculus & Vector Analysis” into a concrete modelling task. The lesson's connection is: “In modern machine learning, mixed review of topology and continuity in Rⁿ, differentiability, Jacobians, Hessians and the chain rule, inverse/implicit function theorems and change of variables, critical point classification and convexity, multiple integrals, and vector calculus integral theorems determines how pipelines behave at scale. You can compute gradients, Jacobians and Hessians, classify critical points, change variables in multiple integrals under verified hypotheses, apply the integral theorems of vector calculus, and derive the chain rule for composed maps and the pushforward density formula for invertible maps and flows.” Specify the data or distribution, the quantity computed using “Multivariable chain rule”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, mixed review of topology and continuity in Rⁿ, differentiability, Jacobians, Hessians and the chain rule, inverse/implicit function theorems and change of variables, critical point classification and convexity, multiple integrals, and vector calculus integral theorems determines how pipelines behave at scale. You can compute gradients, Jacobians and Hessians, classify critical points, change variables in multiple integrals under verified hypotheses, apply the integral theorems of vector calculus, and derive the chain rule for composed maps and the pushforward density formula for invertible maps and flows.",
                                "Map every component of the model to an object in “Multivariable chain rule”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Checkpoint: Multivariable Calculus & Vector Analysis”. Validate it with: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Checkpoint: Multivariable Calculus & Vector Analysis”: Check every hypothesis before applying a theorem: differentiability needs the total-derivative remainder, the implicit function theorem needs invertibility of the partial Jacobian in the solved variables, and the inverse function theorem is local. In multiple integrals, use the absolute Jacobian determinant, account for non-injective coordinates by splitting the domain, and keep track of angle ranges. For critical points, a zero eigenvalue makes the Hessian test inconclusive; inspect higher-order terms or signs along curves. In vector calculus, orientations must be consistent (outward for closed surfaces, right-hand rule for Stokes), and singularities inside the domain invalidate naive applications of the divergence/Green theorems.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Multivariable chain rule”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Checkpoint: Multivariable Calculus & Vector Analysis”. Choose one prerequisite idea from Multivariable Calculus & Vector Analysis, combine it explicitly with “Multivariable chain rule”, implement or outline “Coding lab: Checkpoint: Multivariable Calculus & Vector Analysis”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Topology of Rⁿ, open/closed sets, compactness and continuity; partial derivatives, total derivative, Jacobians, Hessians and chain rule; implicit/inverse function theorems and change of variables; second-order Taylor expansion, critical points and convexity; multiple integrals, Fubini and polar/spherical coordinates; vector calculus, line/surface integrals, divergence, curl, Green/Stokes/divergence theorems and integration by parts.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Multivariable chain rule” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Checkpoint: Multivariable Calculus & Vector Analysis” and run the checks: Partial derivatives are 2xy + cos(x) and x^2; Directional derivative uses a unit vector; Scaled x is used consistently in value and gradient",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Checkpoint: Multivariable Calculus & Vector Analysis”: Check every hypothesis before applying a theorem: differentiability needs the total-derivative remainder, the implicit function theorem needs invertibility of the partial Jacobian in the solved variables, and the inverse function theorem is local. In multiple integrals, use the absolute Jacobian determinant, account for non-injective coordinates by splitting the domain, and keep track of angle ranges. For critical points, a zero eigenvalue makes the Hessian test inconclusive; inspect higher-order terms or signs along curves. In vector calculus, orientations must be consistent (outward for closed surfaces, right-hand rule for Stokes), and singularities inside the domain invalidate naive applications of the divergence/Green theorems.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Multivariable Calculus & Vector Analysis to “Multivariable chain rule”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    }
};
