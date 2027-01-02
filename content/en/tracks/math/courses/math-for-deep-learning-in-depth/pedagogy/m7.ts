import type { LessonPedagogy } from "@/lib/course/pedagogy";

const t = String.raw;

export const m7Pedagogy: Record<string, LessonPedagogy> = {
    "L7.1": {
        bridge: {
            intro: t`A quadratic form is a homogeneous quadratic polynomial $x^TAx$ in a vector $x$, and its sign behavior is governed by the symmetric part of $A$. This lesson separates that symmetric part from the part that drops out, classifies forms as positive definite, semidefinite, indefinite or negative definite using inertia and eigenvalues, tests positive definiteness with Sylvester's leading-minor criterion, and computes the Cholesky factorization $A=LL^T$ whenever $A$ is positive definite. These facts are the algebraic backbone of convexity, Gram matrices and covariance matrices.`,
            assumes: [
                t`You can expand $x^TAx$ in two variables and complete a square.`,
                t`You can find the eigenvalues and orthonormal eigenvectors of a symmetric $2\times2$ matrix.`,
                t`You can compute determinants, leading principal minors and products of $2\times2$ matrices.`,
                t`You know that a symmetric matrix is positive definite exactly when all of its eigenvalues are positive.`,
            ],
            glossary: [
                { term: "Quadratic form", meaning: t`The scalar function $q(x)=x^TAx$ attached to a square matrix $A$.` },
                { term: "Symmetric part", meaning: t`The matrix $\frac12(A+A^T)$; the skew part contributes nothing to $x^TAx$.` },
                { term: "Positive definite", meaning: t`A symmetric matrix satisfying $x^TAx>0$ for every nonzero vector $x$.` },
                { term: "Inertia", meaning: t`The triple of counts of positive, zero and negative eigenvalues, unchanged by invertible congruences $A\mapsto C^TAC$.` },
                { term: "Cholesky factor", meaning: t`A lower triangular matrix $L$ with positive diagonal entries such that $A=LL^T$.` },
            ],
            check: {
                question: t`For $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, classify $A$, and compute its Cholesky factor $L$ and verify $LL^T=A$.`,
                answer: t`The leading principal minors are $2>0$ and $4-1=3>0$, so $A$ is positive definite (its eigenvalues are $3$ and $1$). For $L=\begin{pmatrix}l_{11}&0\\l_{21}&l_{22}\end{pmatrix}$, $l_{11}=\sqrt2$, $l_{21}=1/\sqrt2$, and $l_{22}=\sqrt{2-\frac12}=\sqrt{\frac32}$. Hence $LL^T=\begin{pmatrix}2&1\\1&\frac12+\frac32\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}=A$.`,
            },
        },
        deepDive: [
            {
                heading: "Symmetrizing the form and reading inertia",
                paragraphs: [
                    t`Since $x^TAx$ is a scalar, it equals its transpose $x^TA^Tx$. Averaging gives $x^TAx=x^T\frac12(A+A^T)x$, so the skew-symmetric part never changes a quadratic form. Once $A$ is symmetric, orthogonally diagonalizing $A=Q\Lambda Q^T$ and writing $y=Q^Tx$ turns the form into $\sum_i\lambda_iy_i^2$. The numbers of positive, zero and negative eigenvalues are therefore exactly the numbers of positive, zero and negative directions of the form. Sylvester's law of inertia says this triple is unchanged under every invertible congruence $A\mapsto C^TAC$; the eigenvalues themselves may change, but their signs cannot.`,
                    t`For a symmetric matrix, positive definiteness is equivalent to all eigenvalues being positive, and Sylvester's criterion detects this without computing eigenvalues: all leading principal minors must be positive. For $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$ this means $a>0$ and $ad-b^2>0$, which implies $d>0$. Testing only the determinant is unsafe because a negative definite matrix also has positive determinant, and testing a non-leading minor is the wrong criterion. Semidefinite matrices have nonnegative eigenvalues and some zero direction; indefinite matrices have both positive and negative eigenvalues, so their level sets are not bounded ellipsoids.`,
                ],
            },
            {
                heading: "Cholesky factorization as exact completion of squares",
                paragraphs: [
                    t`A positive definite matrix has a unique Cholesky factorization $A=LL^T$ with $L$ lower triangular and positive diagonal. In two dimensions, writing $L=\begin{pmatrix}l_{11}&0\\l_{21}&l_{22}\end{pmatrix}$ and matching entries gives $l_{11}=\sqrt{a}$, $l_{21}=b/l_{11}$ and $l_{22}=\sqrt{d-l_{21}^2}$. The radicand equals $\det(A)/a>0$, so it is positive precisely because both leading minors are positive. The factorization is literally a completion of squares: $x^TAx=\|L^Tx\|_2^2=l_{11}^2x_1^2+(l_{21}x_1+l_{22}x_2)^2$.`,
                    t`In general dimension the columns of $L$ are computed in order, dividing by the already computed positive diagonal entry and taking a positive square root of the remaining Schur complement. A zero or negative pivot means the matrix is not positive definite, so Cholesky serves as a fast numerical definiteness test. The factor is unique once the diagonal entries are required to be positive; allowing negative diagonal entries would only flip signs of columns. Cholesky is widely used to solve positive definite systems in a stable way and to generate samples from Gaussian distributions with a prescribed covariance.`,
                ],
            },
        ],
        exampleVariants: {
            "Definiteness and Cholesky factorization of a 2 × 2 matrix": [
                {
                    title: "A positive definite matrix with integer Cholesky factor",
                    prompt: t`Classify $A=\begin{pmatrix}4&1\\1&3\end{pmatrix}$ using leading principal minors and eigenvalues, then compute its Cholesky factor $L$ and verify $LL^T=A$.`,
                    hint: t`Check $4>0$ and $12-1=11>0$; the eigenvalues follow from trace $7$ and determinant $11$.`,
                    steps: [
                        t`The leading principal minors are $4>0$ and $\det(A)=12-1=11>0$, so $A$ is positive definite.`,
                        t`The characteristic polynomial is $\lambda^2-7\lambda+11$, whose roots $\frac{7\pm\sqrt5}{2}$ are both positive.`,
                        t`Set $l_{11}=\sqrt4=2$, $l_{21}=1/2$, and $l_{22}=\sqrt{3-\frac14}=\frac{\sqrt{11}}{2}$. Thus $L=\begin{pmatrix}2&0\\\frac12&\frac{\sqrt{11}}{2}\end{pmatrix}$.`,
                        t`Multiplying gives $LL^T=\begin{pmatrix}4&1\\1&\frac14+\frac{11}{4}\end{pmatrix}=\begin{pmatrix}4&1\\1&3\end{pmatrix}=A$.`,
                    ],
                    result: t`$A$ is positive definite with eigenvalues $\frac{7\pm\sqrt5}{2}$ and $L=\begin{pmatrix}2&0\\\frac12&\frac{\sqrt{11}}{2}\end{pmatrix}$.`,
                },
                {
                    title: "An indefinite matrix beside a positive definite one",
                    prompt: t`Classify $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ and $B=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$, and compute the Cholesky factor of the positive definite one.`,
                    hint: t`For $A$ the second leading minor is $1-4=-3$; for $B$ use trace $4$ and determinant $3$.`,
                    steps: [
                        t`For $A$, the leading minors are $1>0$ and $1-4=-3<0$, so $A$ is indefinite; indeed its eigenvalues are $3$ and $-1$.`,
                        t`For $B$, the leading minors are $2>0$ and $4-1=3>0$, so $B$ is positive definite, with eigenvalues $3$ and $1$.`,
                        t`Cholesky for $B$ gives $l_{11}=\sqrt2$, $l_{21}=-1/\sqrt2$, and $l_{22}=\sqrt{2-\frac12}=\sqrt{\frac32}$.`,
                        t`Therefore $L=\begin{pmatrix}\sqrt2&0\\-\frac{1}{\sqrt2}&\sqrt{\frac32}\end{pmatrix}$ and $LL^T=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}=B$.`,
                    ],
                    result: t`$A$ is indefinite with eigenvalues $3,-1$; $B$ is positive definite with $L=\begin{pmatrix}\sqrt2&0\\-\frac{1}{\sqrt2}&\sqrt{\frac32}\end{pmatrix}$.`,
                },
                {
                    title: "A semidefinite form and a positive definite neighbor",
                    prompt: t`Classify $A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ and $B=\begin{pmatrix}5&2\\2&2\end{pmatrix}$, explain why $A$ has no Cholesky factor with positive diagonal, and compute the Cholesky factor of $B$.`,
                    hint: t`$A$ has eigenvalues $2$ and $0$; for $B$ check $5>0$ and determinant $6$.`,
                    steps: [
                        t`$A$ has eigenvalues $2$ and $0$ (trace $2$, determinant $0$), so it is positive semidefinite rather than positive definite.`,
                        t`A Cholesky factor with positive diagonal would force $x^TAx=\|L^Tx\|_2^2>0$ for all nonzero $x$, so no such factor exists for $A$.`,
                        t`For $B$, the leading minors are $5>0$ and $10-4=6>0$, so $B$ is positive definite with eigenvalues $\frac{7\pm5}{2}=6,1$.`,
                        t`Its factor has $l_{11}=\sqrt5$, $l_{21}=2/\sqrt5$, $l_{22}=\sqrt{2-\frac45}=\sqrt{\frac65}$, and indeed $LL^T=B$.`,
                    ],
                    result: t`$A$ is positive semidefinite and admits no positive-diagonal Cholesky factor; $B$ is positive definite with $L=\begin{pmatrix}\sqrt5&0\\\frac{2}{\sqrt5}&\sqrt{\frac65}\end{pmatrix}$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Cholesky factorization of a matrix with factor rows (3, 1)",
                prompt: t`Verify that $A=\begin{pmatrix}9&3\\3&2\end{pmatrix}$ is positive definite using leading principal minors, compute its Cholesky factor $L$, and verify $LL^T=A$.`,
                hint: t`The leading minors are $9$ and $18-9=9$; take $l_{11}=3$ and $l_{21}=3/3=1$.`,
                steps: [
                    t`The first leading principal minor is $9>0$ and the determinant is $18-9=9>0$, so $A$ is positive definite by Sylvester's criterion.`,
                    t`Set $l_{11}=\sqrt9=3$ and $l_{21}=3/3=1$; then $l_{22}=\sqrt{2-1^2}=1$.`,
                    t`Thus $L=\begin{pmatrix}3&0\\1&1\end{pmatrix}$, and $LL^T=\begin{pmatrix}9&3\\3&1+1\end{pmatrix}=\begin{pmatrix}9&3\\3&2\end{pmatrix}=A$.`,
                    t`The eigenvalues of $A$ satisfy $\lambda^2-11\lambda+9=0$, namely $\frac{11\pm\sqrt{85}}{2}$, both positive as expected.`,
                ],
                result: t`$A$ is positive definite and $L=\begin{pmatrix}3&0\\1&1\end{pmatrix}$ satisfies $LL^T=A$.`,
            },
            {
                title: "Cholesky factorization of a matrix with factor rows (2, 1)",
                prompt: t`Verify that $A=\begin{pmatrix}4&2\\2&5\end{pmatrix}$ is positive definite using leading principal minors, compute its Cholesky factor $L$, and verify $LL^T=A$.`,
                hint: t`The leading minors are $4$ and $20-4=16$; the Cholesky entries are $l_{11}=2$, $l_{21}=1$, $l_{22}=2$.`,
                steps: [
                    t`The leading principal minors are $4>0$ and $\det(A)=20-4=16>0$, so $A$ is positive definite.`,
                    t`Compute $l_{11}=\sqrt4=2$ and $l_{21}=2/2=1$.`,
                    t`The remaining entry is $l_{22}=\sqrt{5-1^2}=2$, so $L=\begin{pmatrix}2&0\\1&2\end{pmatrix}$.`,
                    t`Verification: $LL^T=\begin{pmatrix}4&2\\2&1+4\end{pmatrix}=\begin{pmatrix}4&2\\2&5\end{pmatrix}=A$; the eigenvalues $\frac{9\pm\sqrt{17}}{2}$ are positive.`,
                ],
                result: t`$A$ is positive definite and $L=\begin{pmatrix}2&0\\1&2\end{pmatrix}$ satisfies $LL^T=A$.`,
            },
            {
                title: "Cholesky factorization of a matrix with factor rows (4, 1)",
                prompt: t`Verify that $A=\begin{pmatrix}16&4\\4&2\end{pmatrix}$ is positive definite using leading principal minors, compute its Cholesky factor $L$, and verify $LL^T=A$.`,
                hint: t`Check $16>0$ and $32-16=16>0$; then $l_{11}=4$, $l_{21}=1$, $l_{22}=1$.`,
                steps: [
                    t`The leading principal minors are $16>0$ and $\det(A)=32-16=16>0$, so $A$ is positive definite.`,
                    t`Take $l_{11}=\sqrt{16}=4$ and $l_{21}=4/4=1$.`,
                    t`Then $l_{22}=\sqrt{2-1^2}=1$, giving $L=\begin{pmatrix}4&0\\1&1\end{pmatrix}$.`,
                    t`Multiplying yields $LL^T=\begin{pmatrix}16&4\\4&1+1\end{pmatrix}=\begin{pmatrix}16&4\\4&2\end{pmatrix}=A$; the eigenvalues $9\pm\sqrt{65}$ are positive.`,
                ],
                result: t`$A$ is positive definite and $L=\begin{pmatrix}4&0\\1&1\end{pmatrix}$ satisfies $LL^T=A$.`,
            },
        ],
        pitfalls: [
            t`Reading definiteness from the matrix $A$ when $A$ is not symmetric: replace $A$ by its symmetric part $\frac12(A+A^T)$ first, since the skew part does not affect $x^TAx$.`,
            t`Using only $\det(A)>0$ as a positive-definiteness test: a negative definite matrix such as $-I$ also has positive determinant, so check all leading principal minors in order or all eigenvalue signs.`,
            t`Trying to compute a Cholesky factor for a semidefinite or indefinite matrix: a positive diagonal in $L$ forces $x^TAx=\|L^Tx\|^2>0$ for every nonzero $x$, so the factorization exists only for positive definite matrices.`,
        ],
        coding: [
            {
                title: "Coding lab: Quadratic form in two variables",
                prompt: t`Implement solve(a, b, c, d, x1, x2) returning the value of $x^TAx$ for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ and $x=(x_1,x_2)^T$, rounded to 6 decimals. Use the expansion $ax_1^2+(b+c)x_1x_2+dx_2^2$.`,
                language: "python",
                starter: t`def solve(a, b, c, d, x1, x2):
    # Return x^T A x rounded to 6 decimals
    pass
`,
                solution: t`def solve(a, b, c, d, x1, x2):
    value = a * x1 * x1 + (b + c) * x1 * x2 + d * x2 * x2
    return round(value, 6)
`,
                hint: t`Combine the two cross terms $b x_1x_2$ and $c x_2x_1$ into $(b+c)x_1x_2$ before rounding.`,
                checks: [
                    t`Returns a float rounded to 6 decimals.`,
                    t`Uses $(b+c)x_1x_2$ for the cross term.`,
                    t`solve(2, 1, 1, 2, 1, 0) returns 2.0 and solve(1, 2, 0, 1, 1, 1) returns 4.0.`,
                ],
            },
            {
                title: "Coding lab: Sylvester criterion for a symmetric 2x2 matrix",
                prompt: t`Implement solve(a, b, d) for the symmetric matrix $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$. Return True exactly when $A$ is positive definite, using the leading principal minors with tolerance $10^{-9}$: return True iff $a>10^{-9}$ and $ad-b^2>10^{-9}$.`,
                language: "python",
                starter: t`def solve(a, b, d):
    # Return True iff A is positive definite
    pass
`,
                solution: t`def solve(a, b, d):
    tol = 1e-9
    return a > tol and (a * d - b * b) > tol
`,
                hint: t`Sylvester's criterion in two dimensions needs both the first leading minor $a$ and the determinant $ad-b^2$ strictly positive.`,
                checks: [
                    t`Returns a bool.`,
                    t`Uses the leading principal minors $a$ and $ad-b^2$ with tolerance 1e-9.`,
                    t`solve(2, 1, 2) returns True, solve(1, 2, 1) returns False, and solve(2, 2, 2) returns False.`,
                ],
            },
            {
                title: "Coding lab: Cholesky factor of a symmetric 2x2 matrix",
                prompt: t`Implement solve(a, b, d) for the symmetric matrix $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$. If $A$ is not positive definite (using $a>10^{-9}$ and $ad-b^2>10^{-9}$), return None. Otherwise return the Cholesky factor as the nested tuple $((l_{11},0.0),(l_{21},l_{22}))$, where $l_{11}=\sqrt a$, $l_{21}=b/l_{11}$, $l_{22}=\sqrt{d-l_{21}^2}$, each rounded to 6 decimals.`,
                language: "python",
                starter: t`import math

def solve(a, b, d):
    # Return ((l11, 0.0), (l21, l22)) rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(a, b, d):
    tol = 1e-9
    if not (a > tol and (a * d - b * b) > tol):
        return None
    l11 = math.sqrt(a)
    l21 = b / l11
    radicand = d - l21 * l21
    l22 = math.sqrt(max(0.0, radicand))
    return ((round(l11, 6), 0.0), (round(l21, 6), round(l22, 6)))
`,
                hint: t`Validate positive definiteness first, then compute $l_{11}$ and $l_{21}$ before the final square root; clamp tiny negative rounding noise to zero.`,
                checks: [
                    t`Returns None exactly for matrices that fail the Sylvester test.`,
                    t`Returns a lower-triangular nested tuple with a zero upper-right entry and 6-decimal rounding.`,
                    t`solve(4, 2, 3) returns ((2.0, 0.0), (1.0, 1.414214)) and solve(1, 1, 1) returns None.`,
                ],
            },
            {
                title: "Coding lab: Inertia of a symmetric 2x2 matrix",
                prompt: t`Implement solve(a, b, d) for the symmetric matrix $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$. Compute its two eigenvalues using $\frac{a+d\pm\sqrt{(a-d)^2+4b^2}}{2}$ and return the inertia tuple $(n_+,n_0,n_-)$, the counts of eigenvalues that are $>10^{-9}$, in $[-10^{-9},10^{-9}]$, and $<-10^{-9}$ respectively.`,
                language: "python",
                starter: t`import math

def solve(a, b, d):
    # Return (n_pos, n_zero, n_neg)
    pass
`,
                solution: t`import math

def solve(a, b, d):
    root = math.sqrt((a - d) ** 2 + 4.0 * b * b)
    eigs = [((a + d) + root) / 2.0, ((a + d) - root) / 2.0]
    tol = 1e-9
    n_pos = sum(1 for x in eigs if x > tol)
    n_neg = sum(1 for x in eigs if x < -tol)
    n_zero = 2 - n_pos - n_neg
    return (n_pos, n_zero, n_neg)
`,
                hint: t`Use the symmetric eigenvalue formula, then classify each of the two eigenvalues with the same tolerance and let the zero count fill the remainder.`,
                checks: [
                    t`Returns a triple of nonnegative integers summing to 2.`,
                    t`Uses tolerance 1e-9 to identify zero eigenvalues.`,
                    t`solve(2, 1, 2) returns (2, 0, 0), solve(1, 1, 1) returns (1, 1, 0), and solve(0, 1, 0) returns (1, 0, 1).`,
                ],
            },
        ],
    },
    "L7.2": {
        bridge: {
            intro: t`An ellipsoid is the set of points whose quadratic form is at most one; when $A$ is positive definite, its eigenvalues give the inverse squared semiaxes and its eigenvectors give the axis directions. Viewing an ellipsoid as a linear image of the unit ball explains its area and volume through $\det A$, while whitening applies $A^{-1/2}$ to turn the ellipsoid back into a ball. The same geometry extends to pairs of matrices through the generalized eigenvalue problem $Ax=\lambda Bx$ and simultaneous diagonalization by congruence.`,
            assumes: [
                t`You can classify symmetric matrices and compute eigenvalues and eigenvectors.`,
                t`You can invert a $2\times2$ matrix, compute determinants, and use the area-scaling rule for linear maps.`,
                t`You know orthogonal diagonalization $A=Q\Lambda Q^T$ and the notion of congruence $A\mapsto C^TAC$.`,
                t`You can define matrix powers of a positive definite matrix through its eigendecomposition.`,
            ],
            glossary: [
                { term: "Ellipsoid", meaning: t`A set $\{x:(x-c)^TA(x-c)\le1\}$ with $A$ positive definite and center $c$, a bounded linear image of the unit ball.` },
                { term: "Semiaxis", meaning: t`Half the length of a principal axis of an ellipsoid; for $x^TAx\le1$ the semiaxis in direction $q_i$ has length $1/\sqrt{\lambda_i}$.` },
                { term: "Generalized eigenvalue problem", meaning: t`The equation $Ax=\lambda Bx$ for Hermitian $A$ and positive definite $B$, whose solutions are generally different from the ordinary eigenvalues of $A$.` },
                { term: "Congruence", meaning: t`A transformation $A\mapsto C^TAC$ with $C$ invertible; simultaneous diagonalization uses a congruence built from $B^{-1/2}$ and a unitary matrix.` },
                { term: "Whitening transform", meaning: t`An invertible map, canonically $S=A^{-1/2}$, such that $x=Sy$ sends $x^TAx\le1$ to the unit ball and $S^TAS=I$.` },
            ],
            check: {
                question: t`For $A=\operatorname{diag}(4,1)$, describe the ellipsoid $x^TAx\le1$, give its semiaxes and area, and compute its whitening transform $S=A^{-1/2}$.`,
                answer: t`The inequality is $4x_1^2+x_2^2\le1$, with semiaxes $1/2$ along $e_1$ and $1$ along $e_2$. Its area is $\pi\cdot\frac12\cdot1=\frac{\pi}{2}$. The whitening transform is $S=A^{-1/2}=\operatorname{diag}(1/2,1)$, which satisfies $S^TAS=I_2$.`,
            },
        },
        deepDive: [
            {
                heading: "Ellipsoids as linear images of the unit ball",
                paragraphs: [
                    t`Let $A=Q\Lambda Q^T$ with $Q$ orthogonal and $\lambda_i>0$, and set $x=Q\Lambda^{-1/2}y$. Then $x^TAx=y^T\Lambda^{-1/2}Q^TAQ\Lambda^{-1/2}y=y^Ty$, so the ellipsoid $x^TAx\le1$ is the image of the unit ball under the linear map $Q\Lambda^{-1/2}$. Its principal axes point along the columns $q_i$ of $Q$ and have semiaxis lengths $1/\sqrt{\lambda_i}$; equivalently, the squared radius along $q_i$ is the reciprocal eigenvalue. Translating by a center $c$ gives $(x-c)^TA(x-c)\le1$.`,
                    t`The linear image $M(B)$ of the unit ball by a general invertible map $M$ has semiaxis lengths equal to the singular values of $M$ and volume $|\det M|$ times the unit-ball volume. For $M=Q\Lambda^{-1/2}$ this yields area $\pi/\sqrt{\det A}$ in $\mathbb{R}^2$ and volume $\operatorname{vol}(B_n)/\sqrt{\det A}$ in $\mathbb{R}^n$. The set $x^TAx\le1$ is bounded exactly when $A$ is positive definite; an indefinite symmetric form has level sets that are hyperbola-like and unbounded, and a non-symmetric form is first replaced by its symmetric part. In the Gaussian interpretation with covariance $\Sigma$, density contours are ellipsoids of the precision matrix $A=\Sigma^{-1}$, whose semiaxes are $1/\sqrt{\lambda_i(\Sigma^{-1})}=\sqrt{\lambda_i(\Sigma)}$.`,
                ],
            },
            {
                heading: "Generalized eigenproblems, congruence and whitening",
                paragraphs: [
                    t`For Hermitian $A$ and positive definite $B$, the generalized eigenvalue problem $Ax=\lambda Bx$ becomes an ordinary Hermitian eigenproblem after multiplying by $B^{-1/2}$: with $C=B^{-1/2}AB^{-1/2}$ and $C=U\Lambda U^T$, substitution gives $A=B^{1/2}U\Lambda U^TB^{1/2}$. Setting $V=B^{-1/2}U$ yields $V^TBV=I$ and $V^TAV=\Lambda$, so the pair is simultaneously diagonalized by congruence. All generalized eigenvalues are real, and the inertia of the pair is the sign pattern of the $\lambda_i$; computing ordinary eigenvalues of $A$ alone ignores the geometry imposed by $B$.`,
                    t`The principal inverse square root $S=A^{-1/2}=Q\Lambda^{-1/2}Q^T$ is the unique symmetric positive definite solution of $S^2=A^{-1}$, and it is the canonical whitening transform because $S^TAS=I$: it sends the ellipsoid $x^TAx\le1$ to the unit ball and decorrelates a covariance matrix $\Sigma$ via $z=\Sigma^{-1/2}(x-\mu)$. Cholesky also whitens, since $A=LL^T$ gives $L^{-1}$ with $(L^{-1})^TAL^{-1}=I$, but that factor is triangular rather than symmetric. The matrix square root is defined through positive square roots of eigenvalues in the eigenbasis; it is not the entrywise square root.`,
                ],
            },
        ],
        exampleVariants: {
            "Ellipsoid geometry and whitening for a 2 × 2 matrix": [
                {
                    title: "Ellipsoid and whitening for eigenvalues four and two",
                    prompt: t`For $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$, describe the ellipsoid $x^TAx\le1$ (semiaxes, directions, area) and compute its whitening transform $S=A^{-1/2}$.`,
                    hint: t`The eigenvalues are $4$ and $2$ with eigenvectors $(1,1)$ and $(1,-1)$.`,
                    steps: [
                        t`The trace is $6$ and determinant is $8$, so $\lambda^2-6\lambda+8=(\lambda-4)(\lambda-2)$ gives eigenvalues $4$ and $2$.`,
                        t`Eigenvectors are $u=\frac{1}{\sqrt2}(1,1)$ for $4$ and $v=\frac{1}{\sqrt2}(1,-1)$ for $2$. The semiaxes are $1/2$ along $u$ and $1/\sqrt2$ along $v$.`,
                        t`The area is $\pi/\sqrt{\det A}=\pi/\sqrt8=\frac{\pi}{2\sqrt2}$.`,
                        t`With $Q=(u\ v)$, the whitening transform is $S=Q\operatorname{diag}(1/2,1/\sqrt2)Q^T$, which is symmetric positive definite and satisfies $S^TAS=I$.`,
                    ],
                    result: t`Semiaxes $1/2$ along $\frac{1}{\sqrt2}(1,1)$ and $1/\sqrt2$ along $\frac{1}{\sqrt2}(1,-1)$; area $\frac{\pi}{2\sqrt2}$; $S=Q\operatorname{diag}(1/2,1/\sqrt2)Q^T$.`,
                },
                {
                    title: "Ellipsoid and whitening for eigenvalues three and one",
                    prompt: t`For $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, describe the ellipsoid $x^TAx\le1$ (semiaxes, directions, area) and compute its whitening transform $S=A^{-1/2}$.`,
                    hint: t`Indeed $A(1,1)=3(1,1)$ and $A(1,-1)=(1,-1)$, so the eigenvalues are $3$ and $1$.`,
                    steps: [
                        t`The eigenvalues are $3$ and $1$ with unit eigenvectors $u=\frac{1}{\sqrt2}(1,1)$ and $v=\frac{1}{\sqrt2}(1,-1)$.`,
                        t`Hence the semiaxes are $1/\sqrt3$ along $u$ and $1$ along $v$.`,
                        t`The area is $\pi/\sqrt{\det A}=\pi/\sqrt3$.`,
                        t`The whitening transform is $S=Q\operatorname{diag}(1/\sqrt3,1)Q^T$ with $Q=(u\ v)$; it is symmetric and satisfies $S^TAS=I$.`,
                    ],
                    result: t`Semiaxes $1/\sqrt3$ along $\frac{1}{\sqrt2}(1,1)$ and $1$ along $\frac{1}{\sqrt2}(1,-1)$; area $\pi/\sqrt3$; $S=Q\operatorname{diag}(1/\sqrt3,1)Q^T$.`,
                },
                {
                    title: "Ellipsoid and whitening for eigenvalues eight and two",
                    prompt: t`For $A=\begin{pmatrix}5&3\\3&5\end{pmatrix}$, describe the ellipsoid $x^TAx\le1$ (semiaxes, directions, area) and compute its whitening transform $S=A^{-1/2}$.`,
                    hint: t`The trace is $10$ and determinant is $16$, so the eigenvalues are $8$ and $2$.`,
                    steps: [
                        t`From $\lambda^2-10\lambda+16=(\lambda-8)(\lambda-2)$ the eigenvalues are $8$ and $2$, with unit eigenvectors $u=\frac{1}{\sqrt2}(1,1)$ and $v=\frac{1}{\sqrt2}(1,-1)$.`,
                        t`The semiaxes are $1/\sqrt8=\frac{1}{2\sqrt2}$ along $u$ and $1/\sqrt2$ along $v$.`,
                        t`The area is $\pi/\sqrt{\det A}=\pi/\sqrt{16}=\pi/4$.`,
                        t`The whitening transform is $S=Q\operatorname{diag}(1/(2\sqrt2),1/\sqrt2)Q^T=\frac{1}{4\sqrt2}\begin{pmatrix}3&-1\\-1&3\end{pmatrix}$, and $S^TAS=I$.`,
                    ],
                    result: t`Semiaxes $\frac{1}{2\sqrt2}$ along $\frac{1}{\sqrt2}(1,1)$ and $\frac{1}{\sqrt2}$ along $\frac{1}{\sqrt2}(1,-1)$; area $\pi/4$; $S=\frac{1}{4\sqrt2}\begin{pmatrix}3&-1\\-1&3\end{pmatrix}$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Semiaxes, directions and area with eigenvalues sixteen and four",
                prompt: t`For $A=\begin{pmatrix}10&6\\6&10\end{pmatrix}$, find the semiaxes and their directions for the ellipsoid $x^TAx\le1$, and compute its area.`,
                hint: t`The trace is $20$ and determinant is $64$; the eigenvectors are $(1,1)$ and $(1,-1)$.`,
                steps: [
                    t`The invariance gives $\operatorname{tr}(A)=20$ and $\det(A)=100-36=64$, so $\lambda^2-20\lambda+64=(\lambda-16)(\lambda-4)$ and the eigenvalues are $16$ and $4$.`,
                    t`The unit eigenvectors are $\frac{1}{\sqrt2}(1,1)$ for $16$ and $\frac{1}{\sqrt2}(1,-1)$ for $4$.`,
                    t`The semiaxis in an eigenvector direction is $1/\sqrt\lambda$, giving $1/4$ along $\frac{1}{\sqrt2}(1,1)$ and $1/2$ along $\frac{1}{\sqrt2}(1,-1)$.`,
                    t`The area is $\pi/\sqrt{\det A}=\pi/\sqrt{64}=\pi/8$.`,
                ],
                result: t`Semiaxes $1/4$ and $1/2$ along the diagonal directions $\frac{1}{\sqrt2}(1,1)$ and $\frac{1}{\sqrt2}(1,-1)$; area $\pi/8$.`,
            },
            {
                title: "Semiaxes, directions and area with eigenvalues twenty-five and nine",
                prompt: t`For $A=\begin{pmatrix}17&8\\8&17\end{pmatrix}$, find the semiaxes and their directions for the ellipsoid $x^TAx\le1$, and compute its area.`,
                hint: t`Compute trace $34$ and determinant $289-64=225$, then factor $\lambda^2-34\lambda+225$.`,
                steps: [
                    t`Here $\operatorname{tr}(A)=34$ and $\det(A)=289-64=225$, so $\lambda^2-34\lambda+225=(\lambda-25)(\lambda-9)$.`,
                    t`The eigenvectors are $\frac{1}{\sqrt2}(1,1)$ for $25$ and $\frac{1}{\sqrt2}(1,-1)$ for $9$.`,
                    t`Therefore the semiaxes are $1/5$ along $\frac{1}{\sqrt2}(1,1)$ and $1/3$ along $\frac{1}{\sqrt2}(1,-1)$.`,
                    t`Since $\det A=225=15^2$, the area is $\pi/15$.`,
                ],
                result: t`Semiaxes $1/5$ and $1/3$ along the diagonal directions; area $\pi/15$.`,
            },
            {
                title: "Semiaxes, directions and area with eigenvalues thirty-two and eight",
                prompt: t`For $A=\begin{pmatrix}20&12\\12&20\end{pmatrix}$, find the semiaxes and their directions for the ellipsoid $x^TAx\le1$, and compute its area.`,
                hint: t`The trace is $40$ and determinant is $400-144=256$; factor $\lambda^2-40\lambda+256$.`,
                steps: [
                    t`The trace is $40$ and the determinant is $400-144=256$, giving $\lambda^2-40\lambda+256=(\lambda-32)(\lambda-8)$.`,
                    t`Eigenvectors are $\frac{1}{\sqrt2}(1,1)$ for $32$ and $\frac{1}{\sqrt2}(1,-1)$ for $8$.`,
                    t`Thus the semiaxes are $1/\sqrt{32}=\frac{1}{4\sqrt2}$ along $\frac{1}{\sqrt2}(1,1)$ and $1/\sqrt8=\frac{1}{2\sqrt2}$ along $\frac{1}{\sqrt2}(1,-1)$.`,
                    t`The area is $\pi/\sqrt{\det A}=\pi/\sqrt{256}=\pi/16$.`,
                ],
                result: t`Semiaxes $\frac{1}{4\sqrt2}$ and $\frac{1}{2\sqrt2}$ along the diagonal directions; area $\pi/16$.`,
            },
        ],
        pitfalls: [
            t`Using $\sqrt{\lambda_i}$ instead of $1/\sqrt{\lambda_i}$ for semiaxes: the ellipsoid $x^TAx\le1$ stretches less in directions with larger eigenvalues, so the largest eigenvalue gives the shortest axis.`,
            t`Computing the area as $\pi\sqrt{\det A}$ or from only one eigenvalue: linear scaling by $Q\Lambda^{-1/2}$ multiplies the unit disk area $\pi$ by $|\det(Q\Lambda^{-1/2})|=1/\sqrt{\det A}$.`,
            t`Treating the whitening transform as an entrywise reciprocal or square root: $A^{-1/2}$ must be built from the eigenbasis with positive roots of eigenvalues, and Cholesky whitening gives a different, non-symmetric factor.`,
        ],
        coding: [
            {
                title: "Coding lab: Semiaxes of an ellipsoid in 2D",
                prompt: t`Implement solve(a, b, d) for symmetric positive definite $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$ with eigenvalues $\lambda_{\max}\ge\lambda_{\min}$. Return the semiaxes of $x^TAx\le1$ as a tuple sorted descending, each rounded to 6 decimals. If $A$ is not positive definite (use tolerance $10^{-9}$ on the leading minors), return None.`,
                language: "python",
                starter: t`import math

def solve(a, b, d):
    # Return (largest_semiaxis, smallest_semiaxis) rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(a, b, d):
    tol = 1e-9
    if not (a > tol and (a * d - b * b) > tol):
        return None
    root = math.sqrt((a - d) ** 2 + 4.0 * b * b)
    lam_max = ((a + d) + root) / 2.0
    lam_min = ((a + d) - root) / 2.0
    semi_max = 1.0 / math.sqrt(lam_min)
    semi_min = 1.0 / math.sqrt(lam_max)
    return (round(semi_max, 6), round(semi_min, 6))
`,
                hint: t`The largest semiaxis pairs with the smallest eigenvalue; validate positive definiteness before taking square roots.`,
                checks: [
                    t`Returns None for non-positive-definite matrices.`,
                    t`Returns semiaxes in descending order, each rounded to 6 decimals.`,
                    t`solve(4, 0, 1) returns (1.0, 0.5) and solve(5, 1, 5) returns (0.5, 0.408248).`,
                ],
            },
            {
                title: "Coding lab: Radial distance to an ellipsoid in a direction",
                prompt: t`Implement solve(a, b, d, u1, u2) for positive definite $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$ and a nonzero direction vector $u=(u_1,u_2)$. Return the positive scalar $t$ at which the ray $tu$ meets $x^TAx=1$, namely $t=1/\sqrt{u^TAu}$, rounded to 6 decimals. Return None if $A$ is not positive definite (leading-minor tolerance $10^{-9}$), if $u=(0,0)$, or if $u^TAu\le0$.`,
                language: "python",
                starter: t`import math

def solve(a, b, d, u1, u2):
    # Return radial parameter t rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(a, b, d, u1, u2):
    tol = 1e-9
    if not (a > tol and (a * d - b * b) > tol):
        return None
    if abs(u1) < tol and abs(u2) < tol:
        return None
    quad = a * u1 * u1 + 2.0 * b * u1 * u2 + d * u2 * u2
    if quad <= tol:
        return None
    return round(1.0 / math.sqrt(quad), 6)
`,
                hint: t`Substitute $x=tu$ into $x^TAx=1$ to get $t^2(u^TAu)=1$; direction vectors need not be normalized.`,
                checks: [
                    t`Returns None for a non-positive-definite matrix, the zero vector, or nonpositive quadratic value.`,
                    t`Returns a positive float rounded to 6 decimals.`,
                    t`solve(4, 0, 1, 1, 0) returns 0.5 and solve(4, 0, 1, 0, 1) returns 1.0.`,
                ],
            },
            {
                title: "Coding lab: Symmetric inverse square root whitening in 2D",
                prompt: t`Implement solve(a, b, d) returning the whitening transform $S=A^{-1/2}$ for positive definite $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$ as the nested tuple $((s_{11},s_{12}),(s_{12},s_{22}))$, each entry rounded to 6 decimals, or None if $A$ is not positive definite. Use the eigenvalue formula for $\lambda_{\max}\ge\lambda_{\min}$ and the eigenvector convention: if $|b|>10^{-12}$, take $u$ proportional to $(b,\lambda_{\max}-a)$; otherwise take $u=(1,0)$ if $a\ge d$ and $u=(0,1)$ if $a<d$; normalize $u$, set $v=(-u_2,u_1)$, and compute $S=\lambda_{\max}^{-1/2}uu^T+\lambda_{\min}^{-1/2}vv^T$.`,
                language: "python",
                starter: t`import math

def solve(a, b, d):
    # Return ((s11, s12), (s12, s22)) rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(a, b, d):
    tol = 1e-9
    if not (a > tol and (a * d - b * b) > tol):
        return None
    root = math.sqrt((a - d) ** 2 + 4.0 * b * b)
    lam_max = ((a + d) + root) / 2.0
    lam_min = ((a + d) - root) / 2.0
    if abs(b) > 1e-12:
        u1, u2 = b, lam_max - a
    elif a >= d:
        u1, u2 = 1.0, 0.0
    else:
        u1, u2 = 0.0, 1.0
    norm = math.hypot(u1, u2)
    u1, u2 = u1 / norm, u2 / norm
    v1, v2 = -u2, u1
    c1 = 1.0 / math.sqrt(lam_max)
    c2 = 1.0 / math.sqrt(lam_min)
    s11 = c1 * u1 * u1 + c2 * v1 * v1
    s12 = c1 * u1 * u2 + c2 * v1 * v2
    s22 = c1 * u2 * u2 + c2 * v2 * v2
    return ((round(s11, 6), round(s12, 6)), (round(s12, 6), round(s22, 6)))
`,
                hint: t`Apply the spectral decomposition $S=\sum_i\lambda_i^{-1/2}q_iq_i^T$ after choosing a deterministic eigenbasis; both off-diagonal entries are equal because $S$ is symmetric.`,
                checks: [
                    t`Returns None for non-positive-definite matrices.`,
                    t`Returns a symmetric nested tuple of floats rounded to 6 decimals.`,
                    t`solve(4, 0, 1) returns ((0.5, 0.0), (0.0, 1.0)) and solve(5, 1, 5) returns ((0.454124, -0.045876), (-0.045876, 0.454124)).`,
                ],
            },
            {
                title: "Coding lab: Generalized eigenvalues for a diagonal definite pair",
                prompt: t`Implement solve(a, b, d, b1, b2) for symmetric $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$ and $B=\operatorname{diag}(b_1,b_2)$. Return the two generalized eigenvalues of $Ax=\lambda Bx$ sorted ascending, each rounded to 6 decimals. They solve $b_1b_2\lambda^2-(ab_2+db_1)\lambda+(ad-b^2)=0$. Return None if $b_1\le10^{-9}$ or $b_2\le10^{-9}$.`,
                language: "python",
                starter: t`import math

def solve(a, b, d, b1, b2):
    # Return (lambda_min, lambda_max) rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(a, b, d, b1, b2):
    tol = 1e-9
    if b1 <= tol or b2 <= tol:
        return None
    prod = b1 * b2
    mid = a * b2 + d * b1
    const = a * d - b * b
    disc = mid * mid - 4.0 * prod * const
    root = math.sqrt(max(0.0, disc))
    lam1 = (mid - root) / (2.0 * prod)
    lam2 = (mid + root) / (2.0 * prod)
    return (round(lam1, 6), round(lam2, 6))
`,
                hint: t`Set $\det(A-\lambda B)=0$ and expand the $2\times2$ determinant to get the quadratic; divide by $2b_1b_2$.`,
                checks: [
                    t`Returns None unless both diagonal entries of $B$ exceed 1e-9.`,
                    t`Returns an ascending pair of floats rounded to 6 decimals.`,
                    t`solve(2, 1, 2, 1, 1) returns (1.0, 3.0) and solve(2, 0, 8, 1, 2) returns (2.0, 4.0).`,
                ],
            },
        ],
    },
    "L7.3": {
        bridge: {
            intro: t`A matrix norm assigns a nonnegative size to a linear map. Induced operator norms measure the largest stretch of a vector under a chosen vector norm, while the Frobenius and nuclear norms are computed directly from entries or singular values. This lesson compares the main norms, identifies the spectral norm with the largest singular value, and uses duality and von Neumann's trace inequality to explain why the nuclear norm is convex.`,
            assumes: [
                t`You know the vector norms $\|x\|_1$, $\|x\|_2$ and $\|x\|_\infty$ and the geometry of their unit balls.`,
                t`You can compute singular values from the SVD and interpret them as stretch factors.`,
                t`You are comfortable with the trace, the inner product $\langle A,B\rangle=\operatorname{tr}(A^TB)$, and basic convexity arguments.`,
                t`You can multiply $2\times2$ matrices and compute their eigenvalues and determinants.`,
            ],
            glossary: [
                { term: "Induced operator norm", meaning: t`$\|A\|_p=\max_{x\ne0}\|Ax\|_p/\|x\|_p$, the largest vector-$p$ stretch produced by $A$.` },
                { term: "Frobenius norm", meaning: t`$\|A\|_F=\sqrt{\sum_{i,j}A_{ij}^2}=\sqrt{\sum_i\sigma_i(A)^2}$, the Euclidean norm of the entries.` },
                { term: "Spectral norm", meaning: t`$\|A\|_2=\max_{\|x\|_2=1}\|Ax\|_2=\sigma_{\max}(A)$, the largest singular value.` },
                { term: "Nuclear norm", meaning: t`$\|A\|_*=\sum_i\sigma_i(A)$, the sum of singular values, also called the trace norm.` },
                { term: "Schatten p-norm", meaning: t`$\|A\|_{S_p}=(\sum_i\sigma_i(A)^p)^{1/p}$ for $1\le p\le\infty$, interpolating nuclear ($p=1$) and spectral ($p=\infty$).` },
            ],
            check: {
                question: t`For $A=\begin{pmatrix}2&0\\0&1\end{pmatrix}$, compute $\|A\|_2$, $\|A\|_F$, $\|A\|_*$, $\|A\|_1$ and $\|A\|_\infty$.`,
                answer: t`The singular values are $2$ and $1$. Thus $\|A\|_2=2$, $\|A\|_F=\sqrt{4+1}=\sqrt5$, and $\|A\|_* =2+1=3$. The column sums are $2$ and $1$, so $\|A\|_1=2$; the row sums are $2$ and $1$, so $\|A\|_\infty=2$. The inequalities $2\le\sqrt5\le2\sqrt2$ and $\sqrt5\le3\le\sqrt{10}$ hold.`,
            },
        },
        deepDive: [
            {
                heading: "Induced norms, unit balls and singular values",
                paragraphs: [
                    t`An induced norm is fixed by its action on the unit ball. For $p=1$, the maximum of $\|Ax\|_1$ over $\|x\|_1=1$ is attained at a coordinate vector, giving the maximum absolute column sum $\max_j\sum_i|A_{ij}|$; dually, for $p=\infty$ the maximum is the maximum absolute row sum $\max_i\sum_j|A_{ij}|$. For $p=2$, the SVD $A=U\Sigma V^T$ turns $\|Ax\|_2=\|\Sigma V^Tx\|_2$ into a diagonal optimization, and the maximum over unit $x$ is the largest singular value $\sigma_1$. The image of the Euclidean unit ball is an ellipsoid whose semiaxis lengths are the singular values.`,
                    t`Every induced norm is submultiplicative, $\|AB\|_p\le\|A\|_p\|B\|_p$, because the operator norm is defined by composition of stretches. Frobenius and nuclear norms are unitarily invariant: they depend only on singular values, since the Frobenius norm is the Euclidean norm of $A$ and orthogonal multiplications preserve it. Their relation to the spectral norm is controlled by the rank $r$: $\|A\|_2\le\|A\|_F\le\sqrt r\,\|A\|_2$ and $\|A\|_F\le\|A\|_*\le\sqrt r\,\|A\|_F$. The first chain compares the largest singular value with the Euclidean length of the singular-value vector; the second compares its $\ell_1$ and $\ell_2$ lengths.`,
                ],
            },
            {
                heading: "Trace inequalities, duality and convexity of the nuclear norm",
                paragraphs: [
                    t`Von Neumann's trace inequality states that for square matrices $A,B$, $|\operatorname{tr}(A^TB)|\le\sum_i\sigma_i(A)\sigma_i(B)$ when both lists of singular values are ordered decreasingly. It follows by writing $A=U\Sigma V^T$ and $B=P\Pi Q^T$ and using the polar factor to reduce the trace to a scalar product of singular-value vectors plus an orthogonal matrix, where the rearrangement inequality applies. Equality occurs when the singular vectors can be matched in order, for instance when $A$ and $B$ share singular vector bases. Taking $B$ rank one recovers the spectral norm bound $|x^TAy|\le\|A\|_2\|x\|_2\|y\|_2$; specializing to conjugate Schatten exponents gives the trace Hölder inequality $|\operatorname{tr}(A^TB)|\le\|A\|_{S_p}\|B\|_{S_q}$.`,
                    t`The nuclear norm is the dual norm of the spectral norm: $\|A\|_*=\max_{\|B\|_2\le1}\operatorname{tr}(B^TA)$, with the maximum attained at the polar factor $B=UV^T$ in an SVD $A=U\Sigma V^T$. Because it is a pointwise supremum of the linear functions $A\mapsto\operatorname{tr}(B^TA)$, the nuclear norm is convex, and it is a genuine norm satisfying the triangle inequality. Its subgradient at a full-rank matrix is the polar factor, while at rank-deficient matrices the subdifferential is multivalued; this structure is why nuclear-norm minimization promotes low-rank solutions and why its proximal operator soft-thresholds singular values.`,
                ],
            },
        ],
        exampleVariants: {
            "Five norms of a scaled orthogonal matrix": [
                {
                    title: "Five norms of a scaled orthogonal matrix with factor two",
                    prompt: t`Compute $\|A\|_2$, $\|A\|_F$, $\|A\|_*$, $\|A\|_1$ and $\|A\|_\infty$ for $A=\begin{pmatrix}2&2\\2&-2\end{pmatrix}$, and verify the main inequalities.`,
                    hint: t`Here $A^TA=8I$, so both singular values equal $\sqrt8=2\sqrt2$.`,
                    steps: [
                        t`$A^TA=\begin{pmatrix}8&0\\0&8\end{pmatrix}$, so the singular values are $\sigma_1=\sigma_2=2\sqrt2$.`,
                        t`Hence $\|A\|_2=2\sqrt2$, $\|A\|_F=\sqrt{8+8}=4$, and $\|A\|_*=2\sqrt2+2\sqrt2=4\sqrt2$.`,
                        t`The column sums are $2+2=4$ and the row sums are $2+2=4$, so $\|A\|_1=4$ and $\|A\|_\infty=4$.`,
                        t`With rank $r=2$, $\|A\|_2=2\sqrt2\le\|A\|_F=4\le\sqrt2(2\sqrt2)=4$ and $\|A\|_F=4\le\|A\|_*=4\sqrt2\le\sqrt2\cdot4=4\sqrt2$, with equality at the upper bounds.`,
                    ],
                    result: t`$\|A\|_2=2\sqrt2$, $\|A\|_F=4$, $\|A\|_*=4\sqrt2$, $\|A\|_1=4$, $\|A\|_\infty=4$; all main inequalities hold with equality at the rank bounds.`,
                },
                {
                    title: "Five norms of a scaled orthogonal matrix with factor square root of five",
                    prompt: t`Compute $\|A\|_2$, $\|A\|_F$, $\|A\|_*$, $\|A\|_1$ and $\|A\|_\infty$ for $A=\begin{pmatrix}1&2\\2&-1\end{pmatrix}$, and verify the main inequalities.`,
                    hint: t`Compute $A^TA=5I$, so the two singular values are both $\sqrt5$.`,
                    steps: [
                        t`$A^TA=\begin{pmatrix}5&0\\0&5\end{pmatrix}$ gives $\sigma_1=\sigma_2=\sqrt5$.`,
                        t`Therefore $\|A\|_2=\sqrt5$, $\|A\|_F=\sqrt{1+4+4+1}=\sqrt{10}$, and $\|A\|_*=\sqrt5+\sqrt5=2\sqrt5$.`,
                        t`Column absolute sums are $1+2=3$ and $2+1=3$; row absolute sums are $1+2=3$ and $2+1=3$, so $\|A\|_1=\|A\|_\infty=3$.`,
                        t`With $r=2$, $\sqrt5\le\sqrt{10}\le\sqrt2\sqrt5=\sqrt{10}$ and $\sqrt{10}\le2\sqrt5\le\sqrt2\sqrt{10}=2\sqrt5$, with equality at the rank bounds.`,
                    ],
                    result: t`$\|A\|_2=\sqrt5$, $\|A\|_F=\sqrt{10}$, $\|A\|_*=2\sqrt5$, $\|A\|_1=3$, $\|A\|_\infty=3$; all main inequalities hold.`,
                },
                {
                    title: "Five norms of a scaled orthogonal matrix with factor square root of ten",
                    prompt: t`Compute $\|A\|_2$, $\|A\|_F$, $\|A\|_*$, $\|A\|_1$ and $\|A\|_\infty$ for $A=\begin{pmatrix}3&1\\1&-3\end{pmatrix}$, and verify the main inequalities.`,
                    hint: t`Here $A^TA=10I$; the Frobenius norm is the square root of the sum of squared entries.`,
                    steps: [
                        t`$A^TA=\begin{pmatrix}10&0\\0&10\end{pmatrix}$, so $\sigma_1=\sigma_2=\sqrt{10}$.`,
                        t`Thus $\|A\|_2=\sqrt{10}$, $\|A\|_F=\sqrt{9+1+1+9}=\sqrt{20}=2\sqrt5$, and $\|A\|_*=2\sqrt{10}$.`,
                        t`The column sums are $3+1=4$ and $1+3=4$, and the row sums are $3+1=4$ and $1+3=4$, so $\|A\|_1=\|A\|_\infty=4$.`,
                        t`For $r=2$, $\sqrt{10}\le\sqrt{20}\le\sqrt2\sqrt{10}=\sqrt{20}$ and $\sqrt{20}\le2\sqrt{10}\le\sqrt2\sqrt{20}=2\sqrt{10}$, so all inequalities hold with equality at the upper bounds.`,
                    ],
                    result: t`$\|A\|_2=\sqrt{10}$, $\|A\|_F=2\sqrt5$, $\|A\|_*=2\sqrt{10}$, $\|A\|_1=4$, $\|A\|_\infty=4$; all main inequalities hold.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "All standard norms of a diagonal matrix with entries three and minus two",
                prompt: t`For $A=\begin{pmatrix}3&0\\0&-2\end{pmatrix}$, compute $\|A\|_2$, $\|A\|_F$, $\|A\|_*$, $\|A\|_1$ and $\|A\|_\infty$, then verify the inequalities $\|A\|_2\le\|A\|_F\le\sqrt r\,\|A\|_2$ and $\|A\|_F\le\|A\|_*\le\sqrt r\,\|A\|_F$ with $r=2$.`,
                hint: t`The singular values of a diagonal matrix are the absolute values of its diagonal entries, here $3$ and $2$.`,
                steps: [
                    t`The singular values are $3$ and $2$, so $\|A\|_2=3$ and $\|A\|_F=\sqrt{9+4}=\sqrt{13}$.`,
                    t`The nuclear norm is the sum of singular values, $\|A\|_*=3+2=5$.`,
                    t`Column sums are $3$ and $2$, and row sums are $3$ and $2$, so $\|A\|_1=3$ and $\|A\|_\infty=3$.`,
                    t`Check the first chain: $3\le\sqrt{13}\approx3.606\le3\sqrt2\approx4.243$. Check the second: $\sqrt{13}\approx3.606\le5\le\sqrt2\sqrt{13}=\sqrt{26}\approx5.099$.`,
                ],
                result: t`$\|A\|_2=3$, $\|A\|_F=\sqrt{13}$, $\|A\|_*=5$, $\|A\|_1=\|A\|_\infty=3$; both chains of inequalities hold.`,
            },
            {
                title: "All standard norms of a diagonal matrix with entries four and one",
                prompt: t`For $A=\begin{pmatrix}4&0\\0&1\end{pmatrix}$, compute $\|A\|_2$, $\|A\|_F$, $\|A\|_*$, $\|A\|_1$ and $\|A\|_\infty$, then verify the inequalities $\|A\|_2\le\|A\|_F\le\sqrt r\,\|A\|_2$ and $\|A\|_F\le\|A\|_*\le\sqrt r\,\|A\|_F$ with $r=2$.`,
                hint: t`The singular values are $4$ and $1$; compute the square root of the sum of squares for the Frobenius norm.`,
                steps: [
                    t`The singular values are $4$ and $1$, so $\|A\|_2=4$ and $\|A\|_F=\sqrt{16+1}=\sqrt{17}$.`,
                    t`The nuclear norm is $\|A\|_*=4+1=5$.`,
                    t`Both maximal column and row absolute sums equal $4$, so $\|A\|_1=\|A\|_\infty=4$.`,
                    t`Check: $4\le\sqrt{17}\approx4.123\le4\sqrt2\approx5.657$ and $\sqrt{17}\approx4.123\le5\le\sqrt2\sqrt{17}=\sqrt{34}\approx5.831$.`,
                ],
                result: t`$\|A\|_2=4$, $\|A\|_F=\sqrt{17}$, $\|A\|_*=5$, $\|A\|_1=\|A\|_\infty=4$; both chains of inequalities hold.`,
            },
            {
                title: "All standard norms of a non-normal triangular matrix",
                prompt: t`For $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, compute $\|A\|_2$, $\|A\|_F$, $\|A\|_*$, $\|A\|_1$ and $\|A\|_\infty$, then verify the inequalities $\|A\|_2\le\|A\|_F\le\sqrt r\,\|A\|_2$ and $\|A\|_F\le\|A\|_*\le\sqrt r\,\|A\|_F$ with $r=2$.`,
                hint: t`Use $A^TA=\begin{pmatrix}1&2\\2&5\end{pmatrix}$ with determinant $1$, and note the singular values are $1\pm\sqrt2$ in absolute value.`,
                steps: [
                    t`$A^TA=\begin{pmatrix}1&2\\2&5\end{pmatrix}$ has trace $6$ and determinant $1$, so its eigenvalues are $3\pm2\sqrt2$; the singular values are $\sigma_1=1+\sqrt2$ and $\sigma_2=\sqrt2-1$.`,
                    t`Hence $\|A\|_2=1+\sqrt2$ and $\|A\|_F=\sqrt{1+4+0+1}=\sqrt6$; also $\sigma_1\sigma_2=1$ and $\sigma_1+\sigma_2=2\sqrt2$.`,
                    t`The nuclear norm is $\|A\|_*=2\sqrt2$; the column sums are $1$ and $3$, and the row sums are $3$ and $1$, so $\|A\|_1=\|A\|_\infty=3$.`,
                    t`Check: $1+\sqrt2\approx2.414\le\sqrt6\approx2.449\le\sqrt2(1+\sqrt2)=2+\sqrt2\approx3.414$ and $\sqrt6\approx2.449\le2\sqrt2\approx2.828\le\sqrt2\sqrt6=\sqrt{12}\approx3.464$.`,
                ],
                result: t`$\|A\|_2=1+\sqrt2$, $\|A\|_F=\sqrt6$, $\|A\|_*=2\sqrt2$, $\|A\|_1=\|A\|_\infty=3$; both chains of inequalities hold.`,
            },
        ],
        pitfalls: [
            t`Swapping the induced $1$- and $\infty$-norms: $\|A\|_1$ is the maximum absolute column sum while $\|A\|_\infty$ is the maximum absolute row sum.`,
            t`Computing the nuclear norm as the sum of absolute eigenvalues: it is the sum of singular values, which differ from $|\lambda_i|$ for non-normal matrices such as $\begin{pmatrix}1&2\\0&1\end{pmatrix}$.`,
            t`Replacing the rank-dependent bounds by constants independent of $r$: $\|A\|_*$ can be as large as $\sqrt r\,\|A\|_F$, and $\|A\|_F$ as large as $\sqrt r\,\|A\|_2$.`,
        ],
        coding: [
            {
                title: "Coding lab: Frobenius norm of a 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d) returning the Frobenius norm $\sqrt{a^2+b^2+c^2+d^2}$ of $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, rounded to 6 decimals.`,
                language: "python",
                starter: t`import math

def solve(a, b, c, d):
    # Return the Frobenius norm rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(a, b, c, d):
    return round(math.sqrt(a * a + b * b + c * c + d * d), 6)
`,
                hint: t`Square every entry, add the four squares, and take the square root before rounding.`,
                checks: [
                    t`Returns a nonnegative float rounded to 6 decimals.`,
                    t`Squares all four entries.`,
                    t`solve(1, 2, 3, 4) returns 5.477226 and solve(1, 1, 1, -1) returns 2.0.`,
                ],
            },
            {
                title: "Coding lab: Induced 1- and infinity-norms of a 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d) returning the pair $(\|A\|_1,\|A\|_\infty)$ for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, each rounded to 6 decimals. Use $\|A\|_1=\max(|a|+|c|,|b|+|d|)$ and $\|A\|_\infty=\max(|a|+|b|,|c|+|d|)$.`,
                language: "python",
                starter: t`def solve(a, b, c, d):
    # Return (norm_1, norm_inf) rounded to 6 decimals
    pass
`,
                solution: t`def solve(a, b, c, d):
    norm1 = max(abs(a) + abs(c), abs(b) + abs(d))
    norminf = max(abs(a) + abs(b), abs(c) + abs(d))
    return (round(float(norm1), 6), round(float(norminf), 6))
`,
                hint: t`For the 1-norm add absolute entries down each column; for the infinity-norm add absolute entries across each row.`,
                checks: [
                    t`Returns a pair of nonnegative floats rounded to 6 decimals.`,
                    t`Uses column sums for the 1-norm and row sums for the infinity-norm.`,
                    t`solve(1, 2, 3, 4) returns (6.0, 7.0) and solve(1, 1, 1, -1) returns (2.0, 2.0).`,
                ],
            },
            {
                title: "Coding lab: Spectral and nuclear norms of a 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d) returning $(\|A\|_2,\|A\|_*)$ for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, each rounded to 6 decimals. Compute $F=a^2+b^2+c^2+d^2$ and $D=ad-bc$; the squared singular values are $\frac{F\pm\sqrt{F^2-4D^2}}{2}$, clamped at zero before taking square roots. The spectral norm is $\sigma_1$ and the nuclear norm is $\sigma_1+\sigma_2$.`,
                language: "python",
                starter: t`import math

def solve(a, b, c, d):
    # Return (spectral_norm, nuclear_norm) rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(a, b, c, d):
    f = a * a + b * b + c * c + d * d
    det = a * d - b * c
    disc = max(0.0, f * f - 4.0 * det * det)
    root = math.sqrt(disc)
    s1 = math.sqrt(max(0.0, (f + root) / 2.0))
    s2 = math.sqrt(max(0.0, (f - root) / 2.0))
    return (round(s1, 6), round(s1 + s2, 6))
`,
                hint: t`The two invariants give $\sigma_1^2+\sigma_2^2=F$ and $\sigma_1^2\sigma_2^2=D^2$, so the squared singular values solve a quadratic.`,
                checks: [
                    t`Returns a pair of nonnegative floats rounded to 6 decimals.`,
                    t`Uses the squared-singular-value quadratic and clamps small negatives.`,
                    t`solve(2, 0, 0, 1) returns (2.0, 3.0) and solve(0, 1, 0, 0) returns (1.0, 1.0).`,
                ],
            },
            {
                title: "Coding lab: Schatten p-norm of a 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d, p) returning the Schatten $p$-norm $(\sigma_1^p+\sigma_2^p)^{1/p}$ of $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, rounded to 6 decimals. Use the same squared-singular-value formula as the spectral norm lab. Return None if $p\le0$.`,
                language: "python",
                starter: t`import math

def solve(a, b, c, d, p):
    # Return the Schatten p-norm rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(a, b, c, d, p):
    if p <= 0:
        return None
    f = a * a + b * b + c * c + d * d
    det = a * d - b * c
    disc = max(0.0, f * f - 4.0 * det * det)
    root = math.sqrt(disc)
    s1 = math.sqrt(max(0.0, (f + root) / 2.0))
    s2 = math.sqrt(max(0.0, (f - root) / 2.0))
    value = (s1 ** p + s2 ** p) ** (1.0 / p)
    return round(value, 6)
`,
                hint: t`Compute both singular values first, then raise each to the power $p$, add, and take the $1/p$ power; check $p\le0$ at the start.`,
                checks: [
                    t`Returns None for $p\le0$.`,
                    t`Matches the nuclear norm at $p=1$ and the Frobenius norm at $p=2$.`,
                    t`solve(2, 0, 0, 1, 1) returns 3.0, solve(2, 0, 0, 1, 2) returns 2.236068, and solve(2, 0, 0, 1, 0) returns None.`,
                ],
            },
        ],
    },
    "L7.4": {
        bridge: {
            intro: t`The condition number of a matrix measures how strongly small input or coefficient perturbations can be amplified in the solution of a linear system. This lesson defines condition numbers in several norms, derives forward-error and residual bounds, and uses Weyl's and Davis–Kahan's theorems to bound how eigenvalues, singular values and invariant subspaces move under perturbations. These tools separate the intrinsic sensitivity of a problem from the numerical stability of an algorithm.`,
            assumes: [
                t`You can compute matrix norms and singular values, and solve $Ax=b$ including the $2\times2$ inverse formula.`,
                t`You know that symmetric matrices have real eigenvalues and orthonormal eigenvectors.`,
                t`You are comfortable with relative and absolute error, vector norms and the triangle inequality.`,
                t`You can multiply a matrix by a vector and compute a residual $b-A\hat x$.`,
            ],
            glossary: [
                { term: "Condition number", meaning: t`$\kappa_p(A)=\|A\|_p\|A^{-1}\|_p$, which equals $\sigma_{\max}/\sigma_{\min}$ in the 2-norm.` },
                { term: "Forward error", meaning: t`The relative distance $\|\hat x-x\|/\|x\|$ between a computed solution $\hat x$ and the exact solution $x$.` },
                { term: "Residual", meaning: t`The vector $r=b-A\hat x$ measuring how well an approximate solution satisfies the original equation.` },
                { term: "Weyl's inequality", meaning: t`For Hermitian matrices $A,E$ with eigenvalues ordered, $|\lambda_i(A+E)-\lambda_i(A)|\le\|E\|_2$.` },
                { term: "Davis–Kahan bound", meaning: t`When a spectral gap $\delta$ separates two invariant subspaces, perturbation $E$ rotates them by at most $\sin\Theta\le\|E\|_2/\delta$.` },
            ],
            check: {
                question: t`Let $A=\operatorname{diag}(10,0.1)$, $b=(10,0.1)^T$, so $x=(1,1)^T$. Perturb $b$ to $b+(0,0.01)^T$. Compute $\kappa_2(A)$ and compare the relative errors of $b$ and $x$ with the forward bound.`,
                answer: t`The singular values are $10$ and $0.1$, so $\kappa_2(A)=10/0.1=100$. The perturbed solution is $\hat x=(1,1.1)^T$, so $\delta x=(0,0.1)^T$. We have $\|\delta b\|_2/\|b\|_2=0.01/\sqrt{100.01}\approx0.001$, while $\|\delta x\|_2/\|x\|_2=0.1/\sqrt2\approx0.0707$. The bound $\kappa_2(A)\|\delta b\|_2/\|b\|_2\approx0.1$ holds and is larger than the actual amplification by about a factor of $1.414$.`,
            },
        },
        deepDive: [
            {
                heading: "Condition numbers and perturbation bounds for linear systems",
                paragraphs: [
                    t`Suppose $(A+\delta A)(x+\delta x)=b+\delta b$. Expanding and rearranging gives $A\,\delta x=\delta b-\delta A\,x-\delta A\,\delta x$, hence $\delta x=A^{-1}(\delta b-\delta A\,x-\delta A\,\delta x)$. Taking norms and dividing by $\|x\|$ yields the standard bound $\|\delta x\|/\|x\|\le\frac{\kappa(A)}{1-\kappa(A)\|\delta A\|/\|A\|}\left(\frac{\|\delta A\|}{\|A\|}+\frac{\|\delta b\|}{\|b\|}\right)$, valid when $\kappa(A)\|\delta A\|/\|A\|<1$. Thus when only $b$ is perturbed the amplification factor is at most $\kappa(A)$, and when only $A$ is perturbed the first-order factor is again $\kappa(A)$. Orthogonal matrices have $\kappa_2=1$; every invertible matrix has $\kappa(A)\ge1$ in any induced norm.`,
                    t`The residual $r=b-A\hat x$ is computable without knowing $x$, and it satisfies $A(x-\hat x)=r$. Therefore $\|x-\hat x\|\le\|A^{-1}\|\|r\|$, and since $\|x\|\ge\|b\|/\|A\|$, one gets the relative error bound $\|x-\hat x\|/\|x\|\le\kappa(A)\|r\|/\|b\|$. A small residual does not guarantee a small forward error when $\kappa(A)$ is large: an ill-conditioned system can be solved exactly for a slightly wrong right-hand side while the solution moves substantially. Numerical stability is about keeping the backward error small, meaning solving a nearby system $(A+E)\hat x=b$ with $\|E\|\le C u\|A\|$; a backward stable algorithm then has forward error controlled by $\kappa(A)u$.`,
                ],
            },
            {
                heading: "Weyl, Davis–Kahan and numerical stability",
                paragraphs: [
                    t`Weyl's theorem controls eigenvalue motion of Hermitian matrices. If $A$ and $E$ are Hermitian and eigenvalues are ordered $\lambda_1\le\cdots\le\lambda_n$, then $|\lambda_i(A+E)-\lambda_i(A)|\le\|E\|_2$ for every $i$. The proof uses the variational characterization $\lambda_i(A)=\min_{\dim S=i}\max_{0\ne x\in S}\frac{x^TAx}{x^Tx}$: adding $E$ changes every Rayleigh quotient by at most $\|E\|_2$, and the min-max expression is monotone in the quadratic form. The same argument gives $|\sigma_i(A+E)-\sigma_i(A)|\le\|E\|_2$ for singular values. Eigenvalues of symmetric matrices are therefore absolutely well-conditioned; they are only relatively ill-conditioned near zero.`,
                    t`Davis–Kahan quantifies eigenvector and subspace rotation. If a Hermitian matrix $A$ has an invariant subspace $X$ separated from the rest of its spectrum by a gap $\delta>0$, and $E$ is a Hermitian perturbation, then the perturbed invariant subspace $\hat X$ satisfies $\sin\Theta(X,\hat X)\le\|E\|_2/\delta$ (up to the standard convention-dependent constant). Close eigenvalues make $\delta$ small and eigenvectors can mix strongly, while repeated eigenvalues have no canonical individual eigenvectors, only invariant subspaces. For nonnormal matrices even separated eigenvalues can have ill-conditioned eigenvectors, measured by $1/|y^*x|$ for normalized left and right eigenvectors. Algorithmic stability must be assessed separately: Gaussian elimination with partial pivoting is backward stable, but forward accuracy in solving $Ax=b$ still degrades like $\kappa(A)u$ when $A$ is ill-conditioned; preconditioning or regularization changes the conditioning of the problem itself.`,
                ],
            },
        ],
        exampleVariants: {
            "Error amplification in an ill-conditioned diagonal system": [
                {
                    title: "Error amplification with condition number fifty",
                    prompt: t`Let $A=\operatorname{diag}(50,1)$ and $b=(50,1)^T$, so $x=(1,1)^T$. Perturb $b$ to $b+\delta b$ with $\delta b=(0,0.05)^T$. Compute $\kappa_2(A)$, the relative errors of $b$ and $x$, and compare with the forward-error and residual bounds.`,
                    hint: t`The matrix is diagonal with singular values $50$ and $1$; the perturbed solution satisfies $50\hat x_1=50$ and $\hat x_2=1.05$.`,
                    steps: [
                        t`The singular values are $50$ and $1$, hence $\kappa_2(A)=50$. Also $\|b\|_2=\sqrt{2501}\approx50.0100$, $\|\delta b\|_2=0.05$, and $\|\delta b\|_2/\|b\|_2\approx0.0009998$.`,
                        t`The exact solution is $x=(1,1)$ and the perturbed solution is $\hat x=(1,1.05)$, so $\delta x=(0,0.05)$ and $\|\delta x\|_2/\|x\|_2=0.05/\sqrt2\approx0.03536$.`,
                        t`The forward-error bound is $\kappa_2(A)\|\delta b\|_2/\|b\|_2\approx50\cdot0.0009998\approx0.04999$, and indeed $0.03536\le0.04999$.`,
                        t`The residual of $\hat x$ in the original system is $r=b-A\hat x=(0,-0.05)$, so $\|r\|_2=0.05$. Since $\|A^{-1}\|_2=1$, the residual bound gives $\|\delta x\|_2\le\|A^{-1}\|_2\|r\|_2=0.05$, or relatively $0.05/\sqrt2\approx0.03536$; the looser version $\kappa_2(A)\|r\|_2/\|b\|_2$ equals the forward bound $0.04999$.`,
                    ],
                    result: t`$\kappa_2(A)=50$; relative $b$-error $\approx0.001$, relative $x$-error $\approx0.03536$; forward bound $\approx0.05$, while the exact residual bound is $\approx0.03536$.`,
                },
                {
                    title: "Error amplification with condition number ten thousand",
                    prompt: t`Let $A=\operatorname{diag}(1000,0.1)$ and $b=(1000,0.1)^T$, so $x=(1,1)^T$. Perturb $b$ to $b+\delta b$ with $\delta b=(0,0.001)^T$. Compute $\kappa_2(A)$, the relative errors of $b$ and $x$, and compare with the forward-error and residual bounds.`,
                    hint: t`The perturbed second equation is $0.1\hat x_2=0.101$, so $\hat x_2=1.01$.`,
                    steps: [
                        t`The singular values are $1000$ and $0.1$, so $\kappa_2(A)=1000/0.1=10000$. Since $\|b\|_2\approx1000.000005$ and $\|\delta b\|_2=0.001$, the relative $b$-error is approximately $10^{-6}$.`,
                        t`The exact solution is $x=(1,1)$ and $\hat x=(1,1.01)$, so $\delta x=(0,0.01)$ and the relative $x$-error is $0.01/\sqrt2\approx0.007071$.`,
                        t`The forward-error bound is $\kappa_2(A)\|\delta b\|_2/\|b\|_2\approx10000\cdot10^{-6}=0.01$, which dominates the actual error $0.007071$.`,
                        t`The residual is $r=b-A\hat x=(0,-0.001)$ with $\|r\|_2=0.001$, and $\|A^{-1}\|_2=10$. Thus the exact residual bound is $10\cdot0.001/\sqrt2\approx0.007071$, while the coarser bound $\kappa_2(A)\|r\|_2/\|b\|_2$ is again about $0.01$.`,
                    ],
                    result: t`$\kappa_2(A)=10000$; relative $b$-error $\approx10^{-6}$, relative $x$-error $\approx0.007071$; forward bound $\approx0.01$, matching the residual bound scale.`,
                },
                {
                    title: "Error amplification with a non-unit exact solution",
                    prompt: t`Let $A=\operatorname{diag}(10,1)$ and $b=(20,1)^T$, so $x=(2,1)^T$. Perturb $b$ to $b+\delta b$ with $\delta b=(0,0.1)^T$. Compute $\kappa_2(A)$, the relative errors of $b$ and $x$, and compare with the forward-error and residual bounds.`,
                    hint: t`Here $\|x\|_2=\sqrt5$ is not $\sqrt2$; the perturbed solution is $\hat x=(2,1.1)$.`,
                    steps: [
                        t`The singular values are $10$ and $1$, so $\kappa_2(A)=10$. With $\|b\|_2=\sqrt{401}$, $\|\delta b\|_2=0.1$, the relative $b$-error is $0.1/\sqrt{401}\approx0.004994$.`,
                        t`The exact solution is $x=(2,1)$ and $\hat x=(2,1.1)$, so $\delta x=(0,0.1)$ and $\|\delta x\|_2/\|x\|_2=0.1/\sqrt5\approx0.04472$.`,
                        t`The forward-error bound is $\kappa_2(A)\|\delta b\|_2/\|b\|_2=1/\sqrt{401}\approx0.04994$, and $0.04472\le0.04994$.`,
                        t`The residual is $r=b-A\hat x=(0,-0.1)$ with $\|r\|_2=0.1$ and $\|A^{-1}\|_2=1$; the exact residual bound gives $0.1/\sqrt5\approx0.04472$, while $\kappa_2(A)\|r\|_2/\|b\|_2=1/\sqrt{401}\approx0.04994$.`,
                    ],
                    result: t`$\kappa_2(A)=10$; relative $b$-error $\approx0.004994$, relative $x$-error $\approx0.04472$; forward bound $\approx0.04994$, with the exact residual bound equal to $0.04472$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Condition numbers in three norms for a shear with entry two",
                prompt: t`For $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, compute $\kappa_2(A)$, $\kappa_1(A)$ and $\kappa_\infty(A)$.`,
                hint: t`Use $A^{-1}=\begin{pmatrix}1&-2\\0&1\end{pmatrix}$ and $A^TA=\begin{pmatrix}1&2\\2&5\end{pmatrix}$ with determinant $1$.`,
                steps: [
                    t`$A^{-1}=\begin{pmatrix}1&-2\\0&1\end{pmatrix}$. For the 1-norm, the column sums of $A$ are $1$ and $3$, and those of $A^{-1}$ are $1$ and $3$, so $\|A\|_1=\|A^{-1}\|_1=3$ and $\kappa_1(A)=9$.`,
                    t`For the infinity-norm, the row sums of $A$ are $3$ and $1$, and those of $A^{-1}$ are $3$ and $1$, so $\|A\|_\infty=\|A^{-1}\|_\infty=3$ and $\kappa_\infty(A)=9$.`,
                    t`$A^TA=\begin{pmatrix}1&2\\2&5\end{pmatrix}$ has trace $6$ and determinant $1$, so its eigenvalues are $3\pm2\sqrt2$; the singular values are $\sqrt{3+2\sqrt2}=1+\sqrt2$ and $\sqrt{3-2\sqrt2}=\sqrt2-1$.`,
                    t`Their ratio is $\kappa_2(A)=\frac{1+\sqrt2}{\sqrt2-1}=(1+\sqrt2)^2=3+2\sqrt2\approx5.828$.`,
                ],
                result: t`$\kappa_2(A)=3+2\sqrt2\approx5.828$ and $\kappa_1(A)=\kappa_\infty(A)=9$.`,
            },
            {
                title: "Condition numbers in three norms for a symmetric matrix of determinant one",
                prompt: t`For $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$, compute $\kappa_2(A)$, $\kappa_1(A)$ and $\kappa_\infty(A)$.`,
                hint: t`Use the symmetric inverse $A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$ and the fact that $A$ is symmetric positive definite with determinant $1$.`,
                steps: [
                    t`Since $\det A=2-1=1$, $A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$. The column sums of $A$ are $3$ and $2$, so $\|A\|_1=3$; the column sums of $A^{-1}$ are $2$ and $3$, so $\|A^{-1}\|_1=3$. Hence $\kappa_1(A)=9$.`,
                    t`Because both matrices are symmetric, their row sums match their column sums, so $\|A\|_\infty=\|A^{-1}\|_\infty=3$ and $\kappa_\infty(A)=9$.`,
                    t`For the 2-norm, $A^TA=A^2$ has eigenvalues the squares of those of $A$; the eigenvalues of $A$ are $\frac{3\pm\sqrt5}{2}$, both positive.`,
                    t`Thus the singular values of $A$ are $\frac{3+\sqrt5}{2}$ and $\frac{3-\sqrt5}{2}$, and because their product is $\det A=1$, the ratio is $\kappa_2(A)=\left(\frac{3+\sqrt5}{2}\right)^2=\frac{7+3\sqrt5}{2}\approx6.854$.`,
                ],
                result: t`$\kappa_2(A)=\frac{7+3\sqrt5}{2}\approx6.854$ and $\kappa_1(A)=\kappa_\infty(A)=9$.`,
            },
            {
                title: "Condition numbers in three norms for a shear with entry three",
                prompt: t`For $A=\begin{pmatrix}1&3\\0&1\end{pmatrix}$, compute $\kappa_2(A)$, $\kappa_1(A)$ and $\kappa_\infty(A)$.`,
                hint: t`Use $A^{-1}=\begin{pmatrix}1&-3\\0&1\end{pmatrix}$ and $A^TA=\begin{pmatrix}1&3\\3&10\end{pmatrix}$, whose determinant is $1$.`,
                steps: [
                    t`$A^{-1}=\begin{pmatrix}1&-3\\0&1\end{pmatrix}$. The column sums of both $A$ and $A^{-1}$ are $1$ and $4$, so $\|A\|_1=\|A^{-1}\|_1=4$ and $\kappa_1(A)=16$.`,
                    t`The row sums of both $A$ and $A^{-1}$ are $4$ and $1$, so $\|A\|_\infty=\|A^{-1}\|_\infty=4$ and $\kappa_\infty(A)=16$.`,
                    t`$A^TA=\begin{pmatrix}1&3\\3&10\end{pmatrix}$ has trace $11$ and determinant $1$, so its eigenvalues are $\frac{11\pm\sqrt{117}}{2}=\frac{11\pm3\sqrt{13}}{2}$.`,
                    t`The singular values are the square roots of these eigenvalues, and because their product is $1$, $\kappa_2(A)=\frac{\sigma_{\max}}{\sigma_{\min}}=\sigma_{\max}^2=\frac{11+3\sqrt{13}}{2}\approx10.908$.`,
                ],
                result: t`$\kappa_2(A)=\frac{11+3\sqrt{13}}{2}\approx10.908$ and $\kappa_1(A)=\kappa_\infty(A)=16$.`,
            },
        ],
        pitfalls: [
            t`Using the condition number as an exact error formula: $\kappa(A)$ is a worst-case amplification factor, and actual errors also depend on the direction of the perturbation and on $\|x\|$ versus $\|b\|$.`,
            t`Confusing a small residual with a small forward error: $r=b-A\hat x$ can be tiny while $\hat x$ is far from $x$ when $\kappa(A)$ is large; the bound includes $\kappa(A)\|r\|/\|b\|$.`,
            t`Computing $\kappa_2(A)$ as $|\lambda_{\max}(A)|/|\lambda_{\min}(A)|$ for a general matrix: this is valid for normal matrices, while the correct formula is $\sigma_{\max}(A)/\sigma_{\min}(A)$ for all invertible matrices.`,
        ],
        coding: [
            {
                title: "Coding lab: Condition number in 1- and infinity-norm",
                prompt: t`Implement solve(a, b, c, d) returning $(\kappa_1(A),\kappa_\infty(A))$ for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, each rounded to 6 decimals. Return None if $|\det(A)|\le10^{-12}$. Use $A^{-1}=\frac1{\det(A)}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ and the column-sum and row-sum formulas for the induced norms.`,
                language: "python",
                starter: t`def solve(a, b, c, d):
    # Return (kappa_1, kappa_inf) rounded to 6 decimals, or None
    pass
`,
                solution: t`def solve(a, b, c, d):
    det = a * d - b * c
    if abs(det) <= 1e-12:
        return None
    norm1_a = max(abs(a) + abs(c), abs(b) + abs(d))
    norm1_inv = max(abs(d) + abs(c), abs(b) + abs(a)) / abs(det)
    norminf_a = max(abs(a) + abs(b), abs(c) + abs(d))
    norminf_inv = max(abs(d) + abs(b), abs(c) + abs(a)) / abs(det)
    return (round(norm1_a * norm1_inv, 6), round(norminf_a * norminf_inv, 6))
`,
                hint: t`The norms of $A^{-1}$ can be read from the adjugate entries divided by $|\det|$; multiply the corresponding norms of $A$ and $A^{-1}$.`,
                checks: [
                    t`Returns None for singular matrices.`,
                    t`Returns a pair of floats rounded to 6 decimals.`,
                    t`solve(1, 1, 0, 1) returns (4.0, 4.0) and solve(2, 0, 0, 1) returns (2.0, 2.0).`,
                ],
            },
            {
                title: "Coding lab: Spectral condition number of a 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d) returning $\kappa_2(A)=\sigma_{\max}/\sigma_{\min}$ for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, rounded to 6 decimals. Compute singular values from $F=a^2+b^2+c^2+d^2$ and $D=ad-bc$ using the squared-singular-value formula. Return None if $\sigma_{\min}\le10^{-12}$.`,
                language: "python",
                starter: t`import math

def solve(a, b, c, d):
    # Return kappa_2 rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(a, b, c, d):
    f = a * a + b * b + c * c + d * d
    det = a * d - b * c
    disc = max(0.0, f * f - 4.0 * det * det)
    root = math.sqrt(disc)
    s1 = math.sqrt(max(0.0, (f + root) / 2.0))
    s2 = math.sqrt(max(0.0, (f - root) / 2.0))
    if s2 <= 1e-12:
        return None
    return round(s1 / s2, 6)
`,
                hint: t`Use the singular values from the invariants rather than eigenvalues; reject the matrix when the smaller singular value is at most 1e-12.`,
                checks: [
                    t`Returns None for singular matrices.`,
                    t`Returns a float at least 1 rounded to 6 decimals.`,
                    t`solve(2, 0, 0, 1) returns 2.0, solve(0, 1, 1, 0) returns 1.0, and solve(1, 2, 2, 4) returns None.`,
                ],
            },
            {
                title: "Coding lab: Forward error and relative residual",
                prompt: t`Implement solve(a, b, c, d, b1, b2, xh1, xh2) for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, right-hand side $(b_1,b_2)$, and approximate solution $\hat x=(xh_1,xh_2)$. Compute the exact solution $x=A^{-1}b$, the residual $r=b-A\hat x$, and return $(\|\hat x-x\|_2/\|x\|_2,\|r\|_2/\|b\|_2)$ rounded to 6 decimals. Return None if $|\det(A)|\le10^{-12}$ or $\|b\|_2=0$.`,
                language: "python",
                starter: t`import math

def solve(a, b, c, d, b1, b2, xh1, xh2):
    # Return (relative_forward_error, relative_residual) rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(a, b, c, d, b1, b2, xh1, xh2):
    det = a * d - b * c
    if abs(det) <= 1e-12:
        return None
    norm_b = math.hypot(b1, b2)
    if norm_b <= 1e-12:
        return None
    xe1 = (d * b1 - b * b2) / det
    xe2 = (-c * b1 + a * b2) / det
    norm_x = math.hypot(xe1, xe2)
    r1 = b1 - (a * xh1 + b * xh2)
    r2 = b2 - (c * xh1 + d * xh2)
    rel_fwd = math.hypot(xh1 - xe1, xh2 - xe2) / norm_x
    rel_res = math.hypot(r1, r2) / norm_b
    return (round(rel_fwd, 6), round(rel_res, 6))
`,
                hint: t`Solve for the exact $x$ first, then form the residual using $A\hat x$; use Euclidean norms for both ratios.`,
                checks: [
                    t`Returns None for singular $A$ or zero right-hand side.`,
                    t`Returns a pair of nonnegative floats rounded to 6 decimals.`,
                    t`solve(1, 0, 0, 1, 1, 0, 1.1, 0) returns (0.1, 0.1) and solve(10, 0, 0, 1, 10, 1, 1.1, 1) returns (0.070711, 0.099504).`,
                ],
            },
            {
                title: "Coding lab: Weyl eigenvalue perturbation check",
                prompt: t`Implement solve(a, b, d, ea, eb, ed) for symmetric $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$ and symmetric perturbation $E=\begin{pmatrix}ea&eb\\eb&ed\end{pmatrix}$. Compute the eigenvalues of $A$ and $A+E$ sorted ascending, form the maximum matching shift $\max_i|\lambda_i(A+E)-\lambda_i(A)|$, and form the spectral bound $\|E\|_2=\max_i|\mu_i(E)|$. Return $(\text{max shift},\|E\|_2)$ rounded to 6 decimals.`,
                language: "python",
                starter: t`import math

def solve(a, b, d, ea, eb, ed):
    # Return (max_shift, weyl_bound) rounded to 6 decimals
    pass
`,
                solution: t`import math

def eig_sorted(a, b, d):
    root = math.sqrt((a - d) ** 2 + 4.0 * b * b)
    lo = ((a + d) - root) / 2.0
    hi = ((a + d) + root) / 2.0
    return lo, hi

def solve(a, b, d, ea, eb, ed):
    lo1, hi1 = eig_sorted(a, b, d)
    lo2, hi2 = eig_sorted(a + ea, b + eb, d + ed)
    max_shift = max(abs(lo2 - lo1), abs(hi2 - hi1))
    elo, ehi = eig_sorted(ea, eb, ed)
    bound = max(abs(elo), abs(ehi))
    return (round(max_shift, 6), round(bound, 6))
`,
                hint: t`Sort both eigenvalue pairs consistently before subtracting, and for the complaint matrix $E$ take the largest absolute eigenvalue as its spectral norm.`,
                checks: [
                    t`Returns a pair of nonnegative floats rounded to 6 decimals.`,
                    t`Sorts eigenvalues of both matrices before matching.`,
                    t`solve(2, 1, 2, 0.1, 0, 0.1) returns (0.1, 0.1) and solve(3, 0, 1, 0, 1, 0) returns (0.414214, 1.0).`,
                ],
            },
        ],
    },
    "L7.5": {
        bridge: {"intro": "This lesson covers classical Hölder, Young and AM–GM inequalities, von Neumann trace inequalities, Loewner order properties, and harmonic-geometric-arithmetic matrix means. By the end, you should be able to apply Hölder, Young and AM–GM to vectors, matrices and traces, including sharp equality conditions. The only background assumed is vector spaces, matrices, eigenvalues and singular values from M3–M6; new notation is collected in the glossary below.", "assumes": ["You can use vector spaces, matrices, eigenvalues and singular values from M3–M6 when it appears in a calculation.", "You can identify the objects, hypotheses and conclusion in a short formal statement.", "You can substitute a simple example into a definition and check both sides.", "You can read notation such as “Conjugate exponents, Loewner order and matrix geometric mean” and say what it asserts."], "glossary": [{"term": "Young and Hölder", "meaning": "For $a,b \\ge 0$ and conjugate exponents $p,q > 1$ with $1/p + 1/q = 1$, Young's inequality states $ab \\le a^p/p + b^q/q$, with equality iff $a^p = b^q$. It implies Hölder's inequality for vectors: $\\sum_i |x_i y_i| \\le \\|x\\|_p\\|y\\|_q$, where $\\|x\\|_p = (\\sum_i |x_i|^p)^{1/p}$, with equality iff $|x_i|^p$ and $|y_i|^q$ are proportional (and the vectors have matching signs). The…"}, {"term": "AM–GM and weighted AM–GM", "meaning": "For $a_1, \\dots, a_n \\ge 0$, $\\left(\\prod_{i=1}^n a_i\\right)^{1/n} \\le \\frac{1}{n}\\sum_{i=1}^n a_i$, with equality iff all $a_i$ are equal. More generally, for weights $w_i \\ge 0$ with $\\sum_i w_i = 1$, $\\prod_i a_i^{w_i} \\le \\sum_i w_i a_i$. Taking weights $(1/p, 1/q)$ on $a^p$ and $b^q$ recovers Young's inequality."}, {"term": "Schatten and trace inequalities", "meaning": "For $A,B \\in \\mathbb{C}^{m \\times n}$ with singular values $\\sigma_1 \\ge \\dots \\ge \\sigma_r > 0$, von Neumann's trace inequality gives $|\\operatorname{tr}(A^* B)| \\le \\sum_i \\sigma_i(A)\\sigma_i(B)$, with equality when $A$ and $B$ have compatible ordered singular vector pairs. For $A \\in \\mathbb{C}^{m \\times k}$, $B \\in \\mathbb{C}^{k \\times n}$ and conjugate $p,q \\in…"}, {"term": "Hermitian trace form of von Neumann", "meaning": "If $A,B$ are Hermitian with eigenvalues ordered decreasingly, $\\lambda_1(A) \\ge \\dots \\ge \\lambda_n(A)$ and $\\mu_1(B) \\ge \\dots \\ge \\mu_n(B)$, then $\\operatorname{tr}(AB) \\le \\sum_{i=1}^n \\lambda_i(A)\\mu_i(B)$, with equality if $A$ and $B$ commute and share an ordered orthonormal eigenbasis. For PSD $A,B$ this yields $\\operatorname{tr}(AB) \\ge 0$, $0 \\le \\operatorname{tr}(AB)…"}, {"term": "Loewner order", "meaning": "For Hermitian matrices write $A \\succeq B$ iff $A - B \\succeq 0$; this is a partial order, not total. It is preserved by congruence: $A \\succeq B \\implies X^* A X \\succeq X^* B X$, and by positive scalar multiplication and addition; $\\operatorname{tr}$ is monotone. If $A \\succeq B \\succ 0$, then $A^{-1} \\preceq B^{-1}$ (inversion reverses the order). Squaring is not monotone…"}], "check": {"question": "Let $A$ and $B$ be Hermitian $2 \\times 2$ matrices with eigenvalues $3, 1$ and $2, 0$, respectively. What is the largest possible value of $\\operatorname{tr}(AB)$?", "answer": "(D) 6. By von Neumann's trace inequality, tr(AB) ≤ Σ λᵢ(A)μᵢ(B) with both lists sorted decreasingly: 3·2 + 1·0 = 6. Equality is attained when A and B commute and share an ordered orthonormal eigenbasis."}},
        deepDive: [{"heading": "What Hölder, Young, Trace Bounds and Means is really about", "paragraphs": ["Many inequalities used in analysis, probability and optimization are manifestations of a few convexity and rearrangement principles. Young's inequality yields Hölder and AM–GM; the same duality gives Schatten and von Neumann trace bounds via singular values. Positive semidefinite matrices carry a partial order (the Loewner order) compatible with congruences and traces, and the matrix geometric mean extends scalar AM–GM to positive definite matrices.", "“Conjugate exponents, Loewner order and matrix geometric mean” makes the assumptions explicit: Exponents $p,q \\in (1,\\infty)$ are conjugate if $1/p + 1/q = 1$. For Hermitian matrices $A,B \\in \\mathbb{C}^{n \\times n}$, the Loewner order $A \\succeq B$ means $A - B$ is positive semidefinite. For positive definite $A,B$, the matrix geometric mean is $A \\# B = A^{1/2}(A^{-1/2} B A^{-1/2})^{1/2} A^{1/2}$ and the harmonic mean is $2(A^{-1}+B^{-1})^{-1}$."]}, {"heading": "Reading “Young and Hölder” in a calculation", "paragraphs": ["The key formula, “Young and Hölder”, turns the definitions above into a procedure. The display reads $ab \\le \\frac{a^p}{p} + \\frac{b^q}{q}\\ (a,b \\ge 0), \\qquad \\sum_i |x_i y_i| \\le \\|x\\|_p\\|y\\|_q$. To use it, match each symbol to the object it denotes, check the stated hypotheses, and verify that the result still satisfies them.", "Worked example “Prove Hölder from Young and characterize equality” begins with: (a) Use Young's inequality to prove Hölder's inequality $\\sum_{i=1}^n |x_i y_i| \\le \\|x\\|_p\\|y\\|_q$ for conjugate exponents $p,q \\in (1,\\infty)$, handling the case of zero vectors. Follow each step against the display, then test the same procedure in Coding lab: Hölder inequality gap on a small input and compare the code output with your hand calculation."]}],
        exampleVariants: {"Verifying Hölder, von Neumann and matrix AM–GM numerically": [{"title": "Loewner order, inversion and matrix means (c)", "prompt": "(c) For $A = \\operatorname{diag}(4,1)$ and $B = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$, explain why $A \\# B \\ne (AB)^{1/2}$.", "hint": "For (a), congruence by $B^{-1/2}$ preserves the Loewner order. For (b), scalar harmonic mean is $2ab/(a+b)$ and scalar geometric mean is $\\sqrt{ab}$.", "steps": ["Here $AB = \\begin{pmatrix} 8 & 4 \\\\ 1 & 2 \\end{pmatrix}$ is not symmetric.", "If $(AB)^{1/2}$ were symmetric, then its square would also be symmetric, but its square is $AB$, a contradiction; hence $(AB)^{1/2}$ is not symmetric.", "On the other hand, $A \\# B = A^{1/2}(A^{-1/2} B A^{-1/2})^{1/2} A^{1/2}$ is symmetric positive definite by construction, so $A \\# B \\ne (AB)^{1/2}$."], "result": "The general harmonic-geometric-arithmetic inequality also holds for noncommuting positive definite matrices (the matrix AM–GM theorem), but its proof requires functional calculus or block-matrix techniques beyond the commuting reduction."}, {"title": "Loewner order, inversion and matrix means (b)", "prompt": "(b) Suppose $A,B \\succ 0$ commute, so they are simultaneously diagonalizable in an orthonormal basis. Reduce the harmonic, geometric and arithmetic matrix means to scalar formulas in that basis and prove $2(A^{-1}+B^{-1})^{-1} \\preceq A \\# B \\preceq \\frac{1}{2}(A+B)$.", "hint": ", scalar harmonic mean is $2ab/(a+b)$ and scalar geometric mean is $\\sqrt{ab}$.", "steps": ["In a common orthonormal eigenbasis, $A = \\operatorname{diag}(a_i)$ and $B = \\operatorname{diag}(b_i)$ with $a_i, b_i > 0$.", "Then $A^{-1} + B^{-1} = \\operatorname{diag}(a_i^{-1} + b_i^{-1})$, so $2(A^{-1}+B^{-1})^{-1} = \\operatorname{diag}\\left(\\frac{2a_i b_i}{a_i + b_i}\\right)$. Likewise $A^{-1/2} B A^{-1/2} = \\operatorname{diag}(b_i/a_i)$, and its principal square root is $\\operatorname{diag}(\\sqrt{b_i/a_i})$, so $A \\# B = \\operatorname{diag}(\\sqrt{a_i b_i})$.", "Finally $(A+B)/2 = \\operatorname{diag}((a_i+b_i)/2)$.", "For each $i$, $\\frac{2a_i b_i}{a_i+b_i} \\le \\sqrt{a_i b_i}$ is equivalent to $2\\sqrt{a_i b_i} \\le a_i + b_i$, which is AM–GM, and $\\sqrt{a_i b_i} \\le (a_i+b_i)/2$ is the same inequality; both become equalities iff $a_i = b_i$. Ordering holds entrywise in the common eigenbasis, so the matrix Loewner order follows (the diagonal difference has nonnegative entries)."], "result": "Ordering holds entrywise in the common eigenbasis, so the matrix Loewner order follows (the diagonal difference has nonnegative entries)."}, {"title": "Loewner order, inversion and matrix means (a)", "prompt": "(a) Prove that $A \\succeq B \\succ 0$ implies $A^{-1} \\preceq B^{-1}$.", "hint": ", congruence by $B^{-1/2}$ preserves the Loewner order. For", "steps": ["Since $A \\succeq B \\succ 0$, the matrix $C = B^{-1/2}(A - B)B^{-1/2}$ is positive semidefinite, and $A = B^{1/2}(I + C)B^{1/2}$.", "Therefore $A^{-1} = B^{-1/2}(I + C)^{-1}B^{-1/2}$.", "Because $C \\succeq 0$, every eigenvalue of $I + C$ is at least $1$, so every eigenvalue of $(I+C)^{-1}$ lies in $(0,1]$; hence $(I+C)^{-1} \\preceq I$."], "result": "Congruence by $B^{-1/2}$ preserves the Loewner order, giving $A^{-1} \\preceq B^{-1/2} I B^{-1/2} = B^{-1}$."}]},
        depthWorkedVariants: [{"title": "Prove Hölder from Young and characterize equality (a)", "prompt": "(a) Use Young's inequality to prove Hölder's inequality $\\sum_{i=1}^n |x_i y_i| \\le \\|x\\|_p\\|y\\|_q$ for conjugate exponents $p,q \\in (1,\\infty)$, handling the case of zero vectors.", "hint": "Set $X = \\|x\\|_p$, $Y = \\|y\\|_q$ and apply Young to $a_i = |x_i|/X$, $b_i = |y_i|/Y$: $a_i b_i \\le a_i^p/p + b_i^q/q$.", "steps": ["If $x = 0$ or $y = 0$ both sides are zero.", "Otherwise set $X = \\|x\\|_p > 0$, $Y = \\|y\\|_q > 0$, $a_i = |x_i|/X$, $b_i = |y_i|/Y$.", "Young's inequality gives $a_i b_i \\le \\frac{1}{p}a_i^p + \\frac{1}{q}b_i^q$ for each $i$.", "Summing, $\\sum_i a_i b_i \\le \\frac{1}{p}\\sum_i a_i^p + \\frac{1}{q}\\sum_i b_i^q = \\frac{1}{p} + \\frac{1}{q} = 1$. Multiplying by $XY$ proves $\\sum_i |x_i y_i| \\le XY = \\|x\\|_p\\|y\\|_q$."], "result": "Multiplying by $XY$ proves $\\sum_i |x_i y_i| \\le XY = \\|x\\|_p\\|y\\|_q$."}, {"title": "Prove Hölder from Young and characterize equality (b)", "prompt": "(b) Show that equality holds iff $|x_i|^p/\\|x\\|_p^p = |y_i|^q/\\|y\\|_q^q$ for every $i$.", "hint": "Set $X = \\|x\\|_p$, $Y = \\|y\\|_q$ and apply Young to $a_i = |x_i|/X$, $b_i = |y_i|/Y$: $a_i b_i \\le a_i^p/p + b_i^q/q$.", "steps": ["Equality in the sum requires equality in Young's inequality for every term: $a_i b_i = \\frac{1}{p}a_i^p + \\frac{1}{q}b_i^q$ for all $i$.", "By the equality condition in Young's inequality, this holds iff $a_i^p = b_i^q$ for every $i$ (including zero coordinates, so a zero coordinate in one vector forces the corresponding coordinate in the other to be zero)."], "result": "This is $|x_i|^p/X^p = |y_i|^q/Y^q$ for all $i$."}, {"title": "Prove Hölder from Young and characterize equality (c)", "prompt": "(c) Verify equality for $p = 3$, $q = 3/2$ and $x = y = (1,1,1)^T$.", "hint": "Set $X = \\|x\\|_p$, $Y = \\|y\\|_q$ and apply Young to $a_i = |x_i|/X$, $b_i = |y_i|/Y$: $a_i b_i \\le a_i^p/p + b_i^q/q$.", "steps": ["For $x = y = (1,1,1)^T$: left side $= 1 + 1 + 1 = 3$.", "$\\|x\\|_3 = (1^3+1^3+1^3)^{1/3} = 3^{1/3}$; $\\|y\\|_{3/2} = (1^{3/2}+1^{3/2}+1^{3/2})^{2/3} = (3)^{2/3} = 3^{2/3}$."], "result": "The product is $3^{1/3}3^{2/3} = 3$, so equality holds, consistent with $|x_i|^3 = |y_i|^{3/2} = 1$ for all $i$."}],
        pitfalls: ["Watch out: Hölder and Young require nonnegative quantities (or absolute values) and conjugate exponents; using $p = q = 1$ violates $1/p + 1/q = 1$, and $p = q = 2$ is the only self-dual finite case.", "Watch out: In von Neumann's inequality, eigenvalues and singular values must be sorted in the same decreasing order; mismatched orderings can give false bounds.", "Before applying “Conjugate exponents, Loewner order and matrix geometric mean”, check: exponents $p,q \\in (1,\\infty)$ are conjugate if $1/p + 1/q = 1$."],
        coding: [{"title": "Coding lab: Hölder inequality gap", "prompt": "Implement solve(a, b, p) for equal-length nonempty lists a, b and p > 1. Let q = p/(p-1). Return (dot_abs, holder_bound, gap) rounded to 6 decimals, where dot_abs = sum |a_i b_i|, holder_bound = ||a||_p ||b||_q, and gap = holder_bound - dot_abs. Raise ValueError when lengths differ, a list is empty, or p <= 1.", "language": "python", "starter": "def solve(a, b, p):\n    # Return (absolute dot product, Holder bound, gap)\n    pass\n", "solution": "def solve(a, b, p):\n    if not a or len(a) != len(b) or p <= 1:\n        raise ValueError('need equal nonempty lists and p > 1')\n    q = p / (p - 1.0)\n    dot = sum(abs(x * y) for x, y in zip(a, b))\n    na = sum(abs(x) ** p for x in a) ** (1.0 / p)\n    nb = sum(abs(y) ** q for y in b) ** (1.0 / q)\n    bound = na * nb\n    return round(dot, 6), round(bound, 6), round(bound - dot, 6)\n", "hint": "The dual exponent q satisfies 1/p + 1/q = 1. Sum |a_i b_i| for the left side, then form the two Lp norms and multiply them for the Hölder bound.", "checks": ["solve([1, 2], [3, 4], 2) returns (11.0, 11.18034, 0.18034).", "solve([1, 1], [1, 1], 2) returns (2.0, 2.0, 0.0).", "solve([1, 2], [1], 2) raises ValueError because the lengths differ."]}, {"title": "Coding lab: Young inequality gap", "prompt": "Implement solve(a, b, p) for a, b >= 0 and p > 1 with q = p/(p-1). Return (product, young_bound, gap) rounded to 6 decimals, where young_bound = a^p/p + b^q/q and gap = young_bound - a*b. Raise ValueError for negative inputs or p <= 1.", "language": "python", "starter": "def solve(a, b, p):\n    # Return (a*b, a^p/p + b^q/q, gap)\n    pass\n", "solution": "def solve(a, b, p):\n    if a < 0 or b < 0 or p <= 1:\n        raise ValueError('need a,b >= 0 and p > 1')\n    q = p / (p - 1.0)\n    product = a * b\n    bound = (a ** p) / p + (b ** q) / q\n    return round(product, 6), round(bound, 6), round(bound - product, 6)\n", "hint": "Compute the conjugate exponent q, evaluate the two power terms, and subtract the product from the bound. The gap is nonnegative by Young's inequality.", "checks": ["solve(1.0, 1.0, 2.0) returns (1.0, 1.0, 0.0).", "solve(2.0, 3.0, 2.0) returns (6.0, 6.5, 0.5).", "solve(-1.0, 1.0, 2.0) raises ValueError because inputs must be nonnegative."]}, {"title": "Coding lab: Frobenius condition number of a 2x2 matrix", "prompt": "Implement solve(a, b, c, d) for the matrix A = [[a, b], [c, d]]. Return (frobenius_norm, inverse_frobenius_norm, condition_number) rounded to 6 decimals, using ||A||_F * ||A^{-1}||_F. Raise ValueError when the determinant is zero.", "language": "python", "starter": "def solve(a, b, c, d):\n    # Return Frobenius norm, inverse Frobenius norm and condition number\n    pass\n", "solution": "import math\n\ndef solve(a, b, c, d):\n    det = a * d - b * c\n    if det == 0:\n        raise ValueError('matrix must be invertible')\n    frob = math.sqrt(a * a + b * b + c * c + d * d)\n    inv = [[d / det, -b / det], [-c / det, a / det]]\n    inv_frob = math.sqrt(sum(x * x for row in inv for x in row))\n    return round(frob, 6), round(inv_frob, 6), round(frob * inv_frob, 6)\n", "hint": "Compute the determinant first. The 2x2 inverse is (1/det)[[d,-b],[-c,a]]; take the square root of the sum of squared entries for each Frobenius norm and multiply.", "checks": ["solve(1, 2, 3, 4) returns (5.477226, 2.738613, 15.0).", "solve(2, 0, 0, 2) returns (2.828427, 0.707107, 2.0).", "solve(1, 2, 2, 4) raises ValueError because the determinant is zero."]}, {"title": "Coding lab: Eigenvalues of a symmetric 2x2 matrix", "prompt": "Implement solve(a, b, d) for the symmetric matrix A = [[a, b], [b, d]]. Return (lambda_max, lambda_min) rounded to 6 decimals, using ((a+d) +/- sqrt((a-d)^2 + 4b^2))/2.", "language": "python", "starter": "import math\n\ndef solve(a, b, d):\n    # Return the two eigenvalues of a symmetric 2x2 matrix\n    pass\n", "solution": "import math\n\ndef solve(a, b, d):\n    root = math.sqrt((a - d) ** 2 + 4.0 * b * b)\n    return round(((a + d) + root) / 2.0, 6), round(((a + d) - root) / 2.0, 6)\n", "hint": "For a symmetric 2x2 matrix the characteristic polynomial is lambda^2 - (a+d)lambda + (ad-b^2). Complete the square or use the quadratic formula to separate the larger and smaller roots.", "checks": ["solve(2, 1, 2) returns (3.0, 1.0).", "solve(1, 0, 4) returns (4.0, 1.0).", "solve(0, 1, 0) returns (1.0, -1.0)."]}],
    },
    "C7": {
        bridge: {"intro": "This lesson covers mixed review of quadratic forms and definiteness, Cholesky factorization, ellipsoids and whitening, matrix norms, condition numbers and perturbation bounds, trace inequalities and matrix means. By the end, you should be able to classify quadratic forms and positive definite matrices using eigenvalues, Sylvester's criterion, inertia and Cholesky factorization. The only background assumed is vector spaces, matrices, eigenvalues and singular values from M3–M6; new notation is collected in the glossary below.", "assumes": ["You can use vector spaces, matrices, eigenvalues and singular values from M3–M6 when it appears in a calculation.", "You can identify the objects, hypotheses and conclusion in a short formal statement.", "You can substitute a simple example into a definition and check both sides.", "You can follow a worked calculation line by line and compare it with the question."], "glossary": [{"term": "Core checklist", "meaning": "symmetric part of a quadratic form; positive (semi)definiteness; leading principal minors; inertia; Cholesky $A = LL^T$; ellipsoid semiaxes $1/\\sqrt{\\lambda_i}$ and volume $\\omega_n/\\sqrt{\\det A}$; generalized eigenproblem $Ax = \\lambda Bx$; simultaneous diagonalization via $B^{-1/2}$; spectral, Frobenius, nuclear and induced norms; condition number $\\kappa(A) =…"}, {"term": "Verification habits", "meaning": "check Cholesky by multiplying $L L^T$; verify $A \\succ 0$ via eigenvalues or leading minors, not just determinant/trace; for SPD matrices remember singular values equal eigenvalues; verify condition numbers in the stated norm; use consistently sorted eigenvalues/singular values in Weyl and von Neumann; check that Loewner differences are PSD rather than only checking diagonal entries."}, {"term": "Applied view", "meaning": "for a quadratic $f(x) = \\frac{1}{2}x^T H x - b^T x$ with $H \\succ 0$, the Hessian eigenvalues are squared semiaxis reciprocals of level ellipsoids and control gradient-descent convergence: fixed step $\\eta$ is stable for $0 < \\eta < 2/\\lambda_{\\max}(H)$, and the optimal constant step $\\eta = 2/(\\lambda_{\\max}+\\lambda_{\\min})$ yields worst-case contraction…"}], "check": {"question": "A symmetric positive definite matrix has eigenvalues $12$ and $3$. What is its 2-norm condition number $\\kappa_2$?", "answer": "(C) 4. For a symmetric positive definite matrix the singular values are its eigenvalues, so κ₂ = σmax/σmin = λmax/λmin = 12/3 = 4."}},
        deepDive: [{"heading": "What Quadratic Forms, Norms & Conditioning is really about", "paragraphs": ["This checkpoint integrates the geometry and analysis of positive definite matrices: definiteness tests and Cholesky factorization, ellipsoid geometry and whitening, norms and conditioning, perturbation bounds, and matrix inequalities. The applied analysis connects conditioning to the anisotropy of optimization landscapes and covariance structure: the ratio of extreme curvatures controls both confidence-ellipsoid shapes and the convergence speed of gradient descent.", "Keep the main objective in view throughout: Classify quadratic forms and positive definite matrices using eigenvalues, Sylvester's criterion, inertia and Cholesky factorization."]}, {"heading": "Reading “Sylvester and Cholesky” in a calculation", "paragraphs": ["The key formula, “Sylvester and Cholesky”, turns the definitions above into a procedure. The display reads $A \\succ 0 \\iff \\Delta_k > 0\\ (k=1,\\dots,n) \\iff A = L L^T,\\ L_{jj} > 0$. To use it, match each symbol to the object it denotes, check the stated hypotheses, and verify that the result still satisfies them.", "Worked example “Classify, factor, norm and condition a positive definite matrix” begins with: Let $B = \\begin{pmatrix} 4 & 1 \\\\ 1 & 4 \\end{pmatrix}$. Follow each step against the display, then test the same procedure in Coding lab: Young inequality gap on a small input and compare the code output with your hand calculation."]}],
        exampleVariants: {"Definiteness, Cholesky, norms, condition number and ellipsoid": [{"title": "Classify, factor, norm and condition a positive definite matrix (d)", "prompt": "Let $B = \\begin{pmatrix} 4 & 1 \\\\ 1 & 4 \\end{pmatrix}$. (d) Describe the semiaxes, directions and area of the ellipsoid $x^T B x \\le 1$.", "hint": "The eigenvalues solve $(4-\\lambda)^2 - 1 = 0$, giving $5$ and $3$; for Cholesky, $L_{11} = 2$, $L_{21} = 1/2$, and $L_{22} = \\sqrt{15/4}$.", "steps": ["In eigen-coordinates the inequality is $5y_1^2 + 3y_2^2 \\le 1$, so the semiaxis along $q_1 = \\frac{1}{\\sqrt2}(1,1)^T$ is $1/\\sqrt5$ and the semiaxis along $q_2 = \\frac{1}{\\sqrt2}(1,-1)^T$ is $1/\\sqrt3$."], "result": "The area is $\\pi/\\sqrt{\\det B} = \\pi/\\sqrt{15}$."}, {"title": "Classify, factor, norm and condition a positive definite matrix (a)", "prompt": "Let $B = \\begin{pmatrix} 4 & 1 \\\\ 1 & 4 \\end{pmatrix}$. (a) Classify $B$ using leading principal minors and find its eigenvalues and unit eigenvectors.", "hint": "The eigenvalues solve $(4-\\lambda)^2 - 1 = 0$, giving $5$ and $3$; for Cholesky, $L_{11} = 2$, $L_{21} = 1/2$, and $L_{22} = \\sqrt{15/4}$.", "steps": ["$\\Delta_1 = 4 > 0$ and $\\Delta_2 = 16 - 1 = 15 > 0$, so $B \\succ 0$ by Sylvester's criterion.", "Its characteristic polynomial is $(4-\\lambda)^2 - 1 = (\\lambda - 5)(\\lambda - 3)$, so $\\lambda_1 = 5$ and $\\lambda_2 = 3$."], "result": "Unit eigenvectors are $q_1 = \\frac{1}{\\sqrt2}(1,1)^T$ for $\\lambda_1 = 5$ and $q_2 = \\frac{1}{\\sqrt2}(1,-1)^T$ for $\\lambda_2 = 3$."}, {"title": "Classify, factor, norm and condition a positive definite matrix (b)", "prompt": "Let $B = \\begin{pmatrix} 4 & 1 \\\\ 1 & 4 \\end{pmatrix}$. (b) Compute its Cholesky factor $L$ and verify $B = L L^T$.", "hint": "The eigenvalues solve $(4-\\lambda)^2 - 1 = 0$, giving $5$ and $3$; for Cholesky, $L_{11} = 2$, $L_{21} = 1/2$, and $L_{22} = \\sqrt{15/4}$.", "steps": ["$L_{11} = \\sqrt4 = 2$, $L_{21} = B_{21}/L_{11} = 1/2$, and $L_{22} = \\sqrt{B_{22} - L_{21}^2} = \\sqrt{4 - 1/4} = \\sqrt{15/4} = \\frac{\\sqrt{15}}{2}$."], "result": "Thus $L = \\begin{pmatrix} 2 & 0 \\\\ 1/2 & \\sqrt{15}/2 \\end{pmatrix}$, and $L L^T = \\begin{pmatrix} 4 & 1 \\\\ 1 & \\frac14 + \\frac{15}{4} \\end{pmatrix} = \\begin{pmatrix} 4 & 1 \\\\ 1 & 4 \\end{pmatrix} = B$."}]},
        depthWorkedVariants: [{"title": "Applied: Hessian and covariance conditioning, anisotropy and gradient descent (a)", "prompt": "Let $C = \\begin{pmatrix} 5 & 3 \\\\ 3 & 5 \\end{pmatrix}$ be both the covariance matrix of centered data and the Hessian of the quadratic $f(x) = \\frac{1}{2}x^T C x - b^T x$. (a) Find the eigenvalues and orthonormal eigenvectors of $C$, its condition number $\\kappa_2(C)$, its anisotropy ratio, the fraction of total variance along the dominant principal direction, and the whitening transform $C^{-1/2}$.", "hint": "The eigenvalues of $C$ are $5 \\pm 3$, i.e. $8$ and $2$. Stable steps satisfy $|1-8\\eta| < 1$ and $|1-2\\eta| < 1$; minimize the maximum of these two absolute values.", "steps": ["$C$ is symmetric with trace $10$ and determinant $25 - 9 = 16$, so its eigenvalues are $8$ and $2$ (equivalently $(5-\\lambda)^2 - 9 = 0$).", "Unit eigenvectors: $q_8 = \\frac{1}{\\sqrt2}(1,1)^T$ and $q_2 = \\frac{1}{\\sqrt2}(1,-1)^T$. Thus $\\kappa_2(C) = \\lambda_{\\max}/\\lambda_{\\min} = 8/2 = 4$, and the anisotropy ratio is also $4$.", "Total variance is $\\operatorname{tr}(C) = 8 + 2 = 10$, so the top principal component captures $8/10 = 0.8$, or $80\\%$.", "Spectral decomposition: $C^{-1/2} = \\frac{1}{\\sqrt8}q_8q_8^T + \\frac{1}{\\sqrt2}q_2q_2^T$. Using $q_8q_8^T = \\frac12\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$ and $q_2q_2^T = \\frac12\\begin{pmatrix}1&-1\\\\-1&1\\end{pmatrix}$ gives $C^{-1/2} = \\frac{1}{4\\sqrt2}\\begin{pmatrix}3&-1\\\\-1&3\\end{pmatrix}$, which satisfies $C^{-1/2} C C^{-1/2} = I_2$."], "result": "Using $q_8q_8^T = \\frac12\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$ and $q_2q_2^T = \\frac12\\begin{pmatrix}1&-1\\\\-1&1\\end{pmatrix}$ gives $C^{-1/2} = \\frac{1}{4\\sqrt2}\\begin{pmatrix}3&-1\\\\-1&3\\end{pmatrix}$, which satisfies $C^{-1/2} C C^{-1/2} = I_2$."}, {"title": "Classify, factor, norm and condition a positive definite matrix (c)", "prompt": "Let $B = \\begin{pmatrix} 4 & 1 \\\\ 1 & 4 \\end{pmatrix}$. (c) Compute $\\|B\\|_2$, $\\|B\\|_F$, $\\|B\\|_*$, $\\|B\\|_1$, $\\|B\\|_\\infty$ and $\\kappa_2(B)$.", "hint": "The eigenvalues solve $(4-\\lambda)^2 - 1 = 0$, giving $5$ and $3$; for Cholesky, $L_{11} = 2$, $L_{21} = 1/2$, and $L_{22} = \\sqrt{15/4}$.", "steps": ["Since $B$ is SPD, its singular values are $5$ and $3$.", "Therefore $\\|B\\|_2 = 5$, $\\|B\\|_F = \\sqrt{4^2+1^2+1^2+4^2} = \\sqrt{34}$, and $\\|B\\|_* = 5 + 3 = 8$.", "Every column sum of absolute values is $4+1 = 5$ and every row sum is $5$, so $\\|B\\|_1 = \\|B\\|_\\infty = 5$."], "result": "Finally $\\kappa_2(B) = \\sigma_{\\max}/\\sigma_{\\min} = 5/3$."}, {"title": "Applied: Hessian and covariance conditioning, anisotropy and gradient descent (c)", "prompt": "Let $C = \\begin{pmatrix} 5 & 3 \\\\ 3 & 5 \\end{pmatrix}$ be both the covariance matrix of centered data and the Hessian of the quadratic $f(x) = \\frac{1}{2}x^T C x - b^T x$. (c) Explain in one paragraph how this illustrates the effect of conditioning on optimization landscapes.", "hint": "The eigenvalues of $C$ are $5 \\pm 3$, i.e. $8$ and $2$. Stable steps satisfy $|1-8\\eta| < 1$ and $|1-2\\eta| < 1$; minimize the maximum of these two absolute values.", "steps": ["The condition number $4$ measures the ratio of largest to smallest curvature: the level ellipsoids are stretched, with high-curvature direction $q_8$ and low-curvature direction $q_2$; gradient descent contracts error at different rates along the two eigendirections unless the step is chosen to balance them."], "result": "For larger $\\kappa$, the optimal worst-case factor $(\\kappa-1)/(\\kappa+1)$ approaches $1$, slowing progress along low-curvature directions even though the problem is convex; preconditioning or whitening with $C^{-1/2}$ maps the problem to condition number $1$ and removes this anisotropy."}],
        pitfalls: ["Watch out: Sylvester's criterion with leading principal minors is for positive definiteness only; positive semidefiniteness requires all principal minors to be nonnegative.", "Watch out: For symmetric matrices singular values are absolute values of eigenvalues, not eigenvalues themselves when signs differ.", "In the coding lab, verify that solve(1.0, 1.0, 2.0) returns (1.0, 1.0, 0.0)."],
        coding: [{"title": "Coding lab: Young inequality gap", "prompt": "Implement solve(a, b, p) for a, b >= 0 and p > 1 with q = p/(p-1). Return (product, young_bound, gap) rounded to 6 decimals, where young_bound = a^p/p + b^q/q and gap = young_bound - a*b. Raise ValueError for negative inputs or p <= 1.", "language": "python", "starter": "def solve(a, b, p):\n    # Return (a*b, a^p/p + b^q/q, gap)\n    pass\n", "solution": "def solve(a, b, p):\n    if a < 0 or b < 0 or p <= 1:\n        raise ValueError('need a,b >= 0 and p > 1')\n    q = p / (p - 1.0)\n    product = a * b\n    bound = (a ** p) / p + (b ** q) / q\n    return round(product, 6), round(bound, 6), round(bound - product, 6)\n", "hint": "Compute the conjugate exponent q, evaluate the two power terms, and subtract the product from the bound. The gap is nonnegative by Young's inequality.", "checks": ["solve(1.0, 1.0, 2.0) returns (1.0, 1.0, 0.0).", "solve(2.0, 3.0, 2.0) returns (6.0, 6.5, 0.5).", "solve(-1.0, 1.0, 2.0) raises ValueError because inputs must be nonnegative."]}, {"title": "Coding lab: Frobenius condition number of a 2x2 matrix", "prompt": "Implement solve(a, b, c, d) for the matrix A = [[a, b], [c, d]]. Return (frobenius_norm, inverse_frobenius_norm, condition_number) rounded to 6 decimals, using ||A||_F * ||A^{-1}||_F. Raise ValueError when the determinant is zero.", "language": "python", "starter": "def solve(a, b, c, d):\n    # Return Frobenius norm, inverse Frobenius norm and condition number\n    pass\n", "solution": "import math\n\ndef solve(a, b, c, d):\n    det = a * d - b * c\n    if det == 0:\n        raise ValueError('matrix must be invertible')\n    frob = math.sqrt(a * a + b * b + c * c + d * d)\n    inv = [[d / det, -b / det], [-c / det, a / det]]\n    inv_frob = math.sqrt(sum(x * x for row in inv for x in row))\n    return round(frob, 6), round(inv_frob, 6), round(frob * inv_frob, 6)\n", "hint": "Compute the determinant first. The 2x2 inverse is (1/det)[[d,-b],[-c,a]]; take the square root of the sum of squared entries for each Frobenius norm and multiply.", "checks": ["solve(1, 2, 3, 4) returns (5.477226, 2.738613, 15.0).", "solve(2, 0, 0, 2) returns (2.828427, 0.707107, 2.0).", "solve(1, 2, 2, 4) raises ValueError because the determinant is zero."]}, {"title": "Coding lab: Eigenvalues of a symmetric 2x2 matrix", "prompt": "Implement solve(a, b, d) for the symmetric matrix A = [[a, b], [b, d]]. Return (lambda_max, lambda_min) rounded to 6 decimals, using ((a+d) +/- sqrt((a-d)^2 + 4b^2))/2.", "language": "python", "starter": "import math\n\ndef solve(a, b, d):\n    # Return the two eigenvalues of a symmetric 2x2 matrix\n    pass\n", "solution": "import math\n\ndef solve(a, b, d):\n    root = math.sqrt((a - d) ** 2 + 4.0 * b * b)\n    return round(((a + d) + root) / 2.0, 6), round(((a + d) - root) / 2.0, 6)\n", "hint": "For a symmetric 2x2 matrix the characteristic polynomial is lambda^2 - (a+d)lambda + (ad-b^2). Complete the square or use the quadratic formula to separate the larger and smaller roots.", "checks": ["solve(2, 1, 2) returns (3.0, 1.0).", "solve(1, 0, 4) returns (4.0, 1.0).", "solve(0, 1, 0) returns (1.0, -1.0)."]}, {"title": "Coding lab: Hölder inequality gap", "prompt": "Implement solve(a, b, p) for equal-length nonempty lists a, b and p > 1. Let q = p/(p-1). Return (dot_abs, holder_bound, gap) rounded to 6 decimals, where dot_abs = sum |a_i b_i|, holder_bound = ||a||_p ||b||_q, and gap = holder_bound - dot_abs. Raise ValueError when lengths differ, a list is empty, or p <= 1.", "language": "python", "starter": "def solve(a, b, p):\n    # Return (absolute dot product, Holder bound, gap)\n    pass\n", "solution": "def solve(a, b, p):\n    if not a or len(a) != len(b) or p <= 1:\n        raise ValueError('need equal nonempty lists and p > 1')\n    q = p / (p - 1.0)\n    dot = sum(abs(x * y) for x, y in zip(a, b))\n    na = sum(abs(x) ** p for x in a) ** (1.0 / p)\n    nb = sum(abs(y) ** q for y in b) ** (1.0 / q)\n    bound = na * nb\n    return round(dot, 6), round(bound, 6), round(bound - dot, 6)\n", "hint": "The dual exponent q satisfies 1/p + 1/q = 1. Sum |a_i b_i| for the left side, then form the two Lp norms and multiply them for the Hölder bound.", "checks": ["solve([1, 2], [3, 4], 2) returns (11.0, 11.18034, 0.18034).", "solve([1, 1], [1, 1], 2) returns (2.0, 2.0, 0.0).", "solve([1, 2], [1], 2) raises ValueError because the lengths differ."]}],
    },
};

