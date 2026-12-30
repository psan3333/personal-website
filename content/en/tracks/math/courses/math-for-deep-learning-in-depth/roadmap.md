# Math for Deep Learning in Depth — Learning Roadmap

> Planning document and source of truth for lesson order. This is a **deep, theory-first, practice-backed mathematics course**: every topic appears only after its prerequisites, every theory block is paired with practical examples and paper-reading exercises, and mathematical material needed to read modern ML/DL papers is included.

## Quick facts

- **Prerequisites:** high-school algebra only. No prior calculus, linear algebra, probability, statistics, physics or deep learning is assumed.
- **Pure math course, ML as application.** There are no separate machine-learning modules. ML/DL models, losses, optimizers, attention, diffusion, kernels and generalization appear as **worked examples, derivations and practical exercises inside the relevant math modules**.
- **No Python fundamentals module.** Python/NumPy/PyTorch are used as a computational laboratory for checking theory and running experiments. Programming basics are not taught here — learners can already code or pick it up while doing the course.
- **Theory everywhere, applied immediately.** Definitions → theorems → intuition/visuals → counterexamples → practical calculation/code exercise → connection to ML papers.
- **Depth for papers:** includes measure-theoretic probability, spectral theory, matrix calculus, convex analysis, stochastic optimization, concentration inequalities, statistical learning theory, SDEs/Itô calculus, optimal transport, functional analysis/RKHS, information geometry, Fourier analysis and calculus of variations.
- **Languages:** the course and all lesson content are currently authored in English. Other locales are planned for a later iteration.

## How to read this roadmap

- Modules are `M0`–`M27`; lessons are `L<module>.<lesson>`. Module metadata uses sequential layer indices `0`–`26` for ordering; the dependency-based study layers below allow some branches to be studied in parallel.
- **Layer** = set of modules available after completing earlier layers. Modules in the same layer may be studied in parallel or in either order.
- Lessons inside a module are ordered unless marked optional; each assumes the previous lesson in that module.
- A module may start only when **all** its prerequisites are complete.
- Every module ends with a **checkpoint** combining proofs/calculations with applied paper/DL-flavored math exercises.

## Topological layers

| Layer | Modules available | Prerequisites reached |
| --- | --- | --- |
| 0 | **M0** Orientation, Notation & Study Method | High-school algebra |
| 1 | **M1** Algebra, Functions & Precalculus; **M2** Sets, Logic, Proofs & Combinatorics | M0 |
| 2 | **M3** Vector Spaces & Linear Maps; **M9** Single-Variable Calculus & Analysis Foundations | M1, M2 |
| 3 | **M4** Matrices, Linear Systems & Matrix Algebra | M3 |
| 4 | **M5** Inner Products, Norms, Geometry & Orthogonality; **M10** Multivariable Calculus & Vector Analysis; **M13** Probability Foundations | M5: M4; M10: M9 + M3 + M4; M13: M9 + M4 + M2 |
| 5 | **M6** Eigenvalues, Spectral Theory & SVD; **M8** Tensor Algebra & Multilinear Maps; **M14** Measure Theory & Rigorous Probability | M6: M5; M8: M4 + M5; M14: M13 + M9 + M2 |
| 6 | **M7** Quadratic Forms, Matrix Norms & Conditioning; **M11** Differential Equations & Dynamical Systems; **M12** Matrix Calculus & Automatic Differentiation Theory; **M16** Information Theory & Divergences; **M17** Concentration Inequalities & High-Dimensional Probability; **M24** Functional Analysis, Hilbert Spaces & Kernels; **M26** Fourier Analysis & Spectral Methods | M7: M6; M11: M9 + M10 + M6; M12: M10 + M8 + M4; M16: M14; M17: M14 + M6; M24: M6 + M14 + M5; M26: M9 + M10 + M6 |
| 7 | **M15** Statistics & Estimation Theory; **M19** Convex Analysis & Optimization Foundations; **M22** Stochastic Processes, Brownian Motion & Stochastic Calculus; **M25** Differential Geometry & Information Geometry | M15: M14 + M12; M19: M7 + M10 + M12; M22: M14 + M11; M25: M10 + M12 + M16 + M6 |
| 8 | **M18** Statistical Learning Theory; **M20** Optimization Algorithms & Convergence Theory; **M23** Optimal Transport & Wasserstein Geometry; **M27** Calculus of Variations & Optimal Control | M18: M15 + M17; M20: M19; M23: M14 + M19 + M16; M27: M11 + M19 + M10 |
| 9 | **M21** Stochastic & Non-Convex Optimization | M20 + M14 |

The layer table is the topological order. One valid linear path is `M0 → M1 → M2 → M3 → M4 → M5 → M6 → M7 → M8 → M9 → M10 → M11 → M12 → M13 → M14 → M15 → M16 → M17 → M18 → M19 → M20 → M21 → M22 → M23 → M24 → M25 → M26 → M27`; parallel branches are allowed by the layer table.

## Module dependency summary

| Module | Direct prerequisites | Unlocks |
| --- | --- | --- |
| M0 Orientation, Notation & Study Method | — | M1, M2 |
| M1 Algebra, Functions & Precalculus | M0 | M3, M9 |
| M2 Sets, Logic, Proofs & Combinatorics | M0 | M3, M9, M13, M14 |
| M3 Vector Spaces & Linear Maps | M1, M2 | M4, M10 |
| M4 Matrices, Linear Systems & Matrix Algebra | M3 | M5, M8, M10, M12, M13 |
| M5 Inner Products, Norms, Geometry & Orthogonality | M4 | M6, M8, M24 |
| M6 Eigenvalues, Spectral Theory & SVD | M5 | M7, M11, M17, M25, M26 |
| M7 Quadratic Forms, Matrix Norms & Conditioning | M6 | M19 |
| M8 Tensor Algebra & Multilinear Maps | M4, M5 | M12 |
| M9 Single-Variable Calculus & Analysis Foundations | M1, M2 | M10, M11, M13, M14, M26 |
| M10 Multivariable Calculus & Vector Analysis | M9, M3, M4 | M11, M12, M19, M25, M26, M27 |
| M11 Differential Equations & Dynamical Systems | M9, M10, M6 | M22, M27 |
| M12 Matrix Calculus & Automatic Differentiation Theory | M10, M8, M4 | M15, M19, M25 |
| M13 Probability Foundations | M9, M4, M2 | M14 |
| M14 Measure Theory & Rigorous Probability | M13, M9, M2 | M15, M16, M17, M21, M22, M23, M24 |
| M15 Statistics & Estimation Theory | M14, M12 | M18 |
| M16 Information Theory & Divergences | M14 | M23, M25 |
| M17 Concentration & High-Dimensional Probability | M14, M6 | M18 |
| M18 Statistical Learning Theory | M15, M17 | — |
| M19 Convex Analysis & Optimization Foundations | M7, M10, M12 | M20, M23, M27 |
| M20 Optimization Algorithms & Convergence Theory | M19 | M21 |
| M21 Stochastic & Non-Convex Optimization | M20, M14 | — |
| M22 Stochastic Processes, Brownian Motion & Stochastic Calculus | M14, M11 | — |
| M23 Optimal Transport & Wasserstein Geometry | M14, M19, M16 | — |
| M24 Functional Analysis, Hilbert Spaces & Kernels | M6, M14, M5 | — |
| M25 Differential Geometry & Information Geometry | M10, M12, M16, M6 | — |
| M26 Fourier Analysis & Spectral Methods | M9, M10, M6 | — |
| M27 Calculus of Variations & Optimal Control | M11, M19, M10 | — |

---

## M0 — Orientation, Notation & Study Method

**Prerequisites:** high-school algebra.  
**Goal:** learn how to read, prove and apply mathematical statements, and set up a productive theory-plus-experiment workflow without a programming course.

- **L0.1** Why deep math for DL: what theory buys you when reading papers; map of the course and how ML applications appear as exercises.
- **L0.2** Mathematical notation: sets, tuples, indices, functions/maps, vectors/matrices/tensors as typed objects, sums/products, quantifiers, approximations, big-O notation.
- **L0.3** How to study: definitions ↔ theorems ↔ examples ↔ counterexamples, active recall, reading a theorem statement, spotting assumptions and edge cases.
- **L0.4** Computational laboratory (not Python instruction): Python/NumPy/PyTorch as tools to check formulas, run toy experiments and reproduce simple calculations; reproducibility and numerical sanity checks.
- **Checkpoint:** translate a formula from an ML paper into precise notation, list its assumptions, and write a numerical plan to verify it.

---

## M1 — Algebra, Functions & Precalculus

**Prerequisites:** M0.  
**Goal:** make high-school algebra fluent and add the precalculus tools used throughout the course.

- **L1.1** Real numbers, order, intervals, inequalities, absolute value, powers, roots, exponents and logarithms.
- **L1.2** Functions: domain/range, composition, inverses, graphs/transformations; polynomial, rational, exponential and logarithmic functions.
- **L1.3** Trigonometry and complex numbers: unit circle, radians, identities, polar form, Euler's formula and rotations (needed for positional encodings and spectral methods).
- **L1.4** Sequences, limits of sequences, series, summation/product notation, binomial theorem and convergence intuition.
- **L1.5** Coordinate geometry, conic sections and parametric curves — geometric preparation for vectors and quadratic forms.
- **Checkpoint:** solve equations/inequalities, analyze functions and graphs, compute with complex/trigonometric forms, and evaluate simple series; practical exercise: recognize geometric series and normalization constants appearing in ML formulas.

---

## M2 — Sets, Logic, Proofs & Combinatorics

**Prerequisites:** M0.  
**Goal:** be comfortable with rigorous statements, proofs and counting arguments used in theory papers.

- **L2.1** Sets, operations, relations, functions as maps, cardinality, countable and uncountable sets.
- **L2.2** Propositional and predicate logic, quantifiers, implication/equivalence, direct/contrapositive/contradiction proofs.
- **L2.3** Mathematical induction, well-ordering, recursive definitions and strong induction.
- **L2.4** Combinatorics: permutations, combinations, binomial identities, inclusion–exclusion, pigeonhole principle.
- **L2.5** Asymptotics: big-O, Ω, Θ, little-o, growth rates, and reading complexity/counting statements in papers.
- **Checkpoint:** prove set/logic identities and inequalities, compute counting examples, analyze the complexity of a short algorithm, and negate/verify quantified statements about limits and convergence.

---

## M3 — Vector Spaces & Linear Maps

**Prerequisites:** M1, M2.  
**Goal:** build linear algebra coordinate-free first, then connect it to matrix computations and high-dimensional data.

- **L3.1** Vector spaces over R and C, subspaces, linear combinations, span, generating sets.
- **L3.2** Linear independence, bases, dimension, coordinates, isomorphism and change of basis.
- **L3.3** Linear maps, matrix representations, kernel/image, rank–nullity theorem, injective/surjective/invertible maps.
- **L3.4** Affine spaces and affine maps; quotient spaces (overview) and dual spaces (preview of covectors/tensors).
- **L3.5** Direct sums, invariant subspaces and projections (preview of spectral theory).
- **Checkpoint:** prove dimension/rank identities, find bases and matrix representations, characterize kernel/image of maps; practical exercise: derive input/output/parameter shapes of linear transformations and feature maps.

---

## M4 — Matrices, Linear Systems & Matrix Algebra

**Prerequisites:** M3.  
**Goal:** become fluent with matrix algebra, elimination and determinants as both computation and structural theory.

- **L4.1** Matrix operations, transpose, special matrices, block matrices, powers, non-commutativity, trace and determinant preview.
- **L4.2** Linear systems, Gaussian elimination, row reduction, inverse, rank, determinants and invertibility criteria.
- **L4.3** Determinants as multilinear alternating forms, permutation/Leibniz formulas, volume and orientation, cofactor expansion.
- **L4.4** LU decomposition, matrix identities, block inversion, matrix functions and matrix exponential preview.
- **L4.5** Matrix equations, Kronecker products (preview), vectorization and affine/coordinate transformations.
- **Checkpoint:** perform small Gaussian elimination/LU/inverse/determinant computations by hand and in NumPy; prove rank/trace/determinant identities; practical exercise: analyze matrix algebra in a transformer projection or residual path symbolically.

---

## M5 — Inner Products, Norms, Geometry & Orthogonality

**Prerequisites:** M4.  
**Goal:** equip vector spaces with geometry: angles, lengths, distances, projections and least squares.

- **L5.1** Inner products, Cauchy–Schwarz, angles, orthogonality, Hermitian/complex inner products and Hilbert-space preview.
- **L5.2** Norms: L1/L2/general p-norms/infinity norms, distances, unit balls, dual norms, equivalence of norms in finite dimensions.
- **L5.3** Orthogonal bases, Gram–Schmidt, QR decomposition, orthogonal/unitary matrices and their determinant/volume properties.
- **L5.4** Orthogonal projections, best approximation, least squares, normal equations and the pseudoinverse.
- **L5.5** Orthogonal complements, fundamental theorem of linear algebra, subspace geometry and distance-to-subspace formula.
- **Checkpoint:** prove Cauchy–Schwarz and norm bounds, implement QR/least squares, project onto subspaces; practical exercise: derive least-squares/ridge-like solutions and analyze norm geometry in regularization exercises.

---

## M6 — Eigenvalues, Spectral Theory & SVD

**Prerequisites:** M5.  
**Goal:** understand the spectral structure of matrices and operators and its geometric meaning.

- **L6.1** Eigenvalues/eigenvectors, characteristic polynomial, eigenspaces, algebraic/geometric multiplicity and diagonalizability.
- **L6.2** Schur triangularization, Jordan normal form (statement/intuition), matrix functions, powers and stability intuition.
- **L6.3** Symmetric/Hermitian matrices, spectral theorem, orthogonal diagonalization, Rayleigh quotient, Courant–Fischer min–max.
- **L6.4** Singular value decomposition, singular subspaces, geometric interpretation, rank and Eckart–Young low-rank approximation.
- **L6.5** Pseudoinverse, generalized eigendecomposition, Hermitian positive definiteness preview, matrix perturbation intuition.
- **Checkpoint:** compute eig/SVD and prove Rayleigh quotient bounds, derive Eckart–Young consequences; practical exercise: analyze low-rank adaptation/factorization and spectral properties of embeddings/covariance matrices.

---

## M7 — Quadratic Forms, Matrix Norms & Conditioning

**Prerequisites:** M6.  
**Goal:** master the quadratic/norm geometry behind Hessians, covariances, stability and matrix inequalities.

- **L7.1** Quadratic forms, symmetric/positive-definite/semidefinite matrices, Sylvester criterion, principal minors and Cholesky decomposition.
- **L7.2** Ellipsoids, generalized eigenvalues, simultaneous diagonalization, matrix square roots and whitening.
- **L7.3** Matrix norms: operator/spectral, Frobenius, nuclear, induced norms; inequalities and nuclear-norm convexity preview.
- **L7.4** Condition number, perturbation sensitivity, Weyl/Davis–Kahan bounds (statements/applications) and stability of linear systems.
- **L7.5** Matrix/vector inequalities: Hölder, Young, AM–GM, trace inequalities (von Neumann), PSD ordering and matrix means.
- **Checkpoint:** classify quadratic forms, compute norms/condition numbers/Cholesky, bound perturbations; practical exercise: analyze Hessian/covariance conditioning and anisotropy of optimization landscapes.

---

## M8 — Tensor Algebra & Multilinear Maps

**Prerequisites:** M4, M5.  
**Goal:** represent multilinear objects and computations rigorously, bridging coordinates, shapes and contractions.

- **L8.1** Tensors as multilinear maps, tensor products, dual spaces and coordinate transformations; covariant/contravariant intuition.
- **L8.2** Index notation and Einstein summation; contractions, partial traces, reshaping, transposes/permutations and broadcasting semantics.
- **L8.3** Symmetric and antisymmetric tensors, exterior algebra preview, Levi-Civita symbol and determinants as alternating tensors.
- **L8.4** Tensor rank/decompositions (CP, Tucker, matricization) and contractions complexity; batched operations and einsum.
- **L8.5** Bilinear forms, kernels as tensors and tensor networks preview (factors, contraction diagrams).
- **Checkpoint:** prove index identities, implement einsum for batched matrix/tensor operations and convolution-as-contraction; practical exercise: express attention-like bilinear forms and batched projections in index notation with verified shapes.

---

## M9 — Single-Variable Calculus & Analysis Foundations

**Prerequisites:** M1, M2.  
**Goal:** build rigorous one-variable calculus and the analysis language used in convergence and probability.

- **L9.1** Real numbers, completeness, sup/inf, sequences, limits, Cauchy sequences, subsequences and Bolzano–Weierstrass.
- **L9.2** Continuity, uniform continuity, intermediate value and extreme value theorems, compactness in R.
- **L9.3** Derivatives, differentiability, rules, mean value theorems, L'Hôpital, Taylor polynomials with remainder.
- **L9.4** Series: convergence tests, absolute/conditional convergence, power series, radius of convergence, uniform convergence basics.
- **L9.5** Riemann integration, fundamental theorem, improper integrals, integration techniques and numerical integration.
- **L9.6** Elementary differential equations preview (separable/linear), exponential growth/decay and asymptotic reasoning.
- **Checkpoint:** prove limits/continuity/Taylor error/convergence statements, compute derivatives/integrals/series; practical exercise: prove convergence of a recursive sequence from an optimization/iteration algorithm.

---

## M10 — Multivariable Calculus & Vector Analysis

**Prerequisites:** M9, M3, M4.  
**Goal:** handle functions of many variables, vector fields, Jacobians and integral theorems needed for probability and continuous models.

- **L10.1** Topology of R^n, open/closed sets, compactness, sequences, continuity and limits in several variables.
- **L10.2** Partial derivatives, differentiability, total derivative, Jacobian, Hessian, chain rule and directional derivatives.
- **L10.3** Implicit and inverse function theorems, local diffeomorphisms, change of variables and Jacobian determinant.
- **L10.4** Second-order Taylor expansion, critical points, Hessian classification, level sets, gradient geometry and convexity preview.
- **L10.5** Multiple integrals: Fubini, change of variables, polar/spherical coordinates and expectation/volume integrals.
- **L10.6** Vector calculus: line/surface integrals, divergence, curl, Laplacian, Green/Stokes/divergence theorems and integration by parts.
- **Checkpoint:** compute gradients/Jacobians/Hessians, classify critical points, change integration variables; practical exercise: derive the multivariate chain rule for composed layers and pushforward density formula for invertible flows as calculus exercises.

---

## M11 — Differential Equations & Dynamical Systems

**Prerequisites:** M9, M10, M6.  
**Goal:** understand continuous-time dynamics, flows and change of variables along solutions.

- **L11.1** First-order ODEs: separable, linear, integrating factors, initial value problems, existence/uniqueness (Picard–Lindelöf statement).
- **L11.2** Linear systems, matrix exponential, eigenvalues and stability, phase portraits, linearization of nonlinear systems.
- **L11.3** Nonlinear ODEs: fixed points, Lyapunov stability, limit sets/attractors and invariant manifolds (intuition).
- **L11.4** Flows/diffeomorphisms, pullback/pushforward, continuity equation and Jacobian determinant along a flow.
- **L11.5** Numerical ODE methods: Euler, Runge–Kutta, stability regions, step-size/order tradeoffs and stiff equations.
- **L11.6** Control/variational preview: adding controls to ODEs and optimal trajectories (connects to M27).
- **Checkpoint:** solve/linearize ODEs, classify fixed points, simulate flows and compute flow Jacobians; practical exercise: derive the change-of-variables formula and continuity equation used for continuous-time generative models/neural ODEs.

---

## M12 — Matrix Calculus & Automatic Differentiation Theory

**Prerequisites:** M10, M8, M4.  
**Goal:** differentiate vector/matrix maps rigorously and understand reverse-mode AD as applied chain rule.

- **L12.1** Vector/matrix derivatives, layout conventions, Fréchet derivatives, differentials and trace/Frobenius methods.
- **L12.2** Gradients/Jacobians of linear maps, quadratic forms, norms, determinants, log-det, inverse and spectral functions.
- **L12.3** Higher-order derivatives, Hessians, Hessian-vector products, Jacobian products, divergence and Laplacian of vector fields.
- **L12.4** Automatic differentiation theory: computation graphs as DAGs, forward vs reverse mode, complexity/memory, exactness and gradient checking.
- **L12.5** Implicit differentiation, reparameterization, pullback formulas and change-of-variables Jacobians.
- **L12.6** Structured derivatives: softmax, log-sum-exp, matrix functions and derivative identities used in paper derivations.
- **Checkpoint:** derive/log-det/inverse/softmax Jacobians and implement a tiny reverse-mode AD engine with numerical gradient checks; practical exercise: derive backpropagation for a multilayer network, attention and normalization layers as matrix-calculus exercises.

---

## M13 — Probability Foundations

**Prerequisites:** M9, M4, M2.  
**Goal:** build probabilistic modeling and expectation/covariance tools before moving to measure theory.

- **L13.1** Probability spaces (intuitive/discrete), axioms, conditional probability, independence, Bayes' rule and counting.
- **L13.2** Random variables, PMF/PDF/CDF, joint/marginal/conditional distributions, transformations and Jacobian formula.
- **L13.3** Expectation, variance, covariance, moments, Markov/Chebyshev/Jensen inequalities and conditional expectation intuition.
- **L13.4** Standard distributions: Bernoulli, categorical, binomial, uniform, Gaussian (univariate/multivariate), exponential, Poisson, beta/Gamma/Dirichlet preview.
- **L13.5** Sums and convolution, generating/moment-generating functions, law of large numbers, central limit theorem, Monte Carlo basics.
- **L13.6** Random vectors, covariance matrices, multivariate Gaussian geometry (eigen/SVD view), uncorrelatedness vs independence.
- **Checkpoint:** solve Bayesian/conditional problems, derive transformations, compute expectations/covariances, simulate LLN/CLT and Gaussian sampling; practical exercise: derive Gaussian KL/cross-entropy and analyze covariance structure.

---

## M14 — Measure Theory & Rigorous Probability

**Prerequisites:** M13, M9, M2.  
**Goal:** provide the rigorous foundation required by advanced probability, statistical learning theory and stochastic calculus papers.

- **L14.1** Sigma-algebras, measurable spaces/functions, Borel sets, generated sigma-algebras and random variables as measurable maps.
- **L14.2** Measures, Lebesgue measure, integration, monotone/dominated convergence, Fatou's lemma, Fubini/Tonelli.
- **L14.3** Lp spaces, modes of convergence (a.s., in probability, in Lp, in distribution) and their relationships.
- **L14.4** Radon–Nikodym theorem, densities, change of measure/variables, pushforward measures and absolute continuity.
- **L14.5** Conditional expectation rigorously, filtrations, product spaces, independence of sigma-algebras, Kolmogorov extension (statement).
- **L14.6** Characteristic functions, Fourier inversion preview, Gaussian measures and convergence of random series (brief).
- **Checkpoint:** apply convergence theorems, compute conditional expectations via Radon–Nikodym, transform measures; practical exercise: derive change-of-measure/pushforward formulas used in diffusion and importance-sampling derivations.

---

## M15 — Statistics & Estimation Theory

**Prerequisites:** M14, M12.  
**Goal:** build the mathematical theory of estimation, likelihood, Bayesian inference and linear models.

- **L15.1** Sampling, statistics, estimators, bias/variance/MSE, consistency and asymptotic normality.
- **L15.2** Sufficient statistics, exponential families, Fisher information, Cramér–Rao bound and efficiency.
- **L15.3** Maximum likelihood, score function, observed/expected Fisher information and asymptotic MLE theory.
- **L15.4** Bayesian inference: priors/posteriors, conjugacy, MAP, Bayes estimators, credible intervals and marginal likelihood/evidence.
- **L15.5** Hypothesis testing, Neyman–Pearson lemma, confidence intervals, p-values, multiple testing basics and bootstrap.
- **L15.6** Linear models statistically: multivariate normal, normal equations, Gauss–Markov theorem, bias–variance decomposition.
- **L15.7** Nonparametric/empirical risk basics and model-selection information criteria (AIC/BIC) as statistics applications.
- **Checkpoint:** derive MLEs/Fisher information/Cramér–Rao, conjugate posteriors and linear-model estimators; practical exercise: derive cross-entropy as MLE and Gaussian-prior MAP as L2 regularization.

---

## M16 — Information Theory & Divergences

**Prerequisites:** M14.  
**Goal:** formalize information, uncertainty and distances between distributions.

- **L16.1** Self-information, entropy, conditional/joint entropy, chain rules, KL divergence, cross-entropy and mutual information.
- **L16.2** Gibbs inequality, data-processing inequality, Fano's inequality, Pinsker's inequality (statements) and channel capacity basics.
- **L16.3** f-divergences, variational (Fenchel/Donsker–Varadhan) representations, Rényi divergences and α-divergences.
- **L16.4** Variational inference mathematics: ELBO, free energy, KL decompositions and variational bounds.
- **L16.5** Rate–distortion/intrinsic information preview, information-theoretic generalization bounds (overview) and entropy estimation.
- **L16.6** Comparative exercises: KL vs Jensen–Shannon vs TV vs Wasserstein behavior on concrete examples; perplexity and calibrated predictive distributions.
- **Checkpoint:** prove Gibbs/data-processing, compute divergences/entropy analytically and numerically, derive ELBO; practical exercise: connect cross-entropy, KL regularization and mutual information estimation to paper objectives.

---

## M17 — Concentration Inequalities & High-Dimensional Probability

**Prerequisites:** M14, M6.  
**Goal:** obtain quantitative tail and concentration bounds needed for learning theory and random matrix arguments.

- **L17.1** Tail bounds, Markov/Chebyshev, Chernoff method, moment generating functions, sub-Gaussian and sub-exponential variables.
- **L17.2** Hoeffding, Bernstein, Bennett, McDiarmid's bounded-differences inequality and Azuma–Hoeffding for martingales.
- **L17.3** Union bounds, epsilon-nets, covering numbers, high-dimensional volume and concentration of measure on spheres/Gaussians.
- **L17.4** Matrix concentration: matrix Chernoff/Bernstein, spectral norm bounds and random matrices (Wigner/Marchenko–Pastur statements).
- **L17.5** Random projections: Johnson–Lindenstrauss lemma, Gaussian/Rademacher embeddings and sketching basics.
- **L17.6** Metric entropy/chaining preview and application to uniform deviations of empirical processes.
- **Checkpoint:** prove Hoeffding and union-bound arguments, compute sub-Gaussian parameters, verify JL/covering bounds; practical exercise: bound the deviation of an empirical risk/average gradient.

---

## M18 — Statistical Learning Theory

**Prerequisites:** M15, M17.  
**Goal:** understand why and how models generalize mathematically, from uniform convergence to VC and Rademacher theory.

- **L18.1** Learning framework: hypothesis classes, loss/risk, empirical risk minimization, generalization gap and uniform convergence.
- **L18.2** PAC learning, finite classes, sample complexity, consistent learners and agnostic PAC.
- **L18.3** VC dimension, growth functions, Sauer–Shelah lemma and VC generalization bounds.
- **L18.4** Rademacher complexity, symmetrization, contraction lemma, covering-number and margin bounds.
- **L18.5** Algorithmic stability, PAC-Bayes (introduction), and limits/failures of uniform convergence.
- **L18.6** Modern theory connections: norm-based neural network bounds, RKHS/NTK preview, implicit bias and double-descent phenomena (overview).
- **Checkpoint:** compute VC dimensions for intervals/halfspaces, outline Sauer/VC and Rademacher bounds; practical exercise: derive a norm-based generalization bound for a simple linear/neural model.

---

## M19 — Convex Analysis & Optimization Foundations

**Prerequisites:** M7, M10, M12.  
**Goal:** master convex geometry, duality, optimality conditions and the mathematical structure of smooth optimization.

- **L19.1** Convex sets/functions, preserving operations, epigraphs, sublevel sets, Jensen and basic convex calculus.
- **L19.2** Subgradients/subdifferentials, monotonicity, Fenchel conjugates, biconjugation and strong/weak duality.
- **L19.3** Separation theorems, support functions, Farkas lemma and Sion minimax; LP duality.
- **L19.4** Lagrange multipliers, KKT conditions, constraint qualifications and primal-dual optimality.
- **L19.5** Smoothness, Lipschitz gradients, strong convexity, Polyak–Łojasiewicz condition and quadratic reference examples.
- **L19.6** Proximal operators, proximal mapping calculus and convex relaxations (dual norms, nuclear norm, Lasso/SVM duality exercises).
- **Checkpoint:** prove convexity and KKT conditions, compute Fenchel conjugates/proximal operators and solve small duals; practical exercise: derive SVM and Lasso duals and analyze L2/L1 norm geometry.

---

## M20 — Optimization Algorithms & Convergence Theory

**Prerequisites:** M19.  
**Goal:** analyze first-order, accelerated, proximal and second-order optimization algorithms with explicit rates.

- **L20.1** Gradient descent for smooth convex/nonconvex functions, descent lemma, step-size choices and convergence rates.
- **L20.2** Accelerated methods: heavy-ball momentum, Nesterov acceleration, O(1/k²) and linear convergence under strong convexity.
- **L20.3** Subgradient, projected and proximal-gradient methods for nonsmooth/composite convex optimization.
- **L20.4** Second-order and quasi-Newton methods: Newton, BFGS/L-BFGS, Gauss–Newton, trust-region intuition.
- **L20.5** Coordinate descent, conjugate gradient, mirror descent and Frank–Wolfe (overview and guarantees).
- **L20.6** Duality algorithms: augmented Lagrangian, ADMM, primal-dual methods and Sinkhorn preview.
- **L20.7** Lower-bound theory and oracle complexity; log-concavity/self-concordance preview.
- **Checkpoint:** prove GD decay and convergence under strong convexity, implement Nesterov/proximal methods, compare condition-number effects; practical exercise: analyze convergence and step-size stability on quadratic loss models.

---

## M21 — Stochastic & Non-Convex Optimization

**Prerequisites:** M20, M14.  
**Goal:** understand stochastic gradients, adaptive optimizers, variance reduction and non-convex landscapes in modern theory papers.

- **L21.1** Stochastic gradients, unbiasedness, mini-batch variance and SGD convergence in convex/strongly convex/nonconvex settings.
- **L21.2** Variance reduction: SVRG, SAGA, SARAH, importance sampling and finite-sum structure.
- **L21.3** Adaptive methods: AdaGrad, RMSProp, Adam/AdamW; regret analyses, coordinate-wise scaling and implicit bias.
- **L21.4** Non-convex landscape: critical points, strict saddle property, perturbed/noisy GD escape and PL-condition rates.
- **L21.5** Momentum/stochastic heavy-ball, Polyak averaging, high-probability convergence and martingale concentration applications.
- **L21.6** Implicit regularization, edge-of-stability/mean-field intuitions and stochastic second-order methods (overview, paper-reading lens).
- **Checkpoint:** derive SGD variance/convergence bounds, implement SGD/momentum/Adam and compare on a small non-convex example; practical exercise: analyze Adam bias correction and explain why step sizes/adaptive scaling matter.

---

## M22 — Stochastic Processes, Brownian Motion & Stochastic Calculus

**Prerequisites:** M14, M11.  
**Goal:** provide the stochastic-process and Itô-calculus language used in diffusion models, stochastic optimization and continuous-time theory.

- **L22.1** Stochastic processes, filtrations, Markov chains, transition kernels, stationary distributions and mixing/ergodicity.
- **L22.2** Martingales, optional stopping, martingale inequalities and Doob decomposition (intro).
- **L22.3** Brownian motion: construction/intuition, properties, quadratic variation and Lévy characterization (statement).
- **L22.4** Itô integral, Itô's lemma, stochastic differential equations and Euler–Maruyama approximation.
- **L22.5** Fokker–Planck and Kolmogorov equations, Langevin dynamics, Ornstein–Uhlenbeck process and stationary distributions.
- **L22.6** Girsanov theorem, change of measure, Feynman–Kac formula and score-matching/PDE connections (math view).
- **L22.7** Numerical SDE methods, weak/strong convergence and Monte Carlo estimation of expectations (brief).
- **Checkpoint:** verify martingale properties, solve the OU process, derive the Fokker–Planck equation and simulate an SDE; practical exercise: derive forward/reverse diffusion dynamics and change-of-measure formulas as stochastic-calculus exercises.

---

## M23 — Optimal Transport & Wasserstein Geometry

**Prerequisites:** M14, M19, M16.  
**Goal:** understand the geometry of moving probability mass and divergence notions used in generative modeling and theory papers.

- **L23.1** Transport maps/plans, Monge vs Kantorovich problems, p-Wasserstein distances and basic properties.
- **L23.2** Kantorovich duality, c-transforms, Brenier's theorem and optimal map structure for quadratic cost.
- **L23.3** Wasserstein geometry: geodesics, Benamou–Brenier dynamic formulation, continuity equation and metric structure.
- **L23.4** Entropic regularization, Sinkhorn algorithm, convergence, debiasing and computational exercises.
- **L23.5** Divergence comparisons (KL/JS/TV/Wasserstein), Wasserstein barycenters and gradient flows/JKO scheme (overview).
- **L23.6** Duality applications: WGAN objective, transport-based bounds and distributionally robust optimization (paper-reading exercises).
- **Checkpoint:** compute 1D Wasserstein distances, prove finite Kantorovich duality, implement Sinkhorn and compare divergence behaviors; practical exercise: analyze KL vs Wasserstein sensitivity to support mismatch.

---

## M24 — Functional Analysis, Hilbert Spaces & Kernels

**Prerequisites:** M6, M14, M5.  
**Goal:** extend linear algebra to infinite-dimensional spaces and build the RKHS/kernel theory behind kernels, Gaussian processes and NTK papers.

- **L24.1** Metric/normed/Banach spaces, completeness, contractions/Banach fixed point, compactness and Baire category (intro).
- **L24.2** Hilbert spaces, orthogonal projections, Riesz representation, orthonormal bases, Parseval and separable spaces.
- **L24.3** Bounded operators, operator norms, adjoints, compact operators and spectral theorem for self-adjoint compact operators.
- **L24.4** Positive-definite kernels, feature maps, Mercer's theorem and reproducing kernel Hilbert spaces (RKHS).
- **L24.5** Representer theorem, kernel ridge regression, Gaussian processes, kernel mean embeddings and MMD.
- **L24.6** Approximation theory, dense subspaces, weak convergence preview and infinite-dimensional quadratic optimization.
- **Checkpoint:** prove projection/Riesz/representer results, verify kernel positive-definiteness; practical exercise: derive kernel ridge regression and GP posterior formulas, and interpret NTK/feature maps as Hilbert-space objects.

---

## M25 — Differential Geometry & Information Geometry

**Prerequisites:** M10, M12, M16, M6.  
**Goal:** understand manifolds and curved parameter spaces used in natural gradients, Riemannian optimization and geometry-of-learning papers.

- **L25.1** Smooth manifolds, tangent/cotangent spaces, differential maps, vector fields, submanifolds and embeddings.
- **L25.2** Riemannian metrics, geodesics, connections, curvature intuition, Riemannian gradient and Hessian.
- **L25.3** Lie groups/algebras basics, rotations/SO(3), exponential/logarithmic maps and constrained manifolds.
- **L25.4** Statistical manifolds: Fisher information metric, exponential families and dual/α-connections.
- **L25.5** Natural gradient, invariance, mirror descent geometry and relation to Wasserstein geometry (contrast).
- **L25.6** Manifold hypothesis and dimensionality-reduction geometry (PCA, MDS, Isomap intuition) as application exercises.
- **Checkpoint:** compute metrics/geodesics on the sphere and Fisher metric for common families, implement natural-gradient updates; practical exercise: analyze parameterization-invariant optimization on exponential families.

---

## M26 — Fourier Analysis & Spectral Methods

**Prerequisites:** M9, M10, M6.  
**Goal:** understand frequency-domain analysis, convolution operators and spectral diagonalization used across signal, convolution and sequence-model papers.

- **L26.1** Fourier series, trigonometric orthogonality, convergence in L2 and Dirichlet/Gibbs phenomena.
- **L26.2** Fourier transform, inverse and properties (shift, scaling, derivatives), convolution theorem, Parseval/Plancherel and uncertainty principle.
- **L26.3** Discrete Fourier transform, FFT algorithm/complexity, circular convolution, sampling theorem and aliasing.
- **L26.4** Convolution as Toeplitz/circulant operator; spectral diagonalization and eigenvalue/eigenvector structure.
- **L26.5** Time–frequency/wavelet preview, short-time Fourier transform and spectral filtering.
- **L26.6** Spectral methods for PDEs/heat kernels (brief) and applications/exercises: convolution kernels, sinusoidal positional encodings, state-space models and spectral bias of neural training.
- **Checkpoint:** compute DFT/FFT and diagonalize a circulant convolution, prove convolution theorem; practical exercise: analyze convolution/attention positional encodings and spectral properties of kernels.

---

## M27 — Calculus of Variations & Optimal Control

**Prerequisites:** M11, M19, M10.  
**Goal:** optimize over function spaces and trajectory spaces, connecting variational principles to flows, optimal transport and control.

- **L27.1** Functionals, variations, Euler–Lagrange equation, natural boundary conditions and first variation.
- **L27.2** Second variation, convexity of functionals, direct methods/coercivity intuition and Noether's theorem (brief).
- **L27.3** Legendre transform, Hamiltonian formulation, canonical equations and Hamilton–Jacobi–Bellman (HJB).
- **L27.4** Optimal control, Pontryagin maximum principle, dynamic programming/value functions and LQR example.
- **L27.5** Variational connections: geodesics/geodesic equation, Benamou–Brenier dynamic OT and flow-based/control objectives.
- **L27.6** Variational inference/ELBO as a variational problem and mean-field approximation (math viewpoint).
- **Checkpoint:** solve Euler–Lagrange and simple HJB/LQR problems, derive the geodesic equation; practical exercise: write the Benamou–Brenier and flow-matching objectives as calculus-of-variations problems.
