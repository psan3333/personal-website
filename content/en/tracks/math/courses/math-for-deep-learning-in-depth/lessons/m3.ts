import { callout, definition, example, formula, homework, interactive, list, p, quiz, theorem } from "@/lib/course/blocks";
import type { Lesson, Module } from "@/lib/course/types";

const t = String.raw;

const lessons: Lesson[] = [
    {
        id: "L3.1",
        slug: "vector-spaces-and-subspaces",
        title: "Vector Spaces, Subspaces and Span",
        description: "Abstract vector spaces over the real and complex numbers, the subspace test, linear combinations and spanning sets.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Verify the vector-space axioms for concrete spaces of tuples, matrices, polynomials and functions.`,
            t`Prove that a subset is a subspace using the three-part subspace test.`,
            t`Decide whether a collection of vectors spans a given space and describe the span geometrically.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`Linear algebra begins when we stop treating vectors as mere arrows and keep only the operations that arrows share: addition and scalar multiplication. A vector space is any set equipped with those two operations obeying the familiar distributive and associative rules. This abstraction lets one theorem about $\mathbb{R}^n$ apply at once to matrices, polynomials, signals and feature maps.`),
                    list([t`**Vectors are elements of a set; the space supplies the rules.** Writing $v \in V$ says which ambient space is allowed before any coordinate choice is made.`, t`**A subspace is a subset closed under the operations it inherits.** Checking $0 \in W$, closure under addition and closure under scalar multiplication is enough to verify all remaining axioms.`, t`**Span turns a list of generators into a geometric object.** The span of $v_1,\dots,v_k$ is the set of all linear combinations, available in $\mathbb{R}^3$ as a line, a plane or the whole space.`]),
                    callout("insight", "Central idea", t`**Vectors are elements of a set; the space supplies the rules.** Writing $v \in V$ says which ambient space is allowed before any coordinate choice is made.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Vector space over a field", t`A set $V$ with addition $+ : V \times V \to V$ and scalar multiplication $\cdot : \mathbb{F} \times V \to V$ is a vector space over $\mathbb{F} \in \{\mathbb{R}, \mathbb{C}\}$ when both operations are associative and commutative as required, addition has an identity $0$ and inverses, and scalar multiplication distributes over both additions and is compatible with field multiplication.`, t`( \lambda + \mu ) v = \lambda v + \mu v, \qquad \lambda ( v + w ) = \lambda v + \lambda w`),
                    theorem("Subspace test", t`A nonempty subset $W \subseteq V$ is a subspace if and only if $W$ contains $0$, is closed under addition, and is closed under scalar multiplication. Then $W$ is itself a vector space under the inherited operations.`, t`u, v \in W,\ \lambda \in \mathbb{F} \implies u + v \in W,\ \lambda u \in W`),
                    formula(t`\operatorname{span}(v_1,\dots,v_k) = \left\{\sum_{i=1}^{k} \alpha_i v_i : \alpha_i \in \mathbb{F}\right\}`, "The span of a finite list of vectors"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("A plane through the origin in R^3", t`Let $W = \{(x,y,z) \in \mathbb{R}^3 : 2x - y + 3z = 0\}$. We show that $W$ is a subspace and identify a spanning set.`, { steps: [t`Zero vector: $2(0) - 0 + 3(0) = 0$, so $0 \in W$.`, t`Addition: if $2x_1-y_1+3z_1=0$ and $2x_2-y_2+3z_2=0$, then $2(x_1+x_2)-(y_1+y_2)+3(z_1+z_2)=0$.`, t`Scalars: multiplying the equation by $\lambda \in \mathbb{R}$ preserves the equality.`, t`Solve for $y = 2x + 3z$, so $(x,y,z) = x(1,2,0) + z(0,3,1)$.`], result: t`$W = \operatorname{span}\{(1,2,0), (0,3,1)\}$ is a plane through the origin.` }),
                    interactive("vector-playground", t`Drag the tips of two vectors to see their span, sum, difference and projection before saying which vectors are independent.`),
                    callout("warning", "Common pitfall", t`A subset defined by an affine equation such as $2x - y = 1$ is not a subspace: it misses the zero vector. Subspaces must pass through the origin; this distinction returns as the difference between linear and affine maps.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Subspace or not?", prompt: t`Decide whether $S = \{(x,y) \in \mathbb{R}^2 : xy = 0\}$ is a subspace of $\mathbb{R}^2$. If it is not, give two vectors in $S$ whose sum is not in $S$.`, criteria: [t`Test the zero vector and closure under addition explicitly.`, t`Give concrete vectors witnessing the failure.`], hint: t`Try a vector on the x-axis and a vector on the y-axis.`, solution: t`$(1,0) \in S$ and $(0,1) \in S$, but $(1,1) \notin S$ because $1 \cdot 1 \ne 0$. So $S$ is not a subspace; it is the union of two axes.` }, { title: "Span in R^3", prompt: t`Describe $\operatorname{span}\{(1,1,0),(0,1,1),(1,2,1)\}$ geometrically.`, criteria: [t`Find a linear relation among the three generators.`, t`State the dimension of the span.`], hint: t`Notice that the third vector is the sum of the first two.`, solution: t`$(1,2,1) = (1,1,0) + (0,1,1)$, and the first two vectors are not scalar multiples, so the span is the plane $x - y + z = 0$ with dimension $2$.` }], t`Practice`),
                    quiz(t`Which condition is NOT required by the subspace test for a nonempty $W \subseteq V$?`, [t`Closure under vector addition`, t`Closure under scalar multiplication`, t`Existence of a basis for $W$`, t`Containment of the zero vector`], 2, t`A subspace is guaranteed to have a basis by the general theory, but this is not something one checks directly in the subspace test.`),
                ],
            },
        ],
        takeaway: "A vector space is a set with compatible addition and scaling; subspaces are precisely the subsets closed under both operations, and span turns generators into the smallest subspace containing them.",
    },
    {
        id: "L3.2",
        slug: "bases-dimension-and-coordinates",
        title: "Linear Independence, Bases and Dimension",
        description: "Linear independence, bases, coordinates, dimension, isomorphisms and change of basis as a change of coordinates.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Test linear independence using the dependence equation.`,
            t`Find a basis and dimension of concrete subspaces of tuples, matrices and polynomials.`,
            t`Convert coordinates under a change of basis and explain why dimension is isomorphism-invariant.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`A spanning set can be redundant. Removing redundant vectors until nothing can be removed leaves a basis — a minimal generating set. Coordinates express every vector uniquely as a combination of basis vectors, turning an abstract space into $\mathbb{F}^n$ for bookkeeping.`),
                    list([t`**Independence is uniqueness of representation.** Vectors $v_1,\dots,v_k$ are independent when $\sum_i \alpha_i v_i = 0$ forces every $\alpha_i = 0$.`, t`**A basis is simultaneously independent and spanning.** Every vector in the space has exactly one coordinate representation in a basis.`, t`**Change of basis is a linear map.** Passing from basis $B$ to $C$ multiplies coordinates by the change-of-basis matrix whose columns are the $C$-coordinates of the vectors in $B$.`]),
                    callout("insight", "Central idea", t`**Independence is uniqueness of representation.** Vectors $v_1,\dots,v_k$ are independent when $\sum_i \alpha_i v_i = 0$ forces every $\alpha_i = 0$.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Basis and coordinate vector", t`A list $B = (v_1,\dots,v_n)$ is a basis of $V$ if it is linearly independent and spans $V$. Every $v \in V$ then has a unique expansion $v = \sum_{i=1}^n c_i v_i$; the column vector $[v]_B = (c_1,\dots,c_n)^T$ is the coordinate vector of $v$ relative to $B$.`, t`v = \sum_{i=1}^{n} c_i v_i \quad \text{with unique } c_i \in \mathbb{F}`),
                    theorem("Invariance of dimension", t`If $V$ has a basis of $n$ vectors, every basis of $V$ has exactly $n$ vectors. The common number $n = \dim V$ is the dimension of $V$, and any invertible linear map $V \to W$ forces $\dim V = \dim W$.`, t`\dim V = n \iff V \cong \mathbb{F}^n`),
                    formula(t`[v]_C = P_{C \leftarrow B}\,[v]_B, \qquad P_{C \leftarrow B} = \bigl[[v_1]_C \ \cdots \ [v_n]_C\bigr]`, "Change-of-basis transformation"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("Coordinates in a non-standard basis", t`In $\mathbb{R}^2$, let $B = ((1,1),(1,-1))$ and $v = (3,1)$. Find $[v]_B$.`, { steps: [t`Write $c_1(1,1) + c_2(1,-1) = (3,1)$.`, t`Add and subtract coordinates: $c_1 + c_2 = 3$ and $c_1 - c_2 = 1$.`, t`Solve: $2c_1 = 4 \Rightarrow c_1 = 2$, then $c_2 = 1$.`, t`Check: $2(1,1) + 1(1,-1) = (3,1)$.`], result: t`$[v]_B = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$.` }),
                    callout("warning", "Common pitfall", t`The coordinate vector depends on the ordered basis, not only on the vector. Always state which basis the coordinates refer to and keep the order of basis vectors fixed.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Independence in a function space", prompt: t`Are $1, x, x^2$ linearly independent in the space of polynomials of degree at most $2$? Justify your answer.`, criteria: [t`Write the dependence equation as a polynomial identity.`, t`Compare coefficients or evaluate at three points.`], hint: t`A nonzero polynomial of degree at most two cannot have three distinct roots.`, solution: t`If $a + bx + cx^2 = 0$ for all $x$, evaluating at $x = 0,1,-1$ gives $a = 0$, $a+b+c = 0$ and $a-b+c = 0$, hence $b = c = 0$. The polynomials are independent.` }, { title: "Coordinate conversion", prompt: t`Let $B = ((2,0),(1,3))$. Compute $[v]_B$ for $v = (5,6)$.`, criteria: [t`Set up and solve the two coordinate equations.`], hint: t`The second component gives $3c_2 = 6$ immediately.`, solution: t`$c_1(2,0) + c_2(1,3) = (5,6)$ gives $c_2 = 2$ and $2c_1 + 2 = 5$, so $c_1 = 3/2$. Thus $[v]_B = (3/2, 2)^T$.` }], t`Practice`),
                ],
            },
        ],
        takeaway: "A basis removes redundancy and gives every vector unique coordinates; dimension counts the size of any basis, and changing basis is a linear coordinate transformation.",
    },
    {
        id: "L3.3",
        slug: "linear-maps-kernel-and-rank",
        title: "Linear Maps, Kernel, Image and Rank–Nullity",
        description: "Linear maps between vector spaces, their matrix representations, kernel, image, rank–nullity and invertibility criteria.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Verify linearity of a map and build its matrix in given bases.`,
            t`Compute kernel, image, rank and nullity for explicit maps.`,
            t`Apply the rank–nullity theorem to relate injectivity, surjectivity and dimensions.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`A linear map respects addition and scalar multiplication. Because it is determined by its values on a basis, it can be encoded by a matrix once bases are chosen. The kernel measures information lost, the image measures what can be reached, and rank–nullity balances the two.`),
                    list([t`**Linearity is superposition.** $T(au + bv) = aT(u) + bT(v)$ for all scalars and vectors.`, t`**Kernel and image are subspaces.** $\ker T = \{v : T(v)=0\}$ measures collapse; $\operatorname{im} T = \{T(v) : v \in V\}$ is the reachable subspace of the codomain.`, t`**Rank–nullity is dimension accounting.** The source dimension splits into the lost directions and the surviving coordinates.`]),
                    callout("insight", "Central idea", t`**Linearity is superposition.** $T(au + bv) = aT(u) + bT(v)$ for all scalars and vectors.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Linear map and matrix representation", t`A map $T : V \to W$ is linear if it preserves addition and scalar multiplication. Given bases $B = (b_1,\dots,b_n)$ of $V$ and $C$ of $W$, the matrix $[T]_{C \leftarrow B}$ has columns $[T(b_j)]_C$ and satisfies $[T(v)]_C = [T]_{C \leftarrow B}[v]_B$.`, t`T(\alpha u + \beta v) = \alpha T(u) + \beta T(v)`),
                    theorem("Rank–nullity theorem", t`For a linear map $T : V \to W$ with finite-dimensional $V$, the kernel and image satisfy`, t`\dim \ker T + \dim \operatorname{im} T = \dim V`),
                    formula(t`\operatorname{rank} T = \dim \operatorname{im} T`, "Rank"),
                    formula(t`T \text{ is injective} \iff \ker T = \{0\}`, "Injectivity test"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("Rank and nullity of a projection", t`Define $T : \mathbb{R}^3 \to \mathbb{R}^2$ by $T(x,y,z) = (x+y, y+z)$. Find $\ker T$ and $\operatorname{im} T$.`, { steps: [t`Kernel: solve $x+y=0$ and $y+z=0$. Thus $x = -y$ and $z = -y$, so $\ker T = \operatorname{span}\{(-1,1,-1)\}$ and $\dim\ker T = 1$.`, t`Image: $(x+y, y+z) = x(1,0) + y(1,1) + z(0,1) = \operatorname{span}\{(1,0),(1,1)\} = \mathbb{R}^2$.`, t`Rank–nullity check: $\dim \ker T + \dim \operatorname{im} T = 1 + 2 = 3 = \dim \mathbb{R}^3$.`], result: t`$T$ is surjective but not injective; nullity $1$, rank $2$.` }),
                    interactive("matrix-transform", t`Apply a 2×2 matrix to a grid of points. When the grid collapses onto a line, the kernel is non-trivial; when it fills the plane, the map is invertible.`),
                    callout("warning", "Common pitfall", t`Injectivity of a linear map is equivalent to $\ker T = \{0\}$; checking only that $T(0) = 0$ is vacuous, since every linear map sends zero to zero.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Matrix of a derivative", prompt: t`Let $D : P_2 \to P_2$ be differentiation, with basis $B = (1,x,x^2)$. Write the matrix $[D]_B$ and compute its kernel and image.`, criteria: [t`Differentiate each basis vector and express the result in B.`, t`Read kernel and image from the matrix or directly from polynomials.`], hint: t`$D(1) = 0$, $D(x) = 1$, $D(x^2) = 2x$.`, solution: t`The columns are $(0,0,0)^T$, $(1,0,0)^T$, $(0,2,0)^T$, so $[D]_B = \begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$. The kernel is $\operatorname{span}\{1\}$ and the image is $\operatorname{span}\{1,x\}$. Rank $2$, nullity $1$.` }, { title: "When is a map invertible?", prompt: t`A linear map $T : \mathbb{R}^4 \to \mathbb{R}^4$ has a three-dimensional image. Is $T$ invertible? Explain using rank–nullity.`, criteria: [t`Use dim ker + dim im = dim V and the injectivity criterion.`], hint: t`Compute the nullity first.`, solution: t`$\dim\ker T = 4 - 3 = 1 \ne 0$, so $T$ is not injective and therefore not invertible.` }], t`Practice`),
                    quiz(t`A linear map from $\mathbb{R}^5$ to $\mathbb{R}^3$ has rank $3$. What is its nullity?`, [t`0`, t`2`, t`3`, t`5`], 1, t`Rank–nullity gives nullity $= 5 - 3 = 2$.`),
                ],
            },
        ],
        takeaway: "Linearity is preserved by matrices; kernel and image split the source dimension via rank–nullity, and injectivity, surjectivity and invertibility follow from their dimensions.",
    },
    {
        id: "L3.4",
        slug: "affine-spaces-and-dual-spaces",
        title: "Affine Spaces, Quotients and Dual Spaces",
        description: "Affine subspaces and affine maps, a working overview of quotient spaces, and dual spaces as spaces of linear measurements (covectors).",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Represent affine subspaces as translates of linear subspaces and write affine maps in homogeneous coordinates.`,
            t`Explain the universal property of quotient spaces and compute in a simple quotient.`,
            t`Interpret dual vectors as linear functionals and relate them to gradients and tensor indices.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`Many objects in machine learning are affine rather than linear: a layer with bias computes $x \mapsto Ax + b$, and a set of solutions to $Ax=b$ is a translate of $\ker A$. Dual spaces add a second viewpoint — linear measurements on vectors — that becomes essential for gradients, Lagrange multipliers and tensor algebra.`),
                    list([t`**Affine set = point + linear subspace.** $a + U$ is a shifted copy of a subspace $U$; the choice of base point $a$ is not unique, but the direction space $U$ is.`, t`**Affine maps linearize in one higher dimension.** Embedding $x \mapsto (x,1)$ turns $Ax+b$ into multiplication by a block matrix.`, t`**Quotients collapse a subspace to a point.** $V/U$ treats vectors differing by an element of $U$ as equivalent.`, t`**Dual vectors are linear functionals.** $f \in V^*$ maps vectors to scalars; in coordinates it is a row vector (covector) acting on column vectors.`]),
                    callout("insight", "Central idea", t`**Affine set = point + linear subspace.** $a + U$ is a shifted copy of a subspace $U$; the choice of base point $a$ is not unique, but the direction space $U$ is.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Affine subspace and affine map", t`A subset $A \subseteq V$ is affine if it is a translate $a + U$ of a linear subspace $U \subseteq V$. A map $F : V \to W$ is affine if $F(a + u) = F(a) + L(u)$ for a linear map $L$, equivalently $F(x) = L(x) + b$ for some $b \in W$.`, t`F(x) = L x + b, \qquad L \in \mathcal{L}(V,W),\ b \in W`),
                    theorem("Dual basis and quotient dimension", t`If $B = (v_1,\dots,v_n)$ is a basis of $V$, the dual functionals $\varphi_i$ defined by $\varphi_i(v_j) = \delta_{ij}$ form a basis of $V^*$, so $\dim V^* = \dim V$. For a subspace $U \subseteq V$, $\dim(V/U) = \dim V - \dim U$.`, t`\varphi_i(v_j) = \delta_{ij}, \qquad \dim(V/U) = \dim V - \dim U`),
                    formula(t`\begin{pmatrix} A & b \\ 0 & 1 \end{pmatrix} \begin{pmatrix} x \\ 1 \end{pmatrix} = \begin{pmatrix} Ax + b \\ 1 \end{pmatrix}`, "Homogeneous coordinates for an affine map"),
                    formula(t`\langle f, x \rangle = f(x), \qquad f \in V^*,\ x \in V`, "Pairing of a vector with a dual vector"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("Solving an affine linear system", t`Describe the solution set of $x + 2y - z = 3$ in $\mathbb{R}^3$ as an affine subspace.`, { steps: [t`Find one particular solution: set $y = z = 0$, giving $x = 3$, so $a = (3,0,0)$.`, t`Solve the homogeneous equation $x + 2y - z = 0$: $x = -2y + z$, giving direction space $U = \operatorname{span}\{(-2,1,0),(1,0,1)\}$.`, t`Combine: the solution set is $a + U = \{(3,0,0) + s(-2,1,0) + t(1,0,1)\}$.`], result: t`A plane with direction space $U$ passing through $(3,0,0)$, not through the origin.` }),
                    callout("warning", "Common pitfall", t`A fixed affine shift changes a linear map's kernel and image: the map $x \mapsto Ax + b$ with $b \ne 0$ is not linear whenever it fails to send $0$ to $0$. Keep track of whether a transformation is linear or affine before applying linear theorems.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Homogeneous matrix", prompt: t`Write the $3 \times 3$ homogeneous matrix representing the affine map $(x,y) \mapsto (2x - y + 1, 3y - 2)$ on $\mathbb{R}^2$.`, criteria: [t`Place the linear part in the top-left 2×2 block and the translation in the last column.`], hint: t`The last row should be $(0,0,1)$.`, solution: t`$\begin{pmatrix} 2 & -1 & 1 \\ 0 & 3 & -2 \\ 0 & 0 & 1 \end{pmatrix}$.` }, { title: "Dual basis computation", prompt: t`Let $B = ((1,1),(1,0))$ be a basis of $\mathbb{R}^2$. Find the dual basis functionals $\varphi_1,\varphi_2$.`, criteria: [t`Solve $\varphi_i(v_j) = \delta_{ij}$ for row vectors.`], hint: t`Write $\varphi_1(x,y) = ax + by$ and set $\varphi_1(1,1) = 1$, $\varphi_1(1,0) = 0$.`, solution: t`$\varphi_1$ satisfies $a = 0$, $a + b = 1$, so $\varphi_1(x,y) = y$. Similarly $\varphi_2$ satisfies $a = 1$, $a + b = 0$, so $\varphi_2(x,y) = x - y$.` }], t`Practice`),
                ],
            },
        ],
        takeaway: "Affine spaces are translates of linear subspaces and affine maps become linear in homogeneous coordinates; dual spaces supply the linear functionals behind gradients and tensor contractions.",
    },
    {
        id: "L3.5",
        slug: "direct-sums-and-projections",
        title: "Direct Sums, Invariant Subspaces and Projections",
        description: "Internal direct sums, complements, invariant subspaces and projections as decompositions of a vector space.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Test whether a space is the internal direct sum of two subspaces.`,
            t`Construct a projection onto a subspace along a complement and verify idempotence.`,
            t`Explain invariant subspaces and how they anticipate block diagonalization and spectral theory.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`A direct sum splits a space into independent pieces, so computations can be done component by component. A projection is the linear map that keeps one piece and discards the other. Invariant subspaces are pieces preserved by an operator, and finding them is the first step toward eigenvalues and diagonalization.`),
                    list([t`**Direct sum requires uniqueness.** $V = U \oplus W$ when every $v$ is $u + w$ with $u \in U$, $w \in W$ uniquely, equivalently $U + W = V$ and $U \cap W = \{0\}$.`, t`**Projections are idempotent.** A linear map $P : V \to V$ with $P^2 = P$ projects onto $\operatorname{im} P$ along $\ker P$ and gives $V = \operatorname{im} P \oplus \ker P$.`, t`**Invariant subspaces respect an operator.** $T(U) \subseteq U$ means the action of $T$ can be studied inside $U$; in a basis adapted to $U$, the matrix of $T$ is block upper-triangular.`]),
                    callout("insight", "Central idea", t`**Direct sum requires uniqueness.** $V = U \oplus W$ when every $v$ is $u + w$ with $u \in U$, $w \in W$ uniquely, equivalently $U + W = V$ and $U \cap W = \{0\}$.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Internal direct sum and projection", t`A space $V$ is the internal direct sum $U \oplus W$ of subspaces $U,W$ if $V = U + W$ and $U \cap W = \{0\}$. A linear map $P : V \to V$ is a projection if $P^2 = P$; it projects onto $U = \operatorname{im} P$ along $W = \ker P$.`, t`V = U \oplus W \iff U + W = V \text{ and } U \cap W = \{0\}`),
                    theorem("Invariant subspace yields a block matrix", t`If $T : V \to V$ and $U \subseteq V$ is $T$-invariant, then choosing a basis of $U$ and extending it to a basis of $V$ gives a block upper-triangular matrix for $T$. If a complement $W$ is also $T$-invariant, the matrix becomes block diagonal.`, t`[T] = \begin{pmatrix} A & B \\ 0 & C \end{pmatrix} \quad \text{or} \quad \begin{pmatrix} A & 0 \\ 0 & C \end{pmatrix}`),
                    formula(t`v = Pv + (I - P)v, \qquad P^2 = P`, "Decomposition induced by a projection"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("Projection onto a line along another line", t`In $\mathbb{R}^2$ define $P$ by $P(x,y) = (x,0)$. Identify the image, kernel and check that $P$ is a projection.`, { steps: [t`$P(x,y) = x(1,0)$, so $\operatorname{im} P = \operatorname{span}\{(1,0)\}$.`, t`$P(x,y) = (0,0)$ iff $x = 0$, so $\ker P = \operatorname{span}\{(0,1)\}$.`, t`$P^2(x,y) = P(x,0) = (x,0) = P(x,y)$, hence $P^2 = P$.`, t`Every $(x,y) = (x,0) + (0,y)$ uniquely, so $\mathbb{R}^2 = \operatorname{im} P \oplus \ker P$.`], result: t`$P$ projects onto the x-axis along the y-axis.` }),
                    callout("warning", "Common pitfall", t`A projection in linear algebra need not be orthogonal: $(x,y) \mapsto (x+y,0)$ is also a projection ($P^2 = P$) but its kernel is not perpendicular to its image. Orthogonality requires an inner product and is treated later.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Direct sum test", prompt: t`In $\mathbb{R}^2$ let $U = \operatorname{span}\{(1,1)\}$ and $W = \operatorname{span}\{(1,-1)\}$. Show $\mathbb{R}^2 = U \oplus W$.`, criteria: [t`Show spanning and trivial intersection, or exhibit unique coordinates.`], hint: t`Write $(x,y) = a(1,1) + b(1,-1)$ and solve.`, solution: t`$a = (x+y)/2$, $b = (x-y)/2$ exist for every $(x,y)$. If $a(1,1) + b(1,-1) = 0$, adding gives $2a = 0$ and subtracting gives $2b = 0$, so $U \cap W = \{0\}$.` }, { title: "Invariant subspace under a shear", prompt: t`Let $T(x,y) = (x+y, y)$. Show that the x-axis $U = \{(x,0)\}$ is $T$-invariant and find the matrix of $T$ in the standard basis.`, criteria: [t`Evaluate T on a general element of U.`, t`Write the standard matrix.`], hint: t`$T(x,0) = (x,0)$, so U is fixed pointwise.`, solution: t`$T(x,0) = (x,0) \in U$, so $U$ is invariant. The matrix is $\begin{pmatrix}1&1\\0&1\end{pmatrix}$, block upper-triangular with respect to $U$.` }], t`Practice`),
                ],
            },
        ],
        takeaway: "Direct sums decompose spaces into independent components, projections realize the decomposition via idempotent maps, and invariant subspaces reveal block structure of linear operators.",
    },
    {
        id: "C3",
        slug: "checkpoint-m3",
        title: "Checkpoint: Vector Spaces and Linear Maps",
        description: "Mixed review of vector spaces, bases, linear maps, rank–nullity, affine/dual concepts and projections, plus input/output shape analysis for linear layers.",
        durationMinutes: 60,
        level: "intermediate",
        kind: "checkpoint",
        objectives: [
            t`Prove dimension and rank identities from the definitions and rank–nullity.`,
            t`Find bases, coordinates, kernels and images of concrete maps.`,
            t`Analyze dimensions and outputs of linear and affine feature maps as applied exercises.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Diagnostic scope",
                blocks: [
                    p(t`This checkpoint closes the first linear-algebra module. It mixes short computations with one proof and one applied shape analysis, so any gap in the definitions surfaces before matrices and elimination in M4.`),
                    list([t`**Core checklist:** subspace test, independence, basis and coordinates, rank–nullity, affine shift bookkeeping and idempotent projections.`, t`**Exam habit:** every dimension statement should be supported by either a basis construction or a theorem such as rank–nullity.`, t`**Applied view:** a linear layer without bias is a linear map; with bias it is affine. Track its input, output and null-space dimensions.`]),
                    callout("insight", "Checkpoint focus", t`**Core checklist:** subspace test, independence, basis and coordinates, rank–nullity, affine shift bookkeeping and idempotent projections.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    formula(t`\dim V = \dim \ker T + \dim \operatorname{im} T`, "Rank–nullity"),
                    formula(t`V = U \oplus W \iff U + W = V,\ U \cap W = \{0\}`, "Direct sum"),
                ],
            },
            {
                id: "worked",
                title: "Worked problem",
                blocks: [
                    example("Rank–nullity under composition", t`Let $S : \mathbb{R}^4 \to \mathbb{R}^3$ have rank $2$ and let $T : \mathbb{R}^3 \to \mathbb{R}^2$ have kernel of dimension $1$. What can you conclude about $\operatorname{rank}(TS)$ if $\operatorname{im} S \cap \ker T = \{0\}$?`, { steps: [t`$\dim \ker T = 1$, so $\dim \operatorname{im} T = 2$; hence $T$ is onto $\mathbb{R}^2$.`, t`The restriction of $T$ to $\operatorname{im} S$ is injective because the intersection with $\ker T$ is trivial.`, t`Therefore $\dim T(\operatorname{im} S) = \dim \operatorname{im} S = 2$.`], result: t`$\operatorname{rank}(TS) = 2$.` }),
                    callout("warning", "Common pitfall", t`Composition order matters: $(TS)(v) = T(S(v))$ requires matching dimensions and the rank of $TS$ can drop whenever $\operatorname{im} S$ meets $\ker T$ nontrivially.`),
                ],
            },
            {
                id: "practice",
                title: "Checkpoint practice",
                blocks: [
                    homework([{ title: "Proof: subspace intersection dimension", prompt: t`For finite-dimensional subspaces $U,W \subseteq V$, prove that $\dim(U+W) = \dim U + \dim W - \dim(U \cap W)$.`, criteria: [t`Start from a basis of $U \cap W$ and extend it to bases of $U$ and $W$.`, t`Show the combined list is a basis of $U+W$.`], hint: t`Use the quotient or linear-combination argument: any relation among the combined basis vectors splits into U and W parts, both lying in $U \cap W$.`, solution: t`Let $C$ be a basis of $U \cap W$; extend to $B_U$ of $U$ and $B_W$ of $W$. Their union spans $U+W$. If a combination of the added vectors is zero, the $B_U$-part and $B_W$-part differ by an element of $U \cap W$, so uniqueness of coordinates in $B_U$ and $B_W$ forces all added coefficients to vanish. Hence the union is a basis of $U+W$ with $\dim U - \dim(U\cap W)$ vectors from $U$ and $\dim W - \dim(U\cap W)$ from $W$. The count gives the formula.` }, { title: "Applied: transformer projection shapes", prompt: t`A linear map $W_Q : \mathbb{R}^{d} \to \mathbb{R}^{d_k}$ has rank $d_k$, with $d_k < d$, and acts on $n$ tokens stacked as rows. Determine the shape of the output, the nullity of the map, and explain in one sentence what the nullity means for information flow.`, criteria: [t`Multiply shapes including the token dimension.`, t`Use rank–nullity for a single token vector.`], hint: t`Each token row $x \in \mathbb{R}^d$ maps to $x W_Q^T \in \mathbb{R}^{d_k}$, so the whole batch has shape $n \times d_k$.`, solution: t`For one token, $x \mapsto xW_Q^T$ maps $\mathbb{R}^d \to \mathbb{R}^{d_k}$ and has rank $d_k$, so nullity is $d - d_k$. On the batch of $n$ tokens it is a linear map $\mathbb{R}^{n \times d} \to \mathbb{R}^{n \times d_k}$. The null space consists of token directions that are completely annihilated by the projection, so a $d_k < d$ query/key projection intentionally compresses information.` }, { title: "Basis and dual basis", prompt: t`Let $B = ((1,2),(0,1))$ be a basis of $\mathbb{R}^2$. Find the coordinates of $(3,5)$ and the dual basis functionals.`, criteria: [t`Express (3,5) as a combination of the basis vectors.`, t`Verify each functional on both basis vectors.`], hint: t`Write $(3,5) = a(1,2) + b(0,1)$, then solve $\varphi_i(v_j) = \delta_{ij}$.`, solution: t`$a = 3$ and $2a + b = 5 \Rightarrow b = -1$, so coordinates are $(3,-1)^T$. Dual functionals: $\varphi_1(x,y) = x$ and $\varphi_2(x,y) = y - 2x$; check $\varphi_1(1,2)=1$, $\varphi_1(0,1)=0$, $\varphi_2(1,2)=0$, $\varphi_2(0,1)=1$.` }], t`Mixed practice set`),
                    quiz(t`If a linear map $T : \mathbb{R}^3 \to \mathbb{R}^3$ satisfies $T^2 = T$ and has rank $2$, what is the dimension of its kernel?`, [t`0`, t`1`, t`2`, t`3`], 1, t`Rank–nullity gives nullity $= 3 - 2 = 1$; also $\operatorname{im} T \oplus \ker T = \mathbb{R}^3$.`),
                ],
            },
        ],
        takeaway: "You can now move fluently between abstract vector spaces, bases, coordinates and maps; the next module turns these ideas into matrix computations, elimination and determinants.",
    },
];

export const m3Module: Module = {
    id: "M3",
    layer: 2,
    title: "Vector Spaces & Linear Maps",
    subtitle: "Build linear algebra coordinate-free first, then connect it to matrix computations and high-dimensional data.",
    description: "Vector spaces and subspaces, bases and dimension, linear maps and their matrix representations, rank–nullity, affine and dual spaces, direct sums, invariant subspaces and projections.",
    published: true,
    lessons,
};
