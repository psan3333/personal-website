import type { DepthExpansion } from "@/lib/course/depth";

export const m11Expansion: Record<string, DepthExpansion> = {
    "L11.1": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Differential equations describe continuous-time evolution: flows move points through a state space, linearization governs local stability, Lyapunov functions certify global behavior, and numerical integrators approximate the flow. Modern generative models and optimizers are increasingly written in this language. For “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”, anchor every manipulation in the display labelled “Separable equation”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Solve separable and first-order linear initial value problems explicitly. State and use the Picard–Lindelöf existence and uniqueness theorem. Analyze autonomous first-order equations via equilibria and sign diagrams.",
                    "A compact orientation is this: Separable and linear first-order ODEs are solved by integration and integrating factors; autonomous sign analysis describes qualitative behavior; and Picard–Lindelöf gives local existence and uniqueness under a Lipschitz condition, while global behavior and blow-up require additional analysis. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For an ODE or flow, identify state space, vector field, equilibria and conserved or Lyapunov quantities. Check local stability from eigenvalues before simulating, and compare a numerical step with the exact linear solution; this makes stiffness, blow-up and discretization error visible. The danger with “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Solving first-order initial value problems”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”, labelled “Separable equation”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Separable equation”.",
                "steps": [
                    "Formal anchor: An initial value problem is $y'(t)=f(t,y(t))$, $y(t_0)=y_0$. A function $f$ is Lipschitz in $y$ on a set $D$ if there is $L<\\infty$ with $\\|f(t,y_1)-f(t,y_2)\\|\\le L\\|y_1-y_2\\|$ for all $(t,y_1),(t,y_2)\\in D$; for $C^1$ functions, bounded $\\|\\partial_y f\\|$ implies Lipschitz.",
                    "Type the objects in “Separable equation” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Solve separable and first-order linear initial value problems explicitly.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf” and verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                ],
                "result": "A complete answer identifies all objects in “Separable equation”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, initial value problems, separable and linear first-order equations, integrating factors, autonomous equilibria, and local existence/uniqueness via the Picard–Lindelöf theorem determines how pipelines behave at scale. Separable and linear first-order ODEs are solved by integration and integrating factors; autonomous sign analysis describes qualitative behavior; and Picard–Lindelöf gives local existence and uniqueness under a Lipschitz condition, while global behavior and blow-up require additional analysis.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Separable equation”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Separable equation”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, initial value problems, separable and linear first-order equations, integrating factors, autonomous equilibria, and local existence/uniqueness via the Picard–Lindelöf theorem determines how pipelines behave at scale. Separable and linear first-order ODEs are solved by integration and integrating factors; autonomous sign analysis describes qualitative behavior; and Picard–Lindelöf gives local existence and uniqueness under a Lipschitz condition, while global behavior and blow-up require additional analysis.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Separable equation”. The lesson's worked example “Solving first-order initial value problems” provides the canonical calculation: (a) Separating: $y^{-2}dy=(1+t)dt$, so $-1/y=t+\\frac12t^2+C$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”: Dividing by $h(y)$ can discard constant solutions; check them against the initial condition. Integrating factors must be positive and nonzero on the interval of definition. Picard–Lindelöf is local: solutions may blow up in finite time, so existence on a small interval does not guarantee global existence. A Lipschitz condition is sufficient but not necessary for uniqueness. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf” to compute the diagnostic; check that RK4 combines four slopes with weights 1,2,2,1 over 6. Also verify: Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                ],
                "result": "The worked diagnostic connects “Separable equation” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Separable equation” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”: Dividing by $h(y)$ can discard constant solutions; check them against the initial condition. Integrating factors must be positive and nonzero on the interval of definition. Picard–Lindelöf is local: solutions may blow up in finite time, so existence on a small interval does not guarantee global existence. A Lipschitz condition is sufficient but not necessary for uniqueness.",
            "Skipping the type, domain or quantifier audit for “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”: RK4 combines four slopes with weights 1,2,2,1 over 6."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Separable equation”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Separable equation” asserts in “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: An initial value problem is $y'(t)=f(t,y(t))$, $y(t_0)=y_0$. A function $f$ is Lipschitz in $y$ on a set $D$ if there is $L<\\infty$ with $\\|f(t,y_1)-f(t,y_2)\\|\\le L\\|y_1-y_2\\|$ for all $(t,y_1),(t,y_2)\\in D$; for $C^1$ functions, bounded $\\|\\partial_y f\\|$ implies Lipschitz.",
                                "Read the display “Separable equation” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Solve separable and first-order linear initial value problems explicitly. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Separable equation” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Separable equation” in “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Separable equation”. Use the first objective as a checklist: Solve separable and first-order linear initial value problems explicitly.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”: Dividing by $h(y)$ can discard constant solutions; check them against the initial condition. Integrating factors must be positive and nonzero on the interval of definition. Picard–Lindelöf is local: solutions may blow up in finite time, so existence on a small interval does not guarantee global existence. A Lipschitz condition is sufficient but not necessary for uniqueness.",
                                "Repair the argument by restoring the missing hypothesis before applying “Separable equation”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Separable equation” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf” is not a single formula but a chain of precise implications: Solve separable and first-order linear initial value problems explicitly.",
                                "State and use the Picard–Lindelöf existence and uniqueness theorem.",
                                "Separable and linear first-order ODEs are solved by integration and integrating factors; autonomous sign analysis describes qualitative behavior; and Picard–Lindelöf gives local existence and uniqueness under a Lipschitz condition, while global behavior and blow-up require additional analysis.",
                                "Package the derivation as the display “Separable equation”, then verify that the final step matches the formal anchor: An initial value problem is $y'(t)=f(t,y(t))$, $y(t_0)=y_0$. A function $f$ is Lipschitz in $y$ on a set $D$ if there is $L<\\infty$ with $\\|f(t,y_1)-f(t,y_2)\\|\\le L\\|y_1-y_2\\|$ for all $(t,y_1),(t,y_2)\\in D$; for $C^1$ functions, bounded $\\|\\partial_y f\\|$ implies Lipschitz."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Separable equation” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Solving first-order initial value problems” is correct by matching each of its transitions to “Separable equation”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Solving first-order initial value problems” obtains: (b) $\\mu=e^t$, so $(e^ty)'=e^{3t}$ and $e^ty=\\frac13e^{3t}+C$; $y=\\frac13e^{2t}+Ce^{-t}$.",
                                "Each transition must respect the types and hypotheses in “Separable equation”. The subtle failure to test is: Watch the hidden hypothesis in “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”: Dividing by $h(y)$ can discard constant solutions; check them against the initial condition. Integrating factors must be positive and nonzero on the interval of definition. Picard–Lindelöf is local: solutions may blow up in finite time, so existence on a small interval does not guarantee global existence. A Lipschitz condition is sufficient but not necessary for uniqueness.",
                                "Implement or outline the diagnostic in “Coding lab: First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”. Verify RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                            ],
                            "result": "The audit matches every transition of “Solving first-order initial value problems” to “Separable equation”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”: Dividing by $h(y)$ can discard constant solutions; check them against the initial condition. Integrating factors must be positive and nonzero on the interval of definition. Picard–Lindelöf is local: solutions may blow up in finite time, so existence on a small interval does not guarantee global existence. A Lipschitz condition is sufficient but not necessary for uniqueness.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Separable equation” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Separable equation” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Separable equation”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Solving first-order initial value problems” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Solving first-order initial value problems”, whose outcome is: (b) $\\mu=e^t$, so $(e^ty)'=e^{3t}$ and $e^ty=\\frac13e^{3t}+C$; $y=\\frac13e^{2t}+Ce^{-t}$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Separable equation”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Separable equation”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf” into a concrete modelling task. The lesson's connection is: “In modern machine learning, initial value problems, separable and linear first-order equations, integrating factors, autonomous equilibria, and local existence/uniqueness via the Picard–Lindelöf theorem determines how pipelines behave at scale. Separable and linear first-order ODEs are solved by integration and integrating factors; autonomous sign analysis describes qualitative behavior; and Picard–Lindelöf gives local existence and uniqueness under a Lipschitz condition, while global behavior and blow-up require additional analysis.” Specify the data or distribution, the quantity computed using “Separable equation”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, initial value problems, separable and linear first-order equations, integrating factors, autonomous equilibria, and local existence/uniqueness via the Picard–Lindelöf theorem determines how pipelines behave at scale. Separable and linear first-order ODEs are solved by integration and integrating factors; autonomous sign analysis describes qualitative behavior; and Picard–Lindelöf gives local existence and uniqueness under a Lipschitz condition, while global behavior and blow-up require additional analysis.",
                                "Map every component of the model to an object in “Separable equation”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”. Validate it with: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”: Dividing by $h(y)$ can discard constant solutions; check them against the initial condition. Integrating factors must be positive and nonzero on the interval of definition. Picard–Lindelöf is local: solutions may blow up in finite time, so existence on a small interval does not guarantee global existence. A Lipschitz condition is sufficient but not necessary for uniqueness.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Separable equation”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”. Choose one prerequisite idea from Differential Equations & Dynamical Systems, combine it explicitly with “Separable equation”, implement or outline “Coding lab: First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“First-order ODEs and Picard–Lindelöf; linear systems, matrix exponential, stability and linearization; nonlinear stability, Lyapunov functions, limit sets and invariant manifolds; flows, pullback/pushforward and continuity equations; numerical ODE methods and stiffness; optimal control, Pontryagin and Hamilton–Jacobi–Bellman previews.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Separable equation” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf” and run the checks: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “First-Order ODEs: Separable Equations, Linear Equations and Picard–Lindelöf”: Dividing by $h(y)$ can discard constant solutions; check them against the initial condition. Integrating factors must be positive and nonzero on the interval of definition. Picard–Lindelöf is local: solutions may blow up in finite time, so existence on a small interval does not guarantee global existence. A Lipschitz condition is sufficient but not necessary for uniqueness.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Differential Equations & Dynamical Systems to “Separable equation”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L11.2": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Differential equations describe continuous-time evolution: flows move points through a state space, linearization governs local stability, Lyapunov functions certify global behavior, and numerical integrators approximate the flow. Modern generative models and optimizers are increasingly written in this language. For “Linear Systems, Matrix Exponential, Stability and Linearization”, anchor every manipulation in the display labelled “Matrix exponential solution”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Solve linear systems using the matrix exponential and eigenvalues. Classify fixed points of planar linear systems and sketch phase portraits. Linearize nonlinear systems and determine local stability from the Jacobian spectrum.",
                    "A compact orientation is this: Linear systems are solved by the matrix exponential and classified by eigenvalues; nonlinear systems near a hyperbolic fixed point inherit the local stability and phase-portrait type of their Jacobian linearization. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For an ODE or flow, identify state space, vector field, equilibria and conserved or Lyapunov quantities. Check local stability from eigenvalues before simulating, and compare a numerical step with the exact linear solution; this makes stiffness, blow-up and discretization error visible. The danger with “Linear Systems, Matrix Exponential, Stability and Linearization” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Matrix exponential and phase portraits”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Linear Systems, Matrix Exponential, Stability and Linearization”, labelled “Matrix exponential solution”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Matrix exponential solution”.",
                "steps": [
                    "Formal anchor: A linear ODE system is $x'=Ax$ with $A\\in\\mathbb{R}^{n\\times n}$; its solution with $x(0)=x_0$ is $x(t)=e^{At}x_0$. A fixed point $x^*$ of $x'=f(x)$ is hyperbolic if $Df(x^*)$ has no eigenvalue with zero real part; its linearization is $\\xi'=Df(x^*)\\xi$.",
                    "Type the objects in “Matrix exponential solution” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Solve linear systems using the matrix exponential and eigenvalues.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Linear Systems, Matrix Exponential, Stability and Linearization” and verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                ],
                "result": "A complete answer identifies all objects in “Matrix exponential solution”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Linear Systems, Matrix Exponential, Stability and Linearization”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Linear Systems, Matrix Exponential, Stability and Linearization” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, linear ODE systems, matrix exponential/fundamental matrices, eigenvalue classification of fixed points, phase portraits, and linearization of nonlinear systems determines how pipelines behave at scale. Linear systems are solved by the matrix exponential and classified by eigenvalues; nonlinear systems near a hyperbolic fixed point inherit the local stability and phase-portrait type of their Jacobian linearization.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Matrix exponential solution”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Matrix exponential solution”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, linear ODE systems, matrix exponential/fundamental matrices, eigenvalue classification of fixed points, phase portraits, and linearization of nonlinear systems determines how pipelines behave at scale. Linear systems are solved by the matrix exponential and classified by eigenvalues; nonlinear systems near a hyperbolic fixed point inherit the local stability and phase-portrait type of their Jacobian linearization.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Matrix exponential solution”. The lesson's worked example “Matrix exponential and phase portraits” provides the canonical calculation: (a) Let $x_2'=2x_2$, so $x_2=c_2e^{2t}$; then $x_1'-x_1=x_2=c_2e^{2t}$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Linear Systems, Matrix Exponential, Stability and Linearization”: Eigenvalues with negative real parts give decay of all solutions only for linear or hyperbolic linearized systems; a non-hyperbolic nonlinear system can have behavior not predicted by linearization. Repeated eigenvalues may not be diagonalizable and then solutions contain $t e^{\\lambda t}$ terms. The matrix exponential satisfies $e^{A+B}=e^Ae^B$ only when $AB=BA$ in general. When sketching phase portraits, eigenvectors determine invariant directions and the sign of real parts determines whether trajectories approach or leave the origin. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Linear Systems, Matrix Exponential, Stability and Linearization” to compute the diagnostic; check that RK4 combines four slopes with weights 1,2,2,1 over 6. Also verify: Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                ],
                "result": "The worked diagnostic connects “Matrix exponential solution” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Matrix exponential solution” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Linear Systems, Matrix Exponential, Stability and Linearization”: Eigenvalues with negative real parts give decay of all solutions only for linear or hyperbolic linearized systems; a non-hyperbolic nonlinear system can have behavior not predicted by linearization. Repeated eigenvalues may not be diagonalizable and then solutions contain $t e^{\\lambda t}$ terms. The matrix exponential satisfies $e^{A+B}=e^Ae^B$ only when $AB=BA$ in general. When sketching phase portraits, eigenvectors determine invariant directions and the sign of real parts determines whether trajectories approach or leave the origin.",
            "Skipping the type, domain or quantifier audit for “Linear Systems, Matrix Exponential, Stability and Linearization”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Linear Systems, Matrix Exponential, Stability and Linearization”: RK4 combines four slopes with weights 1,2,2,1 over 6."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Linear Systems, Matrix Exponential, Stability and Linearization”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Matrix exponential solution”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Matrix exponential solution” asserts in “Linear Systems, Matrix Exponential, Stability and Linearization”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: A linear ODE system is $x'=Ax$ with $A\\in\\mathbb{R}^{n\\times n}$; its solution with $x(0)=x_0$ is $x(t)=e^{At}x_0$. A fixed point $x^*$ of $x'=f(x)$ is hyperbolic if $Df(x^*)$ has no eigenvalue with zero real part; its linearization is $\\xi'=Df(x^*)\\xi$.",
                                "Read the display “Matrix exponential solution” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Solve linear systems using the matrix exponential and eigenvalues. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Matrix exponential solution” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Matrix exponential solution” in “Linear Systems, Matrix Exponential, Stability and Linearization”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Matrix exponential solution”. Use the first objective as a checklist: Solve linear systems using the matrix exponential and eigenvalues.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Linear Systems, Matrix Exponential, Stability and Linearization”: Eigenvalues with negative real parts give decay of all solutions only for linear or hyperbolic linearized systems; a non-hyperbolic nonlinear system can have behavior not predicted by linearization. Repeated eigenvalues may not be diagonalizable and then solutions contain $t e^{\\lambda t}$ terms. The matrix exponential satisfies $e^{A+B}=e^Ae^B$ only when $AB=BA$ in general. When sketching phase portraits, eigenvectors determine invariant directions and the sign of real parts determines whether trajectories approach or leave the origin.",
                                "Repair the argument by restoring the missing hypothesis before applying “Matrix exponential solution”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Matrix exponential solution” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Linear Systems, Matrix Exponential, Stability and Linearization” is not a single formula but a chain of precise implications: Solve linear systems using the matrix exponential and eigenvalues.",
                                "Classify fixed points of planar linear systems and sketch phase portraits.",
                                "Linear systems are solved by the matrix exponential and classified by eigenvalues; nonlinear systems near a hyperbolic fixed point inherit the local stability and phase-portrait type of their Jacobian linearization.",
                                "Package the derivation as the display “Matrix exponential solution”, then verify that the final step matches the formal anchor: A linear ODE system is $x'=Ax$ with $A\\in\\mathbb{R}^{n\\times n}$; its solution with $x(0)=x_0$ is $x(t)=e^{At}x_0$. A fixed point $x^*$ of $x'=f(x)$ is hyperbolic if $Df(x^*)$ has no eigenvalue with zero real part; its linearization is $\\xi'=Df(x^*)\\xi$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Matrix exponential solution” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Matrix exponential and phase portraits” is correct by matching each of its transitions to “Matrix exponential solution”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Matrix exponential and phase portraits” obtains: (b) The eigenvalues of $\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$ are $\\pm1$, so the origin is a hyperbolic saddle (unstable).",
                                "Each transition must respect the types and hypotheses in “Matrix exponential solution”. The subtle failure to test is: Watch the hidden hypothesis in “Linear Systems, Matrix Exponential, Stability and Linearization”: Eigenvalues with negative real parts give decay of all solutions only for linear or hyperbolic linearized systems; a non-hyperbolic nonlinear system can have behavior not predicted by linearization. Repeated eigenvalues may not be diagonalizable and then solutions contain $t e^{\\lambda t}$ terms. The matrix exponential satisfies $e^{A+B}=e^Ae^B$ only when $AB=BA$ in general. When sketching phase portraits, eigenvectors determine invariant directions and the sign of real parts determines whether trajectories approach or leave the origin.",
                                "Implement or outline the diagnostic in “Coding lab: Linear Systems, Matrix Exponential, Stability and Linearization”. Verify RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                            ],
                            "result": "The audit matches every transition of “Matrix exponential and phase portraits” to “Matrix exponential solution”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Linear Systems, Matrix Exponential, Stability and Linearization” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Linear Systems, Matrix Exponential, Stability and Linearization”: Eigenvalues with negative real parts give decay of all solutions only for linear or hyperbolic linearized systems; a non-hyperbolic nonlinear system can have behavior not predicted by linearization. Repeated eigenvalues may not be diagonalizable and then solutions contain $t e^{\\lambda t}$ terms. The matrix exponential satisfies $e^{A+B}=e^Ae^B$ only when $AB=BA$ in general. When sketching phase portraits, eigenvectors determine invariant directions and the sign of real parts determines whether trajectories approach or leave the origin.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Matrix exponential solution” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Matrix exponential solution” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Matrix exponential solution”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Matrix exponential and phase portraits” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Matrix exponential and phase portraits”, whose outcome is: (b) The eigenvalues of $\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$ are $\\pm1$, so the origin is a hyperbolic saddle (unstable).",
                                "Perturb a single input or parameter and read the predicted scaling from “Matrix exponential solution”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Matrix exponential solution”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Linear Systems, Matrix Exponential, Stability and Linearization” into a concrete modelling task. The lesson's connection is: “In modern machine learning, linear ODE systems, matrix exponential/fundamental matrices, eigenvalue classification of fixed points, phase portraits, and linearization of nonlinear systems determines how pipelines behave at scale. Linear systems are solved by the matrix exponential and classified by eigenvalues; nonlinear systems near a hyperbolic fixed point inherit the local stability and phase-portrait type of their Jacobian linearization.” Specify the data or distribution, the quantity computed using “Matrix exponential solution”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, linear ODE systems, matrix exponential/fundamental matrices, eigenvalue classification of fixed points, phase portraits, and linearization of nonlinear systems determines how pipelines behave at scale. Linear systems are solved by the matrix exponential and classified by eigenvalues; nonlinear systems near a hyperbolic fixed point inherit the local stability and phase-portrait type of their Jacobian linearization.",
                                "Map every component of the model to an object in “Matrix exponential solution”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Linear Systems, Matrix Exponential, Stability and Linearization”. Validate it with: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Linear Systems, Matrix Exponential, Stability and Linearization”: Eigenvalues with negative real parts give decay of all solutions only for linear or hyperbolic linearized systems; a non-hyperbolic nonlinear system can have behavior not predicted by linearization. Repeated eigenvalues may not be diagonalizable and then solutions contain $t e^{\\lambda t}$ terms. The matrix exponential satisfies $e^{A+B}=e^Ae^B$ only when $AB=BA$ in general. When sketching phase portraits, eigenvectors determine invariant directions and the sign of real parts determines whether trajectories approach or leave the origin.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Matrix exponential solution”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Linear Systems, Matrix Exponential, Stability and Linearization”. Choose one prerequisite idea from Differential Equations & Dynamical Systems, combine it explicitly with “Matrix exponential solution”, implement or outline “Coding lab: Linear Systems, Matrix Exponential, Stability and Linearization”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“First-order ODEs and Picard–Lindelöf; linear systems, matrix exponential, stability and linearization; nonlinear stability, Lyapunov functions, limit sets and invariant manifolds; flows, pullback/pushforward and continuity equations; numerical ODE methods and stiffness; optimal control, Pontryagin and Hamilton–Jacobi–Bellman previews.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Matrix exponential solution” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Linear Systems, Matrix Exponential, Stability and Linearization” and run the checks: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Linear Systems, Matrix Exponential, Stability and Linearization”: Eigenvalues with negative real parts give decay of all solutions only for linear or hyperbolic linearized systems; a non-hyperbolic nonlinear system can have behavior not predicted by linearization. Repeated eigenvalues may not be diagonalizable and then solutions contain $t e^{\\lambda t}$ terms. The matrix exponential satisfies $e^{A+B}=e^Ae^B$ only when $AB=BA$ in general. When sketching phase portraits, eigenvectors determine invariant directions and the sign of real parts determines whether trajectories approach or leave the origin.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Differential Equations & Dynamical Systems to “Matrix exponential solution”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L11.3": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Differential equations describe continuous-time evolution: flows move points through a state space, linearization governs local stability, Lyapunov functions certify global behavior, and numerical integrators approximate the flow. Modern generative models and optimizers are increasingly written in this language. For “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”, anchor every manipulation in the display labelled “Lyapunov stability certificate”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: State the definitions of Lyapunov and asymptotic stability and prove stability with Lyapunov functions. Describe omega-limit sets, attractors and LaSalle's invariance principle. Use stable, unstable and center manifold ideas to organize nonlinear phase portraits.",
                    "A compact orientation is this: Lyapunov functions and LaSalle's invariance principle certify stability and convergence without explicit solutions; omega-limit sets and attractors organize long-time behavior; and stable/unstable/center manifolds describe the geometry near equilibria, with gradient flows dissipating energy and Hamiltonian flows conserving it. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For an ODE or flow, identify state space, vector field, equilibria and conserved or Lyapunov quantities. Check local stability from eigenvalues before simulating, and compare a numerical step with the exact linear solution; this makes stiffness, blow-up and discretization error visible. The danger with “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Lyapunov functions and stability”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”, labelled “Lyapunov stability certificate”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Lyapunov stability certificate”.",
                "steps": [
                    "Formal anchor: For $x'=f(x)$ with $f(x^*)=0$, $x^*$ is Lyapunov stable if $\\forall\\varepsilon>0\\,\\exists\\delta>0:\\|x(0)-x^*\\|<\\delta\\Rightarrow\\|x(t)-x^*\\|<\\varepsilon\\ \\forall t\\ge0$. A Lyapunov function on a neighborhood $U$ of $x^*$ is $V\\in C^1(U)$ with $V(x^*)=0$, $V(x)>0$ for $x\\in U\\setminus\\{x^*\\}$, and $\\dot V(x)=\\nabla V(x)\\cdot f(x)\\le0$ on $U$; strict negativity away from $x^*$ gives asymptotic stability.",
                    "Type the objects in “Lyapunov stability certificate” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: State the definitions of Lyapunov and asymptotic stability and prove stability with Lyapunov functions.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds” and verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                ],
                "result": "A complete answer identifies all objects in “Lyapunov stability certificate”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, fixed points and Lyapunov stability, Lyapunov functions and LaSalle's invariance principle, omega-limit sets and attractors, stable/unstable/center manifolds and gradient versus Hamiltonian dynamics determines how pipelines behave at scale. Lyapunov functions and LaSalle's invariance principle certify stability and convergence without explicit solutions; omega-limit sets and attractors organize long-time behavior; and stable/unstable/center manifolds describe the geometry near equilibria, with gradient flows dissipating energy and Hamiltonian flows conserving it.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Lyapunov stability certificate”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Lyapunov stability certificate”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, fixed points and Lyapunov stability, Lyapunov functions and LaSalle's invariance principle, omega-limit sets and attractors, stable/unstable/center manifolds and gradient versus Hamiltonian dynamics determines how pipelines behave at scale. Lyapunov functions and LaSalle's invariance principle certify stability and convergence without explicit solutions; omega-limit sets and attractors organize long-time behavior; and stable/unstable/center manifolds describe the geometry near equilibria, with gradient flows dissipating energy and Hamiltonian flows conserving it.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Lyapunov stability certificate”. The lesson's worked example “Lyapunov functions and stability” provides the canonical calculation: (a) Take $V=\\frac12(x^2+y^2)$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”: Lyapunov stability is local and does not require a linearization; nevertheless, finding a Lyapunov function is an art and failure to find one does not prove instability (use Chetaev functions or linearization/center manifolds instead). The condition $\\dot V\\le0$ alone gives stability, not asymptotic stability, unless one rules out other invariant trajectories in $\\{\\dot V=0\\}$ via LaSalle. Non-hyperbolic equilibria can hide nonlinear instability or stability not visible from eigenvalues; center-manifold reduction is needed. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds” to compute the diagnostic; check that RK4 combines four slopes with weights 1,2,2,1 over 6. Also verify: Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                ],
                "result": "The worked diagnostic connects “Lyapunov stability certificate” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Lyapunov stability certificate” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”: Lyapunov stability is local and does not require a linearization; nevertheless, finding a Lyapunov function is an art and failure to find one does not prove instability (use Chetaev functions or linearization/center manifolds instead). The condition $\\dot V\\le0$ alone gives stability, not asymptotic stability, unless one rules out other invariant trajectories in $\\{\\dot V=0\\}$ via LaSalle. Non-hyperbolic equilibria can hide nonlinear instability or stability not visible from eigenvalues; center-manifold reduction is needed.",
            "Skipping the type, domain or quantifier audit for “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”: RK4 combines four slopes with weights 1,2,2,1 over 6."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Lyapunov stability certificate”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Lyapunov stability certificate” asserts in “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: For $x'=f(x)$ with $f(x^*)=0$, $x^*$ is Lyapunov stable if $\\forall\\varepsilon>0\\,\\exists\\delta>0:\\|x(0)-x^*\\|<\\delta\\Rightarrow\\|x(t)-x^*\\|<\\varepsilon\\ \\forall t\\ge0$. A Lyapunov function on a neighborhood $U$ of $x^*$ is $V\\in C^1(U)$ with $V(x^*)=0$, $V(x)>0$ for $x\\in U\\setminus\\{x^*\\}$, and $\\dot V(x)=\\nabla V(x)\\cdot f(x)\\le0$ on $U$; strict negativity away from $x^*$ gives asymptotic stability.",
                                "Read the display “Lyapunov stability certificate” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: State the definitions of Lyapunov and asymptotic stability and prove stability with Lyapunov functions. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Lyapunov stability certificate” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Lyapunov stability certificate” in “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Lyapunov stability certificate”. Use the first objective as a checklist: State the definitions of Lyapunov and asymptotic stability and prove stability with Lyapunov functions.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”: Lyapunov stability is local and does not require a linearization; nevertheless, finding a Lyapunov function is an art and failure to find one does not prove instability (use Chetaev functions or linearization/center manifolds instead). The condition $\\dot V\\le0$ alone gives stability, not asymptotic stability, unless one rules out other invariant trajectories in $\\{\\dot V=0\\}$ via LaSalle. Non-hyperbolic equilibria can hide nonlinear instability or stability not visible from eigenvalues; center-manifold reduction is needed.",
                                "Repair the argument by restoring the missing hypothesis before applying “Lyapunov stability certificate”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Lyapunov stability certificate” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds” is not a single formula but a chain of precise implications: State the definitions of Lyapunov and asymptotic stability and prove stability with Lyapunov functions.",
                                "Describe omega-limit sets, attractors and LaSalle's invariance principle.",
                                "Lyapunov functions and LaSalle's invariance principle certify stability and convergence without explicit solutions; omega-limit sets and attractors organize long-time behavior; and stable/unstable/center manifolds describe the geometry near equilibria, with gradient flows dissipating energy and Hamiltonian flows conserving it.",
                                "Package the derivation as the display “Lyapunov stability certificate”, then verify that the final step matches the formal anchor: For $x'=f(x)$ with $f(x^*)=0$, $x^*$ is Lyapunov stable if $\\forall\\varepsilon>0\\,\\exists\\delta>0:\\|x(0)-x^*\\|<\\delta\\Rightarrow\\|x(t)-x^*\\|<\\varepsilon\\ \\forall t\\ge0$. A Lyapunov function on a neighborhood $U$ of $x^*$ is $V\\in C^1(U)$ with $V(x^*)=0$, $V(x)>0$ for $x\\in U\\setminus\\{x^*\\}$, and $\\dot V(x)=\\nabla V(x)\\cdot f(x)\\le0$ on $U$; strict negativity away from $x^*$ gives asymptotic stability."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Lyapunov stability certificate” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Lyapunov functions and stability” is correct by matching each of its transitions to “Lyapunov stability certificate”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Lyapunov functions and stability” obtains: (b) $x'=-x^3$ is separable: $dx/dt=-x^3$ gives $x(t)=x_0/\\sqrt{1+2x_0^2t}$ for $x_0\\ne0$, and $x\\equiv0$ for $x_0=0$.",
                                "Each transition must respect the types and hypotheses in “Lyapunov stability certificate”. The subtle failure to test is: Watch the hidden hypothesis in “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”: Lyapunov stability is local and does not require a linearization; nevertheless, finding a Lyapunov function is an art and failure to find one does not prove instability (use Chetaev functions or linearization/center manifolds instead). The condition $\\dot V\\le0$ alone gives stability, not asymptotic stability, unless one rules out other invariant trajectories in $\\{\\dot V=0\\}$ via LaSalle. Non-hyperbolic equilibria can hide nonlinear instability or stability not visible from eigenvalues; center-manifold reduction is needed.",
                                "Implement or outline the diagnostic in “Coding lab: Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”. Verify RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                            ],
                            "result": "The audit matches every transition of “Lyapunov functions and stability” to “Lyapunov stability certificate”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”: Lyapunov stability is local and does not require a linearization; nevertheless, finding a Lyapunov function is an art and failure to find one does not prove instability (use Chetaev functions or linearization/center manifolds instead). The condition $\\dot V\\le0$ alone gives stability, not asymptotic stability, unless one rules out other invariant trajectories in $\\{\\dot V=0\\}$ via LaSalle. Non-hyperbolic equilibria can hide nonlinear instability or stability not visible from eigenvalues; center-manifold reduction is needed.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Lyapunov stability certificate” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Lyapunov stability certificate” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Lyapunov stability certificate”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Lyapunov functions and stability” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Lyapunov functions and stability”, whose outcome is: (b) $x'=-x^3$ is separable: $dx/dt=-x^3$ gives $x(t)=x_0/\\sqrt{1+2x_0^2t}$ for $x_0\\ne0$, and $x\\equiv0$ for $x_0=0$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Lyapunov stability certificate”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Lyapunov stability certificate”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds” into a concrete modelling task. The lesson's connection is: “In modern machine learning, fixed points and Lyapunov stability, Lyapunov functions and LaSalle's invariance principle, omega-limit sets and attractors, stable/unstable/center manifolds and gradient versus Hamiltonian dynamics determines how pipelines behave at scale. Lyapunov functions and LaSalle's invariance principle certify stability and convergence without explicit solutions; omega-limit sets and attractors organize long-time behavior; and stable/unstable/center manifolds describe the geometry near equilibria, with gradient flows dissipating energy and Hamiltonian flows conserving it.” Specify the data or distribution, the quantity computed using “Lyapunov stability certificate”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, fixed points and Lyapunov stability, Lyapunov functions and LaSalle's invariance principle, omega-limit sets and attractors, stable/unstable/center manifolds and gradient versus Hamiltonian dynamics determines how pipelines behave at scale. Lyapunov functions and LaSalle's invariance principle certify stability and convergence without explicit solutions; omega-limit sets and attractors organize long-time behavior; and stable/unstable/center manifolds describe the geometry near equilibria, with gradient flows dissipating energy and Hamiltonian flows conserving it.",
                                "Map every component of the model to an object in “Lyapunov stability certificate”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”. Validate it with: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”: Lyapunov stability is local and does not require a linearization; nevertheless, finding a Lyapunov function is an art and failure to find one does not prove instability (use Chetaev functions or linearization/center manifolds instead). The condition $\\dot V\\le0$ alone gives stability, not asymptotic stability, unless one rules out other invariant trajectories in $\\{\\dot V=0\\}$ via LaSalle. Non-hyperbolic equilibria can hide nonlinear instability or stability not visible from eigenvalues; center-manifold reduction is needed.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Lyapunov stability certificate”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”. Choose one prerequisite idea from Differential Equations & Dynamical Systems, combine it explicitly with “Lyapunov stability certificate”, implement or outline “Coding lab: Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“First-order ODEs and Picard–Lindelöf; linear systems, matrix exponential, stability and linearization; nonlinear stability, Lyapunov functions, limit sets and invariant manifolds; flows, pullback/pushforward and continuity equations; numerical ODE methods and stiffness; optimal control, Pontryagin and Hamilton–Jacobi–Bellman previews.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Lyapunov stability certificate” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds” and run the checks: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Nonlinear ODEs: Lyapunov Stability, Limit Sets, Attractors and Invariant Manifolds”: Lyapunov stability is local and does not require a linearization; nevertheless, finding a Lyapunov function is an art and failure to find one does not prove instability (use Chetaev functions or linearization/center manifolds instead). The condition $\\dot V\\le0$ alone gives stability, not asymptotic stability, unless one rules out other invariant trajectories in $\\{\\dot V=0\\}$ via LaSalle. Non-hyperbolic equilibria can hide nonlinear instability or stability not visible from eigenvalues; center-manifold reduction is needed.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Differential Equations & Dynamical Systems to “Lyapunov stability certificate”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L11.4": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Differential equations describe continuous-time evolution: flows move points through a state space, linearization governs local stability, Lyapunov functions certify global behavior, and numerical integrators approximate the flow. Modern generative models and optimizers are increasingly written in this language. For “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”, anchor every manipulation in the display labelled “Pushforward density along a flow”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Describe a flow and its semigroup and diffeomorphism properties. Derive the pullback and pushforward formulas along a flow and the continuity equation. Compute the Jacobian determinant along a flow via the divergence and recognize volume-preserving systems.",
                    "A compact orientation is this: Flows are local diffeomorphisms whose pullback differentiates observables along f, whose pushforward transports densities via the inverse Jacobian determinant, and whose Jacobian determinant evolves by the divergence; the continuity equation and Liouville volume preservation are direct consequences. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For an ODE or flow, identify state space, vector field, equilibria and conserved or Lyapunov quantities. Check local stability from eigenvalues before simulating, and compare a numerical step with the exact linear solution; this makes stiffness, blow-up and discretization error visible. The danger with “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Flow Jacobians and the continuity equation”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”, labelled “Pushforward density along a flow”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Pushforward density along a flow”.",
                "steps": [
                    "Formal anchor: The flow of $x'=f(x)$ is the family of maps $\\Phi_t$ such that $\\frac{d}{dt}\\Phi_t(x)=f(\\Phi_t(x))$, $\\Phi_0(x)=x$. For scalar $g$, the pullback is $\\Phi_t^*g=g\\circ\\Phi_t$. For a probability density $p_0$, the pushforward density at time $t$ is $p_t(y)=p_0(\\Phi_t^{-1}(y))|\\det D\\Phi_t^{-1}(y)|$. A time-dependent density satisfies the continuity equation if $\\partial_t p_t+\\operatorname{div}(p_t f)=0$.",
                    "Type the objects in “Pushforward density along a flow” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Describe a flow and its semigroup and diffeomorphism properties.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow” and verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                ],
                "result": "A complete answer identifies all objects in “Pushforward density along a flow”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, flows of ODEs as diffeomorphisms, pullback of observables and pushforward of densities, Liouville's formula for the flow Jacobian determinant, the continuity equation and divergence-free volume preservation determines how pipelines behave at scale. Flows are local diffeomorphisms whose pullback differentiates observables along f, whose pushforward transports densities via the inverse Jacobian determinant, and whose Jacobian determinant evolves by the divergence; the continuity equation and Liouville volume preservation are direct consequences.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Pushforward density along a flow”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Pushforward density along a flow”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, flows of ODEs as diffeomorphisms, pullback of observables and pushforward of densities, Liouville's formula for the flow Jacobian determinant, the continuity equation and divergence-free volume preservation determines how pipelines behave at scale. Flows are local diffeomorphisms whose pullback differentiates observables along f, whose pushforward transports densities via the inverse Jacobian determinant, and whose Jacobian determinant evolves by the divergence; the continuity equation and Liouville volume preservation are direct consequences.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Pushforward density along a flow”. The lesson's worked example “Flow Jacobians and the continuity equation” provides the canonical calculation: (a) $x'=x$ gives $x(t)=x_0e^t$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”: The flow of a general $C^1$ vector field may not be globally defined or globally one-to-one, so $\\Phi_t$ is only a local diffeomorphism unless completeness and injectivity are ensured (linear growth or compact support gives completeness). The pushforward formula requires the absolute value of the Jacobian determinant and a diffeomorphism (or careful handling of non-injective flows). In the continuity equation, $p_t$ is a density, not a probability mass at individual points; boundary terms vanish in the weak formulation only because test functions have compact support (or the domain is handled with boundary conditions). Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow” to compute the diagnostic; check that RK4 combines four slopes with weights 1,2,2,1 over 6. Also verify: Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                ],
                "result": "The worked diagnostic connects “Pushforward density along a flow” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Pushforward density along a flow” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”: The flow of a general $C^1$ vector field may not be globally defined or globally one-to-one, so $\\Phi_t$ is only a local diffeomorphism unless completeness and injectivity are ensured (linear growth or compact support gives completeness). The pushforward formula requires the absolute value of the Jacobian determinant and a diffeomorphism (or careful handling of non-injective flows). In the continuity equation, $p_t$ is a density, not a probability mass at individual points; boundary terms vanish in the weak formulation only because test functions have compact support (or the domain is handled with boundary conditions).",
            "Skipping the type, domain or quantifier audit for “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”: RK4 combines four slopes with weights 1,2,2,1 over 6."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Pushforward density along a flow”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Pushforward density along a flow” asserts in “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The flow of $x'=f(x)$ is the family of maps $\\Phi_t$ such that $\\frac{d}{dt}\\Phi_t(x)=f(\\Phi_t(x))$, $\\Phi_0(x)=x$. For scalar $g$, the pullback is $\\Phi_t^*g=g\\circ\\Phi_t$. For a probability density $p_0$, the pushforward density at time $t$ is $p_t(y)=p_0(\\Phi_t^{-1}(y))|\\det D\\Phi_t^{-1}(y)|$. A time-dependent density satisfies the continuity equation if $\\partial_t p_t+\\operatorname{div}(p_t f)=0$.",
                                "Read the display “Pushforward density along a flow” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Describe a flow and its semigroup and diffeomorphism properties. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Pushforward density along a flow” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Pushforward density along a flow” in “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Pushforward density along a flow”. Use the first objective as a checklist: Describe a flow and its semigroup and diffeomorphism properties.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”: The flow of a general $C^1$ vector field may not be globally defined or globally one-to-one, so $\\Phi_t$ is only a local diffeomorphism unless completeness and injectivity are ensured (linear growth or compact support gives completeness). The pushforward formula requires the absolute value of the Jacobian determinant and a diffeomorphism (or careful handling of non-injective flows). In the continuity equation, $p_t$ is a density, not a probability mass at individual points; boundary terms vanish in the weak formulation only because test functions have compact support (or the domain is handled with boundary conditions).",
                                "Repair the argument by restoring the missing hypothesis before applying “Pushforward density along a flow”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Pushforward density along a flow” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow” is not a single formula but a chain of precise implications: Describe a flow and its semigroup and diffeomorphism properties.",
                                "Derive the pullback and pushforward formulas along a flow and the continuity equation.",
                                "Flows are local diffeomorphisms whose pullback differentiates observables along f, whose pushforward transports densities via the inverse Jacobian determinant, and whose Jacobian determinant evolves by the divergence; the continuity equation and Liouville volume preservation are direct consequences.",
                                "Package the derivation as the display “Pushforward density along a flow”, then verify that the final step matches the formal anchor: The flow of $x'=f(x)$ is the family of maps $\\Phi_t$ such that $\\frac{d}{dt}\\Phi_t(x)=f(\\Phi_t(x))$, $\\Phi_0(x)=x$. For scalar $g$, the pullback is $\\Phi_t^*g=g\\circ\\Phi_t$. For a probability density $p_0$, the pushforward density at time $t$ is $p_t(y)=p_0(\\Phi_t^{-1}(y))|\\det D\\Phi_t^{-1}(y)|$. A time-dependent density satisfies the continuity equation if $\\partial_t p_t+\\operatorname{div}(p_t f)=0$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Pushforward density along a flow” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Flow Jacobians and the continuity equation” is correct by matching each of its transitions to “Pushforward density along a flow”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Flow Jacobians and the continuity equation” obtains: Since $f(x,y)=(x,-y+x^2)$ has $\\operatorname{div}f=1-1=0$, Liouville's formula gives $\\exp\\int_0^t0\\,ds=1$, matching.",
                                "Each transition must respect the types and hypotheses in “Pushforward density along a flow”. The subtle failure to test is: Watch the hidden hypothesis in “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”: The flow of a general $C^1$ vector field may not be globally defined or globally one-to-one, so $\\Phi_t$ is only a local diffeomorphism unless completeness and injectivity are ensured (linear growth or compact support gives completeness). The pushforward formula requires the absolute value of the Jacobian determinant and a diffeomorphism (or careful handling of non-injective flows). In the continuity equation, $p_t$ is a density, not a probability mass at individual points; boundary terms vanish in the weak formulation only because test functions have compact support (or the domain is handled with boundary conditions).",
                                "Implement or outline the diagnostic in “Coding lab: Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”. Verify RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                            ],
                            "result": "The audit matches every transition of “Flow Jacobians and the continuity equation” to “Pushforward density along a flow”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”: The flow of a general $C^1$ vector field may not be globally defined or globally one-to-one, so $\\Phi_t$ is only a local diffeomorphism unless completeness and injectivity are ensured (linear growth or compact support gives completeness). The pushforward formula requires the absolute value of the Jacobian determinant and a diffeomorphism (or careful handling of non-injective flows). In the continuity equation, $p_t$ is a density, not a probability mass at individual points; boundary terms vanish in the weak formulation only because test functions have compact support (or the domain is handled with boundary conditions).",
                                "Construct a concrete object that keeps every remaining hypothesis of “Pushforward density along a flow” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Pushforward density along a flow” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Pushforward density along a flow”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Flow Jacobians and the continuity equation” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Flow Jacobians and the continuity equation”, whose outcome is: Since $f(x,y)=(x,-y+x^2)$ has $\\operatorname{div}f=1-1=0$, Liouville's formula gives $\\exp\\int_0^t0\\,ds=1$, matching.",
                                "Perturb a single input or parameter and read the predicted scaling from “Pushforward density along a flow”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Pushforward density along a flow”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow” into a concrete modelling task. The lesson's connection is: “In modern machine learning, flows of ODEs as diffeomorphisms, pullback of observables and pushforward of densities, Liouville's formula for the flow Jacobian determinant, the continuity equation and divergence-free volume preservation determines how pipelines behave at scale. Flows are local diffeomorphisms whose pullback differentiates observables along f, whose pushforward transports densities via the inverse Jacobian determinant, and whose Jacobian determinant evolves by the divergence; the continuity equation and Liouville volume preservation are direct consequences.” Specify the data or distribution, the quantity computed using “Pushforward density along a flow”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, flows of ODEs as diffeomorphisms, pullback of observables and pushforward of densities, Liouville's formula for the flow Jacobian determinant, the continuity equation and divergence-free volume preservation determines how pipelines behave at scale. Flows are local diffeomorphisms whose pullback differentiates observables along f, whose pushforward transports densities via the inverse Jacobian determinant, and whose Jacobian determinant evolves by the divergence; the continuity equation and Liouville volume preservation are direct consequences.",
                                "Map every component of the model to an object in “Pushforward density along a flow”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”. Validate it with: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”: The flow of a general $C^1$ vector field may not be globally defined or globally one-to-one, so $\\Phi_t$ is only a local diffeomorphism unless completeness and injectivity are ensured (linear growth or compact support gives completeness). The pushforward formula requires the absolute value of the Jacobian determinant and a diffeomorphism (or careful handling of non-injective flows). In the continuity equation, $p_t$ is a density, not a probability mass at individual points; boundary terms vanish in the weak formulation only because test functions have compact support (or the domain is handled with boundary conditions).”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Pushforward density along a flow”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”. Choose one prerequisite idea from Differential Equations & Dynamical Systems, combine it explicitly with “Pushforward density along a flow”, implement or outline “Coding lab: Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“First-order ODEs and Picard–Lindelöf; linear systems, matrix exponential, stability and linearization; nonlinear stability, Lyapunov functions, limit sets and invariant manifolds; flows, pullback/pushforward and continuity equations; numerical ODE methods and stiffness; optimal control, Pontryagin and Hamilton–Jacobi–Bellman previews.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Pushforward density along a flow” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow” and run the checks: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Flows and Diffeomorphisms: Pullback, Pushforward, Continuity Equation and Jacobian Along a Flow”: The flow of a general $C^1$ vector field may not be globally defined or globally one-to-one, so $\\Phi_t$ is only a local diffeomorphism unless completeness and injectivity are ensured (linear growth or compact support gives completeness). The pushforward formula requires the absolute value of the Jacobian determinant and a diffeomorphism (or careful handling of non-injective flows). In the continuity equation, $p_t$ is a density, not a probability mass at individual points; boundary terms vanish in the weak formulation only because test functions have compact support (or the domain is handled with boundary conditions).) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Differential Equations & Dynamical Systems to “Pushforward density along a flow”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L11.5": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Differential equations describe continuous-time evolution: flows move points through a state space, linearization governs local stability, Lyapunov functions certify global behavior, and numerical integrators approximate the flow. Modern generative models and optimizers are increasingly written in this language. For “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”, anchor every manipulation in the display labelled “First-order Euler methods”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Implement and analyze Euler and Runge–Kutta methods for IVPs. Distinguish local truncation error from global error and determine order of accuracy. Analyze stability regions on the test equation y'=λy and choose methods/step sizes for stiff systems.",
                    "A compact orientation is this: Numerical ODE methods trade per-step cost, order and stability: explicit Euler is first-order with a small stability interval, RK4 achieves fourth-order accuracy with several evaluations, and implicit/A-stable methods are essential for stiff systems where fast modes restrict explicit step sizes. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For an ODE or flow, identify state space, vector field, equilibria and conserved or Lyapunov quantities. Check local stability from eigenvalues before simulating, and compare a numerical step with the exact linear solution; this makes stiffness, blow-up and discretization error visible. The danger with “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Consistency, order and stability”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”, labelled “First-order Euler methods”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “First-order Euler methods”.",
                "steps": [
                    "Formal anchor: A one-step method $y_{k+1}=y_k+h\\Phi(t_k,y_k,h)$ has local truncation error $\\tau(t,h)=\\frac{y(t+h)-y(t)}{h}-\\Phi(t,y(t),h)$ for the exact solution $y$ of the IVP. It has order $p$ if $\\tau(t,h)=O(h^p)$, equivalently the exact solution satisfies the method with residual $O(h^{p+1})$; the global error at fixed time $T$ is then $O(h^p)$ under stability and smoothness hypotheses. Its absolute stability region is $\\{z\\in\\mathbb{C}:|R(z)|\\le1\\}$ on $y'=\\lambda y$ with $z=h\\lambda$.",
                    "Type the objects in “First-order Euler methods” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Implement and analyze Euler and Runge–Kutta methods for IVPs.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness” and verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                ],
                "result": "A complete answer identifies all objects in “First-order Euler methods”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, explicit and implicit Euler, Runge–Kutta methods, local and global error, order conditions, absolute stability regions, stiff equations, step-size selection and energy behavior determines how pipelines behave at scale. Numerical ODE methods trade per-step cost, order and stability: explicit Euler is first-order with a small stability interval, RK4 achieves fourth-order accuracy with several evaluations, and implicit/A-stable methods are essential for stiff systems where fast modes restrict explicit step sizes.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “First-order Euler methods”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “First-order Euler methods”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, explicit and implicit Euler, Runge–Kutta methods, local and global error, order conditions, absolute stability regions, stiff equations, step-size selection and energy behavior determines how pipelines behave at scale. Numerical ODE methods trade per-step cost, order and stability: explicit Euler is first-order with a small stability interval, RK4 achieves fourth-order accuracy with several evaluations, and implicit/A-stable methods are essential for stiff systems where fast modes restrict explicit step sizes.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “First-order Euler methods”. The lesson's worked example “Consistency, order and stability” provides the canonical calculation: (a) Let $y$ be the exact solution.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”: A small local truncation error does not guarantee a good long-time solution if the method is unstable or if the problem is stiff; always check absolute stability on the fastest timescale. Explicit Euler can be unstable even for a decaying equation if $h$ exceeds the stability limit. Implicit methods require solving nonlinear equations correctly and may overdamp oscillatory/underdamped dynamics. High-order methods lose order on nonsmooth right-hand sides or when step sizes change abruptly; adaptive error control is essential in practice. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness” to compute the diagnostic; check that RK4 combines four slopes with weights 1,2,2,1 over 6. Also verify: Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                ],
                "result": "The worked diagnostic connects “First-order Euler methods” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “First-order Euler methods” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”: A small local truncation error does not guarantee a good long-time solution if the method is unstable or if the problem is stiff; always check absolute stability on the fastest timescale. Explicit Euler can be unstable even for a decaying equation if $h$ exceeds the stability limit. Implicit methods require solving nonlinear equations correctly and may overdamp oscillatory/underdamped dynamics. High-order methods lose order on nonsmooth right-hand sides or when step sizes change abruptly; adaptive error control is essential in practice.",
            "Skipping the type, domain or quantifier audit for “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”: RK4 combines four slopes with weights 1,2,2,1 over 6."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “First-order Euler methods”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “First-order Euler methods” asserts in “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: A one-step method $y_{k+1}=y_k+h\\Phi(t_k,y_k,h)$ has local truncation error $\\tau(t,h)=\\frac{y(t+h)-y(t)}{h}-\\Phi(t,y(t),h)$ for the exact solution $y$ of the IVP. It has order $p$ if $\\tau(t,h)=O(h^p)$, equivalently the exact solution satisfies the method with residual $O(h^{p+1})$; the global error at fixed time $T$ is then $O(h^p)$ under stability and smoothness hypotheses. Its absolute stability region is $\\{z\\in\\mathbb{C}:|R(z)|\\le1\\}$ on $y'=\\lambda y$ with $z=h\\lambda$.",
                                "Read the display “First-order Euler methods” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Implement and analyze Euler and Runge–Kutta methods for IVPs. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “First-order Euler methods” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “First-order Euler methods” in “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “First-order Euler methods”. Use the first objective as a checklist: Implement and analyze Euler and Runge–Kutta methods for IVPs.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”: A small local truncation error does not guarantee a good long-time solution if the method is unstable or if the problem is stiff; always check absolute stability on the fastest timescale. Explicit Euler can be unstable even for a decaying equation if $h$ exceeds the stability limit. Implicit methods require solving nonlinear equations correctly and may overdamp oscillatory/underdamped dynamics. High-order methods lose order on nonsmooth right-hand sides or when step sizes change abruptly; adaptive error control is essential in practice.",
                                "Repair the argument by restoring the missing hypothesis before applying “First-order Euler methods”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “First-order Euler methods” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness” is not a single formula but a chain of precise implications: Implement and analyze Euler and Runge–Kutta methods for IVPs.",
                                "Distinguish local truncation error from global error and determine order of accuracy.",
                                "Numerical ODE methods trade per-step cost, order and stability: explicit Euler is first-order with a small stability interval, RK4 achieves fourth-order accuracy with several evaluations, and implicit/A-stable methods are essential for stiff systems where fast modes restrict explicit step sizes.",
                                "Package the derivation as the display “First-order Euler methods”, then verify that the final step matches the formal anchor: A one-step method $y_{k+1}=y_k+h\\Phi(t_k,y_k,h)$ has local truncation error $\\tau(t,h)=\\frac{y(t+h)-y(t)}{h}-\\Phi(t,y(t),h)$ for the exact solution $y$ of the IVP. It has order $p$ if $\\tau(t,h)=O(h^p)$, equivalently the exact solution satisfies the method with residual $O(h^{p+1})$; the global error at fixed time $T$ is then $O(h^p)$ under stability and smoothness hypotheses. Its absolute stability region is $\\{z\\in\\mathbb{C}:|R(z)|\\le1\\}$ on $y'=\\lambda y$ with $z=h\\lambda$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “First-order Euler methods” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Consistency, order and stability” is correct by matching each of its transitions to “First-order Euler methods”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Consistency, order and stability” obtains: (b) On $y'=\\lambda y$, $y_{k+1}=y_k+\\frac h2(\\lambda y_k+\\lambda y_{k+1})$, so $(1-\\frac z2)y_{k+1}=(1+\\frac z2)y_k$ and $R(z)=\\frac{1+z/2}{1-z/2}$.",
                                "Each transition must respect the types and hypotheses in “First-order Euler methods”. The subtle failure to test is: Watch the hidden hypothesis in “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”: A small local truncation error does not guarantee a good long-time solution if the method is unstable or if the problem is stiff; always check absolute stability on the fastest timescale. Explicit Euler can be unstable even for a decaying equation if $h$ exceeds the stability limit. Implicit methods require solving nonlinear equations correctly and may overdamp oscillatory/underdamped dynamics. High-order methods lose order on nonsmooth right-hand sides or when step sizes change abruptly; adaptive error control is essential in practice.",
                                "Implement or outline the diagnostic in “Coding lab: Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”. Verify RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                            ],
                            "result": "The audit matches every transition of “Consistency, order and stability” to “First-order Euler methods”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”: A small local truncation error does not guarantee a good long-time solution if the method is unstable or if the problem is stiff; always check absolute stability on the fastest timescale. Explicit Euler can be unstable even for a decaying equation if $h$ exceeds the stability limit. Implicit methods require solving nonlinear equations correctly and may overdamp oscillatory/underdamped dynamics. High-order methods lose order on nonsmooth right-hand sides or when step sizes change abruptly; adaptive error control is essential in practice.",
                                "Construct a concrete object that keeps every remaining hypothesis of “First-order Euler methods” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “First-order Euler methods” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “First-order Euler methods”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Consistency, order and stability” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Consistency, order and stability”, whose outcome is: (b) On $y'=\\lambda y$, $y_{k+1}=y_k+\\frac h2(\\lambda y_k+\\lambda y_{k+1})$, so $(1-\\frac z2)y_{k+1}=(1+\\frac z2)y_k$ and $R(z)=\\frac{1+z/2}{1-z/2}$.",
                                "Perturb a single input or parameter and read the predicted scaling from “First-order Euler methods”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “First-order Euler methods”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness” into a concrete modelling task. The lesson's connection is: “In modern machine learning, explicit and implicit Euler, Runge–Kutta methods, local and global error, order conditions, absolute stability regions, stiff equations, step-size selection and energy behavior determines how pipelines behave at scale. Numerical ODE methods trade per-step cost, order and stability: explicit Euler is first-order with a small stability interval, RK4 achieves fourth-order accuracy with several evaluations, and implicit/A-stable methods are essential for stiff systems where fast modes restrict explicit step sizes.” Specify the data or distribution, the quantity computed using “First-order Euler methods”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, explicit and implicit Euler, Runge–Kutta methods, local and global error, order conditions, absolute stability regions, stiff equations, step-size selection and energy behavior determines how pipelines behave at scale. Numerical ODE methods trade per-step cost, order and stability: explicit Euler is first-order with a small stability interval, RK4 achieves fourth-order accuracy with several evaluations, and implicit/A-stable methods are essential for stiff systems where fast modes restrict explicit step sizes.",
                                "Map every component of the model to an object in “First-order Euler methods”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”. Validate it with: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”: A small local truncation error does not guarantee a good long-time solution if the method is unstable or if the problem is stiff; always check absolute stability on the fastest timescale. Explicit Euler can be unstable even for a decaying equation if $h$ exceeds the stability limit. Implicit methods require solving nonlinear equations correctly and may overdamp oscillatory/underdamped dynamics. High-order methods lose order on nonsmooth right-hand sides or when step sizes change abruptly; adaptive error control is essential in practice.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “First-order Euler methods”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”. Choose one prerequisite idea from Differential Equations & Dynamical Systems, combine it explicitly with “First-order Euler methods”, implement or outline “Coding lab: Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“First-order ODEs and Picard–Lindelöf; linear systems, matrix exponential, stability and linearization; nonlinear stability, Lyapunov functions, limit sets and invariant manifolds; flows, pullback/pushforward and continuity equations; numerical ODE methods and stiffness; optimal control, Pontryagin and Hamilton–Jacobi–Bellman previews.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “First-order Euler methods” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness” and run the checks: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Numerical ODE Methods: Euler, Runge–Kutta, Stability and Stiffness”: A small local truncation error does not guarantee a good long-time solution if the method is unstable or if the problem is stiff; always check absolute stability on the fastest timescale. Explicit Euler can be unstable even for a decaying equation if $h$ exceeds the stability limit. Implicit methods require solving nonlinear equations correctly and may overdamp oscillatory/underdamped dynamics. High-order methods lose order on nonsmooth right-hand sides or when step sizes change abruptly; adaptive error control is essential in practice.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Differential Equations & Dynamical Systems to “First-order Euler methods”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "L11.6": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Differential equations describe continuous-time evolution: flows move points through a state space, linearization governs local stability, Lyapunov functions certify global behavior, and numerical integrators approximate the flow. Modern generative models and optimizers are increasingly written in this language. For “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”, anchor every manipulation in the display labelled “Hamiltonian system for optimal control”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Formulate finite-horizon optimal control problems and write the Hamiltonian and costate equations. State the Pontryagin maximum principle and Hamilton–Jacobi–Bellman equation. Solve scalar linear-quadratic control problems using Riccati equations and dynamic programming.",
                    "A compact orientation is this: Optimal control problems combine ODE dynamics with a cost functional; the Pontryagin maximum principle yields Hamiltonian/costate equations, dynamic programming yields the HJB PDE, and for linear-quadratic problems the value function is quadratic with Riccati equations giving optimal linear feedback. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For an ODE or flow, identify state space, vector field, equilibria and conserved or Lyapunov quantities. Check local stability from eigenvalues before simulating, and compare a numerical step with the exact linear solution; this makes stiffness, blow-up and discretization error visible. The danger with “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “Pontryagin and HJB computations”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”, labelled “Hamiltonian system for optimal control”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Hamiltonian system for optimal control”.",
                "steps": [
                    "Formal anchor: An optimal control problem minimizes $J(u)=\\int_0^T L(t,x(t),u(t))\\,dt+\\varphi(x(T))$ over controls $u$ subject to $x'=f(t,x,u)$, $x(0)=x_0$. Its Hamiltonian is $H(t,x,u,p)=p^Tf(t,x,u)+L(t,x,u)$. The value function is $V(t,x)=\\inf_u J(t,x;u)$, and the HJB equation is $-\\partial_tV=\\min_u\\{H(t,x,u,\\nabla_xV)\\}$ with $V(T,x)=\\varphi(x)$.",
                    "Type the objects in “Hamiltonian system for optimal control” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Formulate finite-horizon optimal control problems and write the Hamiltonian and costate equations.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman” and verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                ],
                "result": "A complete answer identifies all objects in “Hamiltonian system for optimal control”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, control systems, cost functionals, Pontryagin maximum principle, Hamilton–Jacobi–Bellman dynamic programming, linear-quadratic regulator (LQR) Riccati equations and connections to variational principles determines how pipelines behave at scale. Optimal control problems combine ODE dynamics with a cost functional; the Pontryagin maximum principle yields Hamiltonian/costate equations, dynamic programming yields the HJB PDE, and for linear-quadratic problems the value function is quadratic with Riccati equations giving optimal linear feedback.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Hamiltonian system for optimal control”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Hamiltonian system for optimal control”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, control systems, cost functionals, Pontryagin maximum principle, Hamilton–Jacobi–Bellman dynamic programming, linear-quadratic regulator (LQR) Riccati equations and connections to variational principles determines how pipelines behave at scale. Optimal control problems combine ODE dynamics with a cost functional; the Pontryagin maximum principle yields Hamiltonian/costate equations, dynamic programming yields the HJB PDE, and for linear-quadratic problems the value function is quadratic with Riccati equations giving optimal linear feedback.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Hamiltonian system for optimal control”. The lesson's worked example “Pontryagin and HJB computations” provides the canonical calculation: (a) $H=pu+\\frac12(x^2+u^2)$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”: Sign conventions for the Hamiltonian and costate differ across texts; fix one convention and apply it consistently (in minimization form with $H=p\\cdot f+L$, the costate equation is $\\dot p=-H_x$ and $u$ minimizes $H$). The maximum principle gives necessary conditions; sufficiency requires convexity or verification through an HJB solution. HJB requires differentiability of the value function, which may fail for nonsmooth costs or control constraints; viscosity solutions handle such cases. Riccati equations require the correct boundary/terminal condition and detectability/stabilizability for infinite-horizon existence. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman” to compute the diagnostic; check that RK4 combines four slopes with weights 1,2,2,1 over 6. Also verify: Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                ],
                "result": "The worked diagnostic connects “Hamiltonian system for optimal control” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Hamiltonian system for optimal control” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”: Sign conventions for the Hamiltonian and costate differ across texts; fix one convention and apply it consistently (in minimization form with $H=p\\cdot f+L$, the costate equation is $\\dot p=-H_x$ and $u$ minimizes $H$). The maximum principle gives necessary conditions; sufficiency requires convexity or verification through an HJB solution. HJB requires differentiability of the value function, which may fail for nonsmooth costs or control constraints; viscosity solutions handle such cases. Riccati equations require the correct boundary/terminal condition and detectability/stabilizability for infinite-horizon existence.",
            "Skipping the type, domain or quantifier audit for “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”: RK4 combines four slopes with weights 1,2,2,1 over 6."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Hamiltonian system for optimal control”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Hamiltonian system for optimal control” asserts in “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: An optimal control problem minimizes $J(u)=\\int_0^T L(t,x(t),u(t))\\,dt+\\varphi(x(T))$ over controls $u$ subject to $x'=f(t,x,u)$, $x(0)=x_0$. Its Hamiltonian is $H(t,x,u,p)=p^Tf(t,x,u)+L(t,x,u)$. The value function is $V(t,x)=\\inf_u J(t,x;u)$, and the HJB equation is $-\\partial_tV=\\min_u\\{H(t,x,u,\\nabla_xV)\\}$ with $V(T,x)=\\varphi(x)$.",
                                "Read the display “Hamiltonian system for optimal control” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Formulate finite-horizon optimal control problems and write the Hamiltonian and costate equations. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Hamiltonian system for optimal control” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Hamiltonian system for optimal control” in “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Hamiltonian system for optimal control”. Use the first objective as a checklist: Formulate finite-horizon optimal control problems and write the Hamiltonian and costate equations.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”: Sign conventions for the Hamiltonian and costate differ across texts; fix one convention and apply it consistently (in minimization form with $H=p\\cdot f+L$, the costate equation is $\\dot p=-H_x$ and $u$ minimizes $H$). The maximum principle gives necessary conditions; sufficiency requires convexity or verification through an HJB solution. HJB requires differentiability of the value function, which may fail for nonsmooth costs or control constraints; viscosity solutions handle such cases. Riccati equations require the correct boundary/terminal condition and detectability/stabilizability for infinite-horizon existence.",
                                "Repair the argument by restoring the missing hypothesis before applying “Hamiltonian system for optimal control”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Hamiltonian system for optimal control” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman” is not a single formula but a chain of precise implications: Formulate finite-horizon optimal control problems and write the Hamiltonian and costate equations.",
                                "State the Pontryagin maximum principle and Hamilton–Jacobi–Bellman equation.",
                                "Optimal control problems combine ODE dynamics with a cost functional; the Pontryagin maximum principle yields Hamiltonian/costate equations, dynamic programming yields the HJB PDE, and for linear-quadratic problems the value function is quadratic with Riccati equations giving optimal linear feedback.",
                                "Package the derivation as the display “Hamiltonian system for optimal control”, then verify that the final step matches the formal anchor: An optimal control problem minimizes $J(u)=\\int_0^T L(t,x(t),u(t))\\,dt+\\varphi(x(T))$ over controls $u$ subject to $x'=f(t,x,u)$, $x(0)=x_0$. Its Hamiltonian is $H(t,x,u,p)=p^Tf(t,x,u)+L(t,x,u)$. The value function is $V(t,x)=\\inf_u J(t,x;u)$, and the HJB equation is $-\\partial_tV=\\min_u\\{H(t,x,u,\\nabla_xV)\\}$ with $V(T,x)=\\varphi(x)$."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Hamiltonian system for optimal control” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “Pontryagin and HJB computations” is correct by matching each of its transitions to “Hamiltonian system for optimal control”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “Pontryagin and HJB computations” obtains: Terminal condition $p(T)=\\nabla\\varphi=0$ gives $p(T)=0$; write $p(t)=C\\sinh(T-t)$ (since $\\sinh0=0$ and $\\frac{d^2}{dt^2}\\sinh(T-t)=\\sinh(T-t)$).",
                                "Each transition must respect the types and hypotheses in “Hamiltonian system for optimal control”. The subtle failure to test is: Watch the hidden hypothesis in “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”: Sign conventions for the Hamiltonian and costate differ across texts; fix one convention and apply it consistently (in minimization form with $H=p\\cdot f+L$, the costate equation is $\\dot p=-H_x$ and $u$ minimizes $H$). The maximum principle gives necessary conditions; sufficiency requires convexity or verification through an HJB solution. HJB requires differentiability of the value function, which may fail for nonsmooth costs or control constraints; viscosity solutions handle such cases. Riccati equations require the correct boundary/terminal condition and detectability/stabilizability for infinite-horizon existence.",
                                "Implement or outline the diagnostic in “Coding lab: Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”. Verify RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                            ],
                            "result": "The audit matches every transition of “Pontryagin and HJB computations” to “Hamiltonian system for optimal control”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”: Sign conventions for the Hamiltonian and costate differ across texts; fix one convention and apply it consistently (in minimization form with $H=p\\cdot f+L$, the costate equation is $\\dot p=-H_x$ and $u$ minimizes $H$). The maximum principle gives necessary conditions; sufficiency requires convexity or verification through an HJB solution. HJB requires differentiability of the value function, which may fail for nonsmooth costs or control constraints; viscosity solutions handle such cases. Riccati equations require the correct boundary/terminal condition and detectability/stabilizability for infinite-horizon existence.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Hamiltonian system for optimal control” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Hamiltonian system for optimal control” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Hamiltonian system for optimal control”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “Pontryagin and HJB computations” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “Pontryagin and HJB computations”, whose outcome is: Terminal condition $p(T)=\\nabla\\varphi=0$ gives $p(T)=0$; write $p(t)=C\\sinh(T-t)$ (since $\\sinh0=0$ and $\\frac{d^2}{dt^2}\\sinh(T-t)=\\sinh(T-t)$).",
                                "Perturb a single input or parameter and read the predicted scaling from “Hamiltonian system for optimal control”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Hamiltonian system for optimal control”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman” into a concrete modelling task. The lesson's connection is: “In modern machine learning, control systems, cost functionals, Pontryagin maximum principle, Hamilton–Jacobi–Bellman dynamic programming, linear-quadratic regulator (LQR) Riccati equations and connections to variational principles determines how pipelines behave at scale. Optimal control problems combine ODE dynamics with a cost functional; the Pontryagin maximum principle yields Hamiltonian/costate equations, dynamic programming yields the HJB PDE, and for linear-quadratic problems the value function is quadratic with Riccati equations giving optimal linear feedback.” Specify the data or distribution, the quantity computed using “Hamiltonian system for optimal control”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, control systems, cost functionals, Pontryagin maximum principle, Hamilton–Jacobi–Bellman dynamic programming, linear-quadratic regulator (LQR) Riccati equations and connections to variational principles determines how pipelines behave at scale. Optimal control problems combine ODE dynamics with a cost functional; the Pontryagin maximum principle yields Hamiltonian/costate equations, dynamic programming yields the HJB PDE, and for linear-quadratic problems the value function is quadratic with Riccati equations giving optimal linear feedback.",
                                "Map every component of the model to an object in “Hamiltonian system for optimal control”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”. Validate it with: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”: Sign conventions for the Hamiltonian and costate differ across texts; fix one convention and apply it consistently (in minimization form with $H=p\\cdot f+L$, the costate equation is $\\dot p=-H_x$ and $u$ minimizes $H$). The maximum principle gives necessary conditions; sufficiency requires convexity or verification through an HJB solution. HJB requires differentiability of the value function, which may fail for nonsmooth costs or control constraints; viscosity solutions handle such cases. Riccati equations require the correct boundary/terminal condition and detectability/stabilizability for infinite-horizon existence.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Hamiltonian system for optimal control”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”. Choose one prerequisite idea from Differential Equations & Dynamical Systems, combine it explicitly with “Hamiltonian system for optimal control”, implement or outline “Coding lab: Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“First-order ODEs and Picard–Lindelöf; linear systems, matrix exponential, stability and linearization; nonlinear stability, Lyapunov functions, limit sets and invariant manifolds; flows, pullback/pushforward and continuity equations; numerical ODE methods and stiffness; optimal control, Pontryagin and Hamilton–Jacobi–Bellman previews.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Hamiltonian system for optimal control” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman” and run the checks: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Control and Variational Preview: Optimal Trajectories, Pontryagin and Hamilton–Jacobi–Bellman”: Sign conventions for the Hamiltonian and costate differ across texts; fix one convention and apply it consistently (in minimization form with $H=p\\cdot f+L$, the costate equation is $\\dot p=-H_x$ and $u$ minimizes $H$). The maximum principle gives necessary conditions; sufficiency requires convexity or verification through an HJB solution. HJB requires differentiability of the value function, which may fail for nonsmooth costs or control constraints; viscosity solutions handle such cases. Riccati equations require the correct boundary/terminal condition and detectability/stabilizability for infinite-horizon existence.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Differential Equations & Dynamical Systems to “Hamiltonian system for optimal control”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    },
    "C11": {
        "deepDive": [
            {
                "heading": "How to read the central statement",
                "paragraphs": [
                    "Differential equations describe continuous-time evolution: flows move points through a state space, linearization governs local stability, Lyapunov functions certify global behavior, and numerical integrators approximate the flow. Modern generative models and optimizers are increasingly written in this language. For “Checkpoint: Differential Equations & Dynamical Systems”, anchor every manipulation in the display labelled “Pushforward density and Jacobi–Liouville formula”: first name each object and its type, then state the quantifiers, and only then perform algebra. The lesson's objectives are a checklist for that reading: Solve and linearize ODEs and classify fixed points. Compute flow Jacobians and apply the continuity/change-of-variables formulas. Analyze rate/order behavior of numerical methods and set up basic optimal control problems.",
                    "A compact orientation is this: You can solve and linearize ODEs, classify fixed points, analyze nonlinear stability with Lyapunov functions, simulate flows and compute flow Jacobians, use numerical methods with stability/accuracy awareness, set up optimal control problems, and derive the change-of-variables and continuity equations for continuous-time flows. Use that sentence as a map, not as a substitute for the formal hypotheses; the worked examples below show how the map turns into explicit calculations and why the boundary cases are worth isolating."
                ]
            },
            {
                "heading": "From formal statement to working method",
                "paragraphs": [
                    "For an ODE or flow, identify state space, vector field, equilibria and conserved or Lyapunov quantities. Check local stability from eigenvalues before simulating, and compare a numerical step with the exact linear solution; this makes stiffness, blow-up and discretization error visible. The danger with “Checkpoint: Differential Equations & Dynamical Systems” is to memorise the final display and skip the conditions under which it was derived. Read the proof as a sequence of allowed moves: definition, assumption, algebraic identity, conclusion. If you can name the move used at each step, you can also predict which perturbation will invalidate it.",
                    "The worked examples and the ladder are designed to be solved in that order. Start by reconstructing the canonical calculation “ODE solution, linearization and phase portrait”, then audit its domains and failure modes, and finally apply it in the ML setting described below. When a step feels automatic, write down the hidden quantifier or compatibility condition that makes it legal."
                ]
            }
        ],
        "extraWorked": [
            {
                "title": "Formula anatomy and a boundary audit",
                "prompt": "Consider the central display of “Checkpoint: Differential Equations & Dynamical Systems”, labelled “Pushforward density and Jacobi–Liouville formula”. (a) Name the mathematical objects on each side and what must be true for the expression to be defined. (b) Describe a boundary, degenerate or one-dimensional case that should collapse the display to a simpler identity. (c) State one symbolic or numerical check that would catch a sign, index, normalization or domain error.",
                "hint": "Start from the formal anchor of the lesson and keep track of domains and quantifiers; then test the simplest case allowed by “Pushforward density and Jacobi–Liouville formula”.",
                "steps": [
                    "Formal anchor: The central mechanism of “Checkpoint: Differential Equations & Dynamical Systems” is not a single formula but a chain of precise implications: Solve and linearize ODEs and classify fixed points.",
                    "Type the objects in “Pushforward density and Jacobi–Liouville formula” before computing: every operation must receive objects from the correct space, shape or measurable space. The first learning objective is exactly this kind of audit: Solve and linearize ODEs and classify fixed points.",
                    "Boundary check: specialize the free data to the simplest admissible case (zero, identity, scalar, deterministic or diagonal) and verify that both sides reduce to the same elementary identity. If the display cannot be specialized, check that every symbol still has a definite domain and parameter range.",
                    "Diagnostic: implement the check through “Coding lab: Checkpoint: Differential Equations & Dynamical Systems” and verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                ],
                "result": "A complete answer identifies all objects in “Pushforward density and Jacobi–Liouville formula”, verifies their domains and quantifiers, passes an explicit boundary check, and links the calculation to a reproducible diagnostic from “Coding lab: Checkpoint: Differential Equations & Dynamical Systems”."
            },
            {
                "title": "From the formal relation to a machine-learning diagnostic",
                "prompt": "Use the ML connection of “Checkpoint: Differential Equations & Dynamical Systems” to design a worked diagnostic. The lesson connects the theory to practice as follows: “In modern machine learning, mixed review of first-order ODEs and uniqueness, linear systems and linearization, Lyapunov stability and invariant manifolds, flow Jacobians and continuity equations, numerical ODE methods and stiffness, and optimal control previews determines how pipelines behave at scale. You can solve and linearize ODEs, classify fixed points, analyze nonlinear stability with Lyapunov functions, simulate flows and compute flow Jacobians, use numerical methods with stability/accuracy awareness, set up optimal control problems, and derive the change-of-variables and continuity equations for continuous-time flows.” (a) Identify the mathematical quantity to compute. (b) Carry out the first modeling or algebraic step using “Pushforward density and Jacobi–Liouville formula”. (c) Name the assumption that could fail and the measurement or perturbation that would reveal the failure.",
                "hint": "Translate the ML scenario into the objects of “Pushforward density and Jacobi–Liouville formula”, then use the failure mode in the lesson's caution as the perturbation to test.",
                "steps": [
                    "Model setup. In modern machine learning, mixed review of first-order ODEs and uniqueness, linear systems and linearization, Lyapunov stability and invariant manifolds, flow Jacobians and continuity equations, numerical ODE methods and stiffness, and optimal control previews determines how pipelines behave at scale. You can solve and linearize ODEs, classify fixed points, analyze nonlinear stability with Lyapunov functions, simulate flows and compute flow Jacobians, use numerical methods with stability/accuracy awareness, set up optimal control problems, and derive the change-of-variables and continuity equations for continuous-time flows.",
                    "Mathematical translation. Express the model's loss, estimator or state in the notation of “Pushforward density and Jacobi–Liouville formula”. The lesson's worked example “ODE solution, linearization and phase portrait” provides the canonical calculation: (a) The characteristic polynomial of $A=\\begin{pmatrix}-1&2\\\\-2&-1\\end{pmatrix}$ is $(\\lambda+1)^2+4=0$, so $\\lambda=-1\\pm2i$.",
                    "Stress the assumption. The subtle failure mode is: Watch the hidden hypothesis in “Checkpoint: Differential Equations & Dynamical Systems”: Always check the hypotheses behind a method: linearization requires hyperbolicity for guaranteed conclusions; Lyapunov stability needs a genuine neighborhood and invariant-set argument for asymptotic stability; the pushforward density needs a diffeomorphism and absolute determinant; numerical stability limits depend on the most negative eigenvalue, not the slowest timescale; and PMP gives necessary conditions that require convexity or HJB verification for global optimality. Turn that warning into an experiment: vary the parameter, sample size, covariance, conditioning or constraint that triggers it and watch whether the predicted relation remains valid.",
                    "Measurement. Use the coding target “Coding lab: Checkpoint: Differential Equations & Dynamical Systems” to compute the diagnostic; check that RK4 combines four slopes with weights 1,2,2,1 over 6. Also verify: Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                ],
                "result": "The worked diagnostic connects “Pushforward density and Jacobi–Liouville formula” to a concrete ML quantity, states the hypothesis under test, and reports a reproducible check that can falsify the modeling assumption."
            }
        ],
        "pitfalls": [
            "Applying “Pushforward density and Jacobi–Liouville formula” as an unconditional identity and forgetting the subtle failure mode: Watch the hidden hypothesis in “Checkpoint: Differential Equations & Dynamical Systems”: Always check the hypotheses behind a method: linearization requires hyperbolicity for guaranteed conclusions; Lyapunov stability needs a genuine neighborhood and invariant-set argument for asymptotic stability; the pushforward density needs a diffeomorphism and absolute determinant; numerical stability limits depend on the most negative eigenvalue, not the slowest timescale; and PMP gives necessary conditions that require convexity or HJB verification for global optimality.",
            "Skipping the type, domain or quantifier audit for “Checkpoint: Differential Equations & Dynamical Systems”. Check the objects and assumptions before substituting numbers or special cases.",
            "Trusting a single numerical output without the checks from “Coding lab: Checkpoint: Differential Equations & Dynamical Systems”: RK4 combines four slopes with weights 1,2,2,1 over 6."
        ],
        "ladder": {
            "intro": "Work upward through four tiers for “Checkpoint: Differential Equations & Dynamical Systems”. Warm-up problems check definitions and near misses; core problems rebuild and audit the derivation of “Pushforward density and Jacobi–Liouville formula”; challenge problems test hypotheses and breakdown modes; real-world problems use the current lesson together with earlier material. Try each problem before opening its hint or full solution.",
            "groups": [
                {
                    "tier": "warm-up",
                    "title": "Recall and decode the formal object",
                    "problems": [
                        {
                            "title": "Decode the central statement",
                            "prompt": "State in your own words what the display labelled “Pushforward density and Jacobi–Liouville formula” asserts in “Checkpoint: Differential Equations & Dynamical Systems”. Name every object that appears in it, state any domain or quantifier restriction, and point to the exact step where the main hypothesis enters.",
                            "hint": "Use the formal anchor of the lesson and do not skip quantifiers or type restrictions.",
                            "steps": [
                                "Formal anchor: The central mechanism of “Checkpoint: Differential Equations & Dynamical Systems” is not a single formula but a chain of precise implications: Solve and linearize ODEs and classify fixed points.",
                                "Read the display “Pushforward density and Jacobi–Liouville formula” as a complete sentence: identify the objects being quantified, the relation being asserted, and the space or model in which it lives.",
                                "Check the assumptions: Solve and linearize ODEs and classify fixed points. The answer is incomplete unless the objects, domains and quantifiers are all explicit."
                            ],
                            "result": "A full decoding states “Pushforward density and Jacobi–Liouville formula” with its objects, domains and quantifiers, and identifies the hypothesis that makes the implication valid."
                        },
                        {
                            "title": "One valid instance and one near miss",
                            "prompt": "Give one concrete instance that satisfies the hypotheses surrounding “Pushforward density and Jacobi–Liouville formula” in “Checkpoint: Differential Equations & Dynamical Systems”, and one near miss obtained by dropping a single condition. Explain which part of the conclusion fails in the near miss and how to repair it.",
                            "hint": "Look at the lesson's caution for the failure mode; keep all other hypotheses intact when constructing the near miss.",
                            "steps": [
                                "A valid instance must satisfy the definition or theorem behind “Pushforward density and Jacobi–Liouville formula”. Use the first objective as a checklist: Solve and linearize ODEs and classify fixed points.",
                                "The near miss is obtained by violating the subtle condition: Watch the hidden hypothesis in “Checkpoint: Differential Equations & Dynamical Systems”: Always check the hypotheses behind a method: linearization requires hyperbolicity for guaranteed conclusions; Lyapunov stability needs a genuine neighborhood and invariant-set argument for asymptotic stability; the pushforward density needs a diffeomorphism and absolute determinant; numerical stability limits depend on the most negative eigenvalue, not the slowest timescale; and PMP gives necessary conditions that require convexity or HJB verification for global optimality.",
                                "Repair the argument by restoring the missing hypothesis before applying “Pushforward density and Jacobi–Liouville formula”; otherwise the conclusion does not follow even if the algebra appears to go through."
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
                            "prompt": "Rebuild the main derivation behind “Pushforward density and Jacobi–Liouville formula” in explicit moves. For each move name the definition, theorem, algebraic identity or limiting argument used, and mark where the hypotheses are required.",
                            "hint": "Follow the chain of implications from the lesson's mechanism; keep the objects and quantifiers visible at each step.",
                            "steps": [
                                "The central mechanism of “Checkpoint: Differential Equations & Dynamical Systems” is not a single formula but a chain of precise implications: Solve and linearize ODEs and classify fixed points.",
                                "Compute flow Jacobians and apply the continuity/change-of-variables formulas.",
                                "You can solve and linearize ODEs, classify fixed points, analyze nonlinear stability with Lyapunov functions, simulate flows and compute flow Jacobians, use numerical methods with stability/accuracy awareness, set up optimal control problems, and derive the change-of-variables and continuity equations for continuous-time flows.",
                                "Package the derivation as the display “Pushforward density and Jacobi–Liouville formula”, then verify that the final step matches the formal anchor: The central mechanism of “Checkpoint: Differential Equations & Dynamical Systems” is not a single formula but a chain of precise implications: Solve and linearize ODEs and classify fixed points."
                            ],
                            "result": "The derivation is complete when every transition is justified and the final display “Pushforward density and Jacobi–Liouville formula” follows from the stated hypotheses without hidden steps."
                        },
                        {
                            "title": "Audit the canonical calculation",
                            "prompt": "Explain why the canonical calculation “ODE solution, linearization and phase portrait” is correct by matching each of its transitions to “Pushforward density and Jacobi–Liouville formula”. Then identify one intermediate step where a numerical or logical error would corrupt the result, and give a check that would catch that error.",
                            "hint": "Recall the benchmark result and then work backward through the operations; use the coding checks as invariants.",
                            "steps": [
                                "The worked calculation “ODE solution, linearization and phase portrait” obtains: (b) $y=0$ and $-x+x^2=x(x-1)=0$ give fixed points $(0,0)$ and $(1,0)$.",
                                "Each transition must respect the types and hypotheses in “Pushforward density and Jacobi–Liouville formula”. The subtle failure to test is: Watch the hidden hypothesis in “Checkpoint: Differential Equations & Dynamical Systems”: Always check the hypotheses behind a method: linearization requires hyperbolicity for guaranteed conclusions; Lyapunov stability needs a genuine neighborhood and invariant-set argument for asymptotic stability; the pushforward density needs a diffeomorphism and absolute determinant; numerical stability limits depend on the most negative eigenvalue, not the slowest timescale; and PMP gives necessary conditions that require convexity or HJB verification for global optimality.",
                                "Implement or outline the diagnostic in “Coding lab: Checkpoint: Differential Equations & Dynamical Systems”. Verify RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases."
                            ],
                            "result": "The audit matches every transition of “ODE solution, linearization and phase portrait” to “Pushforward density and Jacobi–Liouville formula”, locates the sensitive step, and catches errors using the stated numerical and structural checks."
                        }
                    ]
                },
                {
                    "tier": "challenge",
                    "title": "Stress hypotheses and diagnose breakdowns",
                    "problems": [
                        {
                            "title": "Drop a hypothesis and build a counterexample",
                            "prompt": "Treat the warning for “Checkpoint: Differential Equations & Dynamical Systems” as a challenge: construct or describe precisely a counterexample in which the conclusion fails once that safeguard is removed. Verify that all other hypotheses still hold and identify the exact failed implication.",
                            "hint": "Break one hypothesis at a time and test the simplest object that otherwise satisfies the statement.",
                            "steps": [
                                "The safeguard and failure mode are: Watch the hidden hypothesis in “Checkpoint: Differential Equations & Dynamical Systems”: Always check the hypotheses behind a method: linearization requires hyperbolicity for guaranteed conclusions; Lyapunov stability needs a genuine neighborhood and invariant-set argument for asymptotic stability; the pushforward density needs a diffeomorphism and absolute determinant; numerical stability limits depend on the most negative eigenvalue, not the slowest timescale; and PMP gives necessary conditions that require convexity or HJB verification for global optimality.",
                                "Construct a concrete object that keeps every remaining hypothesis of “Pushforward density and Jacobi–Liouville formula” intact while violating only that safeguard. Check each remaining condition explicitly before claiming a counterexample.",
                                "Locate the failed step in the derivation of “Pushforward density and Jacobi–Liouville formula” and state the minimal repair (restore the hypothesis or weaken the conclusion)."
                            ],
                            "result": "A valid challenge answer gives a checked counterexample that satisfies all other hypotheses, shows the conclusion fails, and identifies the exact missing safeguard."
                        },
                        {
                            "title": "Quantitative stress test",
                            "prompt": "Design and solve a quantitative stress test for “Pushforward density and Jacobi–Liouville formula”: perturb one parameter, dimension or assumption and predict the effect using the formula. Compare with the benchmark “ODE solution, linearization and phase portrait” and classify the breakdown as structural (a hypothesis fails) or numerical (conditioning or roundoff).",
                            "hint": "Change one quantity at a time around the worked benchmark and use the code checks as invariants.",
                            "steps": [
                                "Start from the benchmark “ODE solution, linearization and phase portrait”, whose outcome is: (b) $y=0$ and $-x+x^2=x(x-1)=0$ give fixed points $(0,0)$ and $(1,0)$.",
                                "Perturb a single input or parameter and read the predicted scaling from “Pushforward density and Jacobi–Liouville formula”. Check whether the perturbation remains inside the domain and hypotheses of the statement.",
                                "Classify the discrepancy: a structural failure violates a hypothesis (see the caution), while a numerical failure shrinks when precision, regularization or step size is refined. Verify RK4 combines four slopes with weights 1,2,2,1 over 6."
                            ],
                            "result": "The stress test predicts the direction or scale of change from “Pushforward density and Jacobi–Liouville formula”, compares it with the canonical benchmark, and correctly distinguishes structural from numerical breakdown."
                        }
                    ]
                },
                {
                    "tier": "real-world",
                    "title": "Apply to ML and combine with earlier theory",
                    "problems": [
                        {
                            "title": "Applied modelling task",
                            "prompt": "Turn the ML connection of “Checkpoint: Differential Equations & Dynamical Systems” into a concrete modelling task. The lesson's connection is: “In modern machine learning, mixed review of first-order ODEs and uniqueness, linear systems and linearization, Lyapunov stability and invariant manifolds, flow Jacobians and continuity equations, numerical ODE methods and stiffness, and optimal control previews determines how pipelines behave at scale. You can solve and linearize ODEs, classify fixed points, analyze nonlinear stability with Lyapunov functions, simulate flows and compute flow Jacobians, use numerical methods with stability/accuracy awareness, set up optimal control problems, and derive the change-of-variables and continuity equations for continuous-time flows.” Specify the data or distribution, the quantity computed using “Pushforward density and Jacobi–Liouville formula”, the estimator or algorithm, and one diagnostic that would falsify your modeling assumption.",
                            "hint": "Move from the population object to its finite-sample estimator, then list what the caution forbids you to ignore.",
                            "steps": [
                                "Model specification: In modern machine learning, mixed review of first-order ODEs and uniqueness, linear systems and linearization, Lyapunov stability and invariant manifolds, flow Jacobians and continuity equations, numerical ODE methods and stiffness, and optimal control previews determines how pipelines behave at scale. You can solve and linearize ODEs, classify fixed points, analyze nonlinear stability with Lyapunov functions, simulate flows and compute flow Jacobians, use numerical methods with stability/accuracy awareness, set up optimal control problems, and derive the change-of-variables and continuity equations for continuous-time flows.",
                                "Map every component of the model to an object in “Pushforward density and Jacobi–Liouville formula”. State the space, objective, and any conditioning, independence or regularity assumptions explicitly.",
                                "Choose the estimator or algorithm implemented in “Coding lab: Checkpoint: Differential Equations & Dynamical Systems”. Validate it with: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Falsification: monitor the failure mode “Watch the hidden hypothesis in “Checkpoint: Differential Equations & Dynamical Systems”: Always check the hypotheses behind a method: linearization requires hyperbolicity for guaranteed conclusions; Lyapunov stability needs a genuine neighborhood and invariant-set argument for asymptotic stability; the pushforward density needs a diffeomorphism and absolute determinant; numerical stability limits depend on the most negative eigenvalue, not the slowest timescale; and PMP gives necessary conditions that require convexity or HJB verification for global optimality.”. If it occurs, revise the model or estimator rather than interpreting the output literally."
                            ],
                            "result": "A complete applied task names the model and data, derives the estimator from “Pushforward density and Jacobi–Liouville formula”, reports reproducible validation checks, and gives a falsification criterion."
                        },
                        {
                            "title": "Cumulative project with earlier theory",
                            "prompt": "Build a short cumulative solution for “Checkpoint: Differential Equations & Dynamical Systems”. Choose one prerequisite idea from Differential Equations & Dynamical Systems, combine it explicitly with “Pushforward density and Jacobi–Liouville formula”, implement or outline “Coding lab: Checkpoint: Differential Equations & Dynamical Systems”, and test the boundary case exposed by the lesson's caution.",
                            "hint": "Identify the prerequisite result first, write the dependency chain, then test the boundary case before running the full procedure.",
                            "steps": [
                                "Prerequisite link: from the module scope (“First-order ODEs and Picard–Lindelöf; linear systems, matrix exponential, stability and linearization; nonlinear stability, Lyapunov functions, limit sets and invariant manifolds; flows, pullback/pushforward and continuity equations; numerical ODE methods and stiffness; optimal control, Pontryagin and Hamilton–Jacobi–Bellman previews.”), select one earlier definition, theorem or algorithm that the current result depends on. State it precisely.",
                                "Combine that prerequisite with “Pushforward density and Jacobi–Liouville formula” in a single derivation or pipeline; do not introduce a computational step until its mathematical justification is explicit.",
                                "Implement or outline “Coding lab: Checkpoint: Differential Equations & Dynamical Systems” and run the checks: RK4 combines four slopes with weights 1,2,2,1 over 6; Compares against y0*exp(-rate*t_end); Error shrinks as steps increases",
                                "Stress the edge case described by the caution (Watch the hidden hypothesis in “Checkpoint: Differential Equations & Dynamical Systems”: Always check the hypotheses behind a method: linearization requires hyperbolicity for guaranteed conclusions; Lyapunov stability needs a genuine neighborhood and invariant-set argument for asymptotic stability; the pushforward density needs a diffeomorphism and absolute determinant; numerical stability limits depend on the most negative eigenvalue, not the slowest timescale; and PMP gives necessary conditions that require convexity or HJB verification for global optimality.) and report the outcome with shapes, units, tolerances or convergence diagnostics."
                            ],
                            "result": "The cumulative project joins an earlier result from Differential Equations & Dynamical Systems to “Pushforward density and Jacobi–Liouville formula”, passes every computational check, and diagnoses the stated boundary case."
                        }
                    ]
                }
            ]
        }
    }
};
