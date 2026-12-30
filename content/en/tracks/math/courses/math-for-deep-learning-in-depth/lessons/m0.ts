import { callout, definition, example, formula, homework, interactive, list, p, quiz, steps, table } from "@/lib/course/blocks";
import type { Lesson, Module } from "@/lib/course/types";

const t = String.raw;

const lessons: Lesson[] = [
    {
        id: "L0.1",
        slug: "why-deep-math",
        title: "Why Deep Math for Deep Learning",
        description: "What theory buys you when you read a paper, how modern DL uses mathematics, and how this course turns ML into applied math exercises.",
        durationMinutes: 12,
        level: "beginner",
        objectives: [
            t`Explain the difference between using a model and understanding a theoretical claim about it.`,
            t`Connect common paper questions to the mathematical tools that answer them.`,
            t`Describe how theory, visuals, computation and practice fit together in every lesson.`,
        ],
        sections: [
            {
                id: "why-theory",
                title: "Using models vs. reading theory",
                blocks: [
                    p(t`It is easy to train a model without ever asking why it works. A few lines of Python can fit a neural network, and a framework will compute every gradient for you. Reading a modern ML paper is different: you meet statements about optimization, generalization, identifiability and scaling, written in a compressed mathematical language where each symbol carries assumptions.`),
                    p(t`Consider one of the most familiar lines in deep learning — the gradient descent update. It looks harmless:`),
                    formula(t`\theta_{t+1} = \theta_t - \eta \nabla_\theta \mathcal{L}(\theta_t)`, "Gradient descent — one line, many assumptions"),
                    p(t`To use this line as a practitioner you only need the shapes and signs to line up. To read a paper about momentum, adaptive step sizes, saddle-point escape or convergence rates, you need to ask: What is $\mathcal{L}$? Is it differentiable? Is it convex? Is the gradient exact or sampled? What does "converges" mean — almost surely, in expectation, or in probability? The formula is the visible part; the mathematics is the set of conditions that make its claims true.`),
                    callout("insight", "A formula is a compressed argument", t`When a paper writes $f(x) \approx f(a) + f'(a)(x-a)$, it is not merely giving an approximation. It is claiming something about how a function behaves near a point — which later becomes the chain rule, automatic differentiation and the local geometry of loss landscapes.`),
                ],
            },
            {
                id: "what-math-buys",
                title: "What mathematical theory gives you",
                blocks: [
                    p(t`Mathematics is not a collection of identities to memorize. In deep learning it does four concrete jobs: it compresses, predicts, verifies and transfers.`),
                    list([t`**Compression.** A definition such as a metric space or a probability space replaces pages of vague intuition with one precise object that many results can share.`, t`**Prediction.** If a theorem assumes strong convexity and Lipschitz gradients, the conclusion tells you the rate of convergence before you run an experiment.`, t`**Verification.** A numerical check can reveal that a derivation or implementation is wrong — a finite-difference check of a gradient is one example.`, t`**Transfer.** The same spectral theorem explains PCA, low-rank adaptation, covariance geometry and convergence of quadratic optimization.`]),
                    p(t`That last point is why a pure math course can teach deep learning without becoming a tour of architectures. The objects are reusable across models, and a paper introduces its own combination of them.`),
                    table([t`Question in a paper`, t`Mathematical tool`, t`Where it lives in this course`], [[t`Why does gradient descent converge?`, t`Convex analysis, smoothness, Lyapunov arguments`, t`M19–M21`], [t`Why does a model generalize?`, t`Probability, concentration, statistical learning theory`, t`M13–M18`], [t`Why does an attention head mix information?`, t`Linear maps, softmax, matrix calculus`, t`M3–M12`], [t`How do diffusion models transform noise?`, t`Stochastic calculus, change of variables, PDEs`, t`M10–M11, M22`], [t`Why does a low-rank update preserve behaviour?`, t`SVD, eigenvalues, perturbation theory`, t`M6–M7`]], t`ML applications are entry points into the mathematics, not separate modules.`),
                    callout("dl", "ML appears as exercises, not as a separate syllabus", t`This course does not contain standalone machine learning modules. Instead, a loss function appears as an example of convexity, a softmax Jacobian appears as a matrix-calculus exercise, and a generalization claim appears as an application of concentration inequalities.`),
                ],
            },
            {
                id: "course-map",
                title: "How this course is built",
                blocks: [
                    p(t`The course has 28 modules arranged in dependency order. Module M0 — the one in front of you — builds the language and habits. The next layers develop linear algebra, calculus, probability, optimization and the advanced theory behind modern papers, all the way through module M27.`),
                    p(t`Every topic appears only after its prerequisites, and every lesson follows a consistent rhythm: an intuition or question, a visual, a formal definition, a worked example, a common pitfall, then practice. Computation is used as a laboratory to check claims — not as a substitute for proof.`),
                    formula(t`f(x) \approx f(a) + f'(a)(x - a)`, "The local-linear idea behind derivatives, automatic differentiation and optimization"),
                    steps("How to read a lesson", [{ title: "Start with the question", text: t`Read the lesson description and objectives first. Ask yourself what you already believe about the topic and where your intuition feels uncertain.` }, { title: "Look before you formalize", text: t`Spend time with the visual or interactive lab. Change the parameters and try to predict what will happen before you drag the slider.` }, { title: "Unpack the definition", text: t`Slow down at every definition. Identify the objects, the domain, the quantifiers and the boundary cases. A definition is a contract, not a slogan.` }, { title: "Do the practice", text: t`Close the lesson and attempt the tasks before reading hints. For computational tasks, write down what you expect before running code and compare.` }]),
                ],
            },
            {
                id: "read-theorem",
                title: "A first look at reading a theorem",
                blocks: [
                    p(t`A theorem is an if–then statement with a precise domain. For example: "If a real function is differentiable at $a$, then it is continuous at $a$." The hypothesis is differentiability at $a$; the conclusion is continuity at $a$. The theorem does not say that continuity implies differentiability — and the function $f(x) = |x|$ at $a = 0$ shows why.`),
                    example("Testing the converse", t`Is it true that every continuous function is differentiable?`, { steps: [t`The function $f(x) = |x|$ is continuous at $0$ because $\lim_{x \to 0} |x| = 0 = f(0)$.`, t`To check differentiability at $0$, compare the left and right slopes: for $h>0$, $(f(0+h)-f(0))/h = 1$; for $h<0$, it is $-1$.`, t`The one-sided limits disagree, so the derivative at $0$ does not exist.`], result: t`Continuous does not imply differentiable. The converse of the theorem is false.` }),
                    callout("warning", "Circle the assumptions", t`When you meet a theorem in a paper, underline its hypotheses and ask whether the model or algorithm in the paper actually satisfies them. Most gaps between theory and practice hide in the assumptions.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`What is the main job of the hypothesis in a mathematical theorem?`, [t`It makes the theorem sound more technical, but has no effect on the conclusion.`, t`It specifies the exact conditions under which the conclusion is guaranteed to hold.`, t`It gives a numerical estimate of the theorem's runtime.`, t`It replaces the need for a proof.`], 1, t`A theorem's hypotheses are its licence conditions. Remove one and the conclusion can fail — which is why counterexamples usually target a missing hypothesis.`),
                    homework([{ title: "Translate a claim into assumptions", prompt: t`Find the gradient descent update $\theta_{t+1} = \theta_t - \eta \nabla \mathcal{L}(\theta_t)$. Write down three questions a theory paper would ask about it, and name the mathematical object each question concerns.`, criteria: [t`At least one question is about the function $\mathcal{L}$ (for example smoothness or convexity).`, t`At least one question is about the gradient $\nabla \mathcal{L}$ (exactness, stochasticity or continuity).`, t`At least one question is about the meaning of convergence.`], hint: t`Think about what a theorem needs before it can say the sequence $\theta_t$ gets close to a minimum.`, solution: t`For example: Is $\mathcal{L}$ convex? Is $\nabla \mathcal{L}$ Lipschitz? Is the gradient evaluated on the full dataset or a mini-batch? Does "converges" mean $\mathcal{L}(\theta_t) \to \mathcal{L}^*$, $\|\nabla \mathcal{L}(\theta_t)\| \to 0$, or almost-sure convergence of the iterates?` }, { title: "Find a counterexample", prompt: t`The statement "Every function that is continuous at a point is differentiable there" is false. Give a counterexample and explain which limit fails.`, criteria: [t`The function is explicitly defined.`, t`Continuity is checked at the chosen point.`, t`The difference quotient is computed from both sides and shown to disagree.`], solution: t`$f(x)=|x|$ at $0$: continuous since $|x| \to 0$, but the difference quotient is $1$ for $h>0$ and $-1$ for $h<0$.` }], t`Practice: read like a theorist`),
                ],
            },
        ],
        takeaway: "Deep learning papers are arguments, not just recipes. The rest of this course teaches the objects, language and proof habits needed to reconstruct those arguments — and to notice when they break.",
    },
    {
        id: "L0.2",
        slug: "mathematical-notation",
        title: "Mathematical Notation",
        description: "Sets, tuples, maps, indices, sums, products and quantifiers: the notation that ML papers assume you can read fluently.",
        durationMinutes: 16,
        level: "beginner",
        objectives: [
            t`Read and write sets, tuples, products and maps without ambiguity.`,
            t`Distinguish an object's type from its value: scalars, vectors, matrices, tensors and shapes.`,
            t`Decode indexed sums, products and quantified statements such as limits and definitions.`,
        ],
        sections: [
            {
                id: "sets-tuples",
                title: "Sets, elements and tuples",
                blocks: [
                    p(t`A **set** is a collection of distinct objects. We write $x \in A$ when $x$ is an element of $A$, and $x \notin A$ when it is not. Standard sets include the natural numbers $\mathbb{N} = \{0,1,2,\dots\}$, the integers $\mathbb{Z}$, the rationals $\mathbb{Q}$, the real numbers $\mathbb{R}$ and the complex numbers $\mathbb{C}$.`),
                    p(t`The real line $\mathbb{R}$ is ordered: if $a < b$, then $a$ is to the left of $b$. An interval is a connected piece of the line, such as $[a,b] = \{x \in \mathbb{R} : a \le x \le b\}$ or $(a,b) = \{x \in \mathbb{R} : a < x < b\}$. The empty set is denoted $\emptyset$.`),
                    definition("Tuple and Cartesian product", t`An ordered pair $(x,y)$ records two objects in order: $(x,y)=(u,v)$ exactly when $x=u$ and $y=v$. The Cartesian product $A \times B$ is the set of all pairs with first coordinate in $A$ and second coordinate in $B$. Likewise $\mathbb{R}^n$ is the set of ordered $n$-tuples of real numbers.`, t`A \times B = \{(a,b) : a \in A,\ b \in B\}`),
                    p(t`Order matters. The pair $(1,2)$ is not the pair $(2,1)$, even though the set $\{1,2\}$ equals $\{2,1\}$. This distinction will matter constantly: a vector is an ordered tuple, while its set of coordinates is unordered.`),
                    example("Elements vs. sets", t`Let $A = \{1,2,3\}$ and $B = \{3,4\}$. List $A \cup B$, $A \cap B$, $A \setminus B$ and $A \times B$, and determine their sizes.`, { steps: [t`Union: $A \cup B = \{1,2,3,4\}$, because $4$ is in $B$ and the others are in $A$.`, t`Intersection: $A \cap B = \{3\}$, the only element common to both.`, t`Difference: $A \setminus B = \{1,2\}$, elements in $A$ that are not in $B$.`, t`Product: $A \times B$ has $3 \cdot 2 = 6$ pairs: $(1,3),(1,4),(2,3),(2,4),(3,3),(3,4)$.`], result: t`$|A \cup B| = 4$, $|A \cap B| = 1$, $|A \setminus B| = 2$, $|A \times B| = 6$.` }),
                ],
            },
            {
                id: "maps",
                title: "Functions and maps",
                blocks: [
                    p(t`A **function** (or **map**) $f : X \to Y$ assigns to every $x \in X$ exactly one value $f(x) \in Y$. The set $X$ is the domain, $Y$ is the codomain, and the image is $\{f(x) : x \in X\} \subseteq Y$.`),
                    formula(t`f : X \to Y, \quad x \mapsto f(x)`, "Domain, codomain and the rule x ↦ f(x)"),
                    p(t`The arrow $\to$ names the map between spaces; the arrow $\mapsto$ names the rule that sends a particular input to its output. For a sequence we often write $x_n$ instead of $x(n)$; both mean a function from an index set to values.`),
                    p(t`Composition applies one map after another: $(g \circ f)(x) = g(f(x))$ whenever the codomain of $f$ matches the domain of $g$. The order is right-to-left: first $f$, then $g$. Neural networks are compositions of many maps, which is why the chain rule in M12 is written with $g \circ f$ rather than a pile of primes.`),
                    table([t`Notation`, t`Meaning`, t`Example`], [[t`$f : X \to Y$`, t`A map with domain $X$ and codomain $Y$`, t`$f : \mathbb{R} \to \mathbb{R}$`], [t`$x \mapsto f(x)$`, t`The rule defining the map`, t`$x \mapsto x^2$`], [t`$g \circ f$`, t`Composition: first $f$, then $g$`, t`$(g \circ f)(x)$`], [t`$f^{-1}$`, t`Inverse map, when it exists`, t`$f(x)=2x+1$`]]),
                ],
            },
            {
                id: "indices-sums",
                title: "Indices, sums and products",
                blocks: [
                    p(t`The Greek capital sigma $\sum$ compresses repeated addition, and capital pi $\prod$ compresses repeated multiplication. The index is a dummy variable: its name does not matter, and it disappears after evaluation.`),
                    formula(t`\sum_{i=1}^{n} x_i = x_1 + x_2 + \cdots + x_n, \qquad \prod_{k=1}^{n} a_k = a_1 a_2 \cdots a_n`, "Summation and product notation"),
                    p(t`Nested sums can be evaluated in any order because finite addition is associative and commutative. It is useful to separate factors that do not depend on an inner index:`),
                    formula(t`\sum_{i=1}^{3} \sum_{j=1}^{2} i j = \left(\sum_{i=1}^{3} i\right)\left(\sum_{j=1}^{2} j\right) = 6 \cdot 3 = 18`, "Factoring a double sum"),
                    p(t`By convention the empty sum is $0$ and the empty product is $1$. These conventions make formulas work at boundary cases without special cases — for example, the geometric sum formula at $n=0$ or the product definition of a factorial at $0!$.`),
                    example("Reading a weighted average", t`Suppose a loss over $n$ examples is written $\mathcal{L} = \frac{1}{n}\sum_{i=1}^{n} \ell_i$. What does the formula mean when $n=1$? When all $\ell_i$ equal the same value $c$?`, { steps: [t`For $n=1$: $\mathcal{L} = \frac{1}{1} \ell_1 = \ell_1$.`, t`If $\ell_i = c$ for every $i$: $\frac{1}{n}\sum_{i=1}^{n} c = \frac{1}{n}(n c) = c$.`, t`The formula is the arithmetic mean of the individual losses: it aggregates many numbers into one scalar objective.`], result: t`The index packages a repeated calculation so a single symbol can be differentiated later.` }),
                ],
            },
            {
                id: "quantifiers",
                title: "Quantifiers and logical shorthand",
                blocks: [
                    p(t`Quantifiers say how many objects satisfy a statement. $\forall$ means "for all" and $\exists$ means "there exists". Order matters: $\forall x \exists y$ lets $y$ depend on $x$, while $\exists y \forall x$ requires one $y$ to work for every $x$.`),
                    formula(t`\forall x \in \mathbb{R}\ \exists y \in \mathbb{R} : y > x`, "True: choose y = x + 1"),
                    formula(t`\exists y \in \mathbb{R}\ \forall x \in \mathbb{R} : y > x`, "False: no real number is larger than every real number"),
                    p(t`The symbols $\implies$ (implies), $\iff$ (if and only if), $\neg$ (not), $\land$ (and) and $\lor$ (or) let us build statements. In definitions, "if" often means "if and only if" as a definition; in theorems, do not confuse a one-way implication with an equivalence. The full treatment of logic and negation is in M2.2.`),
                    p(t`ML papers use quantifier chains constantly. For instance, "the algorithm converges" often means: for every accuracy $\varepsilon > 0$ there exists a number of steps $N$ such that for every $t \ge N$ the error is below $\varepsilon$. Writing the order explicitly prevents ambiguity.`),
                ],
            },
            {
                id: "typed-objects",
                title: "Typed objects: scalars to tensors",
                blocks: [
                    p(t`In code, every value has a shape and a type. In papers the same idea is written by declaring the set an object lives in, followed by its dimensions. A scalar lives in $\mathbb{R}$, a vector in $\mathbb{R}^n$, a matrix in $\mathbb{R}^{m \times n}$, and a tensor in $\mathbb{R}^{d_1 \times \cdots \times d_k}$.`),
                    formula(t`X \in \mathbb{R}^{n \times d}, \quad W \in \mathbb{R}^{d \times k} \implies X W \in \mathbb{R}^{n \times k}`, "Shapes act like a type checker for linear algebra"),
                    p(t`Note that a vector $x \in \mathbb{R}^d$ is a rank-1 array, while a matrix with one column has shape $d \times 1$. Papers often blur this distinction, but code does not. Being explicit about which object you mean is a useful habit.`),
                    definition("Big-O, first encounter", t`We write $f(n) = O(g(n))$ informally when $|f(n)|$ is bounded by a constant multiple of $|g(n)|$ for all sufficiently large $n$. The formal constants are defined in M2.5; for now, read $O(n^2)$ as "grows no faster than a constant times $n^2$".`),
                    callout("warning", "Notation is a promise", t`If a paper writes $y = Ax$ with $A \in \mathbb{R}^{m \times n}$, then $x$ must live in $\mathbb{R}^n$ and $y$ in $\mathbb{R}^m$. Checking shapes catches many errors before any algebra begins.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`Which statement has the same meaning as $\nexists x \in A$ such that $P(x)$?`, [t`$\forall x \in A,\ P(x)$ is true.`, t`$\forall x \in A,\ \neg P(x)$ is true.`, t`$\exists x \in A,\ \neg P(x)$ is true.`, t`$P(x)$ is false for exactly one $x$.`], 1, t`Negating an existential quantifier flips it to a universal quantifier and negates the predicate: there is no $x$ with $P(x)$ means every $x$ satisfies $\neg P(x)$.`),
                    homework([{ title: "Expand and factor", prompt: t`Expand $\sum_{i=1}^{3}\sum_{j=1}^{2} (i+j)$ by listing all six terms, then compute it using the factored-sum identity.`, criteria: [t`All six terms are written explicitly.`, t`The same value is obtained using $\sum_{i,j}(i+j) = \sum_{i,j} i + \sum_{i,j} j$.`], solution: t`Terms: $2,3,3,4,4,5$, sum $=21$. Factored: $\sum_i i \sum_j 1 + \sum_i 1 \sum_j j = 6\cdot 2 + 3\cdot 3 = 12+9=21$.` }, { title: "Negate a quantified sentence", prompt: t`Write the negation of: "For every layer $\ell$ there exists a weight $w_\ell$ such that the loss decreases." Use quantifier symbols and explain the order change.`, criteria: [t`The quantifiers are in the correct order and the predicate is negated.`, t`The explanation notes that $\neg(\forall x \exists y\, P(x,y)) \equiv \exists x \forall y\, \neg P(x,y)$.`], solution: t`$\exists \ell\ \forall w_\ell :$ the loss does not decrease. The original lets each layer choose its own weight; the negation names one layer that defeats every weight.` }, { title: "Shape audit", prompt: t`Suppose $A \in \mathbb{R}^{5 \times 3}$, $x \in \mathbb{R}^{3}$, $B \in \mathbb{R}^{5 \times 2}$ and $y \in \mathbb{R}^{2}$. For each expression, say whether it is defined and give its shape: $Ax$, $A^T x$, $B^T Ax$, $A y$, $B A$.`, criteria: [t`Each expression is classified as defined or undefined.`, t`Defined expressions include the resulting shape.`], solution: t`$Ax \in \mathbb{R}^5$ (defined); $A^Tx$ undefined ($3\times 5$ times $3$); $B^T Ax = B^T(Ax) \in \mathbb{R}^2$ (defined); $Ay$ undefined; $BA$ undefined.` }], t`Practice: read and write notation`),
                ],
            },
        ],
        takeaway: "Good notation is a type system for ideas: it tells you what objects exist, what operations are legal and which dependencies a statement hides. Before solving a problem, unpack the notation into objects, shapes and quantifiers.",
    },
    {
        id: "L0.3",
        slug: "how-to-study",
        title: "How to Study Mathematics",
        description: "A repeatable method for definitions, theorems, examples, counterexamples and active recall — built for self-study.",
        durationMinutes: 12,
        level: "beginner",
        objectives: [
            t`Use the definition–example–counterexample triangle to understand a new concept.`,
            t`Read a theorem statement by separating hypotheses, conclusion and sharpness.`,
            t`Build a personal study loop with active recall, error logs and short verification checks.`,
        ],
        sections: [
            {
                id: "definitions",
                title: "Definitions are contracts",
                blocks: [
                    p(t`A definition fixes exactly what an object is and what it is not. When you meet a new definition, test it against three things: a concrete example, a non-example, and a boundary case. This triangle turns a sentence into usable knowledge.`),
                    definition("Increasing and strictly increasing", t`A function $f$ on an interval $I$ is **increasing** if $x_1 < x_2$ implies $f(x_1) \le f(x_2)$ for all $x_1, x_2 \in I$. It is **strictly increasing** if the inequality is strict: $f(x_1) < f(x_2)$.`, t`x_1 < x_2 \implies f(x_1) \le f(x_2)`),
                    p(t`Example: $f(x)=2x$ is strictly increasing on $\mathbb{R}$. Non-example: $f(x)=x^2$ is not increasing on $\mathbb{R}$, because $-1 < 1$ but $f(-1)=1=f(1)$, and $f(-2)=4>1=f(-1)$. On the restricted domain $[0,\infty)$, however, $x^2$ is strictly increasing. The domain is part of the definition, not decoration.`),
                    callout("warning", "Change one word, check what breaks", t`Compare "increasing" with "strictly increasing": constants are increasing but not strictly increasing. Many exam and paper distinctions live in one inequality symbol or one word like "uniform", "continuous" or "Lebesgue".`),
                ],
            },
            {
                id: "theorems",
                title: "Read theorems like a contract lawyer",
                blocks: [
                    p(t`Every theorem has a hypothesis (what you assume) and a conclusion (what you get). First identify them. Then ask three questions: Is the converse true? Which hypothesis is essential? What does the proof use each assumption for?`),
                    definition("Continuity at a point", t`A function $f$ is continuous at $a$ if for every $\varepsilon > 0$ there exists $\delta > 0$ such that whenever $|x-a|<\delta$, we have $|f(x)-f(a)|<\varepsilon$.`, t`\forall \varepsilon > 0\ \exists \delta > 0\ \forall x : |x-a| < \delta \implies |f(x)-f(a)| < \varepsilon`),
                    example("A theorem autopsy: differentiability implies continuity", t`Suppose $f$ is differentiable at $a$. Why must it be continuous at $a$?`, { steps: [t`Differentiability gives $f'(a) = \lim_{x \to a} \frac{f(x)-f(a)}{x-a}$.`, t`Write $f(x)-f(a) = \frac{f(x)-f(a)}{x-a}(x-a)$ for $x \ne a$.`, t`Take $x \to a$: the quotient tends to $f'(a)$, while $x-a \to 0$. Therefore $f(x)-f(a) \to f'(a)\cdot 0 = 0$.`, t`The converse fails: $f(x)=|x|$ is continuous at $0$ but not differentiable there.`], result: t`Differentiability is a stronger local condition than continuity; the proof shows exactly how the limit quotient forces the change in $f$ to vanish.` }),
                    callout("insight", "Don't memorize proofs; reconstruct the obstacle", t`For each hypothesis, ask what would go wrong without it. "Differentiable" is not a magic word: it gives a finite limit of the difference quotient, which is precisely what forces the error to shrink like $x-a$.`),
                ],
            },
            {
                id: "unpacking-limit",
                title: "A theorem statement in the wild",
                blocks: [
                    p(t`Let us dissect a statement that will return in M1.4 and M2.2:`),
                    formula(t`\lim_{n \to \infty} a_n = L \iff \forall \varepsilon > 0\ \exists N \in \mathbb{N}\ \forall n > N : |a_n - L| < \varepsilon`, "Definition of convergence of a sequence"),
                    steps("Reading the quantifier chain", [{ title: "Fix the tolerance ε", text: t`The challenger chooses an arbitrary positive error tolerance $\varepsilon > 0$. The order "for every $\varepsilon$" means your answer must work no matter how small it is.` }, { title: "Choose a threshold N", text: t`You respond with an index $N$ that may depend on $\varepsilon$. The claim is not that $N$ is small or explicit — only that one exists.` }, { title: "All later terms stay close", text: t`For every index $n$ beyond $N$, the distance $|a_n - L|$ is less than $\varepsilon$. The sequence eventually stays inside a tube of radius $\varepsilon$ around $L$.` }]),
                    callout("dl", "Numerical sanity checks", t`A convergence guarantee in a paper is often stated with small hidden constants or asymptotic notation. A numerical experiment with increasing $n$ can show whether a formula is plausible — but it can never prove the universal statement over all $\varepsilon$ and all $n$.`),
                ],
            },
            {
                id: "study-loop",
                title: "A study loop that compounds",
                blocks: [
                    p(t`Mathematics is not learned by reading proofs passively. Use a short cycle for every lesson: attempt, compare, explain, revisit.`),
                    list([t`**Attempt first.** Before reading a solution, write one sentence about how you would start and what objects are involved.`, t`**Compare with the source.** Focus on the first step where your attempt diverged, not on whether the final answer matched.`, t`**Explain aloud.** A proof or definition you can explain in two minutes without notes is much more likely to be available when a paper needs it.`, t`**Keep an error log.** Record the mistake, the missing assumption and the corrected statement. Patterns emerge quickly.`, t`**Revisit on a schedule.** Re-derive one older result after each new lesson — a short active recall is better than rereading.`]),
                    p(t`When a computation is available, use it as a feedback loop: write down the expected result, compute it on a small case, and investigate any discrepancy. The next lesson sets up that laboratory without turning the course into a programming tutorial.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`You read: 'If $f$ is differentiable at $a$, then $f$ is continuous at $a$.' Which action best tests whether you understand the statement?`, [t`Memorize the exact wording in case it appears on an exam.`, t`Try to find a continuous function that is not differentiable at a point.`, t`Rewrite the theorem with all quantifiers removed and simplify it.`, t`Assume the converse and prove the original by symmetry.`], 1, t`The counterexample $|x|$ at $0$ shows the converse fails and clarifies what differentiability adds. Testing sharpness is active understanding.`),
                    homework([{ title: "Definition triangle", prompt: t`For the definition of a strictly increasing function, produce one example, one non-example and one boundary case where the strictness fails.`, criteria: [t`Each example specifies the domain.`, t`The non-example includes two points violating the definition.`, t`The boundary case explains why allowing $\le$ changes the classification.`], solution: t`Example: $f(x)=2x$ on $\mathbb{R}$. Non-example: $x^2$ on $\mathbb{R}$ since $-2< -1$ but $4>1$. Boundary case: $f(x)=3$ is increasing but not strictly increasing because $f(1)=f(2)$.` }, { title: "Theorem autopsy", prompt: t`Take the statement "Every bounded sequence of real numbers has a convergent subsequence." Identify the hypotheses and conclusion, and explain what changes if the word "bounded" is removed.`, criteria: [t`Hypotheses and conclusion are separated explicitly.`, t`A counterexample without boundedness is given.`, t`The role of boundedness is explained in one or two sentences.`], solution: t`Hypothesis: the sequence is bounded. Conclusion: it has a convergent subsequence. Without boundedness, $a_n=n$ has no convergent subsequence because it escapes every finite interval. Boundedness prevents escape to infinity and forces infinitely many terms into a compact interval.` }], t`Practice: study habits`),
                ],
            },
        ],
        takeaway: "Understanding means being able to produce an example, spot a missing hypothesis, explain the proof's key move and check a claim numerically. Use the same loop in every module.",
    },
    {
        id: "L0.4",
        slug: "computational-lab",
        title: "The Computational Laboratory",
        description: "How to use Python, NumPy and PyTorch to test mathematical claims without mistaking a numerical check for a proof.",
        durationMinutes: 12,
        level: "beginner",
        objectives: [
            t`Distinguish a numerical sanity check from a mathematical proof.`,
            t`Design simple checks: small cases, finite differences, invariant comparisons and tolerance assertions.`,
            t`Recognize floating-point cancellation and reproducibility pitfalls.`,
        ],
        sections: [
            {
                id: "lab-not-course",
                title: "A laboratory, not a programming course",
                blocks: [
                    p(t`This course assumes you can already run a short Python script and use an array library, or that you will pick those basics up elsewhere as you go. No lesson here teaches variables, loops or NumPy syntax. Instead, the computational lab answers a mathematical question: **does this formula behave the way the theory says it should?**`),
                    list([t`**NumPy** is useful for small numerical experiments with arrays and linear algebra.`, t`**PyTorch** is useful later when we want to compare hand-derived derivatives with automatic differentiation.`, t`**Pen and paper** remains the source of truth for definitions and proofs. Code is a witness, not a judge.`]),
                    callout("warning", "A numerical check can refute, not prove", t`One failed numerical test usually reveals a bug or a false conjecture. Many passing tests only increase confidence. They never establish a statement for all real numbers, all dimensions or all inputs.`),
                ],
            },
            {
                id: "four-checks",
                title: "Four kinds of numerical checks",
                blocks: [
                    p(t`Most checks you will need fall into four patterns. Each has a clear purpose and a clear limit.`),
                    table([t`Check`, t`How it works`, t`What it can tell you`], [[t`Small cases`, t`Evaluate a formula on tiny, hand-computable inputs.`, t`Whether the algebra is plausible or a sign is wrong.`], [t`Finite differences`, t`Approximate a derivative with nearby function values.`, t`Whether a gradient or Jacobian formula has the right scale and sign.`], [t`Two formulas`, t`Compute the same quantity two ways and compare.`, t`Whether an identity or simplification holds numerically.`], [t`Invariants`, t`Check a property that must remain constant (sum, norm, symmetry).`, t`Whether an algorithm or update preserves structure.`]]),
                    p(t`For derivatives, the symmetric finite difference is a standard first check:`),
                    formula(t`f'(x) \approx \frac{f(x+h) - f(x-h)}{2h} + O(h^2)`, "Central finite difference — useful for sanity checks, not for exact proofs"),
                    p(t`The error is second order in the step size $h$ as long as $h$ is small but not so small that rounding dominates. Choosing $h=10^{-6}$ in double precision is often a reasonable starting point for well-scaled functions; if the result changes wildly as you vary $h$, investigate conditioning and cancellation before blaming the formula.`),
                ],
            },
            {
                id: "floating-point",
                title: "Floating point and cancellation",
                blocks: [
                    p(t`Computers store real numbers approximately. Double precision has about 15–16 significant decimal digits, so two mathematically different expressions can evaluate to the same number — or two mathematically equal expressions can disagree in the last digits.`),
                    formula(t`\epsilon_{\text{mach}} \approx 2.2 \times 10^{-16} \quad (\text{float64})`, "Machine epsilon sets the scale of rounding error"),
                    p(t`The classic trap is catastrophic cancellation: subtracting two nearly equal numbers destroys relative precision. For small $h$, evaluating $1 - \cos h$ directly subtracts numbers close to $1$; rewriting it with a trigonometric identity avoids the loss.`),
                    formula(t`1 - \cos h = 2 \sin^2\left(\frac{h}{2}\right)`, "A stable identity for small h"),
                    callout("insight", "Compare with a tolerance, not equality", t`After a numerical calculation, test $|a-b| \le \text{atol} + \text{rtol}\,|b|$ with explicit tolerances. Choosing tolerances forces you to state how much error you expect from the method — part of understanding the math.`),
                ],
            },
            {
                id: "geometric-lab",
                title: "Worked lab: checking the geometric series",
                blocks: [
                    p(t`Let us verify a formula you will meet again in M1.4. For $r \ne 1$, the sum of the first $N+1$ powers is:`),
                    formula(t`\sum_{k=0}^{N} r^k = \frac{1-r^{N+1}}{1-r}`, "Finite geometric series"),
                    example("Small-case check", t`Take $r = \frac{1}{2}$ and $N = 4$. Compute both sides by hand.`, { steps: [t`Left side: $1 + \frac12 + \frac14 + \frac18 + \frac1{16} = \frac{31}{16} = 1.9375$.`, t`Right side: $\frac{1 - (1/2)^5}{1 - 1/2} = \frac{1 - 1/32}{1/2} = 2 \cdot \frac{31}{32} = \frac{31}{16}$.`, t`They agree exactly, which checks the exponent $N+1$ and the factor $\frac{1}{1-r}$.`], result: t`The finite formula is consistent. As $N \to \infty$ with $|r|<1$, $r^{N+1} \to 0$, so the sum tends to $\frac{1}{1-r}$.` }),
                    p(t`Now vary $r$ in the lab below. Predict what happens when $r$ approaches $1$ from below, when $r$ becomes negative, and when $|r| \ge 1$. Try to explain each behavior from the formula before moving the slider.`),
                    interactive("series", t`Watch the partial sums approach the limit line when |r| < 1. When |r| ≥ 1, the terms do not shrink fast enough and the series diverges.`),
                ],
            },
            {
                id: "reproducibility",
                title: "Reproducibility rituals",
                blocks: [
                    p(t`A numerical check is only useful if another person — or future you — can repeat it. Before trusting a result, record enough context to reproduce it.`),
                    list([t`State the formula or algorithm being checked and the exact parameter values.`, t`For randomized tests, fix a seed and say which inputs were sampled.`, t`Report values with a clear precision and an explicit tolerance.`, t`Keep the check small enough to inspect by hand for at least one case.`]),
                    callout("dl", "From proof habits to debugging habits", t`Gradient checking, comparing a custom layer to a library implementation, and testing numerical stability on tiny inputs are all the same mathematical habit: state what must be true, then try to falsify it with a carefully chosen experiment.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`A finite-difference check gives a gradient matching your hand calculation to 8 decimal places. What have you established?`, [t`A proof that the formula is correct for all inputs.`, t`Strong numerical evidence for those inputs; the proof still requires an argument.`, t`That the function is differentiable everywhere.`, t`Nothing, because floating point is always unreliable.`], 1, t`Numerical agreement on tested inputs is evidence, not a universal proof. It is still very useful for catching sign, factor and implementation errors.`),
                    homework([{ title: "Design three checks", prompt: t`Pick the identity $\log(xy) = \log x + \log y$ for $x,y>0$. Describe three numerical checks: a small case, a random stress test and a boundary/near-failure case.`, criteria: [t`The small case is computed by hand.`, t`The stress test states the range of sampled values and the tolerance used.`, t`The boundary case explains what goes wrong near $0$ or with very large values.`], hint: t`Logarithms lose accuracy near zero and overflow/underflow for extreme arguments; compare relative error.`, solution: t`Small case: $x=2,y=8$, both sides equal $\log 16$. Stress test: sample 1000 values of $x,y$ log-uniformly in $[10^{-3},10^{3}]$ and check $|\log(xy)-\log x-\log y| \le 10^{-12}(1+|\log(xy)|)$. Boundary: as $x \to 0^+$, $\log x$ becomes large negative and cancellation in the sum matters.` }, { title: "Cancellation laboratory", prompt: t`Evaluate $1-\cos h$ directly and via $2\sin^2(h/2)$ for $h=10^{-1},10^{-3},10^{-5},10^{-7},10^{-9}$. Tabulate the results and explain the divergence.`, criteria: [t`Both expressions are evaluated for every $h$.`, t`The table shows where the direct expression loses accuracy.`, t`The explanation mentions subtracting nearly equal numbers and relative precision.`], solution: t`Direct evaluation loses relative accuracy once $h^2/2$ is near machine epsilon, around $h \approx 10^{-8}$; the rewritten form stays accurate because it squares a small number instead of subtracting two numbers close to $1$.` }], t`Practice: design a check`),
                ],
            },
        ],
        takeaway: "Use computation to ask sharper mathematical questions: test the smallest case, exploit an identity, perturb a parameter, and state your tolerance. A lab finds errors; a proof explains why the truth holds.",
    },
    {
        id: "C0",
        slug: "checkpoint-m0",
        title: "Checkpoint: Orientation & Notation",
        description: "A short mixed check of notation, quantifiers, reading proofs and designing a numerical verification.",
        durationMinutes: 20,
        level: "beginner",
        kind: "checkpoint",
        objectives: [
            t`Translate a paper-style statement into explicit mathematical notation.`,
            t`Negate a quantified claim and identify its quantifier order.`,
            t`Plan a numerical verification with a clear criterion for success or failure.`,
        ],
        sections: [
            {
                id: "recap",
                title: "Module recap",
                blocks: [
                    p(t`Module M0 established the workflow the rest of the course depends on: read the claim, identify the objects and assumptions, test the definition, then check the conclusion with an example, counterexample or numerical experiment.`),
                    callout("insight", "You are ready for M1 when...", t`...you can read a formula like $\lim_{n\to\infty} a_n = L$ as a quantified statement, use big-O as a rough growth claim, and explain why a numerical check supports but does not prove a theorem.`),
                ],
            },
            {
                id: "tasks",
                title: "Checkpoint tasks",
                blocks: [
                    homework([{ title: "Notation translation", prompt: t`A paper writes: "For a dataset $X \in \mathbb{R}^{n \times d}$ and weights $W \in \mathbb{R}^{d \times k}$, the model outputs $XW$." Rewrite this in precise set notation, name each object's type and give the shape of the output.`, criteria: [t`The dimensions of $X$, $W$ and $XW$ are stated.`, t`The matrix multiplication condition is explained (inner dimensions match).`, t`The statement distinguishes a dataset of $n$ examples from one example.`], solution: t`$X$ has $n$ rows (examples) and $d$ columns (features); $W$ maps $\mathbb{R}^d$ to $\mathbb{R}^k$, so $XW \in \mathbb{R}^{n \times k}$. Each row $x_i \in \mathbb{R}^d$ produces $x_i^T W \in \mathbb{R}^k$.` }, { title: "Quantifiers under negation", prompt: t`Negate: "For every $\varepsilon>0$ there exists a finite dataset size $n$ such that for all $N \ge n$ the error is less than $\varepsilon$." Keep the quantifier order correct.`, criteria: [t`The negation begins with an existential quantifier over $\varepsilon$.`, t`The order of the remaining quantifiers is preserved and the final inequality is negated.`, t`The meaning is explained in one sentence.`], solution: t`There exists $\varepsilon>0$ such that for every $n$ there exists $N \ge n$ for which the error is at least $\varepsilon$. In words: some tolerance can always be defeated by arbitrarily large sample sizes.` }, { title: "Theorem autopsy and counterexample", prompt: t`State the theorem "differentiable implies continuous", then remove the differentiability hypothesis. Give a counterexample to the weakened statement and identify the first failed step of the proof.`, criteria: [t`Hypothesis and conclusion are separated.`, t`The counterexample is continuous at the point but not differentiable there.`, t`The failed limit quotient step is identified.`], solution: t`$f(x)=|x|$ at $0$: continuous, but the difference quotient has left limit $-1$ and right limit $1$, so $f'(0)$ does not exist and the factorization used in the proof is unavailable.` }, { title: "Numerical verification plan", prompt: t`You want to check the central difference approximation $f'(x) \approx (f(x+h)-f(x-h))/(2h)$ on $f(x)=e^x$ at $x=1$. Describe a small experiment with at least three values of $h$, an error metric and an expected trend.`, criteria: [t`At least three step sizes are chosen, including one too small for reliable floating point.`, t`The error metric is explicit (absolute or relative).`, t`The expected $O(h^2)$ trend is stated before looking at results.`], solution: t`For $h=10^{-1},10^{-3},10^{-5},10^{-8}$, compute the approximation and compare with $e$. Expect error to drop like $h^2$ until rounding/cancellation dominates around very small $h$, after which the error grows.` }], t`Show what you can reconstruct`),
                    quiz(t`Which statement is a correct use of a numerical check in a proof-based course?`, [t`Use 10 passing random tests as a replacement for a proof.`, t`Use a failing test to locate a sign error, then prove the corrected formula.`, t`Use floating-point equality to decide whether two formulas are identical.`, t`Skip edge cases because random sampling always covers them.`], 1, t`A failed test is a concrete refutation or bug report. A proof still needs an argument covering all cases; random tests are evidence only.`),
                ],
            },
        ],
        takeaway: "If you can translate, negate, dissect and try to falsify a claim, you have the core habits of the rest of the course. Next: make the algebra and functions automatic in M1.",
    },
];

export const m0Module: Module = {
    id: "M0",
    layer: 0,
    title: "Orientation, Notation & Study Method",
    subtitle: "Learn how to read, write and check mathematics — and set up the habits that make the rest of the course stick.",
    description: "Before the first theorem, you need a map. This module shows what theory buys you when reading DL papers, teaches the notation papers assume, and builds a repeatable study loop plus a numerical sanity-check workflow.",
    published: true,
    lessons,
};
