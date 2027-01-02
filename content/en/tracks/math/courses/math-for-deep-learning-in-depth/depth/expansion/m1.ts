import type { DepthExpansion } from "@/lib/course/depth";

export const m1Expansion: Record<string, DepthExpansion> = {
    "L1.1": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Precalculus is the operating system beneath every later derivation: inequalities control which exp/log transformations preserve order, functions encode transformations and compositions, complex phases generate rotations, series decide when infinite computations exist, and conics describe quadratic geometry. The goal is to recognize these structures inside ML formulas instead of manipulating symbols blindly. For “Real Numbers, Inequalities & Logarithms”, anchor every manipulation in the display labelled “Triangle inequality and reverse triangle inequality”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Use order, intervals, absolute value and the triangle inequality geometrically. Solve linear, quadratic, absolute-value and logarithmic equations and inequalities. Use exponential/logarithmic identities, including the stable log-sum-exp rewrite.",
                    "A compact orientation is this: Absolute value measures distance, exponential converts sums to products, and logarithm converts products back to sums. Master these three views — they explain domains, inequalities and the stable forms of ML losses. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Work with graphs and exact algebra side by side. State domain and range before simplifying, check a limiting or extreme value after each manipulation, and keep track of signs and periods; most errors in later matrix calculus and probability are disguised algebra or domain errors. The danger with “Real Numbers, Inequalities & Logarithms” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Interval and absolute value”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Log-sum inequality and numerical stability",
                "prompt": "Compare $\\log(1+e^{100})$ computed naively with the stable form $100+\\log(1+e^{-100})$. Explain why the stable expression is the one used in log-sum-exp.",
                "hint": "Factor out the largest exponent before taking the logarithm.",
                "steps": [
                    "Naively $e^{100}$ is finite in double precision but close to overflow; for larger inputs such as $1000$ it becomes $+\\infty$ and the logarithm fails.",
                    "Factoring gives $\\log(e^{100}(1+e^{-100}))=100+\\log(1+e^{-100})$, where $e^{-100}\\approx3.72\\times10^{-44}$ is harmlessly added to $1$.",
                    "The stable value is essentially $100$; the algebra is the same identity $\\log(ab)=\\log a+\\log b$, but the order of operations avoids overflow and underflow."
                ],
                "result": "$\\log(1+e^{100})=100+\\log(1+e^{-100})\\approx100$; factoring out the largest term keeps every intermediate value in floating-point range."
            },
            {
                "title": "Temperature scaling of a logit",
                "prompt": "A classifier gives logit $z=4$ for the positive class. Compute the sigmoid probability at temperature $T=1$ and $T=2$ and describe the effect on confidence.",
                "hint": "Temperature divides the logit before the sigmoid: $p_T=\\sigma(z/T)=1/(1+e^{-z/T})$.",
                "steps": [
                    "At $T=1$, $p=\\sigma(4)=1/(1+e^{-4})\\approx0.9820$.",
                    "At $T=2$, $p=\\sigma(2)=1/(1+e^{-2})\\approx0.8808$.",
                    "Increasing temperature flattens the logits and makes the predicted probability less extreme, which is the basis of temperature scaling for calibration."
                ],
                "result": "$p_1\\approx0.9820$ and $p_2\\approx0.8808$; raising $T$ softens confidence while preserving the ranking of classes."
            }
        ],
        "pitfalls": [
            "Applying “Triangle inequality and reverse triangle inequality” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Real Numbers, Inequalities & Logarithms”: You cannot \"move a variable across\" an inequality without tracking sign. When you multiply by an expression such as $x-2$, split into cases according to whether the factor is positive or negative.",
            "Skipping the type, domain or quantifier audit for “Real Numbers, Inequalities & Logarithms”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Real Numbers, Inequalities & Logarithms”: Uses the max-shift trick inside log-sum-exp."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Real Numbers, Inequalities & Logarithms”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Triangle inequality and reverse triangle inequality”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Triangle inequality and reverse triangle inequality” asserts in “Real Numbers, Inequalities & Logarithms”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For $a>0$, $a \\ne 1$ and $x>0$, the logarithm base $a$ is the exponent needed to produce $x$: $\\log_a x = y$ exactly when $a^y = x$. The natural logarithm is $\\ln x = \\log_e x$.",
                                "Read the display “Triangle inequality and reverse triangle inequality” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Use order, intervals, absolute value and the triangle inequality geometrically. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Triangle inequality and reverse triangle inequality” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Triangle inequality and reverse triangle inequality” in “Real Numbers, Inequalities & Logarithms”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Triangle inequality and reverse triangle inequality”. Use the first objective as a checklist: Use order, intervals, absolute value and the triangle inequality geometrically.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Real Numbers, Inequalities & Logarithms”: You cannot \"move a variable across\" an inequality without tracking sign. When you multiply by an expression such as $x-2$, split into cases according to whether the factor is positive or negative.",
                                "Repair the argument by restoring the missing hypothesis before applying “Triangle inequality and reverse triangle inequality”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Triangle inequality and reverse triangle inequality” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Real Numbers, Inequalities & Logarithms” is not a single formula but a chain of precise implications: Use order, intervals, absolute value and the triangle inequality geometrically.",
                                "Solve linear, quadratic, absolute-value and logarithmic equations and inequalities.",
                                "Absolute value measures distance, exponential converts sums to products, and logarithm converts products back to sums.",
                                "Master these three views — they explain domains, inequalities and the stable forms of ML losses.",
                                "Package the derivation as the display “Triangle inequality and reverse triangle inequality”, then verify that the final step matches the formal anchor: For $a>0$, $a \\ne 1$ and $x>0$, the logarithm base $a$ is the exponent needed to produce $x$: $\\log_a x = y$ exactly when $a^y = x$. The natural logarithm is $\\ln x = \\log_e x$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Triangle inequality and reverse triangle inequality” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Interval and absolute value” is correct by matching each of its transitions to “Triangle inequality and reverse triangle inequality”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Interval and absolute value” obtains: $|x+2|\\le5 \\iff -5\\le x+2\\le5 \\iff -7\\le x\\le3$, so $[-7,3]$. $x^2-4=(x-2)(x+2)>0$ outside the roots: $(-\\infty,-2)\\cup(2,\\infty)$.",
                                "Each transition must respect the types and hypotheses in “Triangle inequality and reverse triangle inequality”. The subtle failure to test is: Watch the hidden hypothesis in “Real Numbers, Inequalities & Logarithms”: You cannot \"move a variable across\" an inequality without tracking sign. When you multiply by an expression such as $x-2$, split into cases according to whether the factor is positive or negative.",
                                "Implement or outline the diagnostic in “Coding lab: Real Numbers, Inequalities & Logarithms”. Verify Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs."
                            ],
                            "result": "The audit matches every transition of “Interval and absolute value” to “Triangle inequality and reverse triangle inequality”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Real Numbers, Inequalities & Logarithms” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Real Numbers, Inequalities & Logarithms”: You cannot \"move a variable across\" an inequality without tracking sign. When you multiply by an expression such as $x-2$, split into cases according to whether the factor is positive or negative.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Triangle inequality and reverse triangle inequality” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Triangle inequality and reverse triangle inequality” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Triangle inequality and reverse triangle inequality”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Interval and absolute value” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Interval and absolute value”, whose outcome is: $|x+2|\\le5 \\iff -5\\le x+2\\le5 \\iff -7\\le x\\le3$, so $[-7,3]$. $x^2-4=(x-2)(x+2)>0$ outside the roots: $(-\\infty,-2)\\cup(2,\\infty)$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Triangle inequality and reverse triangle inequality”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Uses the max-shift trick inside log-sum-exp."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Triangle inequality and reverse triangle inequality”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Real Numbers, Inequalities & Logarithms” into a concrete modelling task. The lesson's connection is: “Cross-entropy losses, softmax, log-likelihoods and variational objectives are all built from logarithms and exponentials. Using the algebraically equal but numerically stable form is part of understanding the math.” Specify the data or distribution, the quantity computed using “Triangle inequality and reverse triangle inequality”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: Cross-entropy losses, softmax, log-likelihoods and variational objectives are all built from logarithms and exponentials. Using the algebraically equal but numerically stable form is part of understanding the math.",
                                "Map every component of the model to an object in “Triangle inequality and reverse triangle inequality”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Real Numbers, Inequalities & Logarithms”. Validate it with: Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Real Numbers, Inequalities & Logarithms”: You cannot \"move a variable across\" an inequality without tracking sign. When you multiply by an expression such as $x-2$, split into cases according to whether the factor is positive or negative.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Triangle inequality and reverse triangle inequality”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Real Numbers, Inequalities & Logarithms”. Choose one prerequisite idea from Algebra, Functions & Precalculus, combine it explicitly with “Triangle inequality and reverse triangle inequality”, implement or outline “Coding lab: Real Numbers, Inequalities & Logarithms”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“The language of mathematical models: real inequalities and logarithms, function families and transformations, the unit circle and complex rotations, sequences and infinite series, then analytic geometry and conics.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Triangle inequality and reverse triangle inequality” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Real Numbers, Inequalities & Logarithms” and run the checks: Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Real Numbers, Inequalities & Logarithms”: You cannot \"move a variable across\" an inequality without tracking sign. When you multiply by an expression such as $x-2$, split into cases according to whether the factor is positive or negative.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Algebra, Functions & Precalculus to “Triangle inequality and reverse triangle inequality”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L1.2": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Precalculus is the operating system beneath every later derivation: inequalities control which exp/log transformations preserve order, functions encode transformations and compositions, complex phases generate rotations, series decide when infinite computations exist, and conics describe quadratic geometry. The goal is to recognize these structures inside ML formulas instead of manipulating symbols blindly. For “Functions, Graphs & Transformations”, anchor every manipulation in the display labelled “Stretch, shift and reflect parameters”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Determine domain and range and decide when a function has an inverse. Apply the transformation y = a f(b(x−h)) + k to graphs and read parameters from a plot. Recognize polynomial, rational, exponential, logarithmic and sigmoid families and their roles in ML.",
                    "A compact orientation is this: A function is defined by its domain, codomain and rule. Transformations are easiest when read as composition, and invertibility is what allows a map to be undone — a property at the heart of probability flow models. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Work with graphs and exact algebra side by side. State domain and range before simplifying, check a limiting or extreme value after each manipulation, and keep track of signs and periods; most errors in later matrix calculus and probability are disguised algebra or domain errors. The danger with “Functions, Graphs & Transformations” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Domain, range and inverse”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Domain and inverse of a shifted sigmoid",
                "prompt": "Let $f(x)=\\sigma(2x-1)$ where $\\sigma(u)=1/(1+e^{-u})$. Find the domain, range, inverse $f^{-1}(p)$ and the value of $f^{-1}(1/2)$.",
                "hint": "Solve $p=\\sigma(u)$ by taking the log-odds $\\log(p/(1-p))=u$.",
                "steps": [
                    "The sigmoid is defined for all real $u$, so $\\operatorname{dom}f=\\mathbb{R}$; its range is $(0,1)$.",
                    "From $p=1/(1+e^{-(2x-1)})$ we get $\\log(p/(1-p))=2x-1$, so $f^{-1}(p)=\\frac12(1+\\log\\frac{p}{1-p})$ for $0<p<1$.",
                    "At $p=1/2$, the log-odds is $0$, so $f^{-1}(1/2)=1/2$, matching $2x-1=0$."
                ],
                "result": "$\\operatorname{dom}f=\\mathbb R$, range $(0,1)$ and $f^{-1}(p)=\\frac12(1+\\log\\frac{p}{1-p})$, with $f^{-1}(1/2)=1/2$."
            },
            {
                "title": "Composing a residual block",
                "prompt": "A residual block computes $y=x+F(x)$ with $F(x)=W_2\\sigma(W_1x)$. If $x\\in\\mathbb{R}^4$, $W_1\\in\\mathbb{R}^{6\\times4}$ and $W_2\\in\\mathbb{R}^{4\\times6}$, verify the shapes and explain why the skip connection requires equal input and output dimensions.",
                "hint": "Track the shape through $W_1$, the nonlinearity and $W_2$ before adding $x$.",
                "steps": [
                    "$W_1x\\in\\mathbb{R}^6$, $\\sigma$ is elementwise so $\\sigma(W_1x)\\in\\mathbb{R}^6$, and $W_2\\sigma(W_1x)\\in\\mathbb{R}^4$.",
                    "The addition $x+F(x)$ is defined because both terms live in $\\mathbb{R}^4$; a mismatch would make the skip path impossible.",
                    "If the block changed width, one would need a projection $P x$ with $P\\in\\mathbb{R}^{d_{\\text{out}}\\times d_{\\text{in}}}$ on the skip path."
                ],
                "result": "All shapes are compatible: $x,F(x)\\in\\mathbb R^4$. The skip path needs matching widths or an explicit linear projection."
            }
        ],
        "pitfalls": [
            "Applying “Stretch, shift and reflect parameters” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Functions, Graphs & Transformations”: Inside the parentheses, $f(x-h)$ is a shift **right** by $h$, not left. Test one point: if $f(0)=0$, then $f(x-h)=0$ at $x=h$. Similarly, $f(bx)$ scales by $1/b$, not $b$.",
            "Skipping the type, domain or quantifier audit for “Functions, Graphs & Transformations”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Functions, Graphs & Transformations”: Uses the max-shift trick inside log-sum-exp."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Functions, Graphs & Transformations”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Stretch, shift and reflect parameters”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Stretch, shift and reflect parameters” asserts in “Functions, Graphs & Transformations”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: If $f : X \\to Y$ is bijective (each output has exactly one input), its inverse $f^{-1} : Y \\to X$ undoes it: $f^{-1}(f(x))=x$ and $f(f^{-1}(y))=y$. Geometrically the graph of $f^{-1}$ is the reflection of the graph of $f$ across the line $y=x$.",
                                "Read the display “Stretch, shift and reflect parameters” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Determine domain and range and decide when a function has an inverse. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Stretch, shift and reflect parameters” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Stretch, shift and reflect parameters” in “Functions, Graphs & Transformations”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Stretch, shift and reflect parameters”. Use the first objective as a checklist: Determine domain and range and decide when a function has an inverse.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Functions, Graphs & Transformations”: Inside the parentheses, $f(x-h)$ is a shift **right** by $h$, not left. Test one point: if $f(0)=0$, then $f(x-h)=0$ at $x=h$. Similarly, $f(bx)$ scales by $1/b$, not $b$.",
                                "Repair the argument by restoring the missing hypothesis before applying “Stretch, shift and reflect parameters”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Stretch, shift and reflect parameters” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Functions, Graphs & Transformations” is not a single formula but a chain of precise implications: Determine domain and range and decide when a function has an inverse.",
                                "Apply the transformation y = a f(b(x−h)) + k to graphs and read parameters from a plot.",
                                "A function is defined by its domain, codomain and rule.",
                                "Transformations are easiest when read as composition, and invertibility is what allows a map to be undone — a property at the heart of probability flow models.",
                                "Package the derivation as the display “Stretch, shift and reflect parameters”, then verify that the final step matches the formal anchor: If $f : X \\to Y$ is bijective (each output has exactly one input), its inverse $f^{-1} : Y \\to X$ undoes it: $f^{-1}(f(x))=x$ and $f(f^{-1}(y))=y$. Geometrically the graph of $f^{-1}$ is the reflection of the graph of $f$ across the line $y=x$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Stretch, shift and reflect parameters” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Domain, range and inverse” is correct by matching each of its transitions to “Stretch, shift and reflect parameters”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Domain, range and inverse” obtains: Domain $\\mathbb{R}\\setminus\\{2\\}$, range $\\mathbb{R}\\setminus\\{0\\}$. Solve $y=1/(x-2)$: $x=2+1/y$, so $f^{-1}(y)=2+1/y$. Then $f^{-1}(f(x))=2+(x-2)=x$.",
                                "Each transition must respect the types and hypotheses in “Stretch, shift and reflect parameters”. The subtle failure to test is: Watch the hidden hypothesis in “Functions, Graphs & Transformations”: Inside the parentheses, $f(x-h)$ is a shift **right** by $h$, not left. Test one point: if $f(0)=0$, then $f(x-h)=0$ at $x=h$. Similarly, $f(bx)$ scales by $1/b$, not $b$.",
                                "Implement or outline the diagnostic in “Coding lab: Functions, Graphs & Transformations”. Verify Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs."
                            ],
                            "result": "The audit matches every transition of “Domain, range and inverse” to “Stretch, shift and reflect parameters”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Functions, Graphs & Transformations” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Functions, Graphs & Transformations”: Inside the parentheses, $f(x-h)$ is a shift **right** by $h$, not left. Test one point: if $f(0)=0$, then $f(x-h)=0$ at $x=h$. Similarly, $f(bx)$ scales by $1/b$, not $b$.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Stretch, shift and reflect parameters” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Stretch, shift and reflect parameters” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Stretch, shift and reflect parameters”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Domain, range and inverse” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Domain, range and inverse”, whose outcome is: Domain $\\mathbb{R}\\setminus\\{2\\}$, range $\\mathbb{R}\\setminus\\{0\\}$. Solve $y=1/(x-2)$: $x=2+1/y$, so $f^{-1}(y)=2+1/y$. Then $f^{-1}(f(x))=2+(x-2)=x$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Stretch, shift and reflect parameters”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Uses the max-shift trick inside log-sum-exp."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Stretch, shift and reflect parameters”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Functions, Graphs & Transformations” into a concrete modelling task. The lesson's connection is: “Output layers produce logits $z$, and $\\sigma(z)$ turns them into probabilities. The inverse map — logit — turns probabilities back into unbounded log-odds. Knowing both directions is essential for reading derivations of binary cross-entropy.” Specify the data or distribution, the quantity computed using “Stretch, shift and reflect parameters”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: Output layers produce logits $z$, and $\\sigma(z)$ turns them into probabilities. The inverse map — logit — turns probabilities back into unbounded log-odds. Knowing both directions is essential for reading derivations of binary cross-entropy.",
                                "Map every component of the model to an object in “Stretch, shift and reflect parameters”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Functions, Graphs & Transformations”. Validate it with: Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Functions, Graphs & Transformations”: Inside the parentheses, $f(x-h)$ is a shift **right** by $h$, not left. Test one point: if $f(0)=0$, then $f(x-h)=0$ at $x=h$. Similarly, $f(bx)$ scales by $1/b$, not $b$.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Stretch, shift and reflect parameters”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Functions, Graphs & Transformations”. Choose one prerequisite idea from Algebra, Functions & Precalculus, combine it explicitly with “Stretch, shift and reflect parameters”, implement or outline “Coding lab: Functions, Graphs & Transformations”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“The language of mathematical models: real inequalities and logarithms, function families and transformations, the unit circle and complex rotations, sequences and infinite series, then analytic geometry and conics.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Stretch, shift and reflect parameters” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Functions, Graphs & Transformations” and run the checks: Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Functions, Graphs & Transformations”: Inside the parentheses, $f(x-h)$ is a shift **right** by $h$, not left. Test one point: if $f(0)=0$, then $f(x-h)=0$ at $x=h$. Similarly, $f(bx)$ scales by $1/b$, not $b$.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Algebra, Functions & Precalculus to “Stretch, shift and reflect parameters”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L1.3": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Precalculus is the operating system beneath every later derivation: inequalities control which exp/log transformations preserve order, functions encode transformations and compositions, complex phases generate rotations, series decide when infinite computations exist, and conics describe quadratic geometry. The goal is to recognize these structures inside ML formulas instead of manipulating symbols blindly. For “Trigonometry & Complex Numbers”, anchor every manipulation in the display labelled “Radian measure”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Use radians and the unit circle to evaluate sine and cosine and prove basic identities. Perform complex arithmetic and convert between rectangular and polar form. Use Euler's formula and De Moivre's theorem to compute powers, roots and rotations.",
                    "A compact orientation is this: The unit circle turns trigonometry into coordinates, and Euler's formula turns rotations into complex multiplication. Together they provide the cleanest language for periodic structure in signals, sequences and spectra. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Work with graphs and exact algebra side by side. State domain and range before simplifying, check a limiting or extreme value after each manipulation, and keep track of signs and periods; most errors in later matrix calculus and probability are disguised algebra or domain errors. The danger with “Trigonometry & Complex Numbers” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Identity from the unit circle”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Rotation matrix from Euler's formula",
                "prompt": "Write the $2\\times2$ rotation by angle $\\theta$ using complex multiplication by $e^{i\\theta}$, and compute the rotation of $(3,1)$ by $\\theta=\\pi/2$.",
                "hint": "$e^{i\\theta}=\\cos\\theta+i\\sin\\theta$; multiplying $x+iy$ rotates the plane.",
                "steps": [
                    "$R(\\theta)=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}$.",
                    "At $\\theta=\\pi/2$, $R=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$.",
                    "Applying it to $(3,1)$ gives $(0\\cdot3-1\\cdot1,\\ 1\\cdot3+0\\cdot1)=(-1,3)$."
                ],
                "result": "$R(\\pi/2)(3,1)^T=(-1,3)^T$; complex multiplication encodes the same rotation as a $2\\times2$ matrix."
            },
            {
                "title": "Fourier feature for positional phase",
                "prompt": "A 1D positional encoding uses $(\\sin(\\omega t),\\cos(\\omega t))$ with $\\omega=2\\pi/8$ at positions $t=0,2,4$. Compute the three vectors and verify they lie on the unit circle.",
                "hint": "Evaluate the angle $\\omega t$ first, then take sine and cosine.",
                "steps": [
                    "At $t=0$, angle $0$: $(0,1)$. At $t=2$, angle $\\pi/2$: $(1,0)$.",
                    "At $t=4$, angle $\\pi$: $(0,-1)$.",
                    "Each pair satisfies $\\sin^2+\\cos^2=1$, so the encoding is a phase on the unit circle and different positions are separated by angle."
                ],
                "result": "$(0,1)$, $(1,0)$, $(0,-1)$; all have norm $1$ and differ only by phase."
            }
        ],
        "pitfalls": [
            "Applying “Radian measure” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Trigonometry & Complex Numbers”: The modulus is 1 and the point −1 lies at angle π on the unit circle, so z = e^{iπ}.",
            "Skipping the type, domain or quantifier audit for “Trigonometry & Complex Numbers”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Trigonometry & Complex Numbers”: Uses the max-shift trick inside log-sum-exp."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Trigonometry & Complex Numbers”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Radian measure”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Radian measure” asserts in “Trigonometry & Complex Numbers”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For every real $\\theta$, Euler's formula states $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$. It connects the exponential function to rotations on the complex plane.",
                                "Read the display “Radian measure” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Use radians and the unit circle to evaluate sine and cosine and prove basic identities. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Radian measure” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Radian measure” in “Trigonometry & Complex Numbers”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Radian measure”. Use the first objective as a checklist: Use radians and the unit circle to evaluate sine and cosine and prove basic identities.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Trigonometry & Complex Numbers”: The modulus is 1 and the point −1 lies at angle π on the unit circle, so z = e^{iπ}.",
                                "Repair the argument by restoring the missing hypothesis before applying “Radian measure”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Radian measure” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Trigonometry & Complex Numbers” is not a single formula but a chain of precise implications: Use radians and the unit circle to evaluate sine and cosine and prove basic identities.",
                                "Perform complex arithmetic and convert between rectangular and polar form.",
                                "The unit circle turns trigonometry into coordinates, and Euler's formula turns rotations into complex multiplication.",
                                "Together they provide the cleanest language for periodic structure in signals, sequences and spectra.",
                                "Package the derivation as the display “Radian measure”, then verify that the final step matches the formal anchor: For every real $\\theta$, Euler's formula states $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$. It connects the exponential function to rotations on the complex plane."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Radian measure” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Identity from the unit circle” is correct by matching each of its transitions to “Radian measure”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Identity from the unit circle” obtains: $\\cos(2\\theta)=\\cos^2\\theta-\\sin^2\\theta=(1-\\sin^2\\theta)-\\sin^2\\theta=1-2\\sin^2\\theta$.",
                                "Each transition must respect the types and hypotheses in “Radian measure”. The subtle failure to test is: Watch the hidden hypothesis in “Trigonometry & Complex Numbers”: The modulus is 1 and the point −1 lies at angle π on the unit circle, so z = e^{iπ}.",
                                "Implement or outline the diagnostic in “Coding lab: Trigonometry & Complex Numbers”. Verify Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs."
                            ],
                            "result": "The audit matches every transition of “Identity from the unit circle” to “Radian measure”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Trigonometry & Complex Numbers” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Trigonometry & Complex Numbers”: The modulus is 1 and the point −1 lies at angle π on the unit circle, so z = e^{iπ}.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Radian measure” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Radian measure” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Radian measure”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Identity from the unit circle” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Identity from the unit circle”, whose outcome is: $\\cos(2\\theta)=\\cos^2\\theta-\\sin^2\\theta=(1-\\sin^2\\theta)-\\sin^2\\theta=1-2\\sin^2\\theta$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Radian measure”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Uses the max-shift trick inside log-sum-exp."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Radian measure”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Trigonometry & Complex Numbers” into a concrete modelling task. The lesson's connection is: “Sinusoidal positional encodings use $\\sin$ and $\\cos$ at different frequencies to encode position as a vector; rotary position embeddings apply angle-dependent rotations to pairs of features. Fourier analysis (M26) makes the connection between rotation, frequency and convolution precise.” Specify the data or distribution, the quantity computed using “Radian measure”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: Sinusoidal positional encodings use $\\sin$ and $\\cos$ at different frequencies to encode position as a vector; rotary position embeddings apply angle-dependent rotations to pairs of features. Fourier analysis (M26) makes the connection between rotation, frequency and convolution precise.",
                                "Map every component of the model to an object in “Radian measure”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Trigonometry & Complex Numbers”. Validate it with: Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Trigonometry & Complex Numbers”: The modulus is 1 and the point −1 lies at angle π on the unit circle, so z = e^{iπ}.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Radian measure”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Trigonometry & Complex Numbers”. Choose one prerequisite idea from Algebra, Functions & Precalculus, combine it explicitly with “Radian measure”, implement or outline “Coding lab: Trigonometry & Complex Numbers”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“The language of mathematical models: real inequalities and logarithms, function families and transformations, the unit circle and complex rotations, sequences and infinite series, then analytic geometry and conics.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Radian measure” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Trigonometry & Complex Numbers” and run the checks: Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Trigonometry & Complex Numbers”: The modulus is 1 and the point −1 lies at angle π on the unit circle, so z = e^{iπ}.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Algebra, Functions & Precalculus to “Radian measure”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L1.4": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Precalculus is the operating system beneath every later derivation: inequalities control which exp/log transformations preserve order, functions encode transformations and compositions, complex phases generate rotations, series decide when infinite computations exist, and conics describe quadratic geometry. The goal is to recognize these structures inside ML formulas instead of manipulating symbols blindly. For “Sequences, Limits & Series”, anchor every manipulation in the display labelled “Convergence of a sequence”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Explain the epsilon–N definition of a sequence limit and compute elementary limits. Evaluate finite and infinite geometric series and apply the ratio test. Use summation notation, telescoping sums and the binomial theorem fluently.",
                    "A compact orientation is this: A limit is a quantifier statement about staying close forever; a series is a limit of partial sums. Geometric series, the binomial theorem and the ratio test are the working vocabulary for convergence arguments throughout the course. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Work with graphs and exact algebra side by side. State domain and range before simplifying, check a limiting or extreme value after each manipulation, and keep track of signs and periods; most errors in later matrix calculus and probability are disguised algebra or domain errors. The danger with “Sequences, Limits & Series” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Limit from the definition”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Geometric series inside a discount factor",
                "prompt": "A loss uses $\\sum_{k=0}^{\\infty}\\gamma^k r_k$ with $\\gamma=0.9$ and constant reward $r_k=2$. Compute the sum and the tail after $K$ terms.",
                "hint": "Sum $2\\sum_{k=0}^{\\infty}0.9^k=2/(1-0.9)$; the finite geometric formula gives the tail.",
                "steps": [
                    "The infinite sum is $2/(1-0.9)=20$.",
                    "After terms $0,\\dots,K-1$, the remainder is $20-\\frac{2(1-0.9^K)}{1-0.9}=20\\cdot0.9^K$.",
                    "For $K=10$ the tail is about $20\\cdot0.3487\\approx6.97$, so substantial reward still lies in the future."
                ],
                "result": "The discounted return is $20$ and the tail after $K$ terms is $20\\cdot0.9^K$; convergence requires $|\\gamma|<1$."
            },
            {
                "title": "Limit comparison for a learning-rate schedule",
                "prompt": "Compare the series $\\sum_{t=1}^{\\infty}1/t$ and $\\sum_{t=1}^{\\infty}1/t^2$. One schedule must be square-summable in a standard SGD bound, $\\sum_t\\eta_t^2<\\infty$; which harmonic-type schedule qualifies?",
                "hint": "Use the $p$-series test $\\sum n^{-p}$ converges exactly when $p>1$.",
                "steps": [
                    "$\\sum_{t=1}^{\\infty}1/t$ is the harmonic series and diverges even though its terms tend to $0$.",
                    "$\\sum_{t=1}^{\\infty}1/t^2$ converges to $\\pi^2/6$.",
                    "Thus $\\eta_t=1/t$ satisfies square-summability but not $\\sum\\eta_t=\\infty$; $\\eta_t=1/\\sqrt t$ has $\\sum\\eta_t^2$ divergent, illustrating why schedules balance decay conditions carefully."
                ],
                "result": "$\\sum 1/t$ diverges and $\\sum1/t^2$ converges; for example $\\eta_t=1/t$ is square-summable, which is one of several distinct requirements in stochastic optimization theorems."
            }
        ],
        "pitfalls": [
            "Applying “Convergence of a sequence” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Sequences, Limits & Series”: Rearranging or regrouping an infinite series can change its sum — or turn a convergent series into a divergent one — unless absolute convergence or a theorem such as dominated convergence justifies it. We revisit this carefully with measure theory in M14.",
            "Skipping the type, domain or quantifier audit for “Sequences, Limits & Series”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Sequences, Limits & Series”: Uses the max-shift trick inside log-sum-exp."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Sequences, Limits & Series”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Convergence of a sequence”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Convergence of a sequence” asserts in “Sequences, Limits & Series”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For a series with positive terms (or absolute values), let $L=\\lim_{k\\to\\infty}\\left|\\frac{a_{k+1}}{a_k}\\right|$. If $L<1$, the series converges absolutely; if $L>1$, it diverges; if $L=1$, the test is inconclusive.",
                                "Read the display “Convergence of a sequence” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Explain the epsilon–N definition of a sequence limit and compute elementary limits. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Convergence of a sequence” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Convergence of a sequence” in “Sequences, Limits & Series”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Convergence of a sequence”. Use the first objective as a checklist: Explain the epsilon–N definition of a sequence limit and compute elementary limits.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Sequences, Limits & Series”: Rearranging or regrouping an infinite series can change its sum — or turn a convergent series into a divergent one — unless absolute convergence or a theorem such as dominated convergence justifies it. We revisit this carefully with measure theory in M14.",
                                "Repair the argument by restoring the missing hypothesis before applying “Convergence of a sequence”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Convergence of a sequence” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Sequences, Limits & Series” is not a single formula but a chain of precise implications: Explain the epsilon–N definition of a sequence limit and compute elementary limits.",
                                "Evaluate finite and infinite geometric series and apply the ratio test.",
                                "A limit is a quantifier statement about staying close forever; a series is a limit of partial sums.",
                                "Geometric series, the binomial theorem and the ratio test are the working vocabulary for convergence arguments throughout the course.",
                                "Package the derivation as the display “Convergence of a sequence”, then verify that the final step matches the formal anchor: For a series with positive terms (or absolute values), let $L=\\lim_{k\\to\\infty}\\left|\\frac{a_{k+1}}{a_k}\\right|$. If $L<1$, the series converges absolutely; if $L>1$, it diverges; if $L=1$, the test is inconclusive."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Convergence of a sequence” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Limit from the definition” is correct by matching each of its transitions to “Convergence of a sequence”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Limit from the definition” obtains: Given $\\varepsilon>0$, choose $N=1/\\varepsilon$. For $n>N$, $|1/n|<\\varepsilon$. For the second: $\\frac{2n+1}{n+3}=\\frac{2+1/n}{1+3/n}\\to2$.",
                                "Each transition must respect the types and hypotheses in “Convergence of a sequence”. The subtle failure to test is: Watch the hidden hypothesis in “Sequences, Limits & Series”: Rearranging or regrouping an infinite series can change its sum — or turn a convergent series into a divergent one — unless absolute convergence or a theorem such as dominated convergence justifies it. We revisit this carefully with measure theory in M14.",
                                "Implement or outline the diagnostic in “Coding lab: Sequences, Limits & Series”. Verify Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs."
                            ],
                            "result": "The audit matches every transition of “Limit from the definition” to “Convergence of a sequence”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Sequences, Limits & Series” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Sequences, Limits & Series”: Rearranging or regrouping an infinite series can change its sum — or turn a convergent series into a divergent one — unless absolute convergence or a theorem such as dominated convergence justifies it. We revisit this carefully with measure theory in M14.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Convergence of a sequence” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Convergence of a sequence” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Convergence of a sequence”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Limit from the definition” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Limit from the definition”, whose outcome is: Given $\\varepsilon>0$, choose $N=1/\\varepsilon$. For $n>N$, $|1/n|<\\varepsilon$. For the second: $\\frac{2n+1}{n+3}=\\frac{2+1/n}{1+3/n}\\to2$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Convergence of a sequence”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Uses the max-shift trick inside log-sum-exp."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Convergence of a sequence”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Sequences, Limits & Series” into a concrete modelling task. The lesson's connection is: “When a paper says an algorithm converges at rate $O(1/t)$, translate it into a sequence statement: after $t$ iterations, some error measure is at most a constant over $t$. Check what the hidden constant depends on — often the dimension, condition number or failure probability.” Specify the data or distribution, the quantity computed using “Convergence of a sequence”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: When a paper says an algorithm converges at rate $O(1/t)$, translate it into a sequence statement: after $t$ iterations, some error measure is at most a constant over $t$. Check what the hidden constant depends on — often the dimension, condition number or failure probability.",
                                "Map every component of the model to an object in “Convergence of a sequence”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Sequences, Limits & Series”. Validate it with: Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Sequences, Limits & Series”: Rearranging or regrouping an infinite series can change its sum — or turn a convergent series into a divergent one — unless absolute convergence or a theorem such as dominated convergence justifies it. We revisit this carefully with measure theory in M14.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Convergence of a sequence”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Sequences, Limits & Series”. Choose one prerequisite idea from Algebra, Functions & Precalculus, combine it explicitly with “Convergence of a sequence”, implement or outline “Coding lab: Sequences, Limits & Series”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“The language of mathematical models: real inequalities and logarithms, function families and transformations, the unit circle and complex rotations, sequences and infinite series, then analytic geometry and conics.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Convergence of a sequence” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Sequences, Limits & Series” and run the checks: Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Sequences, Limits & Series”: Rearranging or regrouping an infinite series can change its sum — or turn a convergent series into a divergent one — unless absolute convergence or a theorem such as dominated convergence justifies it. We revisit this carefully with measure theory in M14.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Algebra, Functions & Precalculus to “Convergence of a sequence”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L1.5": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Precalculus is the operating system beneath every later derivation: inequalities control which exp/log transformations preserve order, functions encode transformations and compositions, complex phases generate rotations, series decide when infinite computations exist, and conics describe quadratic geometry. The goal is to recognize these structures inside ML formulas instead of manipulating symbols blindly. For “Analytic Geometry & Conics”, anchor every manipulation in the display labelled “Distance and midpoint in the plane”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Use coordinates to derive equations of lines, circles and conic sections. Complete the square to classify a conic and find its center and axes. Describe curves parametrically and connect conics to quadratic forms and loss contours.",
                    "A compact orientation is this: Coordinates turn geometry into equations, and completing the square turns quadratic equations into readable shapes. Conics are the two-dimensional face of quadratic forms — the same spectral geometry that controls Hessians and loss landscapes. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Work with graphs and exact algebra side by side. State domain and range before simplifying, check a limiting or extreme value after each manipulation, and keep track of signs and periods; most errors in later matrix calculus and probability are disguised algebra or domain errors. The danger with “Analytic Geometry & Conics” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Classify by completing the square”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Classifying a quadratic form curve",
                "prompt": "Classify the conic $4x^2+9y^2-16x+18y-11=0$ by completing the square and give its center, axes and semi-axis lengths.",
                "hint": "Complete squares separately in $x$ and $y$ and move the constant to the right.",
                "steps": [
                    "$4(x^2-4x)+9(y^2+2y)=11$ gives $4(x-2)^2-16+9(y+1)^2-9=11$.",
                    "Hence $4(x-2)^2+9(y+1)^2=36$, or $\\frac{(x-2)^2}{9}+\\frac{(y+1)^2}{4}=1$.",
                    "The center is $(2,-1)$, horizontal semi-axis $3$, vertical semi-axis $2$, so it is an ellipse."
                ],
                "result": "Ellipse centered at $(2,-1)$ with equation $\\frac{(x-2)^2}{9}+\\frac{(y+1)^2}{4}=1$ and semi-axes $3$ and $2$."
            },
            {
                "title": "Distance from a point to a hyperplane",
                "prompt": "The decision boundary of a linear classifier is $2x_1-x_2+2x_3-4=0$. Compute the signed distance of the point $p=(1,2,3)$ to the boundary and state which side it lies on.",
                "hint": "For $w\\cdot x+b=0$, the signed distance is $(w\\cdot p+b)/\\|w\\|_2$.",
                "steps": [
                    "Here $w=(2,-1,2)$, $b=-4$ and $w\\cdot p+b=2-2+6-4=2$.",
                    "$\\|w\\|_2=\\sqrt{4+1+4}=3$, so the signed distance is $2/3$.",
                    "The positive sign means $p$ lies in the halfspace $2x_1-x_2+2x_3-4>0$, at Euclidean distance $2/3$ from the boundary."
                ],
                "result": "Signed distance $2/3$; the point is on the positive side of the hyperplane."
            }
        ],
        "pitfalls": [
            "Applying “Distance and midpoint in the plane” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Analytic Geometry & Conics”: Divide by 36: x²/4 + y²/9 = 1. Both coefficients are positive and denominators differ, so it is an ellipse with semi-axes 2 (x) and 3 (y).",
            "Skipping the type, domain or quantifier audit for “Analytic Geometry & Conics”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Analytic Geometry & Conics”: Uses the max-shift trick inside log-sum-exp."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Analytic Geometry & Conics”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Distance and midpoint in the plane”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Distance and midpoint in the plane” asserts in “Analytic Geometry & Conics”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Analytic Geometry & Conics” is not a single formula but a chain of precise implications: Use coordinates to derive equations of lines, circles and conic sections.",
                                "Read the display “Distance and midpoint in the plane” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Use coordinates to derive equations of lines, circles and conic sections. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Distance and midpoint in the plane” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Distance and midpoint in the plane” in “Analytic Geometry & Conics”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Distance and midpoint in the plane”. Use the first objective as a checklist: Use coordinates to derive equations of lines, circles and conic sections.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Analytic Geometry & Conics”: Divide by 36: x²/4 + y²/9 = 1. Both coefficients are positive and denominators differ, so it is an ellipse with semi-axes 2 (x) and 3 (y).",
                                "Repair the argument by restoring the missing hypothesis before applying “Distance and midpoint in the plane”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Distance and midpoint in the plane” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Analytic Geometry & Conics” is not a single formula but a chain of precise implications: Use coordinates to derive equations of lines, circles and conic sections.",
                                "Complete the square to classify a conic and find its center and axes.",
                                "Coordinates turn geometry into equations, and completing the square turns quadratic equations into readable shapes.",
                                "Conics are the two-dimensional face of quadratic forms — the same spectral geometry that controls Hessians and loss landscapes.",
                                "Package the derivation as the display “Distance and midpoint in the plane”, then verify that the final step matches the formal anchor: The central mechanism of “Analytic Geometry & Conics” is not a single formula but a chain of precise implications: Use coordinates to derive equations of lines, circles and conic sections."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Distance and midpoint in the plane” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Classify by completing the square” is correct by matching each of its transitions to “Distance and midpoint in the plane”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Classify by completing the square” obtains: State the conclusion in the same notation used in the prompt.",
                                "Each transition must respect the types and hypotheses in “Distance and midpoint in the plane”. The subtle failure to test is: Watch the hidden hypothesis in “Analytic Geometry & Conics”: Divide by 36: x²/4 + y²/9 = 1. Both coefficients are positive and denominators differ, so it is an ellipse with semi-axes 2 (x) and 3 (y).",
                                "Implement or outline the diagnostic in “Coding lab: Analytic Geometry & Conics”. Verify Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs."
                            ],
                            "result": "The audit matches every transition of “Classify by completing the square” to “Distance and midpoint in the plane”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Analytic Geometry & Conics” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Analytic Geometry & Conics”: Divide by 36: x²/4 + y²/9 = 1. Both coefficients are positive and denominators differ, so it is an ellipse with semi-axes 2 (x) and 3 (y).",
                                "Construct a concrete object that keeps every remaining hypothesis of “Distance and midpoint in the plane” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Distance and midpoint in the plane” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Distance and midpoint in the plane”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Classify by completing the square” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Classify by completing the square”, whose outcome is: State the conclusion in the same notation used in the prompt.",
                                "Perturb a single input or parameter and read the predicted scaling from “Distance and midpoint in the plane”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Uses the max-shift trick inside log-sum-exp."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Distance and midpoint in the plane”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Analytic Geometry & Conics” into a concrete modelling task. The lesson's connection is: “For a quadratic loss $\\mathcal{L}(\\theta)=\\frac12(\\theta-\\theta^*)^\\top H(\\theta-\\theta^*)$, contours are ellipses centred at $\\theta^*$. When $H$ is ill-conditioned, the ellipses are stretched and gradient descent zig-zags across the narrow direction.” Specify the data or distribution, the quantity computed using “Distance and midpoint in the plane”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: For a quadratic loss $\\mathcal{L}(\\theta)=\\frac12(\\theta-\\theta^*)^\\top H(\\theta-\\theta^*)$, contours are ellipses centred at $\\theta^*$. When $H$ is ill-conditioned, the ellipses are stretched and gradient descent zig-zags across the narrow direction.",
                                "Map every component of the model to an object in “Distance and midpoint in the plane”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Analytic Geometry & Conics”. Validate it with: Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Analytic Geometry & Conics”: Divide by 36: x²/4 + y²/9 = 1. Both coefficients are positive and denominators differ, so it is an ellipse with semi-axes 2 (x) and 3 (y).”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Distance and midpoint in the plane”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Analytic Geometry & Conics”. Choose one prerequisite idea from Algebra, Functions & Precalculus, combine it explicitly with “Distance and midpoint in the plane”, implement or outline “Coding lab: Analytic Geometry & Conics”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“The language of mathematical models: real inequalities and logarithms, function families and transformations, the unit circle and complex rotations, sequences and infinite series, then analytic geometry and conics.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Distance and midpoint in the plane” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Analytic Geometry & Conics” and run the checks: Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Analytic Geometry & Conics”: Divide by 36: x²/4 + y²/9 = 1. Both coefficients are positive and denominators differ, so it is an ellipse with semi-axes 2 (x) and 3 (y).) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Algebra, Functions & Precalculus to “Distance and midpoint in the plane”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "C1": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Precalculus is the operating system beneath every later derivation: inequalities control which exp/log transformations preserve order, functions encode transformations and compositions, complex phases generate rotations, series decide when infinite computations exist, and conics describe quadratic geometry. The goal is to recognize these structures inside ML formulas instead of manipulating symbols blindly. For “Checkpoint: Algebra, Functions & Precalculus”, anchor every manipulation in the display labelled “Distance and midpoint in the plane”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Solve algebraic, logarithmic and trigonometric problems accurately. Connect function/geometry formulas to their graphs and inverse maps. Evaluate limits, series and conic classifications with justification.",
                    "A compact orientation is this: You can now handle the precalculus language papers assume: inequalities, exponentials and logs, function composition, complex rotations, series and conics. M2 adds the logic and proof discipline needed to use them rigorously. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Work with graphs and exact algebra side by side. State domain and range before simplifying, check a limiting or extreme value after each manipulation, and keep track of signs and periods; most errors in later matrix calculus and probability are disguised algebra or domain errors. The danger with “Checkpoint: Algebra, Functions & Precalculus” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Inequality and logarithm”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Mixed precalculus check",
                "prompt": "Let $z=1+i$ and $w=\\sqrt3-i$. Compute $|z|$, $\\arg z$, $zw$ in polar form and verify $|zw|=|z||w|$.",
                "hint": "Convert both numbers to polar form using $|z|^2=a^2+b^2$.",
                "steps": [
                    "$|z|=\\sqrt2$ and $\\arg z=\\pi/4$; $|w|=2$ and $\\arg w=-\\pi/6$.",
                    "Therefore $zw$ has modulus $2\\sqrt2$ and argument $\\pi/4-\\pi/6=\\pi/12$.",
                    "Directly $zw=(1+i)(\\sqrt3-i)=(\\sqrt3+1)+i(\\sqrt3-1)$; its squared modulus is $(\\sqrt3+1)^2+(\\sqrt3-1)^2=8= (2\\sqrt2)^2$, confirming multiplicativity."
                ],
                "result": "$|z|=\\sqrt2$, $\\arg z=\\pi/4$, $|w|=2$, $\\arg w=-\\pi/6$, so $zw=2\\sqrt2\\,e^{i\\pi/12}$ and moduli multiply."
            },
            {
                "title": "Series tail bound",
                "prompt": "For the alternating series $\\sum_{k=1}^\\infty (-1)^{k+1}/k^2$, estimate the error after $N=5$ terms using the alternating-series remainder bound.",
                "hint": "For a decreasing alternating series, the remainder has magnitude at most the first omitted term.",
                "steps": [
                    "The terms $1/k^2$ decrease to $0$, so the alternating-series test applies.",
                    "After $N=5$, the first omitted term is $1/6^2=1/36\\approx0.02778$, so the error is at most $1/36$ and has the sign of the omitted term.",
                    "The partial sum is $1-1/4+1/9-1/16+1/25\\approx0.8386$; the true sum is $\\pi^2/12\\approx0.8225$, and the difference $0.0161$ is indeed below $0.0278$."
                ],
                "result": "The error after five terms is bounded by $1/36\\approx0.0278$; the actual error from $\\pi^2/12$ is about $0.0161$."
            }
        ],
        "pitfalls": [
            "Applying “Distance and midpoint in the plane” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Checkpoint: Algebra, Functions & Precalculus”: Logarithms turn products into sums: $\\ln(xy)=\\ln x+\\ln y$. The other identities fail in general.",
            "Skipping the type, domain or quantifier audit for “Checkpoint: Algebra, Functions & Precalculus”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Checkpoint: Algebra, Functions & Precalculus”: Uses the max-shift trick inside log-sum-exp."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Checkpoint: Algebra, Functions & Precalculus”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Distance and midpoint in the plane”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Distance and midpoint in the plane” asserts in “Checkpoint: Algebra, Functions & Precalculus”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Checkpoint: Algebra, Functions & Precalculus” is not a single formula but a chain of precise implications: Solve algebraic, logarithmic and trigonometric problems accurately.",
                                "Read the display “Distance and midpoint in the plane” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Solve algebraic, logarithmic and trigonometric problems accurately. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Distance and midpoint in the plane” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Distance and midpoint in the plane” in “Checkpoint: Algebra, Functions & Precalculus”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Distance and midpoint in the plane”. Use the first objective as a checklist: Solve algebraic, logarithmic and trigonometric problems accurately.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Checkpoint: Algebra, Functions & Precalculus”: Logarithms turn products into sums: $\\ln(xy)=\\ln x+\\ln y$. The other identities fail in general.",
                                "Repair the argument by restoring the missing hypothesis before applying “Distance and midpoint in the plane”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Distance and midpoint in the plane” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Checkpoint: Algebra, Functions & Precalculus” is not a single formula but a chain of precise implications: Solve algebraic, logarithmic and trigonometric problems accurately.",
                                "Connect function/geometry formulas to their graphs and inverse maps.",
                                "You can now handle the precalculus language papers assume: inequalities, exponentials and logs, function composition, complex rotations, series and conics.",
                                "M2 adds the logic and proof discipline needed to use them rigorously.",
                                "Package the derivation as the display “Distance and midpoint in the plane”, then verify that the final step matches the formal anchor: The central mechanism of “Checkpoint: Algebra, Functions & Precalculus” is not a single formula but a chain of precise implications: Solve algebraic, logarithmic and trigonometric problems accurately."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Distance and midpoint in the plane” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Inequality and logarithm” is correct by matching each of its transitions to “Distance and midpoint in the plane”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Inequality and logarithm” obtains: Domain $x>-2$; $x+2\\le e$ gives $x\\le e-2$, so $(-2,e-2]$. For absolute value: $x-3\\ge2$ or $x-3\\le-2$, giving $(-\\infty,1]\\cup[5,\\infty)$.",
                                "Each transition must respect the types and hypotheses in “Distance and midpoint in the plane”. The subtle failure to test is: Watch the hidden hypothesis in “Checkpoint: Algebra, Functions & Precalculus”: Logarithms turn products into sums: $\\ln(xy)=\\ln x+\\ln y$. The other identities fail in general.",
                                "Implement or outline the diagnostic in “Coding lab: Checkpoint: Algebra, Functions & Precalculus”. Verify Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs."
                            ],
                            "result": "The audit matches every transition of “Inequality and logarithm” to “Distance and midpoint in the plane”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Checkpoint: Algebra, Functions & Precalculus” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Checkpoint: Algebra, Functions & Precalculus”: Logarithms turn products into sums: $\\ln(xy)=\\ln x+\\ln y$. The other identities fail in general.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Distance and midpoint in the plane” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Distance and midpoint in the plane” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Distance and midpoint in the plane”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Inequality and logarithm” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Inequality and logarithm”, whose outcome is: Domain $x>-2$; $x+2\\le e$ gives $x\\le e-2$, so $(-2,e-2]$. For absolute value: $x-3\\ge2$ or $x-3\\le-2$, giving $(-\\infty,1]\\cup[5,\\infty)$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Distance and midpoint in the plane”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Uses the max-shift trick inside log-sum-exp."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Distance and midpoint in the plane”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Checkpoint: Algebra, Functions & Precalculus” into a concrete modelling task. The lesson's connection is: “In modern machine learning, a mixed assessment of inequalities, logarithms, function transformations, complex numbers, series and conics determines how pipelines behave at scale. You can now handle the precalculus language papers assume: inequalities, exponentials and logs, function composition, complex rotations, series and conics. M2 adds the logic and proof discipline needed to use them rigorously.” Specify the data or distribution, the quantity computed using “Distance and midpoint in the plane”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, a mixed assessment of inequalities, logarithms, function transformations, complex numbers, series and conics determines how pipelines behave at scale. You can now handle the precalculus language papers assume: inequalities, exponentials and logs, function composition, complex rotations, series and conics. M2 adds the logic and proof discipline needed to use them rigorously.",
                                "Map every component of the model to an object in “Distance and midpoint in the plane”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Checkpoint: Algebra, Functions & Precalculus”. Validate it with: Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Checkpoint: Algebra, Functions & Precalculus”: Logarithms turn products into sums: $\\ln(xy)=\\ln x+\\ln y$. The other identities fail in general.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Distance and midpoint in the plane”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Checkpoint: Algebra, Functions & Precalculus”. Choose one prerequisite idea from Algebra, Functions & Precalculus, combine it explicitly with “Distance and midpoint in the plane”, implement or outline “Coding lab: Checkpoint: Algebra, Functions & Precalculus”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“The language of mathematical models: real inequalities and logarithms, function families and transformations, the unit circle and complex rotations, sequences and infinite series, then analytic geometry and conics.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Distance and midpoint in the plane” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Checkpoint: Algebra, Functions & Precalculus” and run the checks: Uses the max-shift trick inside log-sum-exp; Returns an interval tuple with endpoints center-2 and center+2; Result is finite even for large inputs",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Checkpoint: Algebra, Functions & Precalculus”: Logarithms turn products into sums: $\\ln(xy)=\\ln x+\\ln y$. The other identities fail in general.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Algebra, Functions & Precalculus to “Distance and midpoint in the plane”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    }
};
