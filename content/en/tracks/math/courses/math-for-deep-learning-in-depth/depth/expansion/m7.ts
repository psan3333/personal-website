import type { DepthExpansion } from "@/lib/course/depth";

export const m7Expansion: Record<string, DepthExpansion> = {
    "L7.1": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Quadratic forms measure curvature and define ellipsoidal geometry; norms quantify size in different ways; condition numbers measure how much a problem amplifies perturbations. Together they explain why two matrices with the same entries can produce very different optimisation and numerical behavior. For “Quadratic Forms, Positive Definiteness and Cholesky Factorization”, anchor every manipulation in the display labelled “Cholesky algorithm”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Rewrite a quadratic form xᵀAx using only the symmetric part of A and classify it by inertia. Apply Sylvester's criterion with leading principal minors to test positive definiteness. Compute the Cholesky factor L of a positive definite matrix and verify A = LLᵀ.",
                    "A compact orientation is this: Quadratic forms depend only on the symmetric part; definiteness is determined by inertia and Sylvester's leading-minor criterion, and positive definite matrices factor uniquely as A = LLᵀ via Cholesky. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For every quadratic form, inspect eigenvalues or pivots, test positive definiteness on special vectors, and connect level sets to axes. For every norm or condition-number bound, identify the worst-case direction and whether the bound is attainable; this prepares the convergence rates and stability analyses later in the course. The danger with “Quadratic Forms, Positive Definiteness and Cholesky Factorization” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Cholesky factorization of a 2 × 2 positive definite matrix”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Quadratic Forms, Positive Definiteness and Cholesky Factorization”, labelled “Cholesky algorithm”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Cholesky algorithm”.",
                "steps": [
                    "Formal anchor: Let $A \\in \\mathbb{R}^{n \\times n}$ be symmetric and let $\\Delta_k$ be the determinant of its leading $k \\times k$ principal submatrix. Then $A$ is positive definite iff $\\Delta_k > 0$ for every $k = 1, \\dots, n$; equivalently, iff $A$ has a Cholesky factorization $A = L L^T$ with positive diagonal entries. If $A \\succ 0$, this Cholesky factor $L$ is unique and its entries satisfy $A_{jj} = \\sum_{k=1}^{j} L_{jk}^2$ and $A_{ij} = \\sum_{k=1}^{j} L_{ik} L_{jk}$ for $i \\ge j$.",
                    "Type the objects in “Cholesky algorithm” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Rewrite a quadratic form xᵀAx using only the symmetric part of A and classify it by inertia.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Quadratic Forms, Positive Definiteness and Cholesky Factorization” and verify Power iteration operates on A^T A, not A."
                ],
                "result": "A complete answer identifies all objects in “Cholesky algorithm”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Quadratic Forms, Positive Definiteness and Cholesky Factorization”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Quadratic Forms, Positive Definiteness and Cholesky Factorization” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, quadratic forms and symmetric parts, positive definite and semidefinite matrices, inertia, Sylvester's criterion via principal minors, and the Cholesky decomposition determines how pipelines behave at scale. Quadratic forms depend only on the symmetric part; definiteness is determined by inertia and Sylvester's leading-minor criterion, and positive definite matrices factor uniquely as A = LLᵀ via Cholesky.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Cholesky algorithm”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Cholesky algorithm”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, quadratic forms and symmetric parts, positive definite and semidefinite matrices, inertia, Sylvester's criterion via principal minors, and the Cholesky decomposition determines how pipelines behave at scale. Quadratic forms depend only on the symmetric part; definiteness is determined by inertia and Sylvester's leading-minor criterion, and positive definite matrices factor uniquely as A = LLᵀ via Cholesky.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Cholesky algorithm”. The lesson's worked example “Cholesky factorization of a 2 × 2 positive definite matrix” provides the canonical calculation: The leading minors are $\\Delta_1 = 4 > 0$ and $\\Delta_2 = 4 \\cdot 3 - 4 = 8 > 0$, so $A \\succ 0$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Quadratic Forms, Positive Definiteness and Cholesky Factorization”: The leading-minor test applies only to symmetric (or Hermitian) matrices and only with the leading submatrices in order; for $B$ the determinant of some other principal submatrix would have a different sign. Positive eigenvalues are also not enough for definiteness unless the matrix is symmetric: for $A = \\begin{pmatrix} 1 & 3 \\\\ 0 & 2 \\end{pmatrix}$ both eigenvalues are positive, yet its symmetric part $\\begin{pmatrix} 1 & 3/2 \\\\ 3/2 & 2 \\end{pmatrix}$ has determinant $2 - 9/4 = -1/4 < 0$, so it is indefinite. Indeed $x = (3,-2)^T$ gives $x^T A x = 3(-3) + (-2)(-4) = -1 < 0$. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Quadratic Forms, Positive Definiteness and Cholesky Factorization” to compute the diagnostic; check that Power iteration operates on A^T A, not A. Also verify: Returned vector is unit length; Singular value equals ||A v||."
                ],
                "result": "The worked diagnostic connects “Cholesky algorithm” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Cholesky algorithm” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Quadratic Forms, Positive Definiteness and Cholesky Factorization”: The leading-minor test applies only to symmetric (or Hermitian) matrices and only with the leading submatrices in order; for $B$ the determinant of some other principal submatrix would have a different sign. Positive eigenvalues are also not enough for definiteness unless the matrix is symmetric: for $A = \\begin{pmatrix} 1 & 3 \\\\ 0 & 2 \\end{pmatrix}$ both eigenvalues are positive, yet its symmetric part $\\begin{pmatrix} 1 & 3/2 \\\\ 3/2 & 2 \\end{pmatrix}$ has determinant $2 - 9/4 = -1/4 < 0$, so it is indefinite. Indeed $x = (3,-2)^T$ gives $x^T A x = 3(-3) + (-2)(-4) = -1 < 0$.",
            "Skipping the type, domain or quantifier audit for “Quadratic Forms, Positive Definiteness and Cholesky Factorization”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Quadratic Forms, Positive Definiteness and Cholesky Factorization”: Power iteration operates on A^T A, not A."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Quadratic Forms, Positive Definiteness and Cholesky Factorization”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Cholesky algorithm”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Cholesky algorithm” asserts in “Quadratic Forms, Positive Definiteness and Cholesky Factorization”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: Let $A \\in \\mathbb{R}^{n \\times n}$ be symmetric and let $\\Delta_k$ be the determinant of its leading $k \\times k$ principal submatrix. Then $A$ is positive definite iff $\\Delta_k > 0$ for every $k = 1, \\dots, n$; equivalently, iff $A$ has a Cholesky factorization $A = L L^T$ with positive diagonal entries. If $A \\succ 0$, this Cholesky factor $L$ is unique and its entries satisfy $A_{jj} = \\sum_{k=1}^{j} L_{jk}^2$ and $A_{ij} = \\sum_{k=1}^{j} L_{ik} L_{jk}$ for $i \\ge j$.",
                                "Read the display “Cholesky algorithm” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Rewrite a quadratic form xᵀAx using only the symmetric part of A and classify it by inertia. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Cholesky algorithm” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Cholesky algorithm” in “Quadratic Forms, Positive Definiteness and Cholesky Factorization”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Cholesky algorithm”. Use the first objective as a checklist: Rewrite a quadratic form xᵀAx using only the symmetric part of A and classify it by inertia.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Quadratic Forms, Positive Definiteness and Cholesky Factorization”: The leading-minor test applies only to symmetric (or Hermitian) matrices and only with the leading submatrices in order; for $B$ the determinant of some other principal submatrix would have a different sign. Positive eigenvalues are also not enough for definiteness unless the matrix is symmetric: for $A = \\begin{pmatrix} 1 & 3 \\\\ 0 & 2 \\end{pmatrix}$ both eigenvalues are positive, yet its symmetric part $\\begin{pmatrix} 1 & 3/2 \\\\ 3/2 & 2 \\end{pmatrix}$ has determinant $2 - 9/4 = -1/4 < 0$, so it is indefinite. Indeed $x = (3,-2)^T$ gives $x^T A x = 3(-3) + (-2)(-4) = -1 < 0$.",
                                "Repair the argument by restoring the missing hypothesis before applying “Cholesky algorithm”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Cholesky algorithm” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Quadratic Forms, Positive Definiteness and Cholesky Factorization” is not a single formula but a chain of precise implications: Rewrite a quadratic form xᵀAx using only the symmetric part of A and classify it by inertia.",
                                "Apply Sylvester's criterion with leading principal minors to test positive definiteness.",
                                "Quadratic forms depend only on the symmetric part; definiteness is determined by inertia and Sylvester's leading-minor criterion, and positive definite matrices factor uniquely as A = LLᵀ via Cholesky.",
                                "Package the derivation as the display “Cholesky algorithm”, then verify that the final step matches the formal anchor: Let $A \\in \\mathbb{R}^{n \\times n}$ be symmetric and let $\\Delta_k$ be the determinant of its leading $k \\times k$ principal submatrix. Then $A$ is positive definite iff $\\Delta_k > 0$ for every $k = 1, \\dots, n$; equivalently, iff $A$ has a Cholesky factorization $A = L L^T$ with positive diagonal entries. If $A \\succ 0$, this Cholesky factor $L$ is unique and its entries satisfy $A_{jj} = \\sum_{k=1}^{j} L_{jk}^2$ and $A_{ij} = \\sum_{k=1}^{j} L_{ik} L_{jk}$ for $i \\ge j$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Cholesky algorithm” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Cholesky factorization of a 2 × 2 positive definite matrix” is correct by matching each of its transitions to “Cholesky algorithm”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Cholesky factorization of a 2 × 2 positive definite matrix” obtains: Check: $L L^T = \\begin{pmatrix} 4 & 2 \\\\ 2 & 1 + 2 \\end{pmatrix} = \\begin{pmatrix} 4 & 2 \\\\ 2 & 3 \\end{pmatrix} = A$.",
                                "Each transition must respect the types and hypotheses in “Cholesky algorithm”. The subtle failure to test is: Watch the hidden hypothesis in “Quadratic Forms, Positive Definiteness and Cholesky Factorization”: The leading-minor test applies only to symmetric (or Hermitian) matrices and only with the leading submatrices in order; for $B$ the determinant of some other principal submatrix would have a different sign. Positive eigenvalues are also not enough for definiteness unless the matrix is symmetric: for $A = \\begin{pmatrix} 1 & 3 \\\\ 0 & 2 \\end{pmatrix}$ both eigenvalues are positive, yet its symmetric part $\\begin{pmatrix} 1 & 3/2 \\\\ 3/2 & 2 \\end{pmatrix}$ has determinant $2 - 9/4 = -1/4 < 0$, so it is indefinite. Indeed $x = (3,-2)^T$ gives $x^T A x = 3(-3) + (-2)(-4) = -1 < 0$.",
                                "Implement or outline the diagnostic in “Coding lab: Quadratic Forms, Positive Definiteness and Cholesky Factorization”. Verify Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||."
                            ],
                            "result": "The audit matches every transition of “Cholesky factorization of a 2 × 2 positive definite matrix” to “Cholesky algorithm”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Quadratic Forms, Positive Definiteness and Cholesky Factorization” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Quadratic Forms, Positive Definiteness and Cholesky Factorization”: The leading-minor test applies only to symmetric (or Hermitian) matrices and only with the leading submatrices in order; for $B$ the determinant of some other principal submatrix would have a different sign. Positive eigenvalues are also not enough for definiteness unless the matrix is symmetric: for $A = \\begin{pmatrix} 1 & 3 \\\\ 0 & 2 \\end{pmatrix}$ both eigenvalues are positive, yet its symmetric part $\\begin{pmatrix} 1 & 3/2 \\\\ 3/2 & 2 \\end{pmatrix}$ has determinant $2 - 9/4 = -1/4 < 0$, so it is indefinite. Indeed $x = (3,-2)^T$ gives $x^T A x = 3(-3) + (-2)(-4) = -1 < 0$.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Cholesky algorithm” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Cholesky algorithm” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Cholesky algorithm”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Cholesky factorization of a 2 × 2 positive definite matrix” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Cholesky factorization of a 2 × 2 positive definite matrix”, whose outcome is: Check: $L L^T = \\begin{pmatrix} 4 & 2 \\\\ 2 & 1 + 2 \\end{pmatrix} = \\begin{pmatrix} 4 & 2 \\\\ 2 & 3 \\end{pmatrix} = A$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Cholesky algorithm”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Power iteration operates on A^T A, not A."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Cholesky algorithm”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Quadratic Forms, Positive Definiteness and Cholesky Factorization” into a concrete modelling task. The lesson's connection is: “In modern machine learning, quadratic forms and symmetric parts, positive definite and semidefinite matrices, inertia, Sylvester's criterion via principal minors, and the Cholesky decomposition determines how pipelines behave at scale. Quadratic forms depend only on the symmetric part; definiteness is determined by inertia and Sylvester's leading-minor criterion, and positive definite matrices factor uniquely as A = LLᵀ via Cholesky.” Specify the data or distribution, the quantity computed using “Cholesky algorithm”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, quadratic forms and symmetric parts, positive definite and semidefinite matrices, inertia, Sylvester's criterion via principal minors, and the Cholesky decomposition determines how pipelines behave at scale. Quadratic forms depend only on the symmetric part; definiteness is determined by inertia and Sylvester's leading-minor criterion, and positive definite matrices factor uniquely as A = LLᵀ via Cholesky.",
                                "Map every component of the model to an object in “Cholesky algorithm”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Quadratic Forms, Positive Definiteness and Cholesky Factorization”. Validate it with: Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Quadratic Forms, Positive Definiteness and Cholesky Factorization”: The leading-minor test applies only to symmetric (or Hermitian) matrices and only with the leading submatrices in order; for $B$ the determinant of some other principal submatrix would have a different sign. Positive eigenvalues are also not enough for definiteness unless the matrix is symmetric: for $A = \\begin{pmatrix} 1 & 3 \\\\ 0 & 2 \\end{pmatrix}$ both eigenvalues are positive, yet its symmetric part $\\begin{pmatrix} 1 & 3/2 \\\\ 3/2 & 2 \\end{pmatrix}$ has determinant $2 - 9/4 = -1/4 < 0$, so it is indefinite. Indeed $x = (3,-2)^T$ gives $x^T A x = 3(-3) + (-2)(-4) = -1 < 0$.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Cholesky algorithm”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Quadratic Forms, Positive Definiteness and Cholesky Factorization”. Choose one prerequisite idea from Quadratic Forms, Matrix Norms & Conditioning, combine it explicitly with “Cholesky algorithm”, implement or outline “Coding lab: Quadratic Forms, Positive Definiteness and Cholesky Factorization”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Quadratic forms, positive definiteness, Sylvester's criterion and Cholesky; ellipsoids, generalized eigenvalues, simultaneous diagonalization and whitening; operator, Frobenius and nuclear norms; condition numbers, Weyl and Davis–Kahan bounds, linear-system stability; Hölder, Young, AM–GM, von Neumann trace inequalities and matrix means.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Cholesky algorithm” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Quadratic Forms, Positive Definiteness and Cholesky Factorization” and run the checks: Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Quadratic Forms, Positive Definiteness and Cholesky Factorization”: The leading-minor test applies only to symmetric (or Hermitian) matrices and only with the leading submatrices in order; for $B$ the determinant of some other principal submatrix would have a different sign. Positive eigenvalues are also not enough for definiteness unless the matrix is symmetric: for $A = \\begin{pmatrix} 1 & 3 \\\\ 0 & 2 \\end{pmatrix}$ both eigenvalues are positive, yet its symmetric part $\\begin{pmatrix} 1 & 3/2 \\\\ 3/2 & 2 \\end{pmatrix}$ has determinant $2 - 9/4 = -1/4 < 0$, so it is indefinite. Indeed $x = (3,-2)^T$ gives $x^T A x = 3(-3) + (-2)(-4) = -1 < 0$.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Quadratic Forms, Matrix Norms & Conditioning to “Cholesky algorithm”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L7.2": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Quadratic forms measure curvature and define ellipsoidal geometry; norms quantify size in different ways; condition numbers measure how much a problem amplifies perturbations. Together they explain why two matrices with the same entries can produce very different optimisation and numerical behavior. For “Ellipsoids, Generalized Eigenvalues and Whitening”, anchor every manipulation in the display labelled “Ellipsoid as the image of a unit ball”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Determine the semiaxes, orientation and volume of an ellipsoid from a positive definite matrix. Diagonalize a definite Hermitian pair simultaneously by congruence. Compute principal matrix square roots and whitening transforms from an eigendecomposition.",
                    "A compact orientation is this: Ellipsoids translate positive definite matrices into geometry with semiaxes 1/√λᵢ and volume ωₙ/√det A; definite pairs diagonalize simultaneously via B⁻¹ᐟ², and whitening is the principal square root A⁻¹ᐟ². Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For every quadratic form, inspect eigenvalues or pivots, test positive definiteness on special vectors, and connect level sets to axes. For every norm or condition-number bound, identify the worst-case direction and whether the bound is attainable; this prepares the convergence rates and stability analyses later in the course. The danger with “Ellipsoids, Generalized Eigenvalues and Whitening” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Semiaxes, directions and area of an ellipsoid”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Ellipsoids, Generalized Eigenvalues and Whitening”, labelled “Ellipsoid as the image of a unit ball”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Ellipsoid as the image of a unit ball”.",
                "steps": [
                    "Formal anchor: For $A \\succ 0$ and $c \\in \\mathbb{R}^n$, the ellipsoid with shape matrix $A$ and center $c$ is $\\mathcal{E}(A,c) = \\{x \\in \\mathbb{R}^n : (x-c)^T A (x-c) \\le 1\\}$. The generalized eigenvalues of a pair $(A,B)$ with Hermitian $A,B$ and $B \\succ 0$ are the numbers $\\lambda$ for which $Ax = \\lambda Bx$ has a nonzero solution. For Hermitian $A \\succeq 0$ with spectral decomposition $A = U \\Lambda U^*$, its principal square root is $A^{1/2} = U \\Lambda^{1/2} U^*$, where $\\Lambda^{1/2}$ takes nonnegative square roots entrywise. The matrix $A^{-1/2} = U \\Lambda^{-1/2} U^*$ is defined for $A \\succ 0$ and is called the whitening transform.",
                    "Type the objects in “Ellipsoid as the image of a unit ball” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Determine the semiaxes, orientation and volume of an ellipsoid from a positive definite matrix.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Ellipsoids, Generalized Eigenvalues and Whitening” and verify Power iteration operates on A^T A, not A."
                ],
                "result": "A complete answer identifies all objects in “Ellipsoid as the image of a unit ball”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Ellipsoids, Generalized Eigenvalues and Whitening”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Ellipsoids, Generalized Eigenvalues and Whitening” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, ellipsoids as quadratic sublevel sets, linear images of unit balls, simultaneous diagonalization of definite Hermitian pairs, principal matrix square roots and whitening transforms determines how pipelines behave at scale. Ellipsoids translate positive definite matrices into geometry with semiaxes 1/√λᵢ and volume ωₙ/√det A; definite pairs diagonalize simultaneously via B⁻¹ᐟ², and whitening is the principal square root A⁻¹ᐟ².” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Ellipsoid as the image of a unit ball”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Ellipsoid as the image of a unit ball”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, ellipsoids as quadratic sublevel sets, linear images of unit balls, simultaneous diagonalization of definite Hermitian pairs, principal matrix square roots and whitening transforms determines how pipelines behave at scale. Ellipsoids translate positive definite matrices into geometry with semiaxes 1/√λᵢ and volume ωₙ/√det A; definite pairs diagonalize simultaneously via B⁻¹ᐟ², and whitening is the principal square root A⁻¹ᐟ².",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Ellipsoid as the image of a unit ball”. The lesson's worked example “Semiaxes, directions and area of an ellipsoid” provides the canonical calculation: The eigenvalues of $A$ are $\\lambda_1 = 13 + 5 = 18$ with unit eigenvector $q_1 = \\frac{1}{\\sqrt{2}}(1,1)^T$, and $\\lambda_2 = 13 - 5 = 8$ with $q_2 = \\frac{1}{\\sqrt{2}}(1,-1)^T$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Ellipsoids, Generalized Eigenvalues and Whitening”: Do not confuse the semiaxes of the level ellipsoid $x^T A x \\le 1$ (lengths $1/\\sqrt{\\lambda_i}$) with the semiaxes of the image of the unit ball under $A$ (lengths $\\lambda_i$ if $A \\succ 0$) or under $A^{1/2}$ (lengths $\\sqrt{\\lambda_i}$). Also, a generalized eigenvalue is not simply a ratio of ordinary eigenvalues unless the matrices commute or are simultaneously diagonalized; whitening uses $A^{-1/2}$, not $A^{-1}$, and requires positive definiteness for the symmetric positive definite choice. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Ellipsoids, Generalized Eigenvalues and Whitening” to compute the diagnostic; check that Power iteration operates on A^T A, not A. Also verify: Returned vector is unit length; Singular value equals ||A v||."
                ],
                "result": "The worked diagnostic connects “Ellipsoid as the image of a unit ball” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Ellipsoid as the image of a unit ball” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Ellipsoids, Generalized Eigenvalues and Whitening”: Do not confuse the semiaxes of the level ellipsoid $x^T A x \\le 1$ (lengths $1/\\sqrt{\\lambda_i}$) with the semiaxes of the image of the unit ball under $A$ (lengths $\\lambda_i$ if $A \\succ 0$) or under $A^{1/2}$ (lengths $\\sqrt{\\lambda_i}$). Also, a generalized eigenvalue is not simply a ratio of ordinary eigenvalues unless the matrices commute or are simultaneously diagonalized; whitening uses $A^{-1/2}$, not $A^{-1}$, and requires positive definiteness for the symmetric positive definite choice.",
            "Skipping the type, domain or quantifier audit for “Ellipsoids, Generalized Eigenvalues and Whitening”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Ellipsoids, Generalized Eigenvalues and Whitening”: Power iteration operates on A^T A, not A."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Ellipsoids, Generalized Eigenvalues and Whitening”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Ellipsoid as the image of a unit ball”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Ellipsoid as the image of a unit ball” asserts in “Ellipsoids, Generalized Eigenvalues and Whitening”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For $A \\succ 0$ and $c \\in \\mathbb{R}^n$, the ellipsoid with shape matrix $A$ and center $c$ is $\\mathcal{E}(A,c) = \\{x \\in \\mathbb{R}^n : (x-c)^T A (x-c) \\le 1\\}$. The generalized eigenvalues of a pair $(A,B)$ with Hermitian $A,B$ and $B \\succ 0$ are the numbers $\\lambda$ for which $Ax = \\lambda Bx$ has a nonzero solution. For Hermitian $A \\succeq 0$ with spectral decomposition $A = U \\Lambda U^*$, its principal square root is $A^{1/2} = U \\Lambda^{1/2} U^*$, where $\\Lambda^{1/2}$ takes nonnegative square roots entrywise. The matrix $A^{-1/2} = U \\Lambda^{-1/2} U^*$ is defined for $A \\succ 0$ and is called the whitening transform.",
                                "Read the display “Ellipsoid as the image of a unit ball” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Determine the semiaxes, orientation and volume of an ellipsoid from a positive definite matrix. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Ellipsoid as the image of a unit ball” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Ellipsoid as the image of a unit ball” in “Ellipsoids, Generalized Eigenvalues and Whitening”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Ellipsoid as the image of a unit ball”. Use the first objective as a checklist: Determine the semiaxes, orientation and volume of an ellipsoid from a positive definite matrix.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Ellipsoids, Generalized Eigenvalues and Whitening”: Do not confuse the semiaxes of the level ellipsoid $x^T A x \\le 1$ (lengths $1/\\sqrt{\\lambda_i}$) with the semiaxes of the image of the unit ball under $A$ (lengths $\\lambda_i$ if $A \\succ 0$) or under $A^{1/2}$ (lengths $\\sqrt{\\lambda_i}$). Also, a generalized eigenvalue is not simply a ratio of ordinary eigenvalues unless the matrices commute or are simultaneously diagonalized; whitening uses $A^{-1/2}$, not $A^{-1}$, and requires positive definiteness for the symmetric positive definite choice.",
                                "Repair the argument by restoring the missing hypothesis before applying “Ellipsoid as the image of a unit ball”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Ellipsoid as the image of a unit ball” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Ellipsoids, Generalized Eigenvalues and Whitening” is not a single formula but a chain of precise implications: Determine the semiaxes, orientation and volume of an ellipsoid from a positive definite matrix.",
                                "Diagonalize a definite Hermitian pair simultaneously by congruence.",
                                "Ellipsoids translate positive definite matrices into geometry with semiaxes 1/√λᵢ and volume ωₙ/√det A; definite pairs diagonalize simultaneously via B⁻¹ᐟ², and whitening is the principal square root A⁻¹ᐟ².",
                                "Package the derivation as the display “Ellipsoid as the image of a unit ball”, then verify that the final step matches the formal anchor: For $A \\succ 0$ and $c \\in \\mathbb{R}^n$, the ellipsoid with shape matrix $A$ and center $c$ is $\\mathcal{E}(A,c) = \\{x \\in \\mathbb{R}^n : (x-c)^T A (x-c) \\le 1\\}$. The generalized eigenvalues of a pair $(A,B)$ with Hermitian $A,B$ and $B \\succ 0$ are the numbers $\\lambda$ for which $Ax = \\lambda Bx$ has a nonzero solution. For Hermitian $A \\succeq 0$ with spectral decomposition $A = U \\Lambda U^*$, its principal square root is $A^{1/2} = U \\Lambda^{1/2} U^*$, where $\\Lambda^{1/2}$ takes nonnegative square roots entrywise. The matrix $A^{-1/2} = U \\Lambda^{-1/2} U^*$ is defined for $A \\succ 0$ and is called the whitening transform."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Ellipsoid as the image of a unit ball” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Semiaxes, directions and area of an ellipsoid” is correct by matching each of its transitions to “Ellipsoid as the image of a unit ball”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Semiaxes, directions and area of an ellipsoid” obtains: Since $\\det A = 18 \\cdot 8 = 144$, the area is $\\pi/\\sqrt{144} = \\pi/12$.",
                                "Each transition must respect the types and hypotheses in “Ellipsoid as the image of a unit ball”. The subtle failure to test is: Watch the hidden hypothesis in “Ellipsoids, Generalized Eigenvalues and Whitening”: Do not confuse the semiaxes of the level ellipsoid $x^T A x \\le 1$ (lengths $1/\\sqrt{\\lambda_i}$) with the semiaxes of the image of the unit ball under $A$ (lengths $\\lambda_i$ if $A \\succ 0$) or under $A^{1/2}$ (lengths $\\sqrt{\\lambda_i}$). Also, a generalized eigenvalue is not simply a ratio of ordinary eigenvalues unless the matrices commute or are simultaneously diagonalized; whitening uses $A^{-1/2}$, not $A^{-1}$, and requires positive definiteness for the symmetric positive definite choice.",
                                "Implement or outline the diagnostic in “Coding lab: Ellipsoids, Generalized Eigenvalues and Whitening”. Verify Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||."
                            ],
                            "result": "The audit matches every transition of “Semiaxes, directions and area of an ellipsoid” to “Ellipsoid as the image of a unit ball”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Ellipsoids, Generalized Eigenvalues and Whitening” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Ellipsoids, Generalized Eigenvalues and Whitening”: Do not confuse the semiaxes of the level ellipsoid $x^T A x \\le 1$ (lengths $1/\\sqrt{\\lambda_i}$) with the semiaxes of the image of the unit ball under $A$ (lengths $\\lambda_i$ if $A \\succ 0$) or under $A^{1/2}$ (lengths $\\sqrt{\\lambda_i}$). Also, a generalized eigenvalue is not simply a ratio of ordinary eigenvalues unless the matrices commute or are simultaneously diagonalized; whitening uses $A^{-1/2}$, not $A^{-1}$, and requires positive definiteness for the symmetric positive definite choice.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Ellipsoid as the image of a unit ball” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Ellipsoid as the image of a unit ball” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Ellipsoid as the image of a unit ball”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Semiaxes, directions and area of an ellipsoid” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Semiaxes, directions and area of an ellipsoid”, whose outcome is: Since $\\det A = 18 \\cdot 8 = 144$, the area is $\\pi/\\sqrt{144} = \\pi/12$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Ellipsoid as the image of a unit ball”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Power iteration operates on A^T A, not A."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Ellipsoid as the image of a unit ball”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Ellipsoids, Generalized Eigenvalues and Whitening” into a concrete modelling task. The lesson's connection is: “In modern machine learning, ellipsoids as quadratic sublevel sets, linear images of unit balls, simultaneous diagonalization of definite Hermitian pairs, principal matrix square roots and whitening transforms determines how pipelines behave at scale. Ellipsoids translate positive definite matrices into geometry with semiaxes 1/√λᵢ and volume ωₙ/√det A; definite pairs diagonalize simultaneously via B⁻¹ᐟ², and whitening is the principal square root A⁻¹ᐟ².” Specify the data or distribution, the quantity computed using “Ellipsoid as the image of a unit ball”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, ellipsoids as quadratic sublevel sets, linear images of unit balls, simultaneous diagonalization of definite Hermitian pairs, principal matrix square roots and whitening transforms determines how pipelines behave at scale. Ellipsoids translate positive definite matrices into geometry with semiaxes 1/√λᵢ and volume ωₙ/√det A; definite pairs diagonalize simultaneously via B⁻¹ᐟ², and whitening is the principal square root A⁻¹ᐟ².",
                                "Map every component of the model to an object in “Ellipsoid as the image of a unit ball”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Ellipsoids, Generalized Eigenvalues and Whitening”. Validate it with: Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Ellipsoids, Generalized Eigenvalues and Whitening”: Do not confuse the semiaxes of the level ellipsoid $x^T A x \\le 1$ (lengths $1/\\sqrt{\\lambda_i}$) with the semiaxes of the image of the unit ball under $A$ (lengths $\\lambda_i$ if $A \\succ 0$) or under $A^{1/2}$ (lengths $\\sqrt{\\lambda_i}$). Also, a generalized eigenvalue is not simply a ratio of ordinary eigenvalues unless the matrices commute or are simultaneously diagonalized; whitening uses $A^{-1/2}$, not $A^{-1}$, and requires positive definiteness for the symmetric positive definite choice.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Ellipsoid as the image of a unit ball”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Ellipsoids, Generalized Eigenvalues and Whitening”. Choose one prerequisite idea from Quadratic Forms, Matrix Norms & Conditioning, combine it explicitly with “Ellipsoid as the image of a unit ball”, implement or outline “Coding lab: Ellipsoids, Generalized Eigenvalues and Whitening”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Quadratic forms, positive definiteness, Sylvester's criterion and Cholesky; ellipsoids, generalized eigenvalues, simultaneous diagonalization and whitening; operator, Frobenius and nuclear norms; condition numbers, Weyl and Davis–Kahan bounds, linear-system stability; Hölder, Young, AM–GM, von Neumann trace inequalities and matrix means.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Ellipsoid as the image of a unit ball” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Ellipsoids, Generalized Eigenvalues and Whitening” and run the checks: Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Ellipsoids, Generalized Eigenvalues and Whitening”: Do not confuse the semiaxes of the level ellipsoid $x^T A x \\le 1$ (lengths $1/\\sqrt{\\lambda_i}$) with the semiaxes of the image of the unit ball under $A$ (lengths $\\lambda_i$ if $A \\succ 0$) or under $A^{1/2}$ (lengths $\\sqrt{\\lambda_i}$). Also, a generalized eigenvalue is not simply a ratio of ordinary eigenvalues unless the matrices commute or are simultaneously diagonalized; whitening uses $A^{-1/2}$, not $A^{-1}$, and requires positive definiteness for the symmetric positive definite choice.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Quadratic Forms, Matrix Norms & Conditioning to “Ellipsoid as the image of a unit ball”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L7.3": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Quadratic forms measure curvature and define ellipsoidal geometry; norms quantify size in different ways; condition numbers measure how much a problem amplifies perturbations. Together they explain why two matrices with the same entries can produce very different optimisation and numerical behavior. For “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”, anchor every manipulation in the display labelled “Three induced norms”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Compute induced ℓ1, ℓ2 and ℓ∞ norms, Frobenius norm and nuclear norm of a small matrix. Use singular-value formulas and norm inequalities to compare matrix norms. Prove the variational characterization of the nuclear norm and deduce its convexity.",
                    "A compact orientation is this: Induced norms measure worst-case amplification, Frobenius measures entry energy, and the nuclear norm sums singular values; singular values connect all of them, and the variational formula makes nuclear-norm convexity transparent. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For every quadratic form, inspect eigenvalues or pivots, test positive definiteness on special vectors, and connect level sets to axes. For every norm or condition-number bound, identify the worst-case direction and whether the bound is attainable; this prepares the convergence rates and stability analyses later in the course. The danger with “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Compute all standard matrix norms”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”, labelled “Three induced norms”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Three induced norms”.",
                "steps": [
                    "Formal anchor: For $A \\in \\mathbb{C}^{m \\times n}$ of rank $r$: $\\|A\\|_2 = \\sigma_1$, $\\|A\\|_F^2 = \\sum_i \\sigma_i^2$, and $\\|A\\|_* = \\sum_i \\sigma_i$. The inequalities $\\|A\\|_2 \\le \\|A\\|_F \\le \\sqrt{r}\\|A\\|_2$ and $\\|A\\|_F \\le \\|A\\|_* \\le \\sqrt{r}\\|A\\|_F$ hold. The nuclear norm satisfies $\\|A\\|_* = \\max\\{\\operatorname{Re}\\operatorname{tr}(U^* A) : \\|U\\|_2 \\le 1\\}$, with the maximum attained at $U = U_A V_A^*$ where $A = U_A \\Sigma V_A^*$ is a compact SVD. Consequently $\\|\\cdot\\|_*$ is a norm and is convex, and its unit ball is the closed convex hull of the rank-one matrices $uv^*$ with $\\|u\\|_2 = \\|v\\|_2 = 1$.",
                    "Type the objects in “Three induced norms” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Compute induced ℓ1, ℓ2 and ℓ∞ norms, Frobenius norm and nuclear norm of a small matrix.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms” and verify Power iteration operates on A^T A, not A."
                ],
                "result": "A complete answer identifies all objects in “Three induced norms”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, vector and induced operator norms, spectral norm as largest singular value, Frobenius and nuclear norms, Schatten p-norms, norm inequalities and the convexity of the nuclear norm determines how pipelines behave at scale. Induced norms measure worst-case amplification, Frobenius measures entry energy, and the nuclear norm sums singular values; singular values connect all of them, and the variational formula makes nuclear-norm convexity transparent.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Three induced norms”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Three induced norms”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, vector and induced operator norms, spectral norm as largest singular value, Frobenius and nuclear norms, Schatten p-norms, norm inequalities and the convexity of the nuclear norm determines how pipelines behave at scale. Induced norms measure worst-case amplification, Frobenius measures entry energy, and the nuclear norm sums singular values; singular values connect all of them, and the variational formula makes nuclear-norm convexity transparent.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Three induced norms”. The lesson's worked example “Compute all standard matrix norms” provides the canonical calculation: The singular values are $\\sigma_1 = 2$ and $\\sigma_2 = 1$ (from the diagonal entries $2$ and $-1$), so $\\|A\\|_2 = 2$, $\\|A\\|_F = \\sqrt{4+1} = \\sqrt{5}$, and $\\|A\\|_* = 2 + 1 = 3$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”: The notation $\\|A\\|_1$ for matrices means the maximum column sum, not the sum of absolute values of all entries. Induced norms always satisfy $\\|I_n\\| = 1$; the Frobenius norm gives $\\|I_n\\|_F = \\sqrt{n}$, so it is not induced for $n > 1$. For nonnormal matrices the spectral norm $\\|A\\|_2 = \\sigma_1$ differs from the largest absolute eigenvalue $\\rho(A)$ (e.g. $A = \\begin{pmatrix} 0 & 10 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho(A) = 0$ but $\\|A\\|_2 = 10$), and the nuclear norm is a sum of singular values, not of absolute eigenvalues. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms” to compute the diagnostic; check that Power iteration operates on A^T A, not A. Also verify: Returned vector is unit length; Singular value equals ||A v||."
                ],
                "result": "The worked diagnostic connects “Three induced norms” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Three induced norms” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”: The notation $\\|A\\|_1$ for matrices means the maximum column sum, not the sum of absolute values of all entries. Induced norms always satisfy $\\|I_n\\| = 1$; the Frobenius norm gives $\\|I_n\\|_F = \\sqrt{n}$, so it is not induced for $n > 1$. For nonnormal matrices the spectral norm $\\|A\\|_2 = \\sigma_1$ differs from the largest absolute eigenvalue $\\rho(A)$ (e.g. $A = \\begin{pmatrix} 0 & 10 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho(A) = 0$ but $\\|A\\|_2 = 10$), and the nuclear norm is a sum of singular values, not of absolute eigenvalues.",
            "Skipping the type, domain or quantifier audit for “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”: Power iteration operates on A^T A, not A."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Three induced norms”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Three induced norms” asserts in “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For $A \\in \\mathbb{C}^{m \\times n}$ of rank $r$: $\\|A\\|_2 = \\sigma_1$, $\\|A\\|_F^2 = \\sum_i \\sigma_i^2$, and $\\|A\\|_* = \\sum_i \\sigma_i$. The inequalities $\\|A\\|_2 \\le \\|A\\|_F \\le \\sqrt{r}\\|A\\|_2$ and $\\|A\\|_F \\le \\|A\\|_* \\le \\sqrt{r}\\|A\\|_F$ hold. The nuclear norm satisfies $\\|A\\|_* = \\max\\{\\operatorname{Re}\\operatorname{tr}(U^* A) : \\|U\\|_2 \\le 1\\}$, with the maximum attained at $U = U_A V_A^*$ where $A = U_A \\Sigma V_A^*$ is a compact SVD. Consequently $\\|\\cdot\\|_*$ is a norm and is convex, and its unit ball is the closed convex hull of the rank-one matrices $uv^*$ with $\\|u\\|_2 = \\|v\\|_2 = 1$.",
                                "Read the display “Three induced norms” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Compute induced ℓ1, ℓ2 and ℓ∞ norms, Frobenius norm and nuclear norm of a small matrix. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Three induced norms” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Three induced norms” in “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Three induced norms”. Use the first objective as a checklist: Compute induced ℓ1, ℓ2 and ℓ∞ norms, Frobenius norm and nuclear norm of a small matrix.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”: The notation $\\|A\\|_1$ for matrices means the maximum column sum, not the sum of absolute values of all entries. Induced norms always satisfy $\\|I_n\\| = 1$; the Frobenius norm gives $\\|I_n\\|_F = \\sqrt{n}$, so it is not induced for $n > 1$. For nonnormal matrices the spectral norm $\\|A\\|_2 = \\sigma_1$ differs from the largest absolute eigenvalue $\\rho(A)$ (e.g. $A = \\begin{pmatrix} 0 & 10 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho(A) = 0$ but $\\|A\\|_2 = 10$), and the nuclear norm is a sum of singular values, not of absolute eigenvalues.",
                                "Repair the argument by restoring the missing hypothesis before applying “Three induced norms”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Three induced norms” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms” is not a single formula but a chain of precise implications: Compute induced ℓ1, ℓ2 and ℓ∞ norms, Frobenius norm and nuclear norm of a small matrix.",
                                "Use singular-value formulas and norm inequalities to compare matrix norms.",
                                "Induced norms measure worst-case amplification, Frobenius measures entry energy, and the nuclear norm sums singular values; singular values connect all of them, and the variational formula makes nuclear-norm convexity transparent.",
                                "Package the derivation as the display “Three induced norms”, then verify that the final step matches the formal anchor: For $A \\in \\mathbb{C}^{m \\times n}$ of rank $r$: $\\|A\\|_2 = \\sigma_1$, $\\|A\\|_F^2 = \\sum_i \\sigma_i^2$, and $\\|A\\|_* = \\sum_i \\sigma_i$. The inequalities $\\|A\\|_2 \\le \\|A\\|_F \\le \\sqrt{r}\\|A\\|_2$ and $\\|A\\|_F \\le \\|A\\|_* \\le \\sqrt{r}\\|A\\|_F$ hold. The nuclear norm satisfies $\\|A\\|_* = \\max\\{\\operatorname{Re}\\operatorname{tr}(U^* A) : \\|U\\|_2 \\le 1\\}$, with the maximum attained at $U = U_A V_A^*$ where $A = U_A \\Sigma V_A^*$ is a compact SVD. Consequently $\\|\\cdot\\|_*$ is a norm and is convex, and its unit ball is the closed convex hull of the rank-one matrices $uv^*$ with $\\|u\\|_2 = \\|v\\|_2 = 1$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Three induced norms” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Compute all standard matrix norms” is correct by matching each of its transitions to “Three induced norms”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Compute all standard matrix norms” obtains: Inequalities with $r = 2$: $2 \\le \\sqrt{5} \\approx 2.236 \\le 2\\sqrt{2} \\approx 2.828$; and $\\sqrt{5} \\approx 2.236 \\le 3 \\le \\sqrt{2}\\sqrt{5} = \\sqrt{10} \\approx 3.162$.",
                                "Each transition must respect the types and hypotheses in “Three induced norms”. The subtle failure to test is: Watch the hidden hypothesis in “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”: The notation $\\|A\\|_1$ for matrices means the maximum column sum, not the sum of absolute values of all entries. Induced norms always satisfy $\\|I_n\\| = 1$; the Frobenius norm gives $\\|I_n\\|_F = \\sqrt{n}$, so it is not induced for $n > 1$. For nonnormal matrices the spectral norm $\\|A\\|_2 = \\sigma_1$ differs from the largest absolute eigenvalue $\\rho(A)$ (e.g. $A = \\begin{pmatrix} 0 & 10 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho(A) = 0$ but $\\|A\\|_2 = 10$), and the nuclear norm is a sum of singular values, not of absolute eigenvalues.",
                                "Implement or outline the diagnostic in “Coding lab: Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”. Verify Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||."
                            ],
                            "result": "The audit matches every transition of “Compute all standard matrix norms” to “Three induced norms”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”: The notation $\\|A\\|_1$ for matrices means the maximum column sum, not the sum of absolute values of all entries. Induced norms always satisfy $\\|I_n\\| = 1$; the Frobenius norm gives $\\|I_n\\|_F = \\sqrt{n}$, so it is not induced for $n > 1$. For nonnormal matrices the spectral norm $\\|A\\|_2 = \\sigma_1$ differs from the largest absolute eigenvalue $\\rho(A)$ (e.g. $A = \\begin{pmatrix} 0 & 10 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho(A) = 0$ but $\\|A\\|_2 = 10$), and the nuclear norm is a sum of singular values, not of absolute eigenvalues.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Three induced norms” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Three induced norms” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Three induced norms”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Compute all standard matrix norms” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Compute all standard matrix norms”, whose outcome is: Inequalities with $r = 2$: $2 \\le \\sqrt{5} \\approx 2.236 \\le 2\\sqrt{2} \\approx 2.828$; and $\\sqrt{5} \\approx 2.236 \\le 3 \\le \\sqrt{2}\\sqrt{5} = \\sqrt{10} \\approx 3.162$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Three induced norms”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Power iteration operates on A^T A, not A."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Three induced norms”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms” into a concrete modelling task. The lesson's connection is: “In modern machine learning, vector and induced operator norms, spectral norm as largest singular value, Frobenius and nuclear norms, Schatten p-norms, norm inequalities and the convexity of the nuclear norm determines how pipelines behave at scale. Induced norms measure worst-case amplification, Frobenius measures entry energy, and the nuclear norm sums singular values; singular values connect all of them, and the variational formula makes nuclear-norm convexity transparent.” Specify the data or distribution, the quantity computed using “Three induced norms”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, vector and induced operator norms, spectral norm as largest singular value, Frobenius and nuclear norms, Schatten p-norms, norm inequalities and the convexity of the nuclear norm determines how pipelines behave at scale. Induced norms measure worst-case amplification, Frobenius measures entry energy, and the nuclear norm sums singular values; singular values connect all of them, and the variational formula makes nuclear-norm convexity transparent.",
                                "Map every component of the model to an object in “Three induced norms”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”. Validate it with: Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”: The notation $\\|A\\|_1$ for matrices means the maximum column sum, not the sum of absolute values of all entries. Induced norms always satisfy $\\|I_n\\| = 1$; the Frobenius norm gives $\\|I_n\\|_F = \\sqrt{n}$, so it is not induced for $n > 1$. For nonnormal matrices the spectral norm $\\|A\\|_2 = \\sigma_1$ differs from the largest absolute eigenvalue $\\rho(A)$ (e.g. $A = \\begin{pmatrix} 0 & 10 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho(A) = 0$ but $\\|A\\|_2 = 10$), and the nuclear norm is a sum of singular values, not of absolute eigenvalues.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Three induced norms”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”. Choose one prerequisite idea from Quadratic Forms, Matrix Norms & Conditioning, combine it explicitly with “Three induced norms”, implement or outline “Coding lab: Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Quadratic forms, positive definiteness, Sylvester's criterion and Cholesky; ellipsoids, generalized eigenvalues, simultaneous diagonalization and whitening; operator, Frobenius and nuclear norms; condition numbers, Weyl and Davis–Kahan bounds, linear-system stability; Hölder, Young, AM–GM, von Neumann trace inequalities and matrix means.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Three induced norms” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms” and run the checks: Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Matrix Norms: Spectral, Frobenius, Nuclear and Induced Norms”: The notation $\\|A\\|_1$ for matrices means the maximum column sum, not the sum of absolute values of all entries. Induced norms always satisfy $\\|I_n\\| = 1$; the Frobenius norm gives $\\|I_n\\|_F = \\sqrt{n}$, so it is not induced for $n > 1$. For nonnormal matrices the spectral norm $\\|A\\|_2 = \\sigma_1$ differs from the largest absolute eigenvalue $\\rho(A)$ (e.g. $A = \\begin{pmatrix} 0 & 10 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho(A) = 0$ but $\\|A\\|_2 = 10$), and the nuclear norm is a sum of singular values, not of absolute eigenvalues.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Quadratic Forms, Matrix Norms & Conditioning to “Three induced norms”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L7.4": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Quadratic forms measure curvature and define ellipsoidal geometry; norms quantify size in different ways; condition numbers measure how much a problem amplifies perturbations. Together they explain why two matrices with the same entries can produce very different optimisation and numerical behavior. For “Condition Numbers, Perturbation Bounds and Stability”, anchor every manipulation in the display labelled “2-norm condition number”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Compute condition numbers in 1-, 2- and ∞-norms and interpret them as worst-case error amplification. Derive forward error bounds for Ax = b under perturbations of A and b. State and apply Weyl and Davis–Kahan bounds to eigenvalues, singular values and invariant subspaces.",
                    "A compact orientation is this: Condition numbers bound relative error amplification via κ(A) = ‖A‖‖A⁻¹‖; Weyl bounds control eigenvalue and singular-value shifts linearly, Davis–Kahan controls subspace rotation by ‖E‖₂/δ, and numerical stability separates algorithm rounding from problem sensitivity. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For every quadratic form, inspect eigenvalues or pivots, test positive definiteness on special vectors, and connect level sets to axes. For every norm or condition-number bound, identify the worst-case direction and whether the bound is attainable; this prepares the convergence rates and stability analyses later in the course. The danger with “Condition Numbers, Perturbation Bounds and Stability” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Condition numbers in three norms”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Condition Numbers, Perturbation Bounds and Stability”, labelled “2-norm condition number”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “2-norm condition number”.",
                "steps": [
                    "Formal anchor: For an invertible matrix $A$ and a submultiplicative matrix norm $\\|\\cdot\\|$, the condition number is $\\kappa(A) = \\|A\\|\\,\\|A^{-1}\\|$; in the 2-norm, $\\kappa_2(A) = \\sigma_{\\max}(A)/\\sigma_{\\min}(A)$. For $Ax = b$ and an approximation $\\hat{x}$, the residual is $r = b - A\\hat{x}$. For subspaces with orthonormal bases $X, Y \\in \\mathbb{C}^{n \\times k}$, the largest principal angle $\\Theta_{\\max}$ satisfies $\\sin \\Theta_{\\max} = \\|(I - XX^*)Y\\|_2 = \\|(I - YY^*)X\\|_2$; we write $\\|\\sin\\Theta(X,Y)\\|_2$ for this quantity.",
                    "Type the objects in “2-norm condition number” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Compute condition numbers in 1-, 2- and ∞-norms and interpret them as worst-case error amplification.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Condition Numbers, Perturbation Bounds and Stability” and verify Power iteration operates on A^T A, not A."
                ],
                "result": "A complete answer identifies all objects in “2-norm condition number”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Condition Numbers, Perturbation Bounds and Stability”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Condition Numbers, Perturbation Bounds and Stability” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, condition numbers of linear systems, forward and residual error bounds, Weyl and Davis–Kahan perturbation theorems, and numerical stability of linear-system algorithms determines how pipelines behave at scale. Condition numbers bound relative error amplification via κ(A) = ‖A‖‖A⁻¹‖; Weyl bounds control eigenvalue and singular-value shifts linearly, Davis–Kahan controls subspace rotation by ‖E‖₂/δ, and numerical stability separates algorithm rounding from problem sensitivity.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “2-norm condition number”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “2-norm condition number”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, condition numbers of linear systems, forward and residual error bounds, Weyl and Davis–Kahan perturbation theorems, and numerical stability of linear-system algorithms determines how pipelines behave at scale. Condition numbers bound relative error amplification via κ(A) = ‖A‖‖A⁻¹‖; Weyl bounds control eigenvalue and singular-value shifts linearly, Davis–Kahan controls subspace rotation by ‖E‖₂/δ, and numerical stability separates algorithm rounding from problem sensitivity.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “2-norm condition number”. The lesson's worked example “Condition numbers in three norms” provides the canonical calculation: $A^T A = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix}$ has trace $3$ and determinant $1$, so its eigenvalues are $\\frac{3 \\pm \\sqrt{5}}{2}$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Condition Numbers, Perturbation Bounds and Stability”: A small determinant does not indicate ill-conditioning: $10^{-6} I_n$ has tiny determinant but $\\kappa_2 = 1$, while $\\operatorname{diag}(10^{-6}, 1)$ has the same determinant scaling but $\\kappa_2 = 10^6$. Also a small residual does not guarantee a small forward error when $\\kappa(A)$ is large; the residual measures backward error. Condition numbers depend on the chosen norm, and for nonnormal matrices eigenvalues can be far more sensitive than eigenvectors/condition numbers suggest (Jordan block perturbation of order $\\sqrt{\\varepsilon}$ for a perturbation of size $\\varepsilon$). Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Condition Numbers, Perturbation Bounds and Stability” to compute the diagnostic; check that Power iteration operates on A^T A, not A. Also verify: Returned vector is unit length; Singular value equals ||A v||."
                ],
                "result": "The worked diagnostic connects “2-norm condition number” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “2-norm condition number” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Condition Numbers, Perturbation Bounds and Stability”: A small determinant does not indicate ill-conditioning: $10^{-6} I_n$ has tiny determinant but $\\kappa_2 = 1$, while $\\operatorname{diag}(10^{-6}, 1)$ has the same determinant scaling but $\\kappa_2 = 10^6$. Also a small residual does not guarantee a small forward error when $\\kappa(A)$ is large; the residual measures backward error. Condition numbers depend on the chosen norm, and for nonnormal matrices eigenvalues can be far more sensitive than eigenvectors/condition numbers suggest (Jordan block perturbation of order $\\sqrt{\\varepsilon}$ for a perturbation of size $\\varepsilon$).",
            "Skipping the type, domain or quantifier audit for “Condition Numbers, Perturbation Bounds and Stability”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Condition Numbers, Perturbation Bounds and Stability”: Power iteration operates on A^T A, not A."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Condition Numbers, Perturbation Bounds and Stability”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “2-norm condition number”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “2-norm condition number” asserts in “Condition Numbers, Perturbation Bounds and Stability”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For an invertible matrix $A$ and a submultiplicative matrix norm $\\|\\cdot\\|$, the condition number is $\\kappa(A) = \\|A\\|\\,\\|A^{-1}\\|$; in the 2-norm, $\\kappa_2(A) = \\sigma_{\\max}(A)/\\sigma_{\\min}(A)$. For $Ax = b$ and an approximation $\\hat{x}$, the residual is $r = b - A\\hat{x}$. For subspaces with orthonormal bases $X, Y \\in \\mathbb{C}^{n \\times k}$, the largest principal angle $\\Theta_{\\max}$ satisfies $\\sin \\Theta_{\\max} = \\|(I - XX^*)Y\\|_2 = \\|(I - YY^*)X\\|_2$; we write $\\|\\sin\\Theta(X,Y)\\|_2$ for this quantity.",
                                "Read the display “2-norm condition number” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Compute condition numbers in 1-, 2- and ∞-norms and interpret them as worst-case error amplification. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “2-norm condition number” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “2-norm condition number” in “Condition Numbers, Perturbation Bounds and Stability”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “2-norm condition number”. Use the first objective as a checklist: Compute condition numbers in 1-, 2- and ∞-norms and interpret them as worst-case error amplification.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Condition Numbers, Perturbation Bounds and Stability”: A small determinant does not indicate ill-conditioning: $10^{-6} I_n$ has tiny determinant but $\\kappa_2 = 1$, while $\\operatorname{diag}(10^{-6}, 1)$ has the same determinant scaling but $\\kappa_2 = 10^6$. Also a small residual does not guarantee a small forward error when $\\kappa(A)$ is large; the residual measures backward error. Condition numbers depend on the chosen norm, and for nonnormal matrices eigenvalues can be far more sensitive than eigenvectors/condition numbers suggest (Jordan block perturbation of order $\\sqrt{\\varepsilon}$ for a perturbation of size $\\varepsilon$).",
                                "Repair the argument by restoring the missing hypothesis before applying “2-norm condition number”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “2-norm condition number” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Condition Numbers, Perturbation Bounds and Stability” is not a single formula but a chain of precise implications: Compute condition numbers in 1-, 2- and ∞-norms and interpret them as worst-case error amplification.",
                                "Derive forward error bounds for Ax = b under perturbations of A and b.",
                                "Condition numbers bound relative error amplification via κ(A) = ‖A‖‖A⁻¹‖; Weyl bounds control eigenvalue and singular-value shifts linearly, Davis–Kahan controls subspace rotation by ‖E‖₂/δ, and numerical stability separates algorithm rounding from problem sensitivity.",
                                "Package the derivation as the display “2-norm condition number”, then verify that the final step matches the formal anchor: For an invertible matrix $A$ and a submultiplicative matrix norm $\\|\\cdot\\|$, the condition number is $\\kappa(A) = \\|A\\|\\,\\|A^{-1}\\|$; in the 2-norm, $\\kappa_2(A) = \\sigma_{\\max}(A)/\\sigma_{\\min}(A)$. For $Ax = b$ and an approximation $\\hat{x}$, the residual is $r = b - A\\hat{x}$. For subspaces with orthonormal bases $X, Y \\in \\mathbb{C}^{n \\times k}$, the largest principal angle $\\Theta_{\\max}$ satisfies $\\sin \\Theta_{\\max} = \\|(I - XX^*)Y\\|_2 = \\|(I - YY^*)X\\|_2$; we write $\\|\\sin\\Theta(X,Y)\\|_2$ for this quantity."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “2-norm condition number” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Condition numbers in three norms” is correct by matching each of its transitions to “2-norm condition number”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Condition numbers in three norms” obtains: For the ∞-norm: $\\|A\\|_\\infty = \\max\\{2, 1\\} = 2$ and $\\|A^{-1}\\|_\\infty = \\max\\{2,1\\} = 2$, so $\\kappa_\\infty(A) = 4$.",
                                "Each transition must respect the types and hypotheses in “2-norm condition number”. The subtle failure to test is: Watch the hidden hypothesis in “Condition Numbers, Perturbation Bounds and Stability”: A small determinant does not indicate ill-conditioning: $10^{-6} I_n$ has tiny determinant but $\\kappa_2 = 1$, while $\\operatorname{diag}(10^{-6}, 1)$ has the same determinant scaling but $\\kappa_2 = 10^6$. Also a small residual does not guarantee a small forward error when $\\kappa(A)$ is large; the residual measures backward error. Condition numbers depend on the chosen norm, and for nonnormal matrices eigenvalues can be far more sensitive than eigenvectors/condition numbers suggest (Jordan block perturbation of order $\\sqrt{\\varepsilon}$ for a perturbation of size $\\varepsilon$).",
                                "Implement or outline the diagnostic in “Coding lab: Condition Numbers, Perturbation Bounds and Stability”. Verify Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||."
                            ],
                            "result": "The audit matches every transition of “Condition numbers in three norms” to “2-norm condition number”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Condition Numbers, Perturbation Bounds and Stability” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Condition Numbers, Perturbation Bounds and Stability”: A small determinant does not indicate ill-conditioning: $10^{-6} I_n$ has tiny determinant but $\\kappa_2 = 1$, while $\\operatorname{diag}(10^{-6}, 1)$ has the same determinant scaling but $\\kappa_2 = 10^6$. Also a small residual does not guarantee a small forward error when $\\kappa(A)$ is large; the residual measures backward error. Condition numbers depend on the chosen norm, and for nonnormal matrices eigenvalues can be far more sensitive than eigenvectors/condition numbers suggest (Jordan block perturbation of order $\\sqrt{\\varepsilon}$ for a perturbation of size $\\varepsilon$).",
                                "Construct a concrete object that keeps every remaining hypothesis of “2-norm condition number” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “2-norm condition number” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “2-norm condition number”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Condition numbers in three norms” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Condition numbers in three norms”, whose outcome is: For the ∞-norm: $\\|A\\|_\\infty = \\max\\{2, 1\\} = 2$ and $\\|A^{-1}\\|_\\infty = \\max\\{2,1\\} = 2$, so $\\kappa_\\infty(A) = 4$.",
                                "Perturb a single input or parameter and read the predicted scaling from “2-norm condition number”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Power iteration operates on A^T A, not A."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “2-norm condition number”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Condition Numbers, Perturbation Bounds and Stability” into a concrete modelling task. The lesson's connection is: “In modern machine learning, condition numbers of linear systems, forward and residual error bounds, Weyl and Davis–Kahan perturbation theorems, and numerical stability of linear-system algorithms determines how pipelines behave at scale. Condition numbers bound relative error amplification via κ(A) = ‖A‖‖A⁻¹‖; Weyl bounds control eigenvalue and singular-value shifts linearly, Davis–Kahan controls subspace rotation by ‖E‖₂/δ, and numerical stability separates algorithm rounding from problem sensitivity.” Specify the data or distribution, the quantity computed using “2-norm condition number”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, condition numbers of linear systems, forward and residual error bounds, Weyl and Davis–Kahan perturbation theorems, and numerical stability of linear-system algorithms determines how pipelines behave at scale. Condition numbers bound relative error amplification via κ(A) = ‖A‖‖A⁻¹‖; Weyl bounds control eigenvalue and singular-value shifts linearly, Davis–Kahan controls subspace rotation by ‖E‖₂/δ, and numerical stability separates algorithm rounding from problem sensitivity.",
                                "Map every component of the model to an object in “2-norm condition number”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Condition Numbers, Perturbation Bounds and Stability”. Validate it with: Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Condition Numbers, Perturbation Bounds and Stability”: A small determinant does not indicate ill-conditioning: $10^{-6} I_n$ has tiny determinant but $\\kappa_2 = 1$, while $\\operatorname{diag}(10^{-6}, 1)$ has the same determinant scaling but $\\kappa_2 = 10^6$. Also a small residual does not guarantee a small forward error when $\\kappa(A)$ is large; the residual measures backward error. Condition numbers depend on the chosen norm, and for nonnormal matrices eigenvalues can be far more sensitive than eigenvectors/condition numbers suggest (Jordan block perturbation of order $\\sqrt{\\varepsilon}$ for a perturbation of size $\\varepsilon$).”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “2-norm condition number”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Condition Numbers, Perturbation Bounds and Stability”. Choose one prerequisite idea from Quadratic Forms, Matrix Norms & Conditioning, combine it explicitly with “2-norm condition number”, implement or outline “Coding lab: Condition Numbers, Perturbation Bounds and Stability”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Quadratic forms, positive definiteness, Sylvester's criterion and Cholesky; ellipsoids, generalized eigenvalues, simultaneous diagonalization and whitening; operator, Frobenius and nuclear norms; condition numbers, Weyl and Davis–Kahan bounds, linear-system stability; Hölder, Young, AM–GM, von Neumann trace inequalities and matrix means.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “2-norm condition number” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Condition Numbers, Perturbation Bounds and Stability” and run the checks: Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Condition Numbers, Perturbation Bounds and Stability”: A small determinant does not indicate ill-conditioning: $10^{-6} I_n$ has tiny determinant but $\\kappa_2 = 1$, while $\\operatorname{diag}(10^{-6}, 1)$ has the same determinant scaling but $\\kappa_2 = 10^6$. Also a small residual does not guarantee a small forward error when $\\kappa(A)$ is large; the residual measures backward error. Condition numbers depend on the chosen norm, and for nonnormal matrices eigenvalues can be far more sensitive than eigenvectors/condition numbers suggest (Jordan block perturbation of order $\\sqrt{\\varepsilon}$ for a perturbation of size $\\varepsilon$).) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Quadratic Forms, Matrix Norms & Conditioning to “2-norm condition number”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L7.5": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Quadratic forms measure curvature and define ellipsoidal geometry; norms quantify size in different ways; condition numbers measure how much a problem amplifies perturbations. Together they explain why two matrices with the same entries can produce very different optimisation and numerical behavior. For “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”, anchor every manipulation in the display labelled “Young and Hölder”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Apply Hölder, Young and AM–GM to vectors, matrices and traces, including sharp equality conditions. Use the von Neumann trace inequality and Schatten Hölder inequalities to bound traces and singular values. Reason with the Loewner PSD order and harmonic-geometric-arithmetic matrix means.",
                    "A compact orientation is this: Young yields Hölder and AM–GM; von Neumann and Schatten Hölder control traces and products through singular values; the Loewner order is congruence-compatible with inversion-reversing behavior for positive definite matrices; and matrix means extend scalar harmonic–geometric–arithmetic inequalities. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For every quadratic form, inspect eigenvalues or pivots, test positive definiteness on special vectors, and connect level sets to axes. For every norm or condition-number bound, identify the worst-case direction and whether the bound is attainable; this prepares the convergence rates and stability analyses later in the course. The danger with “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Prove Hölder from Young and characterize equality”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”, labelled “Young and Hölder”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Young and Hölder”.",
                "steps": [
                    "Formal anchor: Exponents $p,q \\in (1,\\infty)$ are conjugate if $1/p + 1/q = 1$. For Hermitian matrices $A,B \\in \\mathbb{C}^{n \\times n}$, the Loewner order $A \\succeq B$ means $A - B$ is positive semidefinite. For positive definite $A,B$, the matrix geometric mean is $A \\# B = A^{1/2}(A^{-1/2} B A^{-1/2})^{1/2} A^{1/2}$ and the harmonic mean is $2(A^{-1}+B^{-1})^{-1}$.",
                    "Type the objects in “Young and Hölder” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Apply Hölder, Young and AM–GM to vectors, matrices and traces, including sharp equality conditions.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means” and verify Power iteration operates on A^T A, not A."
                ],
                "result": "A complete answer identifies all objects in “Young and Hölder”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, classical Hölder, Young and AM–GM inequalities, von Neumann trace inequalities, Loewner order properties, and harmonic-geometric-arithmetic matrix means determines how pipelines behave at scale. Young yields Hölder and AM–GM; von Neumann and Schatten Hölder control traces and products through singular values; the Loewner order is congruence-compatible with inversion-reversing behavior for positive definite matrices; and matrix means extend scalar harmonic–geometric–arithmetic inequalities.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Young and Hölder”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Young and Hölder”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, classical Hölder, Young and AM–GM inequalities, von Neumann trace inequalities, Loewner order properties, and harmonic-geometric-arithmetic matrix means determines how pipelines behave at scale. Young yields Hölder and AM–GM; von Neumann and Schatten Hölder control traces and products through singular values; the Loewner order is congruence-compatible with inversion-reversing behavior for positive definite matrices; and matrix means extend scalar harmonic–geometric–arithmetic inequalities.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Young and Hölder”. The lesson's worked example “Prove Hölder from Young and characterize equality” provides the canonical calculation: (a) If $x = 0$ or $y = 0$ both sides are zero.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”: Hölder and Young require nonnegative quantities (or absolute values) and conjugate exponents; using $p = q = 1$ violates $1/p + 1/q = 1$, and $p = q = 2$ is the only self-dual finite case. In von Neumann's inequality, eigenvalues and singular values must be sorted in the same decreasing order; mismatched orderings can give false bounds. The Loewner order is partial, and familiar scalar rules fail: $A \\succeq B \\succeq 0$ does not imply $A^2 \\succeq B^2$ unless $A$ and $B$ commute, and $A \\succeq B$ does not imply $A^{-1} \\succeq B^{-1}$ (inversion reverses the order for positive definite matrices). The geometric mean is not $\\sqrt{AB}$ unless $A$ and $B$ commute. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means” to compute the diagnostic; check that Power iteration operates on A^T A, not A. Also verify: Returned vector is unit length; Singular value equals ||A v||."
                ],
                "result": "The worked diagnostic connects “Young and Hölder” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Young and Hölder” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”: Hölder and Young require nonnegative quantities (or absolute values) and conjugate exponents; using $p = q = 1$ violates $1/p + 1/q = 1$, and $p = q = 2$ is the only self-dual finite case. In von Neumann's inequality, eigenvalues and singular values must be sorted in the same decreasing order; mismatched orderings can give false bounds. The Loewner order is partial, and familiar scalar rules fail: $A \\succeq B \\succeq 0$ does not imply $A^2 \\succeq B^2$ unless $A$ and $B$ commute, and $A \\succeq B$ does not imply $A^{-1} \\succeq B^{-1}$ (inversion reverses the order for positive definite matrices). The geometric mean is not $\\sqrt{AB}$ unless $A$ and $B$ commute.",
            "Skipping the type, domain or quantifier audit for “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”: Power iteration operates on A^T A, not A."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Young and Hölder”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Young and Hölder” asserts in “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: Exponents $p,q \\in (1,\\infty)$ are conjugate if $1/p + 1/q = 1$. For Hermitian matrices $A,B \\in \\mathbb{C}^{n \\times n}$, the Loewner order $A \\succeq B$ means $A - B$ is positive semidefinite. For positive definite $A,B$, the matrix geometric mean is $A \\# B = A^{1/2}(A^{-1/2} B A^{-1/2})^{1/2} A^{1/2}$ and the harmonic mean is $2(A^{-1}+B^{-1})^{-1}$.",
                                "Read the display “Young and Hölder” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Apply Hölder, Young and AM–GM to vectors, matrices and traces, including sharp equality conditions. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Young and Hölder” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Young and Hölder” in “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Young and Hölder”. Use the first objective as a checklist: Apply Hölder, Young and AM–GM to vectors, matrices and traces, including sharp equality conditions.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”: Hölder and Young require nonnegative quantities (or absolute values) and conjugate exponents; using $p = q = 1$ violates $1/p + 1/q = 1$, and $p = q = 2$ is the only self-dual finite case. In von Neumann's inequality, eigenvalues and singular values must be sorted in the same decreasing order; mismatched orderings can give false bounds. The Loewner order is partial, and familiar scalar rules fail: $A \\succeq B \\succeq 0$ does not imply $A^2 \\succeq B^2$ unless $A$ and $B$ commute, and $A \\succeq B$ does not imply $A^{-1} \\succeq B^{-1}$ (inversion reverses the order for positive definite matrices). The geometric mean is not $\\sqrt{AB}$ unless $A$ and $B$ commute.",
                                "Repair the argument by restoring the missing hypothesis before applying “Young and Hölder”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Young and Hölder” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means” is not a single formula but a chain of precise implications: Apply Hölder, Young and AM–GM to vectors, matrices and traces, including sharp equality conditions.",
                                "Use the von Neumann trace inequality and Schatten Hölder inequalities to bound traces and singular values.",
                                "Young yields Hölder and AM–GM; von Neumann and Schatten Hölder control traces and products through singular values; the Loewner order is congruence-compatible with inversion-reversing behavior for positive definite matrices; and matrix means extend scalar harmonic–geometric–arithmetic inequalities.",
                                "Package the derivation as the display “Young and Hölder”, then verify that the final step matches the formal anchor: Exponents $p,q \\in (1,\\infty)$ are conjugate if $1/p + 1/q = 1$. For Hermitian matrices $A,B \\in \\mathbb{C}^{n \\times n}$, the Loewner order $A \\succeq B$ means $A - B$ is positive semidefinite. For positive definite $A,B$, the matrix geometric mean is $A \\# B = A^{1/2}(A^{-1/2} B A^{-1/2})^{1/2} A^{1/2}$ and the harmonic mean is $2(A^{-1}+B^{-1})^{-1}$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Young and Hölder” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Prove Hölder from Young and characterize equality” is correct by matching each of its transitions to “Young and Hölder”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Prove Hölder from Young and characterize equality” obtains: Multiplying by $XY$ proves $\\sum_i |x_i y_i| \\le XY = \\|x\\|_p\\|y\\|_q$.",
                                "Each transition must respect the types and hypotheses in “Young and Hölder”. The subtle failure to test is: Watch the hidden hypothesis in “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”: Hölder and Young require nonnegative quantities (or absolute values) and conjugate exponents; using $p = q = 1$ violates $1/p + 1/q = 1$, and $p = q = 2$ is the only self-dual finite case. In von Neumann's inequality, eigenvalues and singular values must be sorted in the same decreasing order; mismatched orderings can give false bounds. The Loewner order is partial, and familiar scalar rules fail: $A \\succeq B \\succeq 0$ does not imply $A^2 \\succeq B^2$ unless $A$ and $B$ commute, and $A \\succeq B$ does not imply $A^{-1} \\succeq B^{-1}$ (inversion reverses the order for positive definite matrices). The geometric mean is not $\\sqrt{AB}$ unless $A$ and $B$ commute.",
                                "Implement or outline the diagnostic in “Coding lab: Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”. Verify Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||."
                            ],
                            "result": "The audit matches every transition of “Prove Hölder from Young and characterize equality” to “Young and Hölder”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”: Hölder and Young require nonnegative quantities (or absolute values) and conjugate exponents; using $p = q = 1$ violates $1/p + 1/q = 1$, and $p = q = 2$ is the only self-dual finite case. In von Neumann's inequality, eigenvalues and singular values must be sorted in the same decreasing order; mismatched orderings can give false bounds. The Loewner order is partial, and familiar scalar rules fail: $A \\succeq B \\succeq 0$ does not imply $A^2 \\succeq B^2$ unless $A$ and $B$ commute, and $A \\succeq B$ does not imply $A^{-1} \\succeq B^{-1}$ (inversion reverses the order for positive definite matrices). The geometric mean is not $\\sqrt{AB}$ unless $A$ and $B$ commute.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Young and Hölder” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Young and Hölder” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Young and Hölder”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Prove Hölder from Young and characterize equality” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Prove Hölder from Young and characterize equality”, whose outcome is: Multiplying by $XY$ proves $\\sum_i |x_i y_i| \\le XY = \\|x\\|_p\\|y\\|_q$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Young and Hölder”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Power iteration operates on A^T A, not A."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Young and Hölder”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means” into a concrete modelling task. The lesson's connection is: “In modern machine learning, classical Hölder, Young and AM–GM inequalities, von Neumann trace inequalities, Loewner order properties, and harmonic-geometric-arithmetic matrix means determines how pipelines behave at scale. Young yields Hölder and AM–GM; von Neumann and Schatten Hölder control traces and products through singular values; the Loewner order is congruence-compatible with inversion-reversing behavior for positive definite matrices; and matrix means extend scalar harmonic–geometric–arithmetic inequalities.” Specify the data or distribution, the quantity computed using “Young and Hölder”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, classical Hölder, Young and AM–GM inequalities, von Neumann trace inequalities, Loewner order properties, and harmonic-geometric-arithmetic matrix means determines how pipelines behave at scale. Young yields Hölder and AM–GM; von Neumann and Schatten Hölder control traces and products through singular values; the Loewner order is congruence-compatible with inversion-reversing behavior for positive definite matrices; and matrix means extend scalar harmonic–geometric–arithmetic inequalities.",
                                "Map every component of the model to an object in “Young and Hölder”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”. Validate it with: Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”: Hölder and Young require nonnegative quantities (or absolute values) and conjugate exponents; using $p = q = 1$ violates $1/p + 1/q = 1$, and $p = q = 2$ is the only self-dual finite case. In von Neumann's inequality, eigenvalues and singular values must be sorted in the same decreasing order; mismatched orderings can give false bounds. The Loewner order is partial, and familiar scalar rules fail: $A \\succeq B \\succeq 0$ does not imply $A^2 \\succeq B^2$ unless $A$ and $B$ commute, and $A \\succeq B$ does not imply $A^{-1} \\succeq B^{-1}$ (inversion reverses the order for positive definite matrices). The geometric mean is not $\\sqrt{AB}$ unless $A$ and $B$ commute.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Young and Hölder”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”. Choose one prerequisite idea from Quadratic Forms, Matrix Norms & Conditioning, combine it explicitly with “Young and Hölder”, implement or outline “Coding lab: Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Quadratic forms, positive definiteness, Sylvester's criterion and Cholesky; ellipsoids, generalized eigenvalues, simultaneous diagonalization and whitening; operator, Frobenius and nuclear norms; condition numbers, Weyl and Davis–Kahan bounds, linear-system stability; Hölder, Young, AM–GM, von Neumann trace inequalities and matrix means.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Young and Hölder” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means” and run the checks: Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Matrix and Vector Inequalities: Hölder, Young, Trace Bounds and Means”: Hölder and Young require nonnegative quantities (or absolute values) and conjugate exponents; using $p = q = 1$ violates $1/p + 1/q = 1$, and $p = q = 2$ is the only self-dual finite case. In von Neumann's inequality, eigenvalues and singular values must be sorted in the same decreasing order; mismatched orderings can give false bounds. The Loewner order is partial, and familiar scalar rules fail: $A \\succeq B \\succeq 0$ does not imply $A^2 \\succeq B^2$ unless $A$ and $B$ commute, and $A \\succeq B$ does not imply $A^{-1} \\succeq B^{-1}$ (inversion reverses the order for positive definite matrices). The geometric mean is not $\\sqrt{AB}$ unless $A$ and $B$ commute.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Quadratic Forms, Matrix Norms & Conditioning to “Young and Hölder”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "C7": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Quadratic forms measure curvature and define ellipsoidal geometry; norms quantify size in different ways; condition numbers measure how much a problem amplifies perturbations. Together they explain why two matrices with the same entries can produce very different optimisation and numerical behavior. For “Checkpoint: Quadratic Forms, Norms & Conditioning”, anchor every manipulation in the display labelled “Sylvester and Cholesky”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Classify quadratic forms and positive definite matrices using eigenvalues, Sylvester's criterion, inertia and Cholesky factorization. Compute matrix norms and condition numbers and bound the effect of perturbations on linear systems and eigenvalues. Analyze conditioning and anisotropy of Hessians and covariance matrices in optimization and data geometry.",
                    "A compact orientation is this: Positive definite matrices unify quadratic forms, Cholesky factorization, ellipsoid geometry, norms and conditioning; Weyl and Davis–Kahan bounds control perturbations; and conditioning directly shapes covariance anisotropy and optimization convergence. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For every quadratic form, inspect eigenvalues or pivots, test positive definiteness on special vectors, and connect level sets to axes. For every norm or condition-number bound, identify the worst-case direction and whether the bound is attainable; this prepares the convergence rates and stability analyses later in the course. The danger with “Checkpoint: Quadratic Forms, Norms & Conditioning” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Classify, factor, norm and condition a positive definite matrix”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Checkpoint: Quadratic Forms, Norms & Conditioning”, labelled “Sylvester and Cholesky”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Sylvester and Cholesky”.",
                "steps": [
                    "Formal anchor: The central mechanism of “Checkpoint: Quadratic Forms, Norms & Conditioning” is not a single formula but a chain of precise implications: Classify quadratic forms and positive definite matrices using eigenvalues, Sylvester's criterion, inertia and Cholesky factorization.",
                    "Type the objects in “Sylvester and Cholesky” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Classify quadratic forms and positive definite matrices using eigenvalues, Sylvester's criterion, inertia and Cholesky factorization.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Checkpoint: Quadratic Forms, Norms & Conditioning” and verify Power iteration operates on A^T A, not A."
                ],
                "result": "A complete answer identifies all objects in “Sylvester and Cholesky”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Checkpoint: Quadratic Forms, Norms & Conditioning”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Checkpoint: Quadratic Forms, Norms & Conditioning” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, mixed review of quadratic forms and definiteness, Cholesky factorization, ellipsoids and whitening, matrix norms, condition numbers and perturbation bounds, trace inequalities and matrix means determines how pipelines behave at scale. Positive definite matrices unify quadratic forms, Cholesky factorization, ellipsoid geometry, norms and conditioning; Weyl and Davis–Kahan bounds control perturbations; and conditioning directly shapes covariance anisotropy and optimization convergence.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Sylvester and Cholesky”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Sylvester and Cholesky”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, mixed review of quadratic forms and definiteness, Cholesky factorization, ellipsoids and whitening, matrix norms, condition numbers and perturbation bounds, trace inequalities and matrix means determines how pipelines behave at scale. Positive definite matrices unify quadratic forms, Cholesky factorization, ellipsoid geometry, norms and conditioning; Weyl and Davis–Kahan bounds control perturbations; and conditioning directly shapes covariance anisotropy and optimization convergence.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Sylvester and Cholesky”. The lesson's worked example “Classify, factor, norm and condition a positive definite matrix” provides the canonical calculation: (a) $\\Delta_1 = 4 > 0$ and $\\Delta_2 = 16 - 1 = 15 > 0$, so $B \\succ 0$ by Sylvester's criterion.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Checkpoint: Quadratic Forms, Norms & Conditioning”: Sylvester's criterion with leading principal minors is for positive definiteness only; positive semidefiniteness requires all principal minors to be nonnegative. For symmetric matrices singular values are absolute values of eigenvalues, not eigenvalues themselves when signs differ. A small determinant does not mean ill-conditioning, and condition numbers depend on the norm. When using Weyl or von Neumann, sort eigenvalues/singular values consistently and respect index shifts. Ellipsoid semiaxes are $1/\\sqrt{\\lambda_i}$ (not $\\lambda_i$), and the Loewner order is partial, so entrywise or determinant checks are not enough. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Checkpoint: Quadratic Forms, Norms & Conditioning” to compute the diagnostic; check that Power iteration operates on A^T A, not A. Also verify: Returned vector is unit length; Singular value equals ||A v||."
                ],
                "result": "The worked diagnostic connects “Sylvester and Cholesky” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Sylvester and Cholesky” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Checkpoint: Quadratic Forms, Norms & Conditioning”: Sylvester's criterion with leading principal minors is for positive definiteness only; positive semidefiniteness requires all principal minors to be nonnegative. For symmetric matrices singular values are absolute values of eigenvalues, not eigenvalues themselves when signs differ. A small determinant does not mean ill-conditioning, and condition numbers depend on the norm. When using Weyl or von Neumann, sort eigenvalues/singular values consistently and respect index shifts. Ellipsoid semiaxes are $1/\\sqrt{\\lambda_i}$ (not $\\lambda_i$), and the Loewner order is partial, so entrywise or determinant checks are not enough.",
            "Skipping the type, domain or quantifier audit for “Checkpoint: Quadratic Forms, Norms & Conditioning”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Checkpoint: Quadratic Forms, Norms & Conditioning”: Power iteration operates on A^T A, not A."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Checkpoint: Quadratic Forms, Norms & Conditioning”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Sylvester and Cholesky”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Sylvester and Cholesky” asserts in “Checkpoint: Quadratic Forms, Norms & Conditioning”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Checkpoint: Quadratic Forms, Norms & Conditioning” is not a single formula but a chain of precise implications: Classify quadratic forms and positive definite matrices using eigenvalues, Sylvester's criterion, inertia and Cholesky factorization.",
                                "Read the display “Sylvester and Cholesky” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Classify quadratic forms and positive definite matrices using eigenvalues, Sylvester's criterion, inertia and Cholesky factorization. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Sylvester and Cholesky” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Sylvester and Cholesky” in “Checkpoint: Quadratic Forms, Norms & Conditioning”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Sylvester and Cholesky”. Use the first objective as a checklist: Classify quadratic forms and positive definite matrices using eigenvalues, Sylvester's criterion, inertia and Cholesky factorization.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Checkpoint: Quadratic Forms, Norms & Conditioning”: Sylvester's criterion with leading principal minors is for positive definiteness only; positive semidefiniteness requires all principal minors to be nonnegative. For symmetric matrices singular values are absolute values of eigenvalues, not eigenvalues themselves when signs differ. A small determinant does not mean ill-conditioning, and condition numbers depend on the norm. When using Weyl or von Neumann, sort eigenvalues/singular values consistently and respect index shifts. Ellipsoid semiaxes are $1/\\sqrt{\\lambda_i}$ (not $\\lambda_i$), and the Loewner order is partial, so entrywise or determinant checks are not enough.",
                                "Repair the argument by restoring the missing hypothesis before applying “Sylvester and Cholesky”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Sylvester and Cholesky” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Checkpoint: Quadratic Forms, Norms & Conditioning” is not a single formula but a chain of precise implications: Classify quadratic forms and positive definite matrices using eigenvalues, Sylvester's criterion, inertia and Cholesky factorization.",
                                "Compute matrix norms and condition numbers and bound the effect of perturbations on linear systems and eigenvalues.",
                                "Positive definite matrices unify quadratic forms, Cholesky factorization, ellipsoid geometry, norms and conditioning; Weyl and Davis–Kahan bounds control perturbations; and conditioning directly shapes covariance anisotropy and optimization convergence.",
                                "Package the derivation as the display “Sylvester and Cholesky”, then verify that the final step matches the formal anchor: The central mechanism of “Checkpoint: Quadratic Forms, Norms & Conditioning” is not a single formula but a chain of precise implications: Classify quadratic forms and positive definite matrices using eigenvalues, Sylvester's criterion, inertia and Cholesky factorization."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Sylvester and Cholesky” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Classify, factor, norm and condition a positive definite matrix” is correct by matching each of its transitions to “Sylvester and Cholesky”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Classify, factor, norm and condition a positive definite matrix” obtains: Thus $L = \\begin{pmatrix} 2 & 0 \\\\ 1/2 & \\sqrt{15}/2 \\end{pmatrix}$, and $L L^T = \\begin{pmatrix} 4 & 1 \\\\ 1 & \\frac14 + \\frac{15}{4} \\end{pmatrix} = \\begin{pmatrix} 4 & 1 \\\\ 1 & 4 \\end{pmatrix} = B$.",
                                "Each transition must respect the types and hypotheses in “Sylvester and Cholesky”. The subtle failure to test is: Watch the hidden hypothesis in “Checkpoint: Quadratic Forms, Norms & Conditioning”: Sylvester's criterion with leading principal minors is for positive definiteness only; positive semidefiniteness requires all principal minors to be nonnegative. For symmetric matrices singular values are absolute values of eigenvalues, not eigenvalues themselves when signs differ. A small determinant does not mean ill-conditioning, and condition numbers depend on the norm. When using Weyl or von Neumann, sort eigenvalues/singular values consistently and respect index shifts. Ellipsoid semiaxes are $1/\\sqrt{\\lambda_i}$ (not $\\lambda_i$), and the Loewner order is partial, so entrywise or determinant checks are not enough.",
                                "Implement or outline the diagnostic in “Coding lab: Checkpoint: Quadratic Forms, Norms & Conditioning”. Verify Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||."
                            ],
                            "result": "The audit matches every transition of “Classify, factor, norm and condition a positive definite matrix” to “Sylvester and Cholesky”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Checkpoint: Quadratic Forms, Norms & Conditioning” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Checkpoint: Quadratic Forms, Norms & Conditioning”: Sylvester's criterion with leading principal minors is for positive definiteness only; positive semidefiniteness requires all principal minors to be nonnegative. For symmetric matrices singular values are absolute values of eigenvalues, not eigenvalues themselves when signs differ. A small determinant does not mean ill-conditioning, and condition numbers depend on the norm. When using Weyl or von Neumann, sort eigenvalues/singular values consistently and respect index shifts. Ellipsoid semiaxes are $1/\\sqrt{\\lambda_i}$ (not $\\lambda_i$), and the Loewner order is partial, so entrywise or determinant checks are not enough.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Sylvester and Cholesky” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Sylvester and Cholesky” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Sylvester and Cholesky”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Classify, factor, norm and condition a positive definite matrix” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Classify, factor, norm and condition a positive definite matrix”, whose outcome is: Thus $L = \\begin{pmatrix} 2 & 0 \\\\ 1/2 & \\sqrt{15}/2 \\end{pmatrix}$, and $L L^T = \\begin{pmatrix} 4 & 1 \\\\ 1 & \\frac14 + \\frac{15}{4} \\end{pmatrix} = \\begin{pmatrix} 4 & 1 \\\\ 1 & 4 \\end{pmatrix} = B$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Sylvester and Cholesky”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Power iteration operates on A^T A, not A."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Sylvester and Cholesky”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Checkpoint: Quadratic Forms, Norms & Conditioning” into a concrete modelling task. The lesson's connection is: “In modern machine learning, mixed review of quadratic forms and definiteness, Cholesky factorization, ellipsoids and whitening, matrix norms, condition numbers and perturbation bounds, trace inequalities and matrix means determines how pipelines behave at scale. Positive definite matrices unify quadratic forms, Cholesky factorization, ellipsoid geometry, norms and conditioning; Weyl and Davis–Kahan bounds control perturbations; and conditioning directly shapes covariance anisotropy and optimization convergence.” Specify the data or distribution, the quantity computed using “Sylvester and Cholesky”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, mixed review of quadratic forms and definiteness, Cholesky factorization, ellipsoids and whitening, matrix norms, condition numbers and perturbation bounds, trace inequalities and matrix means determines how pipelines behave at scale. Positive definite matrices unify quadratic forms, Cholesky factorization, ellipsoid geometry, norms and conditioning; Weyl and Davis–Kahan bounds control perturbations; and conditioning directly shapes covariance anisotropy and optimization convergence.",
                                "Map every component of the model to an object in “Sylvester and Cholesky”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Checkpoint: Quadratic Forms, Norms & Conditioning”. Validate it with: Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Checkpoint: Quadratic Forms, Norms & Conditioning”: Sylvester's criterion with leading principal minors is for positive definiteness only; positive semidefiniteness requires all principal minors to be nonnegative. For symmetric matrices singular values are absolute values of eigenvalues, not eigenvalues themselves when signs differ. A small determinant does not mean ill-conditioning, and condition numbers depend on the norm. When using Weyl or von Neumann, sort eigenvalues/singular values consistently and respect index shifts. Ellipsoid semiaxes are $1/\\sqrt{\\lambda_i}$ (not $\\lambda_i$), and the Loewner order is partial, so entrywise or determinant checks are not enough.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Sylvester and Cholesky”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Checkpoint: Quadratic Forms, Norms & Conditioning”. Choose one prerequisite idea from Quadratic Forms, Matrix Norms & Conditioning, combine it explicitly with “Sylvester and Cholesky”, implement or outline “Coding lab: Checkpoint: Quadratic Forms, Norms & Conditioning”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Quadratic forms, positive definiteness, Sylvester's criterion and Cholesky; ellipsoids, generalized eigenvalues, simultaneous diagonalization and whitening; operator, Frobenius and nuclear norms; condition numbers, Weyl and Davis–Kahan bounds, linear-system stability; Hölder, Young, AM–GM, von Neumann trace inequalities and matrix means.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Sylvester and Cholesky” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Checkpoint: Quadratic Forms, Norms & Conditioning” and run the checks: Power iteration operates on A^T A, not A; Returned vector is unit length; Singular value equals ||A v||",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Checkpoint: Quadratic Forms, Norms & Conditioning”: Sylvester's criterion with leading principal minors is for positive definiteness only; positive semidefiniteness requires all principal minors to be nonnegative. For symmetric matrices singular values are absolute values of eigenvalues, not eigenvalues themselves when signs differ. A small determinant does not mean ill-conditioning, and condition numbers depend on the norm. When using Weyl or von Neumann, sort eigenvalues/singular values consistently and respect index shifts. Ellipsoid semiaxes are $1/\\sqrt{\\lambda_i}$ (not $\\lambda_i$), and the Loewner order is partial, so entrywise or determinant checks are not enough.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Quadratic Forms, Matrix Norms & Conditioning to “Sylvester and Cholesky”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    }
};
