import { callout, definition, example, formula, homework, interactive, list, p, quiz, steps, table, theorem } from "@/lib/course/blocks";
import type { Lesson, Module } from "@/lib/course/types";

const t = String.raw;

const lessons: Lesson[] = [
    {
        id: "L2.1",
        slug: "sets-and-cardinality",
        title: "Sets, Relations & Cardinality",
        description: "Set operations, power sets, relations, functions as relations, finite counting and the surprising hierarchy of infinite sizes.",
        durationMinutes: 18,
        level: "beginner",
        objectives: [
            t`Perform set operations and prove identities such as De Morgan's laws.`,
            t`Count finite sets using the power-set, product and inclusion–exclusion rules.`,
            t`Distinguish countable from uncountable sets and explain Cantor's diagonal argument.`,
        ],
        sections: [
            {
                id: "sets-operations",
                title: "Sets and their algebra",
                blocks: [
                    p(t`A set is determined entirely by its elements. We write $x \in A$ when $x$ belongs to $A$; two sets are equal when they have the same elements, so showing $A = B$ means showing $A \subseteq B$ and $B \subseteq A$. The empty set $\emptyset$ has no elements, and a set with $n$ elements is called finite with cardinality $|A| = n$.`),
                    definition("Basic set operations", t`Given sets $A$ and $B$ inside a universe $U$, the union, intersection, difference and complement are defined by their membership conditions:`, t`A \cup B = \{x : x \in A \lor x \in B\}, \qquad A \cap B = \{x : x \in A \land x \in B\}`),
                    formula(t`A \setminus B = \{x : x \in A \land x \notin B\}, \qquad A^{c} = U \setminus A = \{x \in U : x \notin A\}`, "Difference and complement relative to a universe U"),
                    p(t`Membership statements translate directly into logic: union is "or", intersection is "and", complement is "not". This is why set identities mirror logical equivalences. Negating "in $A$ or in $B$" gives "not in $A$ and not in $B$", which is the first De Morgan law.`),
                    theorem("De Morgan's laws", t`For all sets $A, B$ inside a universe $U$: $(A \cup B)^c = A^c \cap B^c$ and $(A \cap B)^c = A^c \cup B^c$.`, t`(A \cup B)^c = A^c \cap B^c, \qquad (A \cap B)^c = A^c \cup B^c`),
                    example("A concrete De Morgan check", t`Let $U = \{1,2,3,4,5\}$, $A = \{1,2\}$ and $B = \{2,3\}$. Verify $(A \cup B)^c = A^c \cap B^c$.`, { steps: [t`$A \cup B = \{1,2,3\}$, so its complement is $\{4,5\}$.`, t`$A^c = \{3,4,5\}$ and $B^c = \{1,4,5\}$.`, t`Their intersection is $\{4,5\}$, matching the left side.`], result: t`Both sides equal $\{4,5\}$.` }),
                    interactive("set-venn", t`Fix A = {1,2,3,4} and B = {3,4,5,6} inside U = {1,…,7}. Switch operations and watch which elements are highlighted.`),
                ],
            },
            {
                id: "subsets-power",
                title: "Subsets and power sets",
                blocks: [
                    p(t`The **power set** $\mathcal{P}(A)$ is the set of all subsets of $A$, including $\emptyset$ and $A$ itself. If $A$ has $n$ elements, each element of $A$ has an independent yes/no choice for membership in a subset, so there are $2^n$ subsets.`),
                    definition("Power set and ordered pairs", t`$\mathcal{P}(A) = \{S : S \subseteq A\}$. The Cartesian product $A \times B = \{(a,b) : a \in A,\ b \in B\}$ consists of ordered pairs, and $A_1 \times \cdots \times A_k$ of ordered $k$-tuples.`, t`|\mathcal{P}(A)| = 2^{|A|}, \qquad |A \times B| = |A|\,|B|`),
                    example("Power set by listing", t`List $\mathcal{P}(A)$ for $A = \{1,2,3\}$ and count its elements.`, { steps: [t`Size $0$: $\emptyset$.`, t`Size $1$: $\{1\}, \{2\}, \{3\}$.`, t`Size $2$: $\{1,2\}, \{1,3\}, \{2,3\}$.`, t`Size $3$: $\{1,2,3\}$.`], result: t`There are $1+3+3+1=8=2^3$ subsets.` }),
                    p(t`In machine learning, a binary classification label can be identified with a subset of classes, a batch of $n$ examples with an $n$-tuple from the input space, and an event with a subset of a sample space. Power sets look abstract until you notice that $\mathcal{P}(U)$ is the space of all possible events.`),
                ],
            },
            {
                id: "relations-functions",
                title: "Relations and functions",
                blocks: [
                    p(t`A **relation** between $A$ and $B$ is any subset $R \subseteq A \times B$. We write $aRb$ for $(a,b) \in R$. A relation on $A$ can be reflexive, symmetric, or transitive; when it has all three properties it is an **equivalence relation** and partitions $A$ into equivalence classes.`),
                    definition("Equivalence relation", t`A relation $\sim$ on $A$ is an equivalence relation if for all $a,b,c \in A$: (1) $a \sim a$ (reflexive), (2) $a \sim b \implies b \sim a$ (symmetric), (3) $a \sim b$ and $b \sim c \implies a \sim c$ (transitive).`, t`a \sim b \iff [a] = [b], \qquad A = \bigcup_{a \in A} [a]`),
                    p(t`The union on the right is over distinct equivalence classes, which are pairwise disjoint. Sorting objects by a shared property — the partition induced by a map — is the most common use of equivalence relations in mathematics.`),
                    p(t`A **function** $f : A \to B$ is a relation $R \subseteq A \times B$ such that every $a \in A$ appears in exactly one pair $(a,b) \in R$. This is the same "exactly one output" rule from M0.2, now phrased as a property of a set of pairs.`),
                    p(t`For finite sets, a function $f : A \to B$ is injective only if $|A| \le |B|$; surjective only if $|A| \ge |B|$; and bijective only if $|A| = |B|$. This simple counting obstruction is the finite shadow of a much deeper fact about infinite sets.`),
                ],
            },
            {
                id: "finite-counting",
                title: "Cardinality and inclusion–exclusion",
                blocks: [
                    p(t`For finite sets, cardinality is additive over disjoint unions: if $A \cap B = \emptyset$, then $|A \cup B| = |A| + |B|$. For overlapping sets, elements of the intersection are counted twice, which gives the two-set principle of inclusion–exclusion.`),
                    formula(t`|A \cup B| = |A| + |B| - |A \cap B|`, "Inclusion–exclusion for two finite sets"),
                    p(t`The same correction extends to three or more sets by alternating intersections. For three sets:`),
                    formula(t`|A \cup B \cup C| = |A|+|B|+|C| - |A\cap B| - |A\cap C| - |B\cap C| + |A\cap B\cap C|`, "Three-set inclusion–exclusion"),
                    example("Counting with overlap", t`In a class of $40$ students, $25$ study Python, $18$ study mathematics, and $10$ study both. How many study at least one subject? How many study neither?`, { steps: [t`Let $P$ and $M$ be the two sets. $|P \cup M| = 25 + 18 - 10 = 33$.`, t`The remaining students study neither: $40 - 33 = 7$.`], result: t`$33$ study at least one, $7$ study neither.` }),
                    example("Counting functions", t`How many functions $f : \{1,2,3\} \to \{a,b\}$ are there? How many are injective?`, { steps: [t`Each of the $3$ inputs independently chooses one of $2$ outputs: $2^3 = 8$ functions.`, t`An injective function needs distinct outputs for the three inputs, but the codomain has only two elements, so none exists.`], result: t`$8$ functions in total; $0$ injective ones.` }),
                ],
            },
            {
                id: "infinite-cardinality",
                title: "Countable and uncountable infinity",
                blocks: [
                    p(t`For infinite sets, "same size" is defined by bijection rather than counting. Two sets $A$ and $B$ have the same cardinality, written $|A| = |B|$, if there is a bijection between them. The natural numbers $\mathbb{N}$ are the benchmark: a set is **countably infinite** if it is in bijection with $\mathbb{N}$.`),
                    definition("Countable and uncountable", t`A set is countable if it is finite or in bijection with $\mathbb{N}$. Otherwise it is uncountable. The cardinality of $\mathbb{N}$ is denoted $\aleph_0$ (aleph-null).`, t`|\mathbb{N}| = |\mathbb{Z}| = |\mathbb{Q}| = \aleph_0, \qquad |\mathbb{R}| > \aleph_0`),
                    p(t`Surprisingly, the integers and the rationals are countable — they can be arranged in a single infinite list. The reals cannot. Cantor's diagonal argument shows that any proposed list of real numbers in $(0,1)$ misses at least one real number.`),
                    steps("Cantor's diagonal argument", [{ title: "Assume a complete list", text: t`Suppose every real in $(0,1)$ could be listed as $x_1, x_2, x_3, \dots$, each written in decimal form.` }, { title: "Build a diagonal number", text: t`Define $x$ whose $n$-th decimal digit differs from the $n$-th decimal digit of $x_n$ (avoiding $9$s to prevent ambiguity such as $0.4999\dots = 0.5$).` }, { title: "Reach a contradiction", text: t`Then $x \in (0,1)$, but $x$ differs from $x_n$ at digit $n$ for every $n$. So $x$ is not in the list, contradicting the assumption that the list was complete.` }, { title: "Conclude", text: t`No such list exists: $\mathbb{R}$ is uncountable, and infinite sets do not all have the same size.` }]),
                    callout("insight", "Why cardinality matters for probability and computing", t`Sample spaces in probability are sets of outcomes; continuous spaces such as $[0,1]$ must be uncountable for densities to behave differently from sums over countable outcomes. In computing, countability underlies the distinction between enumerable procedures and uncountably many real-valued functions.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`Which of the following sets is countably infinite?`, [t`The real interval $[0,1]$`, t`The set $\mathbb{Q}$ of rational numbers`, t`The power set $\mathcal{P}(\mathbb{N})$`, t`The set of all functions $\mathbb{R} \to \mathbb{R}$`], 1, t`The rationals can be enumerated by diagonal traversal of fractions; the reals are uncountable, and the power set of N and the set of all real functions are even larger.`),
                    homework([{ title: "Prove a set identity", prompt: t`Prove that $A \setminus (B \cup C) = (A \setminus B) \cap (A \setminus C)$ by showing both inclusions.`, criteria: [t`The proof starts by taking an arbitrary element of the left side.`, t`Each set operation is translated into a logical statement.`, t`Both inclusions are established.`], hint: t`Write $x \in A \setminus (B \cup C)$ as $x \in A \land \neg(x \in B \lor x \in C)$ and apply De Morgan.`, solution: t`$x \in A \setminus (B \cup C) \iff x \in A \land (x \notin B \land x \notin C) \iff (x \in A \land x \notin B) \land (x \in A \land x \notin C) \iff x \in (A \setminus B) \cap (A \setminus C)$. Each step is reversible, so the sets are equal.` }, { title: "Inclusion–exclusion survey", prompt: t`Among $100$ students, $50$ use Python, $40$ use R, $30$ use Julia, $20$ use Python and R, $15$ use Python and Julia, $10$ use R and Julia, and $5$ use all three. How many use at least one of the three?`, criteria: [t`The three-set inclusion–exclusion formula is applied with all signs correct.`, t`The final count is computed and interpreted.`], solution: t`$50+40+30-20-15-10+5 = 80$. The remaining $20$ use none of the three.` }, { title: "Equivalence classes", prompt: t`Define a relation on $\mathbb{Z}$ by $a \sim b$ iff $a - b$ is even. Show that $\sim$ is an equivalence relation and describe its equivalence classes.`, criteria: [t`Reflexivity, symmetry and transitivity are each verified.`, t`The classes are described explicitly.`, t`It is clear that the classes partition $\mathbb{Z}$.`], solution: t`Reflexive: $a-a=0$ is even. Symmetric: if $a-b=2k$ then $b-a=-2k$ is even. Transitive: if $a-b$ and $b-c$ are even, their sum $a-c$ is even. The two classes are the even integers and the odd integers.` }], t`Practice: sets and cardinality`),
                ],
            },
        ],
        takeaway: "Set operations are logic in disguise. Finite counting tracks overlap carefully, while infinite cardinality replaces counting with bijection and reveals that some infinities are strictly larger than others.",
    },
    {
        id: "L2.2",
        slug: "logic-and-proof-methods",
        title: "Logic & Proof Methods",
        description: "Propositions, truth tables, quantifiers, implications, and the standard proof templates: direct, contrapositive, contradiction, existence and uniqueness.",
        durationMinutes: 20,
        level: "beginner",
        objectives: [
            t`Translate statements into propositional and predicate logic and evaluate truth tables.`,
            t`Negate quantified statements correctly by flipping quantifiers and negating the predicate.`,
            t`Choose and write direct, contrapositive, contradiction and counterexample arguments.`,
        ],
        sections: [
            {
                id: "propositions",
                title: "Propositions and connectives",
                blocks: [
                    p(t`A **proposition** is a statement that is either true or false, not both. We build compound propositions using negation $\neg P$, conjunction $P \land Q$, disjunction $P \lor Q$, implication $P \implies Q$ and biconditional $P \iff Q$.`),
                    table([t`$P$`, t`$Q$`, t`$\neg P$`, t`$P \land Q$`, t`$P \lor Q$`, t`$P \implies Q$`, t`$P \iff Q$`], [[t`T`, t`T`, t`F`, t`T`, t`T`, t`T`, t`T`], [t`T`, t`F`, t`F`, t`F`, t`T`, t`F`, t`F`], [t`F`, t`T`, t`T`, t`F`, t`T`, t`T`, t`F`], [t`F`, t`F`, t`T`, t`F`, t`F`, t`T`, t`T`]], t`Truth table for the five basic connectives`),
                    p(t`The implication row that surprises newcomers is $F \implies F$ being true. An implication $P \implies Q$ is a promise: it only fails when the premise is true and the conclusion is false. When $P$ is false, the promise has not been broken.`),
                    definition("Converse, contrapositive and negation", t`For the implication $P \implies Q$, the converse is $Q \implies P$, the contrapositive is $\neg Q \implies \neg P$, and the negation is $P \land \neg Q$.`, t`(P \implies Q) \equiv (\neg Q \implies \neg P), \qquad \neg(P \implies Q) \equiv (P \land \neg Q)`),
                    p(t`An implication and its contrapositive are logically equivalent — they have the same truth value in every row. The converse is not equivalent to the original: "if it rains, the street is wet" does not license "if the street is wet, it rained."`),
                    interactive("logic", t`Flip P and Q and switch expressions. Check that P → Q and ¬Q → ¬P have identical columns in the truth table.`),
                ],
            },
            {
                id: "quantifiers",
                title: "Predicates and quantifiers",
                blocks: [
                    p(t`A predicate $P(x)$ is a statement with a free variable, such as "$x$ is even." Quantifiers bind the variable and turn it into a proposition: $\forall x \in S,\ P(x)$ says every element of $S$ satisfies $P$, and $\exists x \in S,\ P(x)$ says at least one does.`),
                    formula(t`\neg\bigl(\forall x \in S,\ P(x)\bigr) \equiv \exists x \in S,\ \neg P(x), \qquad \neg\bigl(\exists x \in S,\ P(x)\bigr) \equiv \forall x \in S,\ \neg P(x)`, "Negation moves through quantifiers and flips them"),
                    p(t`Order matters. "$\forall x \exists y,\ y > x$" is true on $\mathbb{R}$: for each $x$, choose $y = x+1$. "$\exists y \forall x,\ y > x$" is false: no single real exceeds every real. Variables bound by quantifiers are dummy names; renaming them does not change the statement.`),
                    example("Negating a convergence statement", t`Negate the definition $\lim_{n\to\infty} a_n = L$, namely $\forall \varepsilon > 0\ \exists N\ \forall n > N : |a_n - L| < \varepsilon$.`, { steps: [t`Flip the first quantifier: $\exists \varepsilon > 0$.`, t`Flip the second: $\forall N$.`, t`Flip the third: $\exists n > N$.`, t`Negate the inequality: $|a_n - L| \ge \varepsilon$.`], result: t`$\exists \varepsilon > 0\ \forall N\ \exists n > N : |a_n - L| \ge \varepsilon$. In words: some fixed tolerance is violated arbitrarily late.` }),
                    example("A quantified claim with a counterexample", t`Decide whether "$\forall x \in \mathbb{R},\ x^2 \ge x$" is true and justify your answer.`, { steps: [t`A universal claim is disproved by a single counterexample.`, t`Try $x = \frac12$: $x^2 = \frac14$ while $x = \frac12$, and $\frac14 < \frac12$.`], result: t`The statement is false; $x = \frac12$ is a counterexample.` }),
                ],
            },
            {
                id: "proof-templates",
                title: "The four proof templates",
                blocks: [
                    p(t`Most elementary proofs use one of four templates. Choosing the right one is often most of the work; the rest is careful algebra and logical bookkeeping.`),
                    table([t`Template`, t`To prove`, t`You assume`, t`You derive`], [[t`Direct`, t`$P \implies Q$`, t`$P$`, t`$Q$`], [t`Contrapositive`, t`$P \implies Q$`, t`$\neg Q$`, t`$\neg P$`], [t`Contradiction`, t`$P$`, t`$\neg P$`, t`a contradiction`], [t`Counterexample`, t`$\neg(\forall x,\ P(x))$`, t`one specific $x$`, t`$\neg P(x)$`]], t`A quick reference for choosing a proof strategy`),
                    definition("Direct proof", t`To prove $P \implies Q$ directly, assume $P$ is true and use definitions, known theorems and valid deductions to conclude $Q$.`),
                    example("Direct proof: sum of two even integers", t`Prove that if $m$ and $n$ are even integers, then $m+n$ is even.`, { steps: [t`Assume $m$ and $n$ are even. By definition of even, there exist integers $k$ and $\ell$ with $m = 2k$ and $n = 2\ell$.`, t`Then $m + n = 2k + 2\ell = 2(k + \ell)$.`, t`Since $k + \ell$ is an integer, $m+n$ is twice an integer, hence even.`], result: t`The implication is proved directly from the definition of "even".` }),
                    definition("Proof by contrapositive", t`To prove $P \implies Q$, it is equivalent to prove $\neg Q \implies \neg P$. Assume the conclusion is false and derive that the hypothesis is false.`),
                    example("Contrapositive: squares and parity", t`Prove that if $n^2$ is even, then $n$ is even.`, { steps: [t`The contrapositive is: if $n$ is odd, then $n^2$ is odd.`, t`Assume $n = 2k+1$ for some integer $k$. Then $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$.`, t`This is odd, so the contrapositive holds, and therefore so does the original implication.`], result: t`Proved by contrapositive.` }),
                    definition("Proof by contradiction", t`To prove a statement $S$, assume $\neg S$ and derive a contradiction (both $R$ and $\neg R$ for some statement $R$). Since a contradiction cannot be true, $\neg S$ is false, so $S$ is true.`),
                    example("Contradiction: irrationality of √2", t`Prove that $\sqrt{2}$ is irrational.`, { steps: [t`Assume $\sqrt{2}$ is rational, so $\sqrt{2} = p/q$ with integers $p,q$, $q \ne 0$, and $\gcd(p,q)=1$.`, t`Squaring gives $2q^2 = p^2$, so $p^2$ is even, hence $p$ is even: $p = 2k$.`, t`Substituting gives $2q^2 = 4k^2$, so $q^2 = 2k^2$ and $q$ is also even.`, t`Then $2$ divides both $p$ and $q$, contradicting $\gcd(p,q)=1$.`], result: t`The assumption is false, so $\sqrt{2}$ is irrational.` }),
                    callout("warning", "Contradiction vs. contrapositive", t`A contrapositive proof of $P \implies Q$ ends by deriving $\neg P$ from $\neg Q$. A contradiction proof of $P \implies Q$ assumes $P$ **and** $\neg Q$ and derives any contradiction. Both are valid, but mixing them up can leave a proof with an unused assumption.`),
                ],
            },
            {
                id: "existence-uniqueness",
                title: "Existence, uniqueness and “without loss of generality”",
                blocks: [
                    p(t`Many mathematical statements have the form "$\exists! x,\ P(x)$": there exists exactly one object with property $P$. Proving $\exists! x\, P(x)$ has two parts: **existence** (produce an $x$ and verify $P(x)$) and **uniqueness** (assume $P(x)$ and $P(y)$, then prove $x = y$).`),
                    example("Existence and uniqueness", t`Show that every real number $b$ has a unique real solution to $2x + 1 = b$.`, { steps: [t`Existence: set $x = (b-1)/2$. Then $2x + 1 = (b-1) + 1 = b$.`, t`Uniqueness: if $2x+1=b$ and $2y+1=b$, then $2x = 2y$, so $x = y$.`], result: t`A unique solution exists for every $b \in \mathbb{R}$.` }),
                    p(t`"Without loss of generality" (WLOG) signals that a symmetric case is being skipped, but it is valid only when the cases really are symmetric or when relabelling covers everything. In a proof about two real numbers $a,b$, assuming $a \le b$ WLOG is fine if all hypotheses are symmetric in $a$ and $b$. It is not fine if the statement treats the two variables differently.`),
                    p(t`In deep learning theory, logical hygiene shows up whenever a paper claims "there exists a network achieving zero loss" (an existence claim) versus "the minimizer is unique" (a uniqueness claim). Each needs its own argument, and the failure of one does not automatically imply the failure of the other.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`What is the contrapositive of "If $f$ is differentiable at $a$, then $f$ is continuous at $a$"?`, [t`If $f$ is continuous at $a$, then $f$ is differentiable at $a$.`, t`If $f$ is not continuous at $a$, then $f$ is not differentiable at $a$.`, t`If $f$ is not differentiable at $a$, then $f$ is not continuous at $a$.`, t`If $f$ is differentiable at $a$, then $f$ is not continuous at $a$.`], 1, t`Contrapositive swaps and negates: ¬Q → ¬P, i.e. not continuous implies not differentiable.`),
                    homework([{ title: "Truth table with three variables", prompt: t`Construct a truth table for $(P \land Q) \implies (P \lor R)$ and decide whether it is a tautology.`, criteria: [t`All eight rows for $P,Q,R$ are listed.`, t`Intermediate columns for $P \land Q$ and $P \lor R$ are shown.`, t`The final column is interpreted correctly.`], solution: t`Whenever $P \land Q$ is true, $P$ is true, so $P \lor R$ is true. Hence the implication is true in every row; it is a tautology.` }, { title: "Negate and simplify", prompt: t`Negate "$\forall \delta > 0\ \exists x : |x-a| < \delta \land f(x) \ge f(a)+1$" and simplify the negation so all negations sit directly in front of atomic statements.`, criteria: [t`Quantifiers are flipped in the correct order.`, t`De Morgan's law is applied to the conjunction.`, t`The final statement is readable in words.`], solution: t`$\exists \delta > 0\ \forall x : |x-a| \ge \delta \lor f(x) < f(a)+1$. In words: there is a fixed radius such that every point inside it has $f(x) < f(a)+1$.` }, { title: "Write two proofs", prompt: t`Prove: (a) the sum of two odd integers is even, by direct proof; (b) if $3n+2$ is odd, then $n$ is odd, by contrapositive.`, criteria: [t`Each proof starts with the correct assumption.`, t`Definitions of even and odd are used explicitly.`, t`No step assumes the conclusion.`], solution: t`(a) Let $m=2k+1$, $n=2\ell+1$. Then $m+n=2(k+\ell+1)$, even. (b) Contrapositive: if $n$ is even, $n=2k$, then $3n+2=6k+2=2(3k+1)$ is even.` }], t`Practice: logic and proof`),
                ],
            },
        ],
        takeaway: "Every proof is an argument with explicit assumptions and a valid chain of implications. Before choosing a technique, negate the quantifiers and identify the precise logical form of what must be shown.",
    },
    {
        id: "L2.3",
        slug: "induction-and-recursion",
        title: "Induction & Recursion",
        description: "The principle of mathematical induction, strong induction, recursive definitions, sums, inequalities, Fibonacci numbers and structural induction.",
        durationMinutes: 18,
        level: "beginner",
        objectives: [
            t`State and use the principle of mathematical induction, including base case and inductive step.`,
            t`Use strong induction and recursive definitions to prove statements about sequences and algorithms.`,
            t`Identify and avoid common induction errors.`,
        ],
        sections: [
            {
                id: "induction",
                title: "The domino principle",
                blocks: [
                    p(t`Mathematical induction proves a statement $P(n)$ for all integers $n \ge n_0$ in two moves. If the first domino falls and every falling domino knocks down the next, then all dominoes fall.`),
                    definition("Principle of mathematical induction", t`To prove $P(n)$ for all integers $n \ge n_0$, it suffices to prove: (1) **Base case:** $P(n_0)$ is true. (2) **Inductive step:** for every $k \ge n_0$, if $P(k)$ is true then $P(k+1)$ is true.`, t`P(n_0) \land \bigl(\forall k \ge n_0 : P(k) \implies P(k+1)\bigr) \implies \forall n \ge n_0 : P(n)`),
                    p(t`The assumption $P(k)$ inside the inductive step is called the **inductive hypothesis**. It is not circular reasoning: you are proving a conditional, "if $P(k)$ then $P(k+1)$", for every $k$.`),
                    example("Sum of the first n integers", t`Prove that $\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$ for all $n \ge 1$.`, { steps: [t`Base case $n=1$: left side $=1$, right side $=\frac{1\cdot 2}{2}=1$.`, t`Inductive hypothesis: assume $\sum_{i=1}^{k} i = \frac{k(k+1)}{2}$ for some $k \ge 1$.`, t`Inductive step: $\sum_{i=1}^{k+1} i = \frac{k(k+1)}{2} + (k+1) = \frac{k(k+1) + 2(k+1)}{2} = \frac{(k+1)(k+2)}{2}$.`, t`This is the formula with $n=k+1$, so the identity holds for all $n \ge 1$.`], result: t`By induction, $\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$ for every positive integer $n$.` }),
                    example("A divisibility statement", t`Prove that $3^{2n} - 1$ is divisible by $8$ for every integer $n \ge 0$.`, { steps: [t`Base case $n=0$: $3^0 - 1 = 0$, which is divisible by $8$.`, t`Inductive hypothesis: assume $3^{2k} - 1 = 8m$ for some integer $m$.`, t`Inductive step: $3^{2(k+1)} - 1 = 9 \cdot 3^{2k} - 1 = 9(8m + 1) - 1 = 72m + 8 = 8(9m+1)$.`], result: t`Divisible by $8$ for all $n \ge 0$.` }),
                ],
            },
            {
                id: "variants",
                title: "Strong induction and starting points",
                blocks: [
                    p(t`Sometimes $P(k)$ alone is not enough to reach $P(k+1)$; you need several earlier cases. **Strong induction** lets you assume all cases from $n_0$ up to $k$.`),
                    definition("Strong induction", t`To prove $P(n)$ for all $n \ge n_0$, assume $P(n_0), P(n_0+1), \dots, P(k)$ are all true for some $k \ge n_0$, and prove $P(k+1)$. The base cases may need to include several values.`, t`\bigl(\forall j \in [n_0,k] : P(j)\bigr) \implies P(k+1)`),
                    example("Every integer is a product of primes", t`Prove by strong induction that every integer $n \ge 2$ is either prime or a product of primes.`, { steps: [t`Base case $n=2$: $2$ is prime.`, t`Strong inductive hypothesis: assume every integer $j$ with $2 \le j \le k$ is prime or a product of primes.`, t`Consider $k+1$. If it is prime, done. Otherwise $k+1 = ab$ with integers $2 \le a,b \le k$.`, t`By the strong hypothesis, $a$ and $b$ are each prime or products of primes; multiplying their factorizations gives one for $k+1$.`], result: t`Every integer $n \ge 2$ is prime or a product of primes.` }),
                    callout("warning", "Induction starting at zero, but not where you think", t`The statement $\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$ also holds at $n=0$ if the empty sum is $0$. But a formula such as "$n^2 + n + 41$ is prime" holds for $n=0,1,\dots,39$ and fails at $n=40$ ($40^2+40+41=41^2$). Checking many small values is not a proof.`),
                ],
            },
            {
                id: "recursion",
                title: "Recursive definitions",
                blocks: [
                    p(t`A **recursive definition** defines an object in terms of smaller versions of itself, anchored by a base case. The factorial is the simplest example: $0! = 1$ and $(n+1)! = (n+1)\, n!$. Induction is the natural tool for proving properties of recursively defined objects.`),
                    formula(t`F_0 = 0, \quad F_1 = 1, \qquad F_{n+1} = F_n + F_{n-1}\ (n \ge 1)`, "The Fibonacci sequence"),
                    example("A Fibonacci identity", t`Prove that $\sum_{i=1}^{n} F_i = F_{n+2} - 1$ for all $n \ge 1$.`, { steps: [t`Base case $n=1$: $F_1 = 1$ and $F_3 - 1 = 2 - 1 = 1$.`, t`Inductive hypothesis: assume $\sum_{i=1}^{k} F_i = F_{k+2} - 1$.`, t`Inductive step: add $F_{k+1}$: $\sum_{i=1}^{k+1} F_i = F_{k+2} - 1 + F_{k+1} = (F_{k+2} + F_{k+1}) - 1 = F_{k+3} - 1$.`], result: t`The identity holds for all $n \ge 1$.` }),
                    p(t`Recursive definitions are everywhere in computer science: the syntax of a programming language, the size of a tree, the running time of a recursive algorithm, and the number of nodes in a computation graph are all defined by a base case plus a rule for building larger objects. **Structural induction** proves properties of such objects by checking the base case and showing each construction rule preserves the property.`),
                    example("Recursive algorithm and its count", t`For $n \ge 1$, define $T(n)$ by $T(1) = 1$ and $T(n) = 2T(n/2) + n$ for powers of two. Compute $T(2^m)$ and guess a closed form.`, { steps: [t`Unroll: $T(2^m) = 2T(2^{m-1}) + 2^m$.`, t`Divide by $2^m$: $T(2^m)/2^m = T(2^{m-1})/2^{m-1} + 1$.`, t`With $T(1)/1 = 1$, this gives $T(2^m)/2^m = m+1$, so $T(2^m) = 2^m(m+1)$.`, t`In terms of $n = 2^m$: $T(n) = n(\log_2 n + 1)$.`], result: t`$T(n) = n(\log_2 n + 1)$ for $n$ a power of two; this is the merge-sort recurrence.` }),
                ],
            },
            {
                id: "common-errors",
                title: "Where induction proofs go wrong",
                blocks: [
                    list([t`**Missing base case.** Without a starting truth, the induction step proves only "$P(k) \implies P(k+1)$", which is vacuous if no $P(k)$ is true.`, t`**Assuming the conclusion.** Using $P(k+1)$ inside the proof of $P(k+1)$ is circular. Check that every use of the hypothesis is at index $k$ (or ≤k in strong induction).`, t`**Wrong index range.** If the step needs two previous cases, the base case must verify both. A proof that uses $P(k-1)$ with only $P(n_0)$ established has a gap at $n_0+1$.`, t`**Unjustified algebra.** The inductive step must be a valid derivation for arbitrary $k$, not just the values you tested.`]),
                    callout("dl", "Induction in convergence proofs", t`Many convergence proofs for iterative algorithms use telescoping bounds or "by induction on $t$" to show a Lyapunov function decreases. The base case is the initialization; the induction step is one update of the algorithm. A common error in papers is a step that silently requires a stronger hypothesis, which is why strong induction is often introduced as a clean fix.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`What fails in a purported induction proof that establishes $P(k) \implies P(k+1)$ for all $k \ge 1$ but never shows $P(1)$?`, [t`Nothing; the implication alone is enough.`, t`The chain never starts, so no value is forced to be true.`, t`It proves $P(n)$ is false for all $n$.`, t`The inductive step must start at $k=0$.`], 1, t`Induction needs both a base case and the step. Without a true base case, the implication may hold vacuously while the statement is false everywhere.`),
                    homework([{ title: "Prove a sum formula", prompt: t`Prove by induction that $\sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}$ for all $n \ge 1$.`, criteria: [t`The base case is checked explicitly.`, t`The inductive hypothesis is stated.`, t`The algebra for $n=k+1$ is shown and simplifies to the target formula.`], solution: t`Base $n=1$: $1=1\cdot2\cdot3/6=1$. Step: assume the formula for $k$. Then $\sum_{i=1}^{k+1} i^2 = \frac{k(k+1)(2k+1)}{6} + (k+1)^2 = \frac{(k+1)(k(2k+1)+6(k+1))}{6} = \frac{(k+1)(2k^2+7k+6)}{6} = \frac{(k+1)(k+2)(2k+3)}{6}$.` }, { title: "Induction with inequalities", prompt: t`Prove that $2^n > n^2$ for every integer $n \ge 5$. Is the statement true for all $n \ge 1$? Explain.`, criteria: [t`The base case $n=5$ is checked.`, t`The inductive step uses the inductive hypothesis and justifies any auxiliary inequality.`, t`Small counterexamples are identified.`], hint: t`In the step, compare $2(k+1)^2$ with $(k+1)^2$ using $k \ge 5$.`, solution: t`Base $n=5$: $32>25$. Step: if $2^k > k^2$, then $2^{k+1} = 2\cdot 2^k > 2k^2$. Since $k \ge 5$, $k^2 > 2k+1$, so $2k^2 = k^2+k^2 > k^2+2k+1 = (k+1)^2$. For $n=1$ the inequality holds ($2>1$), but it fails for $n=2$ ($4=4$), $n=3$ ($8<9$) and $n=4$ ($16=16$). Thus the starting point $n_0=5$ is essential.` }, { title: "Strong induction with two base cases", prompt: t`Define $a_0 = 1$, $a_1 = 3$, and $a_n = 4a_{n-1} - 4a_{n-2}$ for $n \ge 2$. Compute the first terms, guess a closed form, and prove it by strong induction.`, criteria: [t`At least the first five terms are computed.`, t`A closed form is proposed.`, t`The strong induction checks both required base cases and uses both previous values in the step.`], solution: t`$a_0=1, a_1=3, a_2=8, a_3=20, a_4=48$. Guess $a_n = (n+1)2^n$: checks $1,3,8,20,48$. Step: assuming $a_{k}=(k+1)2^k$ and $a_{k-1}=k2^{k-1}$, $a_{k+1}=4a_k-4a_{k-1}=4(k+1)2^k - 4k2^{k-1} = (4k+4-2k)2^k = (2k+4)2^k = (k+2)2^{k+1}$.` }], t`Practice: induction and recursion`),
                ],
            },
        ],
        takeaway: "Induction is the bridge from one case to all cases: verify the anchor, state the hypothesis explicitly, and make the step valid for arbitrary k. Recursion defines infinite families from finite rules, and proof by induction is how those families are controlled.",
    },
    {
        id: "L2.4",
        slug: "combinatorics-and-counting",
        title: "Combinatorics & Counting",
        description: "Counting principles, permutations and combinations, Pascal's identity, the binomial theorem, inclusion–exclusion, pigeonhole and stars and bars.",
        durationMinutes: 20,
        level: "beginner",
        objectives: [
            t`Apply the sum and product rules to decompose counting problems.`,
            t`Count arrangements and selections with permutations, combinations and multinomial coefficients.`,
            t`Use Pascal's identity, the binomial theorem, pigeonhole and inclusion–exclusion to prove counting claims.`,
        ],
        sections: [
            {
                id: "basic-principles",
                title: "The sum and product rules",
                blocks: [
                    p(t`Two principles generate most of combinatorics. The **sum rule** applies when a choice splits into disjoint cases: if case 1 has $m$ options and case 2 has $n$ options, there are $m+n$ options overall. The **product rule** applies to sequential independent choices: if the first step has $m$ options and for each one the second has $n$ options, there are $mn$ outcomes.`),
                    example("A two-step count", t`A café offers $3$ breads and $4$ fillings. How many distinct sandwiches can be made? How many can be made with at most one filling (including none)?`, { steps: [t`With one bread and one filling, the product rule gives $3 \cdot 4 = 12$ sandwiches.`, t`With no filling, there are $3$ choices of bread. By the sum rule, at most one filling gives $12 + 3 = 15$.`], result: t`$12$ filled sandwiches; $15$ including bread-only.` }),
                    p(t`The product rule is often disguised as "for each element of a set, choose..." and is exactly the cardinality rule for Cartesian products from M2.1: $|A_1 \times \cdots \times A_k| = |A_1|\cdots|A_k|$. The sum rule is the cardinality rule for disjoint unions.`),
                ],
            },
            {
                id: "permutations-combinations",
                title: "Permutations, combinations and binomial coefficients",
                blocks: [
                    p(t`An **ordered arrangement** of $k$ distinct objects chosen from $n$ is a **permutation** (or $k$-permutation). There are $n$ choices for the first position, $n-1$ for the second, and so on, giving $n(n-1)\cdots(n-k+1)$ arrangements.`),
                    formula(t`P(n,k) = \frac{n!}{(n-k)!}, \qquad \binom{n}{k} = \frac{n!}{k!(n-k)!}`, "Ordered selections (permutations) and unordered selections (combinations)"),
                    p(t`If order does not matter, each unordered $k$-element subset is counted $k!$ times by the ordered count. Dividing by $k!$ gives the binomial coefficient $\binom{n}{k}$, read "$n$ choose $k$." By convention $0! = 1$, so $\binom{n}{0} = \binom{n}{n} = 1$.`),
                    example("Choosing a committee", t`From $10$ students, how many ways are there to choose a president, a vice-president and a treasurer? How many ways to choose a committee of $3$?`, { steps: [t`The three officers are ordered: $P(10,3) = 10 \cdot 9 \cdot 8 = 720$.`, t`A committee is unordered: $\binom{10}{3} = \frac{10\cdot9\cdot8}{3!} = 120$.`, t`Equivalently, each committee has $3! = 6$ orderings, and $720/6 = 120$.`], result: t`$720$ officer slates; $120$ committees.` }),
                    definition("Binomial coefficient identities", t`The binomial coefficient satisfies symmetry, Pascal's identity and the absorption identity:`, t`\binom{n}{k} = \binom{n}{n-k}, \qquad \binom{n+1}{k} = \binom{n}{k} + \binom{n}{k-1}, \qquad k\binom{n}{k} = n\binom{n-1}{k-1}`),
                    p(t`Pascal's identity has a one-line combinatorial proof: among subsets of size $k$ from $\{1,\dots,n+1\}$, either the element $n+1$ is absent (choose $k$ from the first $n$: $\binom{n}{k}$ ways) or it is present (choose the remaining $k-1$: $\binom{n}{k-1}$ ways). The cases are disjoint and exhaustive, so the sum rule finishes the argument.`),
                    interactive("binomial", t`Slide n and k to see Pascal's triangle highlight the chosen entry. The entry counts k-element subsets of an n-element set.`),
                ],
            },
            {
                id: "binomial-theorem",
                title: "The binomial theorem and multinomials",
                blocks: [
                    p(t`Expanding $(x+y)^n$ means multiplying $n$ factors, each contributing either $x$ or $y$. A term $x^{n-k}y^k$ arises by choosing $y$ from exactly $k$ of the factors, which can be done in $\binom{n}{k}$ ways.`),
                    formula(t`(x+y)^n = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} y^k`, "The binomial theorem"),
                    example("Subsets and coefficients", t`Evaluate $\sum_{k=0}^{n} \binom{n}{k}$ and interpret the result.`, { steps: [t`Set $x=y=1$ in the binomial theorem: $(1+1)^n = \sum_{k=0}^n \binom{n}{k}$.`, t`The left side is $2^n$.`, t`Combinatorially, the sum counts all subsets of an $n$-element set, grouped by size; there are $2^n$ subsets because each element is either included or not.`], result: t`$\sum_{k=0}^{n} \binom{n}{k} = 2^n$.` }),
                    p(t`For more than two categories, the **multinomial coefficient** counts arrangements of a multiset with $n_1$ objects of type 1, $n_2$ of type 2, and so on, with $n_1 + \cdots + n_r = n$:`),
                    formula(t`\binom{n}{n_1,\dots,n_r} = \frac{n!}{n_1!\,n_2!\cdots n_r!}`, "Number of strings with prescribed letter counts"),
                    p(t`Binomial coefficients also govern the binomial distribution in probability: the probability of exactly $k$ successes in $n$ independent trials with success probability $p$ is $\binom{n}{k}p^k(1-p)^{n-k}$. The coefficient counts which trials succeed; the powers supply the probabilities.`),
                ],
            },
            {
                id: "advanced-counting",
                title: "Pigeonhole, inclusion–exclusion and stars and bars",
                blocks: [
                    theorem("Pigeonhole principle", t`If $n+1$ objects are placed into $n$ boxes, at least one box contains at least two objects. More generally, if $N$ objects are placed into $k$ boxes, some box contains at least $\lceil N/k \rceil$ objects.`, t`N > k \implies \exists \text{ box with at least } \left\lceil \frac{N}{k} \right\rceil \text{ objects}`),
                    example("Pigeonhole in a group", t`Show that among any $13$ people, at least two share a birth month.`, { steps: [t`There are $12$ possible birth months (the boxes) and $13$ people (the objects).`, t`Since $13 > 12$, by the pigeonhole principle some month contains at least $\lceil 13/12 \rceil = 2$ people.`], result: t`At least two people share a birth month.` }),
                    p(t`**Inclusion–exclusion** counts a union of sets by adding individual sizes, subtracting pairwise overlaps, adding triple overlaps, and so on. For counting arrangements with restrictions, start with all arrangements and subtract those violating at least one restriction.`),
                    example("Derangements of three items", t`Count permutations of $\{1,2,3\}$ with no fixed point (no $i$ in position $i$).`, { steps: [t`Total permutations: $3! = 6$. Let $A_i$ be the permutations with $i$ fixed. $|A_i| = 2! = 2$.`, t`Pairwise intersections: fixing two points forces the third, so $|A_i \cap A_j| = 1$. Triple intersection: $|A_1\cap A_2\cap A_3| = 1$.`, t`Inclusion–exclusion: $|A_1 \cup A_2 \cup A_3| = 3\cdot 2 - 3\cdot 1 + 1 = 4$.`, t`Derangements: $6 - 4 = 2$, namely $(2,3,1)$ and $(3,1,2)$.`], result: t`There are $2$ derangements of three objects.` }),
                    p(t`**Stars and bars** counts ways to distribute $n$ identical objects into $k$ labelled boxes. Represent a distribution as a string of $n$ stars and $k-1$ bars separating the boxes. There are $\binom{n+k-1}{k-1}$ such strings. If every box must receive at least one object, pre-place one in each box and distribute the remaining $n-k$: $\binom{n-1}{k-1}$ ways.`),
                    formula(t`\text{non-negative solutions of } x_1+\cdots+x_k = n: \quad \binom{n+k-1}{k-1}`, "Stars and bars"),
                    callout("dl", "Counting in probability and model capacity", t`Counting arguments estimate the number of possible labelings, hypotheses or discretized parameter configurations. Pigeonhole-style and counting bounds often appear in lower bounds for learning and communication: if there are too many distinguishable objects for the number of available messages, two objects must collide.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`How many $4$-letter strings can be formed from the letters of the word MATH if letters may not repeat?`, [t`$4$`, t`$16$`, t`$24$`, t`$256$`], 2, t`There are 4 choices for the first letter, 3 for the second, 2 for the third and 1 for the fourth: 4! = 24.`),
                    homework([{ title: "Counting passwords", prompt: t`A password consists of $2$ distinct letters from the $26$-letter alphabet followed by $3$ digits from $0$–$9$ (digits may repeat). How many passwords are there? How many have no repeated digit?`, criteria: [t`The letter and digit portions are counted separately and multiplied.`, t`Order within each portion is handled correctly.`, t`Both cases are computed explicitly.`], solution: t`Letters: $26 \cdot 25 = 650$. Digits with repetition: $10^3 = 1000$. Total: $650{,}000$. With distinct digits: $10\cdot9\cdot8 = 720$, giving $650\cdot720 = 468{,}000$.` }, { title: "Pascal's identity by story", prompt: t`Give a combinatorial proof that $\binom{n+1}{k} = \binom{n}{k} + \binom{n}{k-1}$. Then use Pascal's identity repeatedly to compute $\binom{6}{3}$ from rows $5$.`, criteria: [t`The proof splits subsets according to whether a distinguished element is included.`, t`The two cases are shown to be disjoint and exhaustive.`, t`The numerical computation uses Pascal's identity explicitly.`], solution: t`Proof as in the lesson: subsets of $\{1,\dots,n+1\}$ of size $k$, with or without $n+1$. For row $5$: $\binom51=5,\binom52=10,\binom53=10,\binom54=5$. So $\binom62=5+10=15$, $\binom63=10+10=20$.` }, { title: "Stars and bars in ML", prompt: t`How many ways can $8$ identical GPUs be assigned to $4$ labelled experiments? How many ways if every experiment must receive at least one GPU?`, criteria: [t`The non-negative case is identified as stars and bars.`, t`The positive case is reduced by pre-assigning one GPU per experiment.`, t`Both values are computed.`], solution: t`Non-negative: $\binom{8+4-1}{4-1}=\binom{11}{3}=165$. Positive: pre-assign one to each, leaving $4$: $\binom{4+4-1}{3}=\binom73=35$.` }], t`Practice: combinatorics`),
                ],
            },
        ],
        takeaway: "Count a complex object by decomposing it into disjoint cases (sum rule) and independent steps (product rule), then correct for order and overlaps. Binomial coefficients and inclusion–exclusion are the two most reusable corrections.",
    },
    {
        id: "L2.5",
        slug: "asymptotics-and-growth",
        title: "Asymptotics & Growth",
        description: "Big-O, big-Omega, big-Theta and little-o notation, limit tests, growth hierarchies, Stirling's formula and how complexity statements are read in papers.",
        durationMinutes: 18,
        level: "beginner",
        objectives: [
            t`Read and write formal O, Ω, Θ and o definitions with explicit constants and thresholds.`,
            t`Compare growth rates using limits and standard hierarchies.`,
            t`Interpret asymptotic statements in algorithm analysis and learning theory without losing the hidden constants.`,
        ],
        sections: [
            {
                id: "big-o",
                title: "Big-O and its siblings",
                blocks: [
                    p(t`Asymptotic notation compares functions as their arguments grow. Big-O gives an upper bound up to a constant factor beyond some threshold. It deliberately discards constant factors and finitely many initial terms.`),
                    definition("Big-O", t`We write $f(n) = O(g(n))$ if there exist constants $C > 0$ and $n_0$ such that $|f(n)| \le C|g(n)|$ for all $n \ge n_0$. We say "$f$ is big-O of $g$" or "$f$ grows at most as fast as $g$."`, t`f(n) = O(g(n)) \iff \exists C > 0\ \exists n_0\ \forall n \ge n_0 : |f(n)| \le C|g(n)|`),
                    p(t`The notation is asymmetric and power comes from the existential quantifiers: the constants $C$ and $n_0$ may depend on $f$ and $g$ but not on $n$. Matching quantifier order matters. The companion bounds are:`),
                    formula(t`f = \Omega(g) \iff g = O(f), \qquad f = \Theta(g) \iff f = O(g) \land f = \Omega(g), \qquad f = o(g) \iff \lim_{n\to\infty} \frac{f(n)}{g(n)} = 0`, "Lower bound, tight bound and strict growth"),
                    p(t`The notation $f(n) = O(g(n))$ uses an equals sign by convention but really expresses a relation between functions. Avoid chaining it as if it were equality: from $f = O(n)$ and $h = O(n)$ you cannot conclude $f = h$. When a bound is needed inside another expression, write $f(n) \in O(g(n))$ or keep track of the constant.`),
                    example("Proving a big-O bound from the definition", t`Show that $3n^2 + 5n + 2 = O(n^2)$.`, { steps: [t`For $n \ge 1$: $5n \le 5n^2$ and $2 \le 2n^2$.`, t`Therefore $3n^2 + 5n + 2 \le 3n^2 + 5n^2 + 2n^2 = 10n^2$ for all $n \ge 1$.`, t`Take $C = 10$ and $n_0 = 1$; the definition is satisfied.`], result: t`$3n^2+5n+2 = O(n^2)$; in fact it is $\Theta(n^2)$.` }),
                    example("Not every function is comparable", t`Compare $f(n) = n$ and $g(n) = n^{1+\sin n}$.`, { steps: [t`For infinitely many integers $n$, $\sin n$ is arbitrarily close to $1$, making $n^{1+\sin n}$ nearly $n^2$, which grows faster than $n$.`, t`For infinitely many other integers $n$, $\sin n$ is arbitrarily close to $-1$, making $n^{1+\sin n}$ nearly constant, which grows slower than $n$.`, t`The ratio $f(n)/g(n)$ oscillates and has no limit; neither $f = O(g)$ nor $g = O(f)$ holds.`], result: t`Asymptotic bounds are only a partial order on functions, not a total one.` }),
                ],
            },
            {
                id: "limit-test",
                title: "The limit test and standard hierarchy",
                blocks: [
                    p(t`For positive functions, limits make asymptotic comparisons mechanical. Let $L = \lim_{n\to\infty} f(n)/g(n)$, allowing $L = \infty$. If $0 < L < \infty$, then $f = \Theta(g)$; if $L = 0$, then $f = o(g)$ (and $f = O(g)$); if $L = \infty$, then $g = o(f)$.`),
                    formula(t`L = \lim_{n\to\infty}\frac{f(n)}{g(n)} : \quad L=0 \Rightarrow f=o(g), \quad 0<L<\infty \Rightarrow f=\Theta(g), \quad L=\infty \Rightarrow g=o(f)`, "Limit test for positive functions"),
                    p(t`The growth hierarchy below is worth knowing cold. Each function is eventually smaller than the next:`),
                    formula(t`1 \ll \log n \ll n^{\epsilon} \ll n \ll n\log n \ll n^2 \ll 2^n \ll n!`, "Common growth rates (for fixed ε > 0)"),
                    p(t`Polynomials are ordered by degree: the leading term dominates. Logarithms grow slower than every positive power, and exponentials with base $>1$ grow faster than every polynomial. A common mistake is to treat $\log n$ as "close to $n$"; it is closer to a constant than to any power of $n$.`),
                    example("Comparing n log n and n²", t`Show that $n \log_2 n = o(n^2)$.`, { steps: [t`Form the ratio $\frac{n\log_2 n}{n^2} = \frac{\log_2 n}{n}$.`, t`For $n \ge 1$, $\log_2 n \le n$, and in fact the ratio tends to $0$ (for example by L'Hôpital's rule or the standard hierarchy).`], result: t`Since the ratio tends to $0$, $n\log_2 n = o(n^2)$, and also $n\log_2 n = O(n^2)$.` }),
                ],
            },
            {
                id: "stirling",
                title: "Stirling's formula and factorials",
                blocks: [
                    p(t`Factorials appear in permutations, binomial coefficients and probability. Stirling's formula approximates $n!$ with tight relative error:`),
                    formula(t`n! \sim \sqrt{2\pi n}\left(\frac{n}{e}\right)^n, \qquad n! = \Theta\left(\sqrt{n}\left(\frac{n}{e}\right)^n\right)`, "Stirling's approximation"),
                    p(t`Here $a_n \sim b_n$ means $a_n/b_n \to 1$ as $n \to \infty$. The formula shows $n!$ grows faster than $c^n$ for every constant $c > 1$, since $(n/e)^n$ eventually overwhelms any fixed exponential.`),
                    example("Asymptotics of binomial coefficients", t`Estimate the central binomial coefficient $\binom{2n}{n}$ up to exponential-order factors using Stirling.`, { steps: [t`Write $\binom{2n}{n} = \frac{(2n)!}{(n!)^2}$ and substitute Stirling: $\frac{\sqrt{4\pi n}(2n/e)^{2n}}{2\pi n (n/e)^{2n}}$.`, t`Simplify the powers of $n/e$: $(2n)^{2n}/n^{2n} = 2^{2n}$, and the constants give $\frac{1}{\sqrt{\pi n}}$.`, t`Therefore $\binom{2n}{n} \sim \frac{4^n}{\sqrt{\pi n}}$.`], result: t`$\binom{2n}{n} = \Theta(4^n/\sqrt{n})$, which grows exponentially with a polynomial correction.` }),
                    callout("insight", "Log-factorials and information theory", t`Because $n!$ overflows quickly, computations use $\log n! \approx n\log n - n$. This is the leading term of Stirling and the reason entropy and log-likelihood expressions are dominated by $n\log n$ terms.`),
                ],
            },
            {
                id: "ml-asymptotics",
                title: "Reading asymptotic statements in ML papers",
                blocks: [
                    p(t`Asymptotic statements are everywhere in algorithm analysis, statistics and learning theory. Every symbol hides constants and a threshold, so read them with three questions in mind.`),
                    list([t`**What is the variable?** $O(d)$ may hide a constant exponential in the dimension $d$, or the sample size may appear in a logarithmic factor. Good papers state what the constant depends on.`, t`**Upper or lower bound?** $O(\cdot)$ is an upper bound. A lower bound $\Omega(\cdot)$ says no algorithm can beat it; a tight bound $\Theta(\cdot)$ needs both.`, t`**Worst case or expectation?** A bound may hold deterministically for all inputs, in expectation over randomness, or with high probability. These are different claims.`]),
                    example("Rates in gradient descent", t`Suppose a paper states that gradient descent on a smooth strongly convex function satisfies $\mathcal{L}(\theta_t) - \mathcal{L}^* \le O(1/t)$ after $t$ steps. How many steps guarantee error at most $\varepsilon$?`, { steps: [t`The statement means there exist $C > 0$ and $t_0$ such that $\mathcal{L}(\theta_t) - \mathcal{L}^* \le C/t$ for all $t \ge t_0$.`, t`To make the right side at most $\varepsilon$, choose $t \ge C/\varepsilon$ (and $\ge t_0$).`, t`The hidden constant $C$ typically depends on the initial distance, the smoothness and the strong-convexity parameter.`], result: t`$O(1/\varepsilon)$ iterations suffice, with constants the paper should specify.` }),
                    callout("dl", "Big-O is not a benchmark", t`Two algorithms with the same $\Theta(n^2)$ bound can differ by orders of magnitude on realistic sizes because of constants, memory access and parallelism. Asymptotics classify how costs scale; they do not replace experiments.`),
                    p(t`We will return to these tools repeatedly: sample complexity is often written $O(d/\varepsilon^2)$ or $\tilde O(\cdot)$ (where the tilde hides logarithmic factors), and convergence proofs in optimization are chains of inequalities whose final line is an asymptotic rate. Being able to unpack the first and last line of such an argument is the goal of the proof modules that follow.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`Which statement is true?`, [t`$n^2 = O(n)$`, t`$n\log n = \Theta(n^2)$`, t`$\log n = O(n)$`, t`$2^n = O(n^2)$`], 2, t`Logarithmic functions grow slower than any positive power, so log n = O(n). The other claims are false: n² grows faster than n, n log n ≪ n², and 2ⁿ grows faster than n².`),
                    homework([{ title: "From the definition", prompt: t`Prove from the definition that $2n^2 + 3n + 1 = O(n^2)$, giving explicit $C$ and $n_0$. Also show $n^2 \ne O(n)$.`, criteria: [t`The first proof produces explicit constants and verifies the inequality for all $n \ge n_0$.`, t`The second part argues by contradiction or shows the ratio $n^2/n = n$ is unbounded.`], solution: t`For $n \ge 1$, $2n^2+3n+1 \le 2n^2+3n^2+n^2 = 6n^2$, so $C=6$, $n_0=1$. If $n^2 \le C n$ for all $n \ge n_0$, divide by $n$: $n \le C$ for all $n \ge n_0$, impossible since $n$ is unbounded.` }, { title: "Ordering growth rates", prompt: t`Order the functions $n!$, $2^n$, $n^3$, $n\log n$, $\log^2 n$, $\sqrt n$ from slowest to fastest growth, and justify each adjacent comparison.`, criteria: [t`The order is correct.`, t`Each comparison is justified by a limit, a ratio, or a known hierarchy fact.`, t`Polynomial versus exponential and exponential versus factorial are addressed.`], solution: t`$\log^2 n \ll \sqrt n \ll n\log n \ll n^3 \ll 2^n \ll n!$. Justifications: logs are beaten by any power; $\sqrt n$ vs $n\log n$ ratio $\log n/\sqrt n \to 0$; $n\log n$ vs $n^3$ ratio $\log n/n^2 \to 0$; polynomials are beaten by exponentials; $2^n/n! \to 0$ since ratio is $2/(n+1) \to 0$.` }, { title: "Hidden constants", prompt: t`An algorithm uses $O(d^3)$ time per iteration and runs for $T$ iterations. A paper says total time is $O(Td^3)$. What could make this misleading in practice? Give a concrete scenario with two algorithms having the same big-O order but different running times.`, criteria: [t`The explanation mentions constants and lower-order terms.`, t`The scenario compares actual costs, not just orders.`, t`The distinction between asymptotic scaling and finite-size performance is stated.`], solution: t`For example $A(n)=10n^2$ and $B(n)=n^2+1000n$ are both $\Theta(n^2)$, but at $n=10$ A costs $1000$ while B costs $10100$; at large $n$ A is ten times slower. Also matrix-multiplication constants, memory locality and parallel hardware affect real runtime. Big-O ignores these; the hidden constant in $O(d^3)$ may itself be huge.` }], t`Practice: asymptotics`),
                ],
            },
        ],
        takeaway: "Asymptotic notation is a precise language for growth: O is an upper bound, Ω a lower bound, Θ a tight bound, and o strict dominance. Use limit tests and the standard hierarchy to compare functions quickly, and always ask what the hidden constants and quantifiers mean.",
    },
    {
        id: "C2",
        slug: "checkpoint-m2",
        title: "Checkpoint: Sets, Logic, Proofs & Combinatorics",
        description: "A mixed assessment of set proofs, logic, induction, counting and asymptotic reasoning.",
        durationMinutes: 30,
        level: "beginner",
        kind: "checkpoint",
        objectives: [
            t`Write a short rigorous proof using the appropriate template.`,
            t`Count a combinatorial object with correct case handling.`,
            t`Classify and justify asymptotic growth of elementary functions.`,
        ],
        sections: [
            {
                id: "recap",
                title: "Module recap",
                blocks: [
                    p(t`Module M2 turned calculation into proof: sets and cardinality gave precise objects, logic gave the grammar of statements, induction gave a method for infinite families, combinatorics gave counting arguments, and asymptotics gave a language for growth. Together these are the reasoning tools used in every theory-heavy paper that follows.`),
                    callout("insight", "You are ready for M3 when...", t`...you can prove a simple set identity, negate a quantified statement without hesitating, write an induction proof with a clearly stated hypothesis, count selections with and without order, and prove a big-O bound from the definition.`),
                ],
            },
            {
                id: "tasks",
                title: "Checkpoint tasks",
                blocks: [
                    homework([{ title: "Set proof", prompt: t`Prove that $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ using element-wise logical equivalences. State which distributive law of logic you use at each step.`, criteria: [t`Both directions or a chain of equivalences is given.`, t`The distributive law is identified.`, t`The final equality follows from the equivalence.`], solution: t`$x \in A \cap (B \cup C) \iff x \in A \land (x \in B \lor x \in C) \iff (x \in A \land x \in B) \lor (x \in A \land x \in C) \iff x \in (A \cap B) \cup (A \cap C)$, using distributivity of ∧ over ∨.` }, { title: "Contradiction proof", prompt: t`Prove that there is no rational number $r$ with $r^2 = 3$. Indicate exactly where unique prime factorization or a divisibility argument is used.`, criteria: [t`The proof assumes $r = p/q$ in lowest terms.`, t`It derives that both $p$ and $q$ are divisible by $3$.`, t`The contradiction with lowest terms is explicit.`], solution: t`If $r=p/q$ in lowest terms, $p^2=3q^2$, so $3\mid p^2$. Since $3$ is prime, $3\mid p$; write $p=3k$. Then $9k^2=3q^2$, so $q^2=3k^2$ and $3\mid q$. This contradicts $\gcd(p,q)=1$.` }, { title: "Induction proof", prompt: t`Prove that $\sum_{k=1}^{n} (2k-1) = n^2$ for all $n \ge 1$. Then explain in one sentence why this is geometrically plausible.`, criteria: [t`Base case and inductive step are complete.`, t`The inductive hypothesis is explicitly stated.`, t`The geometric explanation mentions nested squares or adding the next odd number.`], solution: t`Base $n=1$: $1=1$. Step: assume $\sum_{k=1}^{n}(2k-1)=n^2$; then adding $2n+1$ gives $n^2+2n+1=(n+1)^2$. Geometrically, an $n\times n$ square gains $2n+1$ cells in an L-shape to form an $(n+1)\times(n+1)$ square.` }, { title: "Counting with restrictions", prompt: t`How many integers from $1$ to $1000$ are divisible by $3$ or by $5$? How many are divisible by neither?`, criteria: [t`Floors for counts are computed.`, t`Inclusion–exclusion is applied correctly.`, t`The "neither" count is derived from the complement.`], solution: t`Multiples of $3$: $\lfloor 1000/3\rfloor=333$. Of $5$: $200$. Of $15$: $66$. Union: $333+200-66=467$. Neither: $1000-467=533$.` }, { title: "Asymptotic comparison", prompt: t`Show that $\log_2(n!) = \Theta(n\log n)$. You may use Stirling's formula, but state clearly which part you use.`, criteria: [t`A lower bound and an upper bound are both given.`, t`The role of Stirling is stated.`, t`Constants are allowed; the order is correct.`], solution: t`Using $n! \sim \sqrt{2\pi n}(n/e)^n$, $\log_2(n!) = n\log_2 n - n\log_2 e + \frac12\log_2(2\pi n) + o(1)$. The $n\log_2 n$ term dominates, so $\log_2(n!) = \Theta(n\log n)$. More elementarily, $(n/2)^{n/2} \le n! \le n^n$ gives the lower bound for $n \ge 2$.` }], t`Show what you can prove, count and bound`),
                    quiz(t`Which proof strategy is most direct for proving: "If $n^2$ is odd, then $n$ is odd"?`, [t`Direct proof assuming $n^2$ is odd.`, t`Contrapositive: if $n$ is even, then $n^2$ is even.`, t`Counterexample with $n=3$.`, t`Induction on $n$.`], 1, t`The contrapositive turns the statement into an easy even/even calculation: n = 2k implies n² = 4k², even.`),
                ],
            },
        ],
        takeaway: "Rigorous reasoning is a craft: choose the logical form, name the objects and assumptions, then make every step checkable. With sets, logic, induction, counting and asymptotics in hand, you are ready to begin linear algebra in M3.",
    },
];

export const m2Module: Module = {
    id: "M2",
    layer: 1,
    title: "Sets, Logic, Proofs & Combinatorics",
    subtitle: "Learn to make rigorous statements, prove them, count the objects they describe and measure their growth.",
    description: "Rigorous reasoning for theoretical papers: set operations and cardinality, propositional and predicate logic, direct and contradiction proofs, induction and recursion, combinatorics, and asymptotic notation.",
    published: true,
    lessons,
};
