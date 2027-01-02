import type { DepthExpansion } from "@/lib/course/depth";

export const m2Expansion: Record<string, DepthExpansion> = {
    "L2.1": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Mathematical rigor is a communication protocol: it fixes what is being assumed, what is being claimed, and which inference connects them. Logic, induction, counting and asymptotics are the tools that make those connections checkable and prevent a plausible pattern from being mistaken for a proof. For “Sets, Relations & Cardinality”, anchor every manipulation in the display labelled “Difference and complement relative to a universe U”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Perform set operations and prove identities such as De Morgan's laws. Count finite sets using the power-set, product and inclusion–exclusion rules. Distinguish countable from uncountable sets and explain Cantor's diagonal argument.",
                    "A compact orientation is this: Set operations are logic in disguise. Finite counting tracks overlap carefully, while infinite cardinality replaces counting with bijection and reveals that some infinities are strictly larger than others. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For every proof, write the quantifiers first, then name the proof strategy, then verify the boundary case. For asymptotic claims, exhibit the constants or limiting ratio instead of trusting a dominant-term slogan; for counting arguments, check that the cases are disjoint and exhaustive. The danger with “Sets, Relations & Cardinality” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Prove a set identity”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Inclusion-exclusion for token vocabulary",
                "prompt": "A dataset has 120 documents: 70 contain the word \"gradient\", 50 contain \"descent\" and 30 contain both. How many contain at least one of the two? How many contain neither?",
                "hint": "Use $|A\\cup B|=|A|+|B|-|A\\cap B|$.",
                "steps": [
                    "$|A\\cup B|=70+50-30=90$.",
                    "Since there are $120$ documents, $120-90=30$ contain neither word.",
                    "The overlap correction prevents double-counting the $30$ documents that contain both."
                ],
                "result": "$90$ documents contain at least one word and $30$ contain neither."
            },
            {
                "title": "Power set and parameter count",
                "prompt": "A feature selector chooses any subset of $5$ binary flags. How many subsets are possible? If each subset must include flag 1, how many are possible?",
                "hint": "A set of size $n$ has $2^n$ subsets; fixing one element removes one binary choice.",
                "steps": [
                    "Without restrictions, each of the $5$ flags is in or out, giving $2^5=32$ subsets.",
                    "If flag 1 must be included, only the remaining $4$ flags are free, giving $2^4=16$ subsets.",
                    "This is the counting reason a boolean hypercube in dimension $n$ has $2^n$ vertices."
                ],
                "result": "$32$ subsets in total and $16$ subsets containing flag 1."
            }
        ],
        "pitfalls": [
            "Applying “Difference and complement relative to a universe U” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Sets, Relations & Cardinality”: The rationals can be enumerated by diagonal traversal of fractions; the reals are uncountable, and the power set of N and the set of all real functions are even larger.",
            "Skipping the type, domain or quantifier audit for “Sets, Relations & Cardinality”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Sets, Relations & Cardinality”: Symmetric difference contains elements in exactly one set, sorted."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Sets, Relations & Cardinality”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Difference and complement relative to a universe U”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Difference and complement relative to a universe U” asserts in “Sets, Relations & Cardinality”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For all sets $A, B$ inside a universe $U$: $(A \\cup B)^c = A^c \\cap B^c$ and $(A \\cap B)^c = A^c \\cup B^c$.",
                                "Read the display “Difference and complement relative to a universe U” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Perform set operations and prove identities such as De Morgan's laws. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Difference and complement relative to a universe U” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Difference and complement relative to a universe U” in “Sets, Relations & Cardinality”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Difference and complement relative to a universe U”. Use the first objective as a checklist: Perform set operations and prove identities such as De Morgan's laws.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Sets, Relations & Cardinality”: The rationals can be enumerated by diagonal traversal of fractions; the reals are uncountable, and the power set of N and the set of all real functions are even larger.",
                                "Repair the argument by restoring the missing hypothesis before applying “Difference and complement relative to a universe U”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Difference and complement relative to a universe U” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Sets, Relations & Cardinality” is not a single formula but a chain of precise implications: Perform set operations and prove identities such as De Morgan's laws.",
                                "Count finite sets using the power-set, product and inclusion–exclusion rules.",
                                "Set operations are logic in disguise.",
                                "Finite counting tracks overlap carefully, while infinite cardinality replaces counting with bijection and reveals that some infinities are strictly larger than others.",
                                "Package the derivation as the display “Difference and complement relative to a universe U”, then verify that the final step matches the formal anchor: For all sets $A, B$ inside a universe $U$: $(A \\cup B)^c = A^c \\cap B^c$ and $(A \\cap B)^c = A^c \\cup B^c$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Difference and complement relative to a universe U” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Prove a set identity” is correct by matching each of its transitions to “Difference and complement relative to a universe U”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Prove a set identity” obtains: State the conclusion in the same notation used in the prompt.",
                                "Each transition must respect the types and hypotheses in “Difference and complement relative to a universe U”. The subtle failure to test is: Watch the hidden hypothesis in “Sets, Relations & Cardinality”: The rationals can be enumerated by diagonal traversal of fractions; the reals are uncountable, and the power set of N and the set of all real functions are even larger.",
                                "Implement or outline the diagnostic in “Coding lab: Sets, Relations & Cardinality”. Verify Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals."
                            ],
                            "result": "The audit matches every transition of “Prove a set identity” to “Difference and complement relative to a universe U”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Sets, Relations & Cardinality” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Sets, Relations & Cardinality”: The rationals can be enumerated by diagonal traversal of fractions; the reals are uncountable, and the power set of N and the set of all real functions are even larger.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Difference and complement relative to a universe U” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Difference and complement relative to a universe U” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Difference and complement relative to a universe U”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Prove a set identity” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Prove a set identity”, whose outcome is: State the conclusion in the same notation used in the prompt.",
                                "Perturb a single input or parameter and read the predicted scaling from “Difference and complement relative to a universe U”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Symmetric difference contains elements in exactly one set, sorted."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Difference and complement relative to a universe U”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Sets, Relations & Cardinality” into a concrete modelling task. The lesson's connection is: “In modern machine learning, set operations, power sets, relations, functions as relations, finite counting and the surprising hierarchy of infinite sizes determines how pipelines behave at scale. Set operations are logic in disguise. Finite counting tracks overlap carefully, while infinite cardinality replaces counting with bijection and reveals that some infinities are strictly larger than others.” Specify the data or distribution, the quantity computed using “Difference and complement relative to a universe U”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, set operations, power sets, relations, functions as relations, finite counting and the surprising hierarchy of infinite sizes determines how pipelines behave at scale. Set operations are logic in disguise. Finite counting tracks overlap carefully, while infinite cardinality replaces counting with bijection and reveals that some infinities are strictly larger than others.",
                                "Map every component of the model to an object in “Difference and complement relative to a universe U”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Sets, Relations & Cardinality”. Validate it with: Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Sets, Relations & Cardinality”: The rationals can be enumerated by diagonal traversal of fractions; the reals are uncountable, and the power set of N and the set of all real functions are even larger.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Difference and complement relative to a universe U”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Sets, Relations & Cardinality”. Choose one prerequisite idea from Sets, Logic, Proofs & Combinatorics, combine it explicitly with “Difference and complement relative to a universe U”, implement or outline “Coding lab: Sets, Relations & Cardinality”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Rigorous reasoning for theoretical papers: set operations and cardinality, propositional and predicate logic, direct and contradiction proofs, induction and recursion, combinatorics, and asymptotic notation.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Difference and complement relative to a universe U” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Sets, Relations & Cardinality” and run the checks: Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Sets, Relations & Cardinality”: The rationals can be enumerated by diagonal traversal of fractions; the reals are uncountable, and the power set of N and the set of all real functions are even larger.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Sets, Logic, Proofs & Combinatorics to “Difference and complement relative to a universe U”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L2.2": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Mathematical rigor is a communication protocol: it fixes what is being assumed, what is being claimed, and which inference connects them. Logic, induction, counting and asymptotics are the tools that make those connections checkable and prevent a plausible pattern from being mistaken for a proof. For “Logic & Proof Methods”, anchor every manipulation in the display labelled “Negation moves through quantifiers and flips them”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Translate statements into propositional and predicate logic and evaluate truth tables. Negate quantified statements correctly by flipping quantifiers and negating the predicate. Choose and write direct, contrapositive, contradiction and counterexample arguments.",
                    "A compact orientation is this: Every proof is an argument with explicit assumptions and a valid chain of implications. Before choosing a technique, negate the quantifiers and identify the precise logical form of what must be shown. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For every proof, write the quantifiers first, then name the proof strategy, then verify the boundary case. For asymptotic claims, exhibit the constants or limiting ratio instead of trusting a dominant-term slogan; for counting arguments, check that the cases are disjoint and exhaustive. The danger with “Logic & Proof Methods” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Truth table with three variables”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Contrapositive of an optimization claim",
                "prompt": "Write the contrapositive of: \"If $f$ is differentiable at $x_0$ and $x_0$ is a local minimum, then $\\nabla f(x_0)=0$.\" Explain why the contrapositive is logically equivalent.",
                "hint": "The contrapositive of $P\\Rightarrow Q$ is $\\neg Q\\Rightarrow\\neg P$.",
                "steps": [
                    "Let $P$ be the differentiability and local-minimum assumption and $Q$ the statement $\\nabla f(x_0)=0$.",
                    "The contrapositive is: if $\\nabla f(x_0)\\ne0$, then either $f$ is not differentiable at $x_0$ or $x_0$ is not a local minimum.",
                    "$P\\Rightarrow Q$ and $\\neg Q\\Rightarrow\\neg P$ have the same truth table, so proving one proves the other; the converse $Q\\Rightarrow P$ is not equivalent."
                ],
                "result": "Contrapositive: $\\nabla f(x_0)\\ne0$ implies $f$ is not differentiable at $x_0$ or $x_0$ is not a local minimum; it is logically equivalent to the original implication."
            },
            {
                "title": "Disproving a universal statement",
                "prompt": "A note claims: \"Every symmetric matrix is positive definite.\" Negate the claim and give a concrete $2\\times2$ counterexample with eigenvalues.",
                "hint": "The negation is an existence statement; try a diagonal matrix with a zero or negative entry.",
                "steps": [
                    "Negation: there exists a symmetric matrix that is not positive definite.",
                    "Take $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$; it is symmetric, but $v=(0,1)$ gives $v^TAv=0$, so it is not positive definite.",
                    "Equivalently its eigenvalues are $1$ and $0$, and positive definiteness requires all eigenvalues to be strictly positive."
                ],
                "result": "The negation is existential; $A=\\operatorname{diag}(1,0)$ is symmetric but has zero eigenvalue, hence is not positive definite."
            }
        ],
        "pitfalls": [
            "Applying “Negation moves through quantifiers and flips them” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Logic & Proof Methods”: A contrapositive proof of $P \\implies Q$ ends by deriving $\\neg P$ from $\\neg Q$. A contradiction proof of $P \\implies Q$ assumes $P$ **and** $\\neg Q$ and derives any contradiction. Both are valid, but mixing them up can leave a proof with an unused assumption.",
            "Skipping the type, domain or quantifier audit for “Logic & Proof Methods”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Logic & Proof Methods”: Symmetric difference contains elements in exactly one set, sorted."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Logic & Proof Methods”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Negation moves through quantifiers and flips them”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Negation moves through quantifiers and flips them” asserts in “Logic & Proof Methods”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: To prove $P \\implies Q$ directly, assume $P$ is true and use definitions, known theorems and valid deductions to conclude $Q$.",
                                "Read the display “Negation moves through quantifiers and flips them” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Translate statements into propositional and predicate logic and evaluate truth tables. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Negation moves through quantifiers and flips them” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Negation moves through quantifiers and flips them” in “Logic & Proof Methods”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Negation moves through quantifiers and flips them”. Use the first objective as a checklist: Translate statements into propositional and predicate logic and evaluate truth tables.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Logic & Proof Methods”: A contrapositive proof of $P \\implies Q$ ends by deriving $\\neg P$ from $\\neg Q$. A contradiction proof of $P \\implies Q$ assumes $P$ **and** $\\neg Q$ and derives any contradiction. Both are valid, but mixing them up can leave a proof with an unused assumption.",
                                "Repair the argument by restoring the missing hypothesis before applying “Negation moves through quantifiers and flips them”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Negation moves through quantifiers and flips them” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Logic & Proof Methods” is not a single formula but a chain of precise implications: Translate statements into propositional and predicate logic and evaluate truth tables.",
                                "Negate quantified statements correctly by flipping quantifiers and negating the predicate.",
                                "Every proof is an argument with explicit assumptions and a valid chain of implications.",
                                "Before choosing a technique, negate the quantifiers and identify the precise logical form of what must be shown.",
                                "Package the derivation as the display “Negation moves through quantifiers and flips them”, then verify that the final step matches the formal anchor: To prove $P \\implies Q$ directly, assume $P$ is true and use definitions, known theorems and valid deductions to conclude $Q$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Negation moves through quantifiers and flips them” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Truth table with three variables” is correct by matching each of its transitions to “Negation moves through quantifiers and flips them”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Truth table with three variables” obtains: Whenever $P \\land Q$ is true, $P$ is true, so $P \\lor R$ is true. Hence the implication is true in every row; it is a tautology.",
                                "Each transition must respect the types and hypotheses in “Negation moves through quantifiers and flips them”. The subtle failure to test is: Watch the hidden hypothesis in “Logic & Proof Methods”: A contrapositive proof of $P \\implies Q$ ends by deriving $\\neg P$ from $\\neg Q$. A contradiction proof of $P \\implies Q$ assumes $P$ **and** $\\neg Q$ and derives any contradiction. Both are valid, but mixing them up can leave a proof with an unused assumption.",
                                "Implement or outline the diagnostic in “Coding lab: Logic & Proof Methods”. Verify Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals."
                            ],
                            "result": "The audit matches every transition of “Truth table with three variables” to “Negation moves through quantifiers and flips them”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Logic & Proof Methods” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Logic & Proof Methods”: A contrapositive proof of $P \\implies Q$ ends by deriving $\\neg P$ from $\\neg Q$. A contradiction proof of $P \\implies Q$ assumes $P$ **and** $\\neg Q$ and derives any contradiction. Both are valid, but mixing them up can leave a proof with an unused assumption.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Negation moves through quantifiers and flips them” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Negation moves through quantifiers and flips them” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Negation moves through quantifiers and flips them”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Truth table with three variables” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Truth table with three variables”, whose outcome is: Whenever $P \\land Q$ is true, $P$ is true, so $P \\lor R$ is true. Hence the implication is true in every row; it is a tautology.",
                                "Perturb a single input or parameter and read the predicted scaling from “Negation moves through quantifiers and flips them”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Symmetric difference contains elements in exactly one set, sorted."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Negation moves through quantifiers and flips them”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Logic & Proof Methods” into a concrete modelling task. The lesson's connection is: “In modern machine learning, propositions, truth tables, quantifiers, implications, and the standard proof templates: direct, contrapositive, contradiction, existence and uniqueness determines how pipelines behave at scale. Every proof is an argument with explicit assumptions and a valid chain of implications. Before choosing a technique, negate the quantifiers and identify the precise logical form of what must be shown.” Specify the data or distribution, the quantity computed using “Negation moves through quantifiers and flips them”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, propositions, truth tables, quantifiers, implications, and the standard proof templates: direct, contrapositive, contradiction, existence and uniqueness determines how pipelines behave at scale. Every proof is an argument with explicit assumptions and a valid chain of implications. Before choosing a technique, negate the quantifiers and identify the precise logical form of what must be shown.",
                                "Map every component of the model to an object in “Negation moves through quantifiers and flips them”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Logic & Proof Methods”. Validate it with: Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Logic & Proof Methods”: A contrapositive proof of $P \\implies Q$ ends by deriving $\\neg P$ from $\\neg Q$. A contradiction proof of $P \\implies Q$ assumes $P$ **and** $\\neg Q$ and derives any contradiction. Both are valid, but mixing them up can leave a proof with an unused assumption.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Negation moves through quantifiers and flips them”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Logic & Proof Methods”. Choose one prerequisite idea from Sets, Logic, Proofs & Combinatorics, combine it explicitly with “Negation moves through quantifiers and flips them”, implement or outline “Coding lab: Logic & Proof Methods”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Rigorous reasoning for theoretical papers: set operations and cardinality, propositional and predicate logic, direct and contradiction proofs, induction and recursion, combinatorics, and asymptotic notation.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Negation moves through quantifiers and flips them” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Logic & Proof Methods” and run the checks: Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Logic & Proof Methods”: A contrapositive proof of $P \\implies Q$ ends by deriving $\\neg P$ from $\\neg Q$. A contradiction proof of $P \\implies Q$ assumes $P$ **and** $\\neg Q$ and derives any contradiction. Both are valid, but mixing them up can leave a proof with an unused assumption.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Sets, Logic, Proofs & Combinatorics to “Negation moves through quantifiers and flips them”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L2.3": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Mathematical rigor is a communication protocol: it fixes what is being assumed, what is being claimed, and which inference connects them. Logic, induction, counting and asymptotics are the tools that make those connections checkable and prevent a plausible pattern from being mistaken for a proof. For “Induction & Recursion”, anchor every manipulation in the display labelled “The Fibonacci sequence”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: State and use the principle of mathematical induction, including base case and inductive step. Use strong induction and recursive definitions to prove statements about sequences and algorithms. Identify and avoid common induction errors.",
                    "A compact orientation is this: Induction is the bridge from one case to all cases: verify the anchor, state the hypothesis explicitly, and make the step valid for arbitrary k. Recursion defines infinite families from finite rules, and proof by induction is how those families are controlled. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For every proof, write the quantifiers first, then name the proof strategy, then verify the boundary case. For asymptotic claims, exhibit the constants or limiting ratio instead of trusting a dominant-term slogan; for counting arguments, check that the cases are disjoint and exhaustive. The danger with “Induction & Recursion” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Prove a sum formula”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Induction proof for a geometric sum",
                "prompt": "Prove by induction that $\\sum_{k=0}^{n}2^k=2^{n+1}-1$ for all $n\\ge0$.",
                "hint": "Check $n=0$ and add $2^{n+1}$ to both sides in the inductive step.",
                "steps": [
                    "Base case $n=0$: the left side is $2^0=1$ and the right side is $2^1-1=1$.",
                    "Assume the identity for $n$. Then $\\sum_{k=0}^{n+1}2^k=(2^{n+1}-1)+2^{n+1}=2\\cdot2^{n+1}-1=2^{n+2}-1$.",
                    "This is exactly the formula with $n+1$ in place of $n$, so induction proves the claim for all $n\\ge0$."
                ],
                "result": "The identity holds by the base case $n=0$ and the inductive step adding $2^{n+1}$."
            },
            {
                "title": "Recursion depth and cost",
                "prompt": "A recursive function solves $T(n)=2T(n/2)+n$ with $T(1)=1$. Compute $T(2),T(4),T(8)$ and conjecture the closed form.",
                "hint": "Expand one level at a time: each level contributes $n$.",
                "steps": [
                    "$T(2)=2T(1)+2=4$; $T(4)=2T(2)+4=12$; $T(8)=2T(4)+8=32$.",
                    "Each of the $\\log_2 n$ levels contributes $n$, so $T(n)=n\\log_2 n+n$ for powers of two.",
                    "Checking $n=8$: $8\\cdot3+8=32$, consistent; this is the merge-sort recursion."
                ],
                "result": "$T(2)=4$, $T(4)=12$, $T(8)=32$ and $T(n)=n\\log_2 n+n$ for $n=2^k$."
            }
        ],
        "pitfalls": [
            "Applying “The Fibonacci sequence” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Induction & Recursion”: The statement $\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$ also holds at $n=0$ if the empty sum is $0$. But a formula such as \"$n^2 + n + 41$ is prime\" holds for $n=0,1,\\dots,39$ and fails at $n=40$ ($40^2+40+41=41^2$). Checking many small values is not a proof.",
            "Skipping the type, domain or quantifier audit for “Induction & Recursion”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Induction & Recursion”: Symmetric difference contains elements in exactly one set, sorted."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Induction & Recursion”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “The Fibonacci sequence”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “The Fibonacci sequence” asserts in “Induction & Recursion”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: To prove $P(n)$ for all $n \\ge n_0$, assume $P(n_0), P(n_0+1), \\dots, P(k)$ are all true for some $k \\ge n_0$, and prove $P(k+1)$. The base cases may need to include several values.",
                                "Read the display “The Fibonacci sequence” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: State and use the principle of mathematical induction, including base case and inductive step. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “The Fibonacci sequence” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “The Fibonacci sequence” in “Induction & Recursion”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “The Fibonacci sequence”. Use the first objective as a checklist: State and use the principle of mathematical induction, including base case and inductive step.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Induction & Recursion”: The statement $\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$ also holds at $n=0$ if the empty sum is $0$. But a formula such as \"$n^2 + n + 41$ is prime\" holds for $n=0,1,\\dots,39$ and fails at $n=40$ ($40^2+40+41=41^2$). Checking many small values is not a proof.",
                                "Repair the argument by restoring the missing hypothesis before applying “The Fibonacci sequence”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “The Fibonacci sequence” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Induction & Recursion” is not a single formula but a chain of precise implications: State and use the principle of mathematical induction, including base case and inductive step.",
                                "Use strong induction and recursive definitions to prove statements about sequences and algorithms.",
                                "Induction is the bridge from one case to all cases: verify the anchor, state the hypothesis explicitly, and make the step valid for arbitrary k.",
                                "Recursion defines infinite families from finite rules, and proof by induction is how those families are controlled.",
                                "Package the derivation as the display “The Fibonacci sequence”, then verify that the final step matches the formal anchor: To prove $P(n)$ for all $n \\ge n_0$, assume $P(n_0), P(n_0+1), \\dots, P(k)$ are all true for some $k \\ge n_0$, and prove $P(k+1)$. The base cases may need to include several values."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “The Fibonacci sequence” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Prove a sum formula” is correct by matching each of its transitions to “The Fibonacci sequence”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Prove a sum formula” obtains: Then $\\sum_{i=1}^{k+1} i^2 = \\frac{k(k+1)(2k+1)}{6} + (k+1)^2 = \\frac{(k+1)(k(2k+1)+6(k+1))}{6} = \\frac{(k+1)(2k^2+7k+6)}{6} = \\frac{(k+1)(k+2)(2k+3)}{6}$.",
                                "Each transition must respect the types and hypotheses in “The Fibonacci sequence”. The subtle failure to test is: Watch the hidden hypothesis in “Induction & Recursion”: The statement $\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$ also holds at $n=0$ if the empty sum is $0$. But a formula such as \"$n^2 + n + 41$ is prime\" holds for $n=0,1,\\dots,39$ and fails at $n=40$ ($40^2+40+41=41^2$). Checking many small values is not a proof.",
                                "Implement or outline the diagnostic in “Coding lab: Induction & Recursion”. Verify Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals."
                            ],
                            "result": "The audit matches every transition of “Prove a sum formula” to “The Fibonacci sequence”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Induction & Recursion” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Induction & Recursion”: The statement $\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$ also holds at $n=0$ if the empty sum is $0$. But a formula such as \"$n^2 + n + 41$ is prime\" holds for $n=0,1,\\dots,39$ and fails at $n=40$ ($40^2+40+41=41^2$). Checking many small values is not a proof.",
                                "Construct a concrete object that keeps every remaining hypothesis of “The Fibonacci sequence” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “The Fibonacci sequence” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “The Fibonacci sequence”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Prove a sum formula” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Prove a sum formula”, whose outcome is: Then $\\sum_{i=1}^{k+1} i^2 = \\frac{k(k+1)(2k+1)}{6} + (k+1)^2 = \\frac{(k+1)(k(2k+1)+6(k+1))}{6} = \\frac{(k+1)(2k^2+7k+6)}{6} = \\frac{(k+1)(k+2)(2k+3)}{6}$.",
                                "Perturb a single input or parameter and read the predicted scaling from “The Fibonacci sequence”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Symmetric difference contains elements in exactly one set, sorted."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “The Fibonacci sequence”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Induction & Recursion” into a concrete modelling task. The lesson's connection is: “Many convergence proofs for iterative algorithms use telescoping bounds or \"by induction on $t$\" to show a Lyapunov function decreases. The base case is the initialization; the induction step is one update of the algorithm. A common error in papers is a step that silently requires a stronger hypothesis, which is why strong induction is often introduced as a clean fix.” Specify the data or distribution, the quantity computed using “The Fibonacci sequence”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: Many convergence proofs for iterative algorithms use telescoping bounds or \"by induction on $t$\" to show a Lyapunov function decreases. The base case is the initialization; the induction step is one update of the algorithm. A common error in papers is a step that silently requires a stronger hypothesis, which is why strong induction is often introduced as a clean fix.",
                                "Map every component of the model to an object in “The Fibonacci sequence”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Induction & Recursion”. Validate it with: Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Induction & Recursion”: The statement $\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$ also holds at $n=0$ if the empty sum is $0$. But a formula such as \"$n^2 + n + 41$ is prime\" holds for $n=0,1,\\dots,39$ and fails at $n=40$ ($40^2+40+41=41^2$). Checking many small values is not a proof.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “The Fibonacci sequence”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Induction & Recursion”. Choose one prerequisite idea from Sets, Logic, Proofs & Combinatorics, combine it explicitly with “The Fibonacci sequence”, implement or outline “Coding lab: Induction & Recursion”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Rigorous reasoning for theoretical papers: set operations and cardinality, propositional and predicate logic, direct and contradiction proofs, induction and recursion, combinatorics, and asymptotic notation.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “The Fibonacci sequence” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Induction & Recursion” and run the checks: Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Induction & Recursion”: The statement $\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$ also holds at $n=0$ if the empty sum is $0$. But a formula such as \"$n^2 + n + 41$ is prime\" holds for $n=0,1,\\dots,39$ and fails at $n=40$ ($40^2+40+41=41^2$). Checking many small values is not a proof.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Sets, Logic, Proofs & Combinatorics to “The Fibonacci sequence”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L2.4": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Mathematical rigor is a communication protocol: it fixes what is being assumed, what is being claimed, and which inference connects them. Logic, induction, counting and asymptotics are the tools that make those connections checkable and prevent a plausible pattern from being mistaken for a proof. For “Combinatorics & Counting”, anchor every manipulation in the display labelled “Ordered selections (permutations) and unordered selections (combinations)”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Apply the sum and product rules to decompose counting problems. Count arrangements and selections with permutations, combinations and multinomial coefficients. Use Pascal's identity, the binomial theorem, pigeonhole and inclusion–exclusion to prove counting claims.",
                    "A compact orientation is this: Count a complex object by decomposing it into disjoint cases (sum rule) and independent steps (product rule), then correct for order and overlaps. Binomial coefficients and inclusion–exclusion are the two most reusable corrections. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For every proof, write the quantifiers first, then name the proof strategy, then verify the boundary case. For asymptotic claims, exhibit the constants or limiting ratio instead of trusting a dominant-term slogan; for counting arguments, check that the cases are disjoint and exhaustive. The danger with “Combinatorics & Counting” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Counting passwords”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Counting with a forbidden symbol",
                "prompt": "How many length-$6$ strings over $\\{a,b,c\\}$ contain at least one $a$? How many contain exactly two $a$'s?",
                "hint": "Count complements and use $\\binom{n}{k}$ for positions.",
                "steps": [
                    "Total strings: $3^6=729$; strings with no $a$: $2^6=64$, so with at least one $a$: $729-64=665$.",
                    "Exactly two $a$'s: choose the two positions in $\\binom62=15$ ways, then each remaining position has $2$ choices, giving $15\\cdot2^4=240$.",
                    "These counts partition the strings and can be sanity-checked by summing over the number of $a$'s: $\\sum_k\\binom6k2^{6-k}=3^6$."
                ],
                "result": "$665$ strings contain at least one $a$, and $240$ contain exactly two."
            },
            {
                "title": "Birthday collision estimate",
                "prompt": "In a batch of $n=32$ examples drawn uniformly from $d=365$ classes with replacement, what is the approximate probability that at least two examples share a class? Use $1-\\exp(-n(n-1)/(2d))$.",
                "hint": "Plug into the Poisson approximation and compare with the exact complement product if desired.",
                "steps": [
                    "$n(n-1)/(2d)=32\\cdot31/(730)=992/730\\approx1.3589$.",
                    "The approximate probability is $1-e^{-1.3589}\\approx1-0.2568=0.7432$.",
                    "So roughly $74\\%$ of such batches contain a collision; the approximation is good when $n$ is small relative to $\\sqrt d$, and $32$ is moderate compared with $19$."
                ],
                "result": "About $74.3\\%$; collisions become likely much earlier than $n=365$ because there are $\\binom n2$ pairs."
            }
        ],
        "pitfalls": [
            "Applying “Ordered selections (permutations) and unordered selections (combinations)” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Combinatorics & Counting”: There are 4 choices for the first letter, 3 for the second, 2 for the third and 1 for the fourth: 4! = 24.",
            "Skipping the type, domain or quantifier audit for “Combinatorics & Counting”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Combinatorics & Counting”: Symmetric difference contains elements in exactly one set, sorted."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Combinatorics & Counting”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Ordered selections (permutations) and unordered selections (combinations)”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Ordered selections (permutations) and unordered selections (combinations)” asserts in “Combinatorics & Counting”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The binomial coefficient satisfies symmetry, Pascal's identity and the absorption identity:",
                                "Read the display “Ordered selections (permutations) and unordered selections (combinations)” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Apply the sum and product rules to decompose counting problems. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Ordered selections (permutations) and unordered selections (combinations)” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Ordered selections (permutations) and unordered selections (combinations)” in “Combinatorics & Counting”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Ordered selections (permutations) and unordered selections (combinations)”. Use the first objective as a checklist: Apply the sum and product rules to decompose counting problems.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Combinatorics & Counting”: There are 4 choices for the first letter, 3 for the second, 2 for the third and 1 for the fourth: 4! = 24.",
                                "Repair the argument by restoring the missing hypothesis before applying “Ordered selections (permutations) and unordered selections (combinations)”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Ordered selections (permutations) and unordered selections (combinations)” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Combinatorics & Counting” is not a single formula but a chain of precise implications: Apply the sum and product rules to decompose counting problems.",
                                "Count arrangements and selections with permutations, combinations and multinomial coefficients.",
                                "Count a complex object by decomposing it into disjoint cases (sum rule) and independent steps (product rule), then correct for order and overlaps.",
                                "Binomial coefficients and inclusion–exclusion are the two most reusable corrections.",
                                "Package the derivation as the display “Ordered selections (permutations) and unordered selections (combinations)”, then verify that the final step matches the formal anchor: The binomial coefficient satisfies symmetry, Pascal's identity and the absorption identity:"
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Ordered selections (permutations) and unordered selections (combinations)” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Counting passwords” is correct by matching each of its transitions to “Ordered selections (permutations) and unordered selections (combinations)”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Counting passwords” obtains: Letters: $26 \\cdot 25 = 650$. Digits with repetition: $10^3 = 1000$. Total: $650{,}000$. With distinct digits: $10\\cdot9\\cdot8 = 720$, giving $650\\cdot720 = 468{,}000$.",
                                "Each transition must respect the types and hypotheses in “Ordered selections (permutations) and unordered selections (combinations)”. The subtle failure to test is: Watch the hidden hypothesis in “Combinatorics & Counting”: There are 4 choices for the first letter, 3 for the second, 2 for the third and 1 for the fourth: 4! = 24.",
                                "Implement or outline the diagnostic in “Coding lab: Combinatorics & Counting”. Verify Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals."
                            ],
                            "result": "The audit matches every transition of “Counting passwords” to “Ordered selections (permutations) and unordered selections (combinations)”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Combinatorics & Counting” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Combinatorics & Counting”: There are 4 choices for the first letter, 3 for the second, 2 for the third and 1 for the fourth: 4! = 24.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Ordered selections (permutations) and unordered selections (combinations)” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Ordered selections (permutations) and unordered selections (combinations)” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Ordered selections (permutations) and unordered selections (combinations)”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Counting passwords” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Counting passwords”, whose outcome is: Letters: $26 \\cdot 25 = 650$. Digits with repetition: $10^3 = 1000$. Total: $650{,}000$. With distinct digits: $10\\cdot9\\cdot8 = 720$, giving $650\\cdot720 = 468{,}000$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Ordered selections (permutations) and unordered selections (combinations)”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Symmetric difference contains elements in exactly one set, sorted."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Ordered selections (permutations) and unordered selections (combinations)”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Combinatorics & Counting” into a concrete modelling task. The lesson's connection is: “Counting arguments estimate the number of possible labelings, hypotheses or discretized parameter configurations. Pigeonhole-style and counting bounds often appear in lower bounds for learning and communication: if there are too many distinguishable objects for the number of available messages, two objects must collide.” Specify the data or distribution, the quantity computed using “Ordered selections (permutations) and unordered selections (combinations)”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: Counting arguments estimate the number of possible labelings, hypotheses or discretized parameter configurations. Pigeonhole-style and counting bounds often appear in lower bounds for learning and communication: if there are too many distinguishable objects for the number of available messages, two objects must collide.",
                                "Map every component of the model to an object in “Ordered selections (permutations) and unordered selections (combinations)”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Combinatorics & Counting”. Validate it with: Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Combinatorics & Counting”: There are 4 choices for the first letter, 3 for the second, 2 for the third and 1 for the fourth: 4! = 24.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Ordered selections (permutations) and unordered selections (combinations)”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Combinatorics & Counting”. Choose one prerequisite idea from Sets, Logic, Proofs & Combinatorics, combine it explicitly with “Ordered selections (permutations) and unordered selections (combinations)”, implement or outline “Coding lab: Combinatorics & Counting”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Rigorous reasoning for theoretical papers: set operations and cardinality, propositional and predicate logic, direct and contradiction proofs, induction and recursion, combinatorics, and asymptotic notation.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Ordered selections (permutations) and unordered selections (combinations)” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Combinatorics & Counting” and run the checks: Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Combinatorics & Counting”: There are 4 choices for the first letter, 3 for the second, 2 for the third and 1 for the fourth: 4! = 24.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Sets, Logic, Proofs & Combinatorics to “Ordered selections (permutations) and unordered selections (combinations)”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L2.5": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Mathematical rigor is a communication protocol: it fixes what is being assumed, what is being claimed, and which inference connects them. Logic, induction, counting and asymptotics are the tools that make those connections checkable and prevent a plausible pattern from being mistaken for a proof. For “Asymptotics & Growth”, anchor every manipulation in the display labelled “Lower bound, tight bound and strict growth”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Read and write formal O, Ω, Θ and o definitions with explicit constants and thresholds. Compare growth rates using limits and standard hierarchies. Interpret asymptotic statements in algorithm analysis and learning theory without losing the hidden constants.",
                    "A compact orientation is this: Asymptotic notation is a precise language for growth: O is an upper bound, Ω a lower bound, Θ a tight bound, and o strict dominance. Use limit tests and the standard hierarchy to compare functions quickly, and always ask what the hidden constants and quantifiers mean. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For every proof, write the quantifiers first, then name the proof strategy, then verify the boundary case. For asymptotic claims, exhibit the constants or limiting ratio instead of trusting a dominant-term slogan; for counting arguments, check that the cases are disjoint and exhaustive. The danger with “Asymptotics & Growth” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “From the definition”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Big-O of a training loop",
                "prompt": "A loop evaluates a model on $n$ examples, using a matrix multiply costing $O(d^2)$ per example, repeated for $k$ epochs. Give the total complexity in big-O notation and identify the term that dominates when $k$ is fixed and $d$ grows.",
                "hint": "Multiply per-example cost by examples and epochs.",
                "steps": [
                    "One epoch costs $O(n d^2)$, and $k$ epochs cost $O(k n d^2)$.",
                    "For fixed $k$, the cost is $O(n d^2)$ in $n$ and $d$; if $n$ and $d$ both scale, the product matters rather than either term alone.",
                    "If the loop also stores an $n\\times n$ pairwise matrix, an additional $O(n^2)$ or $O(n^2d)$ term could dominate in the large-$n$ regime."
                ],
                "result": "$O(k n d^2)$; with fixed $k$ the dominant model computation is quadratic in feature dimension and linear in dataset size."
            },
            {
                "title": "Asymptotic equivalence check",
                "prompt": "Show that $3n^2+5n+7=\\Theta(n^2)$ by exhibiting explicit constants $c_1,c_2,N$ such that $c_1n^2\\le3n^2+5n+7\\le c_2n^2$ for all $n\\ge N$.",
                "hint": "Bound the lower-order terms for $n\\ge1$ and choose constants accordingly.",
                "steps": [
                    "For $n\\ge1$, $3n^2+5n+7\\le3n^2+5n^2+7n^2=15n^2$, so $c_2=15$ works.",
                    "Also $3n^2+5n+7\\ge3n^2$ for $n\\ge0$, so $c_1=3$ works with $N=1$.",
                    "Thus $3n^2\\le3n^2+5n+7\\le15n^2$ for all $n\\ge1$, proving the Theta bound."
                ],
                "result": "Take $c_1=3$, $c_2=15$ and $N=1$; then $c_1n^2\\le3n^2+5n+7\\le c_2n^2$ for all $n\\ge1$."
            }
        ],
        "pitfalls": [
            "Applying “Lower bound, tight bound and strict growth” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Asymptotics & Growth”: Logarithmic functions grow slower than any positive power, so log n = O(n). The other claims are false: n² grows faster than n, n log n ≪ n², and 2ⁿ grows faster than n².",
            "Skipping the type, domain or quantifier audit for “Asymptotics & Growth”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Asymptotics & Growth”: Symmetric difference contains elements in exactly one set, sorted."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Asymptotics & Growth”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Lower bound, tight bound and strict growth”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Lower bound, tight bound and strict growth” asserts in “Asymptotics & Growth”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: We write $f(n) = O(g(n))$ if there exist constants $C > 0$ and $n_0$ such that $|f(n)| \\le C|g(n)|$ for all $n \\ge n_0$. We say \"$f$ is big-O of $g$\" or \"$f$ grows at most as fast as $g$.\"",
                                "Read the display “Lower bound, tight bound and strict growth” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Read and write formal O, Ω, Θ and o definitions with explicit constants and thresholds. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Lower bound, tight bound and strict growth” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Lower bound, tight bound and strict growth” in “Asymptotics & Growth”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Lower bound, tight bound and strict growth”. Use the first objective as a checklist: Read and write formal O, Ω, Θ and o definitions with explicit constants and thresholds.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Asymptotics & Growth”: Logarithmic functions grow slower than any positive power, so log n = O(n). The other claims are false: n² grows faster than n, n log n ≪ n², and 2ⁿ grows faster than n².",
                                "Repair the argument by restoring the missing hypothesis before applying “Lower bound, tight bound and strict growth”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Lower bound, tight bound and strict growth” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Asymptotics & Growth” is not a single formula but a chain of precise implications: Read and write formal O, Ω, Θ and o definitions with explicit constants and thresholds.",
                                "Compare growth rates using limits and standard hierarchies.",
                                "Asymptotic notation is a precise language for growth: O is an upper bound, Ω a lower bound, Θ a tight bound, and o strict dominance.",
                                "Use limit tests and the standard hierarchy to compare functions quickly, and always ask what the hidden constants and quantifiers mean.",
                                "Package the derivation as the display “Lower bound, tight bound and strict growth”, then verify that the final step matches the formal anchor: We write $f(n) = O(g(n))$ if there exist constants $C > 0$ and $n_0$ such that $|f(n)| \\le C|g(n)|$ for all $n \\ge n_0$. We say \"$f$ is big-O of $g$\" or \"$f$ grows at most as fast as $g$.\""
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Lower bound, tight bound and strict growth” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “From the definition” is correct by matching each of its transitions to “Lower bound, tight bound and strict growth”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “From the definition” obtains: State the conclusion in the same notation used in the prompt.",
                                "Each transition must respect the types and hypotheses in “Lower bound, tight bound and strict growth”. The subtle failure to test is: Watch the hidden hypothesis in “Asymptotics & Growth”: Logarithmic functions grow slower than any positive power, so log n = O(n). The other claims are false: n² grows faster than n, n log n ≪ n², and 2ⁿ grows faster than n².",
                                "Implement or outline the diagnostic in “Coding lab: Asymptotics & Growth”. Verify Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals."
                            ],
                            "result": "The audit matches every transition of “From the definition” to “Lower bound, tight bound and strict growth”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Asymptotics & Growth” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Asymptotics & Growth”: Logarithmic functions grow slower than any positive power, so log n = O(n). The other claims are false: n² grows faster than n, n log n ≪ n², and 2ⁿ grows faster than n².",
                                "Construct a concrete object that keeps every remaining hypothesis of “Lower bound, tight bound and strict growth” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Lower bound, tight bound and strict growth” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Lower bound, tight bound and strict growth”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “From the definition” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “From the definition”, whose outcome is: State the conclusion in the same notation used in the prompt.",
                                "Perturb a single input or parameter and read the predicted scaling from “Lower bound, tight bound and strict growth”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Symmetric difference contains elements in exactly one set, sorted."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Lower bound, tight bound and strict growth”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Asymptotics & Growth” into a concrete modelling task. The lesson's connection is: “Two algorithms with the same $\\Theta(n^2)$ bound can differ by orders of magnitude on realistic sizes because of constants, memory access and parallelism. Asymptotics classify how costs scale; they do not replace experiments.” Specify the data or distribution, the quantity computed using “Lower bound, tight bound and strict growth”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: Two algorithms with the same $\\Theta(n^2)$ bound can differ by orders of magnitude on realistic sizes because of constants, memory access and parallelism. Asymptotics classify how costs scale; they do not replace experiments.",
                                "Map every component of the model to an object in “Lower bound, tight bound and strict growth”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Asymptotics & Growth”. Validate it with: Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Asymptotics & Growth”: Logarithmic functions grow slower than any positive power, so log n = O(n). The other claims are false: n² grows faster than n, n log n ≪ n², and 2ⁿ grows faster than n².”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Lower bound, tight bound and strict growth”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Asymptotics & Growth”. Choose one prerequisite idea from Sets, Logic, Proofs & Combinatorics, combine it explicitly with “Lower bound, tight bound and strict growth”, implement or outline “Coding lab: Asymptotics & Growth”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Rigorous reasoning for theoretical papers: set operations and cardinality, propositional and predicate logic, direct and contradiction proofs, induction and recursion, combinatorics, and asymptotic notation.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Lower bound, tight bound and strict growth” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Asymptotics & Growth” and run the checks: Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Asymptotics & Growth”: Logarithmic functions grow slower than any positive power, so log n = O(n). The other claims are false: n² grows faster than n, n log n ≪ n², and 2ⁿ grows faster than n².) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Sets, Logic, Proofs & Combinatorics to “Lower bound, tight bound and strict growth”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "C2": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Mathematical rigor is a communication protocol: it fixes what is being assumed, what is being claimed, and which inference connects them. Logic, induction, counting and asymptotics are the tools that make those connections checkable and prevent a plausible pattern from being mistaken for a proof. For “Checkpoint: Sets, Logic, Proofs & Combinatorics”, anchor every manipulation in the display labelled “Lower bound, tight bound and strict growth”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Write a short rigorous proof using the appropriate template. Count a combinatorial object with correct case handling. Classify and justify asymptotic growth of elementary functions.",
                    "A compact orientation is this: Rigorous reasoning is a craft: choose the logical form, name the objects and assumptions, then make every step checkable. With sets, logic, induction, counting and asymptotics in hand, you are ready to begin linear algebra in M3. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For every proof, write the quantifiers first, then name the proof strategy, then verify the boundary case. For asymptotic claims, exhibit the constants or limiting ratio instead of trusting a dominant-term slogan; for counting arguments, check that the cases are disjoint and exhaustive. The danger with “Checkpoint: Sets, Logic, Proofs & Combinatorics” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Set proof”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Mixed discrete-math proof audit",
                "prompt": "A proof claims: \"Since $2^{n+1}-1$ is odd for every $n\\ge0$, the sum $\\sum_{k=0}^{n}2^k$ is odd.\" Is the reasoning valid? Explain whether the statement is true and where the proof uses definitions.",
                "hint": "Check $n=0$: the sum is $1$, odd; for $n\\ge1$ the sum includes $1$ plus even terms.",
                "steps": [
                    "The formula $\\sum_{k=0}^n2^k=2^{n+1}-1$ is true by induction; $2^{n+1}$ is even, so subtracting $1$ gives an odd number.",
                    "The original justification invokes the formula without proving it; as a proof of the parity statement it is incomplete unless the geometric sum has already been established.",
                    "A self-contained proof can also note that the $k=0$ term is $1$ and every other term $2^k$ ($k\\ge1$) is even, so the sum is odd."
                ],
                "result": "The conclusion is true, but the quoted reasoning assumes the closed form; a complete proof should establish the sum formula or argue directly from parity of terms."
            },
            {
                "title": "Counting and asymptotics together",
                "prompt": "A hashing scheme uses $m=n^2$ buckets for $n$ items. Use the union bound $\\Pr[\\text{collision}]\\le\\binom n2/m$ and simplify asymptotically in $n$.",
                "hint": "$\\binom n2=n(n-1)/2$; divide by $n^2$.",
                "steps": [
                    "$\\binom n2/n^2=(n(n-1)/2)/n^2=\\frac12(1-1/n)$.",
                    "So the union-bound estimate approaches $1/2$ as $n\\to\\infty$ in $\\Theta(1)$ terms; it is a loose worst-case upper bound, not a tight collision probability.",
                    "For $n$ large, $m=n^2$ is still much smaller than the birthday threshold $n\\approx\\sqrt m$? Here $\\sqrt m=n$, so this is exactly the birthday scale and the upper bound is uninformative."
                ],
                "result": "The bound is $\\frac12(1-1/n)=\\Theta(1)$ and does not vanish; a sharper bound would use the product approximation."
            }
        ],
        "pitfalls": [
            "Applying “Lower bound, tight bound and strict growth” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Checkpoint: Sets, Logic, Proofs & Combinatorics”: The contrapositive turns the statement into an easy even/even calculation: n = 2k implies n² = 4k², even.",
            "Skipping the type, domain or quantifier audit for “Checkpoint: Sets, Logic, Proofs & Combinatorics”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Checkpoint: Sets, Logic, Proofs & Combinatorics”: Symmetric difference contains elements in exactly one set, sorted."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Checkpoint: Sets, Logic, Proofs & Combinatorics”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Lower bound, tight bound and strict growth”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Lower bound, tight bound and strict growth” asserts in “Checkpoint: Sets, Logic, Proofs & Combinatorics”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Checkpoint: Sets, Logic, Proofs & Combinatorics” is not a single formula but a chain of precise implications: Write a short rigorous proof using the appropriate template.",
                                "Read the display “Lower bound, tight bound and strict growth” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Write a short rigorous proof using the appropriate template. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Lower bound, tight bound and strict growth” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Lower bound, tight bound and strict growth” in “Checkpoint: Sets, Logic, Proofs & Combinatorics”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Lower bound, tight bound and strict growth”. Use the first objective as a checklist: Write a short rigorous proof using the appropriate template.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Checkpoint: Sets, Logic, Proofs & Combinatorics”: The contrapositive turns the statement into an easy even/even calculation: n = 2k implies n² = 4k², even.",
                                "Repair the argument by restoring the missing hypothesis before applying “Lower bound, tight bound and strict growth”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Lower bound, tight bound and strict growth” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Checkpoint: Sets, Logic, Proofs & Combinatorics” is not a single formula but a chain of precise implications: Write a short rigorous proof using the appropriate template.",
                                "Count a combinatorial object with correct case handling.",
                                "Rigorous reasoning is a craft: choose the logical form, name the objects and assumptions, then make every step checkable.",
                                "With sets, logic, induction, counting and asymptotics in hand, you are ready to begin linear algebra in M3.",
                                "Package the derivation as the display “Lower bound, tight bound and strict growth”, then verify that the final step matches the formal anchor: The central mechanism of “Checkpoint: Sets, Logic, Proofs & Combinatorics” is not a single formula but a chain of precise implications: Write a short rigorous proof using the appropriate template."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Lower bound, tight bound and strict growth” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Set proof” is correct by matching each of its transitions to “Lower bound, tight bound and strict growth”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Set proof” obtains: State the conclusion in the same notation used in the prompt.",
                                "Each transition must respect the types and hypotheses in “Lower bound, tight bound and strict growth”. The subtle failure to test is: Watch the hidden hypothesis in “Checkpoint: Sets, Logic, Proofs & Combinatorics”: The contrapositive turns the statement into an easy even/even calculation: n = 2k implies n² = 4k², even.",
                                "Implement or outline the diagnostic in “Coding lab: Checkpoint: Sets, Logic, Proofs & Combinatorics”. Verify Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals."
                            ],
                            "result": "The audit matches every transition of “Set proof” to “Lower bound, tight bound and strict growth”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Checkpoint: Sets, Logic, Proofs & Combinatorics” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Checkpoint: Sets, Logic, Proofs & Combinatorics”: The contrapositive turns the statement into an easy even/even calculation: n = 2k implies n² = 4k², even.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Lower bound, tight bound and strict growth” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Lower bound, tight bound and strict growth” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Lower bound, tight bound and strict growth”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Set proof” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Set proof”, whose outcome is: State the conclusion in the same notation used in the prompt.",
                                "Perturb a single input or parameter and read the predicted scaling from “Lower bound, tight bound and strict growth”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Symmetric difference contains elements in exactly one set, sorted."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Lower bound, tight bound and strict growth”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Checkpoint: Sets, Logic, Proofs & Combinatorics” into a concrete modelling task. The lesson's connection is: “In modern machine learning, a mixed assessment of set proofs, logic, induction, counting and asymptotic reasoning determines how pipelines behave at scale. Rigorous reasoning is a craft: choose the logical form, name the objects and assumptions, then make every step checkable. With sets, logic, induction, counting and asymptotics in hand, you are ready to begin linear algebra in M3.” Specify the data or distribution, the quantity computed using “Lower bound, tight bound and strict growth”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, a mixed assessment of set proofs, logic, induction, counting and asymptotic reasoning determines how pipelines behave at scale. Rigorous reasoning is a craft: choose the logical form, name the objects and assumptions, then make every step checkable. With sets, logic, induction, counting and asymptotics in hand, you are ready to begin linear algebra in M3.",
                                "Map every component of the model to an object in “Lower bound, tight bound and strict growth”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Checkpoint: Sets, Logic, Proofs & Combinatorics”. Validate it with: Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Checkpoint: Sets, Logic, Proofs & Combinatorics”: The contrapositive turns the statement into an easy even/even calculation: n = 2k implies n² = 4k², even.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Lower bound, tight bound and strict growth”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Checkpoint: Sets, Logic, Proofs & Combinatorics”. Choose one prerequisite idea from Sets, Logic, Proofs & Combinatorics, combine it explicitly with “Lower bound, tight bound and strict growth”, implement or outline “Coding lab: Checkpoint: Sets, Logic, Proofs & Combinatorics”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Rigorous reasoning for theoretical papers: set operations and cardinality, propositional and predicate logic, direct and contradiction proofs, induction and recursion, combinatorics, and asymptotic notation.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Lower bound, tight bound and strict growth” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Checkpoint: Sets, Logic, Proofs & Combinatorics” and run the checks: Symmetric difference contains elements in exactly one set, sorted; r is computed from the two set sizes and raised to the 9th power; Numeric value is rounded to 6 decimals",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Checkpoint: Sets, Logic, Proofs & Combinatorics”: The contrapositive turns the statement into an easy even/even calculation: n = 2k implies n² = 4k², even.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Sets, Logic, Proofs & Combinatorics to “Lower bound, tight bound and strict growth”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    }
};
