import type { LessonPedagogy } from "@/lib/course/pedagogy";

const t = String.raw;

export const m0Pedagogy: Record<string, LessonPedagogy> = {
    "L0.1": {
        bridge: {
            intro: t`You do not need any calculus yet to read this lesson. It explains why a course about formulas starts by asking what a formula promises: which objects it talks about, which cases it covers, and how you could test it. Think of a mathematical statement as a precise claim that can be checked, not a magic recipe.`,
            assumes: [
                t`You can read a simple equation such as $y = 2x + 1$ and substitute a number for $x$.`,
                t`You are comfortable with the idea of a graph and with basic arithmetic and fractions.`,
                t`You know that words like "always" and "there exists" change the meaning of a sentence.`,
            ],
            glossary: [
                { term: "Model", meaning: t`A rule or formula that turns inputs into predictions, such as a line $y = 2x + 1$.` },
                { term: "Gradient", meaning: t`The collection of partial derivatives of a function; it points in the direction of steepest increase.` },
                { term: "Convergence", meaning: t`The property that a sequence of approximations eventually stays close to a target value.` },
                { term: "Hypothesis", meaning: t`A condition assumed at the start of a theorem, for example "if the function is differentiable".` },
            ],
            check: {
                question: t`A statement says: "Every even integer is divisible by $2$." What is the hypothesis, and what is the conclusion?`,
                answer: t`Hypothesis: the integer $n$ is even. Conclusion: $n$ is divisible by $2$. Both are true by the definition of an even integer $n = 2k$.`,
            },
        },
        deepDive: [
            {
                heading: "From a formula to a testable claim",
                paragraphs: [
                    t`A formula becomes powerful when you can say what would make it false. The update $\theta_{t+1} = \theta_t - \eta \nabla \mathcal{L}(\theta_t)$ is a procedure, but a statement about it — "it reaches a minimum" — is a theorem with hidden requirements on $\mathcal{L}$, on the step size $\eta$, and on how $\nabla \mathcal{L}$ is computed.`,
                    t`Use three questions on any new formula: what type is each symbol, what conditions ensure every operation is defined, and which quantity changes in a predictable direction? These questions reappear in every later module, from inequalities in M1 to convergence rates in M20.`,
                ],
            },
        ],
        exampleVariants: {
            "Testing the converse": [
                {
                    title: "A continuous corner that is not differentiable",
                    prompt: t`Consider $f(x)=|x-1|$. Show that $f$ is continuous at $x=1$ and compute the one-sided slopes at that point.`,
                    hint: t`A function is continuous at $1$ when $\lim_{x\to1}f(x)=f(1)$; compare difference quotients from the right and from the left.`,
                    steps: [
                        t`As $x\to1$, $|x-1|\to0=f(1)$, so $f$ is continuous at $1$.`,
                        t`For $h>0$, $\frac{f(1+h)-f(1)}{h}=\frac{h}{h}=1$.`,
                        t`For $h<0$, $\frac{f(1+h)-f(1)}{h}=\frac{-h}{h}=-1$.`,
                        t`The one-sided slopes disagree, so $f'(1)$ does not exist.`,
                    ],
                    result: t`$f$ is continuous at $1$ but not differentiable there; a corner breaks differentiability.`,
                },
                {
                    title: "Checking a one-way implication",
                    prompt: t`The statement "if $f$ is differentiable at $a$, then $f$ is continuous at $a$" is true. Check the hypotheses and conclusion on $f(x)=x^2$ at $a=3$, and explain why this example does not prove the implication.`,
                    hint: t`Verify differentiability by computing $f'(3)$ and continuity by computing $\lim_{x\to3}f(x)$.`,
                    steps: [
                        t`Differentiability: $\lim_{h\to0}\frac{(3+h)^2-9}{h}=\lim_{h\to0}(6+h)=6$, so $f'(3)=6$ exists.`,
                        t`Continuity: $\lim_{x\to3}x^2=9=f(3)$.`,
                        t`One satisfied example supports the theorem, but a theorem claims the implication for every admissible function; a counterexample to the converse already shows one implication does not run backwards.`,
                    ],
                    result: t`The example is consistent with the theorem but is evidence for one instance, not a proof.`,
                },
                {
                    title: "A function that fails both conditions",
                    prompt: t`Define $f(x)=1/x$ for $x\ne0$ and $f(0)=0$. Show that $f$ is neither continuous nor differentiable at $0$.`,
                    hint: t`Look at the limit as $x\to0$ from the right and from the left.`,
                    steps: [
                        t`As $x\to0^+$, $1/x\to+\infty$, while as $x\to0^-$, $1/x\to-\infty$; the two-sided limit does not exist.`,
                        t`Therefore $\lim_{x\to0}f(x)\ne f(0)=0$, so $f$ is not continuous at $0$.`,
                        t`Differentiability at $0$ requires continuity at $0$, or directly $\frac{f(0+h)-f(0)}{h}=\frac{1}{h^2}\to\infty$ for $h\ne0$; the limit fails.`,
                    ],
                    result: t`Both differentiability and continuity fail at $0$; the one-way implication is not an "if and only if".`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Audit a logistic-regression claim",
                prompt: t`A note says: "Training logistic regression with gradient descent always finds the best possible weights." Write three precise questions a theorist would ask and name the mathematical object in each.`,
                hint: t`Ask about the loss, about the gradient computation, and about what "best" and "finds" mean.`,
                steps: [
                    t`Loss: what exactly is $\mathcal{L}(w)$ (data loss plus what, if any, regularization), and is it convex and differentiable?`,
                    t`Gradient: is $\nabla_w\mathcal{L}$ the exact full-data gradient or a mini-batch estimate, and is it Lipschitz continuous?`,
                    t`Guarantee: does "finds" mean the loss gap $\mathcal{L}(w_t)-\inf_w\mathcal{L}(w)$ tends to $0$, the gradient norm tends to $0$, or the weights converge?`,
                ],
                result: t`Each question concerns a different object: the objective, the gradient oracle, and the mode of convergence of the iterates.`,
            },
            {
                title: "Read a convergence rate carefully",
                prompt: t`A paper states $\mathcal{L}(\theta_T)-\mathcal{L}^* \le \frac{C}{T}$ for gradient descent. Translate this into words and list two things the statement leaves implicit.`,
                hint: t`Read $T$ as the iteration number and $C$ as a constant that may depend on the problem.`,
                steps: [
                    t`For every iteration count $T$, the best objective value so far sits at most $C/T$ above the optimal value.`,
                    t`Implicit assumptions include smoothness/convexity conditions under which the theorem is proved, and the dependence of $C$ on the initial distance, smoothness $L$, and dimension.`,
                    t`The inequality guarantees function-value suboptimality, not that the parameter vector $\theta_T$ is close to every minimizer when several minimizers exist.`,
                ],
                result: t`The rate is a statement about objective values; the theorem's hypotheses and the dependence of $C$ must be checked before using it.`,
            },
            {
                title: "Separate a proof from a numerical check",
                prompt: t`A student checks $|x+y|\le|x|+|y|$ on $100$ random pairs and concludes it is always true. Identify what the check proves and what is still missing.`,
                hint: t`A finite number of tests can refute a universal claim but cannot verify all real pairs.`,
                steps: [
                    t`The test verifies the inequality only on those $100$ sampled pairs; it could catch a wrong constant or sign bug.`,
                    t`No finite list of examples can establish the universal statement over all $x,y\in\mathbb{R}$.`,
                    t`A proof can split into cases by the signs of $x$ and $y$: same sign gives equality, and opposite signs reduce to comparing the two magnitudes.`,
                ],
                result: t`Numerical experiments falsify or build confidence; proofs cover all cases.`,
            },
        ],
        pitfalls: [
            t`Treating a theorem as an "if and only if": the converse of "differentiable implies continuous" is false.`,
            t`Using finite numerical tests as proof of a universal claim.`,
            t`Forgetting that a convergence statement needs a definition of convergence and assumptions on the objective.`,
        ],
        coding: [
            {
                title: "Coding lab: One gradient step",
                prompt: t`Implement solve(theta0, eta, steps) that runs steps of gradient descent on $f(\theta)=\frac12(\theta-3)^2$ with derivative $f'(\theta)=\theta-3$. Return the final value rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(theta0, eta, steps):
    # f(theta) = 0.5 * (theta - 3) ** 2, f'(theta) = theta - 3
    pass
`,
                solution: t`def solve(theta0, eta, steps):
    theta = float(theta0)
    for _ in range(steps):
        theta = theta - eta * (theta - 3.0)
    return round(theta, 6)
`,
                hint: t`Repeat theta = theta - eta * (theta - 3) exactly steps times.`,
                checks: [
                    t`Uses the exact derivative theta - 3 at each step.`,
                    t`Returns a float rounded to 6 decimal places.`,
                    t`For eta=0.1, theta0=0, steps=3 the result is 0.813.`,
                ],
            },
            {
                title: "Coding lab: Left and right slopes",
                prompt: t`Implement solve(h) that returns the one-sided difference quotients of $f(x)=|x|$ at $0$: use points $h$ and $-h$ and return the pair rounded to 6 decimals. For $h=10^{-3}$ the pair should show a corner.`,
                language: "python",
                starter: t`def solve(h):
    # f(x) = abs(x) at x = 0; compute right slope and left slope
    pass
`,
                solution: t`def solve(h):
    x = 0.0
    right = (abs(x + h) - abs(x)) / h
    left = (abs(x - h) - abs(x)) / (-h)
    return round(right, 6), round(left, 6)
`,
                hint: t`The left difference quotient uses denominator $(x-h)-x=-h$; compare its value with the right quotient.`,
                checks: [
                    t`Right slope equals 1.0 and left slope equals -1.0 for h > 0.`,
                    t`Returns two rounded floats.`,
                    t`Does not assume the two one-sided limits agree.`,
                ],
            },
            {
                title: "Coding lab: Track a convergence rate",
                prompt: t`Implement solve(T) that runs gradient descent on $f(\theta)=\frac12(\theta-3)^2$ from $\theta_0=0$ with $\eta=0.1$ for $T$ steps and returns (gap, C_over_T) where gap is $f(\theta_T)-f(3)$ and C_over_T is gap * T, both rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(T):
    # gradient descent from 0 with eta=0.1 on 0.5*(theta-3)**2
    pass
`,
                solution: t`def solve(T):
    theta = 0.0
    for _ in range(T):
        theta = theta - 0.1 * (theta - 3.0)
    gap = 0.5 * (theta - 3.0) ** 2
    return round(gap, 6), round(gap * T, 6)
`,
                hint: t`The optimal value is 0 because theta=3 achieves f(3)=0; update theta in a loop.`,
                checks: [
                    t`Initializes theta at 0 and uses eta=0.1.`,
                    t`Computes the objective gap exactly as 0.5*(theta-3)^2.`,
                    t`Returns (gap, gap*T) rounded to 6 decimals; gap decreases as T grows.`,
                ],
            },
            {
                title: "Coding lab: Assumption audit checklist",
                prompt: t`Implement solve(stats) where stats is a dict with keys "smooth", "convex", "exact_grad". Return a sorted list of missing assumptions needed to invoke the standard gradient-descent convergence theorem: include "smoothness" if not stats["smooth"], "convexity" if not stats["convex"], and "exact_gradient" if not stats["exact_grad"].`,
                language: "python",
                starter: t`def solve(stats):
    # Return a sorted list of missing assumption labels
    pass
`,
                solution: t`def solve(stats):
    missing = []
    if not stats.get("smooth"):
        missing.append("smoothness")
    if not stats.get("convex"):
        missing.append("convexity")
    if not stats.get("exact_grad"):
        missing.append("exact_gradient")
    return sorted(missing)
`,
                hint: t`Use stats.get(...) so absent keys count as false, then sort the list.`,
                checks: [
                    t`Handles missing keys without raising KeyError.`,
                    t`Returns a sorted list of labels.`,
                    t`solve({"smooth": True, "convex": False, "exact_grad": False}) returns ["convexity", "exact_gradient"].`,
                ],
            },
        ],
    },
    "L0.2": {
        bridge: {
            intro: t`Mathematics uses compact symbols for things you already do in everyday reasoning: grouping objects, pairing them, adding lists of numbers, and making claims about all or some objects. This lesson slows down those symbols so that formulas in later lessons read like clear sentences rather than code to memorise.`,
            assumes: [
                t`You can work with numbers, fractions, and simple algebra such as substituting $x=2$ into $x^2+1$.`,
                t`You understand what "for every" and "there exists" mean in ordinary English.`,
                t`You know how to list elements of a small collection and count them.`,
            ],
            glossary: [
                { term: "Set", meaning: t`A collection of distinct objects, written with braces, for example $\{1,2,3\}$.` },
                { term: "Element", meaning: t`An object belonging to a set; we write $x \in A$.` },
                { term: "Map", meaning: t`A rule assigning exactly one output to each input; written $f:X\to Y$.` },
                { term: "Domain", meaning: t`The set of all allowed inputs of a map.` },
                { term: "Quantifier", meaning: t`A symbol such as $\forall$ ("for all") or $\exists$ ("there exists") that specifies how many objects satisfy a claim.` },
            ],
            check: {
                question: t`Let $A=\{1,2\}$ and $B=\{2,3\}$. List $A\cup B$ and $A\cap B$.`,
                answer: t`$A\cup B=\{1,2,3\}$ contains everything in at least one set; $A\cap B=\{2\}$ contains only what is in both.`,
            },
        },
        deepDive: [
            {
                heading: "Notation as a type checker for ideas",
                paragraphs: [
                    t`Every symbol in a formula carries a type: a scalar, a vector, a matrix, a function, or a statement. The notation $X\in\mathbb{R}^{n\times d}$ and $W\in\mathbb{R}^{d\times k}$ lets you predict that $XW$ has shape $n\times k$ before doing any arithmetic.`,
                    t`Quantifiers are just as important as types. "For every $\varepsilon>0$ there exists $N$" allows $N$ to depend on $\varepsilon$; reversing the order produces a much stronger, often false claim. Read symbols in their written order and translate them into English before manipulating them.`,
                ],
            },
        ],
        exampleVariants: {
            "Elements vs. sets": [
                {
                    title: "Set operations on an odd/even collection",
                    prompt: t`Let $A=\{2,4,5\}$ and $B=\{4,5,6\}$. Find $A\cup B$, $A\cap B$, $A\setminus B$ and $B\setminus A$, and count the elements of $A\times B$.`,
                    hint: t`Use the definitions: union adds, intersection keeps common elements, difference keeps elements only in the first set, and the product counts ordered pairs.`,
                    steps: [
                        t`$A\cup B=\{2,4,5,6\}$ and $A\cap B=\{4,5\}$.`,
                        t`$A\setminus B=\{2\}$ and $B\setminus A=\{6\}$.`,
                        t`$|A\times B|=|A|\,|B|=3\cdot3=9$, with ordered pairs $(a,b)$ for each $a\in A$, $b\in B$.`,
                    ],
                    result: t`$A\cup B$ has $4$ elements, $A\cap B$ has $2$, $A\setminus B$ has $1$, $B\setminus A$ has $1$, and $A\times B$ has $9$.`,
                },
                {
                    title: "Order matters in pairs but not in sets",
                    prompt: t`Compare the set $\{1,2\}$ with the ordered pairs $(1,2)$ and $(2,1)$. How many subsets does $\{1,2\}$ have, and how many pairs are in $\{1,2\}\times\{1,2\}$?`,
                    hint: t`A set ignores order and duplicates; a Cartesian product lists ordered pairs.`,
                    steps: [
                        t`As sets, $\{1,2\}=\{2,1\}$; its distinct subsets are $\emptyset$, $\{1\}$, $\{2\}$, and $\{1,2\}$, so there are $4=2^2$.`,
                        t`In $\{1,2\}\times\{1,2\}$ the pairs $(1,2)$ and $(2,1)$ are different, and there are $2\cdot2=4$ ordered pairs: $(1,1),(1,2),(2,1),(2,2)$.`,
                        t`Set equality ignores order; tuple equality checks position by position.`,
                    ],
                    result: t`$4$ subsets versus $4$ ordered pairs, but the pair $(1,2)$ is not the pair $(2,1)$ while the sets $\{1,2\}$ and $\{2,1\}$ are equal.`,
                },
                {
                    title: "Intervals as sets",
                    prompt: t`Write the interval $[0,2)$ in set-builder notation and decide whether $2$ is an element. Then describe $(0,2)\cup\{2\}$ as an interval or union of intervals.`,
                    hint: t`A square bracket includes the endpoint; a round parenthesis excludes it.`,
                    steps: [
                        t`$[0,2)=\{x\in\mathbb{R}:0\le x<2\}$. Since the right endpoint uses a parenthesis, $2\notin[0,2)$.`,
                        t`$(0,2)\cup\{2\}$ contains every real strictly between $0$ and $2$, plus the isolated point $2$.`,
                        t`This is not a single interval because the point $2$ is not approached continuously from below to include values between $2-\delta$ and $2$ inside the set; write it as $(0,2)\cup\{2\}$.`,
                    ],
                    result: t`$[0,2)$ excludes $2$; $(0,2)\cup\{2\}$ is a union of an open interval and a singleton.`,
                },
            ],
            "Reading a weighted average": [
                {
                    title: "Expanding a weighted sum",
                    prompt: t`A weighted loss is $L=\sum_{i=1}^{4} w_i\ell_i$ with $(w_1,w_2,w_3,w_4)=(0.1,0.2,0.3,0.4)$ and $(\ell_1,\ell_2,\ell_3,\ell_4)=(1,2,2,5)$. Expand the sum and compute $L$.`,
                    hint: t`Write all four products and add them; weights add to $1$.`,
                    steps: [
                        t`Expansion: $L=0.1\cdot1+0.2\cdot2+0.3\cdot2+0.4\cdot5$.`,
                        t`Products: $0.1+0.4+0.6+2.0=3.1$.`,
                        t`Because the weights sum to $1$, a constant loss $\ell_i=c$ would give $c$; here losses range from $1$ to $5$ and the average is weighted toward larger losses.`,
                    ],
                    result: t`$L=3.1$.`,
                },
                {
                    title: "Double sum evaluated two ways",
                    prompt: t`Compute $\sum_{i=1}^{2}\sum_{j=1}^{3} i j$ directly and by factoring the double sum.`,
                    hint: t`Since $ij$ is a product of a function of $i$ and a function of $j$, factor the sums.`,
                    steps: [
                        t`Directly: row $i=1$ gives $1+2+3=6$; row $i=2$ gives $2+4+6=12$; total $18$.`,
                        t`Factored: $\left(\sum_{i=1}^{2}i\right)\left(\sum_{j=1}^{3}j\right)=(1+2)(1+2+3)=3\cdot6=18$.`,
                        t`Both orders agree because finite addition is commutative and associative.`,
                    ],
                    result: t`$\sum_{i=1}^{2}\sum_{j=1}^{3}ij=18$.`,
                },
                {
                    title: "Empty sum and one-element average",
                    prompt: t`Evaluate $\sum_{i=1}^{0} \ell_i$ and $\prod_{i=1}^{0} a_i$. Then rewrite $L=\frac1n\sum_{i=1}^n\ell_i$ for $n=3$ and $\ell=(2,4,6)$.`,
                    hint: t`By convention an empty sum is $0$ and an empty product is $1$.`,
                    steps: [
                        t`$\sum_{i=1}^{0}\ell_i=0$ and $\prod_{i=1}^{0}a_i=1$, the identity elements for addition and multiplication.`,
                        t`For $n=3$: $L=\frac13(2+4+6)=\frac{12}{3}=4$.`,
                        t`The index $i$ is a dummy variable: renaming it to $k$ leaves the value unchanged.`,
                    ],
                    result: t`Empty sum $0$, empty product $1$, and the mean of $(2,4,6)$ is $4$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Factor a double sum with a constant",
                prompt: t`Expand $\sum_{i=1}^{2}\sum_{j=1}^{3}(2i+j)$ term by term and then compute it using linearity and factoring.`,
                hint: t`Split $2i+j$ into its two terms and use $\sum_{i,j}1=6$.`,
                steps: [
                    t`Terms: for $i=1$: $3,4,5$; for $i=2$: $5,6,7$; sum $=30$.`,
                    t`Linearity: $\sum_{i,j}2i+\sum_{i,j}j=2(\sum_i i)(\sum_j 1)+(\sum_i 1)(\sum_j j)=2\cdot3\cdot3+2\cdot6=18+12=30$.`,
                    t`Keeping indices and ranges explicit prevents double-counting and sign errors.`,
                ],
                result: t`The sum equals $30$ both ways.`,
            },
            {
                title: "Swap the order of summation",
                prompt: t`Compute $\sum_{i=1}^{3}\sum_{j=1}^{i} 1$ both by listing the terms and by reversing the order. What does the count represent?`,
                hint: t`List terms $(i,j)$ with $1\le j\le i\le3$; the reversed sum counts the same pairs column by column.`,
                steps: [
                    t`Direct count: for $i=1,2,3$ there are $1,2,3$ choices of $j$, total $6$.`,
                    t`Swapped: $\sum_{j=1}^{3}\sum_{i=j}^{3}1=3+2+1=6$.`,
                    t`The pairs are $(1,1),(2,1),(2,2),(3,1),(3,2),(3,3)$, the triangular number $\frac{3\cdot4}{2}$.`,
                ],
                result: t`Both orders give $6$, the number of integer pairs with $1\le j\le i\le3$.`,
            },
            {
                title: "A tensor-index bookkeeping check",
                prompt: t`A tensor $T$ has entries $T_{ijk}$ with $i\in\{1,2\}$, $j\in\{1,2,3\}$, $k\in\{1,2,3,4\}$. How many entries does $T$ have, and how many terms appear in $\sum_{i=1}^2\sum_{j=1}^3 T_{ij1}$?`,
                hint: t`The number of entries is the product of the index sizes; a sum over $i,j$ counts one term per pair.`,
                steps: [
                    t`Total entries: $2\cdot3\cdot4=24$.`,
                    t`In $\sum_{i=1}^2\sum_{j=1}^3 T_{ij1}$ there are $2\cdot3=6$ terms, one for each $(i,j)$ pair with $k=1$ fixed.`,
                    t`The dimension of each index acts like a loop bound in nested loops.`,
                ],
                result: t`$T$ has $24$ entries; the doubled sum has $6$ terms.`,
            },
        ],
        pitfalls: [
            t`Confusing an element $x$ with the singleton set $\{x\}$: $x\in A$ but $\{x\}\subseteq A$.`,
            t`Reversing quantifiers: $\forall x\exists y$ is not the same as $\exists y\forall x$.`,
            t`Mixing up the shape of a matrix product; write dimensions next to each factor.`,
        ],
        coding: [
            {
                title: "Coding lab: Set operations",
                prompt: t`Implement solve(A, B) where A and B are lists of distinct integers. Return a tuple (union, intersection, difference, product_size) with union/intersection/difference sorted lists and product_size equal to $|A\times B|$.`,
                language: "python",
                starter: t`def solve(A, B):
    # Return (sorted union, sorted intersection, sorted A minus B, |A|*|B|)
    pass
`,
                solution: t`def solve(A, B):
    sa, sb = set(A), set(B)
    return (
        sorted(sa | sb),
        sorted(sa & sb),
        sorted(sa - sb),
        len(A) * len(B),
    )
`,
                hint: t`Convert to sets for membership and sorting; product size is len(A)*len(B).`,
                checks: [
                    t`Returns sorted lists for union, intersection and difference.`,
                    t`Uses A minus B, not symmetric difference.`,
                    t`solve([1,2,3],[3,4]) returns ([1,2,3,4],[3],[1,2],6).`,
                ],
            },
            {
                title: "Coding lab: Mean of a sequence",
                prompt: t`Implement solve(losses) returning the arithmetic mean of a nonempty list rounded to 6 decimals, or 0.0 for an empty list.`,
                language: "python",
                starter: t`def solve(losses):
    # Arithmetic mean, rounded to 6 decimals; empty list -> 0.0
    pass
`,
                solution: t`def solve(losses):
    if not losses:
        return 0.0
    return round(sum(losses) / len(losses), 6)
`,
                hint: t`Check the empty list before dividing by len(losses).`,
                checks: [
                    t`Handles an empty list without division by zero.`,
                    t`Returns the sum divided by the count, rounded to 6 decimals.`,
                    t`solve([2,4,6]) returns 4.0.`,
                ],
            },
            {
                title: "Coding lab: Matrix product shape",
                prompt: t`Implement solve(A, B) where A and B are shapes given as pairs (rows, cols). Return the shape tuple (rows_A, cols_B) if the product is defined, otherwise return None.`,
                language: "python",
                starter: t`def solve(A, B):
    # A and B are (rows, cols) tuples; return product shape or None
    pass
`,
                solution: t`def solve(A, B):
    ra, ca = A
    rb, cb = B
    if ca != rb:
        return None
    return (ra, cb)
`,
                hint: t`The inner dimensions must match: cols(A) == rows(B).`,
                checks: [
                    t`Returns None when the inner dimensions disagree.`,
                    t`Returns a tuple of the outer dimensions when defined.`,
                    t`solve((5,3),(3,2)) returns (5,2).`,
                ],
            },
            {
                title: "Coding lab: Factored double sum",
                prompt: t`Implement solve(n, m) that returns $\sum_{i=1}^{n}\sum_{j=1}^{m}(i+j)$ using the factored formula rather than nested loops.`,
                language: "python",
                starter: t`def solve(n, m):
    # Use (sum_i i)*m + n*(sum_j j)
    pass
`,
                solution: t`def solve(n, m):
    sum_i = n * (n + 1) // 2
    sum_j = m * (m + 1) // 2
    return sum_i * m + n * sum_j
`,
                hint: t`Use $\sum_{i=1}^n i = n(n+1)/2$ and count the $m$ copies of each $i$ and $n$ copies of each $j$.`,
                checks: [
                    t`Runs in constant time, without nested loops.`,
                    t`Returns an integer for nonnegative integers n and m.`,
                    t`solve(2, 3) returns 18.`,
                ],
            },
        ],
    },
    "L0.3": {
        bridge: {
            intro: t`Studying mathematics is a skill you can train: you learn to unpack a definition, test it on examples, challenge a theorem, and check your own understanding. This lesson gives a repeatable study loop that works even if you have never proved anything before.`,
            assumes: [
                t`You can read a sentence with symbols such as $x_1<x_2$ and translate it into words.`,
                t`You are willing to test an idea on small concrete numbers before generalising.`,
                t`You can ask what a definition would mean on a simple example.`,
            ],
            glossary: [
                { term: "Definition", meaning: t`An exact agreement about what a term means; for example, what it means for a function to be increasing.` },
                { term: "Counterexample", meaning: t`A single valid case where a claimed statement fails, which disproves a universal claim.` },
                { term: "Domain", meaning: t`The set of inputs on which a definition or statement is considered.` },
                { term: "Active recall", meaning: t`Trying to reproduce a definition, example or proof from memory before looking it up.` },
            ],
            check: {
                question: t`Is $f(x)=x^2$ increasing on $\mathbb{R}$? Is it increasing on $[0,\infty)$?`,
                answer: t`On $\mathbb{R}$ it is not: $-2<1$ but $f(-2)=4>1=f(1)$. On $[0,\infty)$ it is strictly increasing because $0\le x_1<x_2$ implies $x_2^2-x_1^2=(x_2-x_1)(x_2+x_1)>0$.`,
            },
        },
        deepDive: [
            {
                heading: "A study loop that turns reading into skill",
                paragraphs: [
                    t`For every new concept, produce three things: a concrete example, a near miss, and a boundary case. A near miss keeps almost all conditions true and breaks one, which tells you which hypothesis matters. A boundary case sits at an endpoint, equality, or degenerate parameter where a formula can change behaviour.`,
                    t`When reading a proof, label each sentence as definition, assumption, computation, or conclusion. If you cannot name the justification of a step, mark it and return later. Finish by checking a small numerical instance by hand; this is evidence about your understanding, not a proof of the general statement.`,
                ],
            },
        ],
        exampleVariants: {
            "A theorem autopsy: differentiability implies continuity": [
                {
                    title: "Autopsy of a square-root theorem",
                    prompt: t`Prove that $f(x)=\sqrt{x}$ is continuous at every $a>0$ directly from the definition, and identify which step fails at $a=0$.`,
                    hint: t`Use $\sqrt{x}-\sqrt{a}=\frac{x-a}{\sqrt{x}+\sqrt{a}}$ for $x,a>0$.`,
                    steps: [
                        t`Assume $a>0$ and let $\varepsilon>0$. Since $\sqrt{x}+\sqrt{a}\ge\sqrt{a}$, we have $|\sqrt{x}-\sqrt{a}|=\frac{|x-a|}{\sqrt{x}+\sqrt{a}}\le\frac{|x-a|}{\sqrt{a}}$.`,
                        t`Choose $\delta=\varepsilon\sqrt{a}$. If $|x-a|<\delta$, then $|\sqrt{x}-\sqrt{a}|<\varepsilon$, so $f$ is continuous at $a$.`,
                        t`At $a=0$ the denominator bound $\sqrt{a}$ is $0$; continuity still holds via $\delta=\varepsilon^2$, but the proof must handle one-sided inputs $x\ge0$ separately.`,
                    ],
                    result: t`Continuity at $a>0$ follows with $\delta=\varepsilon\sqrt a$; the boundary $a=0$ needs a different argument.`,
                },
                {
                    title: "Where a proof uses an assumption",
                    prompt: t`Suppose $f$ is differentiable at $a$. In the proof that $f$ is continuous at $a$, which line uses differentiability, and what replaces that line if $f$ is only continuous at $a$?`,
                    hint: t`Write $f(x)-f(a)=\frac{f(x)-f(a)}{x-a}(x-a)$ for $x\ne a$.`,
                    steps: [
                        t`Differentiability is used to say $\lim_{x\to a}\frac{f(x)-f(a)}{x-a}=f'(a)$ is finite.`,
                        t`A finite limit times $(x-a)\to0$ gives $f(x)-f(a)\to0$.`,
                        t`If $f$ is only continuous, the quotient need not have a finite limit — $|x|$ at $0$ has left/right slopes $\pm1$ — so the line cannot be used.`,
                    ],
                    result: t`The quotient limit is exactly the step that differentiability supplies and continuity alone does not.`,
                },
                {
                    title: "Testing the converse with a piecewise function",
                    prompt: t`Let $g(x)=x\sin(1/x)$ for $x\ne0$ and $g(0)=0$. Show $g$ is continuous at $0$ and investigate differentiability there.`,
                    hint: t`Use $|\sin(1/x)|\le1$ for continuity; for differentiability inspect $\frac{g(h)-g(0)}h=\sin(1/h)$.`,
                    steps: [
                        t`Continuity: $|g(x)-g(0)|=|x\sin(1/x)|\le|x|\to0$ as $x\to0$.`,
                        t`Difference quotient at $0$: $\frac{g(h)-g(0)}{h}=\sin(1/h)$.`,
                        t`As $h\to0$, $\sin(1/h)$ oscillates between $-1$ and $1$ and has no limit, so $g'(0)$ does not exist.`,
                    ],
                    result: t`$g$ is continuous at $0$ but not differentiable there; continuity is strictly weaker.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Definition triangle for continuity",
                prompt: t`For the definition of a continuous function at a point, give one example, one non-example and one boundary case where the quantifiers matter.`,
                hint: t`Use the $\varepsilon$–$\delta$ definition: for every $\varepsilon>0$ there exists $\delta>0$ such that $|x-a|<\delta$ implies $|f(x)-f(a)|<\varepsilon$.`,
                steps: [
                    t`Example: $f(x)=2x$ is continuous at every $a$; given $\varepsilon>0$, choose $\delta=\varepsilon/2$.`,
                    t`Non-example: the step function $f(x)=0$ for $x<0$ and $f(x)=1$ for $x\ge0$ is not continuous at $0$: for $\varepsilon=1/2$, no $\delta$ works.`,
                    t`Boundary/quantifier case: $f(x)=1/x$ is continuous at every $a\ne0$, but the needed $\delta$ shrinks as $a\to0$; the definition is local, not uniform in $a$.`,
                ],
                result: t`A valid example satisfies the quantifier order, a non-example violates it, and the boundary shows why locality matters.`,
            },
            {
                title: "Definition triangle for boundedness",
                prompt: t`For "a set $S\subset\mathbb{R}$ is bounded", produce one example, one non-example, and one boundary case that clarifies the role of the constant.`,
                hint: t`A set is bounded if there exists a real number $M$ with $|x|\le M$ for every $x\in S$.`,
                steps: [
                    t`Example: $S=[0,1]$ is bounded with $M=1$; in fact any $M\ge1$ works.`,
                    t`Non-example: $S=\mathbb{N}$ is unbounded because for every candidate $M$, some integer exceeds $M$.`,
                    t`Boundary: the open interval $(0,1)$ is bounded by $M=1$ even though the endpoint is not in the set; boundedness does not require attaining the bound.`,
                ],
                result: t`Boundedness is the existence of one global bound; the supremum need not belong to the set.`,
            },
            {
                title: "Definition triangle for linear independence",
                prompt: t`For "vectors $v_1,\dots,v_k$ are linearly independent", give one example, one non-example, and one boundary case in $\mathbb{R}^2$.`,
                hint: t`Independence means the only scalars satisfying $\sum c_i v_i=0$ are all zero.`,
                steps: [
                    t`Example: $(1,0)$ and $(0,1)$ are independent: $c_1(1,0)+c_2(0,1)=(0,0)$ forces $c_1=c_2=0$.`,
                    t`Non-example: $(1,2)$ and $(2,4)$ are dependent with $2(1,2)-1(2,4)=0$ using a nonzero coefficient $-1$.`,
                    t`Boundary case: the empty list of vectors is independent vacuously; a single vector is independent exactly when it is nonzero, since $c v=0$ with $v\ne0$ forces $c=0$.`,
                ],
                result: t`The definition turns dependence into a concrete equation with unknown coefficients.`,
            },
        ],
        pitfalls: [
            t`Memorising words without producing an example and a non-example.`,
            t`Forgetting the domain inside a definition; a function can be increasing on one interval and not on a larger one.`,
            t`Treating a single numerical check as proof of a universal statement.`,
        ],
        coding: [
            {
                title: "Coding lab: Check strict increase on samples",
                prompt: t`Implement solve(pairs) where pairs is a list of (x, y) observations of a function. Return True if y strictly increases with x, assuming pairs are already sorted by x with distinct x-values; otherwise return False.`,
                language: "python",
                starter: t`def solve(pairs):
    # Check whether y is strictly increasing along the given x order
    pass
`,
                solution: t`def solve(pairs):
    ys = [y for _, y in pairs]
    return all(ys[i] < ys[i + 1] for i in range(len(ys) - 1))
`,
                hint: t`Compare each consecutive pair of y-values; an empty or single-point list passes vacuously.`,
                checks: [
                    t`Returns False when two consecutive y-values are equal.`,
                    t`Returns True for an empty list or a one-point list.`,
                    t`solve([(1,2),(2,5),(3,5)]) returns False.`,
                ],
            },
            {
                title: "Coding lab: Left and right slope agreement",
                prompt: t`Implement solve(f, a, h) that returns True if the left and right difference quotients of f at a agree within tolerance h, using step h for both sides, and False otherwise.`,
                language: "python",
                starter: t`def solve(f, a, h):
    # Compare (f(a+h)-f(a))/h with (f(a)-f(a-h))/h
    pass
`,
                solution: t`def solve(f, a, h):
    right = (f(a + h) - f(a)) / h
    left = (f(a) - f(a - h)) / h
    return abs(right - left) <= h
`,
                hint: t`Compute both one-sided quotients and compare their absolute difference to h.`,
                checks: [
                    t`Computes both one-sided quotients explicitly.`,
                    t`Returns a boolean.`,
                    t`For f(x)=x*x at a=2 and small h it returns True; for abs at 0 it returns False.`,
                ],
            },
            {
                title: "Coding lab: Find a counterexample on a grid",
                prompt: t`Implement solve(statement) where statement is a function mapping a float x to a bool. Test xs = [-2, -1, 0, 1, 2] in order and return the first x where statement(x) is False, or None if all pass.`,
                language: "python",
                starter: t`def solve(statement):
    # Return first failing x from [-2, -1, 0, 1, 2], else None
    pass
`,
                solution: t`def solve(statement):
    for x in [-2, -1, 0, 1, 2]:
        if not statement(x):
            return x
    return None
`,
                hint: t`Loop over the fixed list in order and return as soon as a check fails.`,
                checks: [
                    t`Checks the grid values in the stated order.`,
                    t`Returns None only when every sampled value satisfies the statement.`,
                    t`solve([-2, -1, 0, 1, 2], lambda x: x*x >= 2*x) returns 1, because 1*1 >= 2*1 is False.`,
                ],
            },
            {
                title: "Coding lab: Spaced-recall schedule",
                prompt: t`Implement solve(n) returning the list of review day offsets for n reviews starting at day 1 and doubling the interval each time: 1, 2, 4, 8, ...`,
                language: "python",
                starter: t`def solve(n):
    # Return [1, 2, 4, ...] of length n (empty list for n <= 0)
    pass
`,
                solution: t`def solve(n):
    return [2 ** i for i in range(n)] if n > 0 else []
`,
                hint: t`Day k stores $2^{k-1}$ for k = 1..n; handle n <= 0.`,
                checks: [
                    t`Returns an empty list for n <= 0.`,
                    t`Each entry doubles the previous one starting from 1.`,
                    t`solve(4) returns [1, 2, 4, 8].`,
                ],
            },
        ],
    },
    "L0.4": {
        bridge: {
            intro: t`A computer can check a formula on thousands of inputs in a moment, but it cannot prove a statement about all real numbers. This lesson teaches the safe role of computation: use it to find mistakes, test conjectures and build intuition, then prove the general claim with mathematics.`,
            assumes: [
                t`You can evaluate a formula such as $f(x)=x^2$ at chosen numbers.`,
                t`You know the difference between an exact equality and a decimal approximation.`,
                t`You have seen the idea of a function as a rule mapping inputs to outputs.`,
            ],
            glossary: [
                { term: "Numerical check", meaning: t`Evaluating a formula or identity on selected inputs to see whether they agree within a chosen tolerance.` },
                { term: "Tolerance", meaning: t`A small allowed error bound, such as $10^{-9}$, used when comparing floating-point numbers.` },
                { term: "Finite difference", meaning: t`An approximation to a derivative built from nearby function values, for example $\frac{f(x+h)-f(x-h)}{2h}$.` },
                { term: "Counterexample", meaning: t`An input where a claimed identity or theorem fails; one counterexample disproves a universal claim.` },
            ],
            check: {
                question: t`Does $\log(xy)=\log x+\log y$ hold for $x=y=10$ with natural logarithms?`,
                answer: t`Yes: $\ln(100)=\ln 10+\ln 10$. Numerically both sides are about $4.60517$; this one check confirms the formula for one pair only.`,
            },
        },
        deepDive: [
            {
                heading: "What computation can and cannot certify",
                paragraphs: [
                    t`Floating-point arithmetic introduces rounding error, so a sound numerical test compares quantities with a tolerance that scales with their magnitudes. A failed test usually reveals a real counterexample or an implementation bug; a passing test only says that the tested inputs behaved as expected.`,
                    t`Design tests at three scales: a tiny hand-computable case, a random or grid sweep over a wide range, and a boundary or ill-conditioned case. Record the expected value before running the code so that a surprising result cannot be rationalised after the fact.`,
                ],
            },
        ],
        exampleVariants: {
            "Small-case check": [
                {
                    title: "Checking a finite geometric sum with a different ratio",
                    prompt: t`Take $r=\frac13$ and $N=3$. Verify $\sum_{k=0}^{N} r^k=\frac{1-r^{N+1}}{1-r}$ by computing both sides as fractions.`,
                    hint: t`The left side has $N+1=4$ terms: $1,r,r^2,r^3$.`,
                    steps: [
                        t`Left side: $1+\frac13+\frac19+\frac1{27}=\frac{27+9+3+1}{27}=\frac{40}{27}$.`,
                        t`Right side: $\frac{1-(1/3)^4}{1-1/3}=\frac{1-1/81}{2/3}=\frac{80/81}{2/3}=\frac{80}{81}\cdot\frac32=\frac{40}{27}$.`,
                        t`Both sides match exactly, confirming the exponent $N+1=4$ and denominator $1-r=2/3$.`,
                    ],
                    result: t`Both sides equal $\frac{40}{27}$, so the finite formula passes this small case.`,
                },
                {
                    title: "An identity check that catches a sign error",
                    prompt: t`Use $x=2$ to decide whether the candidate identity $\sin^2 x+\cos^2 x=2$ is correct. Compare with the true identity and explain what the test reveals.`,
                    hint: t`Compute $\sin 2$ and $\cos 2$ numerically; a correct universal identity must hold at every x.`,
                    steps: [
                        t`At $x=2$ rad, $\sin 2\approx0.9093$ and $\cos 2\approx-0.4161$; their squares sum to about $0.8268+0.1732=1.0000$.`,
                        t`The claimed right side $2$ disagrees with the left side, so one counterexample disproves it.`,
                        t`The true identity is $\sin^2x+\cos^2x=1$, coming from the unit circle; the failed test locates the error immediately.`,
                    ],
                    result: t`One check at $x=2$ refutes the false identity and points to the correct constant $1$.`,
                },
                {
                    title: "Boundary case for a derivative approximation",
                    prompt: t`For $f(x)=x^2$ at $x=1$, evaluate the forward difference $\frac{f(1+h)-f(1)}{h}$ and central difference $\frac{f(1+h)-f(1-h)}{2h}$ for $h=0.1$. Compare with $f'(1)=2$.`,
                    hint: t`For $x^2$ the exact forward quotient is $2+h$ and the central quotient is exactly $2$.`,
                    steps: [
                        t`Forward: $\frac{1.1^2-1}{0.1}=\frac{0.21}{0.1}=2.1$, error $+0.1$.`,
                        t`Central: $\frac{1.1^2-0.9^2}{0.2}=\frac{1.21-0.81}{0.2}=\frac{0.4}{0.2}=2.0$, exact here.`,
                        t`For a quadratic the central difference removes the linear error term; for general smooth functions the central error is $O(h^2)$ versus $O(h)$ forward.`,
                    ],
                    result: t`Forward gives $2.1$; central gives the exact $2.0$ — the central formula is more accurate at the same $h$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Design numerical checks for a trig identity",
                prompt: t`For the identity $\sin(2x)=2\sin x\cos x$, describe a small exact-angle check, a random stress test and a boundary case.`,
                hint: t`Use known special angles for the exact check; compare floating-point values with a tolerance for the sweep.`,
                steps: [
                    t`Small check: at $x=\pi/6$, left side $\sin(\pi/3)=\sqrt3/2$ and right side $2\cdot(1/2)\cdot(\sqrt3/2)=\sqrt3/2$.`,
                    t`Stress test: sample many $x$ in $[-10\pi,10\pi]$, assert $|\sin(2x)-2\sin x\cos x|\le10^{-12}(1+|\sin(2x)|)$.`,
                    t`Boundary: near $x=0$ both sides vanish, so use a relative or absolute tolerance and include $x=\pi/2$ where $\cos x=0$ and both sides are $0$.`,
                ],
                result: t`An exact special-angle check, a randomized sweep with scaled tolerance, and a zero-crossing boundary case cover the risks.`,
            },
            {
                title: "Check a matrix-vector identity numerically",
                prompt: t`Design a numerical check for the identity $(AB)x=A(Bx)$ using small random integer matrices $A\in\mathbb{R}^{2\times3}$, $B\in\mathbb{R}^{3\times2}$ and $x\in\mathbb{R}^2$.`,
                hint: t`Compute both sides exactly with integers so there is no rounding ambiguity.`,
                steps: [
                    t`Choose small integer entries for $A,B,x$ and compute $u=Bx$, then $v=Au$; compute $C=AB$ first and then $w=Cx$.`,
                    t`Assert $w=v$ entrywise with exact integer equality on several random draws.`,
                    t`Also test dimensions: $Bx$ must be length $3$, $A(Bx)$ length $2$; a shape error would reveal an indexing bug.`,
                ],
                result: t`Exact integer sampling checks associativity on concrete shapes and catches both value and indexing mistakes.`,
            },
            {
                title: "Falsify a mistaken norm identity",
                prompt: t`A student claims $\|x+y\|_2^2=\|x\|_2^2+\|y\|_2^2$ for all vectors. Find a counterexample in $\mathbb{R}^2$ and state the missing term.`,
                hint: t`Expand $\|x+y\|^2=(x+y)\cdot(x+y)$.`,
                steps: [
                    t`Take $x=(1,0)$ and $y=(0,1)$: left side is $\|(1,1)\|^2=2$; right side is $1+1=2$, so this pair accidentally works because $x\perp y$.`,
                    t`Take $x=(1,0)$ and $y=(1,0)$: left side is $\|(2,0)\|^2=4$; right side is $1+1=2$, which fails.`,
                    t`The true expansion is $\|x+y\|^2=\|x\|^2+\|y\|^2+2x\cdot y$; the missing term $2x\cdot y$ vanishes only for orthogonal vectors.`,
                ],
                result: t`$x=y=(1,0)$ is a counterexample; the missing cross term is $2x\cdot y$.`,
            },
        ],
        pitfalls: [
            t`Comparing floating-point values with exact equality instead of a tolerance.`,
            t`Running random tests and concluding a general theorem is proved.`,
            t`Choosing only easy inputs and missing branch or boundary failures.`,
        ],
        coding: [
            {
                title: "Coding lab: Check log-product identity",
                prompt: t`Implement solve(x, y) returning True if $|\ln(xy)-\ln x-\ln y|\le10^{-9}(1+|\ln(xy)|)$ for positive floats x and y, else False.`,
                language: "python",
                starter: t`import math

def solve(x, y):
    # Check the log-product identity within a scaled tolerance
    pass
`,
                solution: t`import math

def solve(x, y):
    if x <= 0 or y <= 0:
        return False
    left = math.log(x * y)
    right = math.log(x) + math.log(y)
    return abs(left - right) <= 1e-9 * (1 + abs(left))
`,
                hint: t`Return False for nonpositive inputs; compare with an absolute tolerance scaled by $1+|\ln(xy)|$.`,
                checks: [
                    t`Rejects nonpositive inputs instead of raising a math domain error.`,
                    t`Uses math.log, not a base-10 log.`,
                    t`solve(2, 8) returns True.`,
                ],
            },
            {
                title: "Coding lab: Stable log-sum-exp",
                prompt: t`Implement solve(vals) that returns the log-sum-exp $\ln\sum_i e^{v_i}$ of a nonempty list using the max-shift trick, rounded to 6 decimals.`,
                language: "python",
                starter: t`import math

def solve(vals):
    # Numerically stable log-sum-exp
    pass
`,
                solution: t`import math

def solve(vals):
    m = max(vals)
    return round(m + math.log(sum(math.exp(v - m) for v in vals)), 6)
`,
                hint: t`Subtract m=max(vals) before exponentiating, then add m back after taking the log.`,
                checks: [
                    t`Does not overflow for large inputs such as [1000.0, 1000.0].`,
                    t`Returns a finite float rounded to 6 decimals.`,
                    t`solve([0.0, 0.0]) returns 0.693147 (ln 2).`,
                ],
            },
            {
                title: "Coding lab: Finite-difference derivative check",
                prompt: t`Implement solve(x, h) returning the central difference approximation to the derivative of $f(t)=t^2$ at x using step h, rounded to 6 decimals, together with the absolute error from $2x$. Return (approx, error).`,
                language: "python",
                starter: t`def solve(x, h):
    # Central difference for f(t)=t**2, then error vs 2*x
    pass
`,
                solution: t`def solve(x, h):
    approx = ((x + h) ** 2 - (x - h) ** 2) / (2 * h)
    return round(approx, 6), round(abs(approx - 2 * x), 6)
`,
                hint: t`Compute ((x+h)**2 - (x-h)**2)/(2*h); the true derivative is 2*x.`,
                checks: [
                    t`Uses the central rather than forward difference.`,
                    t`Returns two values (approx, error) rounded to 6 decimals.`,
                    t`solve(2, 1e-3) returns (4.0, 0.0).`,
                ],
            },
            {
                title: "Coding lab: Stress-test an identity",
                prompt: t`Implement solve(xs, ys) where xs and ys are equal-length lists of positive floats. Count how many pairs satisfy $|\ln(xy)-\ln x-\ln y|\le10^{-9}(1+|\ln(xy)|)$, and return (passed, total).`,
                language: "python",
                starter: t`import math

def solve(xs, ys):
    # Count pairs passing the log-product identity tolerance
    pass
`,
                solution: t`import math

def solve(xs, ys):
    passed = 0
    for x, y in zip(xs, ys):
        left = math.log(x * y)
        right = math.log(x) + math.log(y)
        if abs(left - right) <= 1e-9 * (1 + abs(left)):
            passed += 1
    return passed, len(xs)
`,
                hint: t`Zip the lists, apply the same tolerance check per pair, and count passes.`,
                checks: [
                    t`Iterates over paired elements with zip.`,
                    t`Returns a tuple (passed, total) with total equal to len(xs).`,
                    t`Two trivial positive pairs both pass and return (2, 2).`,
                ],
            },
        ],
    },
    C0: {
        bridge: {
            intro: t`This checkpoint brings together the habits of Module M0: translate a claim into typed mathematical notation, negate a quantified sentence carefully, and design a numerical check. It assumes only the reading and algebra skills from the first four lessons.`,
            assumes: [
                t`You can name sets, tuples, maps and tensors and check shapes in a matrix product.`,
                t`You can read quantifiers $\forall$ and $\exists$ and negate them by swapping the quantifier and negating the predicate.`,
                t`You know that examples illustrate a claim while counterexamples refute a universal one.`,
            ],
            glossary: [
                { term: "Quantifier order", meaning: t`Whether a variable can depend on an earlier one; $\forall x\exists y$ allows $y=y(x)$, while $\exists y\forall x$ does not.` },
                { term: "Shape", meaning: t`The list of dimensions of an array; matrix product requires matching inner dimensions.` },
                { term: "Falsifiable", meaning: t`A claim precise enough that one can describe what observation would refute it.` },
                { term: "Counterexample", meaning: t`A concrete object satisfying the hypotheses but violating the conclusion.` },
            ],
            check: {
                question: t`Negate: "For every function $f$ there exists a point $x$ where $f$ is continuous."`,
                answer: t`$\exists f\ \forall x$: $f$ is not continuous at $x$. The universal quantifier becomes existential and vice versa, and the predicate is negated.`,
            },
        },
        deepDive: [
            {
                heading: "Putting the orientation toolkit together",
                paragraphs: [
                    t`A paper-style sentence usually mixes types, quantifiers and a verification request. Handle them in that order: assign a set and shape to each symbol, write the quantifier order explicitly, then say what a failing example would look like.`,
                    t`When you negate a statement, keep parentheses around the domains of each quantifier. Most errors in reading definitions come from moving a negated predicate past a quantifier without flipping it.`,
                ],
            },
        ],
        exampleVariants: {},
        depthWorkedVariants: [
            {
                title: "Translate an attention-head shape claim",
                prompt: t`A paper writes: "Given token representations $X\in\mathbb{R}^{n\times d}$ and projection matrices $W_Q,W_K,W_V\in\mathbb{R}^{d\times d_k}$, the head produces $\operatorname{softmax}(XW_Q(XW_K)^\top/\sqrt{d_k})XW_V$." State the shape of every intermediate array.`,
                hint: t`Track $n$ tokens and $d_k$ head dimension; $(XW_K)^\top$ swaps the last two dimensions.`,
                steps: [
                    t`$Q=XW_Q\in\mathbb{R}^{n\times d_k}$ and $K=XW_K\in\mathbb{R}^{n\times d_k}$, so $K^\top\in\mathbb{R}^{d_k\times n}$.`,
                    t`$QK^\top/\sqrt{d_k}\in\mathbb{R}^{n\times n}$; softmax is applied row by row.`,
                    t`Multiplying the $n\times n$ attention weights by $V=XW_V\in\mathbb{R}^{n\times d_k}$ gives an $n\times d_k$ output.`,
                ],
                result: t`$Q,K,V\in\mathbb{R}^{n\times d_k}$, scores and attention weights in $\mathbb{R}^{n\times n}$, output in $\mathbb{R}^{n\times d_k}$.`,
            },
            {
                title: "Negate a generalization-bound statement",
                prompt: t`A theorem says: "For every $\varepsilon>0$ there exists $N$ such that for all $n\ge N$, $|\hat R_n-R|\le\varepsilon$." Write its negation with explicit quantifiers.`,
                hint: t`Negate the predicate and swap $\forall$ with $\exists$ in the prefix.`,
                steps: [
                    t`Original prefix: $\forall\varepsilon>0\ \exists N\ \forall n\ge N:\ |\hat R_n-R|\le\varepsilon$.`,
                    t`Negation: $\exists\varepsilon>0\ \forall N\ \exists n\ge N:\ |\hat R_n-R|>\varepsilon$.`,
                    t`Meaning: some fixed tolerance fails infinitely often, for every proposed cutoff $N$.`,
                ],
                result: t`$\exists\varepsilon>0\ \forall N\ \exists n\ge N$ with $|\hat R_n-R|>\varepsilon$; the witness $\varepsilon$ is fixed before $N$ is chosen.`,
            },
            {
                title: "Design checks for a shape-and-value claim",
                prompt: t`You read that for $A\in\mathbb{R}^{m\times n}$ and $x\in\mathbb{R}^n$, $\|Ax\|_2\le\|A\|_F\|x\|_2$. Describe a small check, a random check and a boundary case.`,
                hint: t`Use a diagonal matrix or identity for the small check; compare computed norms for random matrices.`,
                steps: [
                    t`Small check: $A=\operatorname{diag}(2,1)$ and $x=(1,1)$ gives $Ax=(2,1)$, $\|Ax\|=\sqrt5$, $\|A\|_F=\sqrt5$, $\|x\|=\sqrt2$, and $\sqrt5\le\sqrt{10}$.`,
                    t`Random check: draw small integer matrices and vectors, compute both sides and assert the inequality.`,
                    t`Boundary: $x=0$ gives equality $0=0$; a rank-one matrix gives equality along its rank-one direction.`,
                ],
                result: t`Identity/diagonal small tests, random integer sweeps, and zero or rank-one boundary cases check shape and inequality.`,
            },
        ],
        pitfalls: [
            t`Forgetting to swap quantifiers when negating a definition.`,
            t`Adding matrix factors whose inner dimensions do not match.`,
            t`Writing a "convergence" claim without specifying the mode (almost sure, in probability, in expectation).`,
        ],
        coding: [
            {
                title: "Coding lab: Shape-compatible matmul",
                prompt: t`Implement solve(A, B) taking matrix shapes (rows, cols) and returning the product shape tuple if defined, otherwise None.`,
                language: "python",
                starter: t`def solve(A, B):
    # Return (rows_A, cols_B) when cols_A == rows_B, else None
    pass
`,
                solution: t`def solve(A, B):
    if A[1] != B[0]:
        return None
    return (A[0], B[1])
`,
                hint: t`The inner dimensions A[1] and B[0] must be equal.`,
                checks: [
                    t`Returns None on incompatible shapes.`,
                    t`Returns a pair of integers on compatible shapes.`,
                    t`solve((5,3),(3,7)) returns (5,7).`,
                ],
            },
            {
                title: "Coding lab: Forward pass XW",
                prompt: t`Implement solve(X, W) where X is a list of rows and W is a list of rows. Return the list of rows of the matrix product XW, rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(X, W):
    # Compute matrix product XW for list-of-lists inputs
    pass
`,
                solution: t`def solve(X, W):
    n, d = len(X), len(X[0])
    k = len(W[0])
    out = []
    for i in range(n):
        row = []
        for j in range(k):
            row.append(round(sum(X[i][p] * W[p][j] for p in range(d)), 6))
        out.append(row)
    return out
`,
                hint: t`Loop over rows i of X and columns j of W; the inner sum runs over p=0..d-1.`,
                checks: [
                    t`Handles rectangular X and W rather than assuming square matrices.`,
                    t`Rounds each output entry to 6 decimals.`,
                    t`solve([[1,2]], [[3],[4]]) returns [[11.0]].`,
                ],
            },
            {
                title: "Coding lab: Find a failing witness",
                prompt: t`Implement solve(domain, predicate) that returns the first value x in domain for which predicate(x) is False, or None if every x passes.`,
                language: "python",
                starter: t`def solve(domain, predicate):
    # Return first counterexample from domain, else None
    pass
`,
                solution: t`def solve(domain, predicate):
    for x in domain:
        if not predicate(x):
            return x
    return None
`,
                hint: t`Iterate in given order and return immediately on the first False result.`,
                checks: [
                    t`Preserves the order of domain when searching.`,
                    t`Returns None when the domain is empty or all predicates pass.`,
                    t`solve([1,2,3], lambda x: x <= 2) returns 3.`,
                ],
            },
            {
                title: "Coding lab: Weighted average loss",
                prompt: t`Implement solve(losses, weights) returning $\sum_i w_i\ell_i$ rounded to 6 decimals. Assume equal-length nonempty lists; if the weights do not sum to 1 within $10^{-9}$, normalize by their sum first.`,
                language: "python",
                starter: t`def solve(losses, weights):
    # Weighted average, normalizing weights if needed
    pass
`,
                solution: t`def solve(losses, weights):
    total = sum(weights)
    if abs(total - 1.0) > 1e-9:
        weights = [w / total for w in weights]
    return round(sum(l * w for l, w in zip(losses, weights)), 6)
`,
                hint: t`Check sum(weights) against 1; if it differs beyond tolerance, divide each weight by the sum.`,
                checks: [
                    t`Normalizes weights whose sum is not 1.`,
                    t`Uses zip to pair losses and weights.`,
                    t`solve([2,4,6],[1,1,1]) returns 4.0.`,
                ],
            },
        ],
    },

};
