import type { DepthExpansion } from "@/lib/course/depth";

export const m3Expansion: Record<string, DepthExpansion> = {
    "L3.1": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Linear algebra is the geometry of superposition. Vector spaces isolate the operations that matter, subspaces describe constraints, bases turn abstract elements into coordinates, linear maps preserve superposition, and kernels and images measure information loss. Almost every neural-network layer is an instance of this vocabulary. For “Vector Spaces, Subspaces and Span”, anchor every manipulation in the display labelled “The span of a finite list of vectors”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Verify the vector-space axioms for concrete spaces of tuples, matrices, polynomials and functions. Prove that a subset is a subspace using the three-part subspace test. Decide whether a collection of vectors spans a given space and describe the span geometrically.",
                    "A compact orientation is this: A vector space is a set with compatible addition and scaling; subspaces are precisely the subsets closed under both operations, and span turns generators into the smallest subspace containing them. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Translate each abstract statement into a concrete small-dimensional example before proving it. Track which space every vector lives in, what the map does to a basis, and how dimensions balance; when a representation or embedding changes, ask whether the map is injective, surjective or invertible. The danger with “Vector Spaces, Subspaces and Span” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Subspace or not?”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Subspace test with a cubic",
                "prompt": "Decide whether $S=\\{p\\in P_3:p(1)=0\\}$ is a subspace of the polynomials of degree at most $3$. If yes, give its dimension and a basis.",
                "hint": "Test the zero polynomial, sums and scalar multiples; then use the factor theorem.",
                "steps": [
                    "The zero polynomial satisfies $0(1)=0$; if $p(1)=q(1)=0$ then $(p+q)(1)=0$ and $(\\lambda p)(1)=0$, so $S$ is a subspace.",
                    "$p(1)=0$ means $(x-1)$ divides $p$, so $p(x)=(x-1)q(x)$ with $\\deg q\\le2$.",
                    "A basis is $\\{(x-1),x(x-1),x^2(x-1)\\}$, so $\\dim S=3$ inside $\\dim P_3=4$."
                ],
                "result": "$S$ is a $3$-dimensional subspace with basis $\\{x-1,x(x-1),x^2(x-1)\\}$; the condition is one linear constraint on a $4$-dimensional space."
            },
            {
                "title": "Embedding table as a span",
                "prompt": "An embedding layer maps token $i$ to row $e_i\\in\\mathbb{R}^d$ of a matrix $E\\in\\mathbb{R}^{V\\times d}$. What is the set of all possible output vectors obtainable as linear combinations of the rows? When does it equal all of $\\mathbb{R}^d$?",
                "hint": "The set of linear combinations of rows is the row space of $E$, a subspace of $\\mathbb{R}^d$.",
                "steps": [
                    "All linear combinations of the $V$ rows form $\\operatorname{row}(E)\\subseteq\\mathbb{R}^d$.",
                    "Its dimension is $\\operatorname{rank}(E)\\le\\min(V,d)$.",
                    "It equals all of $\\mathbb{R}^d$ exactly when $\\operatorname{rank}(E)=d$, which requires $V\\ge d$; otherwise the layer can only produce vectors in a proper subspace."
                ],
                "result": "The reachable combinations form $\\operatorname{row}(E)$; it spans $\\mathbb{R}^d$ iff $\\operatorname{rank}(E)=d$ (in particular $V\\ge d$)."
            }
        ],
        "pitfalls": [
            "Applying “The span of a finite list of vectors” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Vector Spaces, Subspaces and Span”: A subset defined by an affine equation such as $2x - y = 1$ is not a subspace: it misses the zero vector. Subspaces must pass through the origin; this distinction returns as the difference between linear and affine maps.",
            "Skipping the type, domain or quantifier audit for “Vector Spaces, Subspaces and Span”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Vector Spaces, Subspaces and Span”: Dot product and norm agree with their definitions."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Vector Spaces, Subspaces and Span”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “The span of a finite list of vectors”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “The span of a finite list of vectors” asserts in “Vector Spaces, Subspaces and Span”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: A nonempty subset $W \\subseteq V$ is a subspace if and only if $W$ contains $0$, is closed under addition, and is closed under scalar multiplication. Then $W$ is itself a vector space under the inherited operations.",
                                "Read the display “The span of a finite list of vectors” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Verify the vector-space axioms for concrete spaces of tuples, matrices, polynomials and functions. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “The span of a finite list of vectors” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “The span of a finite list of vectors” in “Vector Spaces, Subspaces and Span”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “The span of a finite list of vectors”. Use the first objective as a checklist: Verify the vector-space axioms for concrete spaces of tuples, matrices, polynomials and functions.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Vector Spaces, Subspaces and Span”: A subset defined by an affine equation such as $2x - y = 1$ is not a subspace: it misses the zero vector. Subspaces must pass through the origin; this distinction returns as the difference between linear and affine maps.",
                                "Repair the argument by restoring the missing hypothesis before applying “The span of a finite list of vectors”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “The span of a finite list of vectors” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Vector Spaces, Subspaces and Span” is not a single formula but a chain of precise implications: Verify the vector-space axioms for concrete spaces of tuples, matrices, polynomials and functions.",
                                "Prove that a subset is a subspace using the three-part subspace test.",
                                "A vector space is a set with compatible addition and scaling; subspaces are precisely the subsets closed under both operations, and span turns generators into the smallest subspace containing them.",
                                "Package the derivation as the display “The span of a finite list of vectors”, then verify that the final step matches the formal anchor: A nonempty subset $W \\subseteq V$ is a subspace if and only if $W$ contains $0$, is closed under addition, and is closed under scalar multiplication. Then $W$ is itself a vector space under the inherited operations."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “The span of a finite list of vectors” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Subspace or not?” is correct by matching each of its transitions to “The span of a finite list of vectors”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Subspace or not?” obtains: $(1,0) \\in S$ and $(0,1) \\in S$, but $(1,1) \\notin S$ because $1 \\cdot 1 \\ne 0$. So $S$ is not a subspace; it is the union of two axes.",
                                "Each transition must respect the types and hypotheses in “The span of a finite list of vectors”. The subtle failure to test is: Watch the hidden hypothesis in “Vector Spaces, Subspaces and Span”: A subset defined by an affine equation such as $2x - y = 1$ is not a subspace: it misses the zero vector. Subspaces must pass through the origin; this distinction returns as the difference between linear and affine maps.",
                                "Implement or outline the diagnostic in “Coding lab: Vector Spaces, Subspaces and Span”. Verify Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2."
                            ],
                            "result": "The audit matches every transition of “Subspace or not?” to “The span of a finite list of vectors”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Vector Spaces, Subspaces and Span” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Vector Spaces, Subspaces and Span”: A subset defined by an affine equation such as $2x - y = 1$ is not a subspace: it misses the zero vector. Subspaces must pass through the origin; this distinction returns as the difference between linear and affine maps.",
                                "Construct a concrete object that keeps every remaining hypothesis of “The span of a finite list of vectors” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “The span of a finite list of vectors” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “The span of a finite list of vectors”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Subspace or not?” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Subspace or not?”, whose outcome is: $(1,0) \\in S$ and $(0,1) \\in S$, but $(1,1) \\notin S$ because $1 \\cdot 1 \\ne 0$. So $S$ is not a subspace; it is the union of two axes.",
                                "Perturb a single input or parameter and read the predicted scaling from “The span of a finite list of vectors”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Dot product and norm agree with their definitions."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “The span of a finite list of vectors”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Vector Spaces, Subspaces and Span” into a concrete modelling task. The lesson's connection is: “In modern machine learning, abstract vector spaces over the real and complex numbers, the subspace test, linear combinations and spanning sets determines how pipelines behave at scale. A vector space is a set with compatible addition and scaling; subspaces are precisely the subsets closed under both operations, and span turns generators into the smallest subspace containing them.” Specify the data or distribution, the quantity computed using “The span of a finite list of vectors”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, abstract vector spaces over the real and complex numbers, the subspace test, linear combinations and spanning sets determines how pipelines behave at scale. A vector space is a set with compatible addition and scaling; subspaces are precisely the subsets closed under both operations, and span turns generators into the smallest subspace containing them.",
                                "Map every component of the model to an object in “The span of a finite list of vectors”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Vector Spaces, Subspaces and Span”. Validate it with: Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Vector Spaces, Subspaces and Span”: A subset defined by an affine equation such as $2x - y = 1$ is not a subspace: it misses the zero vector. Subspaces must pass through the origin; this distinction returns as the difference between linear and affine maps.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “The span of a finite list of vectors”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Vector Spaces, Subspaces and Span”. Choose one prerequisite idea from Vector Spaces & Linear Maps, combine it explicitly with “The span of a finite list of vectors”, implement or outline “Coding lab: Vector Spaces, Subspaces and Span”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Vector spaces and subspaces, bases and dimension, linear maps and their matrix representations, rank–nullity, affine and dual spaces, direct sums, invariant subspaces and projections.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “The span of a finite list of vectors” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Vector Spaces, Subspaces and Span” and run the checks: Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Vector Spaces, Subspaces and Span”: A subset defined by an affine equation such as $2x - y = 1$ is not a subspace: it misses the zero vector. Subspaces must pass through the origin; this distinction returns as the difference between linear and affine maps.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Vector Spaces & Linear Maps to “The span of a finite list of vectors”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L3.2": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Linear algebra is the geometry of superposition. Vector spaces isolate the operations that matter, subspaces describe constraints, bases turn abstract elements into coordinates, linear maps preserve superposition, and kernels and images measure information loss. Almost every neural-network layer is an instance of this vocabulary. For “Linear Independence, Bases and Dimension”, anchor every manipulation in the display labelled “Change-of-basis transformation”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Test linear independence using the dependence equation. Find a basis and dimension of concrete subspaces of tuples, matrices and polynomials. Convert coordinates under a change of basis and explain why dimension is isomorphism-invariant.",
                    "A compact orientation is this: A basis removes redundancy and gives every vector unique coordinates; dimension counts the size of any basis, and changing basis is a linear coordinate transformation. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Translate each abstract statement into a concrete small-dimensional example before proving it. Track which space every vector lives in, what the map does to a basis, and how dimensions balance; when a representation or embedding changes, ask whether the map is injective, surjective or invertible. The danger with “Linear Independence, Bases and Dimension” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Independence in a function space”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Change of basis in a two-dimensional feature map",
                "prompt": "Let $B=((1,2),(0,1))$ and $C=((1,0),(1,1))$ be bases of $\\mathbb{R}^2$. Compute the change-of-basis matrix $P_{C\\leftarrow B}$ and find $[v]_C$ for $v=3(1,2)-1(0,1)$.",
                "hint": "Express each vector of $B$ in basis $C$, then multiply coordinates.",
                "steps": [
                    "Solve $a(1,0)+b(1,1)=(1,2)$: $a+b=1$, $b=2$, so $a=-1$; hence $[(1,2)]_C=(-1,2)^T$.",
                    "Solve $a(1,0)+b(1,1)=(0,1)$: $b=1$, $a=-1$, so $[(0,1)]_C=(-1,1)^T$.",
                    "Thus $P_{C\\leftarrow B}=\\begin{pmatrix}-1&-1\\\\2&1\\end{pmatrix}$; since $[v]_B=(3,-1)^T$, $[v]_C=P_{C\\leftarrow B}[v]_B=(-2,5)^T$."
                ],
                "result": "$P_{C\\leftarrow B}=\\begin{pmatrix}-1&-1\\\\2&1\\end{pmatrix}$ and $[v]_C=(-2,5)^T$."
            },
            {
                "title": "Rank of a one-hot feature matrix",
                "prompt": "A dataset stores $n=5$ examples with one-hot categorical features over $K=4$ categories plus a leading intercept column equal to $1$. What is the maximum possible rank of the $5\\times5$ design matrix, and what exact linear relation forces it?",
                "hint": "The intercept column is the sum of the four one-hot columns, so the columns are linearly dependent.",
                "steps": [
                    "Denoting the intercept column by $\\mathbf 1$ and one-hot columns by $d_1,\\dots,d_4$, every row satisfies $\\mathbf 1=d_1+d_2+d_3+d_4$.",
                    "Hence the five columns span at most four dimensions; if all four categories appear, the four one-hot columns are independent and the rank is exactly $4$.",
                    "Thus the maximum rank is $4$, not $5$; the missing fifth direction is the redundant intercept."
                ],
                "result": "Maximum rank is $4$; the exact column relation is $\\mathbf 1-\\sum_{j=1}^4d_j=0$, so the intercept is redundant."
            }
        ],
        "pitfalls": [
            "Applying “Change-of-basis transformation” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Linear Independence, Bases and Dimension”: The coordinate vector depends on the ordered basis, not only on the vector. Always state which basis the coordinates refer to and keep the order of basis vectors fixed.",
            "Skipping the type, domain or quantifier audit for “Linear Independence, Bases and Dimension”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Linear Independence, Bases and Dimension”: Dot product and norm agree with their definitions."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Linear Independence, Bases and Dimension”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Change-of-basis transformation”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Change-of-basis transformation” asserts in “Linear Independence, Bases and Dimension”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: If $V$ has a basis of $n$ vectors, every basis of $V$ has exactly $n$ vectors. The common number $n = \\dim V$ is the dimension of $V$, and any invertible linear map $V \\to W$ forces $\\dim V = \\dim W$.",
                                "Read the display “Change-of-basis transformation” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Test linear independence using the dependence equation. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Change-of-basis transformation” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Change-of-basis transformation” in “Linear Independence, Bases and Dimension”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Change-of-basis transformation”. Use the first objective as a checklist: Test linear independence using the dependence equation.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Linear Independence, Bases and Dimension”: The coordinate vector depends on the ordered basis, not only on the vector. Always state which basis the coordinates refer to and keep the order of basis vectors fixed.",
                                "Repair the argument by restoring the missing hypothesis before applying “Change-of-basis transformation”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Change-of-basis transformation” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Linear Independence, Bases and Dimension” is not a single formula but a chain of precise implications: Test linear independence using the dependence equation.",
                                "Find a basis and dimension of concrete subspaces of tuples, matrices and polynomials.",
                                "A basis removes redundancy and gives every vector unique coordinates; dimension counts the size of any basis, and changing basis is a linear coordinate transformation.",
                                "Package the derivation as the display “Change-of-basis transformation”, then verify that the final step matches the formal anchor: If $V$ has a basis of $n$ vectors, every basis of $V$ has exactly $n$ vectors. The common number $n = \\dim V$ is the dimension of $V$, and any invertible linear map $V \\to W$ forces $\\dim V = \\dim W$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Change-of-basis transformation” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Independence in a function space” is correct by matching each of its transitions to “Change-of-basis transformation”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Independence in a function space” obtains: If $a + bx + cx^2 = 0$ for all $x$, evaluating at $x = 0,1,-1$ gives $a = 0$, $a+b+c = 0$ and $a-b+c = 0$, hence $b = c = 0$. The polynomials are independent.",
                                "Each transition must respect the types and hypotheses in “Change-of-basis transformation”. The subtle failure to test is: Watch the hidden hypothesis in “Linear Independence, Bases and Dimension”: The coordinate vector depends on the ordered basis, not only on the vector. Always state which basis the coordinates refer to and keep the order of basis vectors fixed.",
                                "Implement or outline the diagnostic in “Coding lab: Linear Independence, Bases and Dimension”. Verify Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2."
                            ],
                            "result": "The audit matches every transition of “Independence in a function space” to “Change-of-basis transformation”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Linear Independence, Bases and Dimension” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Linear Independence, Bases and Dimension”: The coordinate vector depends on the ordered basis, not only on the vector. Always state which basis the coordinates refer to and keep the order of basis vectors fixed.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Change-of-basis transformation” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Change-of-basis transformation” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Change-of-basis transformation”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Independence in a function space” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Independence in a function space”, whose outcome is: If $a + bx + cx^2 = 0$ for all $x$, evaluating at $x = 0,1,-1$ gives $a = 0$, $a+b+c = 0$ and $a-b+c = 0$, hence $b = c = 0$. The polynomials are independent.",
                                "Perturb a single input or parameter and read the predicted scaling from “Change-of-basis transformation”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Dot product and norm agree with their definitions."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Change-of-basis transformation”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Linear Independence, Bases and Dimension” into a concrete modelling task. The lesson's connection is: “In modern machine learning, linear independence, bases, coordinates, dimension, isomorphisms and change of basis as a change of coordinates determines how pipelines behave at scale. A basis removes redundancy and gives every vector unique coordinates; dimension counts the size of any basis, and changing basis is a linear coordinate transformation.” Specify the data or distribution, the quantity computed using “Change-of-basis transformation”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, linear independence, bases, coordinates, dimension, isomorphisms and change of basis as a change of coordinates determines how pipelines behave at scale. A basis removes redundancy and gives every vector unique coordinates; dimension counts the size of any basis, and changing basis is a linear coordinate transformation.",
                                "Map every component of the model to an object in “Change-of-basis transformation”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Linear Independence, Bases and Dimension”. Validate it with: Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Linear Independence, Bases and Dimension”: The coordinate vector depends on the ordered basis, not only on the vector. Always state which basis the coordinates refer to and keep the order of basis vectors fixed.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Change-of-basis transformation”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Linear Independence, Bases and Dimension”. Choose one prerequisite idea from Vector Spaces & Linear Maps, combine it explicitly with “Change-of-basis transformation”, implement or outline “Coding lab: Linear Independence, Bases and Dimension”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Vector spaces and subspaces, bases and dimension, linear maps and their matrix representations, rank–nullity, affine and dual spaces, direct sums, invariant subspaces and projections.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Change-of-basis transformation” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Linear Independence, Bases and Dimension” and run the checks: Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Linear Independence, Bases and Dimension”: The coordinate vector depends on the ordered basis, not only on the vector. Always state which basis the coordinates refer to and keep the order of basis vectors fixed.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Vector Spaces & Linear Maps to “Change-of-basis transformation”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L3.3": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Linear algebra is the geometry of superposition. Vector spaces isolate the operations that matter, subspaces describe constraints, bases turn abstract elements into coordinates, linear maps preserve superposition, and kernels and images measure information loss. Almost every neural-network layer is an instance of this vocabulary. For “Linear Maps, Kernel, Image and Rank–Nullity”, anchor every manipulation in the display labelled “Rank”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Verify linearity of a map and build its matrix in given bases. Compute kernel, image, rank and nullity for explicit maps. Apply the rank–nullity theorem to relate injectivity, surjectivity and dimensions.",
                    "A compact orientation is this: Linearity is preserved by matrices; kernel and image split the source dimension via rank–nullity, and injectivity, surjectivity and invertibility follow from their dimensions. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Translate each abstract statement into a concrete small-dimensional example before proving it. Track which space every vector lives in, what the map does to a basis, and how dimensions balance; when a representation or embedding changes, ask whether the map is injective, surjective or invertible. The danger with “Linear Maps, Kernel, Image and Rank–Nullity” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Matrix of a derivative”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Kernel and image of a residual linear map",
                "prompt": "Let $T:\\mathbb{R}^3\\to\\mathbb{R}^3$ be $T(x,y,z)=(x+y, y+z, z+x)$. Compute $\\ker T$, $\\operatorname{im}T$, rank and nullity, and determine invertibility.",
                "hint": "Set all three outputs to zero and solve the linear system; the determinant also decides invertibility.",
                "steps": [
                    "$x+y=0$, $y+z=0$ and $z+x=0$ give $x=-y$, $z=-y$ and $-y+y=0$? From $z=-y$ and $x=-y$, $z+x=-2y=0$, so $y=0$ and $x=z=0$.",
                    "Thus $\\ker T=\\{0\\}$, nullity $0$; by rank-nullity in dimension $3$, rank $3$ and $\\operatorname{im}T=\\mathbb{R}^3$.",
                    "The matrix is $\\begin{pmatrix}1&1&0\\\\0&1&1\\\\1&0&1\\end{pmatrix}$ with determinant $2\\ne0$, confirming invertibility."
                ],
                "result": "$\\ker T=\\{0\\}$, $\\operatorname{im}T=\\mathbb R^3$, rank $3$, nullity $0$; $T$ is invertible because its determinant is $2$."
            },
            {
                "title": "Low-rank bottleneck in an autoencoder",
                "prompt": "A linear autoencoder maps $x\\in\\mathbb{R}^{10}$ through $z=Wx\\in\\mathbb{R}^3$ and reconstructs $\\hat x=Vz$ with $V\\in\\mathbb{R}^{10\\times3}$. Bound the rank of the reconstruction map $VW$ and explain the information loss.",
                "hint": "Use the rank inequality $\\operatorname{rank}(AB)\\le\\min(\\operatorname{rank}A,\\operatorname{rank}B)$.",
                "steps": [
                    "$\\operatorname{rank}(W)\\le3$ and $\\operatorname{rank}(V)\\le3$, so $\\operatorname{rank}(VW)\\le3$.",
                    "If $\\operatorname{rank}(W)=3$, the map $W$ has a kernel of dimension at least $10-3=7$.",
                    "All directions in $\\ker W$ are mapped to zero and cannot be reconstructed, so the linear bottleneck necessarily discards at least a $7$-dimensional subspace."
                ],
                "result": "$\\operatorname{rank}(VW)\\le3$ and $\\dim\\ker W\\ge7$; the bottleneck cannot preserve all $10$ input directions."
            }
        ],
        "pitfalls": [
            "Applying “Rank” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Linear Maps, Kernel, Image and Rank–Nullity”: Injectivity of a linear map is equivalent to $\\ker T = \\{0\\}$; checking only that $T(0) = 0$ is vacuous, since every linear map sends zero to zero.",
            "Skipping the type, domain or quantifier audit for “Linear Maps, Kernel, Image and Rank–Nullity”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Linear Maps, Kernel, Image and Rank–Nullity”: Dot product and norm agree with their definitions."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Linear Maps, Kernel, Image and Rank–Nullity”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Rank”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Rank” asserts in “Linear Maps, Kernel, Image and Rank–Nullity”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For a linear map $T : V \\to W$ with finite-dimensional $V$, the kernel and image satisfy",
                                "Read the display “Rank” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Verify linearity of a map and build its matrix in given bases. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Rank” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Rank” in “Linear Maps, Kernel, Image and Rank–Nullity”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Rank”. Use the first objective as a checklist: Verify linearity of a map and build its matrix in given bases.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Linear Maps, Kernel, Image and Rank–Nullity”: Injectivity of a linear map is equivalent to $\\ker T = \\{0\\}$; checking only that $T(0) = 0$ is vacuous, since every linear map sends zero to zero.",
                                "Repair the argument by restoring the missing hypothesis before applying “Rank”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Rank” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Linear Maps, Kernel, Image and Rank–Nullity” is not a single formula but a chain of precise implications: Verify linearity of a map and build its matrix in given bases.",
                                "Compute kernel, image, rank and nullity for explicit maps.",
                                "Linearity is preserved by matrices; kernel and image split the source dimension via rank–nullity, and injectivity, surjectivity and invertibility follow from their dimensions.",
                                "Package the derivation as the display “Rank”, then verify that the final step matches the formal anchor: For a linear map $T : V \\to W$ with finite-dimensional $V$, the kernel and image satisfy"
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Rank” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Matrix of a derivative” is correct by matching each of its transitions to “Rank”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Matrix of a derivative” obtains: Rank $2$, nullity $1$.",
                                "Each transition must respect the types and hypotheses in “Rank”. The subtle failure to test is: Watch the hidden hypothesis in “Linear Maps, Kernel, Image and Rank–Nullity”: Injectivity of a linear map is equivalent to $\\ker T = \\{0\\}$; checking only that $T(0) = 0$ is vacuous, since every linear map sends zero to zero.",
                                "Implement or outline the diagnostic in “Coding lab: Linear Maps, Kernel, Image and Rank–Nullity”. Verify Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2."
                            ],
                            "result": "The audit matches every transition of “Matrix of a derivative” to “Rank”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Linear Maps, Kernel, Image and Rank–Nullity” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Linear Maps, Kernel, Image and Rank–Nullity”: Injectivity of a linear map is equivalent to $\\ker T = \\{0\\}$; checking only that $T(0) = 0$ is vacuous, since every linear map sends zero to zero.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Rank” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Rank” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Rank”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Matrix of a derivative” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Matrix of a derivative”, whose outcome is: Rank $2$, nullity $1$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Rank”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Dot product and norm agree with their definitions."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Rank”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Linear Maps, Kernel, Image and Rank–Nullity” into a concrete modelling task. The lesson's connection is: “In modern machine learning, linear maps between vector spaces, their matrix representations, kernel, image, rank–nullity and invertibility criteria determines how pipelines behave at scale. Linearity is preserved by matrices; kernel and image split the source dimension via rank–nullity, and injectivity, surjectivity and invertibility follow from their dimensions.” Specify the data or distribution, the quantity computed using “Rank”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, linear maps between vector spaces, their matrix representations, kernel, image, rank–nullity and invertibility criteria determines how pipelines behave at scale. Linearity is preserved by matrices; kernel and image split the source dimension via rank–nullity, and injectivity, surjectivity and invertibility follow from their dimensions.",
                                "Map every component of the model to an object in “Rank”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Linear Maps, Kernel, Image and Rank–Nullity”. Validate it with: Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Linear Maps, Kernel, Image and Rank–Nullity”: Injectivity of a linear map is equivalent to $\\ker T = \\{0\\}$; checking only that $T(0) = 0$ is vacuous, since every linear map sends zero to zero.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Rank”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Linear Maps, Kernel, Image and Rank–Nullity”. Choose one prerequisite idea from Vector Spaces & Linear Maps, combine it explicitly with “Rank”, implement or outline “Coding lab: Linear Maps, Kernel, Image and Rank–Nullity”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Vector spaces and subspaces, bases and dimension, linear maps and their matrix representations, rank–nullity, affine and dual spaces, direct sums, invariant subspaces and projections.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Rank” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Linear Maps, Kernel, Image and Rank–Nullity” and run the checks: Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Linear Maps, Kernel, Image and Rank–Nullity”: Injectivity of a linear map is equivalent to $\\ker T = \\{0\\}$; checking only that $T(0) = 0$ is vacuous, since every linear map sends zero to zero.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Vector Spaces & Linear Maps to “Rank”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L3.4": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Linear algebra is the geometry of superposition. Vector spaces isolate the operations that matter, subspaces describe constraints, bases turn abstract elements into coordinates, linear maps preserve superposition, and kernels and images measure information loss. Almost every neural-network layer is an instance of this vocabulary. For “Affine Spaces, Quotients and Dual Spaces”, anchor every manipulation in the display labelled “Homogeneous coordinates for an affine map”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Represent affine subspaces as translates of linear subspaces and write affine maps in homogeneous coordinates. Explain the universal property of quotient spaces and compute in a simple quotient. Interpret dual vectors as linear functionals and relate them to gradients and tensor indices.",
                    "A compact orientation is this: Affine spaces are translates of linear subspaces and affine maps become linear in homogeneous coordinates; dual spaces supply the linear functionals behind gradients and tensor contractions. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Translate each abstract statement into a concrete small-dimensional example before proving it. Track which space every vector lives in, what the map does to a basis, and how dimensions balance; when a representation or embedding changes, ask whether the map is injective, surjective or invertible. The danger with “Affine Spaces, Quotients and Dual Spaces” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Homogeneous matrix”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Composing affine layers in homogeneous coordinates",
                "prompt": "An affine layer is $f_1(x)=A_1x+b_1$ with $A_1=\\begin{pmatrix}2&0\\\\0&1\\end{pmatrix}$, $b_1=(1,-1)$; a second is $A_2=\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}$, $b_2=(2,0)$. Compute the homogeneous matrix of $f_2\\circ f_1$ and its linear part.",
                "hint": "Multiply the two $3\\times3$ homogeneous matrices in the right order.",
                "steps": [
                    "$f_2(f_1(x))=A_2A_1x+A_2b_1+b_2$; $A_2A_1=\\begin{pmatrix}0&1\\\\-2&0\\end{pmatrix}$ and $A_2b_1=(-1,-1)$, so adding $b_2=(2,0)$ gives $(1,-1)$.",
                    "Hence $f_2\\circ f_1(x)=\\begin{pmatrix}0&1\\\\-2&0\\end{pmatrix}x+\\begin{pmatrix}1\\\\-1\\end{pmatrix}$.",
                    "In homogeneous coordinates this is $\\begin{pmatrix}0&1&1\\\\-2&0&-1\\\\0&0&1\\end{pmatrix}$, obtained by multiplying the two homogeneous layer matrices in the same order."
                ],
                "result": "The composition is $x\\mapsto\\begin{pmatrix}0&1\\\\-2&0\\end{pmatrix}x+(1,-1)^T$, with homogeneous matrix $\\begin{pmatrix}0&1&1\\\\-2&0&-1\\\\0&0&1\\end{pmatrix}$."
            },
            {
                "title": "Quotient by a redundant feature",
                "prompt": "A feature map sends $x\\in\\mathbb{R}^2$ to $(x_1,x_2,x_1+x_2)$. Describe the map's kernel, image and the quotient $\\mathbb{R}^2/\\ker T$ in words.",
                "hint": "Compute the kernel directly; the quotient identifies vectors that differ by an element of the kernel.",
                "steps": [
                    "$T(x_1,x_2)=(0,0,0)$ forces $x_1=0$, $x_2=0$ and $x_1+x_2=0$, so $\\ker T=\\{0\\}$.",
                    "Thus the quotient $\\mathbb{R}^2/\\{0\\}$ is isomorphic to $\\mathbb{R}^2$, while the image is the $2$-dimensional plane $\\{(a,b,a+b)\\}\\subset\\mathbb{R}^3$.",
                    "If instead the map were $(x_1,x_2)\\mapsto(x_1,x_1)$, the kernel would be $\\operatorname{span}\\{(0,1)\\}$ and the quotient would have dimension $1$, keeping only the first coordinate."
                ],
                "result": "The map is injective with image the plane $z=x+y$; the quotient by its trivial kernel is $\\mathbb R^2$ itself."
            }
        ],
        "pitfalls": [
            "Applying “Homogeneous coordinates for an affine map” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Affine Spaces, Quotients and Dual Spaces”: A fixed affine shift changes a linear map's kernel and image: the map $x \\mapsto Ax + b$ with $b \\ne 0$ is not linear whenever it fails to send $0$ to $0$. Keep track of whether a transformation is linear or affine before applying linear theorems.",
            "Skipping the type, domain or quantifier audit for “Affine Spaces, Quotients and Dual Spaces”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Affine Spaces, Quotients and Dual Spaces”: Dot product and norm agree with their definitions."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Affine Spaces, Quotients and Dual Spaces”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Homogeneous coordinates for an affine map”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Homogeneous coordinates for an affine map” asserts in “Affine Spaces, Quotients and Dual Spaces”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: If $B = (v_1,\\dots,v_n)$ is a basis of $V$, the dual functionals $\\varphi_i$ defined by $\\varphi_i(v_j) = \\delta_{ij}$ form a basis of $V^*$, so $\\dim V^* = \\dim V$. For a subspace $U \\subseteq V$, $\\dim(V/U) = \\dim V - \\dim U$.",
                                "Read the display “Homogeneous coordinates for an affine map” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Represent affine subspaces as translates of linear subspaces and write affine maps in homogeneous coordinates. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Homogeneous coordinates for an affine map” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Homogeneous coordinates for an affine map” in “Affine Spaces, Quotients and Dual Spaces”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Homogeneous coordinates for an affine map”. Use the first objective as a checklist: Represent affine subspaces as translates of linear subspaces and write affine maps in homogeneous coordinates.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Affine Spaces, Quotients and Dual Spaces”: A fixed affine shift changes a linear map's kernel and image: the map $x \\mapsto Ax + b$ with $b \\ne 0$ is not linear whenever it fails to send $0$ to $0$. Keep track of whether a transformation is linear or affine before applying linear theorems.",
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
                                "The central mechanism of “Affine Spaces, Quotients and Dual Spaces” is not a single formula but a chain of precise implications: Represent affine subspaces as translates of linear subspaces and write affine maps in homogeneous coordinates.",
                                "Explain the universal property of quotient spaces and compute in a simple quotient.",
                                "Affine spaces are translates of linear subspaces and affine maps become linear in homogeneous coordinates; dual spaces supply the linear functionals behind gradients and tensor contractions.",
                                "Package the derivation as the display “Homogeneous coordinates for an affine map”, then verify that the final step matches the formal anchor: If $B = (v_1,\\dots,v_n)$ is a basis of $V$, the dual functionals $\\varphi_i$ defined by $\\varphi_i(v_j) = \\delta_{ij}$ form a basis of $V^*$, so $\\dim V^* = \\dim V$. For a subspace $U \\subseteq V$, $\\dim(V/U) = \\dim V - \\dim U$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Homogeneous coordinates for an affine map” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Homogeneous matrix” is correct by matching each of its transitions to “Homogeneous coordinates for an affine map”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Homogeneous matrix” obtains: $\\begin{pmatrix} 2 & -1 & 1 \\\\ 0 & 3 & -2 \\\\ 0 & 0 & 1 \\end{pmatrix}$.",
                                "Each transition must respect the types and hypotheses in “Homogeneous coordinates for an affine map”. The subtle failure to test is: Watch the hidden hypothesis in “Affine Spaces, Quotients and Dual Spaces”: A fixed affine shift changes a linear map's kernel and image: the map $x \\mapsto Ax + b$ with $b \\ne 0$ is not linear whenever it fails to send $0$ to $0$. Keep track of whether a transformation is linear or affine before applying linear theorems.",
                                "Implement or outline the diagnostic in “Coding lab: Affine Spaces, Quotients and Dual Spaces”. Verify Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2."
                            ],
                            "result": "The audit matches every transition of “Homogeneous matrix” to “Homogeneous coordinates for an affine map”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Affine Spaces, Quotients and Dual Spaces” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Affine Spaces, Quotients and Dual Spaces”: A fixed affine shift changes a linear map's kernel and image: the map $x \\mapsto Ax + b$ with $b \\ne 0$ is not linear whenever it fails to send $0$ to $0$. Keep track of whether a transformation is linear or affine before applying linear theorems.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Homogeneous coordinates for an affine map” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Homogeneous coordinates for an affine map” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Homogeneous coordinates for an affine map”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Homogeneous matrix” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Homogeneous matrix”, whose outcome is: $\\begin{pmatrix} 2 & -1 & 1 \\\\ 0 & 3 & -2 \\\\ 0 & 0 & 1 \\end{pmatrix}$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Homogeneous coordinates for an affine map”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Dot product and norm agree with their definitions."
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
                            "prompt": "Turn the ML connection of “Affine Spaces, Quotients and Dual Spaces” into a concrete modelling task. The lesson's connection is: “In modern machine learning, affine subspaces and affine maps, a working overview of quotient spaces, and dual spaces as spaces of linear measurements (covectors) determines how pipelines behave at scale. Affine spaces are translates of linear subspaces and affine maps become linear in homogeneous coordinates; dual spaces supply the linear functionals behind gradients and tensor contractions.” Specify the data or distribution, the quantity computed using “Homogeneous coordinates for an affine map”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, affine subspaces and affine maps, a working overview of quotient spaces, and dual spaces as spaces of linear measurements (covectors) determines how pipelines behave at scale. Affine spaces are translates of linear subspaces and affine maps become linear in homogeneous coordinates; dual spaces supply the linear functionals behind gradients and tensor contractions.",
                                "Map every component of the model to an object in “Homogeneous coordinates for an affine map”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Affine Spaces, Quotients and Dual Spaces”. Validate it with: Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Affine Spaces, Quotients and Dual Spaces”: A fixed affine shift changes a linear map's kernel and image: the map $x \\mapsto Ax + b$ with $b \\ne 0$ is not linear whenever it fails to send $0$ to $0$. Keep track of whether a transformation is linear or affine before applying linear theorems.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Homogeneous coordinates for an affine map”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Affine Spaces, Quotients and Dual Spaces”. Choose one prerequisite idea from Vector Spaces & Linear Maps, combine it explicitly with “Homogeneous coordinates for an affine map”, implement or outline “Coding lab: Affine Spaces, Quotients and Dual Spaces”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Vector spaces and subspaces, bases and dimension, linear maps and their matrix representations, rank–nullity, affine and dual spaces, direct sums, invariant subspaces and projections.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Homogeneous coordinates for an affine map” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Affine Spaces, Quotients and Dual Spaces” and run the checks: Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Affine Spaces, Quotients and Dual Spaces”: A fixed affine shift changes a linear map's kernel and image: the map $x \\mapsto Ax + b$ with $b \\ne 0$ is not linear whenever it fails to send $0$ to $0$. Keep track of whether a transformation is linear or affine before applying linear theorems.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Vector Spaces & Linear Maps to “Homogeneous coordinates for an affine map”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L3.5": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Linear algebra is the geometry of superposition. Vector spaces isolate the operations that matter, subspaces describe constraints, bases turn abstract elements into coordinates, linear maps preserve superposition, and kernels and images measure information loss. Almost every neural-network layer is an instance of this vocabulary. For “Direct Sums, Invariant Subspaces and Projections”, anchor every manipulation in the display labelled “Decomposition induced by a projection”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Test whether a space is the internal direct sum of two subspaces. Construct a projection onto a subspace along a complement and verify idempotence. Explain invariant subspaces and how they anticipate block diagonalization and spectral theory.",
                    "A compact orientation is this: Direct sums decompose spaces into independent components, projections realize the decomposition via idempotent maps, and invariant subspaces reveal block structure of linear operators. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Translate each abstract statement into a concrete small-dimensional example before proving it. Track which space every vector lives in, what the map does to a basis, and how dimensions balance; when a representation or embedding changes, ask whether the map is injective, surjective or invertible. The danger with “Direct Sums, Invariant Subspaces and Projections” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Direct sum test”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Projection along a non-orthogonal complement",
                "prompt": "Let $P(x,y)=(x+y,0)$ on $\\mathbb{R}^2$. Verify $P^2=P$, find $\\operatorname{im}P$ and $\\ker P$, and exhibit a direct-sum decomposition of $\\mathbb{R}^2$.",
                "hint": "Compute $P(P(x,y))$ and solve $P(x,y)=0$.",
                "steps": [
                    "$P(P(x,y))=P(x+y,0)=(x+y,0)=P(x,y)$, so $P$ is idempotent.",
                    "$\\operatorname{im}P=\\{(u,0):u\\in\\mathbb{R}\\}=\\operatorname{span}\\{(1,0)\\}$; $\\ker P=\\{(x,y):x+y=0\\}=\\operatorname{span}\\{(1,-1)\\}$.",
                    "Every $(x,y)$ splits as $(x+y,0)+(-y,y)$; since $(-y,y)\\in\\ker P$, we have $\\mathbb{R}^2=\\operatorname{im}P\\oplus\\ker P$."
                ],
                "result": "$P^2=P$, $\\operatorname{im}P=\\operatorname{span}\\{(1,0)\\}$, $\\ker P=\\operatorname{span}\\{(1,-1)\\}$ and $\\mathbb R^2=\\operatorname{im}P\\oplus\\ker P$; the projection is not orthogonal."
            },
            {
                "title": "Invariant subspace of a rotation",
                "prompt": "Show that the $90^\\circ$ rotation $R=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$ has no real one-dimensional invariant subspace, but $\\mathbb{R}^2$ itself is invariant.",
                "hint": "A one-dimensional invariant subspace would be spanned by a real eigenvector $Rv=\\lambda v$.",
                "steps": [
                    "If $Rv=\\lambda v$ for $v\\ne0$, then $\\det(R-\\lambda I)=\\lambda^2+1=0$, which has no real solution.",
                    "Hence no real line is mapped into itself by a quarter-turn; every nonzero real vector is rotated to a different line.",
                    "The entire space satisfies $R(\\mathbb{R}^2)=\\mathbb{R}^2$, so it is invariant; over $\\mathbb{C}$ the eigenvectors are $(1,-i)$ and $(1,i)$ with eigenvalues $\\pm i$."
                ],
                "result": "No real one-dimensional invariant subspace exists because the characteristic polynomial $\\lambda^2+1$ has no real roots; $\\mathbb R^2$ is trivially invariant."
            }
        ],
        "pitfalls": [
            "Applying “Decomposition induced by a projection” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Direct Sums, Invariant Subspaces and Projections”: A projection in linear algebra need not be orthogonal: $(x,y) \\mapsto (x+y,0)$ is also a projection ($P^2 = P$) but its kernel is not perpendicular to its image. Orthogonality requires an inner product and is treated later.",
            "Skipping the type, domain or quantifier audit for “Direct Sums, Invariant Subspaces and Projections”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Direct Sums, Invariant Subspaces and Projections”: Dot product and norm agree with their definitions."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Direct Sums, Invariant Subspaces and Projections”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Decomposition induced by a projection”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Decomposition induced by a projection” asserts in “Direct Sums, Invariant Subspaces and Projections”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: A space $V$ is the internal direct sum $U \\oplus W$ of subspaces $U,W$ if $V = U + W$ and $U \\cap W = \\{0\\}$. A linear map $P : V \\to V$ is a projection if $P^2 = P$; it projects onto $U = \\operatorname{im} P$ along $W = \\ker P$.",
                                "Read the display “Decomposition induced by a projection” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Test whether a space is the internal direct sum of two subspaces. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Decomposition induced by a projection” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Decomposition induced by a projection” in “Direct Sums, Invariant Subspaces and Projections”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Decomposition induced by a projection”. Use the first objective as a checklist: Test whether a space is the internal direct sum of two subspaces.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Direct Sums, Invariant Subspaces and Projections”: A projection in linear algebra need not be orthogonal: $(x,y) \\mapsto (x+y,0)$ is also a projection ($P^2 = P$) but its kernel is not perpendicular to its image. Orthogonality requires an inner product and is treated later.",
                                "Repair the argument by restoring the missing hypothesis before applying “Decomposition induced by a projection”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Decomposition induced by a projection” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Direct Sums, Invariant Subspaces and Projections” is not a single formula but a chain of precise implications: Test whether a space is the internal direct sum of two subspaces.",
                                "Construct a projection onto a subspace along a complement and verify idempotence.",
                                "Direct sums decompose spaces into independent components, projections realize the decomposition via idempotent maps, and invariant subspaces reveal block structure of linear operators.",
                                "Package the derivation as the display “Decomposition induced by a projection”, then verify that the final step matches the formal anchor: A space $V$ is the internal direct sum $U \\oplus W$ of subspaces $U,W$ if $V = U + W$ and $U \\cap W = \\{0\\}$. A linear map $P : V \\to V$ is a projection if $P^2 = P$; it projects onto $U = \\operatorname{im} P$ along $W = \\ker P$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Decomposition induced by a projection” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Direct sum test” is correct by matching each of its transitions to “Decomposition induced by a projection”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Direct sum test” obtains: $a = (x+y)/2$, $b = (x-y)/2$ exist for every $(x,y)$. If $a(1,1) + b(1,-1) = 0$, adding gives $2a = 0$ and subtracting gives $2b = 0$, so $U \\cap W = \\{0\\}$.",
                                "Each transition must respect the types and hypotheses in “Decomposition induced by a projection”. The subtle failure to test is: Watch the hidden hypothesis in “Direct Sums, Invariant Subspaces and Projections”: A projection in linear algebra need not be orthogonal: $(x,y) \\mapsto (x+y,0)$ is also a projection ($P^2 = P$) but its kernel is not perpendicular to its image. Orthogonality requires an inner product and is treated later.",
                                "Implement or outline the diagnostic in “Coding lab: Direct Sums, Invariant Subspaces and Projections”. Verify Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2."
                            ],
                            "result": "The audit matches every transition of “Direct sum test” to “Decomposition induced by a projection”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Direct Sums, Invariant Subspaces and Projections” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Direct Sums, Invariant Subspaces and Projections”: A projection in linear algebra need not be orthogonal: $(x,y) \\mapsto (x+y,0)$ is also a projection ($P^2 = P$) but its kernel is not perpendicular to its image. Orthogonality requires an inner product and is treated later.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Decomposition induced by a projection” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Decomposition induced by a projection” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Decomposition induced by a projection”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Direct sum test” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Direct sum test”, whose outcome is: $a = (x+y)/2$, $b = (x-y)/2$ exist for every $(x,y)$. If $a(1,1) + b(1,-1) = 0$, adding gives $2a = 0$ and subtracting gives $2b = 0$, so $U \\cap W = \\{0\\}$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Decomposition induced by a projection”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Dot product and norm agree with their definitions."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Decomposition induced by a projection”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Direct Sums, Invariant Subspaces and Projections” into a concrete modelling task. The lesson's connection is: “In modern machine learning, internal direct sums, complements, invariant subspaces and projections as decompositions of a vector space determines how pipelines behave at scale. Direct sums decompose spaces into independent components, projections realize the decomposition via idempotent maps, and invariant subspaces reveal block structure of linear operators.” Specify the data or distribution, the quantity computed using “Decomposition induced by a projection”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, internal direct sums, complements, invariant subspaces and projections as decompositions of a vector space determines how pipelines behave at scale. Direct sums decompose spaces into independent components, projections realize the decomposition via idempotent maps, and invariant subspaces reveal block structure of linear operators.",
                                "Map every component of the model to an object in “Decomposition induced by a projection”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Direct Sums, Invariant Subspaces and Projections”. Validate it with: Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Direct Sums, Invariant Subspaces and Projections”: A projection in linear algebra need not be orthogonal: $(x,y) \\mapsto (x+y,0)$ is also a projection ($P^2 = P$) but its kernel is not perpendicular to its image. Orthogonality requires an inner product and is treated later.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Decomposition induced by a projection”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Direct Sums, Invariant Subspaces and Projections”. Choose one prerequisite idea from Vector Spaces & Linear Maps, combine it explicitly with “Decomposition induced by a projection”, implement or outline “Coding lab: Direct Sums, Invariant Subspaces and Projections”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Vector spaces and subspaces, bases and dimension, linear maps and their matrix representations, rank–nullity, affine and dual spaces, direct sums, invariant subspaces and projections.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Decomposition induced by a projection” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Direct Sums, Invariant Subspaces and Projections” and run the checks: Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Direct Sums, Invariant Subspaces and Projections”: A projection in linear algebra need not be orthogonal: $(x,y) \\mapsto (x+y,0)$ is also a projection ($P^2 = P$) but its kernel is not perpendicular to its image. Orthogonality requires an inner product and is treated later.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Vector Spaces & Linear Maps to “Decomposition induced by a projection”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "C3": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Linear algebra is the geometry of superposition. Vector spaces isolate the operations that matter, subspaces describe constraints, bases turn abstract elements into coordinates, linear maps preserve superposition, and kernels and images measure information loss. Almost every neural-network layer is an instance of this vocabulary. For “Checkpoint: Vector Spaces and Linear Maps”, anchor every manipulation in the display labelled “Rank–nullity”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Prove dimension and rank identities from the definitions and rank–nullity. Find bases, coordinates, kernels and images of concrete maps. Analyze dimensions and outputs of linear and affine feature maps as applied exercises.",
                    "A compact orientation is this: You can now move fluently between abstract vector spaces, bases, coordinates and maps; the next module turns these ideas into matrix computations, elimination and determinants. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Translate each abstract statement into a concrete small-dimensional example before proving it. Track which space every vector lives in, what the map does to a basis, and how dimensions balance; when a representation or embedding changes, ask whether the map is injective, surjective or invertible. The danger with “Checkpoint: Vector Spaces and Linear Maps” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Proof: subspace intersection dimension”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Basis, rank and projection together",
                "prompt": "Let $V=\\mathbb{R}^3$, $U=\\operatorname{span}\\{(1,0,1),(0,1,0)\\}$ and $T(x,y,z)=(x,z,x+z)$. Compute $\\dim U$, $\\dim(U\\cap\\ker T)$? First find $\\ker T$ and check whether $U\\oplus\\ker T=\\mathbb R^3$.",
                "hint": "Find $\\ker T$ by setting $x=0$, $z=0$; then compare dimensions and intersection.",
                "steps": [
                    "$T(x,y,z)=(x,z,x+z)=0$ gives $x=0$, $z=0$, so $\\ker T=\\operatorname{span}\\{(0,1,0)\\}$ of dimension $1$.",
                    "$U$ has basis $(1,0,1),(0,1,0)$ and dimension $2$; it contains $\\ker T$, so $U\\cap\\ker T=\\ker T$ is nontrivial.",
                    "Therefore $U+\\ker T=U$ has dimension $2$, not $3$, and $U\\oplus\\ker T$ is impossible; a complement of $\\ker T$ could be $\\operatorname{span}\\{(1,0,0),(0,0,1)\\}$."
                ],
                "result": "$\\dim U=2$, $\\dim\\ker T=1$ and $U\\cap\\ker T=\\ker T$; since the intersection is nonzero, $U+\\ker T$ is only $U$ and cannot equal $\\mathbb R^3$."
            },
            {
                "title": "Feature redundancy audit",
                "prompt": "A $4$-dimensional feature map is defined by columns $v_1,\\dots,v_4$ in $\\mathbb{R}^3$ with $v_4=v_1-v_2$. Explain why the map from latent $\\mathbb{R}^4$ to data $\\mathbb{R}^3$ is not injective and find a nonzero latent direction mapped to zero.",
                "hint": "A linear map to lower dimension must have a nontrivial kernel; use the linear relation among columns.",
                "steps": [
                    "The map $T:\\mathbb R^4\\to\\mathbb R^3$, $T(a)=\\sum a_iv_i$, has image dimension at most $3$, so by rank-nullity $\\dim\\ker T\\ge4-3=1$.",
                    "The column relation $v_1-v_2-v_4=0$ corresponds to the latent vector $(1,-1,0,-1)$.",
                    "Thus different latent codes can produce the same data vector, so the representation is not identifiable without additional constraints."
                ],
                "result": "The dimension count forces a nontrivial kernel; explicitly $T(1,-1,0,-1)=v_1-v_2-v_4=0$, so the latent representation is not injective."
            }
        ],
        "pitfalls": [
            "Applying “Rank–nullity” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Checkpoint: Vector Spaces and Linear Maps”: Composition order matters: $(TS)(v) = T(S(v))$ requires matching dimensions and the rank of $TS$ can drop whenever $\\operatorname{im} S$ meets $\\ker T$ nontrivially.",
            "Skipping the type, domain or quantifier audit for “Checkpoint: Vector Spaces and Linear Maps”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Checkpoint: Vector Spaces and Linear Maps”: Dot product and norm agree with their definitions."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Checkpoint: Vector Spaces and Linear Maps”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Rank–nullity”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Rank–nullity” asserts in “Checkpoint: Vector Spaces and Linear Maps”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Checkpoint: Vector Spaces and Linear Maps” is not a single formula but a chain of precise implications: Prove dimension and rank identities from the definitions and rank–nullity.",
                                "Read the display “Rank–nullity” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Prove dimension and rank identities from the definitions and rank–nullity. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Rank–nullity” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Rank–nullity” in “Checkpoint: Vector Spaces and Linear Maps”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Rank–nullity”. Use the first objective as a checklist: Prove dimension and rank identities from the definitions and rank–nullity.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Checkpoint: Vector Spaces and Linear Maps”: Composition order matters: $(TS)(v) = T(S(v))$ requires matching dimensions and the rank of $TS$ can drop whenever $\\operatorname{im} S$ meets $\\ker T$ nontrivially.",
                                "Repair the argument by restoring the missing hypothesis before applying “Rank–nullity”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Rank–nullity” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Checkpoint: Vector Spaces and Linear Maps” is not a single formula but a chain of precise implications: Prove dimension and rank identities from the definitions and rank–nullity.",
                                "Find bases, coordinates, kernels and images of concrete maps.",
                                "You can now move fluently between abstract vector spaces, bases, coordinates and maps; the next module turns these ideas into matrix computations, elimination and determinants.",
                                "Package the derivation as the display “Rank–nullity”, then verify that the final step matches the formal anchor: The central mechanism of “Checkpoint: Vector Spaces and Linear Maps” is not a single formula but a chain of precise implications: Prove dimension and rank identities from the definitions and rank–nullity."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Rank–nullity” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Proof: subspace intersection dimension” is correct by matching each of its transitions to “Rank–nullity”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Proof: subspace intersection dimension” obtains: The count gives the formula.",
                                "Each transition must respect the types and hypotheses in “Rank–nullity”. The subtle failure to test is: Watch the hidden hypothesis in “Checkpoint: Vector Spaces and Linear Maps”: Composition order matters: $(TS)(v) = T(S(v))$ requires matching dimensions and the rank of $TS$ can drop whenever $\\operatorname{im} S$ meets $\\ker T$ nontrivially.",
                                "Implement or outline the diagnostic in “Coding lab: Checkpoint: Vector Spaces and Linear Maps”. Verify Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2."
                            ],
                            "result": "The audit matches every transition of “Proof: subspace intersection dimension” to “Rank–nullity”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Checkpoint: Vector Spaces and Linear Maps” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Checkpoint: Vector Spaces and Linear Maps”: Composition order matters: $(TS)(v) = T(S(v))$ requires matching dimensions and the rank of $TS$ can drop whenever $\\operatorname{im} S$ meets $\\ker T$ nontrivially.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Rank–nullity” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Rank–nullity” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Rank–nullity”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Proof: subspace intersection dimension” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Proof: subspace intersection dimension”, whose outcome is: The count gives the formula.",
                                "Perturb a single input or parameter and read the predicted scaling from “Rank–nullity”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Dot product and norm agree with their definitions."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Rank–nullity”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Checkpoint: Vector Spaces and Linear Maps” into a concrete modelling task. The lesson's connection is: “In modern machine learning, mixed review of vector spaces, bases, linear maps, rank–nullity, affine/dual concepts and projections, plus input/output shape analysis for linear layers determines how pipelines behave at scale. You can now move fluently between abstract vector spaces, bases, coordinates and maps; the next module turns these ideas into matrix computations, elimination and determinants.” Specify the data or distribution, the quantity computed using “Rank–nullity”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, mixed review of vector spaces, bases, linear maps, rank–nullity, affine/dual concepts and projections, plus input/output shape analysis for linear layers determines how pipelines behave at scale. You can now move fluently between abstract vector spaces, bases, coordinates and maps; the next module turns these ideas into matrix computations, elimination and determinants.",
                                "Map every component of the model to an object in “Rank–nullity”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Checkpoint: Vector Spaces and Linear Maps”. Validate it with: Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Checkpoint: Vector Spaces and Linear Maps”: Composition order matters: $(TS)(v) = T(S(v))$ requires matching dimensions and the rank of $TS$ can drop whenever $\\operatorname{im} S$ meets $\\ker T$ nontrivially.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Rank–nullity”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Checkpoint: Vector Spaces and Linear Maps”. Choose one prerequisite idea from Vector Spaces & Linear Maps, combine it explicitly with “Rank–nullity”, implement or outline “Coding lab: Checkpoint: Vector Spaces and Linear Maps”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Vector spaces and subspaces, bases and dimension, linear maps and their matrix representations, rank–nullity, affine and dual spaces, direct sums, invariant subspaces and projections.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Rank–nullity” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Checkpoint: Vector Spaces and Linear Maps” and run the checks: Dot product and norm agree with their definitions; Cosine is zero when either vector is zero; Projection scalar is dot(u, v) / ||u||^2",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Checkpoint: Vector Spaces and Linear Maps”: Composition order matters: $(TS)(v) = T(S(v))$ requires matching dimensions and the rank of $TS$ can drop whenever $\\operatorname{im} S$ meets $\\ker T$ nontrivially.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Vector Spaces & Linear Maps to “Rank–nullity”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    }
};
