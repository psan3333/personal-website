import type { DepthExpansion } from "@/lib/course/depth";

export const m6Expansion: Record<string, DepthExpansion> = {
    "L6.1": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Spectral theory explains how a linear operator behaves when it is iterated, inverted or compressed. Eigenvectors expose invariant directions, Schur and Jordan forms describe non-normal behavior, the spectral theorem diagonalizes Hermitian operators, and the SVD separates domain geometry from codomain geometry. For “Eigenvalues, Eigenvectors and Diagonalization”, anchor every manipulation in the display labelled “Finding eigenvalues and eigenspaces”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Compute eigenvalues and eigenvectors of small matrices and describe eigenspaces explicitly. Distinguish algebraic and geometric multiplicity and decide whether a matrix is diagonalizable. Prove that eigenvectors for distinct eigenvalues are linearly independent and use the eigenbasis criterion.",
                    "A compact orientation is this: Eigenvalues solve det(tI − A) = 0; eigenspaces are kernels of A − λI; diagonalizability means having n independent eigenvectors, equivalently matching algebraic and geometric multiplicities. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Always connect an algebraic eigendecomposition to an action on vectors and to conditioning. Check multiplicities, normality and singular-value ordering, and test low-rank approximations against the Eckart–Young error; spectral intuition is what makes PCA, whitening and stability analysis predictable rather than magical. The danger with “Eigenvalues, Eigenvectors and Diagonalization” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Eigenvalues, eigenspaces and diagonalization”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Eigenvalues, Eigenvectors and Diagonalization”, labelled “Finding eigenvalues and eigenspaces”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Finding eigenvalues and eigenspaces”.",
                "steps": [
                    "Formal anchor: Let $A \\in \\mathbb{F}^{n \\times n}$. A nonzero vector $v \\in \\mathbb{F}^n$ is an eigenvector with eigenvalue $\\lambda \\in \\mathbb{F}$ if $Av = \\lambda v$. The eigenspace $E_\\lambda = \\ker(A - \\lambda I)$ consists of $0$ together with all eigenvectors for $\\lambda$. The algebraic multiplicity of $\\lambda$ is the multiplicity of $\\lambda$ as a root of $p_A(t) = \\det(tI - A)$; its geometric multiplicity is $\\dim E_\\lambda$. The matrix $A$ is diagonalizable over $\\mathbb{F}$ if $A = P D P^{-1}$ for some invertible $P$ and diagonal $D \\in \\mathbb{F}^{n \\times n}$.",
                    "Type the objects in “Finding eigenvalues and eigenspaces” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Compute eigenvalues and eigenvectors of small matrices and describe eigenspaces explicitly.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Eigenvalues, Eigenvectors and Diagonalization” and verify Diagonal shift does not mutate input values."
                ],
                "result": "A complete answer identifies all objects in “Finding eigenvalues and eigenspaces”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Eigenvalues, Eigenvectors and Diagonalization”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Eigenvalues, Eigenvectors and Diagonalization” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, eigenvalues and eigenvectors, the characteristic polynomial, eigenspaces, algebraic and geometric multiplicity, and criteria for diagonalizability determines how pipelines behave at scale. Eigenvalues solve det(tI − A) = 0; eigenspaces are kernels of A − λI; diagonalizability means having n independent eigenvectors, equivalently matching algebraic and geometric multiplicities.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Finding eigenvalues and eigenspaces”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Finding eigenvalues and eigenspaces”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, eigenvalues and eigenvectors, the characteristic polynomial, eigenspaces, algebraic and geometric multiplicity, and criteria for diagonalizability determines how pipelines behave at scale. Eigenvalues solve det(tI − A) = 0; eigenspaces are kernels of A − λI; diagonalizability means having n independent eigenvectors, equivalently matching algebraic and geometric multiplicities.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Finding eigenvalues and eigenspaces”. The lesson's worked example “Eigenvalues, eigenspaces and diagonalization” provides the canonical calculation: $p_A(t) = (4-t)(3-t) - 2 = t^2 - 7t + 10 = (t-5)(t-2)$, so $\\lambda_1 = 5$, $\\lambda_2 = 2$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Eigenvalues, Eigenvectors and Diagonalization”: Do not confuse algebraic and geometric multiplicity: repeated eigenvalues do not automatically prevent diagonalizability. The identity matrix has $\\lambda = 1$ with algebraic multiplicity $n$ and geometric multiplicity $n$, and it is already diagonal. A real matrix can also have nonreal eigenvalues (for example the rotation $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ has $p(t) = t^2 + 1$), so diagonalizability over $\\mathbb{R}$ requires the characteristic polynomial to split and all multiplicities to match. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Eigenvalues, Eigenvectors and Diagonalization” to compute the diagnostic; check that Diagonal shift does not mutate input values. Also verify: Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative."
                ],
                "result": "The worked diagnostic connects “Finding eigenvalues and eigenspaces” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Finding eigenvalues and eigenspaces” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Eigenvalues, Eigenvectors and Diagonalization”: Do not confuse algebraic and geometric multiplicity: repeated eigenvalues do not automatically prevent diagonalizability. The identity matrix has $\\lambda = 1$ with algebraic multiplicity $n$ and geometric multiplicity $n$, and it is already diagonal. A real matrix can also have nonreal eigenvalues (for example the rotation $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ has $p(t) = t^2 + 1$), so diagonalizability over $\\mathbb{R}$ requires the characteristic polynomial to split and all multiplicities to match.",
            "Skipping the type, domain or quantifier audit for “Eigenvalues, Eigenvectors and Diagonalization”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Eigenvalues, Eigenvectors and Diagonalization”: Diagonal shift does not mutate input values."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Eigenvalues, Eigenvectors and Diagonalization”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Finding eigenvalues and eigenspaces”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Finding eigenvalues and eigenspaces” asserts in “Eigenvalues, Eigenvectors and Diagonalization”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: Let $A \\in \\mathbb{F}^{n \\times n}$. A nonzero vector $v \\in \\mathbb{F}^n$ is an eigenvector with eigenvalue $\\lambda \\in \\mathbb{F}$ if $Av = \\lambda v$. The eigenspace $E_\\lambda = \\ker(A - \\lambda I)$ consists of $0$ together with all eigenvectors for $\\lambda$. The algebraic multiplicity of $\\lambda$ is the multiplicity of $\\lambda$ as a root of $p_A(t) = \\det(tI - A)$; its geometric multiplicity is $\\dim E_\\lambda$. The matrix $A$ is diagonalizable over $\\mathbb{F}$ if $A = P D P^{-1}$ for some invertible $P$ and diagonal $D \\in \\mathbb{F}^{n \\times n}$.",
                                "Read the display “Finding eigenvalues and eigenspaces” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Compute eigenvalues and eigenvectors of small matrices and describe eigenspaces explicitly. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Finding eigenvalues and eigenspaces” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Finding eigenvalues and eigenspaces” in “Eigenvalues, Eigenvectors and Diagonalization”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Finding eigenvalues and eigenspaces”. Use the first objective as a checklist: Compute eigenvalues and eigenvectors of small matrices and describe eigenspaces explicitly.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Eigenvalues, Eigenvectors and Diagonalization”: Do not confuse algebraic and geometric multiplicity: repeated eigenvalues do not automatically prevent diagonalizability. The identity matrix has $\\lambda = 1$ with algebraic multiplicity $n$ and geometric multiplicity $n$, and it is already diagonal. A real matrix can also have nonreal eigenvalues (for example the rotation $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ has $p(t) = t^2 + 1$), so diagonalizability over $\\mathbb{R}$ requires the characteristic polynomial to split and all multiplicities to match.",
                                "Repair the argument by restoring the missing hypothesis before applying “Finding eigenvalues and eigenspaces”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Finding eigenvalues and eigenspaces” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Eigenvalues, Eigenvectors and Diagonalization” is not a single formula but a chain of precise implications: Compute eigenvalues and eigenvectors of small matrices and describe eigenspaces explicitly.",
                                "Distinguish algebraic and geometric multiplicity and decide whether a matrix is diagonalizable.",
                                "Eigenvalues solve det(tI − A) = 0; eigenspaces are kernels of A − λI; diagonalizability means having n independent eigenvectors, equivalently matching algebraic and geometric multiplicities.",
                                "Package the derivation as the display “Finding eigenvalues and eigenspaces”, then verify that the final step matches the formal anchor: Let $A \\in \\mathbb{F}^{n \\times n}$. A nonzero vector $v \\in \\mathbb{F}^n$ is an eigenvector with eigenvalue $\\lambda \\in \\mathbb{F}$ if $Av = \\lambda v$. The eigenspace $E_\\lambda = \\ker(A - \\lambda I)$ consists of $0$ together with all eigenvectors for $\\lambda$. The algebraic multiplicity of $\\lambda$ is the multiplicity of $\\lambda$ as a root of $p_A(t) = \\det(tI - A)$; its geometric multiplicity is $\\dim E_\\lambda$. The matrix $A$ is diagonalizable over $\\mathbb{F}$ if $A = P D P^{-1}$ for some invertible $P$ and diagonal $D \\in \\mathbb{F}^{n \\times n}$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Finding eigenvalues and eigenspaces” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Eigenvalues, eigenspaces and diagonalization” is correct by matching each of its transitions to “Finding eigenvalues and eigenspaces”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Eigenvalues, eigenspaces and diagonalization” obtains: Check: $\\operatorname{tr}(A) = 7 = 5 + 2$ and $\\det(A) = 12 - 2 = 10 = 5 \\cdot 2$.",
                                "Each transition must respect the types and hypotheses in “Finding eigenvalues and eigenspaces”. The subtle failure to test is: Watch the hidden hypothesis in “Eigenvalues, Eigenvectors and Diagonalization”: Do not confuse algebraic and geometric multiplicity: repeated eigenvalues do not automatically prevent diagonalizability. The identity matrix has $\\lambda = 1$ with algebraic multiplicity $n$ and geometric multiplicity $n$, and it is already diagonal. A real matrix can also have nonreal eigenvalues (for example the rotation $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ has $p(t) = t^2 + 1$), so diagonalizability over $\\mathbb{R}$ requires the characteristic polynomial to split and all multiplicities to match.",
                                "Implement or outline the diagnostic in “Coding lab: Eigenvalues, Eigenvectors and Diagonalization”. Verify Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative."
                            ],
                            "result": "The audit matches every transition of “Eigenvalues, eigenspaces and diagonalization” to “Finding eigenvalues and eigenspaces”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Eigenvalues, Eigenvectors and Diagonalization” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Eigenvalues, Eigenvectors and Diagonalization”: Do not confuse algebraic and geometric multiplicity: repeated eigenvalues do not automatically prevent diagonalizability. The identity matrix has $\\lambda = 1$ with algebraic multiplicity $n$ and geometric multiplicity $n$, and it is already diagonal. A real matrix can also have nonreal eigenvalues (for example the rotation $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ has $p(t) = t^2 + 1$), so diagonalizability over $\\mathbb{R}$ requires the characteristic polynomial to split and all multiplicities to match.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Finding eigenvalues and eigenspaces” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Finding eigenvalues and eigenspaces” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Finding eigenvalues and eigenspaces”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Eigenvalues, eigenspaces and diagonalization” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Eigenvalues, eigenspaces and diagonalization”, whose outcome is: Check: $\\operatorname{tr}(A) = 7 = 5 + 2$ and $\\det(A) = 12 - 2 = 10 = 5 \\cdot 2$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Finding eigenvalues and eigenspaces”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Diagonal shift does not mutate input values."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Finding eigenvalues and eigenspaces”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Eigenvalues, Eigenvectors and Diagonalization” into a concrete modelling task. The lesson's connection is: “In modern machine learning, eigenvalues and eigenvectors, the characteristic polynomial, eigenspaces, algebraic and geometric multiplicity, and criteria for diagonalizability determines how pipelines behave at scale. Eigenvalues solve det(tI − A) = 0; eigenspaces are kernels of A − λI; diagonalizability means having n independent eigenvectors, equivalently matching algebraic and geometric multiplicities.” Specify the data or distribution, the quantity computed using “Finding eigenvalues and eigenspaces”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, eigenvalues and eigenvectors, the characteristic polynomial, eigenspaces, algebraic and geometric multiplicity, and criteria for diagonalizability determines how pipelines behave at scale. Eigenvalues solve det(tI − A) = 0; eigenspaces are kernels of A − λI; diagonalizability means having n independent eigenvectors, equivalently matching algebraic and geometric multiplicities.",
                                "Map every component of the model to an object in “Finding eigenvalues and eigenspaces”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Eigenvalues, Eigenvectors and Diagonalization”. Validate it with: Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Eigenvalues, Eigenvectors and Diagonalization”: Do not confuse algebraic and geometric multiplicity: repeated eigenvalues do not automatically prevent diagonalizability. The identity matrix has $\\lambda = 1$ with algebraic multiplicity $n$ and geometric multiplicity $n$, and it is already diagonal. A real matrix can also have nonreal eigenvalues (for example the rotation $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ has $p(t) = t^2 + 1$), so diagonalizability over $\\mathbb{R}$ requires the characteristic polynomial to split and all multiplicities to match.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Finding eigenvalues and eigenspaces”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Eigenvalues, Eigenvectors and Diagonalization”. Choose one prerequisite idea from Eigenvalues, Spectral Theory & SVD, combine it explicitly with “Finding eigenvalues and eigenspaces”, implement or outline “Coding lab: Eigenvalues, Eigenvectors and Diagonalization”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Eigenvalues, eigenvectors, multiplicities and diagonalizability; Schur triangularization, Jordan normal form and matrix functions; the spectral theorem, Rayleigh quotients and Courant–Fischer; the singular value decomposition, pseudoinverse and Eckart–Young; generalized eigenproblems, positive definiteness and matrix perturbation bounds.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Finding eigenvalues and eigenspaces” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Eigenvalues, Eigenvectors and Diagonalization” and run the checks: Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Eigenvalues, Eigenvectors and Diagonalization”: Do not confuse algebraic and geometric multiplicity: repeated eigenvalues do not automatically prevent diagonalizability. The identity matrix has $\\lambda = 1$ with algebraic multiplicity $n$ and geometric multiplicity $n$, and it is already diagonal. A real matrix can also have nonreal eigenvalues (for example the rotation $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ has $p(t) = t^2 + 1$), so diagonalizability over $\\mathbb{R}$ requires the characteristic polynomial to split and all multiplicities to match.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Eigenvalues, Spectral Theory & SVD to “Finding eigenvalues and eigenspaces”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L6.2": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Spectral theory explains how a linear operator behaves when it is iterated, inverted or compressed. Eigenvectors expose invariant directions, Schur and Jordan forms describe non-normal behavior, the spectral theorem diagonalizes Hermitian operators, and the SVD separates domain geometry from codomain geometry. For “Schur Form, Jordan Blocks, Matrix Functions and Stability”, anchor every manipulation in the display labelled “Powers from Jordan blocks (with Nᵏ = 0)”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: State Schur triangularization and read eigenvalues from the triangular factor. Use Jordan blocks to compute powers and analytic functions of a matrix. Classify stability of A^k and e^{tA} from eigenvalues and Jordan structure.",
                    "A compact orientation is this: Schur and Jordan forms reduce matrix powers and analytic functions to blocks; discrete stability is governed by the spectral radius, continuous stability by eigenvalue real parts together with Jordan block size on the imaginary axis. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Always connect an algebraic eigendecomposition to an action on vectors and to conditioning. Check multiplicities, normality and singular-value ordering, and test low-rank approximations against the Eckart–Young error; spectral intuition is what makes PCA, whitening and stability analysis predictable rather than magical. The danger with “Schur Form, Jordan Blocks, Matrix Functions and Stability” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Powers via an eigenbasis”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Schur Form, Jordan Blocks, Matrix Functions and Stability”, labelled “Powers from Jordan blocks (with Nᵏ = 0)”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Powers from Jordan blocks (with Nᵏ = 0)”.",
                "steps": [
                    "Formal anchor: Let $A \\in \\mathbb{C}^{n \\times n}$. Then $A^k \\to 0$ as $k \\to \\infty$ iff $\\rho(A) < 1$, and in that case $(I - A)^{-1} = \\sum_{k=0}^{\\infty} A^k$. If $\\rho(A) > 1$, then $\\|A^k\\|$ is unbounded. If $\\rho(A) = 1$, powers are bounded iff every eigenvalue of modulus $1$ has only $1 \\times 1$ Jordan blocks; otherwise they grow polynomially. For the continuous-time flow, $e^{tA} \\to 0$ as $t \\to \\infty$ iff every eigenvalue has strictly negative real part, and $e^{tA}$ is bounded on $[0, \\infty)$ iff every eigenvalue has nonpositive real part and the purely imaginary eigenvalues are semisimple.",
                    "Type the objects in “Powers from Jordan blocks (with Nᵏ = 0)” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: State Schur triangularization and read eigenvalues from the triangular factor.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Schur Form, Jordan Blocks, Matrix Functions and Stability” and verify Diagonal shift does not mutate input values."
                ],
                "result": "A complete answer identifies all objects in “Powers from Jordan blocks (with Nᵏ = 0)”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Schur Form, Jordan Blocks, Matrix Functions and Stability”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Schur Form, Jordan Blocks, Matrix Functions and Stability” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, unitary Schur triangularization, the Jordan normal form, functional calculus for matrix functions, powers and stability criteria for discrete and continuous dynamics determines how pipelines behave at scale. Schur and Jordan forms reduce matrix powers and analytic functions to blocks; discrete stability is governed by the spectral radius, continuous stability by eigenvalue real parts together with Jordan block size on the imaginary axis.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Powers from Jordan blocks (with Nᵏ = 0)”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Powers from Jordan blocks (with Nᵏ = 0)”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, unitary Schur triangularization, the Jordan normal form, functional calculus for matrix functions, powers and stability criteria for discrete and continuous dynamics determines how pipelines behave at scale. Schur and Jordan forms reduce matrix powers and analytic functions to blocks; discrete stability is governed by the spectral radius, continuous stability by eigenvalue real parts together with Jordan block size on the imaginary axis.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Powers from Jordan blocks (with Nᵏ = 0)”. The lesson's worked example “Powers via an eigenbasis” provides the canonical calculation: $B = Q \\operatorname{diag}(3,1) Q^T$ with $Q = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Schur Form, Jordan Blocks, Matrix Functions and Stability”: A small norm is not required for decay: $\\begin{pmatrix} 0 & 100 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho = 0$ and square zero, so its powers vanish even though its operator norm is $100$. Conversely, $\\|A\\| < 1$ implies $\\rho(A) < 1$ and is sufficient for $A^k \\to 0$, but it is stronger than necessary. Also, over $\\mathbb{R}$ a real matrix can fail to have a real Schur form with only real diagonal entries; complex conjugate eigenvalues appear in $2 \\times 2$ rotation-scaling blocks. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Schur Form, Jordan Blocks, Matrix Functions and Stability” to compute the diagnostic; check that Diagonal shift does not mutate input values. Also verify: Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative."
                ],
                "result": "The worked diagnostic connects “Powers from Jordan blocks (with Nᵏ = 0)” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Powers from Jordan blocks (with Nᵏ = 0)” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Schur Form, Jordan Blocks, Matrix Functions and Stability”: A small norm is not required for decay: $\\begin{pmatrix} 0 & 100 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho = 0$ and square zero, so its powers vanish even though its operator norm is $100$. Conversely, $\\|A\\| < 1$ implies $\\rho(A) < 1$ and is sufficient for $A^k \\to 0$, but it is stronger than necessary. Also, over $\\mathbb{R}$ a real matrix can fail to have a real Schur form with only real diagonal entries; complex conjugate eigenvalues appear in $2 \\times 2$ rotation-scaling blocks.",
            "Skipping the type, domain or quantifier audit for “Schur Form, Jordan Blocks, Matrix Functions and Stability”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Schur Form, Jordan Blocks, Matrix Functions and Stability”: Diagonal shift does not mutate input values."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Schur Form, Jordan Blocks, Matrix Functions and Stability”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Powers from Jordan blocks (with Nᵏ = 0)”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Powers from Jordan blocks (with Nᵏ = 0)” asserts in “Schur Form, Jordan Blocks, Matrix Functions and Stability”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: Let $A \\in \\mathbb{C}^{n \\times n}$. Then $A^k \\to 0$ as $k \\to \\infty$ iff $\\rho(A) < 1$, and in that case $(I - A)^{-1} = \\sum_{k=0}^{\\infty} A^k$. If $\\rho(A) > 1$, then $\\|A^k\\|$ is unbounded. If $\\rho(A) = 1$, powers are bounded iff every eigenvalue of modulus $1$ has only $1 \\times 1$ Jordan blocks; otherwise they grow polynomially. For the continuous-time flow, $e^{tA} \\to 0$ as $t \\to \\infty$ iff every eigenvalue has strictly negative real part, and $e^{tA}$ is bounded on $[0, \\infty)$ iff every eigenvalue has nonpositive real part and the purely imaginary eigenvalues are semisimple.",
                                "Read the display “Powers from Jordan blocks (with Nᵏ = 0)” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: State Schur triangularization and read eigenvalues from the triangular factor. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Powers from Jordan blocks (with Nᵏ = 0)” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Powers from Jordan blocks (with Nᵏ = 0)” in “Schur Form, Jordan Blocks, Matrix Functions and Stability”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Powers from Jordan blocks (with Nᵏ = 0)”. Use the first objective as a checklist: State Schur triangularization and read eigenvalues from the triangular factor.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Schur Form, Jordan Blocks, Matrix Functions and Stability”: A small norm is not required for decay: $\\begin{pmatrix} 0 & 100 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho = 0$ and square zero, so its powers vanish even though its operator norm is $100$. Conversely, $\\|A\\| < 1$ implies $\\rho(A) < 1$ and is sufficient for $A^k \\to 0$, but it is stronger than necessary. Also, over $\\mathbb{R}$ a real matrix can fail to have a real Schur form with only real diagonal entries; complex conjugate eigenvalues appear in $2 \\times 2$ rotation-scaling blocks.",
                                "Repair the argument by restoring the missing hypothesis before applying “Powers from Jordan blocks (with Nᵏ = 0)”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Powers from Jordan blocks (with Nᵏ = 0)” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Schur Form, Jordan Blocks, Matrix Functions and Stability” is not a single formula but a chain of precise implications: State Schur triangularization and read eigenvalues from the triangular factor.",
                                "Use Jordan blocks to compute powers and analytic functions of a matrix.",
                                "Schur and Jordan forms reduce matrix powers and analytic functions to blocks; discrete stability is governed by the spectral radius, continuous stability by eigenvalue real parts together with Jordan block size on the imaginary axis.",
                                "Package the derivation as the display “Powers from Jordan blocks (with Nᵏ = 0)”, then verify that the final step matches the formal anchor: Let $A \\in \\mathbb{C}^{n \\times n}$. Then $A^k \\to 0$ as $k \\to \\infty$ iff $\\rho(A) < 1$, and in that case $(I - A)^{-1} = \\sum_{k=0}^{\\infty} A^k$. If $\\rho(A) > 1$, then $\\|A^k\\|$ is unbounded. If $\\rho(A) = 1$, powers are bounded iff every eigenvalue of modulus $1$ has only $1 \\times 1$ Jordan blocks; otherwise they grow polynomially. For the continuous-time flow, $e^{tA} \\to 0$ as $t \\to \\infty$ iff every eigenvalue has strictly negative real part, and $e^{tA}$ is bounded on $[0, \\infty)$ iff every eigenvalue has nonpositive real part and the purely imaginary eigenvalues are semisimple."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Powers from Jordan blocks (with Nᵏ = 0)” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Powers via an eigenbasis” is correct by matching each of its transitions to “Powers from Jordan blocks (with Nᵏ = 0)”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Powers via an eigenbasis” obtains: Dividing by $3^k$ gives $\\frac{1}{2}\\begin{pmatrix} 1 + 3^{-k} & 1 - 3^{-k} \\\\ 1 - 3^{-k} & 1 + 3^{-k} \\end{pmatrix} \\to \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix} = q_1 q_1^T$, the orthogonal projection onto the dominant eigenvector.",
                                "Each transition must respect the types and hypotheses in “Powers from Jordan blocks (with Nᵏ = 0)”. The subtle failure to test is: Watch the hidden hypothesis in “Schur Form, Jordan Blocks, Matrix Functions and Stability”: A small norm is not required for decay: $\\begin{pmatrix} 0 & 100 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho = 0$ and square zero, so its powers vanish even though its operator norm is $100$. Conversely, $\\|A\\| < 1$ implies $\\rho(A) < 1$ and is sufficient for $A^k \\to 0$, but it is stronger than necessary. Also, over $\\mathbb{R}$ a real matrix can fail to have a real Schur form with only real diagonal entries; complex conjugate eigenvalues appear in $2 \\times 2$ rotation-scaling blocks.",
                                "Implement or outline the diagnostic in “Coding lab: Schur Form, Jordan Blocks, Matrix Functions and Stability”. Verify Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative."
                            ],
                            "result": "The audit matches every transition of “Powers via an eigenbasis” to “Powers from Jordan blocks (with Nᵏ = 0)”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Schur Form, Jordan Blocks, Matrix Functions and Stability” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Schur Form, Jordan Blocks, Matrix Functions and Stability”: A small norm is not required for decay: $\\begin{pmatrix} 0 & 100 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho = 0$ and square zero, so its powers vanish even though its operator norm is $100$. Conversely, $\\|A\\| < 1$ implies $\\rho(A) < 1$ and is sufficient for $A^k \\to 0$, but it is stronger than necessary. Also, over $\\mathbb{R}$ a real matrix can fail to have a real Schur form with only real diagonal entries; complex conjugate eigenvalues appear in $2 \\times 2$ rotation-scaling blocks.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Powers from Jordan blocks (with Nᵏ = 0)” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Powers from Jordan blocks (with Nᵏ = 0)” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Powers from Jordan blocks (with Nᵏ = 0)”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Powers via an eigenbasis” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Powers via an eigenbasis”, whose outcome is: Dividing by $3^k$ gives $\\frac{1}{2}\\begin{pmatrix} 1 + 3^{-k} & 1 - 3^{-k} \\\\ 1 - 3^{-k} & 1 + 3^{-k} \\end{pmatrix} \\to \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix} = q_1 q_1^T$, the orthogonal projection onto the dominant eigenvector.",
                                "Perturb a single input or parameter and read the predicted scaling from “Powers from Jordan blocks (with Nᵏ = 0)”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Diagonal shift does not mutate input values."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Powers from Jordan blocks (with Nᵏ = 0)”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Schur Form, Jordan Blocks, Matrix Functions and Stability” into a concrete modelling task. The lesson's connection is: “In modern machine learning, unitary Schur triangularization, the Jordan normal form, functional calculus for matrix functions, powers and stability criteria for discrete and continuous dynamics determines how pipelines behave at scale. Schur and Jordan forms reduce matrix powers and analytic functions to blocks; discrete stability is governed by the spectral radius, continuous stability by eigenvalue real parts together with Jordan block size on the imaginary axis.” Specify the data or distribution, the quantity computed using “Powers from Jordan blocks (with Nᵏ = 0)”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, unitary Schur triangularization, the Jordan normal form, functional calculus for matrix functions, powers and stability criteria for discrete and continuous dynamics determines how pipelines behave at scale. Schur and Jordan forms reduce matrix powers and analytic functions to blocks; discrete stability is governed by the spectral radius, continuous stability by eigenvalue real parts together with Jordan block size on the imaginary axis.",
                                "Map every component of the model to an object in “Powers from Jordan blocks (with Nᵏ = 0)”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Schur Form, Jordan Blocks, Matrix Functions and Stability”. Validate it with: Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Schur Form, Jordan Blocks, Matrix Functions and Stability”: A small norm is not required for decay: $\\begin{pmatrix} 0 & 100 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho = 0$ and square zero, so its powers vanish even though its operator norm is $100$. Conversely, $\\|A\\| < 1$ implies $\\rho(A) < 1$ and is sufficient for $A^k \\to 0$, but it is stronger than necessary. Also, over $\\mathbb{R}$ a real matrix can fail to have a real Schur form with only real diagonal entries; complex conjugate eigenvalues appear in $2 \\times 2$ rotation-scaling blocks.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Powers from Jordan blocks (with Nᵏ = 0)”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Schur Form, Jordan Blocks, Matrix Functions and Stability”. Choose one prerequisite idea from Eigenvalues, Spectral Theory & SVD, combine it explicitly with “Powers from Jordan blocks (with Nᵏ = 0)”, implement or outline “Coding lab: Schur Form, Jordan Blocks, Matrix Functions and Stability”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Eigenvalues, eigenvectors, multiplicities and diagonalizability; Schur triangularization, Jordan normal form and matrix functions; the spectral theorem, Rayleigh quotients and Courant–Fischer; the singular value decomposition, pseudoinverse and Eckart–Young; generalized eigenproblems, positive definiteness and matrix perturbation bounds.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Powers from Jordan blocks (with Nᵏ = 0)” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Schur Form, Jordan Blocks, Matrix Functions and Stability” and run the checks: Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Schur Form, Jordan Blocks, Matrix Functions and Stability”: A small norm is not required for decay: $\\begin{pmatrix} 0 & 100 \\\\ 0 & 0 \\end{pmatrix}$ has $\\rho = 0$ and square zero, so its powers vanish even though its operator norm is $100$. Conversely, $\\|A\\| < 1$ implies $\\rho(A) < 1$ and is sufficient for $A^k \\to 0$, but it is stronger than necessary. Also, over $\\mathbb{R}$ a real matrix can fail to have a real Schur form with only real diagonal entries; complex conjugate eigenvalues appear in $2 \\times 2$ rotation-scaling blocks.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Eigenvalues, Spectral Theory & SVD to “Powers from Jordan blocks (with Nᵏ = 0)”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L6.3": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Spectral theory explains how a linear operator behaves when it is iterated, inverted or compressed. Eigenvectors expose invariant directions, Schur and Jordan forms describe non-normal behavior, the spectral theorem diagonalizes Hermitian operators, and the SVD separates domain geometry from codomain geometry. For “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”, anchor every manipulation in the display labelled “Orthogonal diagonalization of a real symmetric matrix”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Use the spectral theorem to write a Hermitian matrix as a weighted sum of orthogonal rank-one projections. Prove and apply Rayleigh quotient bounds and identify equality cases. State and use the Courant–Fischer min–max characterization of ordered eigenvalues.",
                    "A compact orientation is this: Hermitian matrices have real spectra and orthonormal eigenbases; the Rayleigh quotient averages eigenvalues with squared eigen-coordinates, so its extrema and min–max principles recover the ordered eigenvalues. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Always connect an algebraic eigendecomposition to an action on vectors and to conditioning. Check multiplicities, normality and singular-value ordering, and test low-rank approximations against the Eckart–Young error; spectral intuition is what makes PCA, whitening and stability analysis predictable rather than magical. The danger with “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Orthogonal diagonalization and quadratic form”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”, labelled “Orthogonal diagonalization of a real symmetric matrix”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Orthogonal diagonalization of a real symmetric matrix”.",
                "steps": [
                    "Formal anchor: A matrix $A \\in \\mathbb{C}^{n \\times n}$ is Hermitian if $A^* = \\overline{A}^T = A$; a real Hermitian matrix is symmetric ($A^T = A$). It is unitarily diagonalizable if $A = U \\Lambda U^*$ with $U$ unitary and $\\Lambda$ diagonal. The Rayleigh quotient of a Hermitian matrix is $R_A(x) = \\frac{x^* A x}{x^* x}$ for $0 \\ne x \\in \\mathbb{C}^n$.",
                    "Type the objects in “Orthogonal diagonalization of a real symmetric matrix” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Use the spectral theorem to write a Hermitian matrix as a weighted sum of orthogonal rank-one projections.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients” and verify Diagonal shift does not mutate input values."
                ],
                "result": "A complete answer identifies all objects in “Orthogonal diagonalization of a real symmetric matrix”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, symmetric and Hermitian matrices, orthogonal/unitary diagonalization, the Rayleigh quotient, extremal eigenvalue characterizations and Courant–Fischer min–max determines how pipelines behave at scale. Hermitian matrices have real spectra and orthonormal eigenbases; the Rayleigh quotient averages eigenvalues with squared eigen-coordinates, so its extrema and min–max principles recover the ordered eigenvalues.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Orthogonal diagonalization of a real symmetric matrix”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Orthogonal diagonalization of a real symmetric matrix”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, symmetric and Hermitian matrices, orthogonal/unitary diagonalization, the Rayleigh quotient, extremal eigenvalue characterizations and Courant–Fischer min–max determines how pipelines behave at scale. Hermitian matrices have real spectra and orthonormal eigenbases; the Rayleigh quotient averages eigenvalues with squared eigen-coordinates, so its extrema and min–max principles recover the ordered eigenvalues.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Orthogonal diagonalization of a real symmetric matrix”. The lesson's worked example “Orthogonal diagonalization and quadratic form” provides the canonical calculation: $p_A(t) = (3-t)^2 - 1 = (t-2)(t-4)$, so $\\lambda_1 = 2$ with $q_1 = \\frac{1}{\\sqrt{2}}(1,-1)^T$ and $\\lambda_2 = 4$ with $q_2 = \\frac{1}{\\sqrt{2}}(1,1)^T$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”: Rayleigh bounds rely on $A$ being Hermitian. For the non-symmetric matrix $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ both eigenvalues are $0$, yet $R_A((1,1)^T) = \\frac{1}{2} > 0 = \\lambda_{\\max}$. For non-Hermitian matrices the quadratic form is governed by the numerical range, not the spectrum, and eigenvectors need not be orthogonal. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients” to compute the diagnostic; check that Diagonal shift does not mutate input values. Also verify: Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative."
                ],
                "result": "The worked diagnostic connects “Orthogonal diagonalization of a real symmetric matrix” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Orthogonal diagonalization of a real symmetric matrix” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”: Rayleigh bounds rely on $A$ being Hermitian. For the non-symmetric matrix $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ both eigenvalues are $0$, yet $R_A((1,1)^T) = \\frac{1}{2} > 0 = \\lambda_{\\max}$. For non-Hermitian matrices the quadratic form is governed by the numerical range, not the spectrum, and eigenvectors need not be orthogonal.",
            "Skipping the type, domain or quantifier audit for “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”: Diagonal shift does not mutate input values."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Orthogonal diagonalization of a real symmetric matrix”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Orthogonal diagonalization of a real symmetric matrix” asserts in “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: A matrix $A \\in \\mathbb{C}^{n \\times n}$ is Hermitian if $A^* = \\overline{A}^T = A$; a real Hermitian matrix is symmetric ($A^T = A$). It is unitarily diagonalizable if $A = U \\Lambda U^*$ with $U$ unitary and $\\Lambda$ diagonal. The Rayleigh quotient of a Hermitian matrix is $R_A(x) = \\frac{x^* A x}{x^* x}$ for $0 \\ne x \\in \\mathbb{C}^n$.",
                                "Read the display “Orthogonal diagonalization of a real symmetric matrix” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Use the spectral theorem to write a Hermitian matrix as a weighted sum of orthogonal rank-one projections. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Orthogonal diagonalization of a real symmetric matrix” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Orthogonal diagonalization of a real symmetric matrix” in “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Orthogonal diagonalization of a real symmetric matrix”. Use the first objective as a checklist: Use the spectral theorem to write a Hermitian matrix as a weighted sum of orthogonal rank-one projections.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”: Rayleigh bounds rely on $A$ being Hermitian. For the non-symmetric matrix $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ both eigenvalues are $0$, yet $R_A((1,1)^T) = \\frac{1}{2} > 0 = \\lambda_{\\max}$. For non-Hermitian matrices the quadratic form is governed by the numerical range, not the spectrum, and eigenvectors need not be orthogonal.",
                                "Repair the argument by restoring the missing hypothesis before applying “Orthogonal diagonalization of a real symmetric matrix”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Orthogonal diagonalization of a real symmetric matrix” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients” is not a single formula but a chain of precise implications: Use the spectral theorem to write a Hermitian matrix as a weighted sum of orthogonal rank-one projections.",
                                "Prove and apply Rayleigh quotient bounds and identify equality cases.",
                                "Hermitian matrices have real spectra and orthonormal eigenbases; the Rayleigh quotient averages eigenvalues with squared eigen-coordinates, so its extrema and min–max principles recover the ordered eigenvalues.",
                                "Package the derivation as the display “Orthogonal diagonalization of a real symmetric matrix”, then verify that the final step matches the formal anchor: A matrix $A \\in \\mathbb{C}^{n \\times n}$ is Hermitian if $A^* = \\overline{A}^T = A$; a real Hermitian matrix is symmetric ($A^T = A$). It is unitarily diagonalizable if $A = U \\Lambda U^*$ with $U$ unitary and $\\Lambda$ diagonal. The Rayleigh quotient of a Hermitian matrix is $R_A(x) = \\frac{x^* A x}{x^* x}$ for $0 \\ne x \\in \\mathbb{C}^n$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Orthogonal diagonalization of a real symmetric matrix” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Orthogonal diagonalization and quadratic form” is correct by matching each of its transitions to “Orthogonal diagonalization of a real symmetric matrix”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Orthogonal diagonalization and quadratic form” obtains: With $x = Q y$, $q(Qy) = (Qy)^T A (Qy) = y^T Q^T A Q y = 2y_1^2 + 4y_2^2$.",
                                "Each transition must respect the types and hypotheses in “Orthogonal diagonalization of a real symmetric matrix”. The subtle failure to test is: Watch the hidden hypothesis in “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”: Rayleigh bounds rely on $A$ being Hermitian. For the non-symmetric matrix $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ both eigenvalues are $0$, yet $R_A((1,1)^T) = \\frac{1}{2} > 0 = \\lambda_{\\max}$. For non-Hermitian matrices the quadratic form is governed by the numerical range, not the spectrum, and eigenvectors need not be orthogonal.",
                                "Implement or outline the diagnostic in “Coding lab: Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”. Verify Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative."
                            ],
                            "result": "The audit matches every transition of “Orthogonal diagonalization and quadratic form” to “Orthogonal diagonalization of a real symmetric matrix”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”: Rayleigh bounds rely on $A$ being Hermitian. For the non-symmetric matrix $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ both eigenvalues are $0$, yet $R_A((1,1)^T) = \\frac{1}{2} > 0 = \\lambda_{\\max}$. For non-Hermitian matrices the quadratic form is governed by the numerical range, not the spectrum, and eigenvectors need not be orthogonal.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Orthogonal diagonalization of a real symmetric matrix” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Orthogonal diagonalization of a real symmetric matrix” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Orthogonal diagonalization of a real symmetric matrix”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Orthogonal diagonalization and quadratic form” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Orthogonal diagonalization and quadratic form”, whose outcome is: With $x = Q y$, $q(Qy) = (Qy)^T A (Qy) = y^T Q^T A Q y = 2y_1^2 + 4y_2^2$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Orthogonal diagonalization of a real symmetric matrix”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Diagonal shift does not mutate input values."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Orthogonal diagonalization of a real symmetric matrix”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients” into a concrete modelling task. The lesson's connection is: “In modern machine learning, symmetric and Hermitian matrices, orthogonal/unitary diagonalization, the Rayleigh quotient, extremal eigenvalue characterizations and Courant–Fischer min–max determines how pipelines behave at scale. Hermitian matrices have real spectra and orthonormal eigenbases; the Rayleigh quotient averages eigenvalues with squared eigen-coordinates, so its extrema and min–max principles recover the ordered eigenvalues.” Specify the data or distribution, the quantity computed using “Orthogonal diagonalization of a real symmetric matrix”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, symmetric and Hermitian matrices, orthogonal/unitary diagonalization, the Rayleigh quotient, extremal eigenvalue characterizations and Courant–Fischer min–max determines how pipelines behave at scale. Hermitian matrices have real spectra and orthonormal eigenbases; the Rayleigh quotient averages eigenvalues with squared eigen-coordinates, so its extrema and min–max principles recover the ordered eigenvalues.",
                                "Map every component of the model to an object in “Orthogonal diagonalization of a real symmetric matrix”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”. Validate it with: Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”: Rayleigh bounds rely on $A$ being Hermitian. For the non-symmetric matrix $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ both eigenvalues are $0$, yet $R_A((1,1)^T) = \\frac{1}{2} > 0 = \\lambda_{\\max}$. For non-Hermitian matrices the quadratic form is governed by the numerical range, not the spectrum, and eigenvectors need not be orthogonal.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Orthogonal diagonalization of a real symmetric matrix”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”. Choose one prerequisite idea from Eigenvalues, Spectral Theory & SVD, combine it explicitly with “Orthogonal diagonalization of a real symmetric matrix”, implement or outline “Coding lab: Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Eigenvalues, eigenvectors, multiplicities and diagonalizability; Schur triangularization, Jordan normal form and matrix functions; the spectral theorem, Rayleigh quotients and Courant–Fischer; the singular value decomposition, pseudoinverse and Eckart–Young; generalized eigenproblems, positive definiteness and matrix perturbation bounds.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Orthogonal diagonalization of a real symmetric matrix” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients” and run the checks: Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Hermitian Matrices, the Spectral Theorem and Rayleigh Quotients”: Rayleigh bounds rely on $A$ being Hermitian. For the non-symmetric matrix $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ both eigenvalues are $0$, yet $R_A((1,1)^T) = \\frac{1}{2} > 0 = \\lambda_{\\max}$. For non-Hermitian matrices the quadratic form is governed by the numerical range, not the spectrum, and eigenvectors need not be orthogonal.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Eigenvalues, Spectral Theory & SVD to “Orthogonal diagonalization of a real symmetric matrix”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L6.4": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Spectral theory explains how a linear operator behaves when it is iterated, inverted or compressed. Eigenvectors expose invariant directions, Schur and Jordan forms describe non-normal behavior, the spectral theorem diagonalizes Hermitian operators, and the SVD separates domain geometry from codomain geometry. For “The Singular Value Decomposition and Low-Rank Approximation”, anchor every manipulation in the display labelled “How A acts on singular vectors”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Compute the SVD of a small matrix from the eigendecomposition of AᵀA or AAᵀ. Interpret singular values as semiaxis lengths of the image ellipsoid and identify the four singular subspaces. Apply the Eckart–Young theorem to find best rank-k approximations and their errors.",
                    "A compact orientation is this: The SVD diagonalizes any linear map via orthogonal bases with nonnegative singular values; it reveals rank, operator and Frobenius norms, singular subspaces, and yields optimal low-rank approximations by truncation. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Always connect an algebraic eigendecomposition to an action on vectors and to conditioning. Check multiplicities, normality and singular-value ordering, and test low-rank approximations against the Eckart–Young error; spectral intuition is what makes PCA, whitening and stability analysis predictable rather than magical. The danger with “The Singular Value Decomposition and Low-Rank Approximation” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “SVD and best rank-one approximation”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “The Singular Value Decomposition and Low-Rank Approximation”, labelled “How A acts on singular vectors”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “How A acts on singular vectors”.",
                "steps": [
                    "Formal anchor: Let $A \\in \\mathbb{F}^{m \\times n}$. A singular value decomposition is a factorization $A = U \\Sigma V^*$ with $U$ and $V$ unitary (orthogonal when $\\mathbb{F} = \\mathbb{R}$) and $\\Sigma \\in \\mathbb{R}^{m \\times n}$ having nonnegative diagonal entries $\\sigma_1 \\ge \\dots \\ge \\sigma_p \\ge 0$, $p = \\min(m,n)$, and zeros elsewhere. The numbers $\\sigma_i$ are the singular values, the columns $u_i$ of $U$ are left singular vectors, and the columns $v_i$ of $V$ are right singular vectors. The compact SVD retains only the $r = \\operatorname{rank}(A)$ positive singular values.",
                    "Type the objects in “How A acts on singular vectors” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Compute the SVD of a small matrix from the eigendecomposition of AᵀA or AAᵀ.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: The Singular Value Decomposition and Low-Rank Approximation” and verify Diagonal shift does not mutate input values."
                ],
                "result": "A complete answer identifies all objects in “How A acts on singular vectors”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: The Singular Value Decomposition and Low-Rank Approximation”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “The Singular Value Decomposition and Low-Rank Approximation” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, existence and structure of the SVD, singular subspaces, geometric meaning, rank via singular values, and the Eckart–Young optimal low-rank approximation theorem determines how pipelines behave at scale. The SVD diagonalizes any linear map via orthogonal bases with nonnegative singular values; it reveals rank, operator and Frobenius norms, singular subspaces, and yields optimal low-rank approximations by truncation.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “How A acts on singular vectors”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “How A acts on singular vectors”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, existence and structure of the SVD, singular subspaces, geometric meaning, rank via singular values, and the Eckart–Young optimal low-rank approximation theorem determines how pipelines behave at scale. The SVD diagonalizes any linear map via orthogonal bases with nonnegative singular values; it reveals rank, operator and Frobenius norms, singular subspaces, and yields optimal low-rank approximations by truncation.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “How A acts on singular vectors”. The lesson's worked example “SVD and best rank-one approximation” provides the canonical calculation: $A^T A = \\operatorname{diag}(9,4)$, so $\\sigma_1 = 3$ with $v_1 = (1,0)^T$ and $\\sigma_2 = 2$ with $v_2 = (0,1)^T$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “The Singular Value Decomposition and Low-Rank Approximation”: Singular values are always nonnegative; they are not eigenvalues of $A$ (for example $A = \\operatorname{diag}(2,-3)$ has eigenvalues $2, -3$ but singular values $3, 2$). Singular vectors are not unique when a singular value is repeated or zero, since any orthonormal basis of the corresponding singular subspace works. And the Eckart–Young optimum is the truncated SVD: an arbitrary rank-$k$ matrix with the right rank is not automatically near-optimal. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: The Singular Value Decomposition and Low-Rank Approximation” to compute the diagnostic; check that Diagonal shift does not mutate input values. Also verify: Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative."
                ],
                "result": "The worked diagnostic connects “How A acts on singular vectors” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “How A acts on singular vectors” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “The Singular Value Decomposition and Low-Rank Approximation”: Singular values are always nonnegative; they are not eigenvalues of $A$ (for example $A = \\operatorname{diag}(2,-3)$ has eigenvalues $2, -3$ but singular values $3, 2$). Singular vectors are not unique when a singular value is repeated or zero, since any orthonormal basis of the corresponding singular subspace works. And the Eckart–Young optimum is the truncated SVD: an arbitrary rank-$k$ matrix with the right rank is not automatically near-optimal.",
            "Skipping the type, domain or quantifier audit for “The Singular Value Decomposition and Low-Rank Approximation”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: The Singular Value Decomposition and Low-Rank Approximation”: Diagonal shift does not mutate input values."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “The Singular Value Decomposition and Low-Rank Approximation”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “How A acts on singular vectors”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “How A acts on singular vectors” asserts in “The Singular Value Decomposition and Low-Rank Approximation”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: Let $A \\in \\mathbb{F}^{m \\times n}$. A singular value decomposition is a factorization $A = U \\Sigma V^*$ with $U$ and $V$ unitary (orthogonal when $\\mathbb{F} = \\mathbb{R}$) and $\\Sigma \\in \\mathbb{R}^{m \\times n}$ having nonnegative diagonal entries $\\sigma_1 \\ge \\dots \\ge \\sigma_p \\ge 0$, $p = \\min(m,n)$, and zeros elsewhere. The numbers $\\sigma_i$ are the singular values, the columns $u_i$ of $U$ are left singular vectors, and the columns $v_i$ of $V$ are right singular vectors. The compact SVD retains only the $r = \\operatorname{rank}(A)$ positive singular values.",
                                "Read the display “How A acts on singular vectors” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Compute the SVD of a small matrix from the eigendecomposition of AᵀA or AAᵀ. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “How A acts on singular vectors” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “How A acts on singular vectors” in “The Singular Value Decomposition and Low-Rank Approximation”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “How A acts on singular vectors”. Use the first objective as a checklist: Compute the SVD of a small matrix from the eigendecomposition of AᵀA or AAᵀ.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “The Singular Value Decomposition and Low-Rank Approximation”: Singular values are always nonnegative; they are not eigenvalues of $A$ (for example $A = \\operatorname{diag}(2,-3)$ has eigenvalues $2, -3$ but singular values $3, 2$). Singular vectors are not unique when a singular value is repeated or zero, since any orthonormal basis of the corresponding singular subspace works. And the Eckart–Young optimum is the truncated SVD: an arbitrary rank-$k$ matrix with the right rank is not automatically near-optimal.",
                                "Repair the argument by restoring the missing hypothesis before applying “How A acts on singular vectors”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “How A acts on singular vectors” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “The Singular Value Decomposition and Low-Rank Approximation” is not a single formula but a chain of precise implications: Compute the SVD of a small matrix from the eigendecomposition of AᵀA or AAᵀ.",
                                "Interpret singular values as semiaxis lengths of the image ellipsoid and identify the four singular subspaces.",
                                "The SVD diagonalizes any linear map via orthogonal bases with nonnegative singular values; it reveals rank, operator and Frobenius norms, singular subspaces, and yields optimal low-rank approximations by truncation.",
                                "Package the derivation as the display “How A acts on singular vectors”, then verify that the final step matches the formal anchor: Let $A \\in \\mathbb{F}^{m \\times n}$. A singular value decomposition is a factorization $A = U \\Sigma V^*$ with $U$ and $V$ unitary (orthogonal when $\\mathbb{F} = \\mathbb{R}$) and $\\Sigma \\in \\mathbb{R}^{m \\times n}$ having nonnegative diagonal entries $\\sigma_1 \\ge \\dots \\ge \\sigma_p \\ge 0$, $p = \\min(m,n)$, and zeros elsewhere. The numbers $\\sigma_i$ are the singular values, the columns $u_i$ of $U$ are left singular vectors, and the columns $v_i$ of $V$ are right singular vectors. The compact SVD retains only the $r = \\operatorname{rank}(A)$ positive singular values."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “How A acts on singular vectors” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “SVD and best rank-one approximation” is correct by matching each of its transitions to “How A acts on singular vectors”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “SVD and best rank-one approximation” obtains: Its spectral norm is $2 = \\sigma_2$ and its Frobenius norm is $\\sqrt{4} = 2$, both matching Eckart–Young and $\\sigma_2 = 2$.",
                                "Each transition must respect the types and hypotheses in “How A acts on singular vectors”. The subtle failure to test is: Watch the hidden hypothesis in “The Singular Value Decomposition and Low-Rank Approximation”: Singular values are always nonnegative; they are not eigenvalues of $A$ (for example $A = \\operatorname{diag}(2,-3)$ has eigenvalues $2, -3$ but singular values $3, 2$). Singular vectors are not unique when a singular value is repeated or zero, since any orthonormal basis of the corresponding singular subspace works. And the Eckart–Young optimum is the truncated SVD: an arbitrary rank-$k$ matrix with the right rank is not automatically near-optimal.",
                                "Implement or outline the diagnostic in “Coding lab: The Singular Value Decomposition and Low-Rank Approximation”. Verify Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative."
                            ],
                            "result": "The audit matches every transition of “SVD and best rank-one approximation” to “How A acts on singular vectors”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “The Singular Value Decomposition and Low-Rank Approximation” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “The Singular Value Decomposition and Low-Rank Approximation”: Singular values are always nonnegative; they are not eigenvalues of $A$ (for example $A = \\operatorname{diag}(2,-3)$ has eigenvalues $2, -3$ but singular values $3, 2$). Singular vectors are not unique when a singular value is repeated or zero, since any orthonormal basis of the corresponding singular subspace works. And the Eckart–Young optimum is the truncated SVD: an arbitrary rank-$k$ matrix with the right rank is not automatically near-optimal.",
                                "Construct a concrete object that keeps every remaining hypothesis of “How A acts on singular vectors” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “How A acts on singular vectors” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “How A acts on singular vectors”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “SVD and best rank-one approximation” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “SVD and best rank-one approximation”, whose outcome is: Its spectral norm is $2 = \\sigma_2$ and its Frobenius norm is $\\sqrt{4} = 2$, both matching Eckart–Young and $\\sigma_2 = 2$.",
                                "Perturb a single input or parameter and read the predicted scaling from “How A acts on singular vectors”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Diagonal shift does not mutate input values."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “How A acts on singular vectors”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “The Singular Value Decomposition and Low-Rank Approximation” into a concrete modelling task. The lesson's connection is: “In modern machine learning, existence and structure of the SVD, singular subspaces, geometric meaning, rank via singular values, and the Eckart–Young optimal low-rank approximation theorem determines how pipelines behave at scale. The SVD diagonalizes any linear map via orthogonal bases with nonnegative singular values; it reveals rank, operator and Frobenius norms, singular subspaces, and yields optimal low-rank approximations by truncation.” Specify the data or distribution, the quantity computed using “How A acts on singular vectors”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, existence and structure of the SVD, singular subspaces, geometric meaning, rank via singular values, and the Eckart–Young optimal low-rank approximation theorem determines how pipelines behave at scale. The SVD diagonalizes any linear map via orthogonal bases with nonnegative singular values; it reveals rank, operator and Frobenius norms, singular subspaces, and yields optimal low-rank approximations by truncation.",
                                "Map every component of the model to an object in “How A acts on singular vectors”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: The Singular Value Decomposition and Low-Rank Approximation”. Validate it with: Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “The Singular Value Decomposition and Low-Rank Approximation”: Singular values are always nonnegative; they are not eigenvalues of $A$ (for example $A = \\operatorname{diag}(2,-3)$ has eigenvalues $2, -3$ but singular values $3, 2$). Singular vectors are not unique when a singular value is repeated or zero, since any orthonormal basis of the corresponding singular subspace works. And the Eckart–Young optimum is the truncated SVD: an arbitrary rank-$k$ matrix with the right rank is not automatically near-optimal.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “How A acts on singular vectors”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “The Singular Value Decomposition and Low-Rank Approximation”. Choose one prerequisite idea from Eigenvalues, Spectral Theory & SVD, combine it explicitly with “How A acts on singular vectors”, implement or outline “Coding lab: The Singular Value Decomposition and Low-Rank Approximation”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Eigenvalues, eigenvectors, multiplicities and diagonalizability; Schur triangularization, Jordan normal form and matrix functions; the spectral theorem, Rayleigh quotients and Courant–Fischer; the singular value decomposition, pseudoinverse and Eckart–Young; generalized eigenproblems, positive definiteness and matrix perturbation bounds.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “How A acts on singular vectors” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: The Singular Value Decomposition and Low-Rank Approximation” and run the checks: Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “The Singular Value Decomposition and Low-Rank Approximation”: Singular values are always nonnegative; they are not eigenvalues of $A$ (for example $A = \\operatorname{diag}(2,-3)$ has eigenvalues $2, -3$ but singular values $3, 2$). Singular vectors are not unique when a singular value is repeated or zero, since any orthonormal basis of the corresponding singular subspace works. And the Eckart–Young optimum is the truncated SVD: an arbitrary rank-$k$ matrix with the right rank is not automatically near-optimal.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Eigenvalues, Spectral Theory & SVD to “How A acts on singular vectors”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L6.5": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Spectral theory explains how a linear operator behaves when it is iterated, inverted or compressed. Eigenvectors expose invariant directions, Schur and Jordan forms describe non-normal behavior, the spectral theorem diagonalizes Hermitian operators, and the SVD separates domain geometry from codomain geometry. For “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”, anchor every manipulation in the display labelled “Penrose equations”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Define and compute the pseudoinverse from the SVD and verify its projection and least-squares properties. Reduce a definite generalized eigenproblem Ax = λBx to a standard Hermitian eigenproblem. Apply Weyl perturbation bounds and explain why nonnormal matrices can be highly sensitive.",
                    "A compact orientation is this: The pseudoinverse extends inversion via the SVD and selects minimum-norm least-squares solutions; definite generalized eigenproblems reduce to Hermitian ones via B⁻¹ᐟ², positive definiteness is equivalent to positive spectrum, and perturbation bounds are linear for Hermitian but can degrade for nonnormal matrices. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Always connect an algebraic eigendecomposition to an action on vectors and to conditioning. Check multiplicities, normality and singular-value ordering, and test low-rank approximations against the Eckart–Young error; spectral intuition is what makes PCA, whitening and stability analysis predictable rather than magical. The danger with “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Pseudoinverse and minimum-norm least squares”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”, labelled “Penrose equations”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Penrose equations”.",
                "steps": [
                    "Formal anchor: Let $A = U \\Sigma V^*$ be an SVD and define $\\Sigma^+$ by replacing each positive diagonal entry $\\sigma_i$ with $1/\\sigma_i$ and leaving zeros unchanged; then $A^+ = V \\Sigma^+ U^* \\in \\mathbb{F}^{n \\times m}$. For Hermitian $A, B \\in \\mathbb{C}^{n \\times n}$ with $B \\succ 0$, the generalized eigenproblem is $A x = \\lambda B x$ with $x \\ne 0$. A Hermitian matrix $A$ is positive definite if $x^* A x > 0$ for every nonzero $x$, and positive semidefinite if $x^* A x \\ge 0$ for every $x$.",
                    "Type the objects in “Penrose equations” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Define and compute the pseudoinverse from the SVD and verify its projection and least-squares properties.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation” and verify Diagonal shift does not mutate input values."
                ],
                "result": "A complete answer identifies all objects in “Penrose equations”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, the Moore–Penrose pseudoinverse via SVD and minimum-norm least squares, symmetric definite generalized eigenproblems, positive definite matrices, and Weyl-type perturbation bounds determines how pipelines behave at scale. The pseudoinverse extends inversion via the SVD and selects minimum-norm least-squares solutions; definite generalized eigenproblems reduce to Hermitian ones via B⁻¹ᐟ², positive definiteness is equivalent to positive spectrum, and perturbation bounds are linear for Hermitian but can degrade for nonnormal matrices.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Penrose equations”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Penrose equations”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, the Moore–Penrose pseudoinverse via SVD and minimum-norm least squares, symmetric definite generalized eigenproblems, positive definite matrices, and Weyl-type perturbation bounds determines how pipelines behave at scale. The pseudoinverse extends inversion via the SVD and selects minimum-norm least-squares solutions; definite generalized eigenproblems reduce to Hermitian ones via B⁻¹ᐟ², positive definiteness is equivalent to positive spectrum, and perturbation bounds are linear for Hermitian but can degrade for nonnormal matrices.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Penrose equations”. The lesson's worked example “Pseudoinverse and minimum-norm least squares” provides the canonical calculation: $A = u v^T$ with $u = v = (1,2)^T$ has $\\|u\\| = \\|v\\| = \\sqrt{5}$, so $\\sigma_1 = 5$, $u_1 = \\frac{1}{\\sqrt{5}}(1,2)^T$, $v_1 = \\frac{1}{\\sqrt{5}}(1,2)^T$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”: The formula $A^+ = (A^T A)^{-1} A^T$ only applies when $A$ has full column rank; for a rank-deficient or underdetermined $A$, $A^T A$ is singular and the pseudoinverse must be built from the SVD (or $A^+ = A^T(A A^T)^{-1}$ if $A$ has full row rank). Also, positive eigenvalues alone do not make a non-symmetric matrix positive definite: quadratic forms $x^T A x$ depend only on the symmetric part $\\frac{1}{2}(A + A^T)$. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation” to compute the diagnostic; check that Diagonal shift does not mutate input values. Also verify: Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative."
                ],
                "result": "The worked diagnostic connects “Penrose equations” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Penrose equations” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”: The formula $A^+ = (A^T A)^{-1} A^T$ only applies when $A$ has full column rank; for a rank-deficient or underdetermined $A$, $A^T A$ is singular and the pseudoinverse must be built from the SVD (or $A^+ = A^T(A A^T)^{-1}$ if $A$ has full row rank). Also, positive eigenvalues alone do not make a non-symmetric matrix positive definite: quadratic forms $x^T A x$ depend only on the symmetric part $\\frac{1}{2}(A + A^T)$.",
            "Skipping the type, domain or quantifier audit for “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”: Diagonal shift does not mutate input values."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Penrose equations”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Penrose equations” asserts in “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: Let $A = U \\Sigma V^*$ be an SVD and define $\\Sigma^+$ by replacing each positive diagonal entry $\\sigma_i$ with $1/\\sigma_i$ and leaving zeros unchanged; then $A^+ = V \\Sigma^+ U^* \\in \\mathbb{F}^{n \\times m}$. For Hermitian $A, B \\in \\mathbb{C}^{n \\times n}$ with $B \\succ 0$, the generalized eigenproblem is $A x = \\lambda B x$ with $x \\ne 0$. A Hermitian matrix $A$ is positive definite if $x^* A x > 0$ for every nonzero $x$, and positive semidefinite if $x^* A x \\ge 0$ for every $x$.",
                                "Read the display “Penrose equations” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Define and compute the pseudoinverse from the SVD and verify its projection and least-squares properties. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Penrose equations” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Penrose equations” in “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Penrose equations”. Use the first objective as a checklist: Define and compute the pseudoinverse from the SVD and verify its projection and least-squares properties.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”: The formula $A^+ = (A^T A)^{-1} A^T$ only applies when $A$ has full column rank; for a rank-deficient or underdetermined $A$, $A^T A$ is singular and the pseudoinverse must be built from the SVD (or $A^+ = A^T(A A^T)^{-1}$ if $A$ has full row rank). Also, positive eigenvalues alone do not make a non-symmetric matrix positive definite: quadratic forms $x^T A x$ depend only on the symmetric part $\\frac{1}{2}(A + A^T)$.",
                                "Repair the argument by restoring the missing hypothesis before applying “Penrose equations”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Penrose equations” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation” is not a single formula but a chain of precise implications: Define and compute the pseudoinverse from the SVD and verify its projection and least-squares properties.",
                                "Reduce a definite generalized eigenproblem Ax = λBx to a standard Hermitian eigenproblem.",
                                "The pseudoinverse extends inversion via the SVD and selects minimum-norm least-squares solutions; definite generalized eigenproblems reduce to Hermitian ones via B⁻¹ᐟ², positive definiteness is equivalent to positive spectrum, and perturbation bounds are linear for Hermitian but can degrade for nonnormal matrices.",
                                "Package the derivation as the display “Penrose equations”, then verify that the final step matches the formal anchor: Let $A = U \\Sigma V^*$ be an SVD and define $\\Sigma^+$ by replacing each positive diagonal entry $\\sigma_i$ with $1/\\sigma_i$ and leaving zeros unchanged; then $A^+ = V \\Sigma^+ U^* \\in \\mathbb{F}^{n \\times m}$. For Hermitian $A, B \\in \\mathbb{C}^{n \\times n}$ with $B \\succ 0$, the generalized eigenproblem is $A x = \\lambda B x$ with $x \\ne 0$. A Hermitian matrix $A$ is positive definite if $x^* A x > 0$ for every nonzero $x$, and positive semidefinite if $x^* A x \\ge 0$ for every $x$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Penrose equations” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Pseudoinverse and minimum-norm least squares” is correct by matching each of its transitions to “Penrose equations”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Pseudoinverse and minimum-norm least squares” obtains: Also $x^+$ is parallel to $(1,2)^T$ and hence has minimal norm among all solutions of $x_1 + 2x_2 = 3/5$.",
                                "Each transition must respect the types and hypotheses in “Penrose equations”. The subtle failure to test is: Watch the hidden hypothesis in “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”: The formula $A^+ = (A^T A)^{-1} A^T$ only applies when $A$ has full column rank; for a rank-deficient or underdetermined $A$, $A^T A$ is singular and the pseudoinverse must be built from the SVD (or $A^+ = A^T(A A^T)^{-1}$ if $A$ has full row rank). Also, positive eigenvalues alone do not make a non-symmetric matrix positive definite: quadratic forms $x^T A x$ depend only on the symmetric part $\\frac{1}{2}(A + A^T)$.",
                                "Implement or outline the diagnostic in “Coding lab: Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”. Verify Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative."
                            ],
                            "result": "The audit matches every transition of “Pseudoinverse and minimum-norm least squares” to “Penrose equations”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”: The formula $A^+ = (A^T A)^{-1} A^T$ only applies when $A$ has full column rank; for a rank-deficient or underdetermined $A$, $A^T A$ is singular and the pseudoinverse must be built from the SVD (or $A^+ = A^T(A A^T)^{-1}$ if $A$ has full row rank). Also, positive eigenvalues alone do not make a non-symmetric matrix positive definite: quadratic forms $x^T A x$ depend only on the symmetric part $\\frac{1}{2}(A + A^T)$.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Penrose equations” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Penrose equations” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Penrose equations”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Pseudoinverse and minimum-norm least squares” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Pseudoinverse and minimum-norm least squares”, whose outcome is: Also $x^+$ is parallel to $(1,2)^T$ and hence has minimal norm among all solutions of $x_1 + 2x_2 = 3/5$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Penrose equations”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Diagonal shift does not mutate input values."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Penrose equations”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation” into a concrete modelling task. The lesson's connection is: “In modern machine learning, the Moore–Penrose pseudoinverse via SVD and minimum-norm least squares, symmetric definite generalized eigenproblems, positive definite matrices, and Weyl-type perturbation bounds determines how pipelines behave at scale. The pseudoinverse extends inversion via the SVD and selects minimum-norm least-squares solutions; definite generalized eigenproblems reduce to Hermitian ones via B⁻¹ᐟ², positive definiteness is equivalent to positive spectrum, and perturbation bounds are linear for Hermitian but can degrade for nonnormal matrices.” Specify the data or distribution, the quantity computed using “Penrose equations”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, the Moore–Penrose pseudoinverse via SVD and minimum-norm least squares, symmetric definite generalized eigenproblems, positive definite matrices, and Weyl-type perturbation bounds determines how pipelines behave at scale. The pseudoinverse extends inversion via the SVD and selects minimum-norm least-squares solutions; definite generalized eigenproblems reduce to Hermitian ones via B⁻¹ᐟ², positive definiteness is equivalent to positive spectrum, and perturbation bounds are linear for Hermitian but can degrade for nonnormal matrices.",
                                "Map every component of the model to an object in “Penrose equations”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”. Validate it with: Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”: The formula $A^+ = (A^T A)^{-1} A^T$ only applies when $A$ has full column rank; for a rank-deficient or underdetermined $A$, $A^T A$ is singular and the pseudoinverse must be built from the SVD (or $A^+ = A^T(A A^T)^{-1}$ if $A$ has full row rank). Also, positive eigenvalues alone do not make a non-symmetric matrix positive definite: quadratic forms $x^T A x$ depend only on the symmetric part $\\frac{1}{2}(A + A^T)$.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Penrose equations”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”. Choose one prerequisite idea from Eigenvalues, Spectral Theory & SVD, combine it explicitly with “Penrose equations”, implement or outline “Coding lab: Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Eigenvalues, eigenvectors, multiplicities and diagonalizability; Schur triangularization, Jordan normal form and matrix functions; the spectral theorem, Rayleigh quotients and Courant–Fischer; the singular value decomposition, pseudoinverse and Eckart–Young; generalized eigenproblems, positive definiteness and matrix perturbation bounds.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Penrose equations” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation” and run the checks: Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Pseudoinverse, Generalized Eigenproblems and Matrix Perturbation”: The formula $A^+ = (A^T A)^{-1} A^T$ only applies when $A$ has full column rank; for a rank-deficient or underdetermined $A$, $A^T A$ is singular and the pseudoinverse must be built from the SVD (or $A^+ = A^T(A A^T)^{-1}$ if $A$ has full row rank). Also, positive eigenvalues alone do not make a non-symmetric matrix positive definite: quadratic forms $x^T A x$ depend only on the symmetric part $\\frac{1}{2}(A + A^T)$.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Eigenvalues, Spectral Theory & SVD to “Penrose equations”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "C6": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Spectral theory explains how a linear operator behaves when it is iterated, inverted or compressed. Eigenvectors expose invariant directions, Schur and Jordan forms describe non-normal behavior, the spectral theorem diagonalizes Hermitian operators, and the SVD separates domain geometry from codomain geometry. For “Checkpoint: Eigenvalues, Spectral Theory & SVD”, anchor every manipulation in the display labelled “Rayleigh bounds”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Compute eigenvalues, eigenvectors, SVDs and low-rank approximations accurately by hand. Prove Rayleigh quotient bounds and derive consequences of the Eckart–Young and Weyl bounds. Analyze low-rank adaptation parameterizations and spectral properties of covariance/embedding matrices.",
                    "A compact orientation is this: You can compute and verify eigenvalues, SVDs and rank-k approximations, prove Rayleigh/Weyl and Eckart–Young consequences, and use spectral structure to analyze low-rank updates and covariance matrices. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Always connect an algebraic eigendecomposition to an action on vectors and to conditioning. Check multiplicities, normality and singular-value ordering, and test low-rank approximations against the Eckart–Young error; spectral intuition is what makes PCA, whitening and stability analysis predictable rather than magical. The danger with “Checkpoint: Eigenvalues, Spectral Theory & SVD” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Proof: Rayleigh bounds and extreme eigenvalue perturbation”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Checkpoint: Eigenvalues, Spectral Theory & SVD”, labelled “Rayleigh bounds”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Rayleigh bounds”.",
                "steps": [
                    "Formal anchor: The central mechanism of “Checkpoint: Eigenvalues, Spectral Theory & SVD” is not a single formula but a chain of precise implications: Compute eigenvalues, eigenvectors, SVDs and low-rank approximations accurately by hand.",
                    "Type the objects in “Rayleigh bounds” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Compute eigenvalues, eigenvectors, SVDs and low-rank approximations accurately by hand.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Checkpoint: Eigenvalues, Spectral Theory & SVD” and verify Diagonal shift does not mutate input values."
                ],
                "result": "A complete answer identifies all objects in “Rayleigh bounds”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Checkpoint: Eigenvalues, Spectral Theory & SVD”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Checkpoint: Eigenvalues, Spectral Theory & SVD” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, mixed review of eigenvalues and diagonalization, Schur/Jordan structure and stability, Hermitian spectral theory and Rayleigh bounds, SVD and Eckart–Young, pseudoinverses, generalized eigenproblems and perturbation bounds determines how pipelines behave at scale. You can compute and verify eigenvalues, SVDs and rank-k approximations, prove Rayleigh/Weyl and Eckart–Young consequences, and use spectral structure to analyze low-rank updates and covariance matrices.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Rayleigh bounds”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Rayleigh bounds”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, mixed review of eigenvalues and diagonalization, Schur/Jordan structure and stability, Hermitian spectral theory and Rayleigh bounds, SVD and Eckart–Young, pseudoinverses, generalized eigenproblems and perturbation bounds determines how pipelines behave at scale. You can compute and verify eigenvalues, SVDs and rank-k approximations, prove Rayleigh/Weyl and Eckart–Young consequences, and use spectral structure to analyze low-rank updates and covariance matrices.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Rayleigh bounds”. The lesson's worked example “Proof: Rayleigh bounds and extreme eigenvalue perturbation” provides the canonical calculation: (a) Let $A = \\sum_i \\lambda_i u_i u_i^*$ with orthonormal eigenvectors.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Checkpoint: Eigenvalues, Spectral Theory & SVD”: Remember that singular values are nonnegative even when eigenvalues are negative, and that the pseudoinverse picks the minimum-norm least-squares solution rather than all of them. When applying Weyl/Eckart–Young, keep track of whether eigenvalue or singular value ordering is increasing or decreasing, and verify index shifts like $\\sigma_{k+1}$ versus $\\sigma_k$. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Checkpoint: Eigenvalues, Spectral Theory & SVD” to compute the diagnostic; check that Diagonal shift does not mutate input values. Also verify: Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative."
                ],
                "result": "The worked diagnostic connects “Rayleigh bounds” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Rayleigh bounds” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Checkpoint: Eigenvalues, Spectral Theory & SVD”: Remember that singular values are nonnegative even when eigenvalues are negative, and that the pseudoinverse picks the minimum-norm least-squares solution rather than all of them. When applying Weyl/Eckart–Young, keep track of whether eigenvalue or singular value ordering is increasing or decreasing, and verify index shifts like $\\sigma_{k+1}$ versus $\\sigma_k$.",
            "Skipping the type, domain or quantifier audit for “Checkpoint: Eigenvalues, Spectral Theory & SVD”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Checkpoint: Eigenvalues, Spectral Theory & SVD”: Diagonal shift does not mutate input values."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Checkpoint: Eigenvalues, Spectral Theory & SVD”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Rayleigh bounds”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Rayleigh bounds” asserts in “Checkpoint: Eigenvalues, Spectral Theory & SVD”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Checkpoint: Eigenvalues, Spectral Theory & SVD” is not a single formula but a chain of precise implications: Compute eigenvalues, eigenvectors, SVDs and low-rank approximations accurately by hand.",
                                "Read the display “Rayleigh bounds” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Compute eigenvalues, eigenvectors, SVDs and low-rank approximations accurately by hand. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Rayleigh bounds” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Rayleigh bounds” in “Checkpoint: Eigenvalues, Spectral Theory & SVD”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Rayleigh bounds”. Use the first objective as a checklist: Compute eigenvalues, eigenvectors, SVDs and low-rank approximations accurately by hand.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Checkpoint: Eigenvalues, Spectral Theory & SVD”: Remember that singular values are nonnegative even when eigenvalues are negative, and that the pseudoinverse picks the minimum-norm least-squares solution rather than all of them. When applying Weyl/Eckart–Young, keep track of whether eigenvalue or singular value ordering is increasing or decreasing, and verify index shifts like $\\sigma_{k+1}$ versus $\\sigma_k$.",
                                "Repair the argument by restoring the missing hypothesis before applying “Rayleigh bounds”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Rayleigh bounds” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Checkpoint: Eigenvalues, Spectral Theory & SVD” is not a single formula but a chain of precise implications: Compute eigenvalues, eigenvectors, SVDs and low-rank approximations accurately by hand.",
                                "Prove Rayleigh quotient bounds and derive consequences of the Eckart–Young and Weyl bounds.",
                                "You can compute and verify eigenvalues, SVDs and rank-k approximations, prove Rayleigh/Weyl and Eckart–Young consequences, and use spectral structure to analyze low-rank updates and covariance matrices.",
                                "Package the derivation as the display “Rayleigh bounds”, then verify that the final step matches the formal anchor: The central mechanism of “Checkpoint: Eigenvalues, Spectral Theory & SVD” is not a single formula but a chain of precise implications: Compute eigenvalues, eigenvectors, SVDs and low-rank approximations accurately by hand."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Rayleigh bounds” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Proof: Rayleigh bounds and extreme eigenvalue perturbation” is correct by matching each of its transitions to “Rayleigh bounds”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Proof: Rayleigh bounds and extreme eigenvalue perturbation” obtains: Equality in the upper bound requires $\\sum_i (\\lambda_{\\max} - \\lambda_i)|c_i|^2 = 0$, so $c_i = 0$ whenever $\\lambda_i < \\lambda_{\\max}$, i.e.",
                                "Each transition must respect the types and hypotheses in “Rayleigh bounds”. The subtle failure to test is: Watch the hidden hypothesis in “Checkpoint: Eigenvalues, Spectral Theory & SVD”: Remember that singular values are nonnegative even when eigenvalues are negative, and that the pseudoinverse picks the minimum-norm least-squares solution rather than all of them. When applying Weyl/Eckart–Young, keep track of whether eigenvalue or singular value ordering is increasing or decreasing, and verify index shifts like $\\sigma_{k+1}$ versus $\\sigma_k$.",
                                "Implement or outline the diagnostic in “Coding lab: Checkpoint: Eigenvalues, Spectral Theory & SVD”. Verify Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative."
                            ],
                            "result": "The audit matches every transition of “Proof: Rayleigh bounds and extreme eigenvalue perturbation” to “Rayleigh bounds”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Checkpoint: Eigenvalues, Spectral Theory & SVD” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Checkpoint: Eigenvalues, Spectral Theory & SVD”: Remember that singular values are nonnegative even when eigenvalues are negative, and that the pseudoinverse picks the minimum-norm least-squares solution rather than all of them. When applying Weyl/Eckart–Young, keep track of whether eigenvalue or singular value ordering is increasing or decreasing, and verify index shifts like $\\sigma_{k+1}$ versus $\\sigma_k$.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Rayleigh bounds” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Rayleigh bounds” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Rayleigh bounds”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Proof: Rayleigh bounds and extreme eigenvalue perturbation” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Proof: Rayleigh bounds and extreme eigenvalue perturbation”, whose outcome is: Equality in the upper bound requires $\\sum_i (\\lambda_{\\max} - \\lambda_i)|c_i|^2 = 0$, so $c_i = 0$ whenever $\\lambda_i < \\lambda_{\\max}$, i.e.",
                                "Perturb a single input or parameter and read the predicted scaling from “Rayleigh bounds”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Diagonal shift does not mutate input values."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Rayleigh bounds”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Checkpoint: Eigenvalues, Spectral Theory & SVD” into a concrete modelling task. The lesson's connection is: “In modern machine learning, mixed review of eigenvalues and diagonalization, Schur/Jordan structure and stability, Hermitian spectral theory and Rayleigh bounds, SVD and Eckart–Young, pseudoinverses, generalized eigenproblems and perturbation bounds determines how pipelines behave at scale. You can compute and verify eigenvalues, SVDs and rank-k approximations, prove Rayleigh/Weyl and Eckart–Young consequences, and use spectral structure to analyze low-rank updates and covariance matrices.” Specify the data or distribution, the quantity computed using “Rayleigh bounds”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, mixed review of eigenvalues and diagonalization, Schur/Jordan structure and stability, Hermitian spectral theory and Rayleigh bounds, SVD and Eckart–Young, pseudoinverses, generalized eigenproblems and perturbation bounds determines how pipelines behave at scale. You can compute and verify eigenvalues, SVDs and rank-k approximations, prove Rayleigh/Weyl and Eckart–Young consequences, and use spectral structure to analyze low-rank updates and covariance matrices.",
                                "Map every component of the model to an object in “Rayleigh bounds”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Checkpoint: Eigenvalues, Spectral Theory & SVD”. Validate it with: Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Checkpoint: Eigenvalues, Spectral Theory & SVD”: Remember that singular values are nonnegative even when eigenvalues are negative, and that the pseudoinverse picks the minimum-norm least-squares solution rather than all of them. When applying Weyl/Eckart–Young, keep track of whether eigenvalue or singular value ordering is increasing or decreasing, and verify index shifts like $\\sigma_{k+1}$ versus $\\sigma_k$.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Rayleigh bounds”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Checkpoint: Eigenvalues, Spectral Theory & SVD”. Choose one prerequisite idea from Eigenvalues, Spectral Theory & SVD, combine it explicitly with “Rayleigh bounds”, implement or outline “Coding lab: Checkpoint: Eigenvalues, Spectral Theory & SVD”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Eigenvalues, eigenvectors, multiplicities and diagonalizability; Schur triangularization, Jordan normal form and matrix functions; the spectral theorem, Rayleigh quotients and Courant–Fischer; the singular value decomposition, pseudoinverse and Eckart–Young; generalized eigenproblems, positive definiteness and matrix perturbation bounds.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Rayleigh bounds” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Checkpoint: Eigenvalues, Spectral Theory & SVD” and run the checks: Diagonal shift does not mutate input values; Eigenvalues satisfy sum = trace and product = determinant; Returns None for eigenvalues when the discriminant is negative",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Checkpoint: Eigenvalues, Spectral Theory & SVD”: Remember that singular values are nonnegative even when eigenvalues are negative, and that the pseudoinverse picks the minimum-norm least-squares solution rather than all of them. When applying Weyl/Eckart–Young, keep track of whether eigenvalue or singular value ordering is increasing or decreasing, and verify index shifts like $\\sigma_{k+1}$ versus $\\sigma_k$.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Eigenvalues, Spectral Theory & SVD to “Rayleigh bounds”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    }
};
