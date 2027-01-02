import type { DepthExpansion } from "@/lib/course/depth";

export const m4Expansion: Record<string, DepthExpansion> = {
    "L4.1": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Matrices are compact descriptions of linear maps and of systems of equations. Block structure encodes composition, elimination exposes rank and pivots, determinants measure signed volume and detect singularity, and factorizations turn expensive or unstable problems into reusable triangular pieces. For “Matrix Operations, Transpose and Block Structure”, anchor every manipulation in the display labelled “Matrix-vector product as a linear combination of columns”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Multiply conformable matrices by rows times columns and interpret products as compositions of linear maps. Use the transpose rules, block multiplication and special matrices in symbolic calculations. Prove and apply basic trace identities such as tr(AB) = tr(BA).",
                    "A compact orientation is this: Matrix algebra mirrors linear-map composition: dimensions must conform, transpose reverses products, traces are cyclic and block notation works when block shapes match. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Do not quote a matrix identity without tracking shapes and index order. Perform small symbolic eliminations to see why an identity holds, test it on an identity or singular matrix, and record the cost and stability of a factorization; those are the questions that recur in numerical ML code. The danger with “Matrix Operations, Transpose and Block Structure” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Product, transpose and trace”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Matrix Operations, Transpose and Block Structure”, labelled “Matrix-vector product as a linear combination of columns”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Matrix-vector product as a linear combination of columns”.",
                "steps": [
                    "Formal anchor: Whenever the products below are defined, $(AB)^T = B^T A^T$, $(A+B)^T = A^T + B^T$ and $(cA)^T = cA^T$. For conformable products, $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$. If $A \\in \\mathbb{F}^{m \\times n}$ and $B \\in \\mathbb{F}^{n \\times m}$ then $AB$ and $BA$ are square and share the same nonzero eigenvalues, though they may differ in size.",
                    "Type the objects in “Matrix-vector product as a linear combination of columns” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Multiply conformable matrices by rows times columns and interpret products as compositions of linear maps.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Matrix Operations, Transpose and Block Structure” and verify Returns None for incompatible inner dimensions."
                ],
                "result": "A complete answer identifies all objects in “Matrix-vector product as a linear combination of columns”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Matrix Operations, Transpose and Block Structure”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Matrix Operations, Transpose and Block Structure” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, matrix addition, scaling, multiplication, transpose, special matrices, partitioned matrices, powers and the trace determines how pipelines behave at scale. Matrix algebra mirrors linear-map composition: dimensions must conform, transpose reverses products, traces are cyclic and block notation works when block shapes match.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Matrix-vector product as a linear combination of columns”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Matrix-vector product as a linear combination of columns”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, matrix addition, scaling, multiplication, transpose, special matrices, partitioned matrices, powers and the trace determines how pipelines behave at scale. Matrix algebra mirrors linear-map composition: dimensions must conform, transpose reverses products, traces are cyclic and block notation works when block shapes match.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Matrix-vector product as a linear combination of columns”. The lesson's worked example “Product, transpose and trace” provides the canonical calculation: $AB = \\begin{pmatrix} 2 & 1 \\\\ 4 & 3 \\end{pmatrix}$ and $BA = \\begin{pmatrix} 3 & 4 \\\\ 1 & 2 \\end{pmatrix}$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Matrix Operations, Transpose and Block Structure”: Writing $(AB)^T = A^T B^T$ is wrong in general: the order must reverse. Similarly, $AB = 0$ does not imply $A = 0$ or $B = 0$: for example $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix} = 0$. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Matrix Operations, Transpose and Block Structure” to compute the diagnostic; check that Returns None for incompatible inner dimensions. Also verify: Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix."
                ],
                "result": "The worked diagnostic connects “Matrix-vector product as a linear combination of columns” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Matrix-vector product as a linear combination of columns” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Matrix Operations, Transpose and Block Structure”: Writing $(AB)^T = A^T B^T$ is wrong in general: the order must reverse. Similarly, $AB = 0$ does not imply $A = 0$ or $B = 0$: for example $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix} = 0$.",
            "Skipping the type, domain or quantifier audit for “Matrix Operations, Transpose and Block Structure”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Matrix Operations, Transpose and Block Structure”: Returns None for incompatible inner dimensions."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Matrix Operations, Transpose and Block Structure”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Matrix-vector product as a linear combination of columns”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Matrix-vector product as a linear combination of columns” asserts in “Matrix Operations, Transpose and Block Structure”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: Whenever the products below are defined, $(AB)^T = B^T A^T$, $(A+B)^T = A^T + B^T$ and $(cA)^T = cA^T$. For conformable products, $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$. If $A \\in \\mathbb{F}^{m \\times n}$ and $B \\in \\mathbb{F}^{n \\times m}$ then $AB$ and $BA$ are square and share the same nonzero eigenvalues, though they may differ in size.",
                                "Read the display “Matrix-vector product as a linear combination of columns” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Multiply conformable matrices by rows times columns and interpret products as compositions of linear maps. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Matrix-vector product as a linear combination of columns” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Matrix-vector product as a linear combination of columns” in “Matrix Operations, Transpose and Block Structure”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Matrix-vector product as a linear combination of columns”. Use the first objective as a checklist: Multiply conformable matrices by rows times columns and interpret products as compositions of linear maps.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Matrix Operations, Transpose and Block Structure”: Writing $(AB)^T = A^T B^T$ is wrong in general: the order must reverse. Similarly, $AB = 0$ does not imply $A = 0$ or $B = 0$: for example $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix} = 0$.",
                                "Repair the argument by restoring the missing hypothesis before applying “Matrix-vector product as a linear combination of columns”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Matrix-vector product as a linear combination of columns” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Matrix Operations, Transpose and Block Structure” is not a single formula but a chain of precise implications: Multiply conformable matrices by rows times columns and interpret products as compositions of linear maps.",
                                "Use the transpose rules, block multiplication and special matrices in symbolic calculations.",
                                "Matrix algebra mirrors linear-map composition: dimensions must conform, transpose reverses products, traces are cyclic and block notation works when block shapes match.",
                                "Package the derivation as the display “Matrix-vector product as a linear combination of columns”, then verify that the final step matches the formal anchor: Whenever the products below are defined, $(AB)^T = B^T A^T$, $(A+B)^T = A^T + B^T$ and $(cA)^T = cA^T$. For conformable products, $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$. If $A \\in \\mathbb{F}^{m \\times n}$ and $B \\in \\mathbb{F}^{n \\times m}$ then $AB$ and $BA$ are square and share the same nonzero eigenvalues, though they may differ in size."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Matrix-vector product as a linear combination of columns” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Product, transpose and trace” is correct by matching each of its transitions to “Matrix-vector product as a linear combination of columns”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Product, transpose and trace” obtains: Finally $A^T B = \\begin{pmatrix} 1 & 3 \\\\ 2 & 4 \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} = \\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$, so $\\operatorname{tr}(A^T B) = 3 + 2 = 5$.",
                                "Each transition must respect the types and hypotheses in “Matrix-vector product as a linear combination of columns”. The subtle failure to test is: Watch the hidden hypothesis in “Matrix Operations, Transpose and Block Structure”: Writing $(AB)^T = A^T B^T$ is wrong in general: the order must reverse. Similarly, $AB = 0$ does not imply $A = 0$ or $B = 0$: for example $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix} = 0$.",
                                "Implement or outline the diagnostic in “Coding lab: Matrix Operations, Transpose and Block Structure”. Verify Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix."
                            ],
                            "result": "The audit matches every transition of “Product, transpose and trace” to “Matrix-vector product as a linear combination of columns”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Matrix Operations, Transpose and Block Structure” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Matrix Operations, Transpose and Block Structure”: Writing $(AB)^T = A^T B^T$ is wrong in general: the order must reverse. Similarly, $AB = 0$ does not imply $A = 0$ or $B = 0$: for example $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix} = 0$.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Matrix-vector product as a linear combination of columns” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Matrix-vector product as a linear combination of columns” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Matrix-vector product as a linear combination of columns”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Product, transpose and trace” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Product, transpose and trace”, whose outcome is: Finally $A^T B = \\begin{pmatrix} 1 & 3 \\\\ 2 & 4 \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} = \\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$, so $\\operatorname{tr}(A^T B) = 3 + 2 = 5$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Matrix-vector product as a linear combination of columns”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Returns None for incompatible inner dimensions."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Matrix-vector product as a linear combination of columns”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Matrix Operations, Transpose and Block Structure” into a concrete modelling task. The lesson's connection is: “In modern machine learning, matrix addition, scaling, multiplication, transpose, special matrices, partitioned matrices, powers and the trace determines how pipelines behave at scale. Matrix algebra mirrors linear-map composition: dimensions must conform, transpose reverses products, traces are cyclic and block notation works when block shapes match.” Specify the data or distribution, the quantity computed using “Matrix-vector product as a linear combination of columns”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, matrix addition, scaling, multiplication, transpose, special matrices, partitioned matrices, powers and the trace determines how pipelines behave at scale. Matrix algebra mirrors linear-map composition: dimensions must conform, transpose reverses products, traces are cyclic and block notation works when block shapes match.",
                                "Map every component of the model to an object in “Matrix-vector product as a linear combination of columns”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Matrix Operations, Transpose and Block Structure”. Validate it with: Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Matrix Operations, Transpose and Block Structure”: Writing $(AB)^T = A^T B^T$ is wrong in general: the order must reverse. Similarly, $AB = 0$ does not imply $A = 0$ or $B = 0$: for example $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix} = 0$.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Matrix-vector product as a linear combination of columns”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Matrix Operations, Transpose and Block Structure”. Choose one prerequisite idea from Matrices, Linear Systems & Matrix Algebra, combine it explicitly with “Matrix-vector product as a linear combination of columns”, implement or outline “Coding lab: Matrix Operations, Transpose and Block Structure”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Matrix operations and block structure, Gaussian elimination and the invertible matrix theorem, determinants as alternating multilinear forms, LU and block inversion, matrix exponentials, vectorization, Kronecker products and affine transformations.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Matrix-vector product as a linear combination of columns” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Matrix Operations, Transpose and Block Structure” and run the checks: Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Matrix Operations, Transpose and Block Structure”: Writing $(AB)^T = A^T B^T$ is wrong in general: the order must reverse. Similarly, $AB = 0$ does not imply $A = 0$ or $B = 0$: for example $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix} = 0$.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Matrices, Linear Systems & Matrix Algebra to “Matrix-vector product as a linear combination of columns”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L4.2": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Matrices are compact descriptions of linear maps and of systems of equations. Block structure encodes composition, elimination exposes rank and pivots, determinants measure signed volume and detect singularity, and factorizations turn expensive or unstable problems into reusable triangular pieces. For “Linear Systems, Gaussian Elimination and Invertibility”, anchor every manipulation in the display labelled “Gauss–Jordan inversion”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Solve a linear system using Gaussian elimination and read the solution set from reduced row echelon form. Compute the inverse of an invertible matrix with Gauss–Jordan elimination. Use rank and the invertible matrix theorem to decide existence and uniqueness of solutions.",
                    "A compact orientation is this: Row reduction preserves solution sets and exposes rank and consistency; for square matrices, full rank, trivial kernel, reduced row echelon form I and nonvanishing determinant are all the same invertibility condition. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Do not quote a matrix identity without tracking shapes and index order. Perform small symbolic eliminations to see why an identity holds, test it on an identity or singular matrix, and record the cost and stability of a factorization; those are the questions that recur in numerical ML code. The danger with “Linear Systems, Gaussian Elimination and Invertibility” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Free variables”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Linear Systems, Gaussian Elimination and Invertibility”, labelled “Gauss–Jordan inversion”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Gauss–Jordan inversion”.",
                "steps": [
                    "Formal anchor: For $A \\in \\mathbb{F}^{n \\times n}$, the following are equivalent: $A$ is invertible; $Ax = 0$ has only the trivial solution; the columns of $A$ are linearly independent; $\\operatorname{rank} A = n$; $\\operatorname{RREF}(A) = I_n$; every system $Ax = b$ has a unique solution; $\\det A \\ne 0$.",
                    "Type the objects in “Gauss–Jordan inversion” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Solve a linear system using Gaussian elimination and read the solution set from reduced row echelon form.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Linear Systems, Gaussian Elimination and Invertibility” and verify Returns None for incompatible inner dimensions."
                ],
                "result": "A complete answer identifies all objects in “Gauss–Jordan inversion”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Linear Systems, Gaussian Elimination and Invertibility”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Linear Systems, Gaussian Elimination and Invertibility” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, row reduction, pivots and rank; solving linear systems, computing inverses with Gauss–Jordan elimination, and the invertible matrix theorem determines how pipelines behave at scale. Row reduction preserves solution sets and exposes rank and consistency; for square matrices, full rank, trivial kernel, reduced row echelon form I and nonvanishing determinant are all the same invertibility condition.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Gauss–Jordan inversion”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Gauss–Jordan inversion”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, row reduction, pivots and rank; solving linear systems, computing inverses with Gauss–Jordan elimination, and the invertible matrix theorem determines how pipelines behave at scale. Row reduction preserves solution sets and exposes rank and consistency; for square matrices, full rank, trivial kernel, reduced row echelon form I and nonvanishing determinant are all the same invertibility condition.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Gauss–Jordan inversion”. The lesson's worked example “Free variables” provides the canonical calculation: Subtracting twice the first row from the second gives $y + z = 1$, matching the third row.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Linear Systems, Gaussian Elimination and Invertibility”: When reading rank, use only the coefficient matrix. If a row reduces to $(\\,0\\ \\cdots\\ 0 \\mid c\\,)$ with $c \\ne 0$, the system is inconsistent regardless of how many pivots appear elsewhere. Also remember row swaps and row scaling change the determinant even though they preserve the solution set. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Linear Systems, Gaussian Elimination and Invertibility” to compute the diagnostic; check that Returns None for incompatible inner dimensions. Also verify: Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix."
                ],
                "result": "The worked diagnostic connects “Gauss–Jordan inversion” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Gauss–Jordan inversion” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Linear Systems, Gaussian Elimination and Invertibility”: When reading rank, use only the coefficient matrix. If a row reduces to $(\\,0\\ \\cdots\\ 0 \\mid c\\,)$ with $c \\ne 0$, the system is inconsistent regardless of how many pivots appear elsewhere. Also remember row swaps and row scaling change the determinant even though they preserve the solution set.",
            "Skipping the type, domain or quantifier audit for “Linear Systems, Gaussian Elimination and Invertibility”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Linear Systems, Gaussian Elimination and Invertibility”: Returns None for incompatible inner dimensions."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Linear Systems, Gaussian Elimination and Invertibility”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Gauss–Jordan inversion”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Gauss–Jordan inversion” asserts in “Linear Systems, Gaussian Elimination and Invertibility”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For $A \\in \\mathbb{F}^{n \\times n}$, the following are equivalent: $A$ is invertible; $Ax = 0$ has only the trivial solution; the columns of $A$ are linearly independent; $\\operatorname{rank} A = n$; $\\operatorname{RREF}(A) = I_n$; every system $Ax = b$ has a unique solution; $\\det A \\ne 0$.",
                                "Read the display “Gauss–Jordan inversion” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Solve a linear system using Gaussian elimination and read the solution set from reduced row echelon form. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Gauss–Jordan inversion” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Gauss–Jordan inversion” in “Linear Systems, Gaussian Elimination and Invertibility”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Gauss–Jordan inversion”. Use the first objective as a checklist: Solve a linear system using Gaussian elimination and read the solution set from reduced row echelon form.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Linear Systems, Gaussian Elimination and Invertibility”: When reading rank, use only the coefficient matrix. If a row reduces to $(\\,0\\ \\cdots\\ 0 \\mid c\\,)$ with $c \\ne 0$, the system is inconsistent regardless of how many pivots appear elsewhere. Also remember row swaps and row scaling change the determinant even though they preserve the solution set.",
                                "Repair the argument by restoring the missing hypothesis before applying “Gauss–Jordan inversion”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Gauss–Jordan inversion” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Linear Systems, Gaussian Elimination and Invertibility” is not a single formula but a chain of precise implications: Solve a linear system using Gaussian elimination and read the solution set from reduced row echelon form.",
                                "Compute the inverse of an invertible matrix with Gauss–Jordan elimination.",
                                "Row reduction preserves solution sets and exposes rank and consistency; for square matrices, full rank, trivial kernel, reduced row echelon form I and nonvanishing determinant are all the same invertibility condition.",
                                "Package the derivation as the display “Gauss–Jordan inversion”, then verify that the final step matches the formal anchor: For $A \\in \\mathbb{F}^{n \\times n}$, the following are equivalent: $A$ is invertible; $Ax = 0$ has only the trivial solution; the columns of $A$ are linearly independent; $\\operatorname{rank} A = n$; $\\operatorname{RREF}(A) = I_n$; every system $Ax = b$ has a unique solution; $\\det A \\ne 0$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Gauss–Jordan inversion” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Free variables” is correct by matching each of its transitions to “Gauss–Jordan inversion”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Free variables” obtains: The solution set is $\\{(3 - t, t, 1 - t) : t \\in \\mathbb{R}\\}$, an affine line.",
                                "Each transition must respect the types and hypotheses in “Gauss–Jordan inversion”. The subtle failure to test is: Watch the hidden hypothesis in “Linear Systems, Gaussian Elimination and Invertibility”: When reading rank, use only the coefficient matrix. If a row reduces to $(\\,0\\ \\cdots\\ 0 \\mid c\\,)$ with $c \\ne 0$, the system is inconsistent regardless of how many pivots appear elsewhere. Also remember row swaps and row scaling change the determinant even though they preserve the solution set.",
                                "Implement or outline the diagnostic in “Coding lab: Linear Systems, Gaussian Elimination and Invertibility”. Verify Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix."
                            ],
                            "result": "The audit matches every transition of “Free variables” to “Gauss–Jordan inversion”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Linear Systems, Gaussian Elimination and Invertibility” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Linear Systems, Gaussian Elimination and Invertibility”: When reading rank, use only the coefficient matrix. If a row reduces to $(\\,0\\ \\cdots\\ 0 \\mid c\\,)$ with $c \\ne 0$, the system is inconsistent regardless of how many pivots appear elsewhere. Also remember row swaps and row scaling change the determinant even though they preserve the solution set.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Gauss–Jordan inversion” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Gauss–Jordan inversion” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Gauss–Jordan inversion”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Free variables” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Free variables”, whose outcome is: The solution set is $\\{(3 - t, t, 1 - t) : t \\in \\mathbb{R}\\}$, an affine line.",
                                "Perturb a single input or parameter and read the predicted scaling from “Gauss–Jordan inversion”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Returns None for incompatible inner dimensions."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Gauss–Jordan inversion”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Linear Systems, Gaussian Elimination and Invertibility” into a concrete modelling task. The lesson's connection is: “In modern machine learning, row reduction, pivots and rank; solving linear systems, computing inverses with Gauss–Jordan elimination, and the invertible matrix theorem determines how pipelines behave at scale. Row reduction preserves solution sets and exposes rank and consistency; for square matrices, full rank, trivial kernel, reduced row echelon form I and nonvanishing determinant are all the same invertibility condition.” Specify the data or distribution, the quantity computed using “Gauss–Jordan inversion”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, row reduction, pivots and rank; solving linear systems, computing inverses with Gauss–Jordan elimination, and the invertible matrix theorem determines how pipelines behave at scale. Row reduction preserves solution sets and exposes rank and consistency; for square matrices, full rank, trivial kernel, reduced row echelon form I and nonvanishing determinant are all the same invertibility condition.",
                                "Map every component of the model to an object in “Gauss–Jordan inversion”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Linear Systems, Gaussian Elimination and Invertibility”. Validate it with: Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Linear Systems, Gaussian Elimination and Invertibility”: When reading rank, use only the coefficient matrix. If a row reduces to $(\\,0\\ \\cdots\\ 0 \\mid c\\,)$ with $c \\ne 0$, the system is inconsistent regardless of how many pivots appear elsewhere. Also remember row swaps and row scaling change the determinant even though they preserve the solution set.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Gauss–Jordan inversion”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Linear Systems, Gaussian Elimination and Invertibility”. Choose one prerequisite idea from Matrices, Linear Systems & Matrix Algebra, combine it explicitly with “Gauss–Jordan inversion”, implement or outline “Coding lab: Linear Systems, Gaussian Elimination and Invertibility”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Matrix operations and block structure, Gaussian elimination and the invertible matrix theorem, determinants as alternating multilinear forms, LU and block inversion, matrix exponentials, vectorization, Kronecker products and affine transformations.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Gauss–Jordan inversion” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Linear Systems, Gaussian Elimination and Invertibility” and run the checks: Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Linear Systems, Gaussian Elimination and Invertibility”: When reading rank, use only the coefficient matrix. If a row reduces to $(\\,0\\ \\cdots\\ 0 \\mid c\\,)$ with $c \\ne 0$, the system is inconsistent regardless of how many pivots appear elsewhere. Also remember row swaps and row scaling change the determinant even though they preserve the solution set.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Matrices, Linear Systems & Matrix Algebra to “Gauss–Jordan inversion”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L4.3": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Matrices are compact descriptions of linear maps and of systems of equations. Block structure encodes composition, elimination exposes rank and pivots, determinants measure signed volume and detect singularity, and factorizations turn expensive or unstable problems into reusable triangular pieces. For “Determinants, Alternating Forms and Volume”, anchor every manipulation in the display labelled “2 × 2 determinant”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Define the determinant as the unique normalized alternating multilinear form on columns. Compute determinants with cofactor expansion, the Leibniz formula and row operations. Use det(AB) = det(A)det(B) and interpret |det A| as a volume scaling factor.",
                    "A compact orientation is this: The determinant is the normalized alternating multilinear form on columns; it multiplies under composition, vanishes exactly on singular matrices, and measures oriented volume scaling. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Do not quote a matrix identity without tracking shapes and index order. Perform small symbolic eliminations to see why an identity holds, test it on an identity or singular matrix, and record the cost and stability of a factorization; those are the questions that recur in numerical ML code. The danger with “Determinants, Alternating Forms and Volume” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Elimination and determinant”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Determinants, Alternating Forms and Volume”, labelled “2 × 2 determinant”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “2 × 2 determinant”.",
                "steps": [
                    "Formal anchor: The determinant $\\det : \\mathbb{F}^{n \\times n} \\to \\mathbb{F}$ is the unique function that is linear in each column, alternating (vanishes when two columns coincide), and normalized by $\\det(I_n) = 1$. The $(i,j)$-cofactor of $A$ is $C_{ij} = (-1)^{i+j} \\det(M_{ij})$, where $M_{ij}$ deletes row $i$ and column $j$.",
                    "Type the objects in “2 × 2 determinant” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Define the determinant as the unique normalized alternating multilinear form on columns.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Determinants, Alternating Forms and Volume” and verify Returns None for incompatible inner dimensions."
                ],
                "result": "A complete answer identifies all objects in “2 × 2 determinant”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Determinants, Alternating Forms and Volume”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Determinants, Alternating Forms and Volume” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, determinants via multilinearity and alternating columns, the Leibniz formula, cofactor expansion, product rule and geometric meaning as oriented volume determines how pipelines behave at scale. The determinant is the normalized alternating multilinear form on columns; it multiplies under composition, vanishes exactly on singular matrices, and measures oriented volume scaling.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “2 × 2 determinant”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “2 × 2 determinant”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, determinants via multilinearity and alternating columns, the Leibniz formula, cofactor expansion, product rule and geometric meaning as oriented volume determines how pipelines behave at scale. The determinant is the normalized alternating multilinear form on columns; it multiplies under composition, vanishes exactly on singular matrices, and measures oriented volume scaling.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “2 × 2 determinant”. The lesson's worked example “Elimination and determinant” provides the canonical calculation: $R_2 \\leftarrow R_2 - 2R_1$ gives $(0, 1, 1)$ and $R_3 \\leftarrow R_3 - R_1$ gives $(0, -1, -1)$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Determinants, Alternating Forms and Volume”: The determinant is not additive: $\\det(A + B) \\ne \\det(A) + \\det(B)$ in general. Also remember the factor $(-1)^{i+j}$ in cofactors, and note that an alternating form vanishes on equal columns because swapping them both preserves and negates the value. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Determinants, Alternating Forms and Volume” to compute the diagnostic; check that Returns None for incompatible inner dimensions. Also verify: Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix."
                ],
                "result": "The worked diagnostic connects “2 × 2 determinant” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “2 × 2 determinant” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Determinants, Alternating Forms and Volume”: The determinant is not additive: $\\det(A + B) \\ne \\det(A) + \\det(B)$ in general. Also remember the factor $(-1)^{i+j}$ in cofactors, and note that an alternating form vanishes on equal columns because swapping them both preserves and negates the value.",
            "Skipping the type, domain or quantifier audit for “Determinants, Alternating Forms and Volume”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Determinants, Alternating Forms and Volume”: Returns None for incompatible inner dimensions."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Determinants, Alternating Forms and Volume”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “2 × 2 determinant”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “2 × 2 determinant” asserts in “Determinants, Alternating Forms and Volume”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The determinant $\\det : \\mathbb{F}^{n \\times n} \\to \\mathbb{F}$ is the unique function that is linear in each column, alternating (vanishes when two columns coincide), and normalized by $\\det(I_n) = 1$. The $(i,j)$-cofactor of $A$ is $C_{ij} = (-1)^{i+j} \\det(M_{ij})$, where $M_{ij}$ deletes row $i$ and column $j$.",
                                "Read the display “2 × 2 determinant” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Define the determinant as the unique normalized alternating multilinear form on columns. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “2 × 2 determinant” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “2 × 2 determinant” in “Determinants, Alternating Forms and Volume”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “2 × 2 determinant”. Use the first objective as a checklist: Define the determinant as the unique normalized alternating multilinear form on columns.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Determinants, Alternating Forms and Volume”: The determinant is not additive: $\\det(A + B) \\ne \\det(A) + \\det(B)$ in general. Also remember the factor $(-1)^{i+j}$ in cofactors, and note that an alternating form vanishes on equal columns because swapping them both preserves and negates the value.",
                                "Repair the argument by restoring the missing hypothesis before applying “2 × 2 determinant”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “2 × 2 determinant” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Determinants, Alternating Forms and Volume” is not a single formula but a chain of precise implications: Define the determinant as the unique normalized alternating multilinear form on columns.",
                                "Compute determinants with cofactor expansion, the Leibniz formula and row operations.",
                                "The determinant is the normalized alternating multilinear form on columns; it multiplies under composition, vanishes exactly on singular matrices, and measures oriented volume scaling.",
                                "Package the derivation as the display “2 × 2 determinant”, then verify that the final step matches the formal anchor: The determinant $\\det : \\mathbb{F}^{n \\times n} \\to \\mathbb{F}$ is the unique function that is linear in each column, alternating (vanishes when two columns coincide), and normalized by $\\det(I_n) = 1$. The $(i,j)$-cofactor of $A$ is $C_{ij} = (-1)^{i+j} \\det(M_{ij})$, where $M_{ij}$ deletes row $i$ and column $j$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “2 × 2 determinant” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Elimination and determinant” is correct by matching each of its transitions to “2 × 2 determinant”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Elimination and determinant” obtains: Equivalently, column 3 equals column 1 plus column 2: $(3,7,2)^T = (1,2,1)^T + (2,5,1)^T$, so the columns are linearly dependent.",
                                "Each transition must respect the types and hypotheses in “2 × 2 determinant”. The subtle failure to test is: Watch the hidden hypothesis in “Determinants, Alternating Forms and Volume”: The determinant is not additive: $\\det(A + B) \\ne \\det(A) + \\det(B)$ in general. Also remember the factor $(-1)^{i+j}$ in cofactors, and note that an alternating form vanishes on equal columns because swapping them both preserves and negates the value.",
                                "Implement or outline the diagnostic in “Coding lab: Determinants, Alternating Forms and Volume”. Verify Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix."
                            ],
                            "result": "The audit matches every transition of “Elimination and determinant” to “2 × 2 determinant”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Determinants, Alternating Forms and Volume” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Determinants, Alternating Forms and Volume”: The determinant is not additive: $\\det(A + B) \\ne \\det(A) + \\det(B)$ in general. Also remember the factor $(-1)^{i+j}$ in cofactors, and note that an alternating form vanishes on equal columns because swapping them both preserves and negates the value.",
                                "Construct a concrete object that keeps every remaining hypothesis of “2 × 2 determinant” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “2 × 2 determinant” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “2 × 2 determinant”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Elimination and determinant” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Elimination and determinant”, whose outcome is: Equivalently, column 3 equals column 1 plus column 2: $(3,7,2)^T = (1,2,1)^T + (2,5,1)^T$, so the columns are linearly dependent.",
                                "Perturb a single input or parameter and read the predicted scaling from “2 × 2 determinant”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Returns None for incompatible inner dimensions."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “2 × 2 determinant”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Determinants, Alternating Forms and Volume” into a concrete modelling task. The lesson's connection is: “In modern machine learning, determinants via multilinearity and alternating columns, the Leibniz formula, cofactor expansion, product rule and geometric meaning as oriented volume determines how pipelines behave at scale. The determinant is the normalized alternating multilinear form on columns; it multiplies under composition, vanishes exactly on singular matrices, and measures oriented volume scaling.” Specify the data or distribution, the quantity computed using “2 × 2 determinant”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, determinants via multilinearity and alternating columns, the Leibniz formula, cofactor expansion, product rule and geometric meaning as oriented volume determines how pipelines behave at scale. The determinant is the normalized alternating multilinear form on columns; it multiplies under composition, vanishes exactly on singular matrices, and measures oriented volume scaling.",
                                "Map every component of the model to an object in “2 × 2 determinant”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Determinants, Alternating Forms and Volume”. Validate it with: Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Determinants, Alternating Forms and Volume”: The determinant is not additive: $\\det(A + B) \\ne \\det(A) + \\det(B)$ in general. Also remember the factor $(-1)^{i+j}$ in cofactors, and note that an alternating form vanishes on equal columns because swapping them both preserves and negates the value.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “2 × 2 determinant”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Determinants, Alternating Forms and Volume”. Choose one prerequisite idea from Matrices, Linear Systems & Matrix Algebra, combine it explicitly with “2 × 2 determinant”, implement or outline “Coding lab: Determinants, Alternating Forms and Volume”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Matrix operations and block structure, Gaussian elimination and the invertible matrix theorem, determinants as alternating multilinear forms, LU and block inversion, matrix exponentials, vectorization, Kronecker products and affine transformations.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “2 × 2 determinant” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Determinants, Alternating Forms and Volume” and run the checks: Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Determinants, Alternating Forms and Volume”: The determinant is not additive: $\\det(A + B) \\ne \\det(A) + \\det(B)$ in general. Also remember the factor $(-1)^{i+j}$ in cofactors, and note that an alternating form vanishes on equal columns because swapping them both preserves and negates the value.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Matrices, Linear Systems & Matrix Algebra to “2 × 2 determinant”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L4.4": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Matrices are compact descriptions of linear maps and of systems of equations. Block structure encodes composition, elimination exposes rank and pivots, determinants measure signed volume and detect singularity, and factorizations turn expensive or unstable problems into reusable triangular pieces. For “LU Decomposition, Block Inversion and Matrix Functions”, anchor every manipulation in the display labelled “Block upper-triangular inverse”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Compute an LU decomposition of a small matrix and use it to solve linear systems. Apply matrix inverse identities and the block inversion formula with Schur complements. Define the matrix exponential and compute it for diagonal and rotation-generator matrices.",
                    "A compact orientation is this: LU records elimination in reusable triangular factors; inverse identities and Schur-complement block inversion organize matrix algebra; matrix exponentials extend power series to operators and generate continuous transformations. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Do not quote a matrix identity without tracking shapes and index order. Perform small symbolic eliminations to see why an identity holds, test it on an identity or singular matrix, and record the cost and stability of a factorization; those are the questions that recur in numerical ML code. The danger with “LU Decomposition, Block Inversion and Matrix Functions” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Solve using LU”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “LU Decomposition, Block Inversion and Matrix Functions”, labelled “Block upper-triangular inverse”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Block upper-triangular inverse”.",
                "steps": [
                    "Formal anchor: If $A, B$ are invertible then $(AB)^{-1} = B^{-1}A^{-1}$ and $(A^T)^{-1} = (A^{-1})^T$. For a block matrix with $A$ and $S = D - CA^{-1}B$ invertible,",
                    "Type the objects in “Block upper-triangular inverse” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Compute an LU decomposition of a small matrix and use it to solve linear systems.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: LU Decomposition, Block Inversion and Matrix Functions” and verify Returns None for incompatible inner dimensions."
                ],
                "result": "A complete answer identifies all objects in “Block upper-triangular inverse”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: LU Decomposition, Block Inversion and Matrix Functions”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “LU Decomposition, Block Inversion and Matrix Functions” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, lU and LDU factorizations with partial pivoting, matrix inverse identities, block inversion via the Schur complement, and the matrix exponential determines how pipelines behave at scale. LU records elimination in reusable triangular factors; inverse identities and Schur-complement block inversion organize matrix algebra; matrix exponentials extend power series to operators and generate continuous transformations.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Block upper-triangular inverse”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Block upper-triangular inverse”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, lU and LDU factorizations with partial pivoting, matrix inverse identities, block inversion via the Schur complement, and the matrix exponential determines how pipelines behave at scale. LU records elimination in reusable triangular factors; inverse identities and Schur-complement block inversion organize matrix algebra; matrix exponentials extend power series to operators and generate continuous transformations.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Block upper-triangular inverse”. The lesson's worked example “Solve using LU” provides the canonical calculation: Forward substitution: $y_1 = 1$; $3y_1 + y_2 = 4 \\Rightarrow y_2 = 1$; $y_1 - y_2 + y_3 = 2 \\Rightarrow y_3 = 2$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “LU Decomposition, Block Inversion and Matrix Functions”: An LU formula without pivoting fails when a leading pivot vanishes. The matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ is invertible but needs a row swap ($PA = LU$). Also $e^{A+B} = e^A e^B$ requires $AB = BA$; otherwise the order of exponentials matters. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: LU Decomposition, Block Inversion and Matrix Functions” to compute the diagnostic; check that Returns None for incompatible inner dimensions. Also verify: Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix."
                ],
                "result": "The worked diagnostic connects “Block upper-triangular inverse” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Block upper-triangular inverse” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “LU Decomposition, Block Inversion and Matrix Functions”: An LU formula without pivoting fails when a leading pivot vanishes. The matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ is invertible but needs a row swap ($PA = LU$). Also $e^{A+B} = e^A e^B$ requires $AB = BA$; otherwise the order of exponentials matters.",
            "Skipping the type, domain or quantifier audit for “LU Decomposition, Block Inversion and Matrix Functions”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: LU Decomposition, Block Inversion and Matrix Functions”: Returns None for incompatible inner dimensions."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “LU Decomposition, Block Inversion and Matrix Functions”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Block upper-triangular inverse”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Block upper-triangular inverse” asserts in “LU Decomposition, Block Inversion and Matrix Functions”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: If $A, B$ are invertible then $(AB)^{-1} = B^{-1}A^{-1}$ and $(A^T)^{-1} = (A^{-1})^T$. For a block matrix with $A$ and $S = D - CA^{-1}B$ invertible,",
                                "Read the display “Block upper-triangular inverse” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Compute an LU decomposition of a small matrix and use it to solve linear systems. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Block upper-triangular inverse” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Block upper-triangular inverse” in “LU Decomposition, Block Inversion and Matrix Functions”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Block upper-triangular inverse”. Use the first objective as a checklist: Compute an LU decomposition of a small matrix and use it to solve linear systems.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “LU Decomposition, Block Inversion and Matrix Functions”: An LU formula without pivoting fails when a leading pivot vanishes. The matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ is invertible but needs a row swap ($PA = LU$). Also $e^{A+B} = e^A e^B$ requires $AB = BA$; otherwise the order of exponentials matters.",
                                "Repair the argument by restoring the missing hypothesis before applying “Block upper-triangular inverse”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Block upper-triangular inverse” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “LU Decomposition, Block Inversion and Matrix Functions” is not a single formula but a chain of precise implications: Compute an LU decomposition of a small matrix and use it to solve linear systems.",
                                "Apply matrix inverse identities and the block inversion formula with Schur complements.",
                                "LU records elimination in reusable triangular factors; inverse identities and Schur-complement block inversion organize matrix algebra; matrix exponentials extend power series to operators and generate continuous transformations.",
                                "Package the derivation as the display “Block upper-triangular inverse”, then verify that the final step matches the formal anchor: If $A, B$ are invertible then $(AB)^{-1} = B^{-1}A^{-1}$ and $(A^T)^{-1} = (A^{-1})^T$. For a block matrix with $A$ and $S = D - CA^{-1}B$ invertible,"
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Block upper-triangular inverse” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Solve using LU” is correct by matching each of its transitions to “Block upper-triangular inverse”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Solve using LU” obtains: So $x = (1/3, 1/3, 2/3)^T$.",
                                "Each transition must respect the types and hypotheses in “Block upper-triangular inverse”. The subtle failure to test is: Watch the hidden hypothesis in “LU Decomposition, Block Inversion and Matrix Functions”: An LU formula without pivoting fails when a leading pivot vanishes. The matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ is invertible but needs a row swap ($PA = LU$). Also $e^{A+B} = e^A e^B$ requires $AB = BA$; otherwise the order of exponentials matters.",
                                "Implement or outline the diagnostic in “Coding lab: LU Decomposition, Block Inversion and Matrix Functions”. Verify Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix."
                            ],
                            "result": "The audit matches every transition of “Solve using LU” to “Block upper-triangular inverse”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “LU Decomposition, Block Inversion and Matrix Functions” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “LU Decomposition, Block Inversion and Matrix Functions”: An LU formula without pivoting fails when a leading pivot vanishes. The matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ is invertible but needs a row swap ($PA = LU$). Also $e^{A+B} = e^A e^B$ requires $AB = BA$; otherwise the order of exponentials matters.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Block upper-triangular inverse” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Block upper-triangular inverse” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Block upper-triangular inverse”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Solve using LU” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Solve using LU”, whose outcome is: So $x = (1/3, 1/3, 2/3)^T$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Block upper-triangular inverse”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Returns None for incompatible inner dimensions."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Block upper-triangular inverse”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “LU Decomposition, Block Inversion and Matrix Functions” into a concrete modelling task. The lesson's connection is: “In modern machine learning, lU and LDU factorizations with partial pivoting, matrix inverse identities, block inversion via the Schur complement, and the matrix exponential determines how pipelines behave at scale. LU records elimination in reusable triangular factors; inverse identities and Schur-complement block inversion organize matrix algebra; matrix exponentials extend power series to operators and generate continuous transformations.” Specify the data or distribution, the quantity computed using “Block upper-triangular inverse”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, lU and LDU factorizations with partial pivoting, matrix inverse identities, block inversion via the Schur complement, and the matrix exponential determines how pipelines behave at scale. LU records elimination in reusable triangular factors; inverse identities and Schur-complement block inversion organize matrix algebra; matrix exponentials extend power series to operators and generate continuous transformations.",
                                "Map every component of the model to an object in “Block upper-triangular inverse”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: LU Decomposition, Block Inversion and Matrix Functions”. Validate it with: Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “LU Decomposition, Block Inversion and Matrix Functions”: An LU formula without pivoting fails when a leading pivot vanishes. The matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ is invertible but needs a row swap ($PA = LU$). Also $e^{A+B} = e^A e^B$ requires $AB = BA$; otherwise the order of exponentials matters.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Block upper-triangular inverse”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “LU Decomposition, Block Inversion and Matrix Functions”. Choose one prerequisite idea from Matrices, Linear Systems & Matrix Algebra, combine it explicitly with “Block upper-triangular inverse”, implement or outline “Coding lab: LU Decomposition, Block Inversion and Matrix Functions”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Matrix operations and block structure, Gaussian elimination and the invertible matrix theorem, determinants as alternating multilinear forms, LU and block inversion, matrix exponentials, vectorization, Kronecker products and affine transformations.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Block upper-triangular inverse” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: LU Decomposition, Block Inversion and Matrix Functions” and run the checks: Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “LU Decomposition, Block Inversion and Matrix Functions”: An LU formula without pivoting fails when a leading pivot vanishes. The matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ is invertible but needs a row swap ($PA = LU$). Also $e^{A+B} = e^A e^B$ requires $AB = BA$; otherwise the order of exponentials matters.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Matrices, Linear Systems & Matrix Algebra to “Block upper-triangular inverse”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L4.5": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Matrices are compact descriptions of linear maps and of systems of equations. Block structure encodes composition, elimination exposes rank and pivots, determinants measure signed volume and detect singularity, and factorizations turn expensive or unstable problems into reusable triangular pieces. For “Matrix Equations, Kronecker Products and Vectorization”, anchor every manipulation in the display labelled “Homogeneous coordinates for an affine map”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Vectorize a matrix equation AXB = C into a single linear system using Kronecker products. Compute Kronecker products and apply vec(AXB) = (B^T ⊗ A) vec(X). Represent affine and change-of-coordinate transformations with block matrices and verify conjugation formulas.",
                    "A compact orientation is this: Vectorization and Kronecker products turn matrix equations into standard linear systems, while homogeneous block matrices linearize affine maps and coordinate changes. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Do not quote a matrix identity without tracking shapes and index order. Perform small symbolic eliminations to see why an identity holds, test it on an identity or singular matrix, and record the cost and stability of a factorization; those are the questions that recur in numerical ML code. The danger with “Matrix Equations, Kronecker Products and Vectorization” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Kronecker product computation”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Matrix Equations, Kronecker Products and Vectorization”, labelled “Homogeneous coordinates for an affine map”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Homogeneous coordinates for an affine map”.",
                "steps": [
                    "Formal anchor: For $A \\in \\mathbb{F}^{m \\times n}$ and $B \\in \\mathbb{F}^{p \\times q}$, $A \\otimes B \\in \\mathbb{F}^{mp \\times nq}$ is the block matrix whose $(i,j)$ block is $A_{ij} B$. For $X \\in \\mathbb{F}^{n \\times p}$, $\\operatorname{vec}(X) \\in \\mathbb{F}^{np}$ stacks the columns of $X$ into one column vector.",
                    "Type the objects in “Homogeneous coordinates for an affine map” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Vectorize a matrix equation AXB = C into a single linear system using Kronecker products.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Matrix Equations, Kronecker Products and Vectorization” and verify Returns None for incompatible inner dimensions."
                ],
                "result": "A complete answer identifies all objects in “Homogeneous coordinates for an affine map”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Matrix Equations, Kronecker Products and Vectorization”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Matrix Equations, Kronecker Products and Vectorization” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, vectorization, Kronecker products, Sylvester and Lyapunov equations, and coordinate/affine transformations as matrix algebra determines how pipelines behave at scale. Vectorization and Kronecker products turn matrix equations into standard linear systems, while homogeneous block matrices linearize affine maps and coordinate changes.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Homogeneous coordinates for an affine map”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Homogeneous coordinates for an affine map”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, vectorization, Kronecker products, Sylvester and Lyapunov equations, and coordinate/affine transformations as matrix algebra determines how pipelines behave at scale. Vectorization and Kronecker products turn matrix equations into standard linear systems, while homogeneous block matrices linearize affine maps and coordinate changes.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Homogeneous coordinates for an affine map”. The lesson's worked example “Kronecker product computation” provides the canonical calculation: $A \\otimes I_2 = \\begin{pmatrix} 1 & 0 & 2 & 0 \\\\ 0 & 1 & 0 & 2 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{pmatrix}$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Matrix Equations, Kronecker Products and Vectorization”: The vectorization identity depends on column-stacking and on the order of the Kronecker factors: $(B^T \\otimes A)$ places $B^T$ on the outside, not $A$. A common error is mixing row-major vec with the column-major formula; choose one convention and keep it consistent. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Matrix Equations, Kronecker Products and Vectorization” to compute the diagnostic; check that Returns None for incompatible inner dimensions. Also verify: Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix."
                ],
                "result": "The worked diagnostic connects “Homogeneous coordinates for an affine map” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Homogeneous coordinates for an affine map” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Matrix Equations, Kronecker Products and Vectorization”: The vectorization identity depends on column-stacking and on the order of the Kronecker factors: $(B^T \\otimes A)$ places $B^T$ on the outside, not $A$. A common error is mixing row-major vec with the column-major formula; choose one convention and keep it consistent.",
            "Skipping the type, domain or quantifier audit for “Matrix Equations, Kronecker Products and Vectorization”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Matrix Equations, Kronecker Products and Vectorization”: Returns None for incompatible inner dimensions."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Matrix Equations, Kronecker Products and Vectorization”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Homogeneous coordinates for an affine map”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Homogeneous coordinates for an affine map” asserts in “Matrix Equations, Kronecker Products and Vectorization”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For $A \\in \\mathbb{F}^{m \\times n}$ and $B \\in \\mathbb{F}^{p \\times q}$, $A \\otimes B \\in \\mathbb{F}^{mp \\times nq}$ is the block matrix whose $(i,j)$ block is $A_{ij} B$. For $X \\in \\mathbb{F}^{n \\times p}$, $\\operatorname{vec}(X) \\in \\mathbb{F}^{np}$ stacks the columns of $X$ into one column vector.",
                                "Read the display “Homogeneous coordinates for an affine map” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Vectorize a matrix equation AXB = C into a single linear system using Kronecker products. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Homogeneous coordinates for an affine map” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Homogeneous coordinates for an affine map” in “Matrix Equations, Kronecker Products and Vectorization”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Homogeneous coordinates for an affine map”. Use the first objective as a checklist: Vectorize a matrix equation AXB = C into a single linear system using Kronecker products.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Matrix Equations, Kronecker Products and Vectorization”: The vectorization identity depends on column-stacking and on the order of the Kronecker factors: $(B^T \\otimes A)$ places $B^T$ on the outside, not $A$. A common error is mixing row-major vec with the column-major formula; choose one convention and keep it consistent.",
                                "Repair the argument by restoring the missing hypothesis before applying “Homogeneous coordinates for an affine map”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Homogeneous coordinates for an affine map” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Matrix Equations, Kronecker Products and Vectorization” is not a single formula but a chain of precise implications: Vectorize a matrix equation AXB = C into a single linear system using Kronecker products.",
                                "Compute Kronecker products and apply vec(AXB) = (B^T ⊗ A) vec(X).",
                                "Vectorization and Kronecker products turn matrix equations into standard linear systems, while homogeneous block matrices linearize affine maps and coordinate changes.",
                                "Package the derivation as the display “Homogeneous coordinates for an affine map”, then verify that the final step matches the formal anchor: For $A \\in \\mathbb{F}^{m \\times n}$ and $B \\in \\mathbb{F}^{p \\times q}$, $A \\otimes B \\in \\mathbb{F}^{mp \\times nq}$ is the block matrix whose $(i,j)$ block is $A_{ij} B$. For $X \\in \\mathbb{F}^{n \\times p}$, $\\operatorname{vec}(X) \\in \\mathbb{F}^{np}$ stacks the columns of $X$ into one column vector."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Homogeneous coordinates for an affine map” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Kronecker product computation” is correct by matching each of its transitions to “Homogeneous coordinates for an affine map”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Kronecker product computation” obtains: State the conclusion in the same notation used in the prompt.",
                                "Each transition must respect the types and hypotheses in “Homogeneous coordinates for an affine map”. The subtle failure to test is: Watch the hidden hypothesis in “Matrix Equations, Kronecker Products and Vectorization”: The vectorization identity depends on column-stacking and on the order of the Kronecker factors: $(B^T \\otimes A)$ places $B^T$ on the outside, not $A$. A common error is mixing row-major vec with the column-major formula; choose one convention and keep it consistent.",
                                "Implement or outline the diagnostic in “Coding lab: Matrix Equations, Kronecker Products and Vectorization”. Verify Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix."
                            ],
                            "result": "The audit matches every transition of “Kronecker product computation” to “Homogeneous coordinates for an affine map”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Matrix Equations, Kronecker Products and Vectorization” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Matrix Equations, Kronecker Products and Vectorization”: The vectorization identity depends on column-stacking and on the order of the Kronecker factors: $(B^T \\otimes A)$ places $B^T$ on the outside, not $A$. A common error is mixing row-major vec with the column-major formula; choose one convention and keep it consistent.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Homogeneous coordinates for an affine map” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Homogeneous coordinates for an affine map” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Homogeneous coordinates for an affine map”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Kronecker product computation” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Kronecker product computation”, whose outcome is: State the conclusion in the same notation used in the prompt.",
                                "Perturb a single input or parameter and read the predicted scaling from “Homogeneous coordinates for an affine map”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Returns None for incompatible inner dimensions."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Homogeneous coordinates for an affine map”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Matrix Equations, Kronecker Products and Vectorization” into a concrete modelling task. The lesson's connection is: “In modern machine learning, vectorization, Kronecker products, Sylvester and Lyapunov equations, and coordinate/affine transformations as matrix algebra determines how pipelines behave at scale. Vectorization and Kronecker products turn matrix equations into standard linear systems, while homogeneous block matrices linearize affine maps and coordinate changes.” Specify the data or distribution, the quantity computed using “Homogeneous coordinates for an affine map”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, vectorization, Kronecker products, Sylvester and Lyapunov equations, and coordinate/affine transformations as matrix algebra determines how pipelines behave at scale. Vectorization and Kronecker products turn matrix equations into standard linear systems, while homogeneous block matrices linearize affine maps and coordinate changes.",
                                "Map every component of the model to an object in “Homogeneous coordinates for an affine map”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Matrix Equations, Kronecker Products and Vectorization”. Validate it with: Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Matrix Equations, Kronecker Products and Vectorization”: The vectorization identity depends on column-stacking and on the order of the Kronecker factors: $(B^T \\otimes A)$ places $B^T$ on the outside, not $A$. A common error is mixing row-major vec with the column-major formula; choose one convention and keep it consistent.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Homogeneous coordinates for an affine map”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Matrix Equations, Kronecker Products and Vectorization”. Choose one prerequisite idea from Matrices, Linear Systems & Matrix Algebra, combine it explicitly with “Homogeneous coordinates for an affine map”, implement or outline “Coding lab: Matrix Equations, Kronecker Products and Vectorization”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Matrix operations and block structure, Gaussian elimination and the invertible matrix theorem, determinants as alternating multilinear forms, LU and block inversion, matrix exponentials, vectorization, Kronecker products and affine transformations.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Homogeneous coordinates for an affine map” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Matrix Equations, Kronecker Products and Vectorization” and run the checks: Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Matrix Equations, Kronecker Products and Vectorization”: The vectorization identity depends on column-stacking and on the order of the Kronecker factors: $(B^T \\otimes A)$ places $B^T$ on the outside, not $A$. A common error is mixing row-major vec with the column-major formula; choose one convention and keep it consistent.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Matrices, Linear Systems & Matrix Algebra to “Homogeneous coordinates for an affine map”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "C4": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Matrices are compact descriptions of linear maps and of systems of equations. Block structure encodes composition, elimination exposes rank and pivots, determinants measure signed volume and detect singularity, and factorizations turn expensive or unstable problems into reusable triangular pieces. For “Checkpoint: Matrices, Linear Systems & Matrix Algebra”, anchor every manipulation in the display labelled “Rank–nullity for matrices”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Carry out Gaussian elimination, LU factorization, inverse and determinant computations accurately by hand. Prove rank, trace and determinant identities from definitions and matrix algebra. Analyze matrix algebra and input/output shapes in a symbolic transformer projection or residual block.",
                    "A compact orientation is this: You can now perform and verify matrix computations, use elimination and LU as structural tools, prove basic rank/trace/determinant identities, and express affine blocks and shape logic in matrix algebra. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Do not quote a matrix identity without tracking shapes and index order. Perform small symbolic eliminations to see why an identity holds, test it on an identity or singular matrix, and record the cost and stability of a factorization; those are the questions that recur in numerical ML code. The danger with “Checkpoint: Matrices, Linear Systems & Matrix Algebra” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Proof: trace of a projection-like identity”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Checkpoint: Matrices, Linear Systems & Matrix Algebra”, labelled “Rank–nullity for matrices”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Rank–nullity for matrices”.",
                "steps": [
                    "Formal anchor: The central mechanism of “Checkpoint: Matrices, Linear Systems & Matrix Algebra” is not a single formula but a chain of precise implications: Carry out Gaussian elimination, LU factorization, inverse and determinant computations accurately by hand.",
                    "Type the objects in “Rank–nullity for matrices” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Carry out Gaussian elimination, LU factorization, inverse and determinant computations accurately by hand.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Checkpoint: Matrices, Linear Systems & Matrix Algebra” and verify Returns None for incompatible inner dimensions."
                ],
                "result": "A complete answer identifies all objects in “Rank–nullity for matrices”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Checkpoint: Matrices, Linear Systems & Matrix Algebra”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Checkpoint: Matrices, Linear Systems & Matrix Algebra” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, mixed review of matrix algebra, elimination, determinants, LU and block inversion, matrix equations and shape analysis for linear layers determines how pipelines behave at scale. You can now perform and verify matrix computations, use elimination and LU as structural tools, prove basic rank/trace/determinant identities, and express affine blocks and shape logic in matrix algebra.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Rank–nullity for matrices”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Rank–nullity for matrices”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, mixed review of matrix algebra, elimination, determinants, LU and block inversion, matrix equations and shape analysis for linear layers determines how pipelines behave at scale. You can now perform and verify matrix computations, use elimination and LU as structural tools, prove basic rank/trace/determinant identities, and express affine blocks and shape logic in matrix algebra.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Rank–nullity for matrices”. The lesson's worked example “Proof: trace of a projection-like identity” provides the canonical calculation: $\\operatorname{tr}(AB) = \\sum_{i=1}^{m} (AB)_{ii} = \\sum_{i=1}^{m}\\sum_{k=1}^{n} A_{ik} B_{ki} = \\sum_{k=1}^{n}\\sum_{i=1}^{m} B_{ki} A_{ik} = \\sum_{k=1}^{n} (BA)_{kk} = \\operatorname{tr}(BA)$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Checkpoint: Matrices, Linear Systems & Matrix Algebra”: Do not conflate $\\operatorname{tr}(A^{-1}B)$ with $\\operatorname{tr}(AB^{-1})$, and do not distribute inverses across sums: $(A+B)^{-1} \\ne A^{-1} + B^{-1}$ in general. Always verify dimension compatibility for block products. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Checkpoint: Matrices, Linear Systems & Matrix Algebra” to compute the diagnostic; check that Returns None for incompatible inner dimensions. Also verify: Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix."
                ],
                "result": "The worked diagnostic connects “Rank–nullity for matrices” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Rank–nullity for matrices” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Checkpoint: Matrices, Linear Systems & Matrix Algebra”: Do not conflate $\\operatorname{tr}(A^{-1}B)$ with $\\operatorname{tr}(AB^{-1})$, and do not distribute inverses across sums: $(A+B)^{-1} \\ne A^{-1} + B^{-1}$ in general. Always verify dimension compatibility for block products.",
            "Skipping the type, domain or quantifier audit for “Checkpoint: Matrices, Linear Systems & Matrix Algebra”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Checkpoint: Matrices, Linear Systems & Matrix Algebra”: Returns None for incompatible inner dimensions."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Checkpoint: Matrices, Linear Systems & Matrix Algebra”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Rank–nullity for matrices”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Rank–nullity for matrices” asserts in “Checkpoint: Matrices, Linear Systems & Matrix Algebra”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Checkpoint: Matrices, Linear Systems & Matrix Algebra” is not a single formula but a chain of precise implications: Carry out Gaussian elimination, LU factorization, inverse and determinant computations accurately by hand.",
                                "Read the display “Rank–nullity for matrices” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Carry out Gaussian elimination, LU factorization, inverse and determinant computations accurately by hand. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Rank–nullity for matrices” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Rank–nullity for matrices” in “Checkpoint: Matrices, Linear Systems & Matrix Algebra”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Rank–nullity for matrices”. Use the first objective as a checklist: Carry out Gaussian elimination, LU factorization, inverse and determinant computations accurately by hand.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Checkpoint: Matrices, Linear Systems & Matrix Algebra”: Do not conflate $\\operatorname{tr}(A^{-1}B)$ with $\\operatorname{tr}(AB^{-1})$, and do not distribute inverses across sums: $(A+B)^{-1} \\ne A^{-1} + B^{-1}$ in general. Always verify dimension compatibility for block products.",
                                "Repair the argument by restoring the missing hypothesis before applying “Rank–nullity for matrices”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Rank–nullity for matrices” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Checkpoint: Matrices, Linear Systems & Matrix Algebra” is not a single formula but a chain of precise implications: Carry out Gaussian elimination, LU factorization, inverse and determinant computations accurately by hand.",
                                "Prove rank, trace and determinant identities from definitions and matrix algebra.",
                                "You can now perform and verify matrix computations, use elimination and LU as structural tools, prove basic rank/trace/determinant identities, and express affine blocks and shape logic in matrix algebra.",
                                "Package the derivation as the display “Rank–nullity for matrices”, then verify that the final step matches the formal anchor: The central mechanism of “Checkpoint: Matrices, Linear Systems & Matrix Algebra” is not a single formula but a chain of precise implications: Carry out Gaussian elimination, LU factorization, inverse and determinant computations accurately by hand."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Rank–nullity for matrices” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Proof: trace of a projection-like identity” is correct by matching each of its transitions to “Rank–nullity for matrices”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Proof: trace of a projection-like identity” obtains: State the conclusion in the same notation used in the prompt.",
                                "Each transition must respect the types and hypotheses in “Rank–nullity for matrices”. The subtle failure to test is: Watch the hidden hypothesis in “Checkpoint: Matrices, Linear Systems & Matrix Algebra”: Do not conflate $\\operatorname{tr}(A^{-1}B)$ with $\\operatorname{tr}(AB^{-1})$, and do not distribute inverses across sums: $(A+B)^{-1} \\ne A^{-1} + B^{-1}$ in general. Always verify dimension compatibility for block products.",
                                "Implement or outline the diagnostic in “Coding lab: Checkpoint: Matrices, Linear Systems & Matrix Algebra”. Verify Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix."
                            ],
                            "result": "The audit matches every transition of “Proof: trace of a projection-like identity” to “Rank–nullity for matrices”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Checkpoint: Matrices, Linear Systems & Matrix Algebra” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Checkpoint: Matrices, Linear Systems & Matrix Algebra”: Do not conflate $\\operatorname{tr}(A^{-1}B)$ with $\\operatorname{tr}(AB^{-1})$, and do not distribute inverses across sums: $(A+B)^{-1} \\ne A^{-1} + B^{-1}$ in general. Always verify dimension compatibility for block products.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Rank–nullity for matrices” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Rank–nullity for matrices” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Rank–nullity for matrices”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Proof: trace of a projection-like identity” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Proof: trace of a projection-like identity”, whose outcome is: State the conclusion in the same notation used in the prompt.",
                                "Perturb a single input or parameter and read the predicted scaling from “Rank–nullity for matrices”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Returns None for incompatible inner dimensions."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Rank–nullity for matrices”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Checkpoint: Matrices, Linear Systems & Matrix Algebra” into a concrete modelling task. The lesson's connection is: “In modern machine learning, mixed review of matrix algebra, elimination, determinants, LU and block inversion, matrix equations and shape analysis for linear layers determines how pipelines behave at scale. You can now perform and verify matrix computations, use elimination and LU as structural tools, prove basic rank/trace/determinant identities, and express affine blocks and shape logic in matrix algebra.” Specify the data or distribution, the quantity computed using “Rank–nullity for matrices”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, mixed review of matrix algebra, elimination, determinants, LU and block inversion, matrix equations and shape analysis for linear layers determines how pipelines behave at scale. You can now perform and verify matrix computations, use elimination and LU as structural tools, prove basic rank/trace/determinant identities, and express affine blocks and shape logic in matrix algebra.",
                                "Map every component of the model to an object in “Rank–nullity for matrices”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Checkpoint: Matrices, Linear Systems & Matrix Algebra”. Validate it with: Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Checkpoint: Matrices, Linear Systems & Matrix Algebra”: Do not conflate $\\operatorname{tr}(A^{-1}B)$ with $\\operatorname{tr}(AB^{-1})$, and do not distribute inverses across sums: $(A+B)^{-1} \\ne A^{-1} + B^{-1}$ in general. Always verify dimension compatibility for block products.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Rank–nullity for matrices”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Checkpoint: Matrices, Linear Systems & Matrix Algebra”. Choose one prerequisite idea from Matrices, Linear Systems & Matrix Algebra, combine it explicitly with “Rank–nullity for matrices”, implement or outline “Coding lab: Checkpoint: Matrices, Linear Systems & Matrix Algebra”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Matrix operations and block structure, Gaussian elimination and the invertible matrix theorem, determinants as alternating multilinear forms, LU and block inversion, matrix exponentials, vectorization, Kronecker products and affine transformations.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Rank–nullity for matrices” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Checkpoint: Matrices, Linear Systems & Matrix Algebra” and run the checks: Returns None for incompatible inner dimensions; Entry [0][0] is shifted by the lesson-specific offset; Trace sums the diagonal of the resulting matrix",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Checkpoint: Matrices, Linear Systems & Matrix Algebra”: Do not conflate $\\operatorname{tr}(A^{-1}B)$ with $\\operatorname{tr}(AB^{-1})$, and do not distribute inverses across sums: $(A+B)^{-1} \\ne A^{-1} + B^{-1}$ in general. Always verify dimension compatibility for block products.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Matrices, Linear Systems & Matrix Algebra to “Rank–nullity for matrices”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    }
};
