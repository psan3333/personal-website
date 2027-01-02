import type { DepthExpansion } from "@/lib/course/depth";

export const m5Expansion: Record<string, DepthExpansion> = {
    "L5.1": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Inner products add angles, lengths and orthogonality to linear algebra. Cauchy–Schwarz controls correlation and cosine similarity, norms define the geometry of regularisation, Gram–Schmidt and QR construct coordinates, and projections are the geometric content behind least squares and attention scores. For “Inner Products, Cauchy–Schwarz and Angles”, anchor every manipulation in the display labelled “Expansion of the squared norm”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Verify the inner-product axioms for real and complex examples. Prove and apply the Cauchy–Schwarz inequality to norm and angle estimates. Compute angles, orthogonality and complex Hermitian inner products explicitly.",
                    "A compact orientation is this: Inner products supply length and angle; Cauchy–Schwarz bounds the pairing and yields the triangle inequality, with equality precisely in the collinear case. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Whenever an optimisation problem or statistical estimator is introduced, ask which inner product and norm are being used. Check Cauchy–Schwarz equality cases, draw the projection residual, and distinguish Euclidean orthogonality from statistical uncorrelatedness; the geometry makes the algebra less error-prone. The danger with “Inner Products, Cauchy–Schwarz and Angles” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Proof: Cauchy–Schwarz for real spaces”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Inner Products, Cauchy–Schwarz and Angles”, labelled “Expansion of the squared norm”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Expansion of the squared norm”.",
                "steps": [
                    "Formal anchor: For all vectors $u,v$ in an inner product space, $|\\langle u,v\\rangle| \\le \\|u\\|\\,\\|v\\|$. If $v \\ne 0$, equality holds iff $u$ is a scalar multiple of $v$. For nonzero real vectors in $\\mathbb{R}^n$, the angle $\\theta \\in [0,\\pi]$ between them is well defined by $\\cos\\theta = \\langle u,v\\rangle / (\\|u\\|\\|v\\|)$.",
                    "Type the objects in “Expansion of the squared norm” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Verify the inner-product axioms for real and complex examples.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Inner Products, Cauchy–Schwarz and Angles” and verify Image uses matrix-vector multiplication on the scaled vector."
                ],
                "result": "A complete answer identifies all objects in “Expansion of the squared norm”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Inner Products, Cauchy–Schwarz and Angles”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Inner Products, Cauchy–Schwarz and Angles” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, real and complex inner products, the Cauchy–Schwarz inequality, geometric angles, orthogonality and a first look at Hilbert spaces determines how pipelines behave at scale. Inner products supply length and angle; Cauchy–Schwarz bounds the pairing and yields the triangle inequality, with equality precisely in the collinear case.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Expansion of the squared norm”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Expansion of the squared norm”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, real and complex inner products, the Cauchy–Schwarz inequality, geometric angles, orthogonality and a first look at Hilbert spaces determines how pipelines behave at scale. Inner products supply length and angle; Cauchy–Schwarz bounds the pairing and yields the triangle inequality, with equality precisely in the collinear case.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Expansion of the squared norm”. The lesson's worked example “Proof: Cauchy–Schwarz for real spaces” provides the canonical calculation: For $v = 0$ the claim is immediate.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Inner Products, Cauchy–Schwarz and Angles”: For complex spaces, $\\langle u,v\\rangle$ is not symmetric: $\\langle v,u\\rangle = \\overline{\\langle u,v\\rangle}$, so order matters. Also $\\langle u,v\\rangle = 0$ requires testing the Hermitian inner product, not the bilinear dot product of real and imaginary parts separately. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Inner Products, Cauchy–Schwarz and Angles” to compute the diagnostic; check that Image uses matrix-vector multiplication on the scaled vector. Also verify: Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero."
                ],
                "result": "The worked diagnostic connects “Expansion of the squared norm” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Expansion of the squared norm” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Inner Products, Cauchy–Schwarz and Angles”: For complex spaces, $\\langle u,v\\rangle$ is not symmetric: $\\langle v,u\\rangle = \\overline{\\langle u,v\\rangle}$, so order matters. Also $\\langle u,v\\rangle = 0$ requires testing the Hermitian inner product, not the bilinear dot product of real and imaginary parts separately.",
            "Skipping the type, domain or quantifier audit for “Inner Products, Cauchy–Schwarz and Angles”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Inner Products, Cauchy–Schwarz and Angles”: Image uses matrix-vector multiplication on the scaled vector."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Inner Products, Cauchy–Schwarz and Angles”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Expansion of the squared norm”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Expansion of the squared norm” asserts in “Inner Products, Cauchy–Schwarz and Angles”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For all vectors $u,v$ in an inner product space, $|\\langle u,v\\rangle| \\le \\|u\\|\\,\\|v\\|$. If $v \\ne 0$, equality holds iff $u$ is a scalar multiple of $v$. For nonzero real vectors in $\\mathbb{R}^n$, the angle $\\theta \\in [0,\\pi]$ between them is well defined by $\\cos\\theta = \\langle u,v\\rangle / (\\|u\\|\\|v\\|)$.",
                                "Read the display “Expansion of the squared norm” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Verify the inner-product axioms for real and complex examples. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Expansion of the squared norm” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Expansion of the squared norm” in “Inner Products, Cauchy–Schwarz and Angles”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Expansion of the squared norm”. Use the first objective as a checklist: Verify the inner-product axioms for real and complex examples.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Inner Products, Cauchy–Schwarz and Angles”: For complex spaces, $\\langle u,v\\rangle$ is not symmetric: $\\langle v,u\\rangle = \\overline{\\langle u,v\\rangle}$, so order matters. Also $\\langle u,v\\rangle = 0$ requires testing the Hermitian inner product, not the bilinear dot product of real and imaginary parts separately.",
                                "Repair the argument by restoring the missing hypothesis before applying “Expansion of the squared norm”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Expansion of the squared norm” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Inner Products, Cauchy–Schwarz and Angles” is not a single formula but a chain of precise implications: Verify the inner-product axioms for real and complex examples.",
                                "Prove and apply the Cauchy–Schwarz inequality to norm and angle estimates.",
                                "Inner products supply length and angle; Cauchy–Schwarz bounds the pairing and yields the triangle inequality, with equality precisely in the collinear case.",
                                "Package the derivation as the display “Expansion of the squared norm”, then verify that the final step matches the formal anchor: For all vectors $u,v$ in an inner product space, $|\\langle u,v\\rangle| \\le \\|u\\|\\,\\|v\\|$. If $v \\ne 0$, equality holds iff $u$ is a scalar multiple of $v$. For nonzero real vectors in $\\mathbb{R}^n$, the angle $\\theta \\in [0,\\pi]$ between them is well defined by $\\cos\\theta = \\langle u,v\\rangle / (\\|u\\|\\|v\\|)$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Expansion of the squared norm” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Proof: Cauchy–Schwarz for real spaces” is correct by matching each of its transitions to “Expansion of the squared norm”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Proof: Cauchy–Schwarz for real spaces” obtains: Equality forces $q(t) = 0$, so $u = tv$ is a multiple of $v$.",
                                "Each transition must respect the types and hypotheses in “Expansion of the squared norm”. The subtle failure to test is: Watch the hidden hypothesis in “Inner Products, Cauchy–Schwarz and Angles”: For complex spaces, $\\langle u,v\\rangle$ is not symmetric: $\\langle v,u\\rangle = \\overline{\\langle u,v\\rangle}$, so order matters. Also $\\langle u,v\\rangle = 0$ requires testing the Hermitian inner product, not the bilinear dot product of real and imaginary parts separately.",
                                "Implement or outline the diagnostic in “Coding lab: Inner Products, Cauchy–Schwarz and Angles”. Verify Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero."
                            ],
                            "result": "The audit matches every transition of “Proof: Cauchy–Schwarz for real spaces” to “Expansion of the squared norm”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Inner Products, Cauchy–Schwarz and Angles” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Inner Products, Cauchy–Schwarz and Angles”: For complex spaces, $\\langle u,v\\rangle$ is not symmetric: $\\langle v,u\\rangle = \\overline{\\langle u,v\\rangle}$, so order matters. Also $\\langle u,v\\rangle = 0$ requires testing the Hermitian inner product, not the bilinear dot product of real and imaginary parts separately.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Expansion of the squared norm” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Expansion of the squared norm” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Expansion of the squared norm”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Proof: Cauchy–Schwarz for real spaces” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Proof: Cauchy–Schwarz for real spaces”, whose outcome is: Equality forces $q(t) = 0$, so $u = tv$ is a multiple of $v$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Expansion of the squared norm”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Image uses matrix-vector multiplication on the scaled vector."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Expansion of the squared norm”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Inner Products, Cauchy–Schwarz and Angles” into a concrete modelling task. The lesson's connection is: “In modern machine learning, real and complex inner products, the Cauchy–Schwarz inequality, geometric angles, orthogonality and a first look at Hilbert spaces determines how pipelines behave at scale. Inner products supply length and angle; Cauchy–Schwarz bounds the pairing and yields the triangle inequality, with equality precisely in the collinear case.” Specify the data or distribution, the quantity computed using “Expansion of the squared norm”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, real and complex inner products, the Cauchy–Schwarz inequality, geometric angles, orthogonality and a first look at Hilbert spaces determines how pipelines behave at scale. Inner products supply length and angle; Cauchy–Schwarz bounds the pairing and yields the triangle inequality, with equality precisely in the collinear case.",
                                "Map every component of the model to an object in “Expansion of the squared norm”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Inner Products, Cauchy–Schwarz and Angles”. Validate it with: Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Inner Products, Cauchy–Schwarz and Angles”: For complex spaces, $\\langle u,v\\rangle$ is not symmetric: $\\langle v,u\\rangle = \\overline{\\langle u,v\\rangle}$, so order matters. Also $\\langle u,v\\rangle = 0$ requires testing the Hermitian inner product, not the bilinear dot product of real and imaginary parts separately.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Expansion of the squared norm”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Inner Products, Cauchy–Schwarz and Angles”. Choose one prerequisite idea from Inner Products, Norms, Geometry & Orthogonality, combine it explicitly with “Expansion of the squared norm”, implement or outline “Coding lab: Inner Products, Cauchy–Schwarz and Angles”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Real and complex inner products, Cauchy–Schwarz, norm families and duality, Gram–Schmidt and QR, orthogonal projections and least squares, the pseudoinverse, orthogonal complements, the fundamental theorem of linear algebra and distance formulas.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Expansion of the squared norm” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Inner Products, Cauchy–Schwarz and Angles” and run the checks: Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Inner Products, Cauchy–Schwarz and Angles”: For complex spaces, $\\langle u,v\\rangle$ is not symmetric: $\\langle v,u\\rangle = \\overline{\\langle u,v\\rangle}$, so order matters. Also $\\langle u,v\\rangle = 0$ requires testing the Hermitian inner product, not the bilinear dot product of real and imaginary parts separately.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Inner Products, Norms, Geometry & Orthogonality to “Expansion of the squared norm”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L5.2": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Inner products add angles, lengths and orthogonality to linear algebra. Cauchy–Schwarz controls correlation and cosine similarity, norms define the geometry of regularisation, Gram–Schmidt and QR construct coordinates, and projections are the geometric content behind least squares and attention scores. For “Norms, Unit Balls and Equivalence in Finite Dimensions”, anchor every manipulation in the display labelled “Three standard norms on Rⁿ”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Verify the norm axioms and compute ℓ1, ℓ2 and ℓ∞ norms and distances. Describe unit balls of ℓp norms in the plane and compute dual norms. Prove norm equivalence inequalities with explicit constants in finite dimensions.",
                    "A compact orientation is this: Norms generalize length with different unit-ball shapes; in finite dimensions all norms are equivalent up to constants, and dual norms describe the largest possible linear measurement on the unit ball. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Whenever an optimisation problem or statistical estimator is introduced, ask which inner product and norm are being used. Check Cauchy–Schwarz equality cases, draw the projection residual, and distinguish Euclidean orthogonality from statistical uncorrelatedness; the geometry makes the algebra less error-prone. The danger with “Norms, Unit Balls and Equivalence in Finite Dimensions” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Prove an equivalence bound”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Norms, Unit Balls and Equivalence in Finite Dimensions”, labelled “Three standard norms on Rⁿ”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Three standard norms on Rⁿ”.",
                "steps": [
                    "Formal anchor: On $\\mathbb{R}^n$, for every $x$, $\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1 \\le \\sqrt{n}\\,\\|x\\|_2 \\le n\\,\\|x\\|_\\infty$. More generally, any two norms on a finite-dimensional space are equivalent. For $f(x) = a^T x$ on $(\\mathbb{R}^n, \\|\\cdot\\|_p)$ with $1/p + 1/q = 1$, the dual norm equals $\\|a\\|_q$.",
                    "Type the objects in “Three standard norms on Rⁿ” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Verify the norm axioms and compute ℓ1, ℓ2 and ℓ∞ norms and distances.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Norms, Unit Balls and Equivalence in Finite Dimensions” and verify Image uses matrix-vector multiplication on the scaled vector."
                ],
                "result": "A complete answer identifies all objects in “Three standard norms on Rⁿ”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Norms, Unit Balls and Equivalence in Finite Dimensions”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Norms, Unit Balls and Equivalence in Finite Dimensions” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, general norms, ℓ1/ℓ2/ℓp/ℓ∞ norms, distances, unit balls, dual norms and the equivalence of all norms on finite-dimensional spaces determines how pipelines behave at scale. Norms generalize length with different unit-ball shapes; in finite dimensions all norms are equivalent up to constants, and dual norms describe the largest possible linear measurement on the unit ball.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Three standard norms on Rⁿ”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Three standard norms on Rⁿ”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, general norms, ℓ1/ℓ2/ℓp/ℓ∞ norms, distances, unit balls, dual norms and the equivalence of all norms on finite-dimensional spaces determines how pipelines behave at scale. Norms generalize length with different unit-ball shapes; in finite dimensions all norms are equivalent up to constants, and dual norms describe the largest possible linear measurement on the unit ball.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Three standard norms on Rⁿ”. The lesson's worked example “Prove an equivalence bound” provides the canonical calculation: $\\|x\\|_1 = \\sum_{i=1}^n |x_i|\\cdot 1 \\le \\left(\\sum_i |x_i|^2\\right)^{1/2}\\left(\\sum_i 1^2\\right)^{1/2} = \\sqrt{n}\\,\\|x\\|_2$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Norms, Unit Balls and Equivalence in Finite Dimensions”: For $0 < p < 1$, the formula $\\|x\\|_p = (\\sum |x_i|^p)^{1/p}$ does not define a norm because the triangle inequality fails: with $p = 1/2$, $x = (1,0)$ and $y = (0,1)$ give $\\|x+y\\|_{1/2} = 4 > 1 + 1$. Absolute homogeneity alone is not enough. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Norms, Unit Balls and Equivalence in Finite Dimensions” to compute the diagnostic; check that Image uses matrix-vector multiplication on the scaled vector. Also verify: Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero."
                ],
                "result": "The worked diagnostic connects “Three standard norms on Rⁿ” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Three standard norms on Rⁿ” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Norms, Unit Balls and Equivalence in Finite Dimensions”: For $0 < p < 1$, the formula $\\|x\\|_p = (\\sum |x_i|^p)^{1/p}$ does not define a norm because the triangle inequality fails: with $p = 1/2$, $x = (1,0)$ and $y = (0,1)$ give $\\|x+y\\|_{1/2} = 4 > 1 + 1$. Absolute homogeneity alone is not enough.",
            "Skipping the type, domain or quantifier audit for “Norms, Unit Balls and Equivalence in Finite Dimensions”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Norms, Unit Balls and Equivalence in Finite Dimensions”: Image uses matrix-vector multiplication on the scaled vector."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Norms, Unit Balls and Equivalence in Finite Dimensions”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Three standard norms on Rⁿ”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Three standard norms on Rⁿ” asserts in “Norms, Unit Balls and Equivalence in Finite Dimensions”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: On $\\mathbb{R}^n$, for every $x$, $\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1 \\le \\sqrt{n}\\,\\|x\\|_2 \\le n\\,\\|x\\|_\\infty$. More generally, any two norms on a finite-dimensional space are equivalent. For $f(x) = a^T x$ on $(\\mathbb{R}^n, \\|\\cdot\\|_p)$ with $1/p + 1/q = 1$, the dual norm equals $\\|a\\|_q$.",
                                "Read the display “Three standard norms on Rⁿ” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Verify the norm axioms and compute ℓ1, ℓ2 and ℓ∞ norms and distances. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Three standard norms on Rⁿ” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Three standard norms on Rⁿ” in “Norms, Unit Balls and Equivalence in Finite Dimensions”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Three standard norms on Rⁿ”. Use the first objective as a checklist: Verify the norm axioms and compute ℓ1, ℓ2 and ℓ∞ norms and distances.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Norms, Unit Balls and Equivalence in Finite Dimensions”: For $0 < p < 1$, the formula $\\|x\\|_p = (\\sum |x_i|^p)^{1/p}$ does not define a norm because the triangle inequality fails: with $p = 1/2$, $x = (1,0)$ and $y = (0,1)$ give $\\|x+y\\|_{1/2} = 4 > 1 + 1$. Absolute homogeneity alone is not enough.",
                                "Repair the argument by restoring the missing hypothesis before applying “Three standard norms on Rⁿ”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Three standard norms on Rⁿ” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Norms, Unit Balls and Equivalence in Finite Dimensions” is not a single formula but a chain of precise implications: Verify the norm axioms and compute ℓ1, ℓ2 and ℓ∞ norms and distances.",
                                "Describe unit balls of ℓp norms in the plane and compute dual norms.",
                                "Norms generalize length with different unit-ball shapes; in finite dimensions all norms are equivalent up to constants, and dual norms describe the largest possible linear measurement on the unit ball.",
                                "Package the derivation as the display “Three standard norms on Rⁿ”, then verify that the final step matches the formal anchor: On $\\mathbb{R}^n$, for every $x$, $\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1 \\le \\sqrt{n}\\,\\|x\\|_2 \\le n\\,\\|x\\|_\\infty$. More generally, any two norms on a finite-dimensional space are equivalent. For $f(x) = a^T x$ on $(\\mathbb{R}^n, \\|\\cdot\\|_p)$ with $1/p + 1/q = 1$, the dual norm equals $\\|a\\|_q$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Three standard norms on Rⁿ” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Prove an equivalence bound” is correct by matching each of its transitions to “Three standard norms on Rⁿ”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Prove an equivalence bound” obtains: all $|x_i|$ are equal.",
                                "Each transition must respect the types and hypotheses in “Three standard norms on Rⁿ”. The subtle failure to test is: Watch the hidden hypothesis in “Norms, Unit Balls and Equivalence in Finite Dimensions”: For $0 < p < 1$, the formula $\\|x\\|_p = (\\sum |x_i|^p)^{1/p}$ does not define a norm because the triangle inequality fails: with $p = 1/2$, $x = (1,0)$ and $y = (0,1)$ give $\\|x+y\\|_{1/2} = 4 > 1 + 1$. Absolute homogeneity alone is not enough.",
                                "Implement or outline the diagnostic in “Coding lab: Norms, Unit Balls and Equivalence in Finite Dimensions”. Verify Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero."
                            ],
                            "result": "The audit matches every transition of “Prove an equivalence bound” to “Three standard norms on Rⁿ”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Norms, Unit Balls and Equivalence in Finite Dimensions” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Norms, Unit Balls and Equivalence in Finite Dimensions”: For $0 < p < 1$, the formula $\\|x\\|_p = (\\sum |x_i|^p)^{1/p}$ does not define a norm because the triangle inequality fails: with $p = 1/2$, $x = (1,0)$ and $y = (0,1)$ give $\\|x+y\\|_{1/2} = 4 > 1 + 1$. Absolute homogeneity alone is not enough.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Three standard norms on Rⁿ” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Three standard norms on Rⁿ” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Three standard norms on Rⁿ”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Prove an equivalence bound” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Prove an equivalence bound”, whose outcome is: all $|x_i|$ are equal.",
                                "Perturb a single input or parameter and read the predicted scaling from “Three standard norms on Rⁿ”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Image uses matrix-vector multiplication on the scaled vector."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Three standard norms on Rⁿ”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Norms, Unit Balls and Equivalence in Finite Dimensions” into a concrete modelling task. The lesson's connection is: “In modern machine learning, general norms, ℓ1/ℓ2/ℓp/ℓ∞ norms, distances, unit balls, dual norms and the equivalence of all norms on finite-dimensional spaces determines how pipelines behave at scale. Norms generalize length with different unit-ball shapes; in finite dimensions all norms are equivalent up to constants, and dual norms describe the largest possible linear measurement on the unit ball.” Specify the data or distribution, the quantity computed using “Three standard norms on Rⁿ”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, general norms, ℓ1/ℓ2/ℓp/ℓ∞ norms, distances, unit balls, dual norms and the equivalence of all norms on finite-dimensional spaces determines how pipelines behave at scale. Norms generalize length with different unit-ball shapes; in finite dimensions all norms are equivalent up to constants, and dual norms describe the largest possible linear measurement on the unit ball.",
                                "Map every component of the model to an object in “Three standard norms on Rⁿ”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Norms, Unit Balls and Equivalence in Finite Dimensions”. Validate it with: Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Norms, Unit Balls and Equivalence in Finite Dimensions”: For $0 < p < 1$, the formula $\\|x\\|_p = (\\sum |x_i|^p)^{1/p}$ does not define a norm because the triangle inequality fails: with $p = 1/2$, $x = (1,0)$ and $y = (0,1)$ give $\\|x+y\\|_{1/2} = 4 > 1 + 1$. Absolute homogeneity alone is not enough.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Three standard norms on Rⁿ”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Norms, Unit Balls and Equivalence in Finite Dimensions”. Choose one prerequisite idea from Inner Products, Norms, Geometry & Orthogonality, combine it explicitly with “Three standard norms on Rⁿ”, implement or outline “Coding lab: Norms, Unit Balls and Equivalence in Finite Dimensions”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Real and complex inner products, Cauchy–Schwarz, norm families and duality, Gram–Schmidt and QR, orthogonal projections and least squares, the pseudoinverse, orthogonal complements, the fundamental theorem of linear algebra and distance formulas.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Three standard norms on Rⁿ” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Norms, Unit Balls and Equivalence in Finite Dimensions” and run the checks: Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Norms, Unit Balls and Equivalence in Finite Dimensions”: For $0 < p < 1$, the formula $\\|x\\|_p = (\\sum |x_i|^p)^{1/p}$ does not define a norm because the triangle inequality fails: with $p = 1/2$, $x = (1,0)$ and $y = (0,1)$ give $\\|x+y\\|_{1/2} = 4 > 1 + 1$. Absolute homogeneity alone is not enough.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Inner Products, Norms, Geometry & Orthogonality to “Three standard norms on Rⁿ”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L5.3": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Inner products add angles, lengths and orthogonality to linear algebra. Cauchy–Schwarz controls correlation and cosine similarity, norms define the geometry of regularisation, Gram–Schmidt and QR construct coordinates, and projections are the geometric content behind least squares and attention scores. For “Orthogonal Bases, Gram–Schmidt and QR Decomposition”, anchor every manipulation in the display labelled “Gram–Schmidt step”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Apply Gram–Schmidt to construct an orthonormal basis from a linearly independent list. Compute a QR factorization and use it to express coordinates. Prove that orthogonal/unitary matrices preserve inner products, norms and volumes.",
                    "A compact orientation is this: Gram–Schmidt builds orthonormal bases by removing projections, QR packages the result, and orthogonal/unitary matrices act as inner-product-preserving isometries with determinant of modulus one. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Whenever an optimisation problem or statistical estimator is introduced, ask which inner product and norm are being used. Check Cauchy–Schwarz equality cases, draw the projection residual, and distinguish Euclidean orthogonality from statistical uncorrelatedness; the geometry makes the algebra less error-prone. The danger with “Orthogonal Bases, Gram–Schmidt and QR Decomposition” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Gram–Schmidt in R³”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Orthogonal Bases, Gram–Schmidt and QR Decomposition”, labelled “Gram–Schmidt step”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Gram–Schmidt step”.",
                "steps": [
                    "Formal anchor: A list $(q_1,\\dots,q_k)$ is orthonormal if $\\langle q_i,q_j\\rangle = \\delta_{ij}$. A square matrix $Q \\in \\mathbb{R}^{n \\times n}$ is orthogonal if $Q^T Q = I_n$ (equivalently $Q^{-1} = Q^T$). A complex matrix $U$ is unitary if $U^* U = I_n$, where $U^* = \\overline{U}^T$. A QR factorization writes $A = QR$ with $Q$ having orthonormal columns and $R$ upper triangular.",
                    "Type the objects in “Gram–Schmidt step” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Apply Gram–Schmidt to construct an orthonormal basis from a linearly independent list.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Orthogonal Bases, Gram–Schmidt and QR Decomposition” and verify Image uses matrix-vector multiplication on the scaled vector."
                ],
                "result": "A complete answer identifies all objects in “Gram–Schmidt step”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Orthogonal Bases, Gram–Schmidt and QR Decomposition”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Orthogonal Bases, Gram–Schmidt and QR Decomposition” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, orthogonal and orthonormal sets, Gram–Schmidt orthogonalization, QR factorization, and orthogonal/unitary matrices with their determinant and volume properties determines how pipelines behave at scale. Gram–Schmidt builds orthonormal bases by removing projections, QR packages the result, and orthogonal/unitary matrices act as inner-product-preserving isometries with determinant of modulus one.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Gram–Schmidt step”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Gram–Schmidt step”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, orthogonal and orthonormal sets, Gram–Schmidt orthogonalization, QR factorization, and orthogonal/unitary matrices with their determinant and volume properties determines how pipelines behave at scale. Gram–Schmidt builds orthonormal bases by removing projections, QR packages the result, and orthogonal/unitary matrices act as inner-product-preserving isometries with determinant of modulus one.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Gram–Schmidt step”. The lesson's worked example “Gram–Schmidt in R³” provides the canonical calculation: $q_1 = \\frac{1}{\\sqrt{3}}(1,1,1)$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Orthogonal Bases, Gram–Schmidt and QR Decomposition”: Gram–Schmidt fails on a linearly dependent list at the step where $u_k = 0$ (the vector lies in the span of the previous ones). Also an orthogonal matrix need not have determinant $+1$: a reflection has $\\det = -1$ and still preserves lengths and volumes, but reverses orientation. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Orthogonal Bases, Gram–Schmidt and QR Decomposition” to compute the diagnostic; check that Image uses matrix-vector multiplication on the scaled vector. Also verify: Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero."
                ],
                "result": "The worked diagnostic connects “Gram–Schmidt step” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Gram–Schmidt step” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Orthogonal Bases, Gram–Schmidt and QR Decomposition”: Gram–Schmidt fails on a linearly dependent list at the step where $u_k = 0$ (the vector lies in the span of the previous ones). Also an orthogonal matrix need not have determinant $+1$: a reflection has $\\det = -1$ and still preserves lengths and volumes, but reverses orientation.",
            "Skipping the type, domain or quantifier audit for “Orthogonal Bases, Gram–Schmidt and QR Decomposition”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Orthogonal Bases, Gram–Schmidt and QR Decomposition”: Image uses matrix-vector multiplication on the scaled vector."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Orthogonal Bases, Gram–Schmidt and QR Decomposition”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Gram–Schmidt step”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Gram–Schmidt step” asserts in “Orthogonal Bases, Gram–Schmidt and QR Decomposition”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: A list $(q_1,\\dots,q_k)$ is orthonormal if $\\langle q_i,q_j\\rangle = \\delta_{ij}$. A square matrix $Q \\in \\mathbb{R}^{n \\times n}$ is orthogonal if $Q^T Q = I_n$ (equivalently $Q^{-1} = Q^T$). A complex matrix $U$ is unitary if $U^* U = I_n$, where $U^* = \\overline{U}^T$. A QR factorization writes $A = QR$ with $Q$ having orthonormal columns and $R$ upper triangular.",
                                "Read the display “Gram–Schmidt step” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Apply Gram–Schmidt to construct an orthonormal basis from a linearly independent list. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Gram–Schmidt step” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Gram–Schmidt step” in “Orthogonal Bases, Gram–Schmidt and QR Decomposition”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Gram–Schmidt step”. Use the first objective as a checklist: Apply Gram–Schmidt to construct an orthonormal basis from a linearly independent list.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Orthogonal Bases, Gram–Schmidt and QR Decomposition”: Gram–Schmidt fails on a linearly dependent list at the step where $u_k = 0$ (the vector lies in the span of the previous ones). Also an orthogonal matrix need not have determinant $+1$: a reflection has $\\det = -1$ and still preserves lengths and volumes, but reverses orientation.",
                                "Repair the argument by restoring the missing hypothesis before applying “Gram–Schmidt step”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Gram–Schmidt step” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Orthogonal Bases, Gram–Schmidt and QR Decomposition” is not a single formula but a chain of precise implications: Apply Gram–Schmidt to construct an orthonormal basis from a linearly independent list.",
                                "Compute a QR factorization and use it to express coordinates.",
                                "Gram–Schmidt builds orthonormal bases by removing projections, QR packages the result, and orthogonal/unitary matrices act as inner-product-preserving isometries with determinant of modulus one.",
                                "Package the derivation as the display “Gram–Schmidt step”, then verify that the final step matches the formal anchor: A list $(q_1,\\dots,q_k)$ is orthonormal if $\\langle q_i,q_j\\rangle = \\delta_{ij}$. A square matrix $Q \\in \\mathbb{R}^{n \\times n}$ is orthogonal if $Q^T Q = I_n$ (equivalently $Q^{-1} = Q^T$). A complex matrix $U$ is unitary if $U^* U = I_n$, where $U^* = \\overline{U}^T$. A QR factorization writes $A = QR$ with $Q$ having orthonormal columns and $R$ upper triangular."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Gram–Schmidt step” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Gram–Schmidt in R³” is correct by matching each of its transitions to “Gram–Schmidt step”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Gram–Schmidt in R³” obtains: Direct inner products confirm all three are unit and mutually orthogonal.",
                                "Each transition must respect the types and hypotheses in “Gram–Schmidt step”. The subtle failure to test is: Watch the hidden hypothesis in “Orthogonal Bases, Gram–Schmidt and QR Decomposition”: Gram–Schmidt fails on a linearly dependent list at the step where $u_k = 0$ (the vector lies in the span of the previous ones). Also an orthogonal matrix need not have determinant $+1$: a reflection has $\\det = -1$ and still preserves lengths and volumes, but reverses orientation.",
                                "Implement or outline the diagnostic in “Coding lab: Orthogonal Bases, Gram–Schmidt and QR Decomposition”. Verify Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero."
                            ],
                            "result": "The audit matches every transition of “Gram–Schmidt in R³” to “Gram–Schmidt step”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Orthogonal Bases, Gram–Schmidt and QR Decomposition” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Orthogonal Bases, Gram–Schmidt and QR Decomposition”: Gram–Schmidt fails on a linearly dependent list at the step where $u_k = 0$ (the vector lies in the span of the previous ones). Also an orthogonal matrix need not have determinant $+1$: a reflection has $\\det = -1$ and still preserves lengths and volumes, but reverses orientation.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Gram–Schmidt step” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Gram–Schmidt step” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Gram–Schmidt step”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Gram–Schmidt in R³” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Gram–Schmidt in R³”, whose outcome is: Direct inner products confirm all three are unit and mutually orthogonal.",
                                "Perturb a single input or parameter and read the predicted scaling from “Gram–Schmidt step”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Image uses matrix-vector multiplication on the scaled vector."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Gram–Schmidt step”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Orthogonal Bases, Gram–Schmidt and QR Decomposition” into a concrete modelling task. The lesson's connection is: “In modern machine learning, orthogonal and orthonormal sets, Gram–Schmidt orthogonalization, QR factorization, and orthogonal/unitary matrices with their determinant and volume properties determines how pipelines behave at scale. Gram–Schmidt builds orthonormal bases by removing projections, QR packages the result, and orthogonal/unitary matrices act as inner-product-preserving isometries with determinant of modulus one.” Specify the data or distribution, the quantity computed using “Gram–Schmidt step”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, orthogonal and orthonormal sets, Gram–Schmidt orthogonalization, QR factorization, and orthogonal/unitary matrices with their determinant and volume properties determines how pipelines behave at scale. Gram–Schmidt builds orthonormal bases by removing projections, QR packages the result, and orthogonal/unitary matrices act as inner-product-preserving isometries with determinant of modulus one.",
                                "Map every component of the model to an object in “Gram–Schmidt step”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Orthogonal Bases, Gram–Schmidt and QR Decomposition”. Validate it with: Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Orthogonal Bases, Gram–Schmidt and QR Decomposition”: Gram–Schmidt fails on a linearly dependent list at the step where $u_k = 0$ (the vector lies in the span of the previous ones). Also an orthogonal matrix need not have determinant $+1$: a reflection has $\\det = -1$ and still preserves lengths and volumes, but reverses orientation.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Gram–Schmidt step”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Orthogonal Bases, Gram–Schmidt and QR Decomposition”. Choose one prerequisite idea from Inner Products, Norms, Geometry & Orthogonality, combine it explicitly with “Gram–Schmidt step”, implement or outline “Coding lab: Orthogonal Bases, Gram–Schmidt and QR Decomposition”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Real and complex inner products, Cauchy–Schwarz, norm families and duality, Gram–Schmidt and QR, orthogonal projections and least squares, the pseudoinverse, orthogonal complements, the fundamental theorem of linear algebra and distance formulas.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Gram–Schmidt step” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Orthogonal Bases, Gram–Schmidt and QR Decomposition” and run the checks: Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Orthogonal Bases, Gram–Schmidt and QR Decomposition”: Gram–Schmidt fails on a linearly dependent list at the step where $u_k = 0$ (the vector lies in the span of the previous ones). Also an orthogonal matrix need not have determinant $+1$: a reflection has $\\det = -1$ and still preserves lengths and volumes, but reverses orientation.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Inner Products, Norms, Geometry & Orthogonality to “Gram–Schmidt step”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L5.4": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Inner products add angles, lengths and orthogonality to linear algebra. Cauchy–Schwarz controls correlation and cosine similarity, norms define the geometry of regularisation, Gram–Schmidt and QR construct coordinates, and projections are the geometric content behind least squares and attention scores. For “Orthogonal Projections, Least Squares and the Pseudoinverse”, anchor every manipulation in the display labelled “Least squares via thin QR”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Compute the orthogonal projection onto a subspace using an orthonormal basis or normal equations. Derive and solve least-squares problems via the normal equations and QR factorization. Explain the pseudoinverse and the minimum-norm least-squares solution.",
                    "A compact orientation is this: Orthogonal projection gives the closest point in a subspace; least squares is projection onto a column space, solved by normal equations or QR, with the pseudoinverse providing the canonical solution map. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Whenever an optimisation problem or statistical estimator is introduced, ask which inner product and norm are being used. Check Cauchy–Schwarz equality cases, draw the projection residual, and distinguish Euclidean orthogonality from statistical uncorrelatedness; the geometry makes the algebra less error-prone. The danger with “Orthogonal Projections, Least Squares and the Pseudoinverse” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Projection onto a line”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Orthogonal Projections, Least Squares and the Pseudoinverse”, labelled “Least squares via thin QR”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Least squares via thin QR”.",
                "steps": [
                    "Formal anchor: For a subspace $W \\subseteq V$, the orthogonal projection $P_W : V \\to W$ sends $v$ to the unique $w \\in W$ such that $v - w \\perp W$. When $W = \\operatorname{col}(A)$ and $A$ has full column rank, the least-squares solution of $Ax \\approx b$ is the minimizer $\\hat{x}$ of $\\|Ax - b\\|_2^2$, characterized by $A^T(b - A\\hat{x}) = 0$.",
                    "Type the objects in “Least squares via thin QR” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Compute the orthogonal projection onto a subspace using an orthonormal basis or normal equations.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Orthogonal Projections, Least Squares and the Pseudoinverse” and verify Image uses matrix-vector multiplication on the scaled vector."
                ],
                "result": "A complete answer identifies all objects in “Least squares via thin QR”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Orthogonal Projections, Least Squares and the Pseudoinverse”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Orthogonal Projections, Least Squares and the Pseudoinverse” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, orthogonal projections onto subspaces, best-approximation theorem, normal equations, QR-based least squares and the Moore–Penrose pseudoinverse determines how pipelines behave at scale. Orthogonal projection gives the closest point in a subspace; least squares is projection onto a column space, solved by normal equations or QR, with the pseudoinverse providing the canonical solution map.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Least squares via thin QR”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Least squares via thin QR”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, orthogonal projections onto subspaces, best-approximation theorem, normal equations, QR-based least squares and the Moore–Penrose pseudoinverse determines how pipelines behave at scale. Orthogonal projection gives the closest point in a subspace; least squares is projection onto a column space, solved by normal equations or QR, with the pseudoinverse providing the canonical solution map.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Least squares via thin QR”. The lesson's worked example “Projection onto a line” provides the canonical calculation: $q = \\frac{1}{\\sqrt{2}}(1,1)$ and $\\langle v,q\\rangle = \\sqrt{2}$, so $P_W v = (1,1)$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Orthogonal Projections, Least Squares and the Pseudoinverse”: Do not form $A^{-1}b$ for an overdetermined system — $A$ is not square, and the normal equations solve $A^T A x = A^T b$ instead. If the columns of $A$ are linearly dependent, $A^T A$ is singular and the least-squares minimizer is not unique; extra criteria such as minimum norm or ridge regularization are needed. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Orthogonal Projections, Least Squares and the Pseudoinverse” to compute the diagnostic; check that Image uses matrix-vector multiplication on the scaled vector. Also verify: Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero."
                ],
                "result": "The worked diagnostic connects “Least squares via thin QR” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Least squares via thin QR” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Orthogonal Projections, Least Squares and the Pseudoinverse”: Do not form $A^{-1}b$ for an overdetermined system — $A$ is not square, and the normal equations solve $A^T A x = A^T b$ instead. If the columns of $A$ are linearly dependent, $A^T A$ is singular and the least-squares minimizer is not unique; extra criteria such as minimum norm or ridge regularization are needed.",
            "Skipping the type, domain or quantifier audit for “Orthogonal Projections, Least Squares and the Pseudoinverse”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Orthogonal Projections, Least Squares and the Pseudoinverse”: Image uses matrix-vector multiplication on the scaled vector."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Orthogonal Projections, Least Squares and the Pseudoinverse”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Least squares via thin QR”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Least squares via thin QR” asserts in “Orthogonal Projections, Least Squares and the Pseudoinverse”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For a subspace $W \\subseteq V$, the orthogonal projection $P_W : V \\to W$ sends $v$ to the unique $w \\in W$ such that $v - w \\perp W$. When $W = \\operatorname{col}(A)$ and $A$ has full column rank, the least-squares solution of $Ax \\approx b$ is the minimizer $\\hat{x}$ of $\\|Ax - b\\|_2^2$, characterized by $A^T(b - A\\hat{x}) = 0$.",
                                "Read the display “Least squares via thin QR” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Compute the orthogonal projection onto a subspace using an orthonormal basis or normal equations. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Least squares via thin QR” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Least squares via thin QR” in “Orthogonal Projections, Least Squares and the Pseudoinverse”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Least squares via thin QR”. Use the first objective as a checklist: Compute the orthogonal projection onto a subspace using an orthonormal basis or normal equations.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Orthogonal Projections, Least Squares and the Pseudoinverse”: Do not form $A^{-1}b$ for an overdetermined system — $A$ is not square, and the normal equations solve $A^T A x = A^T b$ instead. If the columns of $A$ are linearly dependent, $A^T A$ is singular and the least-squares minimizer is not unique; extra criteria such as minimum norm or ridge regularization are needed.",
                                "Repair the argument by restoring the missing hypothesis before applying “Least squares via thin QR”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Least squares via thin QR” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Orthogonal Projections, Least Squares and the Pseudoinverse” is not a single formula but a chain of precise implications: Compute the orthogonal projection onto a subspace using an orthonormal basis or normal equations.",
                                "Derive and solve least-squares problems via the normal equations and QR factorization.",
                                "Orthogonal projection gives the closest point in a subspace; least squares is projection onto a column space, solved by normal equations or QR, with the pseudoinverse providing the canonical solution map.",
                                "Package the derivation as the display “Least squares via thin QR”, then verify that the final step matches the formal anchor: For a subspace $W \\subseteq V$, the orthogonal projection $P_W : V \\to W$ sends $v$ to the unique $w \\in W$ such that $v - w \\perp W$. When $W = \\operatorname{col}(A)$ and $A$ has full column rank, the least-squares solution of $Ax \\approx b$ is the minimizer $\\hat{x}$ of $\\|Ax - b\\|_2^2$, characterized by $A^T(b - A\\hat{x}) = 0$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Least squares via thin QR” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Projection onto a line” is correct by matching each of its transitions to “Least squares via thin QR”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Projection onto a line” obtains: The projection matrix is $P_W = qq^T = \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$, and $P_W^2 = P_W$.",
                                "Each transition must respect the types and hypotheses in “Least squares via thin QR”. The subtle failure to test is: Watch the hidden hypothesis in “Orthogonal Projections, Least Squares and the Pseudoinverse”: Do not form $A^{-1}b$ for an overdetermined system — $A$ is not square, and the normal equations solve $A^T A x = A^T b$ instead. If the columns of $A$ are linearly dependent, $A^T A$ is singular and the least-squares minimizer is not unique; extra criteria such as minimum norm or ridge regularization are needed.",
                                "Implement or outline the diagnostic in “Coding lab: Orthogonal Projections, Least Squares and the Pseudoinverse”. Verify Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero."
                            ],
                            "result": "The audit matches every transition of “Projection onto a line” to “Least squares via thin QR”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Orthogonal Projections, Least Squares and the Pseudoinverse” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Orthogonal Projections, Least Squares and the Pseudoinverse”: Do not form $A^{-1}b$ for an overdetermined system — $A$ is not square, and the normal equations solve $A^T A x = A^T b$ instead. If the columns of $A$ are linearly dependent, $A^T A$ is singular and the least-squares minimizer is not unique; extra criteria such as minimum norm or ridge regularization are needed.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Least squares via thin QR” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Least squares via thin QR” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Least squares via thin QR”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Projection onto a line” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Projection onto a line”, whose outcome is: The projection matrix is $P_W = qq^T = \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$, and $P_W^2 = P_W$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Least squares via thin QR”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Image uses matrix-vector multiplication on the scaled vector."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Least squares via thin QR”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Orthogonal Projections, Least Squares and the Pseudoinverse” into a concrete modelling task. The lesson's connection is: “In modern machine learning, orthogonal projections onto subspaces, best-approximation theorem, normal equations, QR-based least squares and the Moore–Penrose pseudoinverse determines how pipelines behave at scale. Orthogonal projection gives the closest point in a subspace; least squares is projection onto a column space, solved by normal equations or QR, with the pseudoinverse providing the canonical solution map.” Specify the data or distribution, the quantity computed using “Least squares via thin QR”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, orthogonal projections onto subspaces, best-approximation theorem, normal equations, QR-based least squares and the Moore–Penrose pseudoinverse determines how pipelines behave at scale. Orthogonal projection gives the closest point in a subspace; least squares is projection onto a column space, solved by normal equations or QR, with the pseudoinverse providing the canonical solution map.",
                                "Map every component of the model to an object in “Least squares via thin QR”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Orthogonal Projections, Least Squares and the Pseudoinverse”. Validate it with: Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Orthogonal Projections, Least Squares and the Pseudoinverse”: Do not form $A^{-1}b$ for an overdetermined system — $A$ is not square, and the normal equations solve $A^T A x = A^T b$ instead. If the columns of $A$ are linearly dependent, $A^T A$ is singular and the least-squares minimizer is not unique; extra criteria such as minimum norm or ridge regularization are needed.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Least squares via thin QR”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Orthogonal Projections, Least Squares and the Pseudoinverse”. Choose one prerequisite idea from Inner Products, Norms, Geometry & Orthogonality, combine it explicitly with “Least squares via thin QR”, implement or outline “Coding lab: Orthogonal Projections, Least Squares and the Pseudoinverse”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Real and complex inner products, Cauchy–Schwarz, norm families and duality, Gram–Schmidt and QR, orthogonal projections and least squares, the pseudoinverse, orthogonal complements, the fundamental theorem of linear algebra and distance formulas.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Least squares via thin QR” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Orthogonal Projections, Least Squares and the Pseudoinverse” and run the checks: Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Orthogonal Projections, Least Squares and the Pseudoinverse”: Do not form $A^{-1}b$ for an overdetermined system — $A$ is not square, and the normal equations solve $A^T A x = A^T b$ instead. If the columns of $A$ are linearly dependent, $A^T A$ is singular and the least-squares minimizer is not unique; extra criteria such as minimum norm or ridge regularization are needed.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Inner Products, Norms, Geometry & Orthogonality to “Least squares via thin QR”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L5.5": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Inner products add angles, lengths and orthogonality to linear algebra. Cauchy–Schwarz controls correlation and cosine similarity, norms define the geometry of regularisation, Gram–Schmidt and QR construct coordinates, and projections are the geometric content behind least squares and attention scores. For “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”, anchor every manipulation in the display labelled “Distance to a subspace with orthonormal basis q₁, …, qₖ”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Compute orthogonal complements and decompose a space as a direct sum with its complement. State and use the fundamental theorem of linear algebra for row, column, kernel and left-kernel spaces. Compute distances from vectors to subspaces and hyperplanes.",
                    "A compact orientation is this: Orthogonal complements split every finite-dimensional inner product space and organize the four matrix subspaces; distances to subspaces and hyperplanes follow from projecting onto the complement. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Whenever an optimisation problem or statistical estimator is introduced, ask which inner product and norm are being used. Check Cauchy–Schwarz equality cases, draw the projection residual, and distinguish Euclidean orthogonality from statistical uncorrelatedness; the geometry makes the algebra less error-prone. The danger with “Orthogonal Complements and the Fundamental Theorem of Linear Algebra” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Orthogonal complement in R³”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”, labelled “Distance to a subspace with orthonormal basis q₁, …, qₖ”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Distance to a subspace with orthonormal basis q₁, …, qₖ”.",
                "steps": [
                    "Formal anchor: For a subspace $W$ of an inner product space $V$, the orthogonal complement is $W^\\perp = \\{v \\in V : \\langle v,w\\rangle = 0 \\text{ for all } w \\in W\\}$. The distance from $v$ to $W$ is $\\operatorname{dist}(v,W) = \\inf_{w \\in W} \\|v - w\\| = \\|v - P_W v\\|$.",
                    "Type the objects in “Distance to a subspace with orthonormal basis q₁, …, qₖ” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Compute orthogonal complements and decompose a space as a direct sum with its complement.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Orthogonal Complements and the Fundamental Theorem of Linear Algebra” and verify Image uses matrix-vector multiplication on the scaled vector."
                ],
                "result": "A complete answer identifies all objects in “Distance to a subspace with orthonormal basis q₁, …, qₖ”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Orthogonal Complements and the Fundamental Theorem of Linear Algebra”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Orthogonal Complements and the Fundamental Theorem of Linear Algebra” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, orthogonal complements, dimension counting, the four fundamental subspaces of a matrix, and the distance from a vector to a subspace determines how pipelines behave at scale. Orthogonal complements split every finite-dimensional inner product space and organize the four matrix subspaces; distances to subspaces and hyperplanes follow from projecting onto the complement.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Distance to a subspace with orthonormal basis q₁, …, qₖ”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Distance to a subspace with orthonormal basis q₁, …, qₖ”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, orthogonal complements, dimension counting, the four fundamental subspaces of a matrix, and the distance from a vector to a subspace determines how pipelines behave at scale. Orthogonal complements split every finite-dimensional inner product space and organize the four matrix subspaces; distances to subspaces and hyperplanes follow from projecting onto the complement.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Distance to a subspace with orthonormal basis q₁, …, qₖ”. The lesson's worked example “Orthogonal complement in R³” provides the canonical calculation: From $x - y = 0$ we have $y = x$; then $x + x + z = 0$ gives $z = -2x$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”: For a subspace $W$, the orthogonal complement of $\\operatorname{span}\\{a\\}$ is a hyperplane (dimension $n-1$), while the complement of a hyperplane is a line. Keep track of which space lives in $\\mathbb{R}^n$ and which in $\\mathbb{R}^m$ when working with $A$: $\\ker A$ lives in the domain, $\\ker A^T$ in the codomain. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Orthogonal Complements and the Fundamental Theorem of Linear Algebra” to compute the diagnostic; check that Image uses matrix-vector multiplication on the scaled vector. Also verify: Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero."
                ],
                "result": "The worked diagnostic connects “Distance to a subspace with orthonormal basis q₁, …, qₖ” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Distance to a subspace with orthonormal basis q₁, …, qₖ” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”: For a subspace $W$, the orthogonal complement of $\\operatorname{span}\\{a\\}$ is a hyperplane (dimension $n-1$), while the complement of a hyperplane is a line. Keep track of which space lives in $\\mathbb{R}^n$ and which in $\\mathbb{R}^m$ when working with $A$: $\\ker A$ lives in the domain, $\\ker A^T$ in the codomain.",
            "Skipping the type, domain or quantifier audit for “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Orthogonal Complements and the Fundamental Theorem of Linear Algebra”: Image uses matrix-vector multiplication on the scaled vector."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Distance to a subspace with orthonormal basis q₁, …, qₖ”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Distance to a subspace with orthonormal basis q₁, …, qₖ” asserts in “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For a subspace $W$ of an inner product space $V$, the orthogonal complement is $W^\\perp = \\{v \\in V : \\langle v,w\\rangle = 0 \\text{ for all } w \\in W\\}$. The distance from $v$ to $W$ is $\\operatorname{dist}(v,W) = \\inf_{w \\in W} \\|v - w\\| = \\|v - P_W v\\|$.",
                                "Read the display “Distance to a subspace with orthonormal basis q₁, …, qₖ” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Compute orthogonal complements and decompose a space as a direct sum with its complement. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Distance to a subspace with orthonormal basis q₁, …, qₖ” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Distance to a subspace with orthonormal basis q₁, …, qₖ” in “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Distance to a subspace with orthonormal basis q₁, …, qₖ”. Use the first objective as a checklist: Compute orthogonal complements and decompose a space as a direct sum with its complement.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”: For a subspace $W$, the orthogonal complement of $\\operatorname{span}\\{a\\}$ is a hyperplane (dimension $n-1$), while the complement of a hyperplane is a line. Keep track of which space lives in $\\mathbb{R}^n$ and which in $\\mathbb{R}^m$ when working with $A$: $\\ker A$ lives in the domain, $\\ker A^T$ in the codomain.",
                                "Repair the argument by restoring the missing hypothesis before applying “Distance to a subspace with orthonormal basis q₁, …, qₖ”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Distance to a subspace with orthonormal basis q₁, …, qₖ” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Orthogonal Complements and the Fundamental Theorem of Linear Algebra” is not a single formula but a chain of precise implications: Compute orthogonal complements and decompose a space as a direct sum with its complement.",
                                "State and use the fundamental theorem of linear algebra for row, column, kernel and left-kernel spaces.",
                                "Orthogonal complements split every finite-dimensional inner product space and organize the four matrix subspaces; distances to subspaces and hyperplanes follow from projecting onto the complement.",
                                "Package the derivation as the display “Distance to a subspace with orthonormal basis q₁, …, qₖ”, then verify that the final step matches the formal anchor: For a subspace $W$ of an inner product space $V$, the orthogonal complement is $W^\\perp = \\{v \\in V : \\langle v,w\\rangle = 0 \\text{ for all } w \\in W\\}$. The distance from $v$ to $W$ is $\\operatorname{dist}(v,W) = \\inf_{w \\in W} \\|v - w\\| = \\|v - P_W v\\|$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Distance to a subspace with orthonormal basis q₁, …, qₖ” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Orthogonal complement in R³” is correct by matching each of its transitions to “Distance to a subspace with orthonormal basis q₁, …, qₖ”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Orthogonal complement in R³” obtains: Since the two generators of $W$ are not scalar multiples, $\\dim W = 2$, and $2 + 1 = 3 = \\dim\\mathbb{R}^3$.",
                                "Each transition must respect the types and hypotheses in “Distance to a subspace with orthonormal basis q₁, …, qₖ”. The subtle failure to test is: Watch the hidden hypothesis in “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”: For a subspace $W$, the orthogonal complement of $\\operatorname{span}\\{a\\}$ is a hyperplane (dimension $n-1$), while the complement of a hyperplane is a line. Keep track of which space lives in $\\mathbb{R}^n$ and which in $\\mathbb{R}^m$ when working with $A$: $\\ker A$ lives in the domain, $\\ker A^T$ in the codomain.",
                                "Implement or outline the diagnostic in “Coding lab: Orthogonal Complements and the Fundamental Theorem of Linear Algebra”. Verify Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero."
                            ],
                            "result": "The audit matches every transition of “Orthogonal complement in R³” to “Distance to a subspace with orthonormal basis q₁, …, qₖ”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Orthogonal Complements and the Fundamental Theorem of Linear Algebra” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”: For a subspace $W$, the orthogonal complement of $\\operatorname{span}\\{a\\}$ is a hyperplane (dimension $n-1$), while the complement of a hyperplane is a line. Keep track of which space lives in $\\mathbb{R}^n$ and which in $\\mathbb{R}^m$ when working with $A$: $\\ker A$ lives in the domain, $\\ker A^T$ in the codomain.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Distance to a subspace with orthonormal basis q₁, …, qₖ” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Distance to a subspace with orthonormal basis q₁, …, qₖ” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Distance to a subspace with orthonormal basis q₁, …, qₖ”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Orthogonal complement in R³” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Orthogonal complement in R³”, whose outcome is: Since the two generators of $W$ are not scalar multiples, $\\dim W = 2$, and $2 + 1 = 3 = \\dim\\mathbb{R}^3$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Distance to a subspace with orthonormal basis q₁, …, qₖ”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Image uses matrix-vector multiplication on the scaled vector."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Distance to a subspace with orthonormal basis q₁, …, qₖ”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Orthogonal Complements and the Fundamental Theorem of Linear Algebra” into a concrete modelling task. The lesson's connection is: “In modern machine learning, orthogonal complements, dimension counting, the four fundamental subspaces of a matrix, and the distance from a vector to a subspace determines how pipelines behave at scale. Orthogonal complements split every finite-dimensional inner product space and organize the four matrix subspaces; distances to subspaces and hyperplanes follow from projecting onto the complement.” Specify the data or distribution, the quantity computed using “Distance to a subspace with orthonormal basis q₁, …, qₖ”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, orthogonal complements, dimension counting, the four fundamental subspaces of a matrix, and the distance from a vector to a subspace determines how pipelines behave at scale. Orthogonal complements split every finite-dimensional inner product space and organize the four matrix subspaces; distances to subspaces and hyperplanes follow from projecting onto the complement.",
                                "Map every component of the model to an object in “Distance to a subspace with orthonormal basis q₁, …, qₖ”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Orthogonal Complements and the Fundamental Theorem of Linear Algebra”. Validate it with: Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”: For a subspace $W$, the orthogonal complement of $\\operatorname{span}\\{a\\}$ is a hyperplane (dimension $n-1$), while the complement of a hyperplane is a line. Keep track of which space lives in $\\mathbb{R}^n$ and which in $\\mathbb{R}^m$ when working with $A$: $\\ker A$ lives in the domain, $\\ker A^T$ in the codomain.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Distance to a subspace with orthonormal basis q₁, …, qₖ”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”. Choose one prerequisite idea from Inner Products, Norms, Geometry & Orthogonality, combine it explicitly with “Distance to a subspace with orthonormal basis q₁, …, qₖ”, implement or outline “Coding lab: Orthogonal Complements and the Fundamental Theorem of Linear Algebra”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Real and complex inner products, Cauchy–Schwarz, norm families and duality, Gram–Schmidt and QR, orthogonal projections and least squares, the pseudoinverse, orthogonal complements, the fundamental theorem of linear algebra and distance formulas.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Distance to a subspace with orthonormal basis q₁, …, qₖ” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Orthogonal Complements and the Fundamental Theorem of Linear Algebra” and run the checks: Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Orthogonal Complements and the Fundamental Theorem of Linear Algebra”: For a subspace $W$, the orthogonal complement of $\\operatorname{span}\\{a\\}$ is a hyperplane (dimension $n-1$), while the complement of a hyperplane is a line. Keep track of which space lives in $\\mathbb{R}^n$ and which in $\\mathbb{R}^m$ when working with $A$: $\\ker A$ lives in the domain, $\\ker A^T$ in the codomain.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Inner Products, Norms, Geometry & Orthogonality to “Distance to a subspace with orthonormal basis q₁, …, qₖ”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "C5": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Inner products add angles, lengths and orthogonality to linear algebra. Cauchy–Schwarz controls correlation and cosine similarity, norms define the geometry of regularisation, Gram–Schmidt and QR construct coordinates, and projections are the geometric content behind least squares and attention scores. For “Checkpoint: Inner Products, Norms & Orthogonality”, anchor every manipulation in the display labelled “Cauchy–Schwarz”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Prove Cauchy–Schwarz and standard norm-bound inequalities with correct equality cases. Compute QR factorizations and solve least-squares problems by hand. Derive ridge-like regularized solutions and analyze ℓ1/ℓ2 norm geometry in regularization exercises.",
                    "A compact orientation is this: You can prove and apply inner-product inequalities, orthogonalize and factor matrices, solve and verify least-squares and ridge problems, and explain how norm geometry controls sparsity and shrinkage. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Whenever an optimisation problem or statistical estimator is introduced, ask which inner product and norm are being used. Check Cauchy–Schwarz equality cases, draw the projection residual, and distinguish Euclidean orthogonality from statistical uncorrelatedness; the geometry makes the algebra less error-prone. The danger with “Checkpoint: Inner Products, Norms & Orthogonality” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Proof: triangle inequality from Cauchy–Schwarz”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Checkpoint: Inner Products, Norms & Orthogonality”, labelled “Cauchy–Schwarz”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Cauchy–Schwarz”.",
                "steps": [
                    "Formal anchor: The central mechanism of “Checkpoint: Inner Products, Norms & Orthogonality” is not a single formula but a chain of precise implications: Prove Cauchy–Schwarz and standard norm-bound inequalities with correct equality cases.",
                    "Type the objects in “Cauchy–Schwarz” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Prove Cauchy–Schwarz and standard norm-bound inequalities with correct equality cases.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Checkpoint: Inner Products, Norms & Orthogonality” and verify Image uses matrix-vector multiplication on the scaled vector."
                ],
                "result": "A complete answer identifies all objects in “Cauchy–Schwarz”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Checkpoint: Inner Products, Norms & Orthogonality”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Checkpoint: Inner Products, Norms & Orthogonality” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, mixed review of inner products, norm bounds, Gram–Schmidt/QR, projections, least squares, orthogonal complements and ridge regularization geometry determines how pipelines behave at scale. You can prove and apply inner-product inequalities, orthogonalize and factor matrices, solve and verify least-squares and ridge problems, and explain how norm geometry controls sparsity and shrinkage.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Cauchy–Schwarz”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Cauchy–Schwarz”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, mixed review of inner products, norm bounds, Gram–Schmidt/QR, projections, least squares, orthogonal complements and ridge regularization geometry determines how pipelines behave at scale. You can prove and apply inner-product inequalities, orthogonalize and factor matrices, solve and verify least-squares and ridge problems, and explain how norm geometry controls sparsity and shrinkage.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Cauchy–Schwarz”. The lesson's worked example “Proof: triangle inequality from Cauchy–Schwarz” provides the canonical calculation: Expanding and applying $\\langle u,v\\rangle \\le \\|u\\|\\|v\\|$ gives $\\|u+v\\|^2 \\le (\\|u\\|+\\|v\\|)^2$; taking square roots yields the triangle inequality.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Checkpoint: Inner Products, Norms & Orthogonality”: Normal equations can square the condition number of $A$; in practice QR or SVD is preferred numerically. Also the ridge matrix $A^T A + \\lambda I$ is invertible for $\\lambda > 0$ even without full column rank, but then the unregularized least-squares problem has infinitely many minimizers. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Checkpoint: Inner Products, Norms & Orthogonality” to compute the diagnostic; check that Image uses matrix-vector multiplication on the scaled vector. Also verify: Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero."
                ],
                "result": "The worked diagnostic connects “Cauchy–Schwarz” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Cauchy–Schwarz” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Checkpoint: Inner Products, Norms & Orthogonality”: Normal equations can square the condition number of $A$; in practice QR or SVD is preferred numerically. Also the ridge matrix $A^T A + \\lambda I$ is invertible for $\\lambda > 0$ even without full column rank, but then the unregularized least-squares problem has infinitely many minimizers.",
            "Skipping the type, domain or quantifier audit for “Checkpoint: Inner Products, Norms & Orthogonality”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Checkpoint: Inner Products, Norms & Orthogonality”: Image uses matrix-vector multiplication on the scaled vector."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Checkpoint: Inner Products, Norms & Orthogonality”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Cauchy–Schwarz”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Cauchy–Schwarz” asserts in “Checkpoint: Inner Products, Norms & Orthogonality”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Checkpoint: Inner Products, Norms & Orthogonality” is not a single formula but a chain of precise implications: Prove Cauchy–Schwarz and standard norm-bound inequalities with correct equality cases.",
                                "Read the display “Cauchy–Schwarz” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Prove Cauchy–Schwarz and standard norm-bound inequalities with correct equality cases. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Cauchy–Schwarz” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Cauchy–Schwarz” in “Checkpoint: Inner Products, Norms & Orthogonality”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Cauchy–Schwarz”. Use the first objective as a checklist: Prove Cauchy–Schwarz and standard norm-bound inequalities with correct equality cases.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Checkpoint: Inner Products, Norms & Orthogonality”: Normal equations can square the condition number of $A$; in practice QR or SVD is preferred numerically. Also the ridge matrix $A^T A + \\lambda I$ is invertible for $\\lambda > 0$ even without full column rank, but then the unregularized least-squares problem has infinitely many minimizers.",
                                "Repair the argument by restoring the missing hypothesis before applying “Cauchy–Schwarz”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Cauchy–Schwarz” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Checkpoint: Inner Products, Norms & Orthogonality” is not a single formula but a chain of precise implications: Prove Cauchy–Schwarz and standard norm-bound inequalities with correct equality cases.",
                                "Compute QR factorizations and solve least-squares problems by hand.",
                                "You can prove and apply inner-product inequalities, orthogonalize and factor matrices, solve and verify least-squares and ridge problems, and explain how norm geometry controls sparsity and shrinkage.",
                                "Package the derivation as the display “Cauchy–Schwarz”, then verify that the final step matches the formal anchor: The central mechanism of “Checkpoint: Inner Products, Norms & Orthogonality” is not a single formula but a chain of precise implications: Prove Cauchy–Schwarz and standard norm-bound inequalities with correct equality cases."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Cauchy–Schwarz” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Proof: triangle inequality from Cauchy–Schwarz” is correct by matching each of its transitions to “Cauchy–Schwarz”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Proof: triangle inequality from Cauchy–Schwarz” obtains: State the conclusion in the same notation used in the prompt.",
                                "Each transition must respect the types and hypotheses in “Cauchy–Schwarz”. The subtle failure to test is: Watch the hidden hypothesis in “Checkpoint: Inner Products, Norms & Orthogonality”: Normal equations can square the condition number of $A$; in practice QR or SVD is preferred numerically. Also the ridge matrix $A^T A + \\lambda I$ is invertible for $\\lambda > 0$ even without full column rank, but then the unregularized least-squares problem has infinitely many minimizers.",
                                "Implement or outline the diagnostic in “Coding lab: Checkpoint: Inner Products, Norms & Orthogonality”. Verify Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero."
                            ],
                            "result": "The audit matches every transition of “Proof: triangle inequality from Cauchy–Schwarz” to “Cauchy–Schwarz”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Checkpoint: Inner Products, Norms & Orthogonality” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Checkpoint: Inner Products, Norms & Orthogonality”: Normal equations can square the condition number of $A$; in practice QR or SVD is preferred numerically. Also the ridge matrix $A^T A + \\lambda I$ is invertible for $\\lambda > 0$ even without full column rank, but then the unregularized least-squares problem has infinitely many minimizers.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Cauchy–Schwarz” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Cauchy–Schwarz” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Cauchy–Schwarz”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Proof: triangle inequality from Cauchy–Schwarz” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Proof: triangle inequality from Cauchy–Schwarz”, whose outcome is: State the conclusion in the same notation used in the prompt.",
                                "Perturb a single input or parameter and read the predicted scaling from “Cauchy–Schwarz”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Image uses matrix-vector multiplication on the scaled vector."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Cauchy–Schwarz”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Checkpoint: Inner Products, Norms & Orthogonality” into a concrete modelling task. The lesson's connection is: “In modern machine learning, mixed review of inner products, norm bounds, Gram–Schmidt/QR, projections, least squares, orthogonal complements and ridge regularization geometry determines how pipelines behave at scale. You can prove and apply inner-product inequalities, orthogonalize and factor matrices, solve and verify least-squares and ridge problems, and explain how norm geometry controls sparsity and shrinkage.” Specify the data or distribution, the quantity computed using “Cauchy–Schwarz”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, mixed review of inner products, norm bounds, Gram–Schmidt/QR, projections, least squares, orthogonal complements and ridge regularization geometry determines how pipelines behave at scale. You can prove and apply inner-product inequalities, orthogonalize and factor matrices, solve and verify least-squares and ridge problems, and explain how norm geometry controls sparsity and shrinkage.",
                                "Map every component of the model to an object in “Cauchy–Schwarz”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Checkpoint: Inner Products, Norms & Orthogonality”. Validate it with: Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Checkpoint: Inner Products, Norms & Orthogonality”: Normal equations can square the condition number of $A$; in practice QR or SVD is preferred numerically. Also the ridge matrix $A^T A + \\lambda I$ is invertible for $\\lambda > 0$ even without full column rank, but then the unregularized least-squares problem has infinitely many minimizers.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Cauchy–Schwarz”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Checkpoint: Inner Products, Norms & Orthogonality”. Choose one prerequisite idea from Inner Products, Norms, Geometry & Orthogonality, combine it explicitly with “Cauchy–Schwarz”, implement or outline “Coding lab: Checkpoint: Inner Products, Norms & Orthogonality”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Real and complex inner products, Cauchy–Schwarz, norm families and duality, Gram–Schmidt and QR, orthogonal projections and least squares, the pseudoinverse, orthogonal complements, the fundamental theorem of linear algebra and distance formulas.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Cauchy–Schwarz” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Checkpoint: Inner Products, Norms & Orthogonality” and run the checks: Image uses matrix-vector multiplication on the scaled vector; Determinant is ad - bc; is_invertible is False when the determinant is within 1e-9 of zero",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Checkpoint: Inner Products, Norms & Orthogonality”: Normal equations can square the condition number of $A$; in practice QR or SVD is preferred numerically. Also the ridge matrix $A^T A + \\lambda I$ is invertible for $\\lambda > 0$ even without full column rank, but then the unregularized least-squares problem has infinitely many minimizers.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Inner Products, Norms, Geometry & Orthogonality to “Cauchy–Schwarz”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    }
};
