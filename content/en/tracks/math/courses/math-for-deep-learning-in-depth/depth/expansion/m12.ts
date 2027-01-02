import type { DepthExpansion } from "@/lib/course/depth";

export const m12Expansion: Record<string, DepthExpansion> = {
    "L12.1": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Matrix calculus is the grammar of backpropagation: differentials and Fréchet derivatives encode local linearization, layout conventions determine transpose factors, and forward/reverse modes are two ways to contract the same computation graph. Trace and Frobenius methods make matrix derivatives systematic rather than guesswork. For “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”, anchor every manipulation in the display labelled “Directional derivative and gradient on matrices”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Define the Fréchet derivative, directional derivative and Jacobian, and distinguish numerator and denominator layout conventions. Compute differentials and read off gradients using the trace/Frobenius inner product. Apply product, inverse and trace-cyclic rules to matrix functions.",
                    "A compact orientation is this: Derivatives of vector and matrix maps are linear maps represented by Jacobians; the Fréchet/differential viewpoint, together with trace cyclicity and the Frobenius inner product, converts matrix-calculus computations into reliable algebra with explicit shape and transpose control. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Derive every gradient with differentials first, then convert to the stated layout and verify shapes. Check a formula on a scalar, diagonal or symmetric test case, and compare with a finite difference or an autodiff implementation; this catches transpose and normalization errors immediately. The danger with “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Differentials of matrix and vector expressions”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”, labelled “Directional derivative and gradient on matrices”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Directional derivative and gradient on matrices”.",
                "steps": [
                    "Formal anchor: If $f$ is differentiable at $x$ then $Df(x)$ is unique, $f$ is continuous at $x$, and $D_vf(x)=Df(x)v$. If $f,g$ are differentiable and compose, $D(f\\circ g)(x)=Df(g(x))Dg(x)$. For invertible matrix families $X(t)$ and smooth scalar functions, $d(X^{-1})=-X^{-1}(dX)X^{-1}$ and $d\\log\\det X=\\operatorname{tr}(X^{-1}dX)$ (on the domain where $\\det X>0$ or away from $\\det X=0$ for $\\log|\\det X|$). For any differentiable matrix expression, if $df=\\operatorname{tr}(G^TdX)$ identically in $dX$, then $\\nabla_X f=G$.",
                    "Type the objects in “Directional derivative and gradient on matrices” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Define the Fréchet derivative, directional derivative and Jacobian, and distinguish numerator and denominator layout conventions.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods” and verify Analytic gradient uses product and power/chain rules correctly."
                ],
                "result": "A complete answer identifies all objects in “Directional derivative and gradient on matrices”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, linear-map viewpoint of derivatives, layout conventions for gradients and Jacobians, directional and Fréchet derivatives, and differential/trace-Frobenius methods for computing matrix derivatives determines how pipelines behave at scale. Derivatives of vector and matrix maps are linear maps represented by Jacobians; the Fréchet/differential viewpoint, together with trace cyclicity and the Frobenius inner product, converts matrix-calculus computations into reliable algebra with explicit shape and transpose control.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Directional derivative and gradient on matrices”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Directional derivative and gradient on matrices”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, linear-map viewpoint of derivatives, layout conventions for gradients and Jacobians, directional and Fréchet derivatives, and differential/trace-Frobenius methods for computing matrix derivatives determines how pipelines behave at scale. Derivatives of vector and matrix maps are linear maps represented by Jacobians; the Fréchet/differential viewpoint, together with trace cyclicity and the Frobenius inner product, converts matrix-calculus computations into reliable algebra with explicit shape and transpose control.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Directional derivative and gradient on matrices”. The lesson's worked example “Differentials of matrix and vector expressions” provides the canonical calculation: (a) $df=\\operatorname{tr}(A(dX)BX+AXB\\,dX)=\\operatorname{tr}(BXAdX)+\\operatorname{tr}(AXB\\,dX)=\\operatorname{tr}((BXA+AXB)dX)$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”: Do not confuse the gradient (a column vector for scalar functions), the Jacobian (rows indexed by outputs), and the differential (a linear functional). Transposing a gradient by habit breaks the chain rule and gradient-descent updates. In matrix calculus, never commute factors inside non-scalar expressions: cyclicity applies only inside a trace. Also remember that $df=\\operatorname{tr}(G^TdX)$ identifies $\\nabla_Xf=G$ with the Frobenius convention; if the variable is constrained to symmetric matrices, the correct gradient in the tangent space requires symmetrization. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods” to compute the diagnostic; check that Analytic gradient uses product and power/chain rules correctly. Also verify: Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                ],
                "result": "The worked diagnostic connects “Directional derivative and gradient on matrices” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Directional derivative and gradient on matrices” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”: Do not confuse the gradient (a column vector for scalar functions), the Jacobian (rows indexed by outputs), and the differential (a linear functional). Transposing a gradient by habit breaks the chain rule and gradient-descent updates. In matrix calculus, never commute factors inside non-scalar expressions: cyclicity applies only inside a trace. Also remember that $df=\\operatorname{tr}(G^TdX)$ identifies $\\nabla_Xf=G$ with the Frobenius convention; if the variable is constrained to symmetric matrices, the correct gradient in the tangent space requires symmetrization.",
            "Skipping the type, domain or quantifier audit for “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”: Analytic gradient uses product and power/chain rules correctly."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Directional derivative and gradient on matrices”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Directional derivative and gradient on matrices” asserts in “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: If $f$ is differentiable at $x$ then $Df(x)$ is unique, $f$ is continuous at $x$, and $D_vf(x)=Df(x)v$. If $f,g$ are differentiable and compose, $D(f\\circ g)(x)=Df(g(x))Dg(x)$. For invertible matrix families $X(t)$ and smooth scalar functions, $d(X^{-1})=-X^{-1}(dX)X^{-1}$ and $d\\log\\det X=\\operatorname{tr}(X^{-1}dX)$ (on the domain where $\\det X>0$ or away from $\\det X=0$ for $\\log|\\det X|$). For any differentiable matrix expression, if $df=\\operatorname{tr}(G^TdX)$ identically in $dX$, then $\\nabla_X f=G$.",
                                "Read the display “Directional derivative and gradient on matrices” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Define the Fréchet derivative, directional derivative and Jacobian, and distinguish numerator and denominator layout conventions. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Directional derivative and gradient on matrices” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Directional derivative and gradient on matrices” in “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Directional derivative and gradient on matrices”. Use the first objective as a checklist: Define the Fréchet derivative, directional derivative and Jacobian, and distinguish numerator and denominator layout conventions.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”: Do not confuse the gradient (a column vector for scalar functions), the Jacobian (rows indexed by outputs), and the differential (a linear functional). Transposing a gradient by habit breaks the chain rule and gradient-descent updates. In matrix calculus, never commute factors inside non-scalar expressions: cyclicity applies only inside a trace. Also remember that $df=\\operatorname{tr}(G^TdX)$ identifies $\\nabla_Xf=G$ with the Frobenius convention; if the variable is constrained to symmetric matrices, the correct gradient in the tangent space requires symmetrization.",
                                "Repair the argument by restoring the missing hypothesis before applying “Directional derivative and gradient on matrices”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Directional derivative and gradient on matrices” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods” is not a single formula but a chain of precise implications: Define the Fréchet derivative, directional derivative and Jacobian, and distinguish numerator and denominator layout conventions.",
                                "Compute differentials and read off gradients using the trace/Frobenius inner product.",
                                "Derivatives of vector and matrix maps are linear maps represented by Jacobians; the Fréchet/differential viewpoint, together with trace cyclicity and the Frobenius inner product, converts matrix-calculus computations into reliable algebra with explicit shape and transpose control.",
                                "Package the derivation as the display “Directional derivative and gradient on matrices”, then verify that the final step matches the formal anchor: If $f$ is differentiable at $x$ then $Df(x)$ is unique, $f$ is continuous at $x$, and $D_vf(x)=Df(x)v$. If $f,g$ are differentiable and compose, $D(f\\circ g)(x)=Df(g(x))Dg(x)$. For invertible matrix families $X(t)$ and smooth scalar functions, $d(X^{-1})=-X^{-1}(dX)X^{-1}$ and $d\\log\\det X=\\operatorname{tr}(X^{-1}dX)$ (on the domain where $\\det X>0$ or away from $\\det X=0$ for $\\log|\\det X|$). For any differentiable matrix expression, if $df=\\operatorname{tr}(G^TdX)$ identically in $dX$, then $\\nabla_X f=G$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Directional derivative and gradient on matrices” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Differentials of matrix and vector expressions” is correct by matching each of its transitions to “Directional derivative and gradient on matrices”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Differentials of matrix and vector expressions” obtains: Hence $\\nabla g(x)=\\frac{(b^Tx)(Ax+A^Tx)-(x^TAx)b}{(b^Tx)^2}$.",
                                "Each transition must respect the types and hypotheses in “Directional derivative and gradient on matrices”. The subtle failure to test is: Watch the hidden hypothesis in “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”: Do not confuse the gradient (a column vector for scalar functions), the Jacobian (rows indexed by outputs), and the differential (a linear functional). Transposing a gradient by habit breaks the chain rule and gradient-descent updates. In matrix calculus, never commute factors inside non-scalar expressions: cyclicity applies only inside a trace. Also remember that $df=\\operatorname{tr}(G^TdX)$ identifies $\\nabla_Xf=G$ with the Frobenius convention; if the variable is constrained to symmetric matrices, the correct gradient in the tangent space requires symmetrization.",
                                "Implement or outline the diagnostic in “Coding lab: Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”. Verify Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                            ],
                            "result": "The audit matches every transition of “Differentials of matrix and vector expressions” to “Directional derivative and gradient on matrices”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”: Do not confuse the gradient (a column vector for scalar functions), the Jacobian (rows indexed by outputs), and the differential (a linear functional). Transposing a gradient by habit breaks the chain rule and gradient-descent updates. In matrix calculus, never commute factors inside non-scalar expressions: cyclicity applies only inside a trace. Also remember that $df=\\operatorname{tr}(G^TdX)$ identifies $\\nabla_Xf=G$ with the Frobenius convention; if the variable is constrained to symmetric matrices, the correct gradient in the tangent space requires symmetrization.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Directional derivative and gradient on matrices” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Directional derivative and gradient on matrices” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Directional derivative and gradient on matrices”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Differentials of matrix and vector expressions” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Differentials of matrix and vector expressions”, whose outcome is: Hence $\\nabla g(x)=\\frac{(b^Tx)(Ax+A^Tx)-(x^TAx)b}{(b^Tx)^2}$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Directional derivative and gradient on matrices”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Analytic gradient uses product and power/chain rules correctly."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Directional derivative and gradient on matrices”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods” into a concrete modelling task. The lesson's connection is: “In modern machine learning, linear-map viewpoint of derivatives, layout conventions for gradients and Jacobians, directional and Fréchet derivatives, and differential/trace-Frobenius methods for computing matrix derivatives determines how pipelines behave at scale. Derivatives of vector and matrix maps are linear maps represented by Jacobians; the Fréchet/differential viewpoint, together with trace cyclicity and the Frobenius inner product, converts matrix-calculus computations into reliable algebra with explicit shape and transpose control.” Specify the data or distribution, the quantity computed using “Directional derivative and gradient on matrices”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, linear-map viewpoint of derivatives, layout conventions for gradients and Jacobians, directional and Fréchet derivatives, and differential/trace-Frobenius methods for computing matrix derivatives determines how pipelines behave at scale. Derivatives of vector and matrix maps are linear maps represented by Jacobians; the Fréchet/differential viewpoint, together with trace cyclicity and the Frobenius inner product, converts matrix-calculus computations into reliable algebra with explicit shape and transpose control.",
                                "Map every component of the model to an object in “Directional derivative and gradient on matrices”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”. Validate it with: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”: Do not confuse the gradient (a column vector for scalar functions), the Jacobian (rows indexed by outputs), and the differential (a linear functional). Transposing a gradient by habit breaks the chain rule and gradient-descent updates. In matrix calculus, never commute factors inside non-scalar expressions: cyclicity applies only inside a trace. Also remember that $df=\\operatorname{tr}(G^TdX)$ identifies $\\nabla_Xf=G$ with the Frobenius convention; if the variable is constrained to symmetric matrices, the correct gradient in the tangent space requires symmetrization.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Directional derivative and gradient on matrices”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”. Choose one prerequisite idea from Matrix Calculus & Automatic Differentiation Theory, combine it explicitly with “Directional derivative and gradient on matrices”, implement or outline “Coding lab: Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Fréchet derivatives, layouts, differentials and trace/Frobenius methods; gradients and Jacobians of linear, quadratic, norm, determinant, inverse and spectral functions; Hessians, HVP/JVP/VJP, divergence and Laplacian; automatic differentiation as exact chain rule on DAGs; implicit differentiation, reparameterization and pullbacks; softmax, log-sum-exp and matrix-function identities.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Directional derivative and gradient on matrices” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods” and run the checks: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Vector and Matrix Derivatives: Fréchet Derivatives, Layouts, Differentials and Trace Methods”: Do not confuse the gradient (a column vector for scalar functions), the Jacobian (rows indexed by outputs), and the differential (a linear functional). Transposing a gradient by habit breaks the chain rule and gradient-descent updates. In matrix calculus, never commute factors inside non-scalar expressions: cyclicity applies only inside a trace. Also remember that $df=\\operatorname{tr}(G^TdX)$ identifies $\\nabla_Xf=G$ with the Frobenius convention; if the variable is constrained to symmetric matrices, the correct gradient in the tangent space requires symmetrization.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Matrix Calculus & Automatic Differentiation Theory to “Directional derivative and gradient on matrices”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L12.2": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Matrix calculus is the grammar of backpropagation: differentials and Fréchet derivatives encode local linearization, layout conventions determine transpose factors, and forward/reverse modes are two ways to contract the same computation graph. Trace and Frobenius methods make matrix derivatives systematic rather than guesswork. For “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”, anchor every manipulation in the display labelled “Linear and quadratic gradients”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Compute gradients and Jacobians of linear, affine, quadratic and norm functions. Derive determinant, log-det, inverse and spectral trace derivatives with their domains of validity. Use eigenvalue perturbation to differentiate symmetric spectral functions.",
                    "A compact orientation is this: You can compute and justify gradients and Jacobians for linear and quadratic maps, Euclidean and Frobenius norms, determinants, log-determinants, inverses and symmetric spectral functions, with correct domains, transpose conventions and eigenvalue-based reasoning. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Derive every gradient with differentials first, then convert to the stated layout and verify shapes. Check a formula on a scalar, diagonal or symmetric test case, and compare with a finite difference or an autodiff implementation; this catches transpose and normalization errors immediately. The danger with “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Linear, quadratic and norm derivatives”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”, labelled “Linear and quadratic gradients”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Linear and quadratic gradients”.",
                "steps": [
                    "Formal anchor: For $S\\in\\mathbb{R}^{n\\times n}$, $\\operatorname{sym}(S)=\\frac12(S+S^T)$. For a square matrix $X$, the adjugate $\\operatorname{adj}(X)$ satisfies $D\\det(X)[H]=\\operatorname{tr}(\\operatorname{adj}(X)H)$ and $\\operatorname{adj}(X)X=\\det(X)I$; when $X$ is invertible, $\\operatorname{adj}(X)=\\det(X)X^{-1}$. If $X=Q\\Lambda Q^T$ is symmetric and $\\varphi$ is differentiable on the spectrum, $\\varphi(X)=Q\\operatorname{diag}(\\varphi(\\lambda_i))Q^T$ and $\\varphi'(X)=Q\\operatorname{diag}(\\varphi'(\\lambda_i))Q^T$.",
                    "Type the objects in “Linear and quadratic gradients” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Compute gradients and Jacobians of linear, affine, quadratic and norm functions.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions” and verify Analytic gradient uses product and power/chain rules correctly."
                ],
                "result": "A complete answer identifies all objects in “Linear and quadratic gradients”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, catalog and derivation of gradients and Jacobians for linear and quadratic forms, Euclidean and Frobenius norms, determinants and log-determinants, matrix inverses, and spectral trace functions determines how pipelines behave at scale. You can compute and justify gradients and Jacobians for linear and quadratic maps, Euclidean and Frobenius norms, determinants, log-determinants, inverses and symmetric spectral functions, with correct domains, transpose conventions and eigenvalue-based reasoning.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Linear and quadratic gradients”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Linear and quadratic gradients”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, catalog and derivation of gradients and Jacobians for linear and quadratic forms, Euclidean and Frobenius norms, determinants and log-determinants, matrix inverses, and spectral trace functions determines how pipelines behave at scale. You can compute and justify gradients and Jacobians for linear and quadratic maps, Euclidean and Frobenius norms, determinants, log-determinants, inverses and symmetric spectral functions, with correct domains, transpose conventions and eigenvalue-based reasoning.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Linear and quadratic gradients”. The lesson's worked example “Linear, quadratic and norm derivatives” provides the canonical calculation: (a) $df=\\operatorname{tr}(A(dX)B)=\\operatorname{tr}(BA\\,dX)$ by cyclicity.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”: The formula $\\nabla_X\\log\\det X=X^{-T}$ requires $X$ invertible and a neighborhood where $\\det X$ keeps a fixed sign for the real logarithm; for symmetric positive definite $X$ it simplifies to $X^{-1}$, but for general $X$ it does not. The determinant gradient at singular $X$ is the adjugate transpose, not $\\det(X)X^{-T}$. The Euclidean norm is not differentiable at zero, and its Hessian formula assumes $x\\ne0$. For eigenvalues, the gradient formula $v_kv_k^T$ requires a simple eigenvalue; at repeated eigenvalues $\\lambda_{\\max}$ may be nondifferentiable (e.g. at the identity matrix), and the eigenvector derivative formula divides by $\\lambda_i-\\lambda_j$. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions” to compute the diagnostic; check that Analytic gradient uses product and power/chain rules correctly. Also verify: Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                ],
                "result": "The worked diagnostic connects “Linear and quadratic gradients” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Linear and quadratic gradients” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”: The formula $\\nabla_X\\log\\det X=X^{-T}$ requires $X$ invertible and a neighborhood where $\\det X$ keeps a fixed sign for the real logarithm; for symmetric positive definite $X$ it simplifies to $X^{-1}$, but for general $X$ it does not. The determinant gradient at singular $X$ is the adjugate transpose, not $\\det(X)X^{-T}$. The Euclidean norm is not differentiable at zero, and its Hessian formula assumes $x\\ne0$. For eigenvalues, the gradient formula $v_kv_k^T$ requires a simple eigenvalue; at repeated eigenvalues $\\lambda_{\\max}$ may be nondifferentiable (e.g. at the identity matrix), and the eigenvector derivative formula divides by $\\lambda_i-\\lambda_j$.",
            "Skipping the type, domain or quantifier audit for “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”: Analytic gradient uses product and power/chain rules correctly."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Linear and quadratic gradients”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Linear and quadratic gradients” asserts in “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For $S\\in\\mathbb{R}^{n\\times n}$, $\\operatorname{sym}(S)=\\frac12(S+S^T)$. For a square matrix $X$, the adjugate $\\operatorname{adj}(X)$ satisfies $D\\det(X)[H]=\\operatorname{tr}(\\operatorname{adj}(X)H)$ and $\\operatorname{adj}(X)X=\\det(X)I$; when $X$ is invertible, $\\operatorname{adj}(X)=\\det(X)X^{-1}$. If $X=Q\\Lambda Q^T$ is symmetric and $\\varphi$ is differentiable on the spectrum, $\\varphi(X)=Q\\operatorname{diag}(\\varphi(\\lambda_i))Q^T$ and $\\varphi'(X)=Q\\operatorname{diag}(\\varphi'(\\lambda_i))Q^T$.",
                                "Read the display “Linear and quadratic gradients” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Compute gradients and Jacobians of linear, affine, quadratic and norm functions. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Linear and quadratic gradients” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Linear and quadratic gradients” in “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Linear and quadratic gradients”. Use the first objective as a checklist: Compute gradients and Jacobians of linear, affine, quadratic and norm functions.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”: The formula $\\nabla_X\\log\\det X=X^{-T}$ requires $X$ invertible and a neighborhood where $\\det X$ keeps a fixed sign for the real logarithm; for symmetric positive definite $X$ it simplifies to $X^{-1}$, but for general $X$ it does not. The determinant gradient at singular $X$ is the adjugate transpose, not $\\det(X)X^{-T}$. The Euclidean norm is not differentiable at zero, and its Hessian formula assumes $x\\ne0$. For eigenvalues, the gradient formula $v_kv_k^T$ requires a simple eigenvalue; at repeated eigenvalues $\\lambda_{\\max}$ may be nondifferentiable (e.g. at the identity matrix), and the eigenvector derivative formula divides by $\\lambda_i-\\lambda_j$.",
                                "Repair the argument by restoring the missing hypothesis before applying “Linear and quadratic gradients”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Linear and quadratic gradients” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions” is not a single formula but a chain of precise implications: Compute gradients and Jacobians of linear, affine, quadratic and norm functions.",
                                "Derive determinant, log-det, inverse and spectral trace derivatives with their domains of validity.",
                                "You can compute and justify gradients and Jacobians for linear and quadratic maps, Euclidean and Frobenius norms, determinants, log-determinants, inverses and symmetric spectral functions, with correct domains, transpose conventions and eigenvalue-based reasoning.",
                                "Package the derivation as the display “Linear and quadratic gradients”, then verify that the final step matches the formal anchor: For $S\\in\\mathbb{R}^{n\\times n}$, $\\operatorname{sym}(S)=\\frac12(S+S^T)$. For a square matrix $X$, the adjugate $\\operatorname{adj}(X)$ satisfies $D\\det(X)[H]=\\operatorname{tr}(\\operatorname{adj}(X)H)$ and $\\operatorname{adj}(X)X=\\det(X)I$; when $X$ is invertible, $\\operatorname{adj}(X)=\\det(X)X^{-1}$. If $X=Q\\Lambda Q^T$ is symmetric and $\\varphi$ is differentiable on the spectrum, $\\varphi(X)=Q\\operatorname{diag}(\\varphi(\\lambda_i))Q^T$ and $\\varphi'(X)=Q\\operatorname{diag}(\\varphi'(\\lambda_i))Q^T$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Linear and quadratic gradients” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Linear, quadratic and norm derivatives” is correct by matching each of its transitions to “Linear and quadratic gradients”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Linear, quadratic and norm derivatives” obtains: (c) $g(x+th)=\\sqrt{\\|x\\|^2+2t x^Th+t^2\\|h\\|^2}=\\|x\\|+\\frac{t x^Th}{\\|x\\|}+O(t^2)$, so $Dg(x)[h]=(x/\\|x\\|)^Th$ and $\\nabla g(x)=x/\\|x\\|$.",
                                "Each transition must respect the types and hypotheses in “Linear and quadratic gradients”. The subtle failure to test is: Watch the hidden hypothesis in “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”: The formula $\\nabla_X\\log\\det X=X^{-T}$ requires $X$ invertible and a neighborhood where $\\det X$ keeps a fixed sign for the real logarithm; for symmetric positive definite $X$ it simplifies to $X^{-1}$, but for general $X$ it does not. The determinant gradient at singular $X$ is the adjugate transpose, not $\\det(X)X^{-T}$. The Euclidean norm is not differentiable at zero, and its Hessian formula assumes $x\\ne0$. For eigenvalues, the gradient formula $v_kv_k^T$ requires a simple eigenvalue; at repeated eigenvalues $\\lambda_{\\max}$ may be nondifferentiable (e.g. at the identity matrix), and the eigenvector derivative formula divides by $\\lambda_i-\\lambda_j$.",
                                "Implement or outline the diagnostic in “Coding lab: Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”. Verify Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                            ],
                            "result": "The audit matches every transition of “Linear, quadratic and norm derivatives” to “Linear and quadratic gradients”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”: The formula $\\nabla_X\\log\\det X=X^{-T}$ requires $X$ invertible and a neighborhood where $\\det X$ keeps a fixed sign for the real logarithm; for symmetric positive definite $X$ it simplifies to $X^{-1}$, but for general $X$ it does not. The determinant gradient at singular $X$ is the adjugate transpose, not $\\det(X)X^{-T}$. The Euclidean norm is not differentiable at zero, and its Hessian formula assumes $x\\ne0$. For eigenvalues, the gradient formula $v_kv_k^T$ requires a simple eigenvalue; at repeated eigenvalues $\\lambda_{\\max}$ may be nondifferentiable (e.g. at the identity matrix), and the eigenvector derivative formula divides by $\\lambda_i-\\lambda_j$.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Linear and quadratic gradients” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Linear and quadratic gradients” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Linear and quadratic gradients”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Linear, quadratic and norm derivatives” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Linear, quadratic and norm derivatives”, whose outcome is: (c) $g(x+th)=\\sqrt{\\|x\\|^2+2t x^Th+t^2\\|h\\|^2}=\\|x\\|+\\frac{t x^Th}{\\|x\\|}+O(t^2)$, so $Dg(x)[h]=(x/\\|x\\|)^Th$ and $\\nabla g(x)=x/\\|x\\|$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Linear and quadratic gradients”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Analytic gradient uses product and power/chain rules correctly."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Linear and quadratic gradients”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions” into a concrete modelling task. The lesson's connection is: “In modern machine learning, catalog and derivation of gradients and Jacobians for linear and quadratic forms, Euclidean and Frobenius norms, determinants and log-determinants, matrix inverses, and spectral trace functions determines how pipelines behave at scale. You can compute and justify gradients and Jacobians for linear and quadratic maps, Euclidean and Frobenius norms, determinants, log-determinants, inverses and symmetric spectral functions, with correct domains, transpose conventions and eigenvalue-based reasoning.” Specify the data or distribution, the quantity computed using “Linear and quadratic gradients”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, catalog and derivation of gradients and Jacobians for linear and quadratic forms, Euclidean and Frobenius norms, determinants and log-determinants, matrix inverses, and spectral trace functions determines how pipelines behave at scale. You can compute and justify gradients and Jacobians for linear and quadratic maps, Euclidean and Frobenius norms, determinants, log-determinants, inverses and symmetric spectral functions, with correct domains, transpose conventions and eigenvalue-based reasoning.",
                                "Map every component of the model to an object in “Linear and quadratic gradients”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”. Validate it with: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”: The formula $\\nabla_X\\log\\det X=X^{-T}$ requires $X$ invertible and a neighborhood where $\\det X$ keeps a fixed sign for the real logarithm; for symmetric positive definite $X$ it simplifies to $X^{-1}$, but for general $X$ it does not. The determinant gradient at singular $X$ is the adjugate transpose, not $\\det(X)X^{-T}$. The Euclidean norm is not differentiable at zero, and its Hessian formula assumes $x\\ne0$. For eigenvalues, the gradient formula $v_kv_k^T$ requires a simple eigenvalue; at repeated eigenvalues $\\lambda_{\\max}$ may be nondifferentiable (e.g. at the identity matrix), and the eigenvector derivative formula divides by $\\lambda_i-\\lambda_j$.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Linear and quadratic gradients”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”. Choose one prerequisite idea from Matrix Calculus & Automatic Differentiation Theory, combine it explicitly with “Linear and quadratic gradients”, implement or outline “Coding lab: Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Fréchet derivatives, layouts, differentials and trace/Frobenius methods; gradients and Jacobians of linear, quadratic, norm, determinant, inverse and spectral functions; Hessians, HVP/JVP/VJP, divergence and Laplacian; automatic differentiation as exact chain rule on DAGs; implicit differentiation, reparameterization and pullbacks; softmax, log-sum-exp and matrix-function identities.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Linear and quadratic gradients” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions” and run the checks: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Standard Matrix Derivatives: Linear Maps, Quadratic Forms, Norms, Determinants, Inverses and Spectral Functions”: The formula $\\nabla_X\\log\\det X=X^{-T}$ requires $X$ invertible and a neighborhood where $\\det X$ keeps a fixed sign for the real logarithm; for symmetric positive definite $X$ it simplifies to $X^{-1}$, but for general $X$ it does not. The determinant gradient at singular $X$ is the adjugate transpose, not $\\det(X)X^{-T}$. The Euclidean norm is not differentiable at zero, and its Hessian formula assumes $x\\ne0$. For eigenvalues, the gradient formula $v_kv_k^T$ requires a simple eigenvalue; at repeated eigenvalues $\\lambda_{\\max}$ may be nondifferentiable (e.g. at the identity matrix), and the eigenvector derivative formula divides by $\\lambda_i-\\lambda_j$.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Matrix Calculus & Automatic Differentiation Theory to “Linear and quadratic gradients”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L12.3": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Matrix calculus is the grammar of backpropagation: differentials and Fréchet derivatives encode local linearization, layout conventions determine transpose factors, and forward/reverse modes are two ways to contract the same computation graph. Trace and Frobenius methods make matrix derivatives systematic rather than guesswork. For “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”, anchor every manipulation in the display labelled “JVP, VJP and HVP”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Compute Hessians and use symmetry and Taylor expansion. Express Jacobian-vector, vector-Jacobian and Hessian-vector products as directional derivatives and gradients. Compute divergence and Laplacian of smooth scalar and vector fields.",
                    "A compact orientation is this: You can compute Hessians and second-order Taylor expansions, express JVPs, VJPs and HVPs as directional derivatives or gradients, and use Hessian traces and Jacobian traces to compute Laplacians and divergences. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Derive every gradient with differentials first, then convert to the stated layout and verify shapes. Check a formula on a scalar, diagonal or symmetric test case, and compare with a finite difference or an autodiff implementation; this catches transpose and normalization errors immediately. The danger with “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Hessians, Taylor expansion and HVPs”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”, labelled “JVP, VJP and HVP”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “JVP, VJP and HVP”.",
                "steps": [
                    "Formal anchor: For $f\\in C^2(U)$, the Hessian is $H_f(x)=D(\\nabla f)(x)\\in\\mathbb{R}^{n\\times n}$ with entries $\\partial^2f/\\partial x_i\\partial x_j$. For $f:\\mathbb{R}^n\\to\\mathbb{R}^m$, the JVP at $x$ in direction $v$ is $J_f(x)v\\in\\mathbb{R}^m$ and the VJP with covector $u\\in\\mathbb{R}^m$ is $J_f(x)^Tu=\\nabla_x(u^Tf(x))\\in\\mathbb{R}^n$. For $F:U\\to\\mathbb{R}^n$, $\\operatorname{div}F=\\operatorname{tr}DF$; for scalar $f$, $\\Delta f=\\operatorname{div}\\nabla f=\\operatorname{tr}H_f$.",
                    "Type the objects in “JVP, VJP and HVP” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Compute Hessians and use symmetry and Taylor expansion.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian” and verify Analytic gradient uses product and power/chain rules correctly."
                ],
                "result": "A complete answer identifies all objects in “JVP, VJP and HVP”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, second derivatives as symmetric bilinear forms and Hessians, JVP/VJP formulations of Jacobian products, Hessian-vector products, Taylor expansion and vector-calculus operators divergence and Laplacian determines how pipelines behave at scale. You can compute Hessians and second-order Taylor expansions, express JVPs, VJPs and HVPs as directional derivatives or gradients, and use Hessian traces and Jacobian traces to compute Laplacians and divergences.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “JVP, VJP and HVP”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “JVP, VJP and HVP”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, second derivatives as symmetric bilinear forms and Hessians, JVP/VJP formulations of Jacobian products, Hessian-vector products, Taylor expansion and vector-calculus operators divergence and Laplacian determines how pipelines behave at scale. You can compute Hessians and second-order Taylor expansions, express JVPs, VJPs and HVPs as directional derivatives or gradients, and use Hessian traces and Jacobian traces to compute Laplacians and divergences.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “JVP, VJP and HVP”. The lesson's worked example “Hessians, Taylor expansion and HVPs” provides the canonical calculation: (a) $f_x=ye^{xy}+\\frac{2x}{1+x^2}$, $f_y=xe^{xy}$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”: The Hessian is symmetric only when the mixed partial derivatives are continuous; for merely twice differentiable (not $C^2$) functions, symmetry can fail at exceptional points. Do not confuse the Hessian-vector product with the directional derivative of $f$: $H_f v$ is a vector and differentiates the gradient, not $f$ itself. The Laplacian is the trace of the Hessian; the divergence is the trace of the Jacobian of a vector field. When expanding around a point, include the factor $1/2$ multiplying the quadratic term in the Taylor polynomial. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian” to compute the diagnostic; check that Analytic gradient uses product and power/chain rules correctly. Also verify: Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                ],
                "result": "The worked diagnostic connects “JVP, VJP and HVP” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “JVP, VJP and HVP” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”: The Hessian is symmetric only when the mixed partial derivatives are continuous; for merely twice differentiable (not $C^2$) functions, symmetry can fail at exceptional points. Do not confuse the Hessian-vector product with the directional derivative of $f$: $H_f v$ is a vector and differentiates the gradient, not $f$ itself. The Laplacian is the trace of the Hessian; the divergence is the trace of the Jacobian of a vector field. When expanding around a point, include the factor $1/2$ multiplying the quadratic term in the Taylor polynomial.",
            "Skipping the type, domain or quantifier audit for “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”: Analytic gradient uses product and power/chain rules correctly."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “JVP, VJP and HVP”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “JVP, VJP and HVP” asserts in “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For $f\\in C^2(U)$, the Hessian is $H_f(x)=D(\\nabla f)(x)\\in\\mathbb{R}^{n\\times n}$ with entries $\\partial^2f/\\partial x_i\\partial x_j$. For $f:\\mathbb{R}^n\\to\\mathbb{R}^m$, the JVP at $x$ in direction $v$ is $J_f(x)v\\in\\mathbb{R}^m$ and the VJP with covector $u\\in\\mathbb{R}^m$ is $J_f(x)^Tu=\\nabla_x(u^Tf(x))\\in\\mathbb{R}^n$. For $F:U\\to\\mathbb{R}^n$, $\\operatorname{div}F=\\operatorname{tr}DF$; for scalar $f$, $\\Delta f=\\operatorname{div}\\nabla f=\\operatorname{tr}H_f$.",
                                "Read the display “JVP, VJP and HVP” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Compute Hessians and use symmetry and Taylor expansion. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “JVP, VJP and HVP” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “JVP, VJP and HVP” in “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “JVP, VJP and HVP”. Use the first objective as a checklist: Compute Hessians and use symmetry and Taylor expansion.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”: The Hessian is symmetric only when the mixed partial derivatives are continuous; for merely twice differentiable (not $C^2$) functions, symmetry can fail at exceptional points. Do not confuse the Hessian-vector product with the directional derivative of $f$: $H_f v$ is a vector and differentiates the gradient, not $f$ itself. The Laplacian is the trace of the Hessian; the divergence is the trace of the Jacobian of a vector field. When expanding around a point, include the factor $1/2$ multiplying the quadratic term in the Taylor polynomial.",
                                "Repair the argument by restoring the missing hypothesis before applying “JVP, VJP and HVP”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “JVP, VJP and HVP” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian” is not a single formula but a chain of precise implications: Compute Hessians and use symmetry and Taylor expansion.",
                                "Express Jacobian-vector, vector-Jacobian and Hessian-vector products as directional derivatives and gradients.",
                                "You can compute Hessians and second-order Taylor expansions, express JVPs, VJPs and HVPs as directional derivatives or gradients, and use Hessian traces and Jacobian traces to compute Laplacians and divergences.",
                                "Package the derivation as the display “JVP, VJP and HVP”, then verify that the final step matches the formal anchor: For $f\\in C^2(U)$, the Hessian is $H_f(x)=D(\\nabla f)(x)\\in\\mathbb{R}^{n\\times n}$ with entries $\\partial^2f/\\partial x_i\\partial x_j$. For $f:\\mathbb{R}^n\\to\\mathbb{R}^m$, the JVP at $x$ in direction $v$ is $J_f(x)v\\in\\mathbb{R}^m$ and the VJP with covector $u\\in\\mathbb{R}^m$ is $J_f(x)^Tu=\\nabla_x(u^Tf(x))\\in\\mathbb{R}^n$. For $F:U\\to\\mathbb{R}^n$, $\\operatorname{div}F=\\operatorname{tr}DF$; for scalar $f$, $\\Delta f=\\operatorname{div}\\nabla f=\\operatorname{tr}H_f$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “JVP, VJP and HVP” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Hessians, Taylor expansion and HVPs” is correct by matching each of its transitions to “JVP, VJP and HVP”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Hessians, Taylor expansion and HVPs” obtains: Directly, along $x=2t$, $y=1-t$: $f_x=ye^{xy}+\\frac{2x}{1+x^2}=(1-t)e^{2t(1-t)}+\\frac{4t}{1+4t^2}$, whose derivative at $t=0$ is $(-1+2)+4=5$; $f_y=xe^{xy}=2te^{2t(1-t)}$ has derivative $2$ at $t=0$.",
                                "Each transition must respect the types and hypotheses in “JVP, VJP and HVP”. The subtle failure to test is: Watch the hidden hypothesis in “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”: The Hessian is symmetric only when the mixed partial derivatives are continuous; for merely twice differentiable (not $C^2$) functions, symmetry can fail at exceptional points. Do not confuse the Hessian-vector product with the directional derivative of $f$: $H_f v$ is a vector and differentiates the gradient, not $f$ itself. The Laplacian is the trace of the Hessian; the divergence is the trace of the Jacobian of a vector field. When expanding around a point, include the factor $1/2$ multiplying the quadratic term in the Taylor polynomial.",
                                "Implement or outline the diagnostic in “Coding lab: Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”. Verify Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                            ],
                            "result": "The audit matches every transition of “Hessians, Taylor expansion and HVPs” to “JVP, VJP and HVP”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”: The Hessian is symmetric only when the mixed partial derivatives are continuous; for merely twice differentiable (not $C^2$) functions, symmetry can fail at exceptional points. Do not confuse the Hessian-vector product with the directional derivative of $f$: $H_f v$ is a vector and differentiates the gradient, not $f$ itself. The Laplacian is the trace of the Hessian; the divergence is the trace of the Jacobian of a vector field. When expanding around a point, include the factor $1/2$ multiplying the quadratic term in the Taylor polynomial.",
                                "Construct a concrete object that keeps every remaining hypothesis of “JVP, VJP and HVP” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “JVP, VJP and HVP” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “JVP, VJP and HVP”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Hessians, Taylor expansion and HVPs” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Hessians, Taylor expansion and HVPs”, whose outcome is: Directly, along $x=2t$, $y=1-t$: $f_x=ye^{xy}+\\frac{2x}{1+x^2}=(1-t)e^{2t(1-t)}+\\frac{4t}{1+4t^2}$, whose derivative at $t=0$ is $(-1+2)+4=5$; $f_y=xe^{xy}=2te^{2t(1-t)}$ has derivative $2$ at $t=0$.",
                                "Perturb a single input or parameter and read the predicted scaling from “JVP, VJP and HVP”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Analytic gradient uses product and power/chain rules correctly."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “JVP, VJP and HVP”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian” into a concrete modelling task. The lesson's connection is: “In modern machine learning, second derivatives as symmetric bilinear forms and Hessians, JVP/VJP formulations of Jacobian products, Hessian-vector products, Taylor expansion and vector-calculus operators divergence and Laplacian determines how pipelines behave at scale. You can compute Hessians and second-order Taylor expansions, express JVPs, VJPs and HVPs as directional derivatives or gradients, and use Hessian traces and Jacobian traces to compute Laplacians and divergences.” Specify the data or distribution, the quantity computed using “JVP, VJP and HVP”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, second derivatives as symmetric bilinear forms and Hessians, JVP/VJP formulations of Jacobian products, Hessian-vector products, Taylor expansion and vector-calculus operators divergence and Laplacian determines how pipelines behave at scale. You can compute Hessians and second-order Taylor expansions, express JVPs, VJPs and HVPs as directional derivatives or gradients, and use Hessian traces and Jacobian traces to compute Laplacians and divergences.",
                                "Map every component of the model to an object in “JVP, VJP and HVP”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”. Validate it with: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”: The Hessian is symmetric only when the mixed partial derivatives are continuous; for merely twice differentiable (not $C^2$) functions, symmetry can fail at exceptional points. Do not confuse the Hessian-vector product with the directional derivative of $f$: $H_f v$ is a vector and differentiates the gradient, not $f$ itself. The Laplacian is the trace of the Hessian; the divergence is the trace of the Jacobian of a vector field. When expanding around a point, include the factor $1/2$ multiplying the quadratic term in the Taylor polynomial.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “JVP, VJP and HVP”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”. Choose one prerequisite idea from Matrix Calculus & Automatic Differentiation Theory, combine it explicitly with “JVP, VJP and HVP”, implement or outline “Coding lab: Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Fréchet derivatives, layouts, differentials and trace/Frobenius methods; gradients and Jacobians of linear, quadratic, norm, determinant, inverse and spectral functions; Hessians, HVP/JVP/VJP, divergence and Laplacian; automatic differentiation as exact chain rule on DAGs; implicit differentiation, reparameterization and pullbacks; softmax, log-sum-exp and matrix-function identities.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “JVP, VJP and HVP” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian” and run the checks: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Higher-Order Derivatives: Hessians, Hessian-Vector and Jacobian Products, Divergence and Laplacian”: The Hessian is symmetric only when the mixed partial derivatives are continuous; for merely twice differentiable (not $C^2$) functions, symmetry can fail at exceptional points. Do not confuse the Hessian-vector product with the directional derivative of $f$: $H_f v$ is a vector and differentiates the gradient, not $f$ itself. The Laplacian is the trace of the Hessian; the divergence is the trace of the Jacobian of a vector field. When expanding around a point, include the factor $1/2$ multiplying the quadratic term in the Taylor polynomial.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Matrix Calculus & Automatic Differentiation Theory to “JVP, VJP and HVP”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L12.4": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Matrix calculus is the grammar of backpropagation: differentials and Fréchet derivatives encode local linearization, layout conventions determine transpose factors, and forward/reverse modes are two ways to contract the same computation graph. Trace and Frobenius methods make matrix derivatives systematic rather than guesswork. For “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”, anchor every manipulation in the display labelled “Forward-mode tangent rules for multiplication and logistic sigmoid”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Represent a program as a directed acyclic computation graph and propagate derivatives by the chain rule. Compare forward-mode JVPs and reverse-mode VJPs in cost, memory and regime of applicability. Explain exactness of AD, memory/checkpointing tradeoffs and finite-difference or complex-step gradient checking.",
                    "A compact orientation is this: You can build and differentiate computation graphs, implement forward-mode tangents and reverse-mode adjoints, reason about exactness, time and memory costs including checkpointing, and validate derivatives with properly scaled finite differences or complex-step checks. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Derive every gradient with differentials first, then convert to the stated layout and verify shapes. Check a formula on a scalar, diagonal or symmetric test case, and compare with a finite difference or an autodiff implementation; this catches transpose and normalization errors immediately. The danger with “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Hand execution of forward and reverse AD”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”, labelled “Forward-mode tangent rules for multiplication and logistic sigmoid”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Forward-mode tangent rules for multiplication and logistic sigmoid”.",
                "steps": [
                    "Formal anchor: A computation graph is a finite DAG with node values $v_1,\\dots,v_N$, where each non-leaf node is a known differentiable operation of earlier nodes and the leaves include the input $x\\in\\mathbb{R}^n$. For a chosen direction $v$, forward-mode AD sets tangents $\\dot x=v$ and propagates $\\dot v_i=\\sum_j\\partial\\phi_i/\\partial v_j\\,\\dot v_j$ to obtain $\\dot f=J_f(x)v$. For a scalar output $L=f(x)$ and seed $\\bar L=1$, reverse-mode AD propagates adjoints in reverse topological order by $\\bar v_j\\mathrel{+}=\\bar v_i\\,\\partial\\phi_i/\\partial v_j$, producing $\\bar x=\\nabla_x L=J_f(x)^T$ (or $J_f(x)^Tu$ for a general seed $u$).",
                    "Type the objects in “Forward-mode tangent rules for multiplication and logistic sigmoid” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Represent a program as a directed acyclic computation graph and propagate derivatives by the chain rule.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking” and verify Analytic gradient uses product and power/chain rules correctly."
                ],
                "result": "A complete answer identifies all objects in “Forward-mode tangent rules for multiplication and logistic sigmoid”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, automatic differentiation as exact chain-rule evaluation on computation graphs, forward-mode tangents and reverse-mode adjoints, cost and memory tradeoffs, higher-order derivatives and numerical gradient checking determines how pipelines behave at scale. You can build and differentiate computation graphs, implement forward-mode tangents and reverse-mode adjoints, reason about exactness, time and memory costs including checkpointing, and validate derivatives with properly scaled finite differences or complex-step checks.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Forward-mode tangent rules for multiplication and logistic sigmoid”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Forward-mode tangent rules for multiplication and logistic sigmoid”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, automatic differentiation as exact chain-rule evaluation on computation graphs, forward-mode tangents and reverse-mode adjoints, cost and memory tradeoffs, higher-order derivatives and numerical gradient checking determines how pipelines behave at scale. You can build and differentiate computation graphs, implement forward-mode tangents and reverse-mode adjoints, reason about exactness, time and memory costs including checkpointing, and validate derivatives with properly scaled finite differences or complex-step checks.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Forward-mode tangent rules for multiplication and logistic sigmoid”. The lesson's worked example “Hand execution of forward and reverse AD” provides the canonical calculation: (a) Nodes in order: $x=1$, $y=2$, $z=1$; $a=xy=2$; $b=\\sin a=\\sin2$; $c=y^2=4$; $d=cz=4$; $e=z^2+1=2$; $g=\\log e=\\log2$; $h=b+d+g=\\sin2+4+\\log2$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”: Reverse-mode AD computes the gradient of a scalar objective in one pass, not the full Jacobian of a vector-valued function unless one seeds each output separately. Do not confuse AD with symbolic differentiation: AD differentiates the executed code path, including floating-point operations and non-elementary composites, and its result can differ from a formal derivative at non-differentiable points or when the program carries hidden operations such as clipping, sorting or rounding. Remember to detach or stop gradients at places where the mathematical definition treats a variable as a constant, and do not use finite differences with an excessively small step: roundoff dominates as $\\varepsilon\\to0$, and one-sided differences only have $O(\\varepsilon)$ truncation error. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking” to compute the diagnostic; check that Analytic gradient uses product and power/chain rules correctly. Also verify: Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                ],
                "result": "The worked diagnostic connects “Forward-mode tangent rules for multiplication and logistic sigmoid” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Forward-mode tangent rules for multiplication and logistic sigmoid” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”: Reverse-mode AD computes the gradient of a scalar objective in one pass, not the full Jacobian of a vector-valued function unless one seeds each output separately. Do not confuse AD with symbolic differentiation: AD differentiates the executed code path, including floating-point operations and non-elementary composites, and its result can differ from a formal derivative at non-differentiable points or when the program carries hidden operations such as clipping, sorting or rounding. Remember to detach or stop gradients at places where the mathematical definition treats a variable as a constant, and do not use finite differences with an excessively small step: roundoff dominates as $\\varepsilon\\to0$, and one-sided differences only have $O(\\varepsilon)$ truncation error.",
            "Skipping the type, domain or quantifier audit for “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”: Analytic gradient uses product and power/chain rules correctly."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Forward-mode tangent rules for multiplication and logistic sigmoid”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Forward-mode tangent rules for multiplication and logistic sigmoid” asserts in “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: A computation graph is a finite DAG with node values $v_1,\\dots,v_N$, where each non-leaf node is a known differentiable operation of earlier nodes and the leaves include the input $x\\in\\mathbb{R}^n$. For a chosen direction $v$, forward-mode AD sets tangents $\\dot x=v$ and propagates $\\dot v_i=\\sum_j\\partial\\phi_i/\\partial v_j\\,\\dot v_j$ to obtain $\\dot f=J_f(x)v$. For a scalar output $L=f(x)$ and seed $\\bar L=1$, reverse-mode AD propagates adjoints in reverse topological order by $\\bar v_j\\mathrel{+}=\\bar v_i\\,\\partial\\phi_i/\\partial v_j$, producing $\\bar x=\\nabla_x L=J_f(x)^T$ (or $J_f(x)^Tu$ for a general seed $u$).",
                                "Read the display “Forward-mode tangent rules for multiplication and logistic sigmoid” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Represent a program as a directed acyclic computation graph and propagate derivatives by the chain rule. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Forward-mode tangent rules for multiplication and logistic sigmoid” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Forward-mode tangent rules for multiplication and logistic sigmoid” in “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Forward-mode tangent rules for multiplication and logistic sigmoid”. Use the first objective as a checklist: Represent a program as a directed acyclic computation graph and propagate derivatives by the chain rule.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”: Reverse-mode AD computes the gradient of a scalar objective in one pass, not the full Jacobian of a vector-valued function unless one seeds each output separately. Do not confuse AD with symbolic differentiation: AD differentiates the executed code path, including floating-point operations and non-elementary composites, and its result can differ from a formal derivative at non-differentiable points or when the program carries hidden operations such as clipping, sorting or rounding. Remember to detach or stop gradients at places where the mathematical definition treats a variable as a constant, and do not use finite differences with an excessively small step: roundoff dominates as $\\varepsilon\\to0$, and one-sided differences only have $O(\\varepsilon)$ truncation error.",
                                "Repair the argument by restoring the missing hypothesis before applying “Forward-mode tangent rules for multiplication and logistic sigmoid”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Forward-mode tangent rules for multiplication and logistic sigmoid” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking” is not a single formula but a chain of precise implications: Represent a program as a directed acyclic computation graph and propagate derivatives by the chain rule.",
                                "Compare forward-mode JVPs and reverse-mode VJPs in cost, memory and regime of applicability.",
                                "You can build and differentiate computation graphs, implement forward-mode tangents and reverse-mode adjoints, reason about exactness, time and memory costs including checkpointing, and validate derivatives with properly scaled finite differences or complex-step checks.",
                                "Package the derivation as the display “Forward-mode tangent rules for multiplication and logistic sigmoid”, then verify that the final step matches the formal anchor: A computation graph is a finite DAG with node values $v_1,\\dots,v_N$, where each non-leaf node is a known differentiable operation of earlier nodes and the leaves include the input $x\\in\\mathbb{R}^n$. For a chosen direction $v$, forward-mode AD sets tangents $\\dot x=v$ and propagates $\\dot v_i=\\sum_j\\partial\\phi_i/\\partial v_j\\,\\dot v_j$ to obtain $\\dot f=J_f(x)v$. For a scalar output $L=f(x)$ and seed $\\bar L=1$, reverse-mode AD propagates adjoints in reverse topological order by $\\bar v_j\\mathrel{+}=\\bar v_i\\,\\partial\\phi_i/\\partial v_j$, producing $\\bar x=\\nabla_x L=J_f(x)^T$ (or $J_f(x)^Tu$ for a general seed $u$)."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Forward-mode tangent rules for multiplication and logistic sigmoid” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Hand execution of forward and reverse AD” is correct by matching each of its transitions to “Forward-mode tangent rules for multiplication and logistic sigmoid”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Hand execution of forward and reverse AD” obtains: From $e=z^2+1$: $\\bar z\\mathrel{+}=\\bar e\\cdot2z=1$.",
                                "Each transition must respect the types and hypotheses in “Forward-mode tangent rules for multiplication and logistic sigmoid”. The subtle failure to test is: Watch the hidden hypothesis in “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”: Reverse-mode AD computes the gradient of a scalar objective in one pass, not the full Jacobian of a vector-valued function unless one seeds each output separately. Do not confuse AD with symbolic differentiation: AD differentiates the executed code path, including floating-point operations and non-elementary composites, and its result can differ from a formal derivative at non-differentiable points or when the program carries hidden operations such as clipping, sorting or rounding. Remember to detach or stop gradients at places where the mathematical definition treats a variable as a constant, and do not use finite differences with an excessively small step: roundoff dominates as $\\varepsilon\\to0$, and one-sided differences only have $O(\\varepsilon)$ truncation error.",
                                "Implement or outline the diagnostic in “Coding lab: Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”. Verify Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                            ],
                            "result": "The audit matches every transition of “Hand execution of forward and reverse AD” to “Forward-mode tangent rules for multiplication and logistic sigmoid”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”: Reverse-mode AD computes the gradient of a scalar objective in one pass, not the full Jacobian of a vector-valued function unless one seeds each output separately. Do not confuse AD with symbolic differentiation: AD differentiates the executed code path, including floating-point operations and non-elementary composites, and its result can differ from a formal derivative at non-differentiable points or when the program carries hidden operations such as clipping, sorting or rounding. Remember to detach or stop gradients at places where the mathematical definition treats a variable as a constant, and do not use finite differences with an excessively small step: roundoff dominates as $\\varepsilon\\to0$, and one-sided differences only have $O(\\varepsilon)$ truncation error.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Forward-mode tangent rules for multiplication and logistic sigmoid” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Forward-mode tangent rules for multiplication and logistic sigmoid” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Forward-mode tangent rules for multiplication and logistic sigmoid”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Hand execution of forward and reverse AD” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Hand execution of forward and reverse AD”, whose outcome is: From $e=z^2+1$: $\\bar z\\mathrel{+}=\\bar e\\cdot2z=1$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Forward-mode tangent rules for multiplication and logistic sigmoid”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Analytic gradient uses product and power/chain rules correctly."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Forward-mode tangent rules for multiplication and logistic sigmoid”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking” into a concrete modelling task. The lesson's connection is: “In modern machine learning, automatic differentiation as exact chain-rule evaluation on computation graphs, forward-mode tangents and reverse-mode adjoints, cost and memory tradeoffs, higher-order derivatives and numerical gradient checking determines how pipelines behave at scale. You can build and differentiate computation graphs, implement forward-mode tangents and reverse-mode adjoints, reason about exactness, time and memory costs including checkpointing, and validate derivatives with properly scaled finite differences or complex-step checks.” Specify the data or distribution, the quantity computed using “Forward-mode tangent rules for multiplication and logistic sigmoid”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, automatic differentiation as exact chain-rule evaluation on computation graphs, forward-mode tangents and reverse-mode adjoints, cost and memory tradeoffs, higher-order derivatives and numerical gradient checking determines how pipelines behave at scale. You can build and differentiate computation graphs, implement forward-mode tangents and reverse-mode adjoints, reason about exactness, time and memory costs including checkpointing, and validate derivatives with properly scaled finite differences or complex-step checks.",
                                "Map every component of the model to an object in “Forward-mode tangent rules for multiplication and logistic sigmoid”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”. Validate it with: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”: Reverse-mode AD computes the gradient of a scalar objective in one pass, not the full Jacobian of a vector-valued function unless one seeds each output separately. Do not confuse AD with symbolic differentiation: AD differentiates the executed code path, including floating-point operations and non-elementary composites, and its result can differ from a formal derivative at non-differentiable points or when the program carries hidden operations such as clipping, sorting or rounding. Remember to detach or stop gradients at places where the mathematical definition treats a variable as a constant, and do not use finite differences with an excessively small step: roundoff dominates as $\\varepsilon\\to0$, and one-sided differences only have $O(\\varepsilon)$ truncation error.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Forward-mode tangent rules for multiplication and logistic sigmoid”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”. Choose one prerequisite idea from Matrix Calculus & Automatic Differentiation Theory, combine it explicitly with “Forward-mode tangent rules for multiplication and logistic sigmoid”, implement or outline “Coding lab: Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Fréchet derivatives, layouts, differentials and trace/Frobenius methods; gradients and Jacobians of linear, quadratic, norm, determinant, inverse and spectral functions; Hessians, HVP/JVP/VJP, divergence and Laplacian; automatic differentiation as exact chain rule on DAGs; implicit differentiation, reparameterization and pullbacks; softmax, log-sum-exp and matrix-function identities.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Forward-mode tangent rules for multiplication and logistic sigmoid” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking” and run the checks: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Automatic Differentiation Theory: Computation Graphs, Forward and Reverse Mode, Complexity and Gradient Checking”: Reverse-mode AD computes the gradient of a scalar objective in one pass, not the full Jacobian of a vector-valued function unless one seeds each output separately. Do not confuse AD with symbolic differentiation: AD differentiates the executed code path, including floating-point operations and non-elementary composites, and its result can differ from a formal derivative at non-differentiable points or when the program carries hidden operations such as clipping, sorting or rounding. Remember to detach or stop gradients at places where the mathematical definition treats a variable as a constant, and do not use finite differences with an excessively small step: roundoff dominates as $\\varepsilon\\to0$, and one-sided differences only have $O(\\varepsilon)$ truncation error.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Matrix Calculus & Automatic Differentiation Theory to “Forward-mode tangent rules for multiplication and logistic sigmoid”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L12.5": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Matrix calculus is the grammar of backpropagation: differentials and Fréchet derivatives encode local linearization, layout conventions determine transpose factors, and forward/reverse modes are two ways to contract the same computation graph. Trace and Frobenius methods make matrix derivatives systematic rather than guesswork. For “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”, anchor every manipulation in the display labelled “Implicit first and second derivatives for F(x,y)=0”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Apply the implicit function theorem to differentiate solutions of equations and optimization problems. Compute inverse-function and reparameterization Jacobians and determinants. Use pullback and pushforward formulas to transform gradients, differential forms and probability densities.",
                    "A compact orientation is this: You can differentiate implicitly defined functions and optimization solutions, derive inverse and reparameterization Jacobians, compute pullbacks of functions and covectors, and transform integrals and probability densities correctly with change-of-variables formulas. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Derive every gradient with differentials first, then convert to the stated layout and verify shapes. Check a formula on a scalar, diagonal or symmetric test case, and compare with a finite difference or an autodiff implementation; this catches transpose and normalization errors immediately. The danger with “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Implicit derivatives and differentiating through optimization”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”, labelled “Implicit first and second derivatives for F(x,y)=0”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Implicit first and second derivatives for F(x,y)=0”.",
                "steps": [
                    "Formal anchor: Let $F(x,y)=0$ define $y=g(x)$ near $(x_0,y_0)$ with $\\partial_yF$ invertible. Then $Dg(x_0)=-(\\partial_yF)^{-1}\\partial_xF$ evaluated at $(x_0,y_0)$. For a $C^1$ map $f:U\\subseteq\\mathbb{R}^n\\to V\\subseteq\\mathbb{R}^n$ and $C^1$ injective on $U$ with invertible $Df$, the pushforward of a density $p_X$ on $U$ is the density $p_Y$ on $f(U)$ satisfying $\\int_{f(U)}h(y)p_Y(y)dy=\\int_U h(f(x))p_X(x)dx$ for all test functions $h$, namely $p_Y(y)=p_X(f^{-1}(y))|\\det Df(f^{-1}(y))|^{-1}$. The pullback of a covector $\\alpha$ at $y=f(x)$ is $f^*\\alpha=\\alpha\\,Df(x)=Df(x)^T\\alpha$ in column-vector notation.",
                    "Type the objects in “Implicit first and second derivatives for F(x,y)=0” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Apply the implicit function theorem to differentiate solutions of equations and optimization problems.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians” and verify Analytic gradient uses product and power/chain rules correctly."
                ],
                "result": "A complete answer identifies all objects in “Implicit first and second derivatives for F(x,y)=0”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, differentiating implicitly defined functions and optimization solutions, inverse and reparameterization Jacobians, pullbacks of functions and covectors, and change-of-variables formulas for densities and integrals determines how pipelines behave at scale. You can differentiate implicitly defined functions and optimization solutions, derive inverse and reparameterization Jacobians, compute pullbacks of functions and covectors, and transform integrals and probability densities correctly with change-of-variables formulas.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Implicit first and second derivatives for F(x,y)=0”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Implicit first and second derivatives for F(x,y)=0”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, differentiating implicitly defined functions and optimization solutions, inverse and reparameterization Jacobians, pullbacks of functions and covectors, and change-of-variables formulas for densities and integrals determines how pipelines behave at scale. You can differentiate implicitly defined functions and optimization solutions, derive inverse and reparameterization Jacobians, compute pullbacks of functions and covectors, and transform integrals and probability densities correctly with change-of-variables formulas.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Implicit first and second derivatives for F(x,y)=0”. The lesson's worked example “Implicit derivatives and differentiating through optimization” provides the canonical calculation: (a) $F(1,1)=1+1-2=0$, so $g(1)=1$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”: The implicit function theorem requires the partial Jacobian in the solved variable to be invertible at the point; if $\\partial_yF$ is singular, a solution may still exist but need not be differentiable (for example $y^2=x$ at the origin gives two branches with vertical tangent). The formula $Dg=-(\\partial_yF)^{-1}\\partial_xF$ requires multiplying on the correct side because matrices do not commute. In change-of-variables formulas, do not forget the absolute value of the determinant, and do not apply the simple single-preimage formula to non-injective maps; when $f$ is not one-to-one, densities require summing $p_X(x)/|\\det Df(x)|$ over all preimages $x\\in f^{-1}(y)$. Finally, the inverse function theorem is local: a map can have invertible derivative everywhere and still fail to be globally injective (for example $x\\mapsto e^x(\\cos y,\\sin y)$ on a strip wider than $2\\pi$). Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians” to compute the diagnostic; check that Analytic gradient uses product and power/chain rules correctly. Also verify: Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                ],
                "result": "The worked diagnostic connects “Implicit first and second derivatives for F(x,y)=0” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Implicit first and second derivatives for F(x,y)=0” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”: The implicit function theorem requires the partial Jacobian in the solved variable to be invertible at the point; if $\\partial_yF$ is singular, a solution may still exist but need not be differentiable (for example $y^2=x$ at the origin gives two branches with vertical tangent). The formula $Dg=-(\\partial_yF)^{-1}\\partial_xF$ requires multiplying on the correct side because matrices do not commute. In change-of-variables formulas, do not forget the absolute value of the determinant, and do not apply the simple single-preimage formula to non-injective maps; when $f$ is not one-to-one, densities require summing $p_X(x)/|\\det Df(x)|$ over all preimages $x\\in f^{-1}(y)$. Finally, the inverse function theorem is local: a map can have invertible derivative everywhere and still fail to be globally injective (for example $x\\mapsto e^x(\\cos y,\\sin y)$ on a strip wider than $2\\pi$).",
            "Skipping the type, domain or quantifier audit for “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”: Analytic gradient uses product and power/chain rules correctly."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Implicit first and second derivatives for F(x,y)=0”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Implicit first and second derivatives for F(x,y)=0” asserts in “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: Let $F(x,y)=0$ define $y=g(x)$ near $(x_0,y_0)$ with $\\partial_yF$ invertible. Then $Dg(x_0)=-(\\partial_yF)^{-1}\\partial_xF$ evaluated at $(x_0,y_0)$. For a $C^1$ map $f:U\\subseteq\\mathbb{R}^n\\to V\\subseteq\\mathbb{R}^n$ and $C^1$ injective on $U$ with invertible $Df$, the pushforward of a density $p_X$ on $U$ is the density $p_Y$ on $f(U)$ satisfying $\\int_{f(U)}h(y)p_Y(y)dy=\\int_U h(f(x))p_X(x)dx$ for all test functions $h$, namely $p_Y(y)=p_X(f^{-1}(y))|\\det Df(f^{-1}(y))|^{-1}$. The pullback of a covector $\\alpha$ at $y=f(x)$ is $f^*\\alpha=\\alpha\\,Df(x)=Df(x)^T\\alpha$ in column-vector notation.",
                                "Read the display “Implicit first and second derivatives for F(x,y)=0” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Apply the implicit function theorem to differentiate solutions of equations and optimization problems. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Implicit first and second derivatives for F(x,y)=0” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Implicit first and second derivatives for F(x,y)=0” in “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Implicit first and second derivatives for F(x,y)=0”. Use the first objective as a checklist: Apply the implicit function theorem to differentiate solutions of equations and optimization problems.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”: The implicit function theorem requires the partial Jacobian in the solved variable to be invertible at the point; if $\\partial_yF$ is singular, a solution may still exist but need not be differentiable (for example $y^2=x$ at the origin gives two branches with vertical tangent). The formula $Dg=-(\\partial_yF)^{-1}\\partial_xF$ requires multiplying on the correct side because matrices do not commute. In change-of-variables formulas, do not forget the absolute value of the determinant, and do not apply the simple single-preimage formula to non-injective maps; when $f$ is not one-to-one, densities require summing $p_X(x)/|\\det Df(x)|$ over all preimages $x\\in f^{-1}(y)$. Finally, the inverse function theorem is local: a map can have invertible derivative everywhere and still fail to be globally injective (for example $x\\mapsto e^x(\\cos y,\\sin y)$ on a strip wider than $2\\pi$).",
                                "Repair the argument by restoring the missing hypothesis before applying “Implicit first and second derivatives for F(x,y)=0”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Implicit first and second derivatives for F(x,y)=0” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians” is not a single formula but a chain of precise implications: Apply the implicit function theorem to differentiate solutions of equations and optimization problems.",
                                "Compute inverse-function and reparameterization Jacobians and determinants.",
                                "You can differentiate implicitly defined functions and optimization solutions, derive inverse and reparameterization Jacobians, compute pullbacks of functions and covectors, and transform integrals and probability densities correctly with change-of-variables formulas.",
                                "Package the derivation as the display “Implicit first and second derivatives for F(x,y)=0”, then verify that the final step matches the formal anchor: Let $F(x,y)=0$ define $y=g(x)$ near $(x_0,y_0)$ with $\\partial_yF$ invertible. Then $Dg(x_0)=-(\\partial_yF)^{-1}\\partial_xF$ evaluated at $(x_0,y_0)$. For a $C^1$ map $f:U\\subseteq\\mathbb{R}^n\\to V\\subseteq\\mathbb{R}^n$ and $C^1$ injective on $U$ with invertible $Df$, the pushforward of a density $p_X$ on $U$ is the density $p_Y$ on $f(U)$ satisfying $\\int_{f(U)}h(y)p_Y(y)dy=\\int_U h(f(x))p_X(x)dx$ for all test functions $h$, namely $p_Y(y)=p_X(f^{-1}(y))|\\det Df(f^{-1}(y))|^{-1}$. The pullback of a covector $\\alpha$ at $y=f(x)$ is $f^*\\alpha=\\alpha\\,Df(x)=Df(x)^T\\alpha$ in column-vector notation."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Implicit first and second derivatives for F(x,y)=0” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Implicit derivatives and differentiating through optimization” is correct by matching each of its transitions to “Implicit first and second derivatives for F(x,y)=0”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Implicit derivatives and differentiating through optimization” obtains: At $(1,1)$: $F_{xx}=2y=2$, $F_{xy}=2x=2$, $F_{yy}=6y=6$, $y'=0$, $F_y=4$, so $g''(1)=-(2+0+0)/4=-1/2$.",
                                "Each transition must respect the types and hypotheses in “Implicit first and second derivatives for F(x,y)=0”. The subtle failure to test is: Watch the hidden hypothesis in “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”: The implicit function theorem requires the partial Jacobian in the solved variable to be invertible at the point; if $\\partial_yF$ is singular, a solution may still exist but need not be differentiable (for example $y^2=x$ at the origin gives two branches with vertical tangent). The formula $Dg=-(\\partial_yF)^{-1}\\partial_xF$ requires multiplying on the correct side because matrices do not commute. In change-of-variables formulas, do not forget the absolute value of the determinant, and do not apply the simple single-preimage formula to non-injective maps; when $f$ is not one-to-one, densities require summing $p_X(x)/|\\det Df(x)|$ over all preimages $x\\in f^{-1}(y)$. Finally, the inverse function theorem is local: a map can have invertible derivative everywhere and still fail to be globally injective (for example $x\\mapsto e^x(\\cos y,\\sin y)$ on a strip wider than $2\\pi$).",
                                "Implement or outline the diagnostic in “Coding lab: Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”. Verify Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                            ],
                            "result": "The audit matches every transition of “Implicit derivatives and differentiating through optimization” to “Implicit first and second derivatives for F(x,y)=0”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”: The implicit function theorem requires the partial Jacobian in the solved variable to be invertible at the point; if $\\partial_yF$ is singular, a solution may still exist but need not be differentiable (for example $y^2=x$ at the origin gives two branches with vertical tangent). The formula $Dg=-(\\partial_yF)^{-1}\\partial_xF$ requires multiplying on the correct side because matrices do not commute. In change-of-variables formulas, do not forget the absolute value of the determinant, and do not apply the simple single-preimage formula to non-injective maps; when $f$ is not one-to-one, densities require summing $p_X(x)/|\\det Df(x)|$ over all preimages $x\\in f^{-1}(y)$. Finally, the inverse function theorem is local: a map can have invertible derivative everywhere and still fail to be globally injective (for example $x\\mapsto e^x(\\cos y,\\sin y)$ on a strip wider than $2\\pi$).",
                                "Construct a concrete object that keeps every remaining hypothesis of “Implicit first and second derivatives for F(x,y)=0” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Implicit first and second derivatives for F(x,y)=0” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Implicit first and second derivatives for F(x,y)=0”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Implicit derivatives and differentiating through optimization” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Implicit derivatives and differentiating through optimization”, whose outcome is: At $(1,1)$: $F_{xx}=2y=2$, $F_{xy}=2x=2$, $F_{yy}=6y=6$, $y'=0$, $F_y=4$, so $g''(1)=-(2+0+0)/4=-1/2$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Implicit first and second derivatives for F(x,y)=0”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Analytic gradient uses product and power/chain rules correctly."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Implicit first and second derivatives for F(x,y)=0”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians” into a concrete modelling task. The lesson's connection is: “In modern machine learning, differentiating implicitly defined functions and optimization solutions, inverse and reparameterization Jacobians, pullbacks of functions and covectors, and change-of-variables formulas for densities and integrals determines how pipelines behave at scale. You can differentiate implicitly defined functions and optimization solutions, derive inverse and reparameterization Jacobians, compute pullbacks of functions and covectors, and transform integrals and probability densities correctly with change-of-variables formulas.” Specify the data or distribution, the quantity computed using “Implicit first and second derivatives for F(x,y)=0”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, differentiating implicitly defined functions and optimization solutions, inverse and reparameterization Jacobians, pullbacks of functions and covectors, and change-of-variables formulas for densities and integrals determines how pipelines behave at scale. You can differentiate implicitly defined functions and optimization solutions, derive inverse and reparameterization Jacobians, compute pullbacks of functions and covectors, and transform integrals and probability densities correctly with change-of-variables formulas.",
                                "Map every component of the model to an object in “Implicit first and second derivatives for F(x,y)=0”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”. Validate it with: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”: The implicit function theorem requires the partial Jacobian in the solved variable to be invertible at the point; if $\\partial_yF$ is singular, a solution may still exist but need not be differentiable (for example $y^2=x$ at the origin gives two branches with vertical tangent). The formula $Dg=-(\\partial_yF)^{-1}\\partial_xF$ requires multiplying on the correct side because matrices do not commute. In change-of-variables formulas, do not forget the absolute value of the determinant, and do not apply the simple single-preimage formula to non-injective maps; when $f$ is not one-to-one, densities require summing $p_X(x)/|\\det Df(x)|$ over all preimages $x\\in f^{-1}(y)$. Finally, the inverse function theorem is local: a map can have invertible derivative everywhere and still fail to be globally injective (for example $x\\mapsto e^x(\\cos y,\\sin y)$ on a strip wider than $2\\pi$).”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Implicit first and second derivatives for F(x,y)=0”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”. Choose one prerequisite idea from Matrix Calculus & Automatic Differentiation Theory, combine it explicitly with “Implicit first and second derivatives for F(x,y)=0”, implement or outline “Coding lab: Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Fréchet derivatives, layouts, differentials and trace/Frobenius methods; gradients and Jacobians of linear, quadratic, norm, determinant, inverse and spectral functions; Hessians, HVP/JVP/VJP, divergence and Laplacian; automatic differentiation as exact chain rule on DAGs; implicit differentiation, reparameterization and pullbacks; softmax, log-sum-exp and matrix-function identities.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Implicit first and second derivatives for F(x,y)=0” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians” and run the checks: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Implicit Differentiation, Reparameterization, Pullback Formulas and Change-of-Variables Jacobians”: The implicit function theorem requires the partial Jacobian in the solved variable to be invertible at the point; if $\\partial_yF$ is singular, a solution may still exist but need not be differentiable (for example $y^2=x$ at the origin gives two branches with vertical tangent). The formula $Dg=-(\\partial_yF)^{-1}\\partial_xF$ requires multiplying on the correct side because matrices do not commute. In change-of-variables formulas, do not forget the absolute value of the determinant, and do not apply the simple single-preimage formula to non-injective maps; when $f$ is not one-to-one, densities require summing $p_X(x)/|\\det Df(x)|$ over all preimages $x\\in f^{-1}(y)$. Finally, the inverse function theorem is local: a map can have invertible derivative everywhere and still fail to be globally injective (for example $x\\mapsto e^x(\\cos y,\\sin y)$ on a strip wider than $2\\pi$).) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Matrix Calculus & Automatic Differentiation Theory to “Implicit first and second derivatives for F(x,y)=0”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L12.6": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Matrix calculus is the grammar of backpropagation: differentials and Fréchet derivatives encode local linearization, layout conventions determine transpose factors, and forward/reverse modes are two ways to contract the same computation graph. Trace and Frobenius methods make matrix derivatives systematic rather than guesswork. For “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”, anchor every manipulation in the display labelled “Log-softmax and KL divergence”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Derive the Jacobian and Hessian of softmax and log-sum-exp and the gradient of softmax cross-entropy and KL divergence. Apply matrix-function differential identities and divided differences for spectral functions. Use the matrix determinant lemma and push-through identities in structured derivations.",
                    "A compact orientation is this: You can derive and use the central structured derivative formulas: softmax and log-sum-exp gradients and Hessians, cross-entropy and KL gradients, inverse/log-det/power differentials, spectral Fréchet derivatives via divided differences, and determinant/inverse update identities. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Derive every gradient with differentials first, then convert to the stated layout and verify shapes. Check a formula on a scalar, diagonal or symmetric test case, and compare with a finite difference or an autodiff implementation; this catches transpose and normalization errors immediately. The danger with “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Softmax, log-sum-exp and cross-entropy derivatives”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”, labelled “Log-softmax and KL divergence”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Log-softmax and KL divergence”.",
                "steps": [
                    "Formal anchor: For $x\\in\\mathbb{R}^n$, $\\operatorname{softmax}(x)_i=e^{x_i}/\\sum_{k=1}^n e^{x_k}$ and $\\operatorname{LSE}(x)=\\log\\sum_{i=1}^n e^{x_i}$. For a probability target $y$ and logits $x$, the softmax cross-entropy is $L_{ce}(x)=-\\sum_i y_i\\log\\operatorname{softmax}(x)_i$ and its gradient is $\\operatorname{softmax}(x)-y$. For a smooth scalar function $\\varphi$ on the spectrum of a symmetric matrix $A$, the Fréchet derivative $D\\varphi(A)[H]$ is the derivative at $t=0$ of $\\varphi(A+tH)$, and satisfies $D\\varphi(A)[H]=Q\\big(\\varphi^{[1]}(\\lambda_i,\\lambda_j)\\odot(Q^THQ)\\big)Q^T$ in an eigenbasis $A=Q\\operatorname{diag}(\\lambda)Q^T$.",
                    "Type the objects in “Log-softmax and KL divergence” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Derive the Jacobian and Hessian of softmax and log-sum-exp and the gradient of softmax cross-entropy and KL divergence.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations” and verify Analytic gradient uses product and power/chain rules correctly."
                ],
                "result": "A complete answer identifies all objects in “Log-softmax and KL divergence”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, closed-form Jacobians and Hessians of softmax, log-sum-exp, cross-entropy and KL divergence; temperature scaling; Fréchet derivatives of matrix inverse, determinant, powers, matrix exponential and square root via divided differences determines how pipelines behave at scale. You can derive and use the central structured derivative formulas: softmax and log-sum-exp gradients and Hessians, cross-entropy and KL gradients, inverse/log-det/power differentials, spectral Fréchet derivatives via divided differences, and determinant/inverse update identities.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Log-softmax and KL divergence”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Log-softmax and KL divergence”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, closed-form Jacobians and Hessians of softmax, log-sum-exp, cross-entropy and KL divergence; temperature scaling; Fréchet derivatives of matrix inverse, determinant, powers, matrix exponential and square root via divided differences determines how pipelines behave at scale. You can derive and use the central structured derivative formulas: softmax and log-sum-exp gradients and Hessians, cross-entropy and KL gradients, inverse/log-det/power differentials, spectral Fréchet derivatives via divided differences, and determinant/inverse update identities.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Log-softmax and KL divergence”. The lesson's worked example “Softmax, log-sum-exp and cross-entropy derivatives” provides the canonical calculation: (a) At $x=(1,2,3)$, $m=3$, $x-m=(-2,-1,0)$, and $p=\\frac{1}{e^{-2}+e^{-1}+1}(e^{-2},e^{-1},1)\\approx(0.0900,0.2447,0.6652)$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”: The softmax Jacobian is symmetric and has rank $n-1$ in the interior, so it is singular; its kernel is the all-ones direction reflecting shift invariance, and Newton-type methods or Hessian-based optimizers must account for this null direction. When computing cross-entropy, combine log-softmax stably and avoid forming $\\log p_i$ separately from $p_i$, which underflows; the derivative formula $p-y$ assumes the target satisfies $\\sum_i y_i=1$, otherwise it is $(\\sum_i y_i)p-y$. For matrix functions, the identity $d(A^m)=\\sum A^k(dA)A^{m-1-k}$ requires keeping the order of factors; only under a trace can one collapse the sum to $m\\operatorname{tr}(A^{m-1}dA)$. The divided-difference formula requires a diagonalizable matrix and a smooth function on its spectrum; non-diagonalizable Jordan blocks require additional derivative terms, and the naive formula $\\varphi(A)$ componentwise in the original basis is wrong unless $A$ is already diagonal. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations” to compute the diagnostic; check that Analytic gradient uses product and power/chain rules correctly. Also verify: Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                ],
                "result": "The worked diagnostic connects “Log-softmax and KL divergence” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Log-softmax and KL divergence” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”: The softmax Jacobian is symmetric and has rank $n-1$ in the interior, so it is singular; its kernel is the all-ones direction reflecting shift invariance, and Newton-type methods or Hessian-based optimizers must account for this null direction. When computing cross-entropy, combine log-softmax stably and avoid forming $\\log p_i$ separately from $p_i$, which underflows; the derivative formula $p-y$ assumes the target satisfies $\\sum_i y_i=1$, otherwise it is $(\\sum_i y_i)p-y$. For matrix functions, the identity $d(A^m)=\\sum A^k(dA)A^{m-1-k}$ requires keeping the order of factors; only under a trace can one collapse the sum to $m\\operatorname{tr}(A^{m-1}dA)$. The divided-difference formula requires a diagonalizable matrix and a smooth function on its spectrum; non-diagonalizable Jordan blocks require additional derivative terms, and the naive formula $\\varphi(A)$ componentwise in the original basis is wrong unless $A$ is already diagonal.",
            "Skipping the type, domain or quantifier audit for “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”: Analytic gradient uses product and power/chain rules correctly."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Log-softmax and KL divergence”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Log-softmax and KL divergence” asserts in “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For $x\\in\\mathbb{R}^n$, $\\operatorname{softmax}(x)_i=e^{x_i}/\\sum_{k=1}^n e^{x_k}$ and $\\operatorname{LSE}(x)=\\log\\sum_{i=1}^n e^{x_i}$. For a probability target $y$ and logits $x$, the softmax cross-entropy is $L_{ce}(x)=-\\sum_i y_i\\log\\operatorname{softmax}(x)_i$ and its gradient is $\\operatorname{softmax}(x)-y$. For a smooth scalar function $\\varphi$ on the spectrum of a symmetric matrix $A$, the Fréchet derivative $D\\varphi(A)[H]$ is the derivative at $t=0$ of $\\varphi(A+tH)$, and satisfies $D\\varphi(A)[H]=Q\\big(\\varphi^{[1]}(\\lambda_i,\\lambda_j)\\odot(Q^THQ)\\big)Q^T$ in an eigenbasis $A=Q\\operatorname{diag}(\\lambda)Q^T$.",
                                "Read the display “Log-softmax and KL divergence” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Derive the Jacobian and Hessian of softmax and log-sum-exp and the gradient of softmax cross-entropy and KL divergence. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Log-softmax and KL divergence” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Log-softmax and KL divergence” in “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Log-softmax and KL divergence”. Use the first objective as a checklist: Derive the Jacobian and Hessian of softmax and log-sum-exp and the gradient of softmax cross-entropy and KL divergence.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”: The softmax Jacobian is symmetric and has rank $n-1$ in the interior, so it is singular; its kernel is the all-ones direction reflecting shift invariance, and Newton-type methods or Hessian-based optimizers must account for this null direction. When computing cross-entropy, combine log-softmax stably and avoid forming $\\log p_i$ separately from $p_i$, which underflows; the derivative formula $p-y$ assumes the target satisfies $\\sum_i y_i=1$, otherwise it is $(\\sum_i y_i)p-y$. For matrix functions, the identity $d(A^m)=\\sum A^k(dA)A^{m-1-k}$ requires keeping the order of factors; only under a trace can one collapse the sum to $m\\operatorname{tr}(A^{m-1}dA)$. The divided-difference formula requires a diagonalizable matrix and a smooth function on its spectrum; non-diagonalizable Jordan blocks require additional derivative terms, and the naive formula $\\varphi(A)$ componentwise in the original basis is wrong unless $A$ is already diagonal.",
                                "Repair the argument by restoring the missing hypothesis before applying “Log-softmax and KL divergence”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Log-softmax and KL divergence” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations” is not a single formula but a chain of precise implications: Derive the Jacobian and Hessian of softmax and log-sum-exp and the gradient of softmax cross-entropy and KL divergence.",
                                "Apply matrix-function differential identities and divided differences for spectral functions.",
                                "You can derive and use the central structured derivative formulas: softmax and log-sum-exp gradients and Hessians, cross-entropy and KL gradients, inverse/log-det/power differentials, spectral Fréchet derivatives via divided differences, and determinant/inverse update identities.",
                                "Package the derivation as the display “Log-softmax and KL divergence”, then verify that the final step matches the formal anchor: For $x\\in\\mathbb{R}^n$, $\\operatorname{softmax}(x)_i=e^{x_i}/\\sum_{k=1}^n e^{x_k}$ and $\\operatorname{LSE}(x)=\\log\\sum_{i=1}^n e^{x_i}$. For a probability target $y$ and logits $x$, the softmax cross-entropy is $L_{ce}(x)=-\\sum_i y_i\\log\\operatorname{softmax}(x)_i$ and its gradient is $\\operatorname{softmax}(x)-y$. For a smooth scalar function $\\varphi$ on the spectrum of a symmetric matrix $A$, the Fréchet derivative $D\\varphi(A)[H]$ is the derivative at $t=0$ of $\\varphi(A+tH)$, and satisfies $D\\varphi(A)[H]=Q\\big(\\varphi^{[1]}(\\lambda_i,\\lambda_j)\\odot(Q^THQ)\\big)Q^T$ in an eigenbasis $A=Q\\operatorname{diag}(\\lambda)Q^T$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Log-softmax and KL divergence” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Softmax, log-sum-exp and cross-entropy derivatives” is correct by matching each of its transitions to “Log-softmax and KL divergence”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Softmax, log-sum-exp and cross-entropy derivatives” obtains: Then $v^TJ_pv=\\sum_i\\sum_jv_ip_i(\\delta_{ij}-p_j)v_j=\\sum_ip_iv_i^2-\\sum_{i,j}p_ip_jv_iv_j=\\sum_ip_iv_i^2-(\\sum_ip_iv_i)^2=\\operatorname{Var}_p(v)\\ge0$, which is manifestly nonnegative and equals zero iff $v$ is constant on the support of $p$ (so kernel $\\operatorname{span}\\{\\mathbf 1\\}$ when all $p_i>0$).",
                                "Each transition must respect the types and hypotheses in “Log-softmax and KL divergence”. The subtle failure to test is: Watch the hidden hypothesis in “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”: The softmax Jacobian is symmetric and has rank $n-1$ in the interior, so it is singular; its kernel is the all-ones direction reflecting shift invariance, and Newton-type methods or Hessian-based optimizers must account for this null direction. When computing cross-entropy, combine log-softmax stably and avoid forming $\\log p_i$ separately from $p_i$, which underflows; the derivative formula $p-y$ assumes the target satisfies $\\sum_i y_i=1$, otherwise it is $(\\sum_i y_i)p-y$. For matrix functions, the identity $d(A^m)=\\sum A^k(dA)A^{m-1-k}$ requires keeping the order of factors; only under a trace can one collapse the sum to $m\\operatorname{tr}(A^{m-1}dA)$. The divided-difference formula requires a diagonalizable matrix and a smooth function on its spectrum; non-diagonalizable Jordan blocks require additional derivative terms, and the naive formula $\\varphi(A)$ componentwise in the original basis is wrong unless $A$ is already diagonal.",
                                "Implement or outline the diagnostic in “Coding lab: Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”. Verify Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                            ],
                            "result": "The audit matches every transition of “Softmax, log-sum-exp and cross-entropy derivatives” to “Log-softmax and KL divergence”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”: The softmax Jacobian is symmetric and has rank $n-1$ in the interior, so it is singular; its kernel is the all-ones direction reflecting shift invariance, and Newton-type methods or Hessian-based optimizers must account for this null direction. When computing cross-entropy, combine log-softmax stably and avoid forming $\\log p_i$ separately from $p_i$, which underflows; the derivative formula $p-y$ assumes the target satisfies $\\sum_i y_i=1$, otherwise it is $(\\sum_i y_i)p-y$. For matrix functions, the identity $d(A^m)=\\sum A^k(dA)A^{m-1-k}$ requires keeping the order of factors; only under a trace can one collapse the sum to $m\\operatorname{tr}(A^{m-1}dA)$. The divided-difference formula requires a diagonalizable matrix and a smooth function on its spectrum; non-diagonalizable Jordan blocks require additional derivative terms, and the naive formula $\\varphi(A)$ componentwise in the original basis is wrong unless $A$ is already diagonal.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Log-softmax and KL divergence” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Log-softmax and KL divergence” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Log-softmax and KL divergence”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Softmax, log-sum-exp and cross-entropy derivatives” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Softmax, log-sum-exp and cross-entropy derivatives”, whose outcome is: Then $v^TJ_pv=\\sum_i\\sum_jv_ip_i(\\delta_{ij}-p_j)v_j=\\sum_ip_iv_i^2-\\sum_{i,j}p_ip_jv_iv_j=\\sum_ip_iv_i^2-(\\sum_ip_iv_i)^2=\\operatorname{Var}_p(v)\\ge0$, which is manifestly nonnegative and equals zero iff $v$ is constant on the support of $p$ (so kernel $\\operatorname{span}\\{\\mathbf 1\\}$ when all $p_i>0$).",
                                "Perturb a single input or parameter and read the predicted scaling from “Log-softmax and KL divergence”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Analytic gradient uses product and power/chain rules correctly."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Log-softmax and KL divergence”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations” into a concrete modelling task. The lesson's connection is: “In modern machine learning, closed-form Jacobians and Hessians of softmax, log-sum-exp, cross-entropy and KL divergence; temperature scaling; Fréchet derivatives of matrix inverse, determinant, powers, matrix exponential and square root via divided differences determines how pipelines behave at scale. You can derive and use the central structured derivative formulas: softmax and log-sum-exp gradients and Hessians, cross-entropy and KL gradients, inverse/log-det/power differentials, spectral Fréchet derivatives via divided differences, and determinant/inverse update identities.” Specify the data or distribution, the quantity computed using “Log-softmax and KL divergence”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, closed-form Jacobians and Hessians of softmax, log-sum-exp, cross-entropy and KL divergence; temperature scaling; Fréchet derivatives of matrix inverse, determinant, powers, matrix exponential and square root via divided differences determines how pipelines behave at scale. You can derive and use the central structured derivative formulas: softmax and log-sum-exp gradients and Hessians, cross-entropy and KL gradients, inverse/log-det/power differentials, spectral Fréchet derivatives via divided differences, and determinant/inverse update identities.",
                                "Map every component of the model to an object in “Log-softmax and KL divergence”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”. Validate it with: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”: The softmax Jacobian is symmetric and has rank $n-1$ in the interior, so it is singular; its kernel is the all-ones direction reflecting shift invariance, and Newton-type methods or Hessian-based optimizers must account for this null direction. When computing cross-entropy, combine log-softmax stably and avoid forming $\\log p_i$ separately from $p_i$, which underflows; the derivative formula $p-y$ assumes the target satisfies $\\sum_i y_i=1$, otherwise it is $(\\sum_i y_i)p-y$. For matrix functions, the identity $d(A^m)=\\sum A^k(dA)A^{m-1-k}$ requires keeping the order of factors; only under a trace can one collapse the sum to $m\\operatorname{tr}(A^{m-1}dA)$. The divided-difference formula requires a diagonalizable matrix and a smooth function on its spectrum; non-diagonalizable Jordan blocks require additional derivative terms, and the naive formula $\\varphi(A)$ componentwise in the original basis is wrong unless $A$ is already diagonal.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Log-softmax and KL divergence”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”. Choose one prerequisite idea from Matrix Calculus & Automatic Differentiation Theory, combine it explicitly with “Log-softmax and KL divergence”, implement or outline “Coding lab: Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Fréchet derivatives, layouts, differentials and trace/Frobenius methods; gradients and Jacobians of linear, quadratic, norm, determinant, inverse and spectral functions; Hessians, HVP/JVP/VJP, divergence and Laplacian; automatic differentiation as exact chain rule on DAGs; implicit differentiation, reparameterization and pullbacks; softmax, log-sum-exp and matrix-function identities.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Log-softmax and KL divergence” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations” and run the checks: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Structured Derivatives: Softmax, Log-Sum-Exp, Matrix Functions and Identities Used in Derivations”: The softmax Jacobian is symmetric and has rank $n-1$ in the interior, so it is singular; its kernel is the all-ones direction reflecting shift invariance, and Newton-type methods or Hessian-based optimizers must account for this null direction. When computing cross-entropy, combine log-softmax stably and avoid forming $\\log p_i$ separately from $p_i$, which underflows; the derivative formula $p-y$ assumes the target satisfies $\\sum_i y_i=1$, otherwise it is $(\\sum_i y_i)p-y$. For matrix functions, the identity $d(A^m)=\\sum A^k(dA)A^{m-1-k}$ requires keeping the order of factors; only under a trace can one collapse the sum to $m\\operatorname{tr}(A^{m-1}dA)$. The divided-difference formula requires a diagonalizable matrix and a smooth function on its spectrum; non-diagonalizable Jordan blocks require additional derivative terms, and the naive formula $\\varphi(A)$ componentwise in the original basis is wrong unless $A$ is already diagonal.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Matrix Calculus & Automatic Differentiation Theory to “Log-softmax and KL divergence”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "C12": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Matrix calculus is the grammar of backpropagation: differentials and Fréchet derivatives encode local linearization, layout conventions determine transpose factors, and forward/reverse modes are two ways to contract the same computation graph. Trace and Frobenius methods make matrix derivatives systematic rather than guesswork. For “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”, anchor every manipulation in the display labelled “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Derive and evaluate log-determinant, inverse and softmax Jacobians. Implement and hand-trace a tiny reverse-mode AD engine and verify gradients numerically. Derive backpropagation and gradient formulas for multilayer affine networks, layer normalization and attention.",
                    "A compact orientation is this: You can derive and evaluate the core matrix derivative identities, implement and verify reverse-mode automatic differentiation on a computation graph, apply implicit and change-of-variables formulas, and derive backpropagation for affine layers, layer normalization and attention using matrix calculus. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "Derive every gradient with differentials first, then convert to the stated layout and verify shapes. Check a formula on a scalar, diagonal or symmetric test case, and compare with a finite difference or an autodiff implementation; this catches transpose and normalization errors immediately. The danger with “Checkpoint: Matrix Calculus & Automatic Differentiation Theory” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Log-det, inverse, softmax and KL derivatives”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”, labelled “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”.",
                "steps": [
                    "Formal anchor: The central mechanism of “Checkpoint: Matrix Calculus & Automatic Differentiation Theory” is not a single formula but a chain of precise implications: Derive and evaluate log-determinant, inverse and softmax Jacobians.",
                    "Type the objects in “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Derive and evaluate log-determinant, inverse and softmax Jacobians.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Checkpoint: Matrix Calculus & Automatic Differentiation Theory” and verify Analytic gradient uses product and power/chain rules correctly."
                ],
                "result": "A complete answer identifies all objects in “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Checkpoint: Matrix Calculus & Automatic Differentiation Theory”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Checkpoint: Matrix Calculus & Automatic Differentiation Theory” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, mixed review of Fréchet derivatives, determinant/inverse/softmax Jacobians, forward and reverse automatic differentiation, implicit differentiation and change of variables, and applied backpropagation for neural layers determines how pipelines behave at scale. You can derive and evaluate the core matrix derivative identities, implement and verify reverse-mode automatic differentiation on a computation graph, apply implicit and change-of-variables formulas, and derive backpropagation for affine layers, layer normalization and attention using matrix calculus.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, mixed review of Fréchet derivatives, determinant/inverse/softmax Jacobians, forward and reverse automatic differentiation, implicit differentiation and change of variables, and applied backpropagation for neural layers determines how pipelines behave at scale. You can derive and evaluate the core matrix derivative identities, implement and verify reverse-mode automatic differentiation on a computation graph, apply implicit and change-of-variables formulas, and derive backpropagation for affine layers, layer normalization and attention using matrix calculus.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”. The lesson's worked example “Log-det, inverse, softmax and KL derivatives” provides the canonical calculation: (a) $X$ is symmetric positive definite with $\\det X=3$ and $X^{-1}=\\frac13\\begin{pmatrix}2&-1\\\\-1&2\\end{pmatrix}$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”: Do not mix numerator and denominator layout conventions when reading off gradients; always verify shapes and, when in doubt, rewrite $df=\\operatorname{tr}(G^TdX)$ and read off $G$. In reverse-mode AD, forgetting to accumulate adjoints at shared nodes (fan-out) produces missing terms; topological order must be respected. In optimization sensitivity, subtracting the correct inverse Hessian and multiplying on the correct side matters, and the stationary point must be a nondegenerate minimizer for the local formula. In layer-norm and attention backward formulas, remember that softmax/row-normalization couples all entries in a row, so elementwise derivatives are incomplete; always include the mean-subtraction or row-sum correction terms. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Checkpoint: Matrix Calculus & Automatic Differentiation Theory” to compute the diagnostic; check that Analytic gradient uses product and power/chain rules correctly. Also verify: Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                ],
                "result": "The worked diagnostic connects “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”: Do not mix numerator and denominator layout conventions when reading off gradients; always verify shapes and, when in doubt, rewrite $df=\\operatorname{tr}(G^TdX)$ and read off $G$. In reverse-mode AD, forgetting to accumulate adjoints at shared nodes (fan-out) produces missing terms; topological order must be respected. In optimization sensitivity, subtracting the correct inverse Hessian and multiplying on the correct side matters, and the stationary point must be a nondegenerate minimizer for the local formula. In layer-norm and attention backward formulas, remember that softmax/row-normalization couples all entries in a row, so elementwise derivatives are incomplete; always include the mean-subtraction or row-sum correction terms.",
            "Skipping the type, domain or quantifier audit for “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Checkpoint: Matrix Calculus & Automatic Differentiation Theory”: Analytic gradient uses product and power/chain rules correctly."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient” asserts in “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Checkpoint: Matrix Calculus & Automatic Differentiation Theory” is not a single formula but a chain of precise implications: Derive and evaluate log-determinant, inverse and softmax Jacobians.",
                                "Read the display “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Derive and evaluate log-determinant, inverse and softmax Jacobians. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient” in “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”. Use the first objective as a checklist: Derive and evaluate log-determinant, inverse and softmax Jacobians.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”: Do not mix numerator and denominator layout conventions when reading off gradients; always verify shapes and, when in doubt, rewrite $df=\\operatorname{tr}(G^TdX)$ and read off $G$. In reverse-mode AD, forgetting to accumulate adjoints at shared nodes (fan-out) produces missing terms; topological order must be respected. In optimization sensitivity, subtracting the correct inverse Hessian and multiplying on the correct side matters, and the stationary point must be a nondegenerate minimizer for the local formula. In layer-norm and attention backward formulas, remember that softmax/row-normalization couples all entries in a row, so elementwise derivatives are incomplete; always include the mean-subtraction or row-sum correction terms.",
                                "Repair the argument by restoring the missing hypothesis before applying “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Checkpoint: Matrix Calculus & Automatic Differentiation Theory” is not a single formula but a chain of precise implications: Derive and evaluate log-determinant, inverse and softmax Jacobians.",
                                "Implement and hand-trace a tiny reverse-mode AD engine and verify gradients numerically.",
                                "You can derive and evaluate the core matrix derivative identities, implement and verify reverse-mode automatic differentiation on a computation graph, apply implicit and change-of-variables formulas, and derive backpropagation for affine layers, layer normalization and attention using matrix calculus.",
                                "Package the derivation as the display “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”, then verify that the final step matches the formal anchor: The central mechanism of “Checkpoint: Matrix Calculus & Automatic Differentiation Theory” is not a single formula but a chain of precise implications: Derive and evaluate log-determinant, inverse and softmax Jacobians."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Log-det, inverse, softmax and KL derivatives” is correct by matching each of its transitions to “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Log-det, inverse, softmax and KL derivatives” obtains: For the second directional derivative of $\\log\\det X$: $D\\log\\det X[H]=\\operatorname{tr}(X^{-1}H)$, and differentiating again gives $D^2\\log\\det X[H,H]=-\\operatorname{tr}(X^{-1}HX^{-1}H)$.",
                                "Each transition must respect the types and hypotheses in “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”. The subtle failure to test is: Watch the hidden hypothesis in “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”: Do not mix numerator and denominator layout conventions when reading off gradients; always verify shapes and, when in doubt, rewrite $df=\\operatorname{tr}(G^TdX)$ and read off $G$. In reverse-mode AD, forgetting to accumulate adjoints at shared nodes (fan-out) produces missing terms; topological order must be respected. In optimization sensitivity, subtracting the correct inverse Hessian and multiplying on the correct side matters, and the stationary point must be a nondegenerate minimizer for the local formula. In layer-norm and attention backward formulas, remember that softmax/row-normalization couples all entries in a row, so elementwise derivatives are incomplete; always include the mean-subtraction or row-sum correction terms.",
                                "Implement or outline the diagnostic in “Coding lab: Checkpoint: Matrix Calculus & Automatic Differentiation Theory”. Verify Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs."
                            ],
                            "result": "The audit matches every transition of “Log-det, inverse, softmax and KL derivatives” to “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Checkpoint: Matrix Calculus & Automatic Differentiation Theory” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”: Do not mix numerator and denominator layout conventions when reading off gradients; always verify shapes and, when in doubt, rewrite $df=\\operatorname{tr}(G^TdX)$ and read off $G$. In reverse-mode AD, forgetting to accumulate adjoints at shared nodes (fan-out) produces missing terms; topological order must be respected. In optimization sensitivity, subtracting the correct inverse Hessian and multiplying on the correct side matters, and the stationary point must be a nondegenerate minimizer for the local formula. In layer-norm and attention backward formulas, remember that softmax/row-normalization couples all entries in a row, so elementwise derivatives are incomplete; always include the mean-subtraction or row-sum correction terms.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Log-det, inverse, softmax and KL derivatives” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Log-det, inverse, softmax and KL derivatives”, whose outcome is: For the second directional derivative of $\\log\\det X$: $D\\log\\det X[H]=\\operatorname{tr}(X^{-1}H)$, and differentiating again gives $D^2\\log\\det X[H,H]=-\\operatorname{tr}(X^{-1}HX^{-1}H)$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify Analytic gradient uses product and power/chain rules correctly."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Checkpoint: Matrix Calculus & Automatic Differentiation Theory” into a concrete modelling task. The lesson's connection is: “In modern machine learning, mixed review of Fréchet derivatives, determinant/inverse/softmax Jacobians, forward and reverse automatic differentiation, implicit differentiation and change of variables, and applied backpropagation for neural layers determines how pipelines behave at scale. You can derive and evaluate the core matrix derivative identities, implement and verify reverse-mode automatic differentiation on a computation graph, apply implicit and change-of-variables formulas, and derive backpropagation for affine layers, layer normalization and attention using matrix calculus.” Specify the data or distribution, the quantity computed using “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, mixed review of Fréchet derivatives, determinant/inverse/softmax Jacobians, forward and reverse automatic differentiation, implicit differentiation and change of variables, and applied backpropagation for neural layers determines how pipelines behave at scale. You can derive and evaluate the core matrix derivative identities, implement and verify reverse-mode automatic differentiation on a computation graph, apply implicit and change-of-variables formulas, and derive backpropagation for affine layers, layer normalization and attention using matrix calculus.",
                                "Map every component of the model to an object in “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Checkpoint: Matrix Calculus & Automatic Differentiation Theory”. Validate it with: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”: Do not mix numerator and denominator layout conventions when reading off gradients; always verify shapes and, when in doubt, rewrite $df=\\operatorname{tr}(G^TdX)$ and read off $G$. In reverse-mode AD, forgetting to accumulate adjoints at shared nodes (fan-out) produces missing terms; topological order must be respected. In optimization sensitivity, subtracting the correct inverse Hessian and multiplying on the correct side matters, and the stationary point must be a nondegenerate minimizer for the local formula. In layer-norm and attention backward formulas, remember that softmax/row-normalization couples all entries in a row, so elementwise derivatives are incomplete; always include the mean-subtraction or row-sum correction terms.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”. Choose one prerequisite idea from Matrix Calculus & Automatic Differentiation Theory, combine it explicitly with “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”, implement or outline “Coding lab: Checkpoint: Matrix Calculus & Automatic Differentiation Theory”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“Fréchet derivatives, layouts, differentials and trace/Frobenius methods; gradients and Jacobians of linear, quadratic, norm, determinant, inverse and spectral functions; Hessians, HVP/JVP/VJP, divergence and Laplacian; automatic differentiation as exact chain rule on DAGs; implicit differentiation, reparameterization and pullbacks; softmax, log-sum-exp and matrix-function identities.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Checkpoint: Matrix Calculus & Automatic Differentiation Theory” and run the checks: Analytic gradient uses product and power/chain rules correctly; Central finite differences use step 1e-5; Reported error is below 1e-5 at moderate inputs",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Checkpoint: Matrix Calculus & Automatic Differentiation Theory”: Do not mix numerator and denominator layout conventions when reading off gradients; always verify shapes and, when in doubt, rewrite $df=\\operatorname{tr}(G^TdX)$ and read off $G$. In reverse-mode AD, forgetting to accumulate adjoints at shared nodes (fan-out) produces missing terms; topological order must be respected. In optimization sensitivity, subtracting the correct inverse Hessian and multiplying on the correct side matters, and the stationary point must be a nondegenerate minimizer for the local formula. In layer-norm and attention backward formulas, remember that softmax/row-normalization couples all entries in a row, so elementwise derivatives are incomplete; always include the mean-subtraction or row-sum correction terms.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Matrix Calculus & Automatic Differentiation Theory to “Log-det, inverse trace, softmax Jacobian and cross-entropy gradient”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    }
};
