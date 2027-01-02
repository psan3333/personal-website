import type { LessonPedagogy } from "@/lib/course/pedagogy";

const t = String.raw;

export const m3Pedagogy: Record<string, LessonPedagogy> = {
    "L3.1": {
        bridge: {
            intro: t`This lesson introduces the language used throughout the rest of the module. A vector space is any collection whose elements can be added and scaled by numbers while obeying the familiar rules of coordinate arithmetic. A subspace is a subset closed under those two operations, and a span is the smallest subspace containing a given list of vectors. The definitions are abstract, but the examples are concrete: tuples, matrices, polynomials and functions.`,
            assumes: [
                t`You can solve linear equations in two or three unknowns.`,
                t`You can add and scale tuples and polynomials using distributivity.`,
                t`You can test whether a tuple satisfies an equation such as $2x-y+3z=0$.`,
                t`You are comfortable treating a function of one variable as an element of a set.`,
            ],
            glossary: [
                { term: "Vector space", meaning: t`A set with vector addition and scalar multiplication satisfying closure, associativity, commutativity, additive identity and inverses, and the distributive laws.` },
                { term: "Scalar", meaning: t`A real or complex number used to scale vectors; the chosen number field is part of the data of a vector space.` },
                { term: "Subspace", meaning: t`A nonempty subset of a vector space that is closed under vector addition and scalar multiplication.` },
                { term: "Linear combination", meaning: t`A sum $c_1v_1+\cdots+c_kv_k$ of vectors with scalar coefficients.` },
                { term: "Span", meaning: t`The set of all linear combinations of a list of vectors.` },
            ],
            check: {
                question: t`Is $S=\{(x,y)\in\mathbb{R}^2:x+y=1\}$ a subspace of $\mathbb{R}^2$? What is $\operatorname{span}\{(1,0),(0,1)\}$?`,
                answer: t`No: $(0,0)\notin S$ because $0+0\ne1$. Also $(1,0)+(0,1)=(1,1)\notin S$, so closure under addition fails. Since $(a,b)=a(1,0)+b(0,1)$ for every real $a,b$, the span is all of $\mathbb{R}^2$.`,
            },
        },
        deepDive: [
            {
                heading: "The subspace test compresses the axioms",
                paragraphs: [
                    t`Most vector spaces in this course are sets of tuples, matrices, polynomials or functions with coordinatewise addition and scalar multiplication. For a subset $U$ of such a space, the full axiom list is unnecessary. A nonempty $U$ is a subspace exactly when it is closed under vector addition and under scalar multiplication. Once these hold, the zero vector lies in $U$ because $0u=0$ for any $u\in U$, additive inverses lie in $U$ because $-u=(-1)u$, and all remaining axioms are inherited from the ambient space.`,
                    t`In calculations, test the zero vector first because failure there is decisive. A line or plane defined by an equation with nonzero right side misses the origin. A union of coordinate axes is closed under scalar multiplication but not under addition: $(1,0)+(0,1)=(1,1)$ lies outside. Singular matrices are closed under scaling but not under addition, since two singular matrices can sum to the identity.`,
                ],
            },
            {
                heading: "Span is the smallest subspace containing a list",
                paragraphs: [
                    t`For vectors $v_1,\dots,v_k$ in a vector space $V$, their span is the set of all sums $c_1v_1+\cdots+c_kv_k$. It contains $0$ by taking all coefficients zero, and it is closed under addition and scaling because two such sums combine by adding coefficients and scale by multiplying every coefficient. Any subspace that contains each $v_i$ must contain every linear combination, so the span is contained in every subspace containing the list. It is therefore the smallest such subspace.`,
                    t`A homogeneous linear equation in three variables usually produces a plane whose spanning set can be read off by solving for one coordinate. For $2x-y+3z=0$, solve $y=2x+3z$ to get $(x,2x+3z,z)=x(1,2,0)+z(0,3,1)$. The two displayed vectors satisfy the equation and span the plane. A spanning set is not required to be minimal or unique; proving a set spans means showing both inclusions, with the nontrivial one being that every element of the target space can be written as a linear combination.`,
                ],
            },
        ],
        exampleVariants: {
            "A plane through the origin in R^3": [
                {
                    title: "A plane x+2y-z=0 in R3",
                    prompt: t`Let $W=\{(x,y,z)\in\mathbb{R}^3:x+2y-z=0\}$. Show that $W$ is a subspace and find a spanning set.`,
                    hint: t`Check the defining equation for the zero vector and for sums and scalar multiples, then solve for $z$.`,
                    steps: [
                        t`The zero vector satisfies $0+2\cdot0-0=0$. If $u$ and $v$ satisfy the equation, then the equation evaluated at $u+v$ is the sum of the two left sides, hence $0$; the same linearity gives the equation for $cu$. Thus $W$ is a subspace.`,
                        t`Solve for $z$: $z=x+2y$, so $(x,y,z)=(x,y,x+2y)=x(1,0,1)+y(0,1,2)$.`,
                        t`Both $(1,0,1)$ and $(0,1,2)$ satisfy the equation and neither is a scalar multiple of the other, so every element of $W$ is a combination of them.`,
                    ],
                    result: t`$W$ is a subspace and $W=\operatorname{span}\{(1,0,1),(0,1,2)\}$.`,
                },
                {
                    title: "A plane 3x-y+2z=0 in R3",
                    prompt: t`Show that $W=\{(x,y,z)\in\mathbb{R}^3:3x-y+2z=0\}$ is a subspace and give a spanning set.`,
                    hint: t`Solve the equation for $y$ and read off the free parameters $x$ and $z$.`,
                    steps: [
                        t`The left side $L(x,y,z)=3x-y+2z$ is linear: $L(0,0,0)=0$, $L(u+v)=L(u)+L(v)$ and $L(cu)=cL(u)$. Hence the set where $L=0$ is closed under addition and scaling, so $W$ is a subspace.`,
                        t`Solving $3x-y+2z=0$ gives $y=3x+2z$, hence $(x,y,z)=(x,3x+2z,z)=x(1,3,0)+z(0,2,1)$.`,
                        t`The vectors $(1,3,0)$ and $(0,2,1)$ belong to $W$ and the displayed identity writes every point of $W$ as their combination.`,
                    ],
                    result: t`$W$ is a subspace with spanning set $\{(1,3,0),(0,2,1)\}$.`,
                },
                {
                    title: "A plane missing one coordinate in R3",
                    prompt: t`Let $W=\{(x,y,z)\in\mathbb{R}^3:x-2y=0\}$. Show that $W$ is a subspace and describe it as a span.`,
                    hint: t`The equation does not involve $z$, so $z$ is a free parameter.`,
                    steps: [
                        t`The condition $x-2y=0$ is homogeneous and linear, so it is preserved by adding two solutions and by multiplying a solution by a scalar; $(0,0,0)$ also satisfies it.`,
                        t`Write $x=2y$. Then $(x,y,z)=(2y,y,z)=y(2,1,0)+z(0,0,1)$.`,
                        t`Both $(2,1,0)$ and $(0,0,1)$ satisfy $x-2y=0$; the equality above exhibits every element of $W$ as their combination.`,
                    ],
                    result: t`$W$ is a subspace and $W=\operatorname{span}\{(2,1,0),(0,0,1)\}$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Subspace or not? A union of two quadrants",
                prompt: t`Decide whether $S=\{(x,y)\in\mathbb{R}^2:xy\ge0\}$ is a subspace of $\mathbb{R}^2$. If it is not, give two vectors in $S$ whose sum is not in $S$.`,
                hint: t`Try a vector on the positive $x$-axis and one in the third quadrant so that their sum lands in the fourth quadrant.`,
                steps: [
                    t`Take $u=(2,0)$ and $v=(-1,-2)$. Both lie in $S$ because $2\cdot0=0\ge0$ and $(-1)(-2)=2\ge0$.`,
                    t`Their sum is $u+v=(1,-2)$, whose coordinate product is $1\cdot(-2)=-2<0$.`,
                    t`Hence $u+v\notin S$, so $S$ is not closed under addition and cannot be a subspace.`,
                ],
                result: t`$S$ is not a subspace.`,
            },
            {
                title: "Subspace or not? Trace-zero matrices",
                prompt: t`Decide whether $S=\{A\in M_2(\mathbb{R}):\operatorname{tr}(A)=0\}$ is a subspace of $M_2(\mathbb{R})$.`,
                hint: t`Use $\operatorname{tr}(A+B)=\operatorname{tr}(A)+\operatorname{tr}(B)$ and $\operatorname{tr}(cA)=c\operatorname{tr}(A)$.`,
                steps: [
                    t`The zero matrix has trace $0$, so $S$ is nonempty.`,
                    t`If $\operatorname{tr}(A)=\operatorname{tr}(B)=0$, then $\operatorname{tr}(A+B)=\operatorname{tr}(A)+\operatorname{tr}(B)=0$, so $A+B\in S$.`,
                    t`If $\operatorname{tr}(A)=0$ and $c\in\mathbb{R}$, then $\operatorname{tr}(cA)=c\operatorname{tr}(A)=0$, so $cA\in S$.`,
                    t`Both closure properties hold, and $S$ is a subset of the vector space $M_2(\mathbb{R})$, so $S$ is a subspace.`,
                ],
                result: t`$S$ is a subspace of $M_2(\mathbb{R})$.`,
            },
            {
                title: "Subspace or not? Polynomials taking value one",
                prompt: t`Decide whether $S=\{p\in P_2:p(0)=1\}$ is a subspace of the space of polynomials of degree at most $2$. If not, give two elements of $S$ whose sum is not in $S$.`,
                hint: t`Evaluate the zero polynomial at $0$, and also try $p(x)=1+x$ and $q(x)=1-x$.`,
                steps: [
                    t`The zero polynomial has value $0$ at $0$, so $0\notin S$; this alone already rules out being a subspace.`,
                    t`Explicitly, $p(x)=1+x$ and $q(x)=1-x$ satisfy $p(0)=q(0)=1$.`,
                    t`Their sum is $p+q=2$, which has value $2$ at $0$, so $p+q\notin S$ and closure under addition fails.`,
                ],
                result: t`$S$ is not a subspace.`,
            },
        ],
        pitfalls: [
            t`For a subset of a known vector space, closure under addition and scalar multiplication is enough only after checking that the subset is nonempty (or contains the zero vector).`,
            t`An equation with a nonzero right-hand side such as $x+y=1$ defines a set that misses the origin and is not a subspace; homogeneous equations define spans through the origin.`,
            t`A spanning set need not be minimal, unique or linearly independent; to prove a span you need every vector written as a combination, not a linearly independent list.`,
        ],
        coding: [
            {
                title: "Coding lab: Linear combination of vectors",
                prompt: t`Implement solve(coeffs, vectors) where coeffs is a list of scalars and vectors is a list of coordinate lists of equal length. Return the coordinate list of $\sum_i \text{coeffs}_i\cdot\text{vectors}_i$, each entry rounded to 6 decimals. If vectors is empty, return [].`,
                language: "python",
                starter: t`def solve(coeffs, vectors):
    # Return the linear combination rounded to 6 decimals
    pass
`,
                solution: t`def solve(coeffs, vectors):
    if not vectors:
        return []
    n = len(vectors[0])
    out = [0.0] * n
    for c, v in zip(coeffs, vectors):
        for j in range(n):
            out[j] += c * v[j]
    return [round(x, 6) for x in out]
`,
                hint: t`Initialize an output list of zeros with the common vector length, accumulate c * v[j], then round each entry.`,
                checks: [
                    t`solve([2, -1], [[1, 3], [0, 2]]) returns [2.0, 4.0].`,
                    t`solve([0.5], [[2, -4, 1]]) returns [1.0, -2.0, 0.5].`,
                    t`solve([], []) returns [].`,
                ],
            },
            {
                title: "Coding lab: Homogeneous plane membership",
                prompt: t`Implement solve(normal, point) that returns True when the dot product of normal and point is within 1e-9 of 0, meaning point lies in the homogeneous plane with the given normal; otherwise return False.`,
                language: "python",
                starter: t`def solve(normal, point):
    # Return True iff normal . point is within 1e-9 of 0
    pass
`,
                solution: t`def solve(normal, point):
    dot = sum(a * b for a, b in zip(normal, point))
    return abs(dot) <= 1e-9
`,
                hint: t`Compute sum(a*b for a, b in zip(normal, point)) and compare its absolute value with 1e-9.`,
                checks: [
                    t`solve([2, -1, 3], [3, 0, -2]) returns True because $2\cdot3-0+3(-2)=0$.`,
                    t`solve([2, -1, 3], [1, 1, 1]) returns False.`,
                    t`solve([1, 0], [0, 5]) returns True, so the zero dot product is accepted.`,
                ],
            },
            {
                title: "Coding lab: Span coefficients in R2",
                prompt: t`Implement solve(u, v, w) for 2-dimensional vectors. If u and v are linearly dependent (determinant within 1e-9 of 0), return None. Otherwise return the unique pair (a, b) with $w=au+bv$, both rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(u, v, w):
    # Return (a, b) with w = a*u + b*v, or None if u, v are dependent
    pass
`,
                solution: t`def solve(u, v, w):
    det = u[0] * v[1] - u[1] * v[0]
    if abs(det) <= 1e-9:
        return None
    a = (w[0] * v[1] - w[1] * v[0]) / det
    b = (u[0] * w[1] - u[1] * w[0]) / det
    return (round(a, 6), round(b, 6))
`,
                hint: t`Solve the 2x2 system a*u + b*v = w with Cramer's rule, dividing by det = u[0]*v[1] - u[1]*v[0].`,
                checks: [
                    t`solve([1, 0], [0, 1], [2, 3]) returns (2.0, 3.0).`,
                    t`solve([1, 1], [2, 2], [1, 0]) returns None because the determinant is 0.`,
                    t`solve([2, 1], [1, 3], [1, 1]) returns (0.4, 0.2).`,
                ],
            },
            {
                title: "Coding lab: Dimension of a span in R3",
                prompt: t`Implement solve(vectors) where vectors is a list of 3-dimensional coordinate lists. Return the dimension of their span as an integer, computed by Gaussian elimination with pivot tolerance 1e-9. Return 0 for an empty list.`,
                language: "python",
                starter: t`def solve(vectors):
    # Return the rank (dimension of span) of the rows using elimination
    pass
`,
                solution: t`def solve(vectors):
    rows = [[float(x) for x in v] for v in vectors]
    m = len(rows)
    n = len(rows[0]) if m else 0
    rank = 0
    for col in range(n):
        pivot = None
        for r in range(rank, m):
            if abs(rows[r][col]) > 1e-9:
                pivot = r
                break
        if pivot is None:
            continue
        rows[rank], rows[pivot] = rows[pivot], rows[rank]
        pv = rows[rank][col]
        rows[rank] = [x / pv for x in rows[rank]]
        for r in range(m):
            if r != rank and abs(rows[r][col]) > 1e-9:
                factor = rows[r][col]
                rows[r] = [rows[r][j] - factor * rows[rank][j] for j in range(n)]
        rank += 1
    return rank
`,
                hint: t`Copy the rows, loop over columns, find a pivot below the current rank, normalise it and eliminate that column from every other row; each pivot increases the rank by 1.`,
                checks: [
                    t`solve([]) returns 0.`,
                    t`solve([[1, 0, 0], [0, 1, 0], [1, 1, 0]]) returns 2.`,
                    t`solve([[1, 2, 3], [2, 4, 6], [0, 0, 0]]) returns 1, and the three standard basis vectors return 3.`,
                ],
            },
        ],
    },
    "L3.2": {
        bridge: {
            intro: t`A basis is a smallest list of vectors whose combinations describe a space. This lesson makes the word smallest precise through linear independence, then assigns each vector a coordinate tuple relative to a chosen basis. Changing the basis changes coordinates while leaving the underlying space and its dimension unchanged. Polynomials and matrices behave exactly like tuples once a basis is fixed.`,
            assumes: [
                t`You can solve simultaneous linear equations by substitution or elimination.`,
                t`You recognise when one vector is a scalar multiple or combination of others.`,
                t`You can equate coefficients of two polynomials of degree at most two.`,
                t`You know the meaning of a linear combination and a span.`,
            ],
            glossary: [
                { term: "Linear independence", meaning: t`A list $v_1,\dots,v_k$ is independent if $c_1v_1+\cdots+c_kv_k=0$ forces every $c_i=0$.` },
                { term: "Basis", meaning: t`An ordered independent list that spans the vector space.` },
                { term: "Dimension", meaning: t`The number of vectors in any basis of a finite-dimensional vector space.` },
                { term: "Coordinates", meaning: t`For an ordered basis $B=(b_1,\dots,b_n)$, the unique tuple $[v]_B=(c_1,\dots,c_n)$ with $v=\sum_i c_ib_i$.` },
                { term: "Change of basis", meaning: t`The rule converting coordinates relative to one basis into coordinates relative to another.` },
            ],
            check: {
                question: t`Are $(1,2)$ and $(2,4)$ linearly independent in $\mathbb{R}^2$? What is the dimension of their span?`,
                answer: t`No: $2(1,2)-(2,4)=(0,0)$ is a nontrivial relation, or equivalently $(2,4)=2(1,2)$. Their span is the line through $(1,2)$, which has dimension $1$.`,
            },
        },
        deepDive: [
            {
                heading: "Independence forbids redundant directions",
                paragraphs: [
                    t`The dependence equation $c_1v_1+\cdots+c_kv_k=0$ is a homogeneous linear system in the coefficients. The list is independent when the only solution is the trivial one. If some coefficient is nonzero, say $c_j\ne0$, then $v_j$ is a combination of the other vectors, so removing $v_j$ loses nothing from the span. In $\mathbb{R}^2$, two vectors are independent exactly when their determinant $u_1v_2-u_2v_1$ is nonzero, which excludes zero vectors and scalar multiples.`,
                    t`In polynomial spaces, independence is tested by expanding both sides in the standard basis and equating coefficients. For functions, one may evaluate the relation at several input points: any true identity must hold at each point, so the resulting scalar equations in the coefficients are necessary conditions. If those conditions force all coefficients to be zero, the functions are independent. A dependent list always contains a redundant vector, while an independent list of $n$ vectors in an $n$-dimensional space is automatically a basis.`,
                ],
            },
            {
                heading: "Coordinates are basis-dependent; dimension is not",
                paragraphs: [
                    t`Suppose $B=(b_1,\dots,b_n)$ is a basis of $V$. Because $B$ spans, every $v$ has at least one representation $v=\sum_i c_ib_i$; because $B$ is independent, subtracting two representations gives a dependence relation, so the coefficients agree and the representation is unique. The tuple $[v]_B=(c_1,\dots,c_n)$ is therefore well defined. A dependence check can usually be done by collecting the coefficient vector of each polynomial or the column of each tuple.`,
                    t`If $C=(c_1,\dots,c_n)$ is another ordered basis, each $b_j$ has coordinates $[b_j]_C$ in $C$. The change-of-basis matrix $P_{C\leftarrow B}$ has those coordinate columns, so $[v]_C=P_{C\leftarrow B}[v]_B$. Since both bases have $n$ vectors and span, this matrix is invertible, with inverse $P_{B\leftarrow C}$. A linear isomorphism maps any basis to a basis, which is why all $n$-dimensional real vector spaces are structurally identical to $\mathbb{R}^n$ and why dimension is the only obstruction to isomorphism.`,
                ],
            },
        ],
        exampleVariants: {
            "Coordinates in a non-standard basis": [
                {
                    title: "Coordinates in a skewed basis of R2",
                    prompt: t`In $\mathbb{R}^2$, let $B=((1,2),(3,1))$ and $v=(5,5)$. Find $[v]_B$.`,
                    hint: t`Write $v=ab_1+bb_2$ and solve the two scalar equations.`,
                    steps: [
                        t`The equation is $a(1,2)+b(3,1)=(5,5)$, giving $a+3b=5$ and $2a+b=5$.`,
                        t`From the second equation $b=5-2a$. Substituting into the first gives $a+15-6a=5$, so $-5a=-10$ and $a=2$.`,
                        t`Then $b=5-2(2)=1$. Check: $2(1,2)+1(3,1)=(5,5)$.`,
                    ],
                    result: t`$[v]_B=(2,1)$.`,
                },
                {
                    title: "Coordinates in a triangular basis of R3",
                    prompt: t`In $\mathbb{R}^3$, let $B=((1,0,0),(1,1,0),(1,1,1))$ and $v=(3,2,1)$. Find $[v]_B$.`,
                    hint: t`Read the equations from the last coordinate upward.`,
                    steps: [
                        t`Write $v=a(1,0,0)+b(1,1,0)+c(1,1,1)=(a+b+c,b+c,c)$.`,
                        t`Comparing coordinates gives $c=1$, then $b+c=2$ so $b=1$, then $a+b+c=3$ so $a=1$.`,
                        t`Check: $(1,0,0)+(1,1,0)+(1,1,1)=(3,2,1)$.`,
                    ],
                    result: t`$[v]_B=(1,1,1)$.`,
                },
                {
                    title: "Coordinates in a shifted polynomial basis",
                    prompt: t`In the space of polynomials of degree at most $2$, let $B=(1,\,1+x,\,(1+x)^2)$ and let $p(x)=2+5x+3x^2$. Find $[p]_B$.`,
                    hint: t`Expand $a+b(1+x)+c(1+x)^2$ and compare coefficients of $1,x,x^2$.`,
                    steps: [
                        t`Expand: $a+b(1+x)+c(1+2x+x^2)=(a+b+c)+(b+2c)x+cx^2$.`,
                        t`Equate coefficients with $2+5x+3x^2$: $c=3$, $b+2c=5$, and $a+b+c=2$.`,
                        t`Thus $c=3$, $b=5-6=-1$, and $a=2-(-1)-3=0$.`,
                        t`Check: $-1(1+x)+3(1+2x+x^2)=2+5x+3x^2$.`,
                    ],
                    result: t`$[p]_B=(0,-1,3)$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Independence of three polynomials in P1",
                prompt: t`Are $1+x$, $1-x$ and $2$ linearly independent in the space of polynomials of degree at most $1$? Justify your answer.`,
                hint: t`Look for a simple combination of the first two that gives the third.`,
                steps: [
                    t`Compute $(1+x)+(1-x)=2$.`,
                    t`Therefore $1\cdot(1+x)+1\cdot(1-x)-1\cdot2=0$ is a linear relation with coefficient $-1$ on $2$, not all zero.`,
                    t`A nontrivial relation exists, so the three polynomials are dependent; in a two-dimensional space three vectors must be dependent anyway.`,
                ],
                result: t`They are linearly dependent.`,
            },
            {
                title: "Independence of sine and cosine",
                prompt: t`Are the functions $\sin x$ and $\cos x$ linearly independent in the space of real-valued functions on $\mathbb{R}$? Justify your answer.`,
                hint: t`Suppose $a\sin x+b\cos x=0$ for every real $x$, then evaluate at $x=0$ and $x=\pi/2$.`,
                steps: [
                    t`Assume $a\sin x+b\cos x=0$ for all real $x$.`,
                    t`At $x=0$ this gives $a\cdot0+b\cdot1=b=0$.`,
                    t`At $x=\pi/2$ it gives $a\cdot1+b\cdot0=a=0$.`,
                    t`Both coefficients vanish, so the functions are linearly independent.`,
                ],
                result: t`They are linearly independent.`,
            },
            {
                title: "Independence of three quadratic polynomials",
                prompt: t`Are $1+x$, $x+x^2$ and $1+x^2$ linearly independent in the space of polynomials of degree at most $2$? Justify your answer.`,
                hint: t`Expand $a(1+x)+b(x+x^2)+c(1+x^2)$ and equate coefficients.`,
                steps: [
                    t`Expanding gives $(a+c)+(a+b)x+(b+c)x^2$.`,
                    t`Setting this equal to $0$ gives $a+c=0$, $a+b=0$ and $b+c=0$.`,
                    t`From the first two, $c=-a$ and $b=-a$; substituting into the third gives $-2a=0$, so $a=0$ and then $b=c=0$.`,
                    t`The only relation is trivial, so the three polynomials are linearly independent and form a basis of $P_2$.`,
                ],
                result: t`They are linearly independent.`,
            },
        ],
        pitfalls: [
            t`Checking only that no two vectors are scalar multiples is insufficient for three or more vectors; a dependence relation may involve all of them at once.`,
            t`Coordinates are tied to an ordered basis; permuting the basis permutes the coordinate entries, and coordinates computed in a different basis describe different vectors.`,
            t`A list of fewer than $n$ vectors cannot span an $n$-dimensional space, and a list of more than $n$ vectors in an $n$-dimensional space must be dependent.`,
        ],
        coding: [
            {
                title: "Coding lab: Independence test in R2",
                prompt: t`Implement solve(u, v) for 2-dimensional vectors. Return True if u and v are linearly independent (determinant magnitude greater than 1e-9) and False otherwise.`,
                language: "python",
                starter: t`def solve(u, v):
    # Return True iff u and v are linearly independent
    pass
`,
                solution: t`def solve(u, v):
    det = u[0] * v[1] - u[1] * v[0]
    return abs(det) > 1e-9
`,
                hint: t`Compute det = u[0]*v[1] - u[1]*v[0] and test abs(det) > 1e-9.`,
                checks: [
                    t`solve([1, 2], [3, 4]) returns True because the determinant is $-2$.`,
                    t`solve([1, 2], [2, 4]) returns False.`,
                    t`solve([0, 0], [5, 7]) returns False.`,
                ],
            },
            {
                title: "Coding lab: Coordinates in a 2D basis",
                prompt: t`Implement solve(basis, v) where basis is a list of two 2-dimensional vectors and v is a 2-dimensional vector. Return the coordinate pair of v in basis, each entry rounded to 6 decimals. If the two basis vectors are linearly dependent (determinant within 1e-9 of 0), return None.`,
                language: "python",
                starter: t`def solve(basis, v):
    # Return coordinates of v in the given basis, or None if not a basis
    pass
`,
                solution: t`def solve(basis, v):
    u, w = basis
    det = u[0] * w[1] - u[1] * w[0]
    if abs(det) <= 1e-9:
        return None
    a = (v[0] * w[1] - v[1] * w[0]) / det
    b = (u[0] * v[1] - u[1] * v[0]) / det
    return (round(a, 6), round(b, 6))
`,
                hint: t`Treat the basis vectors as columns, compute their determinant, and solve the 2x2 system with Cramer's rule.`,
                checks: [
                    t`solve([[1, 1], [1, -1]], [3, 1]) returns (2.0, 1.0).`,
                    t`solve([[1, 0], [0, 1]], [4.5, -2]) returns (4.5, -2.0).`,
                    t`solve([[1, 2], [2, 4]], [1, 1]) returns None.`,
                ],
            },
            {
                title: "Coding lab: Polynomial coordinates in P2",
                prompt: t`Implement solve(basis, poly) where basis is a list of three polynomials of degree at most 2 and poly is one such polynomial, each given as coefficient lists [c0, c1, c2]. Return the coordinate tuple of poly in basis rounded to 6 decimals, or None if the basis is singular (pivot tolerance 1e-9).`,
                language: "python",
                starter: t`def solve(basis, poly):
    # Solve the 3x3 coefficient system for coordinates in the polynomial basis
    pass
`,
                solution: t`def solve(basis, poly):
    n = 3
    A = [[float(basis[j][i]) for j in range(n)] + [float(poly[i])] for i in range(n)]
    for col in range(n):
        pivot = max(range(col, n), key=lambda r: abs(A[r][col]))
        if abs(A[pivot][col]) <= 1e-9:
            return None
        A[col], A[pivot] = A[pivot], A[col]
        pv = A[col][col]
        A[col] = [x / pv for x in A[col]]
        for r in range(n):
            if r != col:
                factor = A[r][col]
                A[r] = [A[r][j] - factor * A[col][j] for j in range(n + 1)]
    return tuple(round(A[i][n], 6) for i in range(n))
`,
                hint: t`Each polynomial [c0, c1, c2] becomes a column of the coefficient matrix; solve A x = poly coefficients by Gauss-Jordan elimination.`,
                checks: [
                    t`solve([[1, 0, 0], [0, 1, 0], [0, 0, 1]], [2, 3, -1]) returns (2.0, 3.0, -1.0).`,
                    t`solve([[1, 0, 0], [1, 1, 0], [1, 2, 1]], [2, 5, 3]) returns (0.0, -1.0, 3.0).`,
                    t`solve([[1, 0, 0], [2, 0, 0], [0, 0, 1]], [1, 1, 1]) returns None because the columns are dependent.`,
                ],
            },
            {
                title: "Coding lab: Change-of-basis matrix",
                prompt: t`Implement solve(B, C) where B and C are lists of two 2-dimensional vectors forming ordered bases of R2. Return the 2x2 matrix $P_{C\leftarrow B}$ as a list of two rows (each a list of two floats rounded to 6 decimals), whose columns are the coordinates of B's vectors in basis C. If either list is not a basis (determinant within 1e-9 of 0), return None.`,
                language: "python",
                starter: t`def solve(B, C):
    # Return the change-of-basis matrix P_{C<-B} rounded to 6 decimals
    pass
`,
                solution: t`def solve(B, C):
    detB = B[0][0] * B[1][1] - B[0][1] * B[1][0]
    detC = C[0][0] * C[1][1] - C[0][1] * C[1][0]
    if abs(detB) <= 1e-9 or abs(detC) <= 1e-9:
        return None
    cols = []
    for vx, vy in B:
        a = (vx * C[1][1] - vy * C[1][0]) / detC
        b = (C[0][0] * vy - vx * C[0][1]) / detC
        cols.append((round(a, 6), round(b, 6)))
    return [[cols[0][0], cols[1][0]], [cols[0][1], cols[1][1]]]
`,
                hint: t`Express each B vector in C with Cramer's rule, then place those two coordinate pairs as the columns of the result.`,
                checks: [
                    t`solve([[1, 0], [0, 1]], [[1, 1], [1, -1]]) returns [[0.5, 0.5], [0.5, -0.5]].`,
                    t`solve([[1, 0], [0, 1]], [[1, 0], [0, 1]]) returns [[1.0, 0.0], [0.0, 1.0]].`,
                    t`solve([[1, 1], [2, 2]], [[1, 0], [0, 1]]) returns None.`,
                ],
            },
        ],
    },
    "L3.3": {
        bridge: {
            intro: t`A linear map is a function between vector spaces that respects addition and scalar multiplication. Once bases are chosen it is represented by a matrix, and the behaviour of the map is captured by two subspaces: the kernel, consisting of inputs sent to zero, and the image, consisting of outputs actually reached. The rank–nullity theorem balances their dimensions. All computations reduce to solving linear systems.`,
            assumes: [
                t`You can multiply a matrix by a column vector and solve a system of linear equations.`,
                t`You know what a subspace, a basis and dimension mean.`,
                t`You can read function notation such as $T(x,y,z)=(x+y,y+z)$.`,
                t`You can check closure of a set under addition and scaling.`,
            ],
            glossary: [
                { term: "Linear map", meaning: t`A map $T:V\to W$ with $T(u+v)=T(u)+T(v)$ and $T(cu)=cT(u)$ for all vectors and scalars.` },
                { term: "Matrix representation", meaning: t`For bases $B$ of $V$ and $C$ of $W$, the matrix whose $j$-th column is $[T(b_j)]_C$; it satisfies $[T(v)]_C=[T]_B^C[v]_B$.` },
                { term: "Kernel", meaning: t`The subspace $\ker T=\{v\in V:T(v)=0\}$ of inputs mapped to zero.` },
                { term: "Image", meaning: t`The subspace $\operatorname{im}T=\{T(v):v\in V\}$ of outputs that are attained.` },
                { term: "Rank and nullity", meaning: t`$\operatorname{rank}T=\dim(\operatorname{im}T)$ and $\operatorname{nullity}T=\dim(\ker T)$.` },
            ],
            check: {
                question: t`Let $T:\mathbb{R}^2\to\mathbb{R}^2$ be $T(x,y)=(x+y,2x+2y)$. Find $\ker T$, the rank, and verify rank–nullity.`,
                answer: t`$T(x,y)=0$ means $x+y=0$, so $\ker T=\operatorname{span}\{(1,-1)\}$ and nullity is $1$. Also $T(x,y)=(x+y)(1,2)$, so the image is $\operatorname{span}\{(1,2)\}$ and rank is $1$. Indeed $2=\dim\mathbb{R}^2=1+1$.`,
            },
        },
        deepDive: [
            {
                heading: "Linearity is decided on a basis",
                paragraphs: [
                    t`The defining identities $T(u+v)=T(u)+T(v)$ and $T(cu)=cT(u)$ imply $T(0)=T(0+0)=2T(0)$, hence $T(0)=0$. A formula containing an added nonzero constant therefore defines an affine map, not a linear one. For a list spanning $V$, if $T$ agrees with a linear formula on each list vector, then by repeated addition and scaling it agrees on every linear combination, so linearity can be checked on a spanning set and in particular on a basis.`,
                    t`If $B=(b_1,\dots,b_n)$ is a basis of $V$ and $C$ is a basis of $W$, then every $v=\sum_j c_jb_j$ satisfies $T(v)=\sum_j c_jT(b_j)$. Collect the coordinates of $T(b_j)$ in $C$ as the $j$-th column of a matrix $A$; then $[T(v)]_C=A[v]_B$. Conversely, choosing any matrix $A$ and setting $T(v)$ to be the vector with coordinates $A[v]_B$ defines a linear map. Composition of linear maps corresponds to multiplication of their matrices in matching bases.`,
                ],
            },
            {
                heading: "Kernel and image are subspaces, and rank–nullity accounts for dimensions",
                paragraphs: [
                    t`If $u,v\in\ker T$ and $c$ is a scalar, then $T(u+v)=0+0=0$ and $T(cu)=c\cdot0=0$, so $\ker T$ is a subspace of the domain $V$. Likewise, sums and scalar multiples of outputs $T(u),T(v)$ are $T(u+v)$ and $T(cu)$, so $\operatorname{im}T$ is a subspace of the codomain $W$. A map is injective exactly when $\ker T=\{0\}$: if $T(u)=T(v)$ then $T(u-v)=0$, and conversely a nonzero kernel element gives two inputs with the same output. It is surjective exactly when $\operatorname{im}T=W$.`,
                    t`For finite-dimensional $V$, choose a basis $u_1,\dots,u_k$ of $\ker T$ and extend it to a basis $u_1,\dots,u_k,v_1,\dots,v_r$ of $V$. The vectors $T(v_1),\dots,T(v_r)$ span the image because any $T(v)$ reduces to their span after adding a kernel term. They are also independent: a relation $\sum a_jT(v_j)=0$ says $\sum a_jv_j\in\ker T$, so that combination is also a combination of the $u_i$, and independence of the full basis forces all coefficients to vanish. Hence $\dim V=k+r=\dim\ker T+\operatorname{rank}T$. Consequently an injective map satisfies $\operatorname{rank}T=\dim V$, a surjective map satisfies $\operatorname{nullity}T=\dim V-\dim W$, and a square map is invertible precisely when its kernel is trivial.`,
                ],
            },
        ],
        exampleVariants: {
            "Rank and nullity of a projection": [
                {
                    title: "Kernel and image of a difference map",
                    prompt: t`Define $T:\mathbb{R}^3\to\mathbb{R}^2$ by $T(x,y,z)=(x-y,y-z)$. Find $\ker T$, $\operatorname{im}T$, rank and nullity.`,
                    hint: t`Set both output coordinates to zero for the kernel; test whether every pair in $\mathbb{R}^2$ can be produced for the image.`,
                    steps: [
                        t`$T(x,y,z)=(0,0)$ gives $x=y$ and $y=z$, so $(x,y,z)=t(1,1,1)$; thus $\ker T=\operatorname{span}\{(1,1,1)\}$ and nullity is $1$.`,
                        t`Given any $(a,b)\in\mathbb{R}^2$, choose $y=0$; then $x=a$ and $z=-b$ give $T(a,0,-b)=(a,b)$. Hence $\operatorname{im}T=\mathbb{R}^2$ and rank is $2$.`,
                        t`Rank plus nullity is $2+1=3=\dim\mathbb{R}^3$, as required.`,
                    ],
                    result: t`$\ker T=\operatorname{span}\{(1,1,1)\}$, $\operatorname{im}T=\mathbb{R}^2$, rank $2$, nullity $1$.`,
                },
                {
                    title: "Kernel and image of a coordinate projection in R3",
                    prompt: t`Define $T:\mathbb{R}^3\to\mathbb{R}^3$ by $T(x,y,z)=(x,y,0)$. Find $\ker T$, $\operatorname{im}T$, rank and nullity.`,
                    hint: t`The third coordinate is discarded; identify which inputs disappear and which outputs are possible.`,
                    steps: [
                        t`$T(x,y,z)=(0,0,0)$ forces $x=0$ and $y=0$ while $z$ is free, so $\ker T=\operatorname{span}\{(0,0,1)\}$ and nullity is $1$.`,
                        t`Every output has third coordinate $0$, and every $(a,b,0)$ equals $T(a,b,0)$; hence $\operatorname{im}T=\{(a,b,0):a,b\in\mathbb{R}\}=\operatorname{span}\{(1,0,0),(0,1,0)\}$, with rank $2$.`,
                        t`Check: $2+1=3=\dim\mathbb{R}^3$; the map is not injective because the kernel is nontrivial.`,
                    ],
                    result: t`$\ker T=\operatorname{span}\{(0,0,1)\}$, $\operatorname{im}T=\operatorname{span}\{(1,0,0),(0,1,0)\}$, rank $2$, nullity $1$.`,
                },
                {
                    title: "A map with a two-dimensional kernel",
                    prompt: t`Define $T:\mathbb{R}^3\to\mathbb{R}^3$ by $T(x,y,z)=(x+y,2x+2y,0)$. Find $\ker T$, $\operatorname{im}T$, rank and nullity.`,
                    hint: t`Both output terms depend only on $x+y$; solve $x+y=0$ with $z$ free.`,
                    steps: [
                        t`The condition $T(x,y,z)=0$ reduces to $x+y=0$, since the second coordinate is twice the first and the third is zero. Thus $(x,y,z)=(-y,y,z)=y(-1,1,0)+z(0,0,1)$, so $\ker T=\operatorname{span}\{(-1,1,0),(0,0,1)\}$ and nullity is $2$.`,
                        t`Every output has the form $(s,2s,0)=s(1,2,0)$, and $(1,2,0)=T(1,0,0)$ is attained; hence $\operatorname{im}T=\operatorname{span}\{(1,2,0)\}$ has rank $1$.`,
                        t`Check: $2+1=3=\dim\mathbb{R}^3$.`,
                    ],
                    result: t`$\ker T=\operatorname{span}\{(-1,1,0),(0,0,1)\}$, $\operatorname{im}T=\operatorname{span}\{(1,2,0)\}$, rank $1$, nullity $2$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Matrix of differentiation from P3 to P2",
                prompt: t`Let $D:P_3\to P_2$ be differentiation, with domain basis $B=(1,x,x^2,x^3)$ and codomain basis $C=(1,x,x^2)$. Write the matrix $[D]_B^C$ and compute its kernel and image.`,
                hint: t`Apply $D$ to each basis polynomial of $P_3$ and expand the result in $C$.`,
                steps: [
                    t`$D(1)=0$, $D(x)=1$, $D(x^2)=2x$, $D(x^3)=3x^2$, so the coordinate columns in $C$ are $(0,0,0)$, $(1,0,0)$, $(0,2,0)$, $(0,0,3)$.`,
                    t`Thus $[D]_B^C=\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\end{pmatrix}$, a $3\times4$ matrix.`,
                    t`$D(p)=0$ only for constant polynomials, so $\ker D=\operatorname{span}\{1\}$ has nullity $1$.`,
                    t`Every polynomial $a+bx+cx^2$ is $D(ax+\frac b2x^2+\frac c3x^3)$, so $\operatorname{im}D=P_2$ has rank $3$; rank–nullity gives $3+1=4=\dim P_3$.`,
                ],
                result: t`The matrix is $\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\end{pmatrix}$; $\ker D=\operatorname{span}\{1\}$, $\operatorname{im}D=P_2$, rank $3$, nullity $1$.`,
            },
            {
                title: "Matrix of evaluation at one",
                prompt: t`Let $E:P_2\to\mathbb{R}$ be $E(p)=p(1)$, with basis $B=(1,x,x^2)$ of $P_2$ and basis $(1)$ of $\mathbb{R}$. Write the matrix $[E]_B$ and compute its kernel and image.`,
                hint: t`Evaluate each basis polynomial at $x=1$; the kernel consists of quadratics with $p(1)=0$.`,
                steps: [
                    t`$E(1)=1$, $E(x)=1$, $E(x^2)=1$, so $[E]_B=\begin{pmatrix}1&1&1\end{pmatrix}$, a $1\times3$ matrix.`,
                    t`$E$ attains every real number since $E(c)=c$, so $\operatorname{im}E=\mathbb{R}$ and rank is $1$.`,
                    t`A polynomial $a+bx+cx^2$ is in $\ker E$ exactly when $a+b+c=0$. Writing $a=-b-c$ gives $b(-1+x)+c(-1+x^2)$, so $\ker E=\operatorname{span}\{x-1,x^2-1\}$ has nullity $2$.`,
                    t`Check: rank plus nullity is $1+2=3=\dim P_2$.`,
                ],
                result: t`$[E]_B=\begin{pmatrix}1&1&1\end{pmatrix}$; $\ker E=\operatorname{span}\{x-1,x^2-1\}$, $\operatorname{im}E=\mathbb{R}$, rank $1$, nullity $2$.`,
            },
            {
                title: "Matrix of the operator p plus p prime",
                prompt: t`Let $T:P_2\to P_2$ be $T(p)=p+p'$, with basis $B=(1,x,x^2)$. Write the matrix $[T]_B$ and compute its kernel and image.`,
                hint: t`Apply $T$ to $1$, $x$ and $x^2$; for the kernel compare coefficients in $T(a+bx+cx^2)=0$.`,
                steps: [
                    t`$T(1)=1$, $T(x)=x+1$, $T(x^2)=x^2+2x$, so the coordinate columns are $(1,0,0)$, $(1,1,0)$, $(0,2,1)$.`,
                    t`Thus $[T]_B=\begin{pmatrix}1&1&0\\0&1&2\\0&0&1\end{pmatrix}$.`,
                    t`If $p=a+bx+cx^2$, then $T(p)=(a+b)+(b+2c)x+cx^2$. Setting this to zero gives $c=0$, then $b=0$, then $a=0$, so $\ker T=\{0\}$ and nullity is $0$.`,
                    t`Rank–nullity gives rank $3-0=3$, so $\operatorname{im}T=P_2$ and $T$ is invertible.`,
                ],
                result: t`$[T]_B=\begin{pmatrix}1&1&0\\0&1&2\\0&0&1\end{pmatrix}$; $\ker T=\{0\}$, $\operatorname{im}T=P_2$, rank $3$, nullity $0$.`,
            },
        ],
        pitfalls: [
            t`A linear map must send the zero vector to zero; a formula such as $T(x)=x+1$ is affine, not linear, and checking linearity only on one vector proves nothing.`,
            t`The kernel is a subspace of the domain and the image is a subspace of the codomain; comparing or intersecting them without identifying the two spaces is meaningless.`,
            t`A trivial kernel proves injectivity, not invertibility by itself; surjectivity or equal finite dimensions is also needed.`,
        ],
        coding: [
            {
                title: "Coding lab: Apply a matrix to a vector",
                prompt: t`Implement solve(A, x) where A is an $m\times n$ matrix given as a list of rows and x is a length-$n$ vector. Return the length-$m$ list of entries of $Ax$, each rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(A, x):
    # Return the matrix-vector product rounded to 6 decimals
    pass
`,
                solution: t`def solve(A, x):
    return [round(sum(a * b for a, b in zip(row, x)), 6) for row in A]
`,
                hint: t`For each row of A, take the dot product with x and round the result.`,
                checks: [
                    t`solve([[1, 2], [3, 4]], [1, 1]) returns [3.0, 7.0].`,
                    t`solve([[2, 0, -1]], [1.5, 4, 2]) returns [1.0].`,
                    t`solve([[0, 0], [0, 0]], [5, -3]) returns [0.0, 0.0].`,
                ],
            },
            {
                title: "Coding lab: Rank by Gaussian elimination",
                prompt: t`Implement solve(A) where A is an $m\times n$ matrix given as a list of rows. Return the rank of A as an integer using Gaussian elimination with pivot tolerance 1e-9. Return 0 if A has no rows.`,
                language: "python",
                starter: t`def solve(A):
    # Return the rank of A
    pass
`,
                solution: t`def solve(A):
    rows = [[float(x) for x in row] for row in A]
    m = len(rows)
    n = len(rows[0]) if m else 0
    rank = 0
    for col in range(n):
        pivot = None
        for r in range(rank, m):
            if abs(rows[r][col]) > 1e-9:
                pivot = r
                break
        if pivot is None:
            continue
        rows[rank], rows[pivot] = rows[pivot], rows[rank]
        pv = rows[rank][col]
        rows[rank] = [x / pv for x in rows[rank]]
        for r in range(m):
            if r != rank and abs(rows[r][col]) > 1e-9:
                factor = rows[r][col]
                rows[r] = [rows[r][j] - factor * rows[rank][j] for j in range(n)]
        rank += 1
    return rank
`,
                hint: t`Eliminate column by column; count pivots found below the current rank and stop when no pivot remains.`,
                checks: [
                    t`solve([]) returns 0.`,
                    t`solve([[1, 2], [2, 4]]) returns 1.`,
                    t`solve([[1, 0, 0], [0, 1, 0], [0, 0, 1]]) returns 3.`,
                ],
            },
            {
                title: "Coding lab: Kernel basis via RREF",
                prompt: t`Implement solve(A) where A is an $m\times n$ matrix given as a list of rows. Return a list of basis vectors for $\ker A$, each a length-$n$ list rounded to 6 decimals, ordered by increasing free-column index. Return [] when the kernel is trivial. Use reduced row echelon form with tolerance 1e-9.`,
                language: "python",
                starter: t`def solve(A):
    # Return basis vectors of the kernel of A
    pass
`,
                solution: t`def solve(A):
    rows = [[float(x) for x in row] for row in A]
    m = len(rows)
    n = len(rows[0]) if m else 0
    pivots = []
    r = 0
    for c in range(n):
        piv = None
        for i in range(r, m):
            if abs(rows[i][c]) > 1e-9:
                piv = i
                break
        if piv is None:
            continue
        rows[r], rows[piv] = rows[piv], rows[r]
        pv = rows[r][c]
        rows[r] = [x / pv for x in rows[r]]
        for i in range(m):
            if i != r and abs(rows[i][c]) > 1e-9:
                f = rows[i][c]
                rows[i] = [rows[i][j] - f * rows[r][j] for j in range(n)]
        pivots.append(c)
        r += 1
        if r == m:
            break
    free = [c for c in range(n) if c not in pivots]
    basis = []
    for fc in free:
        vec = [0.0] * n
        vec[fc] = 1.0
        for row_idx, pc in enumerate(pivots):
            vec[pc] = -rows[row_idx][fc]
        basis.append([round(x, 6) for x in vec])
    return basis
`,
                hint: t`Reduce A to RREF, record pivot columns, then for each free column set that coordinate to 1 and solve pivot coordinates from the pivot rows.`,
                checks: [
                    t`solve([[1, 0], [0, 1]]) returns [].`,
                    t`solve([[1, 1]]) returns [[-1.0, 1.0]].`,
                    t`solve([[1, 2, 0], [0, 0, 1]]) returns [[-2.0, 1.0, 0.0]].`,
                ],
            },
            {
                title: "Coding lab: Rank–nullity report",
                prompt: t`Implement solve(A) for an $m\times n$ matrix A given as a list of rows. Return the tuple (rank, nullity, injective, surjective), where rank and nullity are integers, and injective and surjective are booleans determined from rank, nullity, m and n with tolerance 1e-9. Return (0, 0, True, True) for an empty matrix with no columns.`,
                language: "python",
                starter: t`def solve(A):
    # Return (rank, nullity, injective, surjective)
    pass
`,
                solution: t`def solve(A):
    def rank_of(M):
        rows = [[float(x) for x in row] for row in M]
        m = len(rows)
        n = len(rows[0]) if m else 0
        rank = 0
        for col in range(n):
            pivot = None
            for r in range(rank, m):
                if abs(rows[r][col]) > 1e-9:
                    pivot = r
                    break
            if pivot is None:
                continue
            rows[rank], rows[pivot] = rows[pivot], rows[rank]
            pv = rows[rank][col]
            rows[rank] = [x / pv for x in rows[rank]]
            for r in range(m):
                if r != rank and abs(rows[r][col]) > 1e-9:
                    f = rows[r][col]
                    rows[r] = [rows[r][j] - f * rows[rank][j] for j in range(n)]
            rank += 1
        return rank
    m = len(A)
    n = len(A[0]) if m else 0
    r = rank_of(A)
    nullity = n - r
    return (r, nullity, nullity == 0, r == m)
`,
                hint: t`Compute rank with elimination; nullity is n - rank. The map is injective when nullity is 0 and surjective when rank equals the number of rows m.`,
                checks: [
                    t`solve([[1, 0], [0, 1]]) returns (2, 0, True, True).`,
                    t`solve([[1, 1, 1]]) returns (1, 2, False, True).`,
                    t`solve([[0, 0], [0, 0]]) returns (0, 2, False, False).`,
                ],
            },
        ],
    },
    "L3.4": {
        bridge: {
            intro: t`Many solution sets and maps in practice sit away from the origin: a line with an offset, a network layer with a bias, a set of vectors with a fixed total. This lesson separates the offset from the linear part. An affine subspace is a translate of a linear subspace, an affine map is a linear map plus a constant, and homogeneous coordinates turn both into ordinary linear algebra in one higher dimension. The lesson also introduces quotients, which treat a subspace as invisible, and dual spaces, which are spaces of linear measurements.`,
            assumes: [
                t`You can solve linear equations and describe a solution set using parameters.`,
                t`You can compute dot products of tuples and interpret a row times a column.`,
                t`You know what a subspace, basis and dimension are.`,
                t`You can multiply $2\times2$ or $3\times3$ matrices.`,
            ],
            glossary: [
                { term: "Affine subspace", meaning: t`A set $p+U=\{p+u:u\in U\}$ where $p$ is a point and $U$ is a linear subspace, called the direction space.` },
                { term: "Homogeneous coordinates", meaning: t`A point $x\in\mathbb{R}^n$ represented by $(x,1)\in\mathbb{R}^{n+1}$ so that affine maps become linear maps in one higher dimension.` },
                { term: "Quotient space", meaning: t`$V/U$, the set of cosets $v+U=\{v+u:u\in U\}$ with addition and scaling defined on representatives.` },
                { term: "Linear functional", meaning: t`A linear map $f:V\to\mathbb{R}$, also called a covector, such as $f(v)=a\cdot v$.` },
                { term: "Dual space", meaning: t`$V^*$, the vector space of all linear functionals on $V$ with pointwise addition and scaling.` },
            ],
            check: {
                question: t`Describe the solution set of $x+2y=3$ in $\mathbb{R}^2$ as an affine subspace. Is it a linear subspace?`,
                answer: t`A particular solution is $p=(3,0)$. The homogeneous equation $x+2y=0$ has direction $U=\operatorname{span}\{(-2,1)\}$. Hence the solution set is $(3,0)+U$. It is not a linear subspace because $(0,0)$ does not satisfy $x+2y=3$.`,
            },
        },
        deepDive: [
            {
                heading: "Affine data separates a point from a direction",
                paragraphs: [
                    t`An affine subspace $p+U$ does not depend on the chosen base point: if $p'=p+u_0$ with $u_0\in U$, then $p'+U=p+U$ because $U$ is closed under addition and negation. The direction space $U$ is recovered as the set of differences $\{x-y:x,y\in p+U\}$, so it is intrinsic. A linear system $Ax=b$ that is consistent with one solution $x_0$ has solution set $x_0+\ker A$: if $Ax=b$, then $A(x-x_0)=0$, and conversely adding any kernel vector to $x_0$ preserves $Ax=b$. Thus consistency and the direction space are separate questions.`,
                    t`An affine map has the form $F(x)=Ax+b$; it is linear exactly when $b=0$ (since linear maps send $0$ to $0$). Differences of points are mapped linearly: $F(x)-F(y)=A(x-y)$, while differences of affine maps need not be affine if their linear parts differ. Representing $x$ as the homogeneous vector $(x,1)$ converts $F$ into multiplication by the block matrix $\begin{pmatrix}A&b\\0&1\end{pmatrix}$. Multiplying two such matrices composes the affine maps, and the bottom row preserves the final coordinate $1$, so translations are handled by the same matrix algebra as linear maps.`,
                ],
            },
            {
                heading: "Quotients collapse a subspace and duals collect measurements",
                paragraphs: [
                    t`For a subspace $U\subseteq V$, the quotient $V/U$ has elements the cosets $v+U$. Two vectors represent the same coset precisely when $v-w\in U$. Addition and scalar multiplication are well defined because replacing $v$ by $v+u$ and $w$ by $w+u'$ changes $v+w$ by $u+u'\in U$ and $cv$ by $cu\in U$. The zero element is the coset $U$ itself. The quotient map $q(v)=v+U$ is linear and surjective with kernel $U$, so rank–nullity gives $\dim(V/U)=\dim V-\dim U$. Any linear map $F:V\to W$ with $U\subseteq\ker F$ factors uniquely through $V/U$ as $F=\widetilde F\circ q$.`,
                    t`The dual space $V^*$ consists of all linear functionals $f:V\to\mathbb{R}$. For a basis $e_1,\dots,e_n$, the coordinate functionals $e^i$ with $e^i(e_j)=\delta_{ij}$ form a basis of $V^*$, so $\dim V^*=\dim V$. Rows of a matrix are coordinate expressions of functionals, and the derivative of a scalar function at a point is a functional on directions, written as a gradient vector only after a dot product or basis has been chosen. If coordinates change by $P$, covectors change by $P^{-T}$, because the pairing $f(v)$ must be basis-independent. For a subspace $U$, the functionals vanishing on $U$ form the annihilator $U^0$, of dimension $\dim V-\dim U$, which is naturally the dual of $V/U$.`,
                ],
            },
        ],
        exampleVariants: {
            "Solving an affine linear system": [
                {
                    title: "An offset line from one equation in R2",
                    prompt: t`Describe the solution set of $x+2y=4$ in $\mathbb{R}^2$ as an affine subspace.`,
                    hint: t`Find one solution and then solve the homogeneous equation $x+2y=0$.`,
                    steps: [
                        t`Set $y=0$ to obtain the particular solution $p=(4,0)$.`,
                        t`The direction space consists of differences of solutions, so it is the kernel of $(x,y)\mapsto x+2y$, namely $U=\{(x,y):x+2y=0\}=\operatorname{span}\{(-2,1)\}$.`,
                        t`Every solution has the form $(4,0)+t(-2,1)=(4-2t,t)$, and for any $t$ the coordinates satisfy $(4-2t)+2t=4$.`,
                    ],
                    result: t`The solution set is $(4,0)+\operatorname{span}\{(-2,1)\}$.`,
                },
                {
                    title: "A line from two equations in R3",
                    prompt: t`Describe the solution set of $x+y+z=1$ and $x-y=0$ in $\mathbb{R}^3$ as an affine subspace.`,
                    hint: t`Find one solution and solve the two homogeneous equations for the direction space.`,
                    steps: [
                        t`Taking $x=y=0$ gives $z=1$, so $p=(0,0,1)$ is a solution.`,
                        t`The homogeneous system is $x+y+z=0$ and $x-y=0$. From $x=y$, the first equation gives $2x+z=0$, so $z=-2x$ and the direction space is $U=\operatorname{span}\{(1,1,-2)\}$.`,
                        t`The general solution is $(0,0,1)+t(1,1,-2)=(t,t,1-2t)$; it satisfies both equations for every $t$.`,
                    ],
                    result: t`The solution set is $(0,0,1)+\operatorname{span}\{(1,1,-2)\}$.`,
                },
                {
                    title: "An offset plane in R3",
                    prompt: t`Describe the solution set of $x+y+z=3$ in $\mathbb{R}^3$ as an affine subspace.`,
                    hint: t`Pick a particular solution such as $(3,0,0)$ and compute the kernel of the row $(1,1,1)$.`,
                    steps: [
                        t`The point $p=(3,0,0)$ satisfies the equation.`,
                        t`The direction space is $U=\{(x,y,z):x+y+z=0\}$. Writing $x=-y-z$ gives $U=\operatorname{span}\{(-1,1,0),(-1,0,1)\}$.`,
                        t`Hence every solution is $(3,0,0)+s(-1,1,0)+t(-1,0,1)=(3-s-t,s,t)$; the coordinates sum to $3$.`,
                    ],
                    result: t`The solution set is $(3,0,0)+\operatorname{span}\{(-1,1,0),(-1,0,1)\}$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Homogeneous matrix with integer shift",
                prompt: t`Write the $3\times3$ homogeneous matrix representing the affine map $(x,y)\mapsto(x+2y-3,\,4x-y+5)$ on $\mathbb{R}^2$.`,
                hint: t`Identify the linear part matrix $A$ and the translation vector $b$, then put them in the top block of $\begin{pmatrix}A&b\\0&1\end{pmatrix}$.`,
                steps: [
                    t`The linear part is the coefficient matrix of the variables: $A=\begin{pmatrix}1&2\\4&-1\end{pmatrix}$.`,
                    t`The constant terms give the translation vector $b=\begin{pmatrix}-3\\5\end{pmatrix}$.`,
                    t`Assembling the blocks with bottom row $(0,0,1)$ gives the homogeneous matrix.`,
                    t`Multiplying it by $(x,y,1)^T$ returns $(x+2y-3,\,4x-y+5,\,1)^T$, which matches the map.`,
                ],
                result: t`$\begin{pmatrix}1&2&-3\\4&-1&5\\0&0&1\end{pmatrix}$.`,
            },
            {
                title: "Homogeneous matrix for a rotation and translation",
                prompt: t`Write the $3\times3$ homogeneous matrix representing the affine map $(x,y)\mapsto(-y+1,\,x-2)$ on $\mathbb{R}^2$.`,
                hint: t`Recognise the linear part as a counterclockwise rotation by $90$ degrees and read off the translation.`,
                steps: [
                    t`The linear part maps $(x,y)$ to $(-y,x)$, whose matrix is $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.`,
                    t`The added constants form $b=\begin{pmatrix}1\\-2\end{pmatrix}$.`,
                    t`Place $A$, $b$ and the bottom row $(0,0,1)$ into one $3\times3$ block matrix.`,
                    t`Acting on $(x,y,1)^T$ yields $(-y+1,x-2,1)^T$, confirming the sign and order of the translation.`,
                ],
                result: t`$\begin{pmatrix}0&-1&1\\1&0&-2\\0&0&1\end{pmatrix}$.`,
            },
            {
                title: "Homogeneous matrix on three dimensions",
                prompt: t`Write the $4\times4$ homogeneous matrix representing the affine map $(x,y,z)\mapsto(x+y+1,\,y-z+2,\,2z-1)$ on $\mathbb{R}^3$.`,
                hint: t`Build the $3\times3$ linear coefficient matrix, append the translation column, then append the bottom row $(0,0,0,1)$.`,
                steps: [
                    t`The linear part is $A=\begin{pmatrix}1&1&0\\0&1&-1\\0&0&2\end{pmatrix}$ and the translation is $b=\begin{pmatrix}1\\2\\-1\end{pmatrix}$.`,
                    t`The $4\times4$ homogeneous block matrix has $A$ in the upper-left, $b$ in the last column of the top three rows, and $(0,0,0,1)$ as the last row.`,
                    t`Applying it to $(x,y,z,1)^T$ gives $((x+y+1),(y-z+2),(2z-1),1)^T$, which reproduces all three coordinates.`,
                ],
                result: t`$\begin{pmatrix}1&1&0&1\\0&1&-1&2\\0&0&2&-1\\0&0&0&1\end{pmatrix}$.`,
            },
        ],
        pitfalls: [
            t`An affine subspace contains the origin only when its offset lies in its direction space; a solution set of $Ax=b$ with $b\ne0$ is usually not a linear subspace.`,
            t`The homogeneous matrix needs the final row $(0,\ldots,0,1)$ and the translation in the rightmost column; transposing either produces a different map or a meaningless matrix.`,
            t`In $V/U$, the zero element is the entire coset $U$, and two vectors are equal in the quotient exactly when their difference lies in $U$, not when they are equal as vectors.`,
        ],
        coding: [
            {
                title: "Coding lab: Apply an affine map",
                prompt: t`Implement solve(A, b, x) where A is an $m\times n$ matrix given as rows, b is a length-$m$ offset vector, and x is a length-$n$ vector. Return the length-$m$ list of entries of $Ax+b$, each rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(A, b, x):
    # Return A x + b rounded to 6 decimals
    pass
`,
                solution: t`def solve(A, b, x):
    return [round(sum(a * c for a, c in zip(row, x)) + bias, 6) for row, bias in zip(A, b)]
`,
                hint: t`For each row of A, dot with x, add the corresponding entry of b, and round.`,
                checks: [
                    t`solve([[2, -1], [0, 3]], [1, -2], [1, 2]) returns [1.0, 4.0].`,
                    t`solve([[1, 0], [0, 1]], [3, 4], [0, 0]) returns [3.0, 4.0].`,
                    t`solve([[-1, 2]], [0.5], [3, 1]) returns [0.5].`,
                ],
            },
            {
                title: "Coding lab: Build a homogeneous matrix",
                prompt: t`Implement solve(A, b) where A is an $n\times n$ matrix given as rows and b is a length-$n$ vector. Return the $(n+1)\times(n+1)$ homogeneous matrix as a list of rows of floats rounded to 6 decimals, with top rows consisting of each row of A followed by the matching b entry and bottom row $(0,\ldots,0,1)$.`,
                language: "python",
                starter: t`def solve(A, b):
    # Return the augmented homogeneous matrix
    pass
`,
                solution: t`def solve(A, b):
    n = len(A)
    out = []
    for i in range(n):
        out.append([round(float(v), 6) for v in A[i]] + [round(float(b[i]), 6)])
    out.append([0.0] * n + [1.0])
    return out
`,
                hint: t`Append each b entry as the last entry of its matrix row, then add one final row of zeros ending in 1.`,
                checks: [
                    t`solve([[2, -1], [0, 3]], [1, -2]) returns [[2.0, -1.0, 1.0], [0.0, 3.0, -2.0], [0.0, 0.0, 1.0]].`,
                    t`solve([[1]], [5]) returns [[1.0, 5.0], [0.0, 1.0]].`,
                    t`solve([[0, 1], [1, 0]], [0, 0]) has bottom row [0.0, 0.0, 1.0].`,
                ],
            },
            {
                title: "Coding lab: Particular solution and direction basis",
                prompt: t`Implement solve(normal, rhs) for a nonzero normal vector a of length $n$ and scalar rhs. Return (p, directions), where p is the particular solution of $a\cdot x=\text{rhs}$ with p[0]=0 except at the first nonzero index i where p[i]=rhs/a[i], and directions is the list of $n-1$ basis vectors of the homogeneous solution space in increasing index $j\ne i$ order, each having 1 in position $j$, $-a[j]/a[i]$ in position $i$, and 0 elsewhere. All entries are rounded to 6 decimals. If a is the zero vector, return None.`,
                language: "python",
                starter: t`def solve(normal, rhs):
    # Return (particular, directions) for normal . x = rhs, or None
    pass
`,
                solution: t`def solve(normal, rhs):
    n = len(normal)
    i = None
    for k, val in enumerate(normal):
        if abs(val) > 1e-9:
            i = k
            break
    if i is None:
        return None
    p = [0.0] * n
    p[i] = rhs / normal[i]
    p = tuple(round(x, 6) for x in p)
    directions = []
    for j in range(n):
        if j == i:
            continue
        d = [0.0] * n
        d[j] = 1.0
        d[i] = -normal[j] / normal[i]
        directions.append(tuple(round(x, 6) for x in d))
    return (p, directions)
`,
                hint: t`Find the pivot as the first index with absolute coefficient above 1e-9; set only that coordinate of the particular solution, and for each other coordinate j build a null vector with 1 at j and the compensating value at the pivot.`,
                checks: [
                    t`solve([1, 2, 3], 4) returns ((4.0, 0.0, 0.0), [(-2.0, 1.0, 0.0), (-3.0, 0.0, 1.0)]).`,
                    t`solve([0, 2], 4) returns ((0.0, 2.0), [(1.0, 0.0)]).`,
                    t`solve([0, 0], 1) returns None.`,
                ],
            },
            {
                title: "Coding lab: Quotient coset equality",
                prompt: t`Implement solve(basis, u, v) where basis is a list of vectors spanning a subspace $U$ of $\mathbb{R}^n$, and u, v are vectors of the same length. Return True if $u+U=v+U$ in the quotient, which holds exactly when $u-v\in U$, and False otherwise. Use a rank test with tolerance 1e-9.`,
                language: "python",
                starter: t`def solve(basis, u, v):
    # Return True iff u and v represent the same coset modulo span(basis)
    pass
`,
                solution: t`def solve(basis, u, v):
    def rank_of(rows):
        rows = [[float(x) for x in row] for row in rows]
        if not rows:
            return 0
        m = len(rows)
        n = len(rows[0])
        rank = 0
        for col in range(n):
            pivot = None
            for r in range(rank, m):
                if abs(rows[r][col]) > 1e-9:
                    pivot = r
                    break
            if pivot is None:
                continue
            rows[rank], rows[pivot] = rows[pivot], rows[rank]
            pv = rows[rank][col]
            rows[rank] = [x / pv for x in rows[rank]]
            for r in range(m):
                if r != rank and abs(rows[r][col]) > 1e-9:
                    f = rows[r][col]
                    rows[r] = [rows[r][j] - f * rows[rank][j] for j in range(n)]
            rank += 1
        return rank
    diff = [a - b for a, b in zip(u, v)]
    if all(abs(x) <= 1e-9 for x in diff):
        return True
    return rank_of(basis) == rank_of(list(basis) + [diff])
`,
                hint: t`The cosets are equal iff the difference lies in the span of basis; compare the rank of basis with the rank after adding the difference vector.`,
                checks: [
                    t`solve([[1, 0], [0, 1]], [1, 2], [3, 4]) returns True because the basis spans all of R2.`,
                    t`solve([[1, 0]], [0, 1], [1, 2]) returns False because the difference is not a multiple of (1, 0).`,
                    t`solve([[1, 1]], [2, 1], [0, -1]) returns True because (2, 2) is a multiple of (1, 1).`,
                ],
            },
        ],
    },
    "L3.5": {
        bridge: {
            intro: t`A vector space can often be assembled from smaller independent pieces. This lesson studies when a space is the direct sum of two subspaces, meaning every vector splits uniquely into one component from each. Projections are the linear maps that extract one component, and invariant subspaces are pieces a linear map does not mix. These ideas explain block matrices, residual connections and spectral decompositions.`,
            assumes: [
                t`You can test whether a subset is a subspace and compute a span.`,
                t`You know what a basis and dimension are and can solve a small linear system.`,
                t`You can multiply a matrix by a vector and check whether two vectors are scalar multiples.`,
                t`You are familiar with the kernel and image of a linear map.`,
            ],
            glossary: [
                { term: "Internal direct sum", meaning: t`$V=U\oplus W$ when $V=U+W$ and $U\cap W=\{0\}$, so every $v\in V$ splits uniquely as $v=u+w$ with $u\in U$ and $w\in W$.` },
                { term: "Complement", meaning: t`A subspace $W$ such that $V=U\oplus W$ for a given subspace $U$.` },
                { term: "Projection", meaning: t`A linear map $P:V\to V$ with $P^2=P$; it extracts the component along its image parallel to its kernel.` },
                { term: "Idempotent", meaning: t`A map or matrix satisfying $P^2=P$.` },
                { term: "Invariant subspace", meaning: t`A subspace $U$ with $T(U)\subseteq U$ for a linear map $T:V\to V$.` },
            ],
            check: {
                question: t`In $\mathbb{R}^2$, let $U=\operatorname{span}\{(1,0)\}$ and $W=\operatorname{span}\{(0,1)\}$. Show $\mathbb{R}^2=U\oplus W$. Is $P(x,y)=(x,0)$ a projection?`,
                answer: t`Every $(x,y)=x(1,0)+y(0,1)$, so $U+W=\mathbb{R}^2$; if $(a,0)=(0,b)$ then $a=b=0$, so $U\cap W=\{0\}$ and the sum is direct. $P$ is linear and $P(P(x,y))=P(x,0)=(x,0)=P(x,y)$, so $P^2=P$ and $P$ is a projection, with image $U$ and kernel $W$.`,
            },
        },
        deepDive: [
            {
                heading: "Direct sums package unique decompositions",
                paragraphs: [
                    t`The sum $U+W=\{u+w:u\in U,\ w\in W\}$ is the smallest subspace containing both $U$ and $W$. The sum is direct, written $U\oplus W$, when $U\cap W=\{0\}$. In that case a representation $v=u+w$ is unique: if $u+w=u'+w'$, then $u-u'=w'-w$ lies in $U\cap W$, so both sides are $0$. Conversely, uniqueness forces the only common vector to be $0$. For finite-dimensional subspaces, any basis of $U\cap W$ can be extended to bases of $U$ and $W$ whose union spans $U+W$, which yields $\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$. In particular, if $\dim U+\dim W=\dim V$, then $V=U\oplus W$ exactly when $U\cap W=\{0\}$.`,
                    t`A complement to $U$ is rarely unique. In $\mathbb{R}^2$, both the $y$-axis and the line $\operatorname{span}\{(1,1)\}$ are complements to the $x$-axis. Choosing a complement amounts to choosing a basis adapted to the decomposition, in which vectors of $U$ use some coordinates and vectors of $W$ use the rest. A linear map can then be written in block form; the sizes of the blocks record the dimensions of the summands.`,
                ],
            },
            {
                heading: "Projections extract components and invariant subspaces survive maps",
                paragraphs: [
                    t`A projection is a linear map $P:V\to V$ satisfying $P^2=P$. Every vector decomposes as $v=Pv+(v-Pv)$. Since $P(Pv)=P^2v=Pv$, the first term lies in $\operatorname{im}P$; since $P(v-Pv)=Pv-P^2v=0$, the second lies in $\ker P$. If $x\in\operatorname{im}P\cap\ker P$, then $x=Py$ and $0=Px=P^2y=Py=x$, so the intersection is $\{0\}$. Therefore $V=\operatorname{im}P\oplus\ker P$ and $P$ is the projection onto its image along its kernel. Conversely, any decomposition $V=U\oplus W$ defines $P(u+w)=u$, which is linear and idempotent. This is an algebraic projection and need not be orthogonal to its kernel.`,
                    t`A subspace $U$ is invariant under $T:V\to V$ when $T(U)\subseteq U$, so $T$ restricts to a map $U\to U$. If $V=U\oplus W$ with both summands invariant, choose a basis adapted to the decomposition; then $T$ maps each block basis into itself, and its matrix is block diagonal. If only $U$ is invariant, $T$ maps $U$ into $U$ but can send $W$ into both $U$ and $W$, giving a block upper-triangular matrix. Finding enough invariant subspaces to split a space into one-dimensional pieces is the content of diagonalisation, and projections onto the summands are the spectral projectors that isolate each piece.`,
                ],
            },
        ],
        exampleVariants: {
            "Projection onto a line along another line": [
                {
                    title: "Projection onto the y-axis along the x-axis",
                    prompt: t`In $\mathbb{R}^2$ define $P(x,y)=(0,y)$. Identify the image and kernel, and verify that $P$ is a projection.`,
                    hint: t`Solve $P(x,y)=(0,0)$ and describe the set of all outputs; then compute $P^2$.`,
                    steps: [
                        t`The output of $P$ is always of the form $(0,y)$, so $\operatorname{im}P=\{(0,y):y\in\mathbb{R}\}=\operatorname{span}\{(0,1)\}$, the $y$-axis.`,
                        t`$P(x,y)=(0,0)$ means $y=0$, so $\ker P=\operatorname{span}\{(1,0)\}$, the $x$-axis.`,
                        t`$P(P(x,y))=P(0,y)=(0,y)=P(x,y)$, so $P^2=P$; also $P$ is linear because both coordinates are linear in $(x,y)$.`,
                        t`The image and kernel intersect only at $0$, and their dimensions sum to $2$, confirming $\mathbb{R}^2=\operatorname{im}P\oplus\ker P$.`,
                    ],
                    result: t`$\operatorname{im}P=\operatorname{span}\{(0,1)\}$, $\ker P=\operatorname{span}\{(1,0)\}$, and $P$ is the projection onto the $y$-axis along the $x$-axis.`,
                },
                {
                    title: "Projection onto the diagonal along the x-axis",
                    prompt: t`In $\mathbb{R}^2$ define $P(x,y)=(y,y)$. Identify the image and kernel, and check that $P$ is a projection.`,
                    hint: t`Every output lies on the line $y=x$; inputs sent to zero have $y=0$. Verify $P(P(x,y))$.`,
                    steps: [
                        t`Writing $P(x,y)=y(1,1)$ shows $\operatorname{im}P=\operatorname{span}\{(1,1)\}$, the diagonal line $y=x$.`,
                        t`$P(x,y)=(0,0)$ forces $y=0$ with $x$ free, so $\ker P=\operatorname{span}\{(1,0)\}$, the $x$-axis.`,
                        t`$P(P(x,y))=P(y,y)=(y,y)=P(x,y)$, so $P^2=P$, and the coordinate formulas are linear.`,
                        t`The decomposition $(x,y)=(y,y)+(x-y,0)$ expresses every point uniquely as an image component plus a kernel component.`,
                    ],
                    result: t`$\operatorname{im}P=\operatorname{span}\{(1,1)\}$, $\ker P=\operatorname{span}\{(1,0)\}$, and $P$ is the projection onto $y=x$ along the $x$-axis.`,
                },
                {
                    title: "Oblique projection onto the diagonal along the antidiagonal",
                    prompt: t`In $\mathbb{R}^2$ define $P(x,y)=\left(\frac{x+y}{2},\frac{x+y}{2}\right)$. Identify the image and kernel, and verify that $P$ is a projection.`,
                    hint: t`Both output coordinates are equal; solve $x+y=0$ for the kernel, and check $P(P(x,y))$.`,
                    steps: [
                        t`The output is $\frac{x+y}{2}(1,1)$, so $\operatorname{im}P=\operatorname{span}\{(1,1)\}$.`,
                        t`$P(x,y)=(0,0)$ means $x+y=0$, so $\ker P=\operatorname{span}\{(1,-1)\}$.`,
                        t`$P(P(x,y))=\left(\frac{(x+y)/2+(x+y)/2}{2},\frac{(x+y)/2+(x+y)/2}{2}\right)=\left(\frac{x+y}{2},\frac{x+y}{2}\right)=P(x,y)$, and $P$ is linear.`,
                        t`The image and kernel lines are distinct one-dimensional subspaces of $\mathbb{R}^2$, so they intersect only at $0$ and form a direct sum decomposition.`,
                    ],
                    result: t`$\operatorname{im}P=\operatorname{span}\{(1,1)\}$, $\ker P=\operatorname{span}\{(1,-1)\}$, and $P$ is the projection onto $y=x$ along $y=-x$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Direct sum of a line and a coordinate plane in R3",
                prompt: t`In $\mathbb{R}^3$ let $U=\operatorname{span}\{(1,0,0)\}$ and $W=\operatorname{span}\{(0,1,0),(0,0,1)\}$. Show $\mathbb{R}^3=U\oplus W$.`,
                hint: t`Show the sum is all of $\mathbb{R}^3$ and check the intersection using coordinates.`,
                steps: [
                    t`Every $(x,y,z)=x(1,0,0)+y(0,1,0)+z(0,0,1)$ lies in $U+W$, so the sum is $\mathbb{R}^3$.`,
                    t`If a vector is in $U\cap W$, it is both $(a,0,0)$ and $(0,b,c)$, giving $a=0$ and $b=c=0$; hence $U\cap W=\{0\}$.`,
                    t`With trivial intersection and a spanning sum, the representation is unique; alternatively $\dim U+\dim W=1+2=3=\dim\mathbb{R}^3$.`,
                ],
                result: t`$\mathbb{R}^3=U\oplus W$.`,
            },
            {
                title: "Two parallel lines fail to form a direct sum",
                prompt: t`In $\mathbb{R}^2$ let $U=\operatorname{span}\{(1,2)\}$ and $W=\operatorname{span}\{(2,4)\}$. Is $\mathbb{R}^2=U\oplus W$? Justify.`,
                hint: t`The two generators are scalar multiples; compute the intersection and the dimension of the sum.`,
                steps: [
                    t`Since $(2,4)=2(1,2)$, both subspaces are the same line: $U=W=\operatorname{span}\{(1,2)\}$.`,
                    t`Hence $U\cap W=U$ contains $(1,2)\ne0$, so the intersection is not $\{0\}$.`,
                    t`Also $U+W=U$ has dimension $1$, less than $\dim\mathbb{R}^2=2$, so the two subspaces cannot span the plane.`,
                ],
                result: t`No: $U\cap W\ne\{0\}$ and $\dim(U+W)=1<2$.`,
            },
            {
                title: "Direct sum of a plane and a line in R3",
                prompt: t`In $\mathbb{R}^3$ let $U=\operatorname{span}\{(1,0,1),(0,1,0)\}$ and $W=\operatorname{span}\{(0,0,1)\}$. Show $\mathbb{R}^3=U\oplus W$.`,
                hint: t`Solve for intersection coordinates, then write any $(x,y,z)$ as $u+w$ explicitly.`,
                steps: [
                    t`A vector in $U$ has the form $(a,b,a)$, and a vector in $W$ has the form $(0,0,c)$. Equality $(a,b,a)=(0,0,c)$ forces $a=b=0$ and $c=0$, so $U\cap W=\{0\}$.`,
                    t`For any $(x,y,z)$, take $u=x(1,0,1)+y(0,1,0)=(x,y,x)$ and $w=(0,0,z-x)$; then $u+w=(x,y,z)$.`,
                    t`Thus $U+W=\mathbb{R}^3$ and the intersection is trivial, so the sum is direct; also $\dim U+\dim W=2+1=3$.`,
                ],
                result: t`$\mathbb{R}^3=U\oplus W$, with $(x,y,z)=(x,y,x)+(0,0,z-x)$.`,
            },
        ],
        pitfalls: [
            t`Showing $V=U+W$ is not enough for a direct sum; the intersection $U\cap W$ must also be $\{0\}$, equivalently the decomposition must be unique.`,
            t`Complements are not unique: a subspace $U$ typically has many subspaces $W$ with $V=U\oplus W$, so do not treat a chosen complement as canonical.`,
            t`In this algebraic sense a projection satisfies $P^2=P$ and need not be orthogonal; its image and kernel are complementary even when the split is oblique.`,
        ],
        coding: [
            {
                title: "Coding lab: Check idempotence of a matrix",
                prompt: t`Implement solve(P) where P is an $n\times n$ matrix given as a list of rows. Return True if $P^2$ agrees with P entrywise within 1e-9, and False otherwise. Return True for an empty matrix.`,
                language: "python",
                starter: t`def solve(P):
    # Return True iff P is idempotent within tolerance
    pass
`,
                solution: t`def solve(P):
    n = len(P)
    if n == 0:
        return True
    for i in range(n):
        if len(P[i]) != n:
            return False
    for i in range(n):
        for j in range(n):
            val = sum(P[i][k] * P[k][j] for k in range(n))
            if abs(val - P[i][j]) > 1e-9:
                return False
    return True
`,
                hint: t`Compute each entry of $P^2$ as a row-column dot product and compare it with the corresponding entry of P using tolerance 1e-9.`,
                checks: [
                    t`solve([[1, 0], [0, 1]]) returns True.`,
                    t`solve([[1, 2], [0, 0]]) returns True because the matrix squares to itself.`,
                    t`solve([[1, 1], [0, 1]]) returns False.`,
                ],
            },
            {
                title: "Coding lab: Projection matrix from image and kernel",
                prompt: t`Implement solve(u, w) for two 2-dimensional vectors that span the image line and the kernel line of a projection in $\mathbb{R}^2$. Return the $2\times2$ matrix of the projection onto $\operatorname{span}\{u\}$ along $\operatorname{span}\{w\}$ as a list of two rows of floats rounded to 6 decimals. If u and w are linearly dependent (determinant within 1e-9 of 0), return None.`,
                language: "python",
                starter: t`def solve(u, w):
    # Return the 2x2 projection matrix onto span(u) along span(w), or None
    pass
`,
                solution: t`def solve(u, w):
    det = u[0] * w[1] - u[1] * w[0]
    if abs(det) <= 1e-9:
        return None
    p00 = u[0] * w[1] / det
    p01 = -u[0] * w[0] / det
    p10 = u[1] * w[1] / det
    p11 = -u[1] * w[0] / det
    return [[round(p00, 6), round(p01, 6)], [round(p10, 6), round(p11, 6)]]
`,
                hint: t`Build the matrix B with columns u and w. The projection is $B\,\mathrm{diag}(1,0)\,B^{-1}$; compute the four entries using det = u[0]*w[1] - u[1]*w[0].`,
                checks: [
                    t`solve([1, 0], [0, 1]) returns [[1.0, 0.0], [0.0, 0.0]].`,
                    t`solve([1, 1], [1, -1]) returns [[0.5, 0.5], [0.5, 0.5]].`,
                    t`solve([1, 0], [2, 0]) returns None.`,
                ],
            },
            {
                title: "Coding lab: Direct sum test for R^n",
                prompt: t`Implement solve(U, W, n) where U and W are lists of length-$n$ vectors, each list potentially spanning a subspace via Gaussian rank with tolerance 1e-9. Return True if $U\oplus W=\mathbb{R}^n$, meaning the spans have trivial intersection and together span $\mathbb{R}^n$; otherwise return False.`,
                language: "python",
                starter: t`def solve(U, W, n):
    # Return True iff span(U) + span(W) is a direct sum equal to R^n
    pass
`,
                solution: t`def solve(U, W, n):
    def rank_of(rows):
        rows = [[float(x) for x in row] for row in rows]
        if not rows:
            return 0
        m = len(rows)
        width = len(rows[0])
        rank = 0
        for col in range(width):
            pivot = None
            for r in range(rank, m):
                if abs(rows[r][col]) > 1e-9:
                    pivot = r
                    break
            if pivot is None:
                continue
            rows[rank], rows[pivot] = rows[pivot], rows[rank]
            pv = rows[rank][col]
            rows[rank] = [x / pv for x in rows[rank]]
            for r in range(m):
                if r != rank and abs(rows[r][col]) > 1e-9:
                    f = rows[r][col]
                    rows[r] = [rows[r][j] - f * rows[rank][j] for j in range(width)]
            rank += 1
        return rank
    rU = rank_of(U)
    rW = rank_of(W)
    rAll = rank_of(list(U) + list(W))
    return rAll == n and rU + rW == n
`,
                hint: t`For subspaces of R^n, the sum is direct and fills the space exactly when rank(U)+rank(W)=n and rank(all vectors)=n.`,
                checks: [
                    t`solve([[1, 0]], [[0, 1]], 2) returns True.`,
                    t`solve([[1, 1]], [[2, 2]], 2) returns False.`,
                    t`solve([[1, 0, 0], [0, 1, 0]], [[0, 0, 1]], 3) returns True, and a line contained in the plane returns False.`,
                ],
            },
            {
                title: "Coding lab: Invariant subspace test",
                prompt: t`Implement solve(A, basis) where A is an $n\times n$ matrix given as rows and basis is a list of length-$n$ vectors spanning a subspace $U$. Return True if $A(U)\subseteq U$, tested by checking that each $A u$ for $u$ in basis lies in the span of basis using ranks with tolerance 1e-9, and False otherwise.`,
                language: "python",
                starter: t`def solve(A, basis):
    # Return True iff the span of basis is invariant under A
    pass
`,
                solution: t`def solve(A, basis):
    n = len(A)
    def rank_of(rows):
        rows = [[float(x) for x in row] for row in rows]
        if not rows:
            return 0
        m = len(rows)
        width = len(rows[0])
        rank = 0
        for col in range(width):
            pivot = None
            for r in range(rank, m):
                if abs(rows[r][col]) > 1e-9:
                    pivot = r
                    break
            if pivot is None:
                continue
            rows[rank], rows[pivot] = rows[pivot], rows[rank]
            pv = rows[rank][col]
            rows[rank] = [x / pv for x in rows[rank]]
            for r in range(m):
                if r != rank and abs(rows[r][col]) > 1e-9:
                    f = rows[r][col]
                    rows[r] = [rows[r][j] - f * rows[rank][j] for j in range(width)]
            rank += 1
        return rank
    base_rank = rank_of(basis)
    for v in basis:
        av = [sum(A[i][j] * v[j] for j in range(n)) for i in range(n)]
        if rank_of(list(basis) + [av]) > base_rank:
            return False
    return True
`,
                hint: t`For each basis vector v, compute Av and check whether adding Av to the basis list increases the rank; if it does, Av is outside the subspace.`,
                checks: [
                    t`solve([[2, 0], [0, 3]], [[1, 0]]) returns True.`,
                    t`solve([[1, 1], [0, 2]], [[1, 0]]) returns True, while basis [[0, 1]] returns False.`,
                    t`solve([[0, -1], [1, 0]], [[1, 0]]) returns False because $(0,1)$ is not a multiple of $(1,0)$.`,
                ],
            },
        ],
    },
    "C3": {
        bridge: {
            intro: t`This checkpoint combines the five lessons of the module. You will compute bases, kernels, images and dimensions, analyse affine and direct-sum decompositions, and apply the same bookkeeping to linear layers. The one new ingredient is composition: when maps are chained, dimensions propagate according to rank–nullity and the intersection of the first image with the second kernel.`,
            assumes: [
                t`You can test subspaces and compute spans, bases and dimensions.`,
                t`You can compute kernels, images, rank and nullity of explicit linear maps.`,
                t`You can represent affine maps with homogeneous matrices and recognise direct sums and projections.`,
                t`You can multiply matrices and read the dimensions of a linear map from its input and output spaces.`,
            ],
            glossary: [
                { term: "Composition", meaning: t`For maps $S:U\to V$ and $T:V\to W$, the map $TS:U\to W$ defined by $(TS)(u)=T(S(u))$.` },
                { term: "Rank", meaning: t`The dimension of the image of a linear map.` },
                { term: "Nullity", meaning: t`The dimension of the kernel of a linear map.` },
                { term: "Direct sum decomposition", meaning: t`A splitting $V=U\oplus W$ of the space into complementary subspaces.` },
                { term: "Linear layer", meaning: t`An affine map $x\mapsto Wx+b$ between coordinate spaces, with weight matrix $W$ and bias $b$.` },
            ],
            check: {
                question: t`Let $T:\mathbb{R}^3\to\mathbb{R}^2$ have rank $2$. What is its nullity? Is $T$ injective? Is it surjective?`,
                answer: t`Rank–nullity gives $3=\operatorname{nullity}T+2$, so $\operatorname{nullity}T=1$. The kernel is nonzero, so $T$ is not injective. Since $\operatorname{rank}T=2=\dim\mathbb{R}^2$, the image is all of $\mathbb{R}^2$, so $T$ is surjective.`,
            },
        },
        deepDive: [
            {
                heading: "Composition restricts a map to an image",
                paragraphs: [
                    t`For $S:U\to V$ and $T:V\to W$, the image of the composition is $\operatorname{im}(TS)=T(\operatorname{im}S)$, and the kernel is $\ker(TS)=\{u\in U:S(u)\in\ker T\}$. The key computation applies rank–nullity to the restriction of $T$ to the subspace $\operatorname{im}S$. Its kernel is $\operatorname{im}S\cap\ker T$, because a vector in $\operatorname{im}S$ is killed by $T$ exactly when it lies in $\ker T$; its image is $\operatorname{im}(TS)$. Hence $\operatorname{rank}(TS)=\operatorname{rank}S-\dim(\operatorname{im}S\cap\ker T)$. Equivalently $\operatorname{nullity}(TS)=\operatorname{nullity}S+\dim(\operatorname{im}S\cap\ker T)$, and taking the intersection to be zero shows how the kernels and images of $S$ and $T$ fit together.`,
                    t`Two immediate bounds follow: $\operatorname{rank}(TS)\le\operatorname{rank}S$ and $\operatorname{rank}(TS)\le\operatorname{rank}T$, since an image can only shrink when passed through another map. Also $\ker S\subseteq\ker(TS)$ and $\operatorname{im}(TS)\subseteq\operatorname{im}T$. When $S$ is surjective, $\operatorname{im}S=V$ and the intersection formula reduces to $\operatorname{rank}(TS)=\operatorname{rank}T$; when $T$ is injective, $\ker T=\{0\}$, so $\operatorname{rank}(TS)=\operatorname{rank}S$. Checking these bounds is a quick way to catch dimension errors in a computation.`,
                ],
            },
            {
                heading: "Shape and parameter bookkeeping for linear layers",
                paragraphs: [
                    t`A linear layer with weight matrix $W\in\mathbb{R}^{m\times n}$ maps input coordinates in $\mathbb{R}^n$ to output coordinates in $\mathbb{R}^m$. Its rank $r$ is at most $\min(m,n)$; its kernel has dimension $n-r$ and its image dimension $r$. The layer is injective exactly when $r=n$, which requires $m\ge n$; it is surjective exactly when $r=m$, which requires $n\ge m$; and it is invertible exactly when $m=n=r$. Adding a bias $b\in\mathbb{R}^m$ makes the map affine without changing its linear part, kernel, image or rank. The layer has $mn$ weight parameters and $m$ bias parameters, while the batch dimension is processed independently and is not a feature dimension of the layer.`,
                    t`Composing two linear layers with weights $W_1\in\mathbb{R}^{k\times n}$ and $W_2\in\mathbb{R}^{m\times k}$ gives a linear map with weight $W_2W_1$ and rank determined by the restriction formula with $S$ represented by $W_1$ and $T$ by $W_2$. If the intermediate width $k$ is smaller than both $m$ and $n$, the composition cannot be injective or surjective regardless of the individual weights, because its rank is at most $k$. If the intermediate layer expands the dimension, the composition still loses the directions in $\ker W_1$ and any directions in $\operatorname{im}W_1\cap\ker W_2$; tracking those two subspaces explains bottlenecks more precisely than counting parameters alone.`,
                ],
            },
        ],
        exampleVariants: {
            "Rank–nullity under composition": [
                {
                    title: "Composition with a trivial intersection",
                    prompt: t`Let $S:\mathbb{R}^5\to\mathbb{R}^4$ have rank $3$ and let $T:\mathbb{R}^4\to\mathbb{R}^4$ have kernel of dimension $1$. If $\operatorname{im}S\cap\ker T=\{0\}$, what is $\operatorname{rank}(TS)$?`,
                    hint: t`Use $\operatorname{rank}(TS)=\operatorname{rank}S-\dim(\operatorname{im}S\cap\ker T)$.`,
                    steps: [
                        t`The image of $S$ has dimension $3$, and the intersection with $\ker T$ is assumed to be $\{0\}$, of dimension $0$.`,
                        t`Therefore $\operatorname{rank}(TS)=3-0=3$.`,
                        t`This is consistent with the bounds: $\operatorname{rank}T=4-1=3$ and $\operatorname{rank}S=3$, so both upper bounds allow rank $3$.`,
                    ],
                    result: t`$\operatorname{rank}(TS)=3$.`,
                },
                {
                    title: "Composition with a forced intersection",
                    prompt: t`Let $S:\mathbb{R}^4\to\mathbb{R}^4$ have rank $3$ and let $T:\mathbb{R}^4\to\mathbb{R}^2$ have nullity $2$. What are the possible values of $\operatorname{rank}(TS)$?`,
                    hint: t`Both $\operatorname{im}S$ and $\ker T$ are subspaces of $\mathbb{R}^4$ of dimensions $3$ and $2$; bound their intersection from below, then use the rank formula.`,
                    steps: [
                        t`Inside the four-dimensional space $\mathbb{R}^4$, the subspaces $\operatorname{im}S$ (dimension $3$) and $\ker T$ (dimension $2$) satisfy $\dim(\operatorname{im}S\cap\ker T)\ge3+2-4=1$.`,
                        t`The intersection is contained in $\ker T$, so its dimension is either $1$ or $2$.`,
                        t`The composition formula gives $\operatorname{rank}(TS)=3-\dim(\operatorname{im}S\cap\ker T)$, which is $2$ when the intersection has dimension $1$ and $1$ when it has dimension $2$.`,
                        t`Both values are compatible with the upper bound $\operatorname{rank}T=4-2=2$, and each occurs for suitable choices of $S$ and $T$.`,
                    ],
                    result: t`$\operatorname{rank}(TS)\in\{1,2\}$, with maximum $2$.`,
                },
                {
                    title: "Composition where the first map is surjective",
                    prompt: t`Let $S:\mathbb{R}^4\to\mathbb{R}^3$ have rank $3$ and let $T:\mathbb{R}^3\to\mathbb{R}^2$ have kernel of dimension $1$. Determine $\operatorname{rank}(TS)$ and whether $TS$ is surjective.`,
                    hint: t`Rank $3$ into $\mathbb{R}^3$ means $S$ is surjective, so $\operatorname{im}S=\mathbb{R}^3$.`,
                    steps: [
                        t`Since $\dim\operatorname{im}S=3=\dim\mathbb{R}^3$, we have $\operatorname{im}S=\mathbb{R}^3$.`,
                        t`Then $\operatorname{im}S\cap\ker T=\mathbb{R}^3\cap\ker T=\ker T$, whose dimension is $1$.`,
                        t`The formula gives $\operatorname{rank}(TS)=\operatorname{rank}S-1=3-1=2$.`,
                        t`By rank–nullity for $T$, $\operatorname{rank}T=3-1=2$, so $TS$ reaches all of $\mathbb{R}^2$ and is surjective.`,
                    ],
                    result: t`$\operatorname{rank}(TS)=2$, and $TS$ is surjective.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Proof: dimension of a quotient space",
                prompt: t`For a finite-dimensional vector space $V$ and a subspace $U\subseteq V$, prove that $\dim(V/U)=\dim V-\dim U$.`,
                hint: t`Apply rank–nullity to the quotient map $q(v)=v+U$.`,
                steps: [
                    t`Define $q:V\to V/U$ by $q(v)=v+U$. It is linear because $q(u+v)=(u+v)+U=(u+U)+(v+U)$ and $q(cu)=c(u+U)$, and it is surjective because every coset has the form $v+U=q(v)$.`,
                    t`Its kernel is $\{v\in V:v+U=U\}=\{v\in V:v\in U\}=U$, using the criterion that two cosets coincide exactly when their difference lies in $U$.`,
                    t`Rank–nullity for $q$ states $\dim V=\dim\ker q+\dim\operatorname{im}q=\dim U+\dim(V/U)$.`,
                    t`Rearranging gives $\dim(V/U)=\dim V-\dim U$.`,
                ],
                result: t`$\dim(V/U)=\dim V-\dim U$.`,
            },
            {
                title: "Proof: rank of a composition",
                prompt: t`For finite-dimensional spaces and linear maps $S:U\to V$ and $T:V\to W$, prove that $\operatorname{rank}(TS)=\operatorname{rank}S-\dim(\operatorname{im}S\cap\ker T)$.`,
                hint: t`Restrict $T$ to the subspace $\operatorname{im}S$ and apply rank–nullity to that restriction.`,
                steps: [
                    t`Consider the restriction $T|_{\operatorname{im}S}:\operatorname{im}S\to W$. Its kernel consists of vectors $y\in\operatorname{im}S$ with $T(y)=0$, which is exactly $\operatorname{im}S\cap\ker T$.`,
                    t`Its image is $\{T(S(u)):u\in U\}=\operatorname{im}(TS)$, because every element of $\operatorname{im}S$ is $S(u)$ for some $u$.`,
                    t`Rank–nullity applied to $T|_{\operatorname{im}S}$ gives $\dim(\operatorname{im}S)=\dim(\operatorname{im}S\cap\ker T)+\operatorname{rank}(TS)$.`,
                    t`Since $\dim(\operatorname{im}S)=\operatorname{rank}S$, rearranging yields the claimed identity.`,
                ],
                result: t`$\operatorname{rank}(TS)=\operatorname{rank}S-\dim(\operatorname{im}S\cap\ker T)$.`,
            },
            {
                title: "Proof: a projection splits the space",
                prompt: t`Let $P:V\to V$ be linear with $P^2=P$. Prove that $V=\operatorname{im}P\oplus\ker P$.`,
                hint: t`Write each $v$ as $Pv+(v-Pv)$ and prove the two summands lie in the right subspaces; then check the intersection.`,
                steps: [
                    t`For any $v\in V$, set $u=Pv$ and $w=v-Pv$. Then $u\in\operatorname{im}P$ by definition, and $P(w)=Pv-P^2v=Pv-Pv=0$, so $w\in\ker P$; thus $v=u+w$ and $V=\operatorname{im}P+\ker P$.`,
                    t`Suppose $x\in\operatorname{im}P\cap\ker P$. Since $x\in\operatorname{im}P$, write $x=Py$ for some $y$; since $x\in\ker P$, $Px=0$.`,
                    t`Then $x=Py=P^2y=P(Py)=Px=0$, so the intersection is $\{0\}$.`,
                    t`A sum with trivial intersection is direct, hence $V=\operatorname{im}P\oplus\ker P$, and $P$ is the projection onto $\operatorname{im}P$ along $\ker P$.`,
                ],
                result: t`$V=\operatorname{im}P\oplus\ker P$.`,
            },
        ],
        pitfalls: [
            t`For a composition $TS$, the rank is at most both $\operatorname{rank}T$ and $\operatorname{rank}S$; a result exceeding either bound signals an arithmetic or conceptual error.`,
            t`Biases do not change the kernel, image or rank of a layer's linear part; also do not count the homogeneous coordinate as a feature or its row in the parameter total unless it is explicitly part of the model.`,
            t`Dimension identities require finite-dimensional spaces and require the subspaces being intersected to lie in the same ambient space; verify that $\operatorname{im}S$ and $\ker T$ share a common space before intersecting them.`,
        ],
        coding: [
            {
                title: "Coding lab: Linear layer forward pass and parameter count",
                prompt: t`Implement solve(W, b, X) where W is an $m\times n$ matrix given as rows, b is a length-$m$ vector, and X is a list of length-$n$ input vectors (a batch). Return the pair (params, Y), where params is the integer $mn+m$ and Y is the list of output vectors $Wx+b$ for each $x$ in X, with entries rounded to 6 decimals. If X is empty, Y is [].`,
                language: "python",
                starter: t`def solve(W, b, X):
    # Return (parameter_count, list_of_output_vectors)
    pass
`,
                solution: t`def solve(W, b, X):
    m = len(W)
    n = len(W[0]) if m else 0
    params = m * n + m
    Y = []
    for x in X:
        out = []
        for i in range(m):
            val = sum(W[i][j] * x[j] for j in range(n)) + b[i]
            out.append(round(val, 6))
        Y.append(out)
    return (params, Y)
`,
                hint: t`Count $m\cdot n$ weights plus $m$ biases; for each input vector take each row dot product, add the matching bias, and round.`,
                checks: [
                    t`solve([[1, 2], [3, 4]], [1, 1], [[1, 0], [0, 1]]) returns (6, [[2.0, 4.0], [3.0, 5.0]]).`,
                    t`solve([[2, 0, -1]], [0.5], [[1, 2, 3]]) returns (4, [[0.5]]).`,
                    t`solve([[1]], [0], []) returns (2, []).`,
                ],
            },
            {
                title: "Coding lab: Composition rank and nullity",
                prompt: t`Implement solve(A, B) where A is an $m\times k$ matrix and B is a $k\times n$ matrix, representing the composition $x\mapsto A(Bx)$. Return the tuple (rank_B, nullity_B, rank_A, rank_AB, nullity_AB) of integers, using Gaussian rank with tolerance 1e-9 for each rank.`,
                language: "python",
                starter: t`def solve(A, B):
    # Return (rank_B, nullity_B, rank_A, rank_AB, nullity_AB)
    pass
`,
                solution: t`def solve(A, B):
    def rank_of(M):
        rows = [[float(x) for x in row] for row in M]
        if not rows:
            return 0
        m = len(rows)
        n = len(rows[0])
        rank = 0
        for col in range(n):
            pivot = None
            for r in range(rank, m):
                if abs(rows[r][col]) > 1e-9:
                    pivot = r
                    break
            if pivot is None:
                continue
            rows[rank], rows[pivot] = rows[pivot], rows[rank]
            pv = rows[rank][col]
            rows[rank] = [x / pv for x in rows[rank]]
            for r in range(m):
                if r != rank and abs(rows[r][col]) > 1e-9:
                    f = rows[r][col]
                    rows[r] = [rows[r][j] - f * rows[rank][j] for j in range(n)]
            rank += 1
        return rank
    m = len(A)
    k = len(B)
    n = len(B[0]) if k else 0
    AB = [[sum(A[i][t] * B[t][j] for t in range(k)) for j in range(n)] for i in range(m)]
    rB = rank_of(B)
    rA = rank_of(A)
    rAB = rank_of(AB)
    return (rB, n - rB, rA, rAB, n - rAB)
`,
                hint: t`Write a rank helper, form the matrix product AB by summing over the shared dimension k, then compute nullities as column count minus rank.`,
                checks: [
                    t`solve([[1, 0], [0, 1], [0, 0]], [[1, 0], [0, 0]]) returns (1, 1, 2, 1, 1).`,
                    t`solve([[1, 0], [0, 1]], [[1, 1], [1, 1]]) returns (1, 1, 2, 1, 1).`,
                    t`solve([[0, 0], [0, 0]], [[1, 0], [0, 1]]) returns (2, 0, 0, 0, 2).`,
                ],
            },
            {
                title: "Coding lab: Projection decomposition report",
                prompt: t`Implement solve(P) where P is an $n\times n$ matrix given as rows. If P is idempotent ($P^2=P$ within 1e-9), return the tuple (rank, nullity) as integers, computed from a Gaussian rank; otherwise return None.`,
                language: "python",
                starter: t`def solve(P):
    # Return (rank, nullity) if P is idempotent, else None
    pass
`,
                solution: t`def solve(P):
    def rank_of(M):
        rows = [[float(x) for x in row] for row in M]
        if not rows:
            return 0
        m = len(rows)
        n = len(rows[0])
        rank = 0
        for col in range(n):
            pivot = None
            for r in range(rank, m):
                if abs(rows[r][col]) > 1e-9:
                    pivot = r
                    break
            if pivot is None:
                continue
            rows[rank], rows[pivot] = rows[pivot], rows[rank]
            pv = rows[rank][col]
            rows[rank] = [x / pv for x in rows[rank]]
            for r in range(m):
                if r != rank and abs(rows[r][col]) > 1e-9:
                    f = rows[r][col]
                    rows[r] = [rows[r][j] - f * rows[rank][j] for j in range(n)]
            rank += 1
        return rank
    n = len(P)
    if n == 0:
        return (0, 0)
    for i in range(n):
        for j in range(n):
            val = sum(P[i][t] * P[t][j] for t in range(n))
            if abs(val - P[i][j]) > 1e-9:
                return None
    r = rank_of(P)
    return (r, n - r)
`,
                hint: t`First verify each entry of $P^2$ matches P; if so compute rank by elimination and return rank with $n-\text{rank}$.`,
                checks: [
                    t`solve([[1, 0], [0, 0]]) returns (1, 1).`,
                    t`solve([[1, 0], [0, 1]]) returns (2, 0).`,
                    t`solve([[1, 1], [0, 1]]) returns None.`,
                ],
            },
            {
                title: "Coding lab: Intersection dimension of subspaces",
                prompt: t`Implement solve(basis_U, basis_W, n) where basis_U and basis_W are lists of vectors of length $n$ spanning subspaces $U$ and $W$ (the lists need not be independent). Return the integer $\dim(U\cap W)=\operatorname{rank}(U)+\operatorname{rank}(W)-\operatorname{rank}(U+W)$ using Gaussian rank with tolerance 1e-9.`,
                language: "python",
                starter: t`def solve(basis_U, basis_W, n):
    # Return the dimension of the intersection of the two spans
    pass
`,
                solution: t`def solve(basis_U, basis_W, n):
    def rank_of(rows):
        rows = [[float(x) for x in row] for row in rows]
        if not rows:
            return 0
        m = len(rows)
        width = len(rows[0])
        rank = 0
        for col in range(width):
            pivot = None
            for r in range(rank, m):
                if abs(rows[r][col]) > 1e-9:
                    pivot = r
                    break
            if pivot is None:
                continue
            rows[rank], rows[pivot] = rows[pivot], rows[rank]
            pv = rows[rank][col]
            rows[rank] = [x / pv for x in rows[rank]]
            for r in range(m):
                if r != rank and abs(rows[r][col]) > 1e-9:
                    f = rows[r][col]
                    rows[r] = [rows[r][j] - f * rows[rank][j] for j in range(width)]
            rank += 1
        return rank
    rU = rank_of(basis_U)
    rW = rank_of(basis_W)
    rAll = rank_of(list(basis_U) + list(basis_W))
    return rU + rW - rAll
`,
                hint: t`Take the ranks of each list and of their concatenation, then apply $\dim(U\cap W)=\dim U+\dim W-\dim(U+W)$.`,
                checks: [
                    t`solve([[1, 0]], [[0, 1]], 2) returns 0.`,
                    t`solve([[1, 0], [0, 1]], [[1, 1]], 2) returns 1.`,
                    t`solve([[1, 0, 1], [0, 1, 0]], [[1, 0, 1]], 3) returns 1.`,
                ],
            },
        ],
    },
};
