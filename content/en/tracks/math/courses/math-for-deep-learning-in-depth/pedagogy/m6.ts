import type { LessonPedagogy } from "@/lib/course/pedagogy";

const t = String.raw;

export const m6Pedagogy: Record<string, LessonPedagogy> = {
    "L6.1": {
        bridge: {
            intro: t`An eigenvector is a direction that a matrix sends back to itself, only stretched or shrunk; its eigenvalue is the stretch factor. This lesson turns that geometric idea into a reliable computation: find eigenvalues from the characteristic polynomial, describe all eigenvectors for each eigenvalue as a subspace, and decide when a matrix can be expressed as $A=PDP^{-1}$. The only tools required are small linear systems, determinants and matrix multiplication.`,
            assumes: [
                t`You can solve quadratic equations by factoring and compute the determinant and inverse of a $2\times2$ matrix.`,
                t`You can solve homogeneous linear systems and write their solution sets in parametric form.`,
                t`You can multiply matrices and check whether two vectors are linearly independent.`,
                t`You know that a matrix is invertible exactly when its determinant is nonzero.`,
            ],
            glossary: [
                { term: "Eigenvalue and eigenvector", meaning: t`A scalar $\lambda$ and a nonzero vector $v$ such that $Av=\lambda v$.` },
                { term: "Characteristic polynomial", meaning: t`The polynomial $p(\lambda)=\det(A-\lambda I)$; its roots are the eigenvalues of $A$.` },
                { term: "Eigenspace", meaning: t`The null space of $A-\lambda I$, consisting of all eigenvectors for $\lambda$ together with the zero vector.` },
                { term: "Multiplicity", meaning: t`The algebraic multiplicity is the root multiplicity of $\lambda$ in the characteristic polynomial; the geometric multiplicity is the dimension of its eigenspace.` },
                { term: "Diagonalizable matrix", meaning: t`A matrix that can be written $A=PDP^{-1}$ with $P$ invertible and $D$ diagonal.` },
            ],
            check: {
                question: t`For $A=\begin{pmatrix}3&1\\0&2\end{pmatrix}$, find the eigenvalues, one eigenvector for each, and decide whether $A$ is diagonalizable.`,
                answer: t`Because $A$ is upper triangular, its eigenvalues are the diagonal entries $3$ and $2$. From $A-3I=\begin{pmatrix}0&1\\0&-1\end{pmatrix}$, eigenvectors for $3$ satisfy $v_2=0$, so $v=(1,0)$. From $A-2I=\begin{pmatrix}1&1\\0&0\end{pmatrix}$, eigenvectors for $2$ satisfy $v_1+v_2=0$, so $v=(1,-1)$. The two eigenvectors are linearly independent, so $A$ is diagonalizable.`,
            },
        },
        deepDive: [
            {
                heading: "Eigenvectors are null spaces, not lucky guesses",
                paragraphs: [
                    t`The equation $Av=\lambda v$ with $v\ne0$ is equivalent to $(A-\lambda I)v=0$, which has a nonzero solution exactly when $A-\lambda I$ is singular. Thus the eigenvalues are the roots of $\det(A-\lambda I)=0$. Once an eigenvalue is known, its eigenvectors are precisely the nonzero vectors in the null space of $A-\lambda I$; solving a linear system produces a basis, and scaling any basis vector still gives an eigenvector. For a $2\times2$ matrix, $\det(A-\lambda I)=\lambda^2-\operatorname{tr}(A)\lambda+\det(A)$, so the trace equals the sum of eigenvalues and the determinant equals their product.`,
                    t`Summing the dimensions of the eigenspaces gives a quick diagnostic. If a matrix has $n$ distinct eigenvalues, eigenvectors chosen from different eigenspaces are automatically linearly independent: a dependence of minimal length would let $A$ act on it and produce a difference involving distinct eigenvalues, forcing a shorter dependence and a contradiction. Hence $n$ distinct eigenvalues always yield an eigenbasis. A repeated eigenvalue is more delicate; its eigenspace dimension may be smaller than its algebraic multiplicity, and the missing directions are exactly what prevents diagonalization.`,
                ],
            },
            {
                heading: "Diagonalization is an eigenbasis in matrix form",
                paragraphs: [
                    t`If the columns of $P$ are eigenvectors $v_1,\dots,v_n$ and $D=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$ lists the matching eigenvalues in the same order, then $AP=PD$ column by column. When $P$ is invertible, this gives $A=PDP^{-1}$. Conversely, any such factorization exhibits the columns of $P$ as eigenvectors and the diagonal entries of $D$ as the corresponding eigenvalues. The order of columns in $P$ and diagonal entries in $D$ must match, and a quick check is to verify $AP=PD$ directly instead of inverting $P$.`,
                    t`Diagonalizability is equivalent to having an eigenbasis, or equivalently to every eigenspace having geometric multiplicity equal to algebraic multiplicity. For a repeated eigenvalue, always solve for the eigenspace before deciding: a scalar matrix such as $3I$ has algebraic and geometric multiplicity $2$ and is already diagonal, while a Jordan block such as $\begin{pmatrix}3&1\\0&3\end{pmatrix}$ has algebraic multiplicity $2$ but geometric multiplicity $1$ and is not diagonalizable. Over the real numbers, a matrix whose characteristic polynomial has nonreal roots is not diagonalizable into real diagonal form even if those roots are distinct.`,
                ],
            },
        ],
        exampleVariants: {
            "A defective matrix and a diagonalizable matrix": [
                {
                    title: "A Jordan block against a symmetric matrix",
                    prompt: t`For $A=\begin{pmatrix}5&1\\0&5\end{pmatrix}$, find the eigenvalues and their algebraic and geometric multiplicities and decide whether $A$ is diagonalizable. Do the same for $B=\begin{pmatrix}3&1\\1&3\end{pmatrix}$.`,
                    hint: t`Use the triangular form for $A$ and the trace-determinant identities for $B$.`,
                    steps: [
                        t`$A$ is upper triangular with diagonal entries $5,5$, so $\lambda=5$ has algebraic multiplicity $2$.`,
                        t`$A-5I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ has null space spanned by $(1,0)$, so the geometric multiplicity is $1$; therefore $A$ is defective and not diagonalizable.`,
                        t`For $B$, $\operatorname{tr}(B)=6$ and $\det(B)=8$, so $\lambda^2-6\lambda+8=(\lambda-4)(\lambda-2)=0$, giving distinct eigenvalues $4$ and $2$.`,
                        t`Distinct eigenvalues give two independent eigenvectors, so $B$ is diagonalizable, with eigenbasis $(1,1)$ for $4$ and $(1,-1)$ for $2$.`,
                    ],
                    result: t`$A$ has $\lambda=5$ with algebraic multiplicity $2$ and geometric multiplicity $1$, so it is not diagonalizable. $B$ has eigenvalues $4,2$ and is diagonalizable.`,
                },
                {
                    title: "A scalar matrix against a defective shift",
                    prompt: t`For $A=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$ and $B=\begin{pmatrix}-1&2\\0&-1\end{pmatrix}$, compare algebraic and geometric multiplicities and decide diagonalizability.`,
                    hint: t`A scalar multiple of the identity has a full-dimensional eigenspace; a nonzero off-diagonal entry reduces it.`,
                    steps: [
                        t`For $A=-I$, the only eigenvalue is $\lambda=-1$ with algebraic multiplicity $2$, and $A+I=0$, so the eigenspace is all of $\mathbb{R}^2$ and the geometric multiplicity is $2$.`,
                        t`Thus $A$ is already diagonal and is diagonalizable (with $P=I$).`,
                        t`For $B$, $B+I=\begin{pmatrix}0&2\\0&0\end{pmatrix}$ has null space spanned by $(1,0)$, so $\lambda=-1$ has geometric multiplicity $1$ while its algebraic multiplicity is $2$.`,
                        t`Because the geometric multiplicity is smaller, $B$ has only one independent eigenvector and is not diagonalizable.`,
                    ],
                    result: t`$A$ is diagonalizable with algebraic and geometric multiplicities both $2$; $B$ has multiplicities $2$ and $1$ and is not diagonalizable.`,
                },
                {
                    title: "A nilpotent matrix and a reflection",
                    prompt: t`For $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ and $B=\begin{pmatrix}0&2\\2&0\end{pmatrix}$, find eigenvalues and multiplicities and decide diagonalizability.`,
                    hint: t`The characteristic polynomial of $A$ is $\lambda^2$; for $B$, use the trace $0$ and determinant $-4$.`,
                    steps: [
                        t`$A$ is strictly upper triangular, so $\lambda=0$ has algebraic multiplicity $2$.`,
                        t`$A-0I=A$ has null space spanned by $(1,0)$, so the geometric multiplicity is $1$; $A$ is not diagonalizable.`,
                        t`For $B$, $\det(B-\lambda I)=\lambda^2-4$, so the eigenvalues are $2$ and $-2$, each of algebraic multiplicity $1$.`,
                        t`The eigenvectors $(1,1)$ and $(1,-1)$ are independent, so $B$ is diagonalizable.`,
                    ],
                    result: t`$A$ has $\lambda=0$ with multiplicities $2$ and $1$ and is not diagonalizable. $B$ has distinct eigenvalues $\pm2$ and is diagonalizable.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Diagonalizing with eigenvalues five and two",
                prompt: t`Let $A=\begin{pmatrix}3&1\\2&4\end{pmatrix}$. Find its eigenvalues and a basis for each eigenspace, construct a diagonalization $A=PDP^{-1}$, and verify the trace and determinant identities.`,
                hint: t`Compute the trace $7$ and determinant $10$, factor $\lambda^2-7\lambda+10$, then solve $(A-\lambda I)v=0$.`,
                steps: [
                    t`$\operatorname{tr}(A)=7$ and $\det(A)=12-2=10$, so $\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$, giving eigenvalues $5$ and $2$.`,
                    t`$A-5I=\begin{pmatrix}-2&1\\2&-1\end{pmatrix}$ gives $-2v_1+v_2=0$, so an eigenvector is $(1,2)$. $A-2I=\begin{pmatrix}1&1\\2&2\end{pmatrix}$ gives $v_1+v_2=0$, so an eigenvector is $(1,-1)$.`,
                    t`Take $P=\begin{pmatrix}1&1\\2&-1\end{pmatrix}$ and $D=\begin{pmatrix}5&0\\0&2\end{pmatrix}$. Since $\det(P)=-3\ne0$, $P$ is invertible and $A=PDP^{-1}$.`,
                    t`Check $AP=PD$: multiplying $A$ by the columns of $P$ gives $(5,10)$ and $(2,-2)$, matching $5(1,2)$ and $2(1,-1)$, so $AP=PD=PD$.`,
                    t`The diagonal entries sum to $5+2=7=\operatorname{tr}(A)$ and multiply to $5\cdot2=10=\det(A)$, confirming the identities.`,
                ],
                result: t`Eigenvalues $5,2$ with bases $(1,2)$ and $(1,-1)$; $P=\begin{pmatrix}1&1\\2&-1\end{pmatrix}$, $D=\operatorname{diag}(5,2)$, and $A=PDP^{-1}$.`,
            },
            {
                title: "Diagonalizing a symmetric matrix with eigenvalues seven and three",
                prompt: t`Let $A=\begin{pmatrix}5&2\\2&5\end{pmatrix}$. Find its eigenvalues and a basis for each eigenspace, construct a diagonalization $A=PDP^{-1}$, and verify the trace and determinant identities.`,
                hint: t`Here $\operatorname{tr}(A)=10$ and $\det(A)=21$; factor $\lambda^2-10\lambda+21$.`,
                steps: [
                    t`$\operatorname{tr}(A)=10$ and $\det(A)=25-4=21$, so $(\lambda-7)(\lambda-3)=0$ and the eigenvalues are $7$ and $3$.`,
                    t`$A-7I=\begin{pmatrix}-2&2\\2&-2\end{pmatrix}$ gives $v_1=v_2$, so $(1,1)$ spans the eigenspace for $7$. $A-3I=\begin{pmatrix}2&2\\2&2\end{pmatrix}$ gives $v_1+v_2=0$, so $(1,-1)$ spans the eigenspace for $3$.`,
                    t`Set $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ and $D=\begin{pmatrix}7&0\\0&3\end{pmatrix}$. Then $\det(P)=-2\ne0$ and $AP=PD$, hence $A=PDP^{-1}$.`,
                    t`The identities hold: $7+3=10=\operatorname{tr}(A)$ and $7\cdot3=21=\det(A)$.`,
                ],
                result: t`Eigenvalues $7,3$ with bases $(1,1)$ and $(1,-1)$; $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $D=\operatorname{diag}(7,3)$, and $A=PDP^{-1}$.`,
            },
            {
                title: "Diagonalizing a matrix with a negative eigenvalue",
                prompt: t`Let $A=\begin{pmatrix}1&2\\3&2\end{pmatrix}$. Find its eigenvalues and a basis for each eigenspace, construct a diagonalization $A=PDP^{-1}$, and verify the trace and determinant identities.`,
                hint: t`Compute $\operatorname{tr}(A)=3$ and $\det(A)=2-6=-4$, then factor $\lambda^2-3\lambda-4$.`,
                steps: [
                    t`$\operatorname{tr}(A)=3$ and $\det(A)=-4$, so $\lambda^2-3\lambda-4=(\lambda-4)(\lambda+1)$, giving eigenvalues $4$ and $-1$.`,
                    t`$A-4I=\begin{pmatrix}-3&2\\3&-2\end{pmatrix}$ gives $3v_1=2v_2$, so $(2,3)$ is an eigenvector for $4$. $A+I=\begin{pmatrix}2&2\\3&3\end{pmatrix}$ gives $v_1+v_2=0$, so $(1,-1)$ is an eigenvector for $-1$.`,
                    t`Take $P=\begin{pmatrix}2&1\\3&-1\end{pmatrix}$ and $D=\begin{pmatrix}4&0\\0&-1\end{pmatrix}$. Then $\det(P)=-5\ne0$ and $AP=PD$, so $A=PDP^{-1}$.`,
                    t`Check the invariants: $4+(-1)=3=\operatorname{tr}(A)$ and $4\cdot(-1)=-4=\det(A)$.`,
                ],
                result: t`Eigenvalues $4,-1$ with bases $(2,3)$ and $(1,-1)$; $P=\begin{pmatrix}2&1\\3&-1\end{pmatrix}$, $D=\operatorname{diag}(4,-1)$, and $A=PDP^{-1}$.`,
            },
        ],
        pitfalls: [
            t`Treating the zero vector as an eigenvector: eigenvectors must be nonzero, even though the eigenspace includes zero for convenience.`,
            t`Assuming a repeated eigenvalue automatically destroys diagonalizability: a scalar matrix has full eigenspace and is diagonal, so compute the geometric multiplicity before deciding.`,
            t`Pairing the columns of $P$ with the wrong diagonal entries of $D$: if column $j$ of $P$ is an eigenvector, its eigenvalue must be the $j$-th diagonal entry of $D$.`,
        ],
        coding: [
            {
                title: "Coding lab: Real eigenvalues of a 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d) for the matrix $\begin{pmatrix}a&b\\c&d\end{pmatrix}$. Use the trace-determinant formula: let $\Delta=(a+d)^2-4(ad-bc)$. If $\Delta<0$, return None. Otherwise return the two real eigenvalues as a tuple sorted descending, each rounded to 6 decimals.`,
                language: "python",
                starter: t`import math

def solve(a, b, c, d):
    # Return (lambda_max, lambda_min) rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(a, b, c, d):
    tr = a + d
    det = a * d - b * c
    disc = tr * tr - 4.0 * det
    if disc < 0:
        return None
    root = math.sqrt(disc)
    return (round((tr + root) / 2.0, 6), round((tr - root) / 2.0, 6))
`,
                hint: t`Compute tr = a+d and det = a*d-b*c, then use (tr ± sqrt(tr**2 - 4*det))/2; return None if the discriminant is negative.`,
                checks: [
                    t`Uses the trace-determinant discriminant $\operatorname{tr}^2-4\det$.`,
                    t`Returns a descending pair of floats rounded to 6 decimals, or None when the discriminant is negative.`,
                    t`solve(4, 1, 2, 3) returns (5.0, 2.0) and solve(0, 1, -1, 0) returns None.`,
                ],
            },
            {
                title: "Coding lab: Canonical eigenvector of a 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d, lam) assuming $\lambda$ is a real eigenvalue of $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. Use the first nonzero row of $A-\lambda I$, say $(p,q)$. If $q\ne0$, return the eigenvector $(1,-p/q)$; if $q=0$, return $(0,1)$. If the first row is zero, use the second row the same way; if both rows are zero, return $(1,0)$. Both coordinates must be rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(a, b, c, d, lam):
    # Return canonical eigenvector rounded to 6 decimals
    pass
`,
                solution: t`def solve(a, b, c, d, lam):
    rows = [(a - lam, b), (c, d - lam)]
    for p, q in rows:
        if abs(p) < 1e-12 and abs(q) < 1e-12:
            continue
        if abs(q) >= 1e-12:
            return (1.0, round(-p / q, 6))
        return (0.0, 1.0)
    return (1.0, 0.0)
`,
                hint: t`For row (p,q), solve p*x+q*y=0 by setting x=1 when q != 0, so y=-p/q; when q=0 the row gives x=0 and choose y=1.`,
                checks: [
                    t`Handles the first nonzero row and falls back to the second row or the zero matrix.`,
                    t`Returns two rounded floats forming a nonzero vector.`,
                    t`solve(4, 1, 2, 3, 5) returns (1.0, 1.0) and solve(4, 1, 2, 3, 2) returns (1.0, -2.0).`,
                ],
            },
            {
                title: "Coding lab: Diagonalizability test for a 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d) returning True exactly when $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ is diagonalizable over the real numbers. Use the discriminant $\Delta=(a+d)^2-4(ad-bc)$: return False if $\Delta<0$; return True if $\Delta>0$; if $\Delta=0$, return True only when the matrix is a scalar multiple of the identity ($b=0$, $c=0$, $a=d$). Use tolerance $10^{-9}$ for the equality checks.`,
                language: "python",
                starter: t`def solve(a, b, c, d):
    # Decide real diagonalizability
    pass
`,
                solution: t`def solve(a, b, c, d):
    tr = a + d
    det = a * d - b * c
    disc = tr * tr - 4.0 * det
    if disc < -1e-9:
        return False
    if disc > 1e-9:
        return True
    return abs(b) <= 1e-9 and abs(c) <= 1e-9 and abs(a - d) <= 1e-9
`,
                hint: t`A negative discriminant means nonreal eigenvalues; a positive discriminant means two distinct real eigenvalues; at zero discriminant, only a scalar matrix has a two-dimensional eigenspace.`,
                checks: [
                    t`Classifies by the sign of the discriminant.`,
                    t`Returns a bool.`,
                    t`solve(4, 1, 2, 3) returns True, solve(2, 1, 0, 2) returns False, and solve(1, 0, 0, 1) returns True.`,
                ],
            },
            {
                title: "Coding lab: Eigenvalues and eigenbasis of a diagonalizable 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d). If $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ is not real-diagonalizable, return None. Otherwise return (eigvals, vectors) where eigvals is the descending pair of real eigenvalues rounded to 6 decimals and vectors is a tuple of the two corresponding eigenvectors from the canonical rule: for a simple eigenvalue use the first nonzero row of $A-\lambda I$, giving $(1,-p/q)$ when $q\ne0$ and $(0,1)$ when $q=0$; for a scalar matrix with repeated eigenvalue return $(1,0)$ and $(0,1)$. Each eigenvector is a pair of floats rounded to 6 decimals.`,
                language: "python",
                starter: t`import math

def solve(a, b, c, d):
    # Return ((lam1, lam2), ((x1, y1), (x2, y2))) or None
    pass
`,
                solution: t`import math

def solve(a, b, c, d):
    tr = a + d
    det = a * d - b * c
    disc = tr * tr - 4.0 * det
    if disc < -1e-9:
        return None
    if disc <= 1e-9:
        if abs(b) <= 1e-9 and abs(c) <= 1e-9 and abs(a - d) <= 1e-9:
            lam = round(a, 6)
            return ((lam, lam), ((1.0, 0.0), (0.0, 1.0)))
        return None
    root = math.sqrt(disc)
    lam1 = (tr + root) / 2.0
    lam2 = (tr - root) / 2.0
    def vec(lam):
        for p, q in [(a - lam, b), (c, d - lam)]:
            if abs(p) < 1e-9 and abs(q) < 1e-9:
                continue
            if abs(q) >= 1e-9:
                return (1.0, round(-p / q, 6))
            return (0.0, 1.0)
        return (1.0, 0.0)
    return ((round(lam1, 6), round(lam2, 6)), (vec(lam1), vec(lam2)))
`,
                hint: t`Reuse the discriminant test, handle the scalar repeated case with the standard basis, and otherwise compute eigenvalues descending and apply the canonical eigenvector rule to each.`,
                checks: [
                    t`Returns None for matrices that are not real-diagonalizable.`,
                    t`Orders eigenvalues descending and pairs each with its eigenvector.`,
                    t`solve(4, 1, 2, 3) returns ((5.0, 2.0), ((1.0, 1.0), (1.0, -2.0))) and solve(2, 1, 0, 2) returns None.`,
                ],
            },
        ],
    },
    "L6.2": {
        bridge: {
            intro: t`Not every matrix has enough eigenvectors to be diagonalized, yet powers and exponentials of matrices still govern discrete and continuous dynamics. This lesson presents two normal forms that work for every square matrix: unitary Schur triangularization, which puts eigenvalues on the diagonal, and Jordan form, which records repeated eigenvalues with small nilpotent blocks. From those blocks we read off $A^k$, $e^{tA}$ and stability criteria.`,
            assumes: [
                t`You can multiply matrices, take powers, and compute eigenvalues and eigenspaces of small matrices.`,
                t`You are comfortable with complex numbers, including conjugates and the identity $|a+bi|^2=a^2+b^2$.`,
                t`You know that a matrix is diagonalizable when it has an eigenbasis, and that diagonal powers act entrywise.`,
                t`You have seen Taylor series for $e^x$ and know that absolutely convergent series may be manipulated term by term.`,
            ],
            glossary: [
                { term: "Unitary matrix", meaning: t`A complex matrix $U$ satisfying $U^*U=I$, where $U^*$ is the conjugate transpose; it preserves lengths and inner products.` },
                { term: "Schur form", meaning: t`A factorization $A=UTU^*$ with $U$ unitary and $T$ upper triangular; the diagonal entries of $T$ are the eigenvalues.` },
                { term: "Jordan block", meaning: t`A block $J_m(\lambda)=\lambda I+N$ where $N$ has ones on the superdiagonal and zeros elsewhere; $N^m=0$.` },
                { term: "Matrix exponential", meaning: t`The matrix $e^{tA}=\sum_{k=0}^{\infty}\frac{t^kA^k}{k!}$, which solves $\dot{x}=Ax$ with $x(0)=x_0$.` },
                { term: "Spectral radius", meaning: t`$\rho(A)=\max_i|\lambda_i|$, the largest eigenvalue modulus.` },
            ],
            check: {
                question: t`Let $J=\begin{pmatrix}2&1\\0&2\end{pmatrix}$. Compute $J^2$ and $e^{tJ}$.`,
                answer: t`Write $J=2I+N$ with $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ and $N^2=0$. Then $J^2=4I+4N=\begin{pmatrix}4&4\\0&4\end{pmatrix}$. Since $N^2=0$, $e^{tJ}=e^{2t}(I+tN)=e^{2t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$.`,
            },
        },
        deepDive: [
            {
                heading: "Triangular and Jordan forms isolate the obstruction to diagonalization",
                paragraphs: [
                    t`Schur triangularization says that every complex matrix $A$ can be written $A=UTU^*$ with $U$ unitary and $T$ upper triangular. The proof proceeds by choosing a unit eigenvector, extending it to an orthonormal basis, and repeating on the lower-dimensional invariant complement. Because $U$ is unitary, this is an isometric change of coordinates, and the eigenvalues appear on the diagonal of $T$. The off-diagonal entries may be nonzero even when $A$ is diagonalizable, so Schur form is triangular rather than diagonal; it becomes diagonal exactly when $A$ is normal, meaning $A^*A=AA^*$.`,
                    t`Jordan form goes further by identifying the sizes of the blocks attached to each repeated eigenvalue: $A=SJS^{-1}$ with $J$ block diagonal and each block $J_m(\lambda)=\lambda I_m+N_m$, where $N_m$ is the nilpotent shift with ones on the superdiagonal. The number of Jordan blocks for $\lambda$ equals the geometric multiplicity of $\lambda$, while the sum of their sizes equals the algebraic multiplicity. A matrix is diagonalizable exactly when every Jordan block has size $1$. For a $2\times2$ Jordan block $J=\lambda I+N$ with $N^2=0$, the binomial theorem truncates and gives $J^k=\lambda^k I+k\lambda^{k-1}N$.`,
                ],
            },
            {
                heading: "Matrix functions and long-time stability",
                paragraphs: [
                    t`For an analytic function $f$, the Jordan form defines $f(A)=Sf(J)S^{-1}$. On a $2\times2$ Jordan block, Taylor expansion at $\lambda$ gives $f(J)=f(\lambda)I+f'(\lambda)N$, and in particular $e^{tJ}=e^{\lambda t}(I+tN)$. This shows why the derivative term matters: when $\operatorname{Re}\lambda=0$, the exponential $e^{\lambda t}$ has constant modulus while $tN$ grows linearly. For diagonalizable matrices the same formulas reduce to $f(A)=P\operatorname{diag}(f(\lambda_i))P^{-1}$, so the eigenbasis handles matrix functions cleanly.`,
                    t`Stability follows from these formulas. In discrete time, $A^k\to0$ if and only if every eigenvalue has modulus strictly less than $1$; if some $|\lambda|>1$, entries grow exponentially, and if $|\lambda|=1$ with a nontrivial Jordan block, powers grow like a polynomial in $k$. In continuous time, $e^{tA}\to0$ as $t\to\infty$ if and only if every eigenvalue has strictly negative real part; eigenvalues on the imaginary axis produce nondecaying oscillations or polynomial growth when coupled in a Jordan block. Even when all eigenvalues are stable, a highly nonnormal matrix can exhibit large transient amplification before eventually decaying.`,
                ],
            },
        ],
        exampleVariants: {
            "Powers and exponential of a Jordan block": [
                {
                    title: "A Jordan block with eigenvalue two",
                    prompt: t`Let $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$. Compute $A^k$ for $k\ge1$ and $e^{tA}$ for $t\in\mathbb{R}$, and decide whether $A^k\to0$ or $e^{tA}$ decays.`,
                    hint: t`Write $A=2I+N$ with $N^2=0$, then use the binomial theorem and the exponential series.`,
                    steps: [
                        t`With $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ and $N^2=0$, the binomial theorem gives $A^k=(2I+N)^k=2^kI+k2^{k-1}N=\begin{pmatrix}2^k&k2^{k-1}\\0&2^k\end{pmatrix}$.`,
                        t`The exponential series gives $e^{tA}=e^{2t}(I+tN)=e^{2t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$.`,
                        t`Since $2>1$, the diagonal entries $2^k$ grow without bound, so $A^k\not\to0$.`,
                        t`Since $\operatorname{Re}(2)=2>0$, $e^{2t}$ grows exponentially, so $e^{tA}$ does not decay.`,
                    ],
                    result: t`$A^k=\begin{pmatrix}2^k&k2^{k-1}\\0&2^k\end{pmatrix}$ and $e^{tA}=e^{2t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$; neither sequence decays.`,
                },
                {
                    title: "A nilpotent Jordan block",
                    prompt: t`Let $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$. Compute $A^k$ for $k\ge1$ and $e^{tA}$ for $t\in\mathbb{R}$, and decide whether $A^k\to0$ or $e^{tA}$ decays.`,
                    hint: t`Here $A^2=0$, so the powers vanish after the first step while the exponential series stops at linear order.`,
                    steps: [
                        t`Direct multiplication gives $A^2=0$, so $A^1=A$ and $A^k=0$ for every $k\ge2$.`,
                        t`Hence $A^k\to0$ as $k\to\infty$.`,
                        t`The exponential series is $e^{tA}=I+tA=\begin{pmatrix}1&t\\0&1\end{pmatrix}$ because all higher powers vanish.`,
                        t`The off-diagonal entry $t$ grows without bound, so $e^{tA}$ does not decay even though $A^k$ does.`,
                    ],
                    result: t`$A^k=0$ for $k\ge2$ and $e^{tA}=\begin{pmatrix}1&t\\0&1\end{pmatrix}$; $A^k\to0$ but $e^{tA}$ does not decay.`,
                },
                {
                    title: "A Jordan block with eigenvalue minus one",
                    prompt: t`Let $A=\begin{pmatrix}-1&1\\0&-1\end{pmatrix}$. Compute $A^k$ for $k\ge1$ and $e^{tA}$ for $t\in\mathbb{R}$, and decide whether $A^k\to0$ or $e^{tA}$ decays.`,
                    hint: t`Write $A=-I+N$ with $N^2=0$; note that $(-1)^{k-1}=-(-1)^k$.`,
                    steps: [
                        t`With $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, formula for a Jordan block gives $A^k=(-1)^kI+k(-1)^{k-1}N=(-1)^k\begin{pmatrix}1&-k\\0&1\end{pmatrix}$.`,
                        t`The exponential is $e^{tA}=e^{-t}(I+tN)=e^{-t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$.`,
                        t`Although $|(-1)^k|=1$, the off-diagonal entry $(-1)^k(-k)$ is unbounded, so $A^k\not\to0$.`,
                        t`On the other hand, $e^{-t}t\to0$ as $t\to\infty$, so $e^{tA}\to0$ and does decay.`,
                    ],
                    result: t`$A^k=(-1)^k\begin{pmatrix}1&-k\\0&1\end{pmatrix}$ and $e^{tA}=e^{-t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$; $A^k$ does not tend to zero, while $e^{tA}$ decays.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Powers of a symmetric matrix with eigenvalues four and two",
                prompt: t`For $B=\begin{pmatrix}3&1\\1&3\end{pmatrix}$, use its eigenvalues and orthogonal eigenvectors to find a closed form for $B^k$, then compute $\lim_{k\to\infty}4^{-k}B^k$.`,
                hint: t`Normalize $(1,1)$ and $(1,-1)$, then write $B^k=4^k uu^T+2^k vv^T$.`,
                steps: [
                    t`The eigenvalues are $4$ for $u=\frac{1}{\sqrt2}(1,1)$ and $2$ for $v=\frac{1}{\sqrt2}(1,-1)$, which are orthonormal.`,
                    t`Thus $B^k=4^k uu^T+2^k vv^T$, where $uu^T=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$ and $vv^T=\frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$.`,
                    t`Combining gives $B^k=\frac12\begin{pmatrix}4^k+2^k&4^k-2^k\\4^k-2^k&4^k+2^k\end{pmatrix}$.`,
                    t`Dividing by $4^k$ gives $\frac12\begin{pmatrix}1+(1/2)^k&1-(1/2)^k\\1-(1/2)^k&1+(1/2)^k\end{pmatrix}$, which converges to $\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$.`,
                ],
                result: t`$B^k=\frac12\begin{pmatrix}4^k+2^k&4^k-2^k\\4^k-2^k&4^k+2^k\end{pmatrix}$ and $\lim_{k\to\infty}4^{-k}B^k=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$.`,
            },
            {
                title: "Powers of a symmetric matrix with a negative eigenvalue",
                prompt: t`For $B=\begin{pmatrix}1&2\\2&1\end{pmatrix}$, use its eigenvalues and orthogonal eigenvectors to find a closed form for $B^k$, then compute $\lim_{k\to\infty}3^{-k}B^k$.`,
                hint: t`Here the eigenvalues are $3$ and $-1$ with the same orthogonal eigenvectors; keep the sign $(-1)^k$.`,
                steps: [
                    t`The eigenvalues are $3$ for $u=\frac{1}{\sqrt2}(1,1)$ and $-1$ for $v=\frac{1}{\sqrt2}(1,-1)$, orthonormal.`,
                    t`Hence $B^k=3^k uu^T+(-1)^k vv^T=\frac12\begin{pmatrix}3^k+(-1)^k&3^k-(-1)^k\\3^k-(-1)^k&3^k+(-1)^k\end{pmatrix}$.`,
                    t`Dividing by $3^k$ leaves terms with $(-1/3)^k$, which tend to $0$.`,
                    t`The limit is therefore $\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$.`,
                ],
                result: t`$B^k=\frac12\begin{pmatrix}3^k+(-1)^k&3^k-(-1)^k\\3^k-(-1)^k&3^k+(-1)^k\end{pmatrix}$ and $\lim_{k\to\infty}3^{-k}B^k=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$.`,
            },
            {
                title: "Powers of a symmetric matrix with eigenvalues six and two",
                prompt: t`For $B=\begin{pmatrix}4&2\\2&4\end{pmatrix}$, use its eigenvalues and orthogonal eigenvectors to find a closed form for $B^k$, then compute $\lim_{k\to\infty}6^{-k}B^k$.`,
                hint: t`Factor $B=2\begin{pmatrix}2&1\\1&2\end{pmatrix}$ or directly compute trace $8$ and determinant $12$.`,
                steps: [
                    t`The trace is $8$ and the determinant is $16-4=12$, so $\lambda^2-8\lambda+12=(\lambda-6)(\lambda-2)$; the eigenvalues are $6$ and $2$.`,
                    t`Eigenvectors are $u=\frac{1}{\sqrt2}(1,1)$ for $6$ and $v=\frac{1}{\sqrt2}(1,-1)$ for $2$, orthonormal.`,
                    t`Therefore $B^k=6^k uu^T+2^k vv^T=\frac12\begin{pmatrix}6^k+2^k&6^k-2^k\\6^k-2^k&6^k+2^k\end{pmatrix}$.`,
                    t`Dividing by $6^k$ leaves $(1/3)^k$ terms that vanish, so the limit is $\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$.`,
                ],
                result: t`$B^k=\frac12\begin{pmatrix}6^k+2^k&6^k-2^k\\6^k-2^k&6^k+2^k\end{pmatrix}$ and $\lim_{k\to\infty}6^{-k}B^k=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$.`,
            },
        ],
        pitfalls: [
            t`Checking only $|\lambda|=1$ in discrete time: a Jordan block at modulus $1$ has entries growing like $k$, so $A^k$ may fail to stay bounded or tend to zero.`,
            t`Writing $e^{A+B}=e^Ae^B$ for arbitrary matrices: this identity requires $AB=BA$; use the Jordan or eigenbasis formula instead.`,
            t`Assuming Schur triangularization diagonalizes a matrix: $T$ is only triangular in general, and its off-diagonal entries need not vanish unless the matrix is normal.`,
        ],
        coding: [
            {
                title: "Coding lab: Powers of a 2x2 Jordan block",
                prompt: t`Implement solve(lam, k) for the Jordan block $J=\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$ with integer $k\ge0$. Return $J^k$ as a nested tuple $((a,b),(c,d))$ of floats rounded to 6 decimals. For $k=0$ return the identity; for $k\ge1$ use $a=d=\lambda^k$, $b=k\lambda^{k-1}$, $c=0$.`,
                language: "python",
                starter: t`def solve(lam, k):
    # Return ((a, b), (c, d)) for J**k rounded to 6 decimals
    pass
`,
                solution: t`def solve(lam, k):
    if k == 0:
        return ((1.0, 0.0), (0.0, 1.0))
    diag = lam ** k
    off = k * (lam ** (k - 1))
    return ((round(diag, 6), round(off, 6)), (0.0, round(diag, 6)))
`,
                hint: t`Handle k = 0 separately so that the off-diagonal formula is not evaluated with a negative exponent; otherwise compute lam**k and k*lam**(k-1).`,
                checks: [
                    t`Returns a 2x2 nested tuple of floats rounded to 6 decimals.`,
                    t`Handles $k=0$ as the identity.`,
                    t`solve(2, 3) returns ((8.0, 12.0), (0.0, 8.0)) and solve(-1, 2) returns ((1.0, -2.0), (0.0, 1.0)).`,
                ],
            },
            {
                title: "Coding lab: Exponential of a 2x2 Jordan block",
                prompt: t`Implement solve(lam, t) returning $e^{tJ}=e^{\lambda t}(I+tN)$ for the Jordan block $J=\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$, as a nested tuple $((a,b),(c,d))$ of floats rounded to 6 decimals. Use math.exp.`,
                language: "python",
                starter: t`import math

def solve(lam, t):
    # Return exp(t*J) as ((a, b), (c, d)) rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(lam, t):
    e = math.exp(lam * t)
    return ((round(e, 6), round(e * t, 6)), (0.0, round(e, 6)))
`,
                hint: t`The formula is e = math.exp(lam*t), giving diagonal entries e and off-diagonal entry e*t.`,
                checks: [
                    t`Uses $e^{\lambda t}$ and $t$ in the off-diagonal entry.`,
                    t`Returns a 2x2 nested tuple of floats rounded to 6 decimals.`,
                    t`solve(0, 2) returns ((1.0, 2.0), (0.0, 1.0)) and solve(-1, 1) returns ((0.367879, 0.367879), (0.0, 0.367879)).`,
                ],
            },
            {
                title: "Coding lab: Discrete-time stability of a 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d) returning True when $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ satisfies $A^k\to0$ as $k\to\infty$. Use the spectral radius criterion: compute the eigenvalues, taking complex conjugates into account when the discriminant is negative, and return True exactly when every eigenvalue has modulus strictly less than $1$ (use threshold $1-10^{-9}$).`,
                language: "python",
                starter: t`import math

def solve(a, b, c, d):
    # Return True iff A**k -> 0
    pass
`,
                solution: t`import math

def solve(a, b, c, d):
    tr = a + d
    det = a * d - b * c
    disc = tr * tr - 4.0 * det
    if disc < -1e-12:
        radius_sq = det
        return radius_sq < (1.0 - 1e-9) ** 2
    root = math.sqrt(max(0.0, disc))
    l1 = abs((tr + root) / 2.0)
    l2 = abs((tr - root) / 2.0)
    return max(l1, l2) < 1.0 - 1e-9
`,
                hint: t`For negative discriminant the two eigenvalues are complex conjugates with modulus squared equal to det; otherwise compute both real roots and take the largest absolute value.`,
                checks: [
                    t`Returns a bool.`,
                    t`Uses modulus of all eigenvalues, not just the trace or determinant alone.`,
                    t`solve(0.5, 1, 0, 0.5) returns True, solve(1, 1, 0, 1) returns False, and solve(0, 1, -1, 0) returns False.`,
                ],
            },
            {
                title: "Coding lab: Continuous-time stability of a 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d) returning True when $e^{tA}\to0$ as $t\to\infty$ for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. For a real $2\times2$ matrix this holds exactly when both eigenvalues have strictly negative real part, equivalently $\operatorname{tr}(A)<0$ and $\det(A)>0$. Return a bool.`,
                language: "python",
                starter: t`def solve(a, b, c, d):
    # Return True iff exp(t*A) -> 0 as t -> infinity
    pass
`,
                solution: t`def solve(a, b, c, d):
    tr = a + d
    det = a * d - b * c
    return tr < 0 and det > 0
`,
                hint: t`For a real 2x2 matrix the sum of eigenvalues is the trace and the product is the determinant; both real parts are negative precisely when the trace is negative and the determinant is positive.`,
                checks: [
                    t`Returns a bool.`,
                    t`Uses the trace-determinant criterion for negative real parts.`,
                    t`solve(-1, 0, 0, -2) returns True, solve(0, 1, -1, 0) returns False, and solve(1, 0, 0, -2) returns False.`,
                ],
            },
        ],
    },
    "L6.3": {
        bridge: {
            intro: t`Symmetric real matrices and their complex analogues, Hermitian matrices, have the nicest possible spectral behaviour: all eigenvalues are real, eigenvectors for different eigenvalues are orthogonal, and the matrix can be diagonalized by an orthogonal or unitary change of coordinates. This lesson states and uses that spectral theorem, interprets the Rayleigh quotient as a weighted average of eigenvalues, and records the Courant–Fischer min–max principle.`,
            assumes: [
                t`You can compute dot products, lengths, and orthogonal projections onto lines in $\mathbb{R}^2$ or $\mathbb{R}^n$.`,
                t`You can diagonalize a $2\times2$ matrix with distinct real eigenvalues and normalize eigenvectors.`,
                t`You know the basic identities for complex conjugation and the meaning of $A^*$, the conjugate transpose.`,
                t`You can expand a quadratic form $x^TAx$ and complete a square in two variables.`,
            ],
            glossary: [
                { term: "Hermitian matrix", meaning: t`A complex matrix satisfying $A^*=A$; a real symmetric matrix is the special case where all entries are real.` },
                { term: "Unitary and orthogonal matrix", meaning: t`A matrix $Q$ with $Q^*Q=I$; for real matrices this is the orthogonality condition $Q^TQ=I$.` },
                { term: "Orthonormal eigenbasis", meaning: t`A basis consisting of mutually orthogonal unit eigenvectors, so the matrix of eigenvectors is unitary.` },
                { term: "Rayleigh quotient", meaning: t`For Hermitian $A$ and nonzero $x$, $R_A(x)=\frac{x^*Ax}{x^*x}$, a real scalar measuring the quadratic form per unit squared length.` },
                { term: "Spectral decomposition", meaning: t`The representation $A=\sum_i\lambda_i u_iu_i^*$ in an orthonormal eigenbasis; each $u_iu_i^*$ is the orthogonal projection onto one eigenvector line.` },
            ],
            check: {
                question: t`For $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, compute $R_A(1,0)$ and $R_A(1,-1)$, and compare with the eigenvalues $3$ and $1$.`,
                answer: t`For $x=(1,0)$, $x^TAx=2$ and $x^Tx=1$, so $R_A(x)=2$. For $x=(1,-1)$, $Ax=(1,-1)$ and $x^TAx=2$, $x^Tx=2$, so $R_A(x)=1$, the minimum eigenvalue. Both values lie between $1$ and $3$, as the Rayleigh bounds require.`,
            },
        },
        deepDive: [
            {
                heading: "The spectral theorem is a decomposition into orthogonal projections",
                paragraphs: [
                    t`For Hermitian $A$, the scalar $x^*Ax$ is always real because it equals its conjugate; applying this to an eigenvector shows every eigenvalue is real. Eigenvectors belonging to distinct eigenvalues are orthogonal: if $Av=\lambda v$ and $Aw=\mu w$ with $\lambda\ne\mu$, then $\lambda v^*w=(Av)^*w=v^*Aw=\mu v^*w$, forcing $v^*w=0$. Repeating this argument yields an orthonormal eigenbasis, so $A=Q\Lambda Q^*$ with $Q$ unitary and $\Lambda$ real diagonal.`,
                    t`Writing $Q$ column by column gives $A=\sum_{i=1}^n\lambda_i u_iu_i^*$. Each matrix $u_iu_i^*$ is the orthogonal projection onto the line spanned by $u_i$: it is Hermitian, idempotent, and has rank one. The projections satisfy $u_i^*u_j=\delta_{ij}$, so they are mutually orthogonal in the sense $P_iP_j=0$ for $i\ne j$, and they sum to $I$. They also commute with $A$, since $AP_i=\lambda_iP_i=P_iA$. This decomposition makes functions of $A$ easy: $f(A)=\sum_i f(\lambda_i)P_i$, in particular $A^k=\sum_i\lambda_i^kP_i$.`,
                ],
            },
            {
                heading: "Rayleigh quotients are weighted averages of eigenvalues",
                paragraphs: [
                    t`Expand a nonzero vector in an orthonormal eigenbasis as $x=\sum_ic_iu_i$. Then $x^*Ax=\sum_i\lambda_i|c_i|^2$ and $x^*x=\sum_i|c_i|^2$, so the Rayleigh quotient is the weighted average $R_A(x)=\sum_i w_i\lambda_i$ with nonnegative weights $w_i=|c_i|^2/\|x\|_2^2$ summing to $1$. Consequently $\lambda_{\min}\le R_A(x)\le\lambda_{\max}$. Equality holds at the lower end exactly when all weight sits on eigenvectors with eigenvalue $\lambda_{\min}$, that is, when $x$ is a nonzero element of the minimum eigenspace; similarly equality at the upper end characterizes the maximum eigenspace.`,
                    t`The Courant–Fischer principle makes this variational picture quantitative for middle eigenvalues. Ordering $\lambda_1\le\cdots\le\lambda_n$, for each $k$ one has $\lambda_k=\min_{\dim S=k}\max_{0\ne x\in S}R_A(x)=\max_{\dim T=k-1}\min_{0\ne x\in S,\,x\perp T}R_A(x)$. In particular $\lambda_1$ is the minimum over one-dimensional subspaces and $\lambda_n$ is the maximum over all vectors. The principle is useful because it describes eigenvalues through optimization rather than polynomial roots, and it yields interlacing: adding one orthogonal constraint can move the maximum down only to the next eigenvalue.`,
                ],
            },
        ],
        exampleVariants: {
            "Orthogonal diagonalization and Rayleigh extrema": [
                {
                    title: "Symmetric matrix with eigenvalues four and two",
                    prompt: t`Orthogonally diagonalize $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$, write its spectral decomposition, and verify the Rayleigh bounds on $x=(1,0)$ and $y=(1,-1)$.`,
                    hint: t`Use trace $6$ and determinant $8$; normalize $(1,1)$ and $(1,-1)$.`,
                    steps: [
                        t`The eigenvalues are $4$ and $2$ from $\lambda^2-6\lambda+8=0$, with normalized orthogonal eigenvectors $u=\frac{1}{\sqrt2}(1,1)$ and $v=\frac{1}{\sqrt2}(1,-1)$.`,
                        t`Hence $Q=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ satisfies $Q^TAQ=\begin{pmatrix}4&0\\0&2\end{pmatrix}$, and $A=4uu^T+2vv^T$.`,
                        t`For $x=(1,0)$, $R_A(x)=3$; for $y=(1,-1)$, $Ay=2y$ so $R_A(y)=2$.`,
                    ],
                    result: t`$Q^TAQ=\operatorname{diag}(4,2)$ with $A=4uu^T+2vv^T$; $R_A(x)=3\in[2,4]$ and $R_A(y)=2$, the minimum.`,
                },
                {
                    title: "Symmetric matrix with eigenvalues three and one",
                    prompt: t`Orthogonally diagonalize $A=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$, write its spectral decomposition, and verify the Rayleigh bounds on $x=(1,0)$ and $y=(1,1)$.`,
                    hint: t`Check that $A(1,-1)=3(1,-1)$ and $A(1,1)=(1,1)$.`,
                    steps: [
                        t`The eigenvalues are $3$ and $1$: $A(1,-1)=(3,-3)=3(1,-1)$ and $A(1,1)=(1,1)$.`,
                        t`Normalize $u=\frac{1}{\sqrt2}(1,-1)$ for $3$ and $v=\frac{1}{\sqrt2}(1,1)$ for $1$; they are orthogonal, so $Q=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ gives $Q^TAQ=\operatorname{diag}(3,1)$ and $A=3uu^T+vv^T$.`,
                        t`For $x=(1,0)$, $Ax=(2,-1)$, so $x^TAx=2$ and $R_A(x)=2$. For $y=(1,1)$, $Ay=y$, so $R_A(y)=1$.`,
                    ],
                    result: t`$Q^TAQ=\operatorname{diag}(3,1)$ and $A=3uu^T+vv^T$; $R_A(x)=2\in[1,3]$ and $R_A(y)=1$, the minimum.`,
                },
                {
                    title: "Symmetric matrix with eigenvalues seven and three",
                    prompt: t`Orthogonally diagonalize $A=\begin{pmatrix}5&2\\2&5\end{pmatrix}$, write its spectral decomposition, and verify the Rayleigh bounds on $x=(1,0)$ and $y=(1,2)$.`,
                    hint: t`The eigenvectors are $(1,1)$ and $(1,-1)$; compute $Ay$ to evaluate the quotient.`,
                    steps: [
                        t`The eigenvalues are $7$ and $3$ from $\lambda^2-10\lambda+21=0$, with orthonormal eigenvectors $u=\frac{1}{\sqrt2}(1,1)$ and $v=\frac{1}{\sqrt2}(1,-1)$.`,
                        t`Thus $Q=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ gives $Q^TAQ=\operatorname{diag}(7,3)$ and $A=7uu^T+3vv^T$.`,
                        t`For $x=(1,0)$, $R_A(x)=5$. For $y=(1,2)$, $Ay=(9,12)$, so $y^TAy=9+24=33$ and $y^Ty=5$, giving $R_A(y)=33/5=6.6$.`,
                    ],
                    result: t`$Q^TAQ=\operatorname{diag}(7,3)$ and $A=7uu^T+3vv^T$; $R_A(x)=5$ and $R_A(y)=6.6$, both in $[3,7]$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Orthogonal diagonalization and a form with coefficient five",
                prompt: t`Let $A=\begin{pmatrix}5&2\\2&5\end{pmatrix}$. Find an orthogonal matrix $Q$ such that $Q^TAQ$ is diagonal, and rewrite the quadratic form $q(x)=5x_1^2+4x_1x_2+5x_2^2$ in the coordinates $x=Qy$.`,
                hint: t`Eigenvalues are $7$ and $3$; the eigenvectors $(1,1)$ and $(1,-1)$ are already orthogonal.`,
                steps: [
                    t`The characteristic polynomial is $\lambda^2-10\lambda+21=(\lambda-7)(\lambda-3)$, so the eigenvalues are $7$ and $3$.`,
                    t`$A-7I=\begin{pmatrix}-2&2\\2&-2\end{pmatrix}$ has eigenvector $(1,1)$, and $A-3I=\begin{pmatrix}2&2\\2&2\end{pmatrix}$ has eigenvector $(1,-1)$.`,
                    t`Normalize to $q_1=\frac{1}{\sqrt2}(1,1)$ and $q_2=\frac{1}{\sqrt2}(1,-1)$, and set $Q=(q_1\ q_2)=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. Then $Q^TQ=I$ and $Q^TAQ=\operatorname{diag}(7,3)$.`,
                    t`With $x=Qy$, $q(x)=x^TAx=y^TQ^TAQy=7y_1^2+3y_2^2$.`,
                ],
                result: t`$Q=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ and $q(Qy)=7y_1^2+3y_2^2$.`,
            },
            {
                title: "Orthogonal diagonalization and a form with coefficient four",
                prompt: t`Let $A=\begin{pmatrix}4&1\\1&4\end{pmatrix}$. Find an orthogonal matrix $Q$ such that $Q^TAQ$ is diagonal, and rewrite the quadratic form $q(x)=4x_1^2+2x_1x_2+4x_2^2$ in the coordinates $x=Qy$.`,
                hint: t`Trace $8$ and determinant $15$ give eigenvalues $5$ and $3$ on the same diagonal directions.`,
                steps: [
                    t`Here $\operatorname{tr}(A)=8$ and $\det(A)=15$, so $\lambda^2-8\lambda+15=(\lambda-5)(\lambda-3)$ and the eigenvalues are $5$ and $3$.`,
                    t`Eigenvectors are $(1,1)$ for $5$ and $(1,-1)$ for $3$: indeed $A(1,1)=(5,5)$ and $A(1,-1)=(3,-3)$.`,
                    t`With $Q=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, we have $Q^TQ=I$ and $Q^TAQ=\operatorname{diag}(5,3)$.`,
                    t`Substituting $x=Qy$ gives $q(x)=x^TAx=y^TQ^TAQy=5y_1^2+3y_2^2$.`,
                ],
                result: t`$Q=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ and $q(Qy)=5y_1^2+3y_2^2$.`,
            },
            {
                title: "Orthogonal diagonalization with a negative off-diagonal entry",
                prompt: t`Let $A=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$. Find an orthogonal matrix $Q$ such that $Q^TAQ$ is diagonal, and rewrite the quadratic form $q(x)=2x_1^2-2x_1x_2+2x_2^2$ in the coordinates $x=Qy$.`,
                hint: t`Eigenvalue $3$ belongs to $(1,-1)$ and eigenvalue $1$ to $(1,1)$; put the normalized eigenvectors in that order.`,
                steps: [
                    t`Solving $\det(A-\lambda I)=(2-\lambda)^2-1=(\lambda-3)(\lambda-1)=0$ gives eigenvalues $3$ and $1$.`,
                    t`$A-3I=\begin{pmatrix}-1&-1\\-1&-1\end{pmatrix}$ yields the eigenvector $(1,-1)$ for $3$; $A-I=\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ yields $(1,1)$ for $1$.`,
                    t`Normalize and set $Q=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$, whose columns are orthonormal; then $Q^TQ=I$ and $Q^TAQ=\operatorname{diag}(3,1)$.`,
                    t`Since the quadratic form matrix is the symmetric matrix $A$, $q(Qy)=y^TQ^TAQy=3y_1^2+y_2^2$.`,
                ],
                result: t`$Q=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ and $q(Qy)=3y_1^2+y_2^2$.`,
            },
        ],
        pitfalls: [
            t`Concluding a Rayleigh quotient can take any value between the extreme eigenvalues at a fixed vector: each value is a weighted average whose weights come from that vector's eigenbasis expansion.`,
            t`Claiming equality in the Rayleigh upper bound for every eigenvector: equality at the maximum requires the vector to lie in the eigenspace of the largest eigenvalue specifically.`,
            t`Building $Q$ from orthogonal but unnormalized eigenvectors: orthogonality alone does not make $Q^TQ=I$, and the spectral decomposition requires unit vectors so that $u_iu_i^*$ are projections.`,
        ],
        coding: [
            {
                title: "Coding lab: Rayleigh quotient of a 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d, x1, x2) for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ and nonzero vector $x=(x_1,x_2)$, returning $R_A(x)=\frac{x^TAx}{x^Tx}$ rounded to 6 decimals. Compute $x^TAx=ax_1^2+(b+c)x_1x_2+dx_2^2$ and $x^Tx=x_1^2+x_2^2$. If $x^Tx=0$, return None.`,
                language: "python",
                starter: t`def solve(a, b, c, d, x1, x2):
    # Return x^T A x / x^T x rounded to 6 decimals, or None
    pass
`,
                solution: t`def solve(a, b, c, d, x1, x2):
    norm_sq = x1 * x1 + x2 * x2
    if norm_sq == 0:
        return None
    num = a * x1 * x1 + (b + c) * x1 * x2 + d * x2 * x2
    return round(num / norm_sq, 6)
`,
                hint: t`Expand the numerator carefully: the cross terms b*x1*x2 and c*x2*x1 combine into (b+c)*x1*x2.`,
                checks: [
                    t`Returns None when $x$ is the zero vector.`,
                    t`Returns a float rounded to 6 decimals otherwise.`,
                    t`solve(2, 1, 1, 2, 1, 0) returns 2.0 and solve(2, 1, 1, 2, 1, -1) returns 1.0.`,
                ],
            },
            {
                title: "Coding lab: Eigenvalues of a symmetric 2x2 matrix",
                prompt: t`Implement solve(a, b, d) for the symmetric matrix $\begin{pmatrix}a&b\\b&d\end{pmatrix}$. Return the eigenvalues as a tuple $(\lambda_{\max},\lambda_{\min})$ sorted descending, each rounded to 6 decimals, using $\frac{a+d\pm\sqrt{(a-d)^2+4b^2}}{2}$.`,
                language: "python",
                starter: t`import math

def solve(a, b, d):
    # Return (lambda_max, lambda_min) rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(a, b, d):
    tr = a + d
    root = math.sqrt((a - d) ** 2 + 4.0 * b * b)
    return (round((tr + root) / 2.0, 6), round((tr - root) / 2.0, 6))
`,
                hint: t`The symmetric formula avoids the determinant: the discriminant is (a-d)^2+4b^2, which is always nonnegative.`,
                checks: [
                    t`Uses the symmetric discriminant $(a-d)^2+4b^2$.`,
                    t`Returns a descending pair of rounded floats.`,
                    t`solve(2, 1, 2) returns (3.0, 1.0) and solve(3, 1, 3) returns (4.0, 2.0).`,
                ],
            },
            {
                title: "Coding lab: Spectral projection weights for a symmetric 2x2 matrix",
                prompt: t`Implement solve(a, b, d, x1, x2) for symmetric $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$ and nonzero $x$. Let $\lambda_1\ge\lambda_2$ be the eigenvalues and let $u=(u_1,u_2)$ be a unit eigenvector for $\lambda_1$: if $b\ne0$, take $u$ proportional to $(b,\lambda_1-a)$; if $b=0$, take $u=(1,0)$ when $a\ge d$ and $u=(0,1)$ otherwise. Let $v=(-u_2,u_1)$. Return the pair of weights $(w_1,w_2)=\left(\frac{(u\cdot x)^2}{\|x\|^2},\frac{(v\cdot x)^2}{\|x\|^2}\right)$ rounded to 6 decimals, or None if $x=0$.`,
                language: "python",
                starter: t`import math

def solve(a, b, d, x1, x2):
    # Return (w1, w2) rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(a, b, d, x1, x2):
    norm_sq = x1 * x1 + x2 * x2
    if norm_sq == 0:
        return None
    root = math.sqrt((a - d) ** 2 + 4.0 * b * b)
    lam1 = ((a + d) + root) / 2.0
    if abs(b) > 1e-12:
        u1, u2 = b, lam1 - a
    elif a >= d:
        u1, u2 = 1.0, 0.0
    else:
        u1, u2 = 0.0, 1.0
    norm_u = math.hypot(u1, u2)
    u1, u2 = u1 / norm_u, u2 / norm_u
    v1, v2 = -u2, u1
    w1 = (u1 * x1 + u2 * x2) ** 2 / norm_sq
    w2 = (v1 * x1 + v2 * x2) ** 2 / norm_sq
    return (round(w1, 6), round(w2, 6))
`,
                hint: t`Normalize u before forming the dot products, then v is u rotated by 90 degrees; the two squared projections sum to 1.`,
                checks: [
                    t`Returns None for the zero vector and weights summing to 1 otherwise.`,
                    t`Handles both b nonzero and diagonal cases by the stated eigenvector convention.`,
                    t`solve(2, 1, 2, 1, 0) returns (0.5, 0.5) and solve(2, 1, 2, 1, 1) returns (1.0, 0.0).`,
                ],
            },
            {
                title: "Coding lab: Definiteness class of a symmetric 2x2 matrix",
                prompt: t`Implement solve(a, b, d) for symmetric $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$. Compute its eigenvalues $\lambda_{\max}\ge\lambda_{\min}$ and return one of the strings "positive definite", "positive semidefinite", "negative definite", "negative semidefinite", or "indefinite": positive definite when $\lambda_{\min}>10^{-9}$; positive semidefinite when $\lambda_{\min}\ge-10^{-9}$ and $\lambda_{\max}>10^{-9}$; negative definite when $\lambda_{\max}<-10^{-9}$; negative semidefinite when $\lambda_{\max}\le10^{-9}$ and $\lambda_{\min}<-10^{-9}$; otherwise indefinite.`,
                language: "python",
                starter: t`import math

def solve(a, b, d):
    # Return the definiteness class as a string
    pass
`,
                solution: t`import math

def solve(a, b, d):
    root = math.sqrt((a - d) ** 2 + 4.0 * b * b)
    lam_max = ((a + d) + root) / 2.0
    lam_min = ((a + d) - root) / 2.0
    tol = 1e-9
    if lam_min > tol:
        return "positive definite"
    if lam_min >= -tol and lam_max > tol:
        return "positive semidefinite"
    if lam_max < -tol:
        return "negative definite"
    if lam_max <= tol and lam_min < -tol:
        return "negative semidefinite"
    return "indefinite"
`,
                hint: t`Compute both eigenvalues and place the tolerance checks around zero; the order positive, negative, then semidefinite cases prevents overlapping labels.`,
                checks: [
                    t`Returns one of the five exact strings.`,
                    t`Uses a tolerance of 1e-9 when comparing eigenvalues with zero.`,
                    t`solve(2, 1, 2) returns "positive definite", solve(1, 1, 1) returns "positive semidefinite", and solve(0, 1, 0) returns "indefinite".`,
                ],
            },
        ],
    },
    "L6.4": {
        bridge: {
            intro: t`The singular value decomposition factors any real matrix, square or rectangular, into a rotation, a nonnegative diagonal scaling, and another rotation. The singular values measure how much the matrix stretches each orthogonal direction, so they reveal rank, distance to lower-rank matrices, and conditioning. This lesson derives the SVD from the symmetric eigenproblem for $A^TA$, interprets its singular subspaces geometrically, and states the Eckart–Young best low-rank approximation theorem.`,
            assumes: [
                t`You can multiply matrices and transposes, and compute $A^TA$ for a small matrix.`,
                t`You know that symmetric matrices have real eigenvalues and orthogonal eigenvectors.`,
                t`You can normalize vectors and recognize when columns of a matrix are orthonormal.`,
                t`You know the definitions of the Euclidean norm, the spectral operator norm, and the Frobenius norm.`,
            ],
            glossary: [
                { term: "Singular values", meaning: t`The nonnegative square roots $\sigma_i=\sqrt{\lambda_i(A^TA)}$ of the eigenvalues of $A^TA$, ordered descending.` },
                { term: "Left and right singular vectors", meaning: t`Unit vectors $u_i$ and $v_i$ satisfying $Av_i=\sigma_iu_i$ and $A^Tu_i=\sigma_iv_i$; the $u_i$ form an orthonormal basis of the column space directions and the $v_i$ of the row space directions.` },
                { term: "Full and thin SVD", meaning: t`$A=U\Sigma V^T$ with $U,V$ orthogonal/unitary and rectangular $\Sigma$; the thin version keeps only the $\min(m,n)$ columns whose singular values can be nonzero.` },
                { term: "Rank from singular values", meaning: t`The rank of $A$ equals the number of strictly positive singular values.` },
                { term: "Eckart–Young theorem", meaning: t`The best rank-$k$ approximation to $A$ is its SVD truncation $A_k=\sum_{i\le k}\sigma_iu_iv_i^T$, with spectral error $\sigma_{k+1}$ and Frobenius error $\sqrt{\sum_{i>k}\sigma_i^2}$.` },
            ],
            check: {
                question: t`For $A=\begin{pmatrix}2&0\\0&3\end{pmatrix}$, list the singular values, the rank, the best rank-one approximation, and its spectral error.`,
                answer: t`Ordering singular values descending gives $\sigma_1=3$ with $u_1=v_1=e_2$, and $\sigma_2=2$ with $u_2=v_2=e_1$. Both are positive, so the rank is $2$. The best rank-one approximation is $\sigma_1u_1v_1^T=3e_2e_2^T=\begin{pmatrix}0&0\\0&3\end{pmatrix}$, and the spectral error is $\sigma_2=2$.`,
            },
        },
        deepDive: [
            {
                heading: "Deriving the SVD from the symmetric eigenproblem",
                paragraphs: [
                    t`Let $A$ be real $m\times n$. The matrix $A^TA$ is symmetric and positive semidefinite because $x^TA^TAx=\|Ax\|_2^2\ge0$. Let $\lambda_1\ge\cdots\ge\lambda_n\ge0$ be its eigenvalues with orthonormal eigenvectors $v_1,\dots,v_n$, and set $\sigma_i=\sqrt{\lambda_i}$. For each index with $\sigma_i>0$, define $u_i=Av_i/\sigma_i$; then $\|u_i\|_2=1$ and $u_i^Tu_j=v_i^TA^TAv_j/(\sigma_i\sigma_j)=\delta_{ij}$ for positive singular values. Orthogonally extend these $u_i$ to an orthonormal basis of $\mathbb{R}^m$, let $U$ and $V$ collect the vectors as columns, and let $\Sigma$ be $m\times n$ with diagonal entries $\sigma_i$ padded by zeros. Then $A=U\Sigma V^T$, because both sides agree on the basis vectors: $Av_i=\sigma_iu_i$ for every $i$, with $\sigma_i=0$ meaning $Av_i=0$.`,
                    t`The nonzero eigenvalues of $AA^T$ agree with those of $A^TA$, and the left singular vectors are eigenvectors of $AA^T$; this gives the dual construction from $AA^T$ when $m<n$. Singular values are therefore always nonnegative and real even when $A$ is not symmetric or not square. For a square matrix, singular values are the absolute values of eigenvalues only when the matrix is normal (in particular symmetric); in general the eigenvalues and singular values can be very different. Also, each singular value is paired with a left vector and a right vector; replacing both $u_i$ and $v_i$ by their negatives leaves $\sigma_iu_iv_i^T$ unchanged, so signs are not unique.`,
                ],
            },
            {
                heading: "Geometry, norms and optimal low-rank approximation",
                paragraphs: [
                    t`Geometrically, $A$ maps the unit sphere to an ellipsoid whose semiaxis lengths are the singular values and whose axis directions are the left singular vectors. The right singular vectors are the orthonormal input directions that map to those axes, and the four fundamental subspaces are explicit: the column space is spanned by the $u_i$ with $\sigma_i>0$, the left nullspace by the remaining $u_i$; the row space is spanned by the $v_i$ with $\sigma_i>0$, and the nullspace by the remaining $v_i$. The spectral norm is $\|A\|_2=\max_{\|x\|_2=1}\|Ax\|_2=\sigma_1$, the Frobenius norm is $\|A\|_F=\sqrt{\sum_{i,j}A_{ij}^2}=\sqrt{\sum_i\sigma_i^2}$, and when $A$ is invertible its 2-norm condition number is $\kappa_2(A)=\sigma_{\max}/\sigma_{\min}$.`,
                    t`Eckart–Young states that truncating the SVD after $k$ terms gives the minimum possible error in both unitarily invariant norms among matrices of rank at most $k$. For $A_k=\sum_{i=1}^k\sigma_iu_iv_i^T$, the residual is $A-A_k=\sum_{i>k}\sigma_iu_iv_i^T$, so $\|A-A_k\|_2=\sigma_{k+1}$ and $\|A-A_k\|_F=\sqrt{\sum_{i>k}\sigma_i^2}$. A quick lower bound uses dimension: any rank-$k$ matrix $B$ has a null space of dimension at least $n-k$, which must intersect the span of $v_1,\dots,v_{k+1}$ nontrivially; on that unit vector $x$, $\|(A-B)x\|_2=\|Ax\|_2\ge\sigma_{k+1}$. Equality is attained by the truncation.`,
                ],
            },
        ],
        exampleVariants: {
            "Full SVD and best rank-one approximation of a 2 × 2 matrix": [
                {
                    title: "Full SVD of a symmetric matrix",
                    prompt: t`Compute the SVD of $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, verify that the singular vectors are orthonormal, and find the best rank-one approximation and its spectral and Frobenius errors.`,
                    hint: t`Since $A$ is symmetric and positive definite, its singular values are its eigenvalues $3$ and $1$.`,
                    steps: [
                        t`The eigenvalues of $A$ are $3$ and $1$ with orthonormal eigenvectors $q_1=\frac{1}{\sqrt2}(1,1)$ and $q_2=\frac{1}{\sqrt2}(1,-1)$. Thus $\sigma_1=3,\sigma_2=1$, and we may take $U=V=Q=(q_1\ q_2)$ and $\Sigma=\operatorname{diag}(3,1)$.`,
                        t`The columns satisfy $q_1^Tq_1=q_2^Tq_2=1$ and $q_1^Tq_2=0$, and $A=3q_1q_1^T+1q_2q_2^T$.`,
                        t`The best rank-one approximation is $3q_1q_1^T=\frac32\begin{pmatrix}1&1\\1&1\end{pmatrix}=\begin{pmatrix}1.5&1.5\\1.5&1.5\end{pmatrix}$.`,
                        t`The residual is $A-A_1=\begin{pmatrix}0.5&-0.5\\-0.5&0.5\end{pmatrix}=q_2q_2^T$, with only singular value $1$, so the spectral error is $1$ and the Frobenius error is $\sqrt{1^2}=1$.`,
                    ],
                    result: t`$A=Q\operatorname{diag}(3,1)Q^T$ with $Q=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$; $A_1=\frac32\begin{pmatrix}1&1\\1&1\end{pmatrix}$; both errors equal $1$.`,
                },
                {
                    title: "Full SVD of an indefinite symmetric matrix",
                    prompt: t`Compute the SVD of $A=\begin{pmatrix}1&3\\3&1\end{pmatrix}$, verify that the singular vectors are orthonormal, and find the best rank-one approximation and its spectral and Frobenius errors.`,
                    hint: t`The eigenvalues are $4$ and $-2$; the negative eigenvalue changes the sign of one left singular vector.`,
                    steps: [
                        t`Eigenvalues of $A$ are $4$ with $v_1=\frac{1}{\sqrt2}(1,1)$ and $-2$ with $v_2=\frac{1}{\sqrt2}(1,-1)$. Hence the singular values are $\sigma_1=4$ and $\sigma_2=2$.`,
                        t`Compute $u_1=Av_1/4=v_1$ and $u_2=Av_2/2=-v_2=\frac{1}{\sqrt2}(-1,1)$. The columns of $U=(u_1\ u_2)$ and $V=(v_1\ v_2)$ are orthonormal, and $A=4u_1v_1^T+2u_2v_2^T$.`,
                        t`The best rank-one approximation is $4u_1v_1^T=4\cdot\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}=\begin{pmatrix}2&2\\2&2\end{pmatrix}$.`,
                        t`The residual is $A-A_1=\begin{pmatrix}-1&1\\1&-1\end{pmatrix}=2u_2v_2^T$, whose only singular value is $2$; hence the spectral error is $2$ and the Frobenius error is $2$.`,
                    ],
                    result: t`Singular values $4,2$ with $U=\frac{1}{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}$ and $V=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$; $A_1=\begin{pmatrix}2&2\\2&2\end{pmatrix}$; both errors equal $2$.`,
                },
                {
                    title: "Full SVD of a rank-one matrix",
                    prompt: t`Compute the SVD of $A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$, verify that the singular vectors are orthonormal, and find the best rank-one approximation and its spectral and Frobenius errors.`,
                    hint: t`Notice $A$ is rank one, so the second singular value is zero; use $A^TA$ to find the right singular vectors.`,
                    steps: [
                        t`$A^TA=\begin{pmatrix}5&10\\10&20\end{pmatrix}$ has eigenvalues $25$ and $0$, with orthonormal eigenvectors $v_1=\frac{1}{\sqrt5}(1,2)$ and $v_2=\frac{1}{\sqrt5}(-2,1)$. Thus $\sigma_1=5$ and $\sigma_2=0$.`,
                        t`Since $Av_1=\frac{1}{\sqrt5}(5,10)=5v_1$, take $u_1=v_1$; and $Av_2=0$, so choose $u_2=v_2$. Then $U=V=\frac{1}{\sqrt5}\begin{pmatrix}1&-2\\2&1\end{pmatrix}$, $\Sigma=\operatorname{diag}(5,0)$, and $A=5u_1v_1^T$.`,
                        t`The columns of $U$ and $V$ are orthonormal, and the best rank-one approximation is the single nonzero term $5u_1v_1^T=A$ itself.`,
                        t`Therefore $A-A_1=0$ has spectral error $\sigma_2=0$ and Frobenius error $\sqrt{\sigma_2^2}=0$; the rank is $1$.`,
                    ],
                    result: t`$A=5u_1v_1^T$ with singular values $5,0$; $A_1=A$; spectral and Frobenius errors are both $0$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "SVD of a diagonal matrix with a negative entry",
                prompt: t`Compute the SVD of $A=\begin{pmatrix}5&0\\0&-3\end{pmatrix}$, state its rank and singular values, and find the best rank-one approximation together with its spectral and Frobenius errors.`,
                hint: t`Use $A^TA=\operatorname{diag}(25,9)$ and choose the sign of $u_2$ so that $Av_2=\sigma_2u_2$.`,
                steps: [
                    t`$A^TA=\begin{pmatrix}25&0\\0&9\end{pmatrix}$ has eigenvalues $25,9$, so the singular values are $\sigma_1=5,\sigma_2=3$ and the rank is $2$.`,
                    t`Take $V=I$ with $v_1=e_1,v_2=e_2$. Then $Av_1=(5,0)=5e_1$ gives $u_1=e_1$, and $Av_2=(0,-3)=3(0,-1)$ gives $u_2=(0,-1)$; thus $U=\operatorname{diag}(1,-1)$ and $\Sigma=\operatorname{diag}(5,3)$.`,
                    t`The best rank-one approximation is $\sigma_1u_1v_1^T=5\begin{pmatrix}1&0\\0&0\end{pmatrix}=\begin{pmatrix}5&0\\0&0\end{pmatrix}$.`,
                    t`The residual is $A-A_1=\begin{pmatrix}0&0\\0&-3\end{pmatrix}$ with singular value $3$, so the spectral error is $3$ and the Frobenius error is $\sqrt{3^2}=3$.`,
                ],
                result: t`Singular values $5,3$, rank $2$, $U=\operatorname{diag}(1,-1)$, $V=I$; $A_1=\operatorname{diag}(5,0)$ with spectral error $3$ and Frobenius error $3$.`,
            },
            {
                title: "SVD when the larger singular value sits in the second entry",
                prompt: t`Compute the SVD of $A=\begin{pmatrix}2&0\\0&-4\end{pmatrix}$, state its rank and singular values, and find the best rank-one approximation together with its spectral and Frobenius errors.`,
                hint: t`$A^TA=\operatorname{diag}(4,16)$ has eigenvalues $16$ and $4$, so the first right singular vector is $e_2$.`,
                steps: [
                    t`$A^TA=\begin{pmatrix}4&0\\0&16\end{pmatrix}$ has eigenvalues $16,4$, so the singular values in descending order are $\sigma_1=4,\sigma_2=2$; both are positive, so the rank is $2$.`,
                    t`For $\sigma_1=4$ take $v_1=e_2$; then $Av_1=(0,-4)=4(0,-1)$ gives $u_1=(0,-1)$. For $\sigma_2=2$ take $v_2=e_1$; then $Av_2=(2,0)=2e_1$ gives $u_2=e_1$. Thus $U=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, $V=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $\Sigma=\operatorname{diag}(4,2)$.`,
                    t`Since $u_1v_1^T=\begin{pmatrix}0&0\\0&-1\end{pmatrix}$, the best rank-one approximation is $A_1=\sigma_1u_1v_1^T=\begin{pmatrix}0&0\\0&-4\end{pmatrix}$.`,
                    t`The residual is $A-A_1=\begin{pmatrix}2&0\\0&0\end{pmatrix}$ with singular value $2$, so both the spectral and Frobenius errors equal $2$.`,
                ],
                result: t`Singular values $4,2$, rank $2$, $A_1=\operatorname{diag}(0,-4)$ with spectral error $2$ and Frobenius error $2$.`,
            },
            {
                title: "SVD of a positive diagonal matrix",
                prompt: t`Compute the SVD of $A=\begin{pmatrix}4&0\\0&1\end{pmatrix}$, state its rank and singular values, and find the best rank-one approximation together with its spectral and Frobenius errors.`,
                hint: t`Here $A$ is already symmetric positive definite, so $U=V=I$ and $\Sigma=A$.`,
                steps: [
                    t`$A^TA=\operatorname{diag}(16,1)$ has eigenvalues $16,1$, giving singular values $\sigma_1=4,\sigma_2=1$ and rank $2$.`,
                    t`Taking $V=I$ gives $Av_1=4e_1$ and $Av_2=e_2$, so $U=I$ and $\Sigma=\operatorname{diag}(4,1)$; the singular vectors are orthonormal.`,
                    t`The best rank-one approximation is $\sigma_1u_1v_1^T=\begin{pmatrix}4&0\\0&0\end{pmatrix}$.`,
                    t`The residual is $\begin{pmatrix}0&0\\0&1\end{pmatrix}$ with singular value $1$, so both the spectral and Frobenius errors equal $1$.`,
                ],
                result: t`Singular values $4,1$, rank $2$, $A_1=\operatorname{diag}(4,0)$ with spectral error $1$ and Frobenius error $1$.`,
            },
        ],
        pitfalls: [
            t`Padding or ordering singular values inconsistently: list them descending and apply the same ordering to the columns of $U$ and $V$, or the outer-product expansion will not sum to $A$.`,
            t`Reading eigenvalues as singular values for a general square matrix: $\sigma_i$ are the square roots of eigenvalues of $A^TA$, and they equal $|\lambda_i|$ only for normal matrices.`,
            t`Confusing the two Eckart–Young errors: the spectral error of the best rank-$k$ approximation is the single next singular value $\sigma_{k+1}$, while the Frobenius error is the square root of the sum of squares of all remaining singular values.`,
        ],
        coding: [
            {
                title: "Coding lab: Singular values of a 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d) for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. Use the invariants $F=a^2+b^2+c^2+d^2$ and $D=\det(A)=ad-bc$: the squared singular values are $\frac{F\pm\sqrt{F^2-4D^2}}{2}$. Return the singular values as a tuple sorted descending, each rounded to 6 decimals; clamp tiny negative values to zero before taking square roots.`,
                language: "python",
                starter: t`import math

def solve(a, b, c, d):
    # Return (sigma_max, sigma_min) rounded to 6 decimals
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
    return (round(s1, 6), round(s2, 6))
`,
                hint: t`The Frobenius norm squared equals sigma_1^2 + sigma_2^2 and the determinant squared equals sigma_1^2 * sigma_2^2, so the two squared singular values solve a quadratic.`,
                checks: [
                    t`Uses the trace and determinant of $A^TA$ through $F$ and $D$.`,
                    t`Clamps rounding noise to zero and returns a descending pair of floats rounded to 6 decimals.`,
                    t`solve(3, 0, 0, -2) returns (3.0, 2.0) and solve(0, 1, 0, 0) returns (1.0, 0.0).`,
                ],
            },
            {
                title: "Coding lab: Eckart-Young truncation errors",
                prompt: t`Implement solve(sigmas, k) where sigmas is a non-increasing list of nonnegative singular values and k is a nonnegative integer. Return the pair (spectral_error, frobenius_error) for truncating after k terms, each rounded to 6 decimals. The spectral error is sigmas[k] if k < len(sigmas) else 0, and the Frobenius error is $\sqrt{\sum_{i\ge k}\text{sigmas}[i]^2}$. Return None if k < 0.`,
                language: "python",
                starter: t`import math

def solve(sigmas, k):
    # Return (spectral_error, frobenius_error) rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(sigmas, k):
    if k < 0:
        return None
    spectral = sigmas[k] if k < len(sigmas) else 0.0
    tail = sum(s * s for s in sigmas[k:])
    return (round(spectral, 6), round(math.sqrt(tail), 6))
`,
                hint: t`Slice the list at index k; the spectral error is the first element of the tail, and the Frobenius error is the square root of the sum of squares of the tail.`,
                checks: [
                    t`Returns None for negative k and (0.0, 0.0) when k covers all singular values.`,
                    t`Uses the single next singular value for the spectral error and the whole tail for the Frobenius error.`,
                    t`solve([5, 3, 1], 1) returns (3.0, 3.162278) and solve([4, 2], 1) returns (2.0, 2.0).`,
                ],
            },
            {
                title: "Coding lab: Best rank-one approximation of a 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d) for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. Compute the leading right singular vector $v$ as a unit eigenvector of $A^TA=\begin{pmatrix}p&q\\q&r\end{pmatrix}$: if $q\ne0$, take $v$ proportional to $(q,\lambda_1-p)$; if $q=0$, use $(1,0)$ when $p\ge r$ and $(0,1)$ otherwise; if $A=0$, return the zero matrix. Then return the best rank-one approximation $(Av)v^T$ as a nested tuple $((x,y),(z,w))$ of floats rounded to 6 decimals.`,
                language: "python",
                starter: t`import math

def solve(a, b, c, d):
    # Return best rank-one approximation as ((x, y), (z, w))
    pass
`,
                solution: t`import math

def solve(a, b, c, d):
    p = a * a + c * c
    q = a * b + c * d
    r = b * b + d * d
    if p == 0 and q == 0 and r == 0:
        return ((0.0, 0.0), (0.0, 0.0))
    root = math.sqrt((p - r) ** 2 + 4.0 * q * q)
    lam1 = ((p + r) + root) / 2.0
    if abs(q) > 1e-12:
        v1, v2 = q, lam1 - p
    elif p >= r:
        v1, v2 = 1.0, 0.0
    else:
        v1, v2 = 0.0, 1.0
    norm_v = math.hypot(v1, v2)
    v1, v2 = v1 / norm_v, v2 / norm_v
    w1 = a * v1 + b * v2
    w2 = c * v1 + d * v2
    return (
        (round(w1 * v1, 6), round(w1 * v2, 6)),
        (round(w2 * v1, 6), round(w2 * v2, 6)),
    )
`,
                hint: t`For rank one, $Av=\sigma_1u_1$, so the best approximation is $\sigma_1u_1v^T=(Av)v^T$; no separate normalization of $Av$ is needed.`,
                checks: [
                    t`Returns a 2x2 nested tuple of floats rounded to 6 decimals.`,
                    t`Handles the zero matrix and the diagonal-eigenvector case.`,
                    t`solve(3, 0, 0, -2) returns ((3.0, 0.0), (0.0, 0.0)) and solve(2, 1, 1, 2) returns ((1.5, 1.5), (1.5, 1.5)).`,
                ],
            },
            {
                title: "Coding lab: Rank and condition number from singular values",
                prompt: t`Implement solve(a, b, c, d) for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. Compute the singular values via the formula in the first lab. Let $\sigma_{\max}=\sigma_1$; count the rank as the number of singular values greater than $10^{-9}\max(1,\sigma_1)$. Return (rank, kappa) where kappa is $\sigma_1/\sigma_2$ rounded to 6 decimals when the rank is 2, and None otherwise.`,
                language: "python",
                starter: t`import math

def solve(a, b, c, d):
    # Return (rank, condition_number_or_None)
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
    tol = 1e-9 * max(1.0, s1)
    rank = (1 if s1 > tol else 0) + (1 if s2 > tol else 0)
    kappa = round(s1 / s2, 6) if rank == 2 else None
    return (rank, kappa)
`,
                hint: t`Use the singular values from the Frobenius-determinant formula; define rank by the tolerance cutoff, and divide only when both singular values exceed it.`,
                checks: [
                    t`Returns an integer rank and either a rounded float or None.`,
                    t`Uses a tolerance proportional to the largest singular value.`,
                    t`solve(3, 0, 0, -2) returns (2, 1.5), solve(1, 2, 2, 4) returns (1, None), and solve(0, 0, 0, 0) returns (0, None).`,
                ],
            },
        ],
    },
    "L6.5": {
        bridge: {
            intro: t`Many matrices in practice are rectangular or singular, so ordinary inverses do not exist, yet least-squares problems still need a canonical answer. The Moore–Penrose pseudoinverse supplies it through the SVD: it maps data to the minimum-norm least-squares solution and acts as an orthogonal projection on each subspace. The lesson also treats generalized eigenproblems $Ax=\lambda Bx$ with positive definite $B$ and Weyl-type perturbation bounds that quantify how eigenvalues move under matrix errors.`,
            assumes: [
                t`You can compute the SVD of a small matrix and multiply matrices using $U\Sigma V^T$.`,
                t`You can solve an overdetermined linear system by least squares and recognize orthogonality to a column space.`,
                t`You know that a symmetric matrix is positive definite when all its eigenvalues are positive, and you can take its square root through the spectral theorem.`,
                t`You can compute eigenvalues of a $2\times2$ matrix and understand the operator norm $\|E\|_2$ of a symmetric matrix as its largest absolute eigenvalue.`,
            ],
            glossary: [
                { term: "Moore–Penrose pseudoinverse", meaning: t`For $A=U\Sigma V^T$, the matrix $A^+=V\Sigma^+U^T$, where $\Sigma^+$ reciprocates each positive singular value and keeps zeros as zeros.` },
                { term: "Minimum-norm least squares", meaning: t`Among all minimizers of $\|Ax-b\|_2$, choose the one with smallest $\|x\|_2$; it is uniquely $x^+=A^+b$.` },
                { term: "Orthogonal projector", meaning: t`A matrix $P$ with $P^2=P=P^*$; $AA^+$ projects onto the column space of $A$ and $A^+A$ onto its row space.` },
                { term: "Generalized eigenproblem", meaning: t`The equation $Ax=\lambda Bx$ with $B$ positive definite; dividing by $B$ yields a standard eigenproblem for a symmetric matrix.` },
                { term: "Weyl perturbation bound", meaning: t`For Hermitian $A$ and $E$ with ordered eigenvalues, $|\lambda_i(A+E)-\lambda_i(A)|\le\|E\|_2$ for every $i$.` },
            ],
            check: {
                question: t`Let $A=\begin{pmatrix}2&0\\0&0\end{pmatrix}$ and $b=(4,3)^T$. Find the minimum-norm least-squares solution of $Ax\approx b$, the residual, and verify the residual is orthogonal to $\operatorname{col}(A)$.`,
                answer: t`$Ax=(2x_1,0)^T$, so minimizing $\|Ax-b\|_2^2=(2x_1-4)^2+9$ gives $x_1=2$ and $x_2$ is free; minimum norm sets $x_2=0$, so $x^+=(2,0)^T$. Then $Ax^+=(4,0)^T$, the residual is $(0,3)^T$, and its dot product with every vector $(t,0)^T$ in $\operatorname{col}(A)$ is $0$.`,
            },
        },
        deepDive: [
            {
                heading: "Pseudoinverse from the SVD and least squares",
                paragraphs: [
                    t`Let $A=U\Sigma V^T$ have rank $r$, with positive singular values $\sigma_1,\dots,\sigma_r$. Define $\Sigma^+$ by replacing $\sigma_i$ with $1/\sigma_i$ for $i\le r$, keeping all other diagonal entries zero, and set $A^+=V\Sigma^+U^T$. This satisfies $AA^+=U\operatorname{diag}(1,\dots,1,0,\dots)U^T$, the orthogonal projector onto $\operatorname{col}(A)$, and $A^+A=V\operatorname{diag}(1,\dots,1,0,\dots)V^T$, the projector onto the row space. On the row space $A^+$ acts as a left inverse; on the null space it acts as zero. Equivalently, $A^+$ is the unique matrix satisfying $AA^+A=A$, $A^+AA^+=A^+$, $(AA^+)^*=AA^+$, and $(A^+A)^*=A^+A$.`,
                    t`For any right-hand side $b$, write $b=b_{\parallel}+b_{\perp}$ with $b_{\parallel}=AA^+b\in\operatorname{col}(A)$ and $b_{\perp}\perp\operatorname{col}(A)$. Then $x^+=A^+b$ satisfies $Ax^+=b_{\parallel}$, so $b-Ax^+=b_{\perp}$ is orthogonal to every vector in $\operatorname{col}(A)$; this is exactly the normal-equation condition for a minimizer. Any other minimizer differs by an element of $\ker(A)$, hence has strictly larger norm unless it equals $x^+$. Thus $x^+=A^+b$ is the unique minimum-norm least-squares solution. For full column rank, $A^+=(A^TA)^{-1}A^T$, but for rank-deficient matrices the normal matrix $A^TA$ is singular, so one must use the SVD and reciprocate only positive singular values.`,
                ],
            },
            {
                heading: "Definite generalized problems and perturbation sensitivity",
                paragraphs: [
                    t`A generalized eigenproblem $Ax=\lambda Bx$ with $A$ Hermitian and $B$ Hermitian positive definite becomes a standard Hermitian eigenproblem after the change of variable $y=B^{1/2}x$. Multiplying by $B^{-1/2}$ gives $B^{-1/2}AB^{-1/2}y=\lambda y$, where $C=B^{-1/2}AB^{-1/2}$ is Hermitian, so all generalized eigenvalues are real. If $Cy=\lambda y$, then $x=B^{-1/2}y$ solves $Ax=\lambda Bx$; eigenvectors for distinct eigenvalues are $B$-orthogonal, $x_i^*Bx_j=0$. This also gives the variational characterization through the quotient $(x^*Ax)/(x^*Bx)$, which is finite for $x\ne0$ because $B$ is positive definite.`,
                    t`Weyl's theorem controls how eigenvalues move under Hermitian perturbations. If $A$ and $E$ are Hermitian with ordered eigenvalues, then $\max_i|\lambda_i(A+E)-\lambda_i(A)|\le\|E\|_2$; this follows directly from the Rayleigh characterization because $x^*(A+E)x$ differs from $x^*Ax$ by at most $\|E\|_2\|x\|_2^2$. The bound is tight and applies to singular values as well. Nonnormal matrices behave very differently: eigenvalue sensitivity depends on eigenvector conditioning, and a perturbation of size $\varepsilon$ can move an eigenvalue by about $\sqrt{\varepsilon}$ near a Jordan block. For example, perturbing the nilpotent $2\times2$ matrix $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ in its $(2,1)$ entry by $\varepsilon$ gives eigenvalues $\pm\sqrt{\varepsilon}$, far larger than $\varepsilon$ for small $\varepsilon$.`,
                ],
            },
        ],
        exampleVariants: {
            "Pseudoinverse of a rank-one matrix and a generalized eigenproblem": [
                {
                    title: "Pseudoinverse of an all-ones scaled matrix and a generalized problem",
                    prompt: t`(a) Compute $A^+$ for $A=\begin{pmatrix}2&2\\2&2\end{pmatrix}$ and use it to find the minimum-norm least-squares solution for $b=(4,0)^T$. (b) Solve the generalized eigenproblem $Ax=\lambda Bx$ with $A=\begin{pmatrix}6&2\\2&6\end{pmatrix}$ and $B=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.`,
                    hint: t`For rank-one $A$, $A^+=A^T/\|A\|_F^2$; for (b), compute $\det(A-\lambda B)$ and read off the eigenvectors.`,
                    steps: [
                        t`$A$ has rank one and $\|A\|_F^2=4+4+4+4=16$, so $A^+=A^T/16=\frac18\begin{pmatrix}1&1\\1&1\end{pmatrix}$.`,
                        t`Then $x^+=A^+b=\frac18(4,4)^T=(1/2,1/2)^T$; indeed $Ax^+=(2,2)^T$ and $b-Ax^+=(2,-2)^T$ is orthogonal to $(1,1)^T$.`,
                        t`For (b), $A-\lambda B=\begin{pmatrix}6-2\lambda&2-\lambda\\2-\lambda&6-2\lambda\end{pmatrix}$ has determinant $(6-2\lambda)^2-(2-\lambda)^2=(4-\lambda)(8-3\lambda)$, so $\lambda=4$ or $\lambda=8/3$.`,
                        t`At $\lambda=4$, $A-4B=\begin{pmatrix}-2&-2\\-2&-2\end{pmatrix}$ gives eigenvector $(1,-1)^T$. At $\lambda=8/3$, $A-\frac83B=\begin{pmatrix}2/3&-2/3\\-2/3&2/3\end{pmatrix}$ gives eigenvector $(1,1)^T$.`,
                    ],
                    result: t`(a) $A^+=\frac18\begin{pmatrix}1&1\\1&1\end{pmatrix}$ and $x^+=(1/2,1/2)^T$. (b) Generalized eigenvalues $4$ and $8/3$ with eigenvectors $(1,-1)^T$ and $(1,1)^T$.`,
                },
                {
                    title: "Pseudoinverse of a diagonal rank-one matrix and a generalized problem",
                    prompt: t`(a) Compute $A^+$ for $A=\begin{pmatrix}3&0\\0&0\end{pmatrix}$ and use it to find the minimum-norm least-squares solution for $b=(6,5)^T$. (b) Solve the generalized eigenproblem $Ax=\lambda Bx$ with $A=\begin{pmatrix}5&1\\1&5\end{pmatrix}$ and $B=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.`,
                    hint: t`The pseudoinverse reciprocates only the nonzero singular value $3$; in (b) factor $\det(A-\lambda B)=(4-\lambda)(6-3\lambda)$.`,
                    steps: [
                        t`The SVD has $\sigma_1=3,\sigma_2=0$, so $A^+=\operatorname{diag}(1/3,0)$.`,
                        t`Then $x^+=A^+b=(2,0)^T$, $Ax^+=(6,0)^T$, and the residual $(0,5)^T$ is orthogonal to $\operatorname{col}(A)=\operatorname{span}\{(1,0)^T\}$.`,
                        t`For (b), $\det(A-\lambda B)=(5-2\lambda)^2-(1-\lambda)^2=(4-\lambda)(6-3\lambda)=3(4-\lambda)(2-\lambda)$, so the generalized eigenvalues are $4$ and $2$.`,
                        t`At $\lambda=4$, $A-4B=\begin{pmatrix}-3&-3\\-3&-3\end{pmatrix}$ gives $(1,-1)^T$; at $\lambda=2$, $A-2B=\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ gives $(1,1)^T$.`,
                    ],
                    result: t`(a) $A^+=\operatorname{diag}(1/3,0)$ and $x^+=(2,0)^T$. (b) Generalized eigenvalues $4$ and $2$ with eigenvectors $(1,-1)^T$ and $(1,1)^T$.`,
                },
                {
                    title: "Pseudoinverse of a non-symmetric rank-one matrix and a generalized problem",
                    prompt: t`(a) Compute $A^+$ for $A=\begin{pmatrix}1&3\\3&9\end{pmatrix}$ and use it to find the minimum-norm least-squares solution for $b=(5,5)^T$. (b) Solve the generalized eigenproblem $Ax=\lambda Bx$ with $A=\begin{pmatrix}7&1\\1&7\end{pmatrix}$ and $B=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.`,
                    hint: t`Write $A=uu^T$ with $u=(1,3)$ and $\|u\|^2=10$; then $A=10\hat u\hat u^T$ so $A^+=A/100$.`,
                    steps: [
                        t`Here $A=uu^T$ with $u=(1,3)^T$ and $\|u\|^2=10$, so the only nonzero singular value is $\sigma_1=10$ and $A^+=\frac1{10}\hat u\hat u^T=\frac1{100}A=\frac1{100}\begin{pmatrix}1&3\\3&9\end{pmatrix}$.`,
                        t`Then $x^+=A^+b=\frac1{100}(20,60)^T=(1/5,3/5)^T$. Also $Ax^+=(2,6)^T$ and $b-Ax^+=(3,-1)^T$, which is orthogonal to $\operatorname{col}(A)=\operatorname{span}\{(1,3)^T\}$ because $3-3=0$.`,
                        t`For (b), $\det(A-\lambda B)=(7-2\lambda)^2-(1-\lambda)^2=(6-\lambda)(8-3\lambda)$, so $\lambda=6$ or $\lambda=8/3$.`,
                        t`At $\lambda=6$, $A-6B=\begin{pmatrix}-5&-5\\-5&-5\end{pmatrix}$ gives $(1,-1)^T$; at $\lambda=8/3$, $A-\frac83B=\begin{pmatrix}5/3&-5/3\\-5/3&5/3\end{pmatrix}$ gives $(1,1)^T$.`,
                    ],
                    result: t`(a) $A^+=\frac1{100}\begin{pmatrix}1&3\\3&9\end{pmatrix}$ and $x^+=(1/5,3/5)^T$. (b) Generalized eigenvalues $6$ and $8/3$ with eigenvectors $(1,-1)^T$ and $(1,1)^T$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Minimum-norm least squares for a symmetric rank-one matrix",
                prompt: t`Let $A=\begin{pmatrix}4&2\\2&1\end{pmatrix}$. Compute $A^+$ from its SVD, solve the least-squares problem $\min_x\|Ax-b\|_2$ for $b=(2,0)^T$ using $A^+$, and verify the residual is orthogonal to $\operatorname{col}(A)$.`,
                hint: t`Write $A=aa^T$ with $a=(2,1)$; then $\|a\|^2=5$ and the single singular value is $5$.`,
                steps: [
                    t`Since $a=(2,1)^T$ has $\|a\|^2=5$, $A=aa^T=5\hat u\hat u^T$ with $\hat u=a/\sqrt5$; the nonzero singular value is $\sigma_1=5$ and the second is $0$.`,
                    t`Hence $A^+=\frac15\hat u\hat u^T=\frac1{25}A=\frac1{25}\begin{pmatrix}4&2\\2&1\end{pmatrix}$.`,
                    t`Then $x^+=A^+b=\frac1{25}(8,4)^T=(8/25,4/25)^T$.`,
                    t`Check: $Ax^+=\frac1{25}(40,20)^T=(8/5,4/5)^T=(4/5)(2,1)^T$, so the residual $b-Ax^+=(2/5,-4/5)^T$ satisfies $(2/5,-4/5)\cdot(2,1)=4/5-4/5=0$, orthogonal to $\operatorname{col}(A)$; $x^+$ also lies in the row space, so it is minimum norm.`,
                ],
                result: t`$A^+=\frac1{25}\begin{pmatrix}4&2\\2&1\end{pmatrix}$, $x^+=(8/25,4/25)^T$, and the residual $(2/5,-4/5)^T\perp\operatorname{col}(A)$.`,
            },
            {
                title: "Minimum-norm least squares for a scaled all-ones matrix",
                prompt: t`Let $A=\begin{pmatrix}4&4\\4&4\end{pmatrix}$. Compute $A^+$ from its SVD, solve the least-squares problem $\min_x\|Ax-b\|_2$ for $b=(1,0)^T$ using $A^+$, and verify the residual is orthogonal to $\operatorname{col}(A)$.`,
                hint: t`Write $A=8\hat u\hat u^T$ with $\hat u=(1,1)/\sqrt2$, or use $A^+=A^T/\|A\|_F^2$ because the rank is one.`,
                steps: [
                    t`The matrix has rank one and $\|A\|_F^2=16+16+16+16=64$, so $A^+=A^T/64=\frac1{16}\begin{pmatrix}1&1\\1&1\end{pmatrix}$.`,
                    t`Then $x^+=A^+b=\frac1{16}(1,1)^T$, and $x^+$ lies in $\operatorname{row}(A)=\operatorname{span}\{(1,1)^T\}$, which is the minimum-norm direction.`,
                    t`Moreover $Ax^+=\frac1{16}(8,8)^T=(1/2,1/2)^T$, so the residual is $b-Ax^+=(1/2,-1/2)^T$.`,
                    t`Its dot product with $(1,1)^T$ is $1/2-1/2=0$, so it is orthogonal to $\operatorname{col}(A)=\operatorname{span}\{(1,1)^T\}$, as required by the normal equations.`,
                ],
                result: t`$A^+=\frac1{16}\begin{pmatrix}1&1\\1&1\end{pmatrix}$, $x^+=(1/16,1/16)^T$, and the residual $(1/2,-1/2)^T\perp\operatorname{col}(A)$.`,
            },
            {
                title: "Minimum-norm least squares for a non-symmetric rank-one matrix",
                prompt: t`Let $A=\begin{pmatrix}0&2\\0&4\end{pmatrix}$. Compute $A^+$ from its SVD, solve the least-squares problem $\min_x\|Ax-b\|_2$ for $b=(1,0)^T$ using $A^+$, and verify the residual is orthogonal to $\operatorname{col}(A)$.`,
                hint: t`Write $A=ab^T$ with $a=(1,2)^T$ and $b=(0,2)^T$; the singular value is $\|a\|\|b\|=2\sqrt5$.`,
                steps: [
                    t`Factor $A=ab^T$ with $a=(1,2)^T$, $\|a\|=\sqrt5$, and $b=(0,2)^T$, $\|b\|=2$. Thus $\sigma_1=2\sqrt5$, with unit right vector $v=(0,1)^T$ and unit left vector $u=a/\sqrt5$.`,
                    t`Using $A^+=\frac1{\sigma_1}vu^T$ gives $A^+=\frac1{2\sqrt5}\begin{pmatrix}0\\1\end{pmatrix}\frac1{\sqrt5}(1,2)=\frac1{10}\begin{pmatrix}0&0\\1&2\end{pmatrix}$.`,
                    t`Then $x^+=A^+b=(0,1/10)^T$. Also $Ax^+=(0.2,0.4)^T=(1/5)(1,2)^T$, so the residual is $b-Ax^+=(4/5,-2/5)^T$.`,
                    t`The column space of $A$ is spanned by $(1,2)^T$, and $(4/5,-2/5)\cdot(1,2)=4/5-4/5=0$, so the residual is orthogonal to $\operatorname{col}(A)$.`,
                ],
                result: t`$A^+=\frac1{10}\begin{pmatrix}0&0\\1&2\end{pmatrix}$, $x^+=(0,1/10)^T$, and the residual $(4/5,-2/5)^T\perp\operatorname{col}(A)$.`,
            },
        ],
        pitfalls: [
            t`Computing a pseudoinverse by inverting $A^TA$: when $A$ is rank deficient, $A^TA$ is singular, so use the SVD and reciprocate only the positive singular values.`,
            t`Solving $Ax=\lambda Bx$ as if $B$ were the identity: generalized eigenvalues are not the ordinary eigenvalues of $A$, and generalized eigenvectors are $B$-orthogonal rather than Euclidean orthogonal.`,
            t`Applying the Weyl bound to arbitrary nonnormal matrices: the bound $|\lambda_i(A+E)-\lambda_i(A)|\le\|E\|_2$ is guaranteed for Hermitian (and normal) perturbations; nonnormal matrices can have much larger eigenvalue shifts.`,
        ],
        coding: [
            {
                title: "Coding lab: Pseudoinverse of a rank-at-most-one 2x2 matrix",
                prompt: t`Implement solve(a, b, c, d) for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. If $\det(A)\ne0$, return None. Otherwise, if $A$ is the zero matrix return the zero matrix; for nonzero rank-one $A$ use $A^+=A^T/\|A\|_F^2$. Return the pseudoinverse as a nested tuple $((x,y),(z,w))$ of floats rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(a, b, c, d):
    # Return A^+ as ((x, y), (z, w)) rounded to 6 decimals, or None
    pass
`,
                solution: t`def solve(a, b, c, d):
    if a * d - b * c != 0:
        return None
    f = a * a + b * b + c * c + d * d
    if f == 0:
        return ((0.0, 0.0), (0.0, 0.0))
    return ((round(a / f, 6), round(c / f, 6)), (round(b / f, 6), round(d / f, 6)))
`,
                hint: t`For a nonzero rank-one matrix, the single singular value satisfies $\sigma_1^2=\|A\|_F^2$, so $A^+=A^T/\|A\|_F^2$.`,
                checks: [
                    t`Returns None for full-rank matrices.`,
                    t`Returns a transposed-and-scaled matrix of rounded floats for rank-one input, and zeros for the zero matrix.`,
                    t`solve(1, 1, 1, 1) returns ((0.25, 0.25), (0.25, 0.25)) and solve(1, 2, 3, 4) returns None.`,
                ],
            },
            {
                title: "Coding lab: Minimum-norm least squares for rank-at-most-one A",
                prompt: t`Implement solve(a, b, c, d, y1, y2) for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ and right-hand side $y=(y_1,y_2)$. If $\det(A)\ne0$, return None. Otherwise compute the minimum-norm least-squares solution $x=A^+y$: if $A$ is zero return $(0.0,0.0)$; for nonzero rank-one $A$ use $A^+y=A^Ty/\|A\|_F^2$. Return the pair $(x_1,x_2)$ rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(a, b, c, d, y1, y2):
    # Return (x1, x2) rounded to 6 decimals, or None
    pass
`,
                solution: t`def solve(a, b, c, d, y1, y2):
    if a * d - b * c != 0:
        return None
    f = a * a + b * b + c * c + d * d
    if f == 0:
        return (0.0, 0.0)
    x1 = (a * y1 + c * y2) / f
    x2 = (b * y1 + d * y2) / f
    return (round(x1, 6), round(x2, 6))
`,
                hint: t`The vector $A^Ty$ is $(a y_1+c y_2,\ b y_1+d y_2)$; divide by the squared Frobenius norm of $A$.`,
                checks: [
                    t`Returns None for full-rank matrices and zeros for the zero matrix.`,
                    t`Returns a pair of floats rounded to 6 decimals.`,
                    t`solve(1, 1, 1, 1, 2, 0) returns (0.5, 0.5) and solve(1, 2, 2, 4, 1, 1) returns (0.12, 0.24).`,
                ],
            },
            {
                title: "Coding lab: Generalized eigenvalues for fixed positive definite B",
                prompt: t`Implement solve(a, b, d) for the generalized eigenproblem $Ax=\lambda Bx$ where $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$ and $B=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. The characteristic equation is $3\lambda^2+2(b-a-d)\lambda+(ad-b^2)=0$. Return the two real generalized eigenvalues sorted descending, each rounded to 6 decimals, using the quadratic formula and math.sqrt.`,
                language: "python",
                starter: t`import math

def solve(a, b, d):
    # Return (lambda_max, lambda_min) rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(a, b, d):
    q = 2.0 * (b - a - d)
    c = a * d - b * b
    disc = max(0.0, q * q - 12.0 * c)
    root = math.sqrt(disc)
    l1 = (-q + root) / 6.0
    l2 = (-q - root) / 6.0
    return (round(max(l1, l2), 6), round(min(l1, l2), 6))
`,
                hint: t`Expand $\det(A-\lambda B)$ with the given B to get $3\lambda^2+2(b-a-d)\lambda+(ad-b^2)=0$, then apply $(-q\pm\sqrt{q^2-12c})/6$ where $q=2(b-a-d)$ and $c=ad-b^2$.`,
                checks: [
                    t`Uses the generalized characteristic equation with the fixed matrix $B$.`,
                    t`Returns a descending pair of floats rounded to 6 decimals.`,
                    t`solve(4, 1, 4) returns (3.0, 1.666667), solve(5, 1, 5) returns (4.0, 2.0), and solve(6, 2, 6) returns (4.0, 2.666667).`,
                ],
            },
            {
                title: "Coding lab: Weyl perturbation check for symmetric 2x2 matrices",
                prompt: t`Implement solve(a, b, d, e, f, h) for symmetric $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$ and $E=\begin{pmatrix}e&f\\f&h\end{pmatrix}$. Compute the ordered eigenvalue pairs of $A$ and $A+E$ using the symmetric formula, form the maximum absolute difference between corresponding sorted eigenvalues, and compute $\|E\|_2$ as the largest absolute eigenvalue of $E$. Return the triple (max_shift, norm_E, holds) where max_shift and norm_E are rounded to 6 decimals and holds is True exactly when max_shift <= norm_E + 1e-9.`,
                language: "python",
                starter: t`import math

def solve(a, b, d, e, f, h):
    # Return (max_shift, norm_E, holds)
    pass
`,
                solution: t`import math

def solve(a, b, d, e, f, h):
    def eigs(x, y, z):
        root = math.sqrt((x - z) ** 2 + 4.0 * y * y)
        return ((x + z + root) / 2.0, (x + z - root) / 2.0)

    l1, l2 = eigs(a, b, d)
    m1, m2 = eigs(a + e, b + f, d + h)
    shift = max(abs(m1 - l1), abs(m2 - l2))
    ee1, ee2 = eigs(e, f, h)
    norm_e = max(abs(ee1), abs(ee2))
    return (round(shift, 6), round(norm_e, 6), shift <= norm_e + 1e-9)
`,
                hint: t`Write a helper for the two eigenvalues of a symmetric 2x2 matrix, sort them by the formula $\lambda_{\max}\ge\lambda_{\min}$, compare matching positions, and take the larger absolute eigenvalue of $E$ for the spectral norm.`,
                checks: [
                    t`Returns a triple of two rounded floats and a bool.`,
                    t`Matches ordered eigenvalues of $A$ and $A+E$.`,
                    t`solve(1, 0, 3, 0, 1, 0) returns (0.414214, 1.0, True) and solve(1, 0, 3, 0.5, 0, -0.5) returns (0.5, 0.5, True).`,
                ],
            },
        ],
    },
    "C6": {
        bridge: {
            intro: t`This checkpoint brings the spectral toolbox together: eigenvalues and diagonalization, Schur and Jordan structure, Hermitian spectral theory and Rayleigh bounds, the SVD and Eckart–Young approximation, pseudoinverses, generalized eigenproblems and perturbation bounds. Work through it as a synthesis: for a single matrix you should be able to move between its eigenvalues, singular values, orthogonal decomposition, conditioning and best low-rank approximation, and justify each step.`,
            assumes: [
                t`You can compute eigenvalues and eigenvectors of small matrices and orthogonal diagonalizations of symmetric matrices.`,
                t`You can derive and use the SVD from $A^TA$, including the spectral and Frobenius errors of a rank-$k$ truncation.`,
                t`You can compute a pseudoinverse from singular values and solve a minimum-norm least-squares problem.`,
                t`You know the Rayleigh quotient characterization of extreme eigenvalues and the Weyl perturbation bound for Hermitian matrices.`,
            ],
            glossary: [
                { term: "Condition number", meaning: t`For an invertible matrix, $\kappa_2(A)=\sigma_{\max}/\sigma_{\min}$; it measures the worst relative amplification of errors in solving $Ax=b$.` },
                { term: "Ordered singular values", meaning: t`Nonnegative numbers $\sigma_1\ge\sigma_2\ge\cdots\ge0$; for a normal matrix they are the absolute values of eigenvalues sorted separately by size.` },
                { term: "Best rank-k approximation", meaning: t`The SVD truncation $A_k=\sum_{i\le k}\sigma_iu_iv_i^T$, optimal in both spectral and Frobenius norms by Eckart–Young.` },
                { term: "Weyl bound", meaning: t`For Hermitian $A,E$, the ordered eigenvalues satisfy $|\lambda_i(A+E)-\lambda_i(A)|\le\|E\|_2$.` },
                { term: "Low-rank update", meaning: t`A matrix of the form $BA$ with rank at most the number of rows of $B$; its spectral norm is at most $\|B\|_2\|A\|_2$.` },
            ],
            check: {
                question: t`For $A=\operatorname{diag}(4,1)$, compute its eigenvalues, singular values, condition number, and best rank-one approximation with its spectral error.`,
                answer: t`Both eigenvalues and singular values are $4$ and $1$. The condition number is $\kappa_2(A)=4/1=4$. The best rank-one approximation is $\operatorname{diag}(4,0)$, with spectral error $\sigma_2=1$ and Frobenius error $1$.`,
            },
        },
        deepDive: [
            {
                heading: "How the spectral statements connect",
                paragraphs: [
                    t`For a symmetric or Hermitian matrix, the spectral theorem supplies an orthonormal eigenbasis and the decomposition $A=\sum_i\lambda_iu_iu_i^*$. Applying the same theorem to $A^TA$ yields the SVD of an arbitrary matrix, because $A^TA$ is symmetric positive semidefinite; its positive eigenvalues are the squared singular values, and the singular vectors build orthonormal bases for the four fundamental subspaces. This chain explains why the SVD exists without new machinery and why singular values are nonnegative even when eigenvalues are complex or negative. For a normal matrix the two decompositions share eigenvectors, so singular values are absolute values of eigenvalues; for general matrices they measure different things.`,
                    t`The Rayleigh quotient identifies extreme eigenvalues through optimization, and interlacing follows from restricting the optimization to subspaces. Weyl's bound is the stability consequence: perturbing a Hermitian matrix by $E$ moves every ordered eigenvalue by at most $\|E\|_2$. The SVD inherits an analogous stability: singular values are 1-Lipschitz under Hermitian perturbations of $A^TA$ and under perturbations of $A$. Eckart–Young then turns the singular value list into an approximation theorem, and the pseudoinverse reads off the components that survive truncation. These statements are not isolated tricks; they are different projections of the same orthonormal decomposition and optimization principle.`,
                ],
            },
            {
                heading: "Reading spectra of covariance, embedding and low-rank update matrices",
                paragraphs: [
                    t`A covariance matrix $\Sigma=\frac1n\sum_i x_ix_i^T$ is symmetric positive semidefinite, so its eigenvalues are nonnegative and its eigenvectors are orthogonal principal directions. The largest eigenvalue bounds the variance along any unit direction by the Rayleigh maximum, while the condition number $\lambda_{\max}/\lambda_{\min}$ controls how sensitively quadratic forms and linear systems built from $\Sigma$ respond to perturbations. In embedding matrices, columns or rows are vectors, and the Gram matrix $XX^T$ has the same nonzero eigenvalues as $X^TX$; its leading eigenvectors capture the dominant directions in the embedding, but eigenvalues alone do not measure semantic quality.`,
                    t`A low-rank adaptation update has the form $\Delta=BA$, where $B$ has $r$ columns and $A$ has $r$ rows, so $\operatorname{rank}(\Delta)\le r$ and its singular values are zero beyond index $r$. The submultiplicativity of the spectral norm gives $\|\Delta\|_2\le\|B\|_2\|A\|_2$, and Eckart–Young says the best rank-$r$ approximation to a target matrix is its SVD truncation; comparing $\Delta$ with that truncation through $\|\Delta-A_r\|_2$ or the Frobenius norm is a quantitative way to discuss approximation error. For nonnormal matrices, eigenvalues describe long-time behaviour of powers, while singular values and eigenvector conditioning describe transient growth and sensitivity; keep the two viewpoints separate.`,
                ],
            },
        ],
        exampleVariants: {
            "Eigen, SVD, condition number and best rank-one approximation": [
                {
                    title: "Spectral summary of a matrix with eigenvalues five and one",
                    prompt: t`For $A=\begin{pmatrix}3&2\\2&3\end{pmatrix}$, compute its eigenvalues, an orthogonal diagonalization, its singular values, its condition number $\kappa_2(A)$, and the best rank-one approximation with its spectral and Frobenius errors.`,
                    hint: t`The matrix is symmetric positive definite with eigenvectors $(1,1)$ and $(1,-1)$.`,
                    steps: [
                        t`The trace is $6$ and the determinant is $5$, so the eigenvalues are $5$ and $1$; orthonormal eigenvectors are $u=\frac{1}{\sqrt2}(1,1)$ for $5$ and $v=\frac{1}{\sqrt2}(1,-1)$ for $1$.`,
                        t`Hence $Q=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ gives an orthogonal diagonalization $Q^TAQ=\operatorname{diag}(5,1)$.`,
                        t`Because $A$ is symmetric positive definite, its singular values are $5$ and $1$, so $\kappa_2(A)=5/1=5$.`,
                        t`The best rank-one approximation is $5uu^T=\frac52\begin{pmatrix}1&1\\1&1\end{pmatrix}=\begin{pmatrix}2.5&2.5\\2.5&2.5\end{pmatrix}$. The residual is $\begin{pmatrix}0.5&-0.5\\-0.5&0.5\end{pmatrix}=vv^T$, so the spectral and Frobenius errors are both $1$.`,
                    ],
                    result: t`Eigenvalues $5,1$; $Q^TAQ=\operatorname{diag}(5,1)$; singular values $5,1$; $\kappa_2(A)=5$; $A_1=\begin{pmatrix}2.5&2.5\\2.5&2.5\end{pmatrix}$ with both errors equal to $1$.`,
                },
                {
                    title: "Spectral summary of an indefinite symmetric matrix",
                    prompt: t`For $A=\begin{pmatrix}1&3\\3&1\end{pmatrix}$, compute its eigenvalues, an orthogonal diagonalization, its singular values, its condition number $\kappa_2(A)$, and the best rank-one approximation with its spectral and Frobenius errors.`,
                    hint: t`The eigenvalues are $4$ and $-2$; take absolute values and sort for the singular values.`,
                    steps: [
                        t`The trace is $2$ and the determinant is $-8$, so $\lambda^2-2\lambda-8=(\lambda-4)(\lambda+2)$, giving eigenvalues $4$ and $-2$ with orthonormal eigenvectors $u=\frac{1}{\sqrt2}(1,1)$ and $v=\frac{1}{\sqrt2}(1,-1)$.`,
                        t`With $Q=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, we have $Q^TAQ=\operatorname{diag}(4,-2)$.`,
                        t`The singular values are the absolute eigenvalues sorted descending: $4$ and $2$, so $\kappa_2(A)=4/2=2$.`,
                        t`The best rank-one approximation comes from the singular value $4$ and equals $4uu^T=\frac42\begin{pmatrix}1&1\\1&1\end{pmatrix}=\begin{pmatrix}2&2\\2&2\end{pmatrix}$. The residual is $\begin{pmatrix}-1&1\\1&-1\end{pmatrix}$, whose only singular value is $2$, so both the spectral and Frobenius errors equal $2$.`,
                    ],
                    result: t`Eigenvalues $4,-2$; $Q^TAQ=\operatorname{diag}(4,-2)$; singular values $4,2$; $\kappa_2(A)=2$; $A_1=\begin{pmatrix}2&2\\2&2\end{pmatrix}$ with both errors equal to $2$.`,
                },
                {
                    title: "Spectral summary of a positive definite matrix with rational diagonalization",
                    prompt: t`For $A=\begin{pmatrix}6&2\\2&3\end{pmatrix}$, compute its eigenvalues, an orthogonal diagonalization, its singular values, its condition number $\kappa_2(A)$, and the best rank-one approximation with its spectral and Frobenius errors.`,
                    hint: t`The trace is $9$ and the determinant is $14$, giving eigenvalues $7$ and $2$; normalize the eigenvectors $(2,1)$ and $(1,-2)$.`,
                    steps: [
                        t`The trace is $9$ and the determinant is $18-4=14$, so $\lambda^2-9\lambda+14=(\lambda-7)(\lambda-2)$, giving eigenvalues $7$ and $2$.`,
                        t`For $7$, $A-7I=\begin{pmatrix}-1&2\\2&-4\end{pmatrix}$ has eigenvector $(2,1)$; for $2$, $A-2I=\begin{pmatrix}4&2\\2&1\end{pmatrix}$ has eigenvector $(1,-2)$. Normalize to $u=\frac{1}{\sqrt5}(2,1)$ and $v=\frac{1}{\sqrt5}(1,-2)$ and set $Q=(u\ v)$; then $Q^TQ=I$ and $Q^TAQ=\operatorname{diag}(7,2)$.`,
                        t`Since both eigenvalues are positive, the singular values are $7$ and $2$ and $\kappa_2(A)=7/2=3.5$.`,
                        t`The best rank-one approximation is $7uu^T=\frac75\begin{pmatrix}4&2\\2&1\end{pmatrix}=\begin{pmatrix}5.6&2.8\\2.8&1.4\end{pmatrix}$. The residual equals $2vv^T=\frac25\begin{pmatrix}1&-2\\-2&4\end{pmatrix}$, whose singular value is $2$, so the spectral and Frobenius errors are both $2$.`,
                    ],
                    result: t`Eigenvalues $7,2$; $Q=\frac{1}{\sqrt5}\begin{pmatrix}2&1\\1&-2\end{pmatrix}$, $Q^TAQ=\operatorname{diag}(7,2)$; singular values $7,2$; $\kappa_2(A)=3.5$; $A_1=\begin{pmatrix}5.6&2.8\\2.8&1.4\end{pmatrix}$ with both errors equal to $2$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Proof: Rayleigh lower bound and extreme eigenvalue perturbation",
                prompt: t`(a) Prove that for Hermitian $A$ with eigenvalues $\lambda_{\min}\le\cdots\le\lambda_{\max}$, every $x\ne0$ satisfies $\lambda_{\min}\|x\|_2^2\le x^*Ax$, with equality if and only if $x$ lies in the eigenspace of $\lambda_{\min}$. (b) Deduce from the Rayleigh characterization that for Hermitian $A,E$, $|\lambda_{\min}(A+E)-\lambda_{\min}(A)|\le\|E\|_2$.`,
                hint: t`Expand $x$ in an orthonormal eigenbasis and use the definition of the operator norm as the largest absolute eigenvalue for Hermitian matrices.`,
                steps: [
                    t`Write $x=\sum_ic_iu_i$ in an orthonormal eigenbasis $Au_i=\lambda_iu_i$. Then $x^*Ax=\sum_i\lambda_i|c_i|^2$ and $\|x\|_2^2=\sum_i|c_i|^2$.`,
                    t`Since $\lambda_i\ge\lambda_{\min}$ and $|c_i|^2\ge0$, we get $x^*Ax\ge\lambda_{\min}\sum_i|c_i|^2=\lambda_{\min}\|x\|_2^2$. Equality forces $|c_i|^2=0$ whenever $\lambda_i>\lambda_{\min}$, so $x$ is a nonzero vector in the $\lambda_{\min}$-eigenspace; conversely any such vector attains equality. Thus $\lambda_{\min}(A)=\min_{x\ne0}R_A(x)$.`,
                    t`For part (b), let $x$ be a unit eigenvector of $A+E$ for $\lambda_{\min}(A+E)$. Then $\lambda_{\min}(A+E)=x^*(A+E)x=x^*Ax+x^*Ex\ge\lambda_{\min}(A)+\lambda_{\min}(E)\ge\lambda_{\min}(A)-\|E\|_2$.`,
                    t`Conversely, let $y$ be a unit eigenvector of $A$ for $\lambda_{\min}(A)$ and apply the same inequality with $A+E$ in place of $A$ and $-E$ in place of $E$: $\lambda_{\min}(A)\ge\lambda_{\min}(A+E)-\|E\|_2$. Combining the two inequalities gives $|\lambda_{\min}(A+E)-\lambda_{\min}(A)|\le\|E\|_2$.`,
                ],
                result: t`The lower Rayleigh bound follows from the weighted expansion, with equality exactly in the minimum eigenspace; comparing minimum Rayleigh quotients of $A$ and $A+E$ yields the perturbation bound for $\lambda_{\min}$.`,
            },
            {
                title: "Proof: Upper Rayleigh bound and perturbation of the largest eigenvalue",
                prompt: t`(a) Prove that for Hermitian $A$, every $x\ne0$ satisfies $x^*Ax\le\lambda_{\max}\|x\|_2^2$, with equality if and only if $x$ lies in the eigenspace of $\lambda_{\max}$. (b) Use the Rayleigh quotient characterization to prove $|\lambda_{\max}(A+E)-\lambda_{\max}(A)|\le\|E\|_2$ for Hermitian $A,E$.`,
                hint: t`Expand in an orthonormal eigenbasis; then bound the maximum of $x^*(A+E)x$ on the unit sphere from above and below.`,
                steps: [
                    t`For $x=\sum_ic_iu_i$ with orthonormal eigenvectors, $x^*Ax=\sum_i\lambda_i|c_i|^2\le\lambda_{\max}\sum_i|c_i|^2=\lambda_{\max}\|x\|_2^2$, with equality exactly when all weight is on eigenvectors for $\lambda_{\max}$.`,
                    t`Therefore $\lambda_{\max}(A)=\max_{\|x\|_2=1}x^*Ax$. Notice that for any unit $x$, $|x^*Ex|\le\|E\|_2$ because $\|E\|_2$ is the largest absolute eigenvalue of Hermitian $E$, so $x^*Ex\le\|E\|_2$.`,
                    t`If $x$ is a unit maximizer for $A+E$, then $\lambda_{\max}(A+E)=x^*(A+E)x\le x^*Ax+\|E\|_2\le\lambda_{\max}(A)+\|E\|_2$. Hence $\lambda_{\max}(A+E)-\lambda_{\max}(A)\le\|E\|_2$.`,
                    t`Swapping the roles of $A$ and $A+E$ replaces $E$ by $-E$, which has the same operator norm, so $\lambda_{\max}(A)-\lambda_{\max}(A+E)\le\|E\|_2$. Together the two bounds give the stated absolute-value inequality.`,
                ],
                result: t`The upper bound follows from nonnegative weights in the eigenbasis, with equality exactly in the maximum eigenspace; bounding the Rayleigh maximizer of $A+E$ gives the perturbation bound for $\lambda_{\max}$.`,
            },
            {
                title: "Proof: Rayleigh extrema and Weyl bound for both extreme eigenvalues",
                prompt: t`(a) Prove that for Hermitian $A$, the extrema of $R_A(x)=x^*Ax/\|x\|_2^2$ over $x\ne0$ are $\lambda_{\min}$ and $\lambda_{\max}$, attained exactly on the corresponding eigenspaces. (b) Deduce simultaneously that $|\lambda_{\max}(A+E)-\lambda_{\max}(A)|\le\|E\|_2$ and $|\lambda_{\min}(A+E)-\lambda_{\min}(A)|\le\|E\|_2$ for Hermitian $A,E$.`,
                    hint: t`Use the orthonormal eigenbasis for (a) and the inequality $|x^*Ex|\le\|E\|_2\|x\|_2^2$ for (b).`,
                    steps: [
                        t`Expand $R_A(x)=\frac{\sum_i\lambda_i|c_i|^2}{\sum_i|c_i|^2}$ with $|c_i|^2\ge0$ and at least one positive weight, so $R_A(x)$ is a convex combination of eigenvalues and lies in $[\lambda_{\min},\lambda_{\max}]$; equality with $\lambda_{\min}$ forces weight only on the $\lambda_{\min}$-eigenspace, and similarly for $\lambda_{\max}$.`,
                        t`For any real $x$, Cauchy–Schwarz gives $|x^*Ex|\le\|Ex\|_2\|x\|_2\le\|E\|_2\|x\|_2^2$, hence $-\|E\|_2\|x\|_2^2\le x^*Ex\le\|E\|_2\|x\|_2^2$.`,
                        t`Let $x$ be a unit eigenvector of $A+E$ for $\lambda_{\max}(A+E)$; then $\lambda_{\max}(A+E)=x^*Ax+x^*Ex\le\lambda_{\max}(A)+\|E\|_2$. Reversing roles of $A$ and $A+E$ gives the reverse inequality, hence the bound for $\lambda_{\max}$.`,
                        t`Applying the same argument to $-A$ and $-E$, whose largest eigenvalues are $-\lambda_{\min}(A)$ and $-\lambda_{\min}(A+E)$, converts the already proved $\lambda_{\max}$ bound into $|\lambda_{\min}(A+E)-\lambda_{\min}(A)|\le\|E\|_2$.`,
                    ],
                    result: t`Rayleigh extrema are $\lambda_{\min}$ and $\lambda_{\max}$ with equality exactly on their eigenspaces; bounding the perturbation quadratic form gives both extreme Weyl inequalities.`,
                },
        ],
        pitfalls: [
            t`Equating singular values with eigenvalues: for a symmetric matrix use $|\lambda_i|$ sorted separately, and for a nonnormal matrix neither the values nor the ordering agree in general.`,
            t`Writing $\kappa_2(A)=\lambda_{\max}/\lambda_{\min}$ for an arbitrary matrix: that formula requires a symmetric positive definite matrix; in general use $\sigma_{\max}/\sigma_{\min}$ and require nonsingularity.`,
            t`Ignoring nonnormal transient behaviour when discussing stability: eigenvalues control asymptotic decay, but singular values and eigenvector conditioning can produce large finite-time amplification or large perturbation sensitivity.`,
        ],
        coding: [
            {
                title: "Coding lab: Spectral summary of a symmetric 2x2 matrix",
                prompt: t`Implement solve(a, b, d) for $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$. Compute its ordered eigenvalues $\lambda_{\max}\ge\lambda_{\min}$ using the symmetric formula, then its singular values as the absolute eigenvalues sorted descending. Return the tuple (lam_max, lam_min, sigma_max, sigma_min, kappa) where all entries are rounded to 6 decimals and kappa is $\sigma_{\max}/\sigma_{\min}$ when $\sigma_{\min}>10^{-12}$, otherwise None.`,
                language: "python",
                starter: t`import math

def solve(a, b, d):
    # Return (lam_max, lam_min, sigma_max, sigma_min, kappa)
    pass
`,
                solution: t`import math

def solve(a, b, d):
    root = math.sqrt((a - d) ** 2 + 4.0 * b * b)
    lmax = ((a + d) + root) / 2.0
    lmin = ((a + d) - root) / 2.0
    sigmas = sorted([abs(lmax), abs(lmin)], reverse=True)
    s1, s2 = sigmas
    kappa = round(s1 / s2, 6) if s2 > 1e-12 else None
    return (round(lmax, 6), round(lmin, 6), round(s1, 6), round(s2, 6), kappa)
`,
                hint: t`Eigenvalues first, then take absolute values and sort separately, since the ordering by size can differ from the ordering of eigenvalues.`,
                checks: [
                    t`Returns a 5-tuple with a float or None in the last position.`,
                    t`Sorts singular values independently of eigenvalue signs.`,
                    t`solve(4, 1, 4) returns (5.0, 3.0, 5.0, 3.0, 1.666667) and solve(1, 3, 1) returns (4.0, -2.0, 4.0, 2.0, 2.0).`,
                ],
            },
            {
                title: "Coding lab: Best rank-one approximation of a symmetric 2x2 matrix",
                prompt: t`Implement solve(a, b, d) for symmetric $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$. Find the eigenvalue $\lambda_*$ of largest absolute value and a unit eigenvector $u$ scaled from $(b,\lambda_*-a)$ when $b\ne0$; if $b=0$, use $(1,0)$ when the larger-absolute eigenvalue is $a$ and $(0,1)$ otherwise. The best rank-one approximation is $\lambda_*uu^T$. Return (approx, spectral_error, frobenius_error) where approx is a nested tuple $((x,y),(z,w))$ and all five numbers are rounded to 6 decimals; the two errors equal the absolute value of the other eigenvalue for a symmetric 2x2 matrix.`,
                language: "python",
                starter: t`import math

def solve(a, b, d):
    # Return (approx, spectral_error, frobenius_error)
    pass
`,
                solution: t`import math

def solve(a, b, d):
    root = math.sqrt((a - d) ** 2 + 4.0 * b * b)
    lmax = ((a + d) + root) / 2.0
    lmin = ((a + d) - root) / 2.0
    if abs(lmax) >= abs(lmin):
        lam_star, other = lmax, lmin
    else:
        lam_star, other = lmin, lmax
    if abs(b) > 1e-12:
        u1, u2 = b, lam_star - a
    elif abs(a) >= abs(d):
        u1, u2 = 1.0, 0.0
    else:
        u1, u2 = 0.0, 1.0
    if u1 == 0.0 and u2 == 0.0:
        u1, u2 = 1.0, 0.0
    norm_u = math.hypot(u1, u2)
    u1, u2 = u1 / norm_u, u2 / norm_u
    approx = (
        (round(lam_star * u1 * u1, 6), round(lam_star * u1 * u2, 6)),
        (round(lam_star * u2 * u1, 6), round(lam_star * u2 * u2, 6)),
    )
    err = round(abs(other), 6)
    return (approx, err, err)
`,
                hint: t`Choose the eigenvalue of larger modulus, not the larger algebraic one; then $\lambda_* uu^T$ is the best rank-one term and the residual has only the other eigenvalue as its singular value.`,
                checks: [
                    t`Uses the eigenvalue of largest absolute value and returns all numbers rounded to 6 decimals.`,
                    t`Returns a nested 2x2 tuple followed by two equal error floats.`,
                    t`solve(4, 1, 4) returns (((2.5, 2.5), (2.5, 2.5)), 3.0, 3.0) and solve(1, 0, -5) returns (((0.0, 0.0), (0.0, -5.0)), 1.0, 1.0).`,
                ],
            },
            {
                title: "Coding lab: Minimum-norm least squares for a symmetric 2x2 matrix",
                prompt: t`Implement solve(a, b, d, y1, y2) for symmetric $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$ and right-hand side $y=(y_1,y_2)$. Using the spectral decomposition, return the minimum-norm least-squares solution $x=A^+y$ as a pair of floats rounded to 6 decimals. On each eigenvector with nonzero eigenvalue $\lambda$, keep the component $(u\cdot y)/\lambda$; omit zero-eigenvalue directions. Handle the zero matrix by returning $(0.0,0.0)$ and repeated scalar eigenvalues by dividing $y$ by that scalar.`,
                language: "python",
                starter: t`import math

def solve(a, b, d, y1, y2):
    # Return (x1, x2) rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(a, b, d, y1, y2):
    root = math.sqrt((a - d) ** 2 + 4.0 * b * b)
    l1 = ((a + d) + root) / 2.0
    l2 = ((a + d) - root) / 2.0
    if root <= 1e-12:
        lam = (a + d) / 2.0
        if abs(lam) <= 1e-12:
            return (0.0, 0.0)
        return (round(y1 / lam, 6), round(y2 / lam, 6))
    if abs(b) > 1e-12:
        u1, u2 = b, l1 - a
    elif a >= d:
        u1, u2 = 1.0, 0.0
    else:
        u1, u2 = 0.0, 1.0
    norm_u = math.hypot(u1, u2)
    u1, u2 = u1 / norm_u, u2 / norm_u
    v1, v2 = -u2, u1
    x1 = 0.0
    x2 = 0.0
    for lam, e1, e2 in [(l1, u1, u2), (l2, v1, v2)]:
        if abs(lam) > 1e-12:
            c = (e1 * y1 + e2 * y2) / lam
            x1 += c * e1
            x2 += c * e2
    return (round(x1, 6), round(x2, 6))
`,
                hint: t`Compute an orthonormal eigenbasis, project $y$ onto each eigenvector, divide by its eigenvalue when nonzero, and sum the resulting vectors; zero eigenvalues contribute nothing because $A^+$ kills those directions.`,
                checks: [
                    t`Handles invertible, rank-one and zero matrices.`,
                    t`Returns a pair of floats rounded to 6 decimals.`,
                    t`solve(4, 1, 4, 1, 0) returns (0.266667, -0.066667), solve(1, 1, 1, 2, 0) returns (0.5, 0.5), and solve(0, 0, 0, 3, 4) returns (0.0, 0.0).`,
                ],
            },
            {
                title: "Coding lab: Rank and spectral norm of a low-rank update",
                prompt: t`Implement solve(a, b, c, d, e, f, g, h) for $B=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ and $A=\begin{pmatrix}e&f\\g&h\end{pmatrix}$. Compute $M=BA$, its rank as the number of singular values above $10^{-9}$, $\|M\|_2$, and the bound $\|B\|_2\|A\|_2$, using the 2x2 singular-value formula from $F=\sum M_{ij}^2$, $D=\det(M)$. Return (rank, norm_M, norm_product) where rank is an int and the norms are rounded to 6 decimals.`,
                language: "python",
                starter: t`import math

def solve(a, b, c, d, e, f, g, h):
    # Return (rank, ||BA||_2, ||B||_2 * ||A||_2)
    pass
`,
                solution: t`import math

def solve(a, b, c, d, e, f, g, h):
    def smax(x00, x01, x10, x11):
        f2 = x00 * x00 + x01 * x01 + x10 * x10 + x11 * x11
        det = x00 * x11 - x01 * x10
        disc = max(0.0, f2 * f2 - 4.0 * det * det)
        return math.sqrt(max(0.0, (f2 + math.sqrt(disc)) / 2.0))

    m00 = a * e + b * g
    m01 = a * f + b * h
    m10 = c * e + d * g
    m11 = c * f + d * h
    f2 = m00 * m00 + m01 * m01 + m10 * m10 + m11 * m11
    det = m00 * m11 - m01 * m10
    disc = max(0.0, f2 * f2 - 4.0 * det * det)
    s1 = math.sqrt(max(0.0, (f2 + math.sqrt(disc)) / 2.0))
    s2 = math.sqrt(max(0.0, (f2 - math.sqrt(disc)) / 2.0))
    rank = (1 if s1 > 1e-9 else 0) + (1 if s2 > 1e-9 else 0)
    norm_m = s1
    bound = smax(a, b, c, d) * smax(e, f, g, h)
    return (rank, round(norm_m, 6), round(bound, 6))
`,
                hint: t`Multiply the two 2x2 matrices first, apply the singular-value formula to $M$ for the rank and norm, and apply the same formula to $B$ and $A$ separately for the product bound.`,
                checks: [
                    t`Returns an integer rank and two floats rounded to 6 decimals.`,
                    t`The reported norm of $BA$ never exceeds the product bound up to rounding.`,
                    t`solve(1, 0, 0, 0, 1, 2, 3, 4) returns (1, 2.236068, 5.464986) and solve(1, 2, 0, 0, 0, 0, 1, 0) returns (1, 2.0, 2.236068).`,
                ],
            },
        ],
    },
};
