import type { LessonPedagogy } from "@/lib/course/pedagogy";

const t = String.raw;

export const m4Pedagogy: Record<string, LessonPedagogy> = {
    "L4.1": {
        bridge: {
            intro: t`Matrices turn arrays of numbers into structured objects with arithmetic of their own. This lesson develops that arithmetic: addition, scaling, row-by-column multiplication, transpose, special matrices, block structure, powers and trace. The guiding idea is that a matrix represents a linear map, so multiplication is composition of maps and is generally order-sensitive.`,
            assumes: [
                t`You can add, subtract and multiply real numbers, and solve simple linear equations.`,
                t`You can read a rectangular array by rows and columns and count its dimensions.`,
                t`You know that applying two operations in succession can depend on their order.`,
                t`You can work with a sum written using an index such as $\sum_{k=1}^n a_k$ and substitute numbers into a formula.`,
            ],
            glossary: [
                { term: "Matrix", meaning: t`A rectangular array of numbers with $m$ rows and $n$ columns, called an $m\times n$ matrix.` },
                { term: "Conformable", meaning: t`Two matrices $A$ and $B$ are conformable for the product $AB$ when the number of columns of $A$ equals the number of rows of $B$.` },
                { term: "Transpose", meaning: t`The matrix $A^T$ obtained by swapping rows and columns, so $(A^T)_{ij}=A_{ji}$.` },
                { term: "Identity matrix", meaning: t`The square matrix $I$ with $1$ on the main diagonal and $0$ elsewhere; it leaves conformable matrices unchanged under multiplication.` },
                { term: "Trace", meaning: t`For a square matrix, the sum of its diagonal entries: $\operatorname{tr}(A)=\sum_i A_{ii}$.` },
            ],
            check: {
                question: t`Let $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ and $B=\begin{pmatrix}1&0\\2&1\end{pmatrix}$. Compute $AB$, $BA$ and $\operatorname{tr}(A)$.`,
                answer: t`$AB=\begin{pmatrix}4&1\\6&3\end{pmatrix}$ and $BA=\begin{pmatrix}2&1\\4&5\end{pmatrix}$, so the products differ. The diagonal of $A$ is $2,3$, hence $\operatorname{tr}(A)=5$.`,
            },
        },
        deepDive: [
            {
                heading: "Matrix multiplication composes linear maps",
                paragraphs: [
                    t`An $m\times n$ matrix $A$ acts on a vector $x\in\mathbb{R}^n$ by $Ax$, producing a vector in $\mathbb{R}^m$. The entry $(Ax)_i$ is the dot product of row $i$ of $A$ with $x$. If $B$ maps $\mathbb{R}^p$ to $\mathbb{R}^n$, then applying $B$ first and $A$ second sends $x$ to $A(Bx)=(AB)x$. For this composition to exist, the inner dimensions must agree: $A$ is $m\times n$ and $B$ is $n\times p$, and $AB$ is $m\times p$ with $(AB)_{ij}=\sum_{k=1}^n A_{ik}B_{kj}$.`,
                    t`Order matters because composition of maps is not commutative. For the shear matrices in the lesson example, $AB\ne BA$, yet both products have the same trace and determinant because those quantities are invariant under cyclic reordering of the factors. Associativity $(AB)C=A(BC)$ holds because both sides describe the same three-step composition, while the distributive laws $A(B+C)=AB+AC$ and $(A+B)C=AC+BC$ follow by expanding the sums. Dimension bookkeeping is the first check on every symbolic manipulation: if the inside dimensions do not match, the expression is undefined.`,
                ],
            },
            {
                heading: "Transpose, trace and block structure obey predictable rules",
                paragraphs: [
                    t`The transpose reverses the order of a product: $(AB)^T=B^T A^T$. To see why, the $(i,j)$ entry of $(AB)^T$ is $(AB)_{ji}=\sum_k A_{jk}B_{ki}$, which is the $(i,j)$ entry of $B^T A^T$ because $(B^T)_{ik}=B_{ki}$ and $(A^T)_{kj}=A_{jk}$. For square matrices the trace is cyclic: $\operatorname{tr}(AB)=\sum_i\sum_k A_{ik}B_{ki}=\operatorname{tr}(BA)$, and the same index calculation gives $\operatorname{tr}(A^T B)=\sum_{i,k}A_{ik}B_{ik}$, an entrywise inner product. The trace vanishes on commutators because $\operatorname{tr}(AB-BA)=\operatorname{tr}(AB)-\operatorname{tr}(BA)=0$.`,
                    t`A block matrix groups entries into rectangular subblocks, and block multiplication follows the same row-times-column rule provided the block sizes are compatible. Block diagonal matrices multiply block by block, and block triangular matrices keep their triangular pattern under multiplication. Special matrices are best recognised by what they do: a permutation matrix swaps coordinates, a diagonal matrix scales them, and a symmetric matrix satisfies $A^T=A$. Powers $A^k$ are repeated products and are defined only for square matrices; they obey $A^pA^q=A^{p+q}$ and $(A^p)^q=A^{pq}$, with $A^0=I$ by convention.`,
                ],
            },
        ],
        exampleVariants: {
            "Non-commutativity in 2 × 2 matrices": [
                {
                    title: "Shears in the opposite order",
                    prompt: t`Let $A=\begin{pmatrix}2&0\\1&1\end{pmatrix}$ and $B=\begin{pmatrix}0&1\\2&0\end{pmatrix}$. Compute $AB$, $BA$, and compare their traces and determinants.`,
                    hint: t`Multiply rows of the left factor by columns of the right factor, then read the diagonal and the $2\times2$ determinant formula.`,
                    steps: [
                        t`$AB=\begin{pmatrix}2&0\\1&1\end{pmatrix}\begin{pmatrix}0&1\\2&0\end{pmatrix}=\begin{pmatrix}0&2\\2&1\end{pmatrix}$.`,
                        t`$BA=\begin{pmatrix}0&1\\2&0\end{pmatrix}\begin{pmatrix}2&0\\1&1\end{pmatrix}=\begin{pmatrix}1&1\\4&0\end{pmatrix}$.`,
                        t`The products differ, but $\operatorname{tr}(AB)=0+1=1=\operatorname{tr}(BA)$ and $\det(AB)=0-4=-4=\det(BA)=0-4$.`,
                    ],
                    result: t`$AB\ne BA$, while both products have trace $1$ and determinant $-4$.`,
                },
                {
                    title: "A shear and a diagonal sign change",
                    prompt: t`Let $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ and $B=\begin{pmatrix}3&0\\0&-1\end{pmatrix}$. Compute $AB$ and $BA$, and check that the traces and determinants agree.`,
                    hint: t`Right multiplication by $B$ scales columns, while left multiplication by $B$ scales rows.`,
                    steps: [
                        t`$AB=\begin{pmatrix}1&2\\0&1\end{pmatrix}\begin{pmatrix}3&0\\0&-1\end{pmatrix}=\begin{pmatrix}3&-2\\0&-1\end{pmatrix}$.`,
                        t`$BA=\begin{pmatrix}3&0\\0&-1\end{pmatrix}\begin{pmatrix}1&2\\0&1\end{pmatrix}=\begin{pmatrix}3&6\\0&-1\end{pmatrix}$.`,
                        t`Both traces equal $3-1=2$ and both determinants equal $-3$; the off-diagonal entries differ because $B$ scales different columns on the right and different rows on the left.`,
                    ],
                    result: t`$AB=\begin{pmatrix}3&-2\\0&-1\end{pmatrix}$ and $BA=\begin{pmatrix}3&6\\0&-1\end{pmatrix}$; both have trace $2$ and determinant $-3$.`,
                },
                {
                    title: "A coordinate swap in both orders",
                    prompt: t`Let $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ and $B=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Compute $AB$ and $BA$, and interpret the difference as permuting rows versus columns.`,
                    hint: t`Left multiplication by $A$ swaps the two rows of $B$; right multiplication by $A$ swaps the two columns.`,
                    steps: [
                        t`$AB=\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&2\\3&4\end{pmatrix}=\begin{pmatrix}3&4\\1&2\end{pmatrix}$ swaps the rows of $B$.`,
                        t`$BA=\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}2&1\\4&3\end{pmatrix}$ swaps the columns of $B$.`,
                        t`Both products have trace $5$ and determinant $6-4=2$, but the matrices are not equal.`,
                    ],
                    result: t`$AB=\begin{pmatrix}3&4\\1&2\end{pmatrix}$ and $BA=\begin{pmatrix}2&1\\4&3\end{pmatrix}$; trace $5$ and determinant $2$ agree.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Product, double transpose and entrywise trace",
                prompt: t`Let $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ and $B=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Compute $AB$, $BA$, $A^T B^T$ and $\operatorname{tr}(A^T B)$.`,
                hint: t`Compute order carefully, use $(BA)^T=A^T B^T$, and evaluate $\operatorname{tr}(A^T B)$ as the entrywise sum of products.`,
                steps: [
                    t`$AB=\begin{pmatrix}2&1\\0&3\end{pmatrix}\begin{pmatrix}1&2\\3&4\end{pmatrix}=\begin{pmatrix}5&8\\9&12\end{pmatrix}$.`,
                    t`$BA=\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}2&1\\0&3\end{pmatrix}=\begin{pmatrix}2&7\\6&15\end{pmatrix}$.`,
                    t`$A^T=\begin{pmatrix}2&0\\1&3\end{pmatrix}$ and $B^T=\begin{pmatrix}1&3\\2&4\end{pmatrix}$, so $A^T B^T=\begin{pmatrix}2&6\\7&15\end{pmatrix}=(BA)^T$.`,
                    t`$\operatorname{tr}(A^T B)=2\cdot1+1\cdot2+0\cdot3+3\cdot4=2+2+0+12=16$.`,
                ],
                result: t`$AB=\begin{pmatrix}5&8\\9&12\end{pmatrix}$, $BA=\begin{pmatrix}2&7\\6&15\end{pmatrix}$, $A^T B^T=\begin{pmatrix}2&6\\7&15\end{pmatrix}$, and $\operatorname{tr}(A^T B)=16$.`,
            },
            {
                title: "A mixed-sign pair with the transpose identity",
                prompt: t`Let $A=\begin{pmatrix}1&-1\\2&0\end{pmatrix}$ and $B=\begin{pmatrix}3&1\\4&2\end{pmatrix}$. Compute $AB$, $BA$, $A^T B^T$ and $\operatorname{tr}(A^T B)$.`,
                hint: t`Keep the minus sign attached to the entry $-1$, then compare $A^T B^T$ with the transpose of $BA$.`,
                steps: [
                    t`$AB=\begin{pmatrix}1&-1\\2&0\end{pmatrix}\begin{pmatrix}3&1\\4&2\end{pmatrix}=\begin{pmatrix}-1&-1\\6&2\end{pmatrix}$.`,
                    t`$BA=\begin{pmatrix}3&1\\4&2\end{pmatrix}\begin{pmatrix}1&-1\\2&0\end{pmatrix}=\begin{pmatrix}5&-3\\8&-4\end{pmatrix}$.`,
                    t`$A^T=\begin{pmatrix}1&2\\-1&0\end{pmatrix}$ and $B^T=\begin{pmatrix}3&4\\1&2\end{pmatrix}$, so $A^T B^T=\begin{pmatrix}5&8\\-3&-4\end{pmatrix}=(BA)^T$.`,
                    t`$\operatorname{tr}(A^T B)=1\cdot3+(-1)\cdot1+2\cdot4+0\cdot2=3-1+8+0=10$.`,
                ],
                result: t`$AB=\begin{pmatrix}-1&-1\\6&2\end{pmatrix}$, $BA=\begin{pmatrix}5&-3\\8&-4\end{pmatrix}$, $A^T B^T=\begin{pmatrix}5&8\\-3&-4\end{pmatrix}$, and $\operatorname{tr}(A^T B)=10$.`,
            },
            {
                title: "A third pair checking Product and trace",
                prompt: t`Let $A=\begin{pmatrix}0&2\\1&1\end{pmatrix}$ and $B=\begin{pmatrix}2&0\\3&-1\end{pmatrix}$. Compute $AB$, $BA$, $A^T B^T$ and $\operatorname{tr}(A^T B)$.`,
                hint: t`Compute the products in the stated order, then use $A^T B^T=(BA)^T$ as a consistency check.`,
                steps: [
                    t`$AB=\begin{pmatrix}0&2\\1&1\end{pmatrix}\begin{pmatrix}2&0\\3&-1\end{pmatrix}=\begin{pmatrix}6&-2\\5&-1\end{pmatrix}$.`,
                    t`$BA=\begin{pmatrix}2&0\\3&-1\end{pmatrix}\begin{pmatrix}0&2\\1&1\end{pmatrix}=\begin{pmatrix}0&4\\-1&5\end{pmatrix}$.`,
                    t`$A^T=\begin{pmatrix}0&1\\2&1\end{pmatrix}$ and $B^T=\begin{pmatrix}2&3\\0&-1\end{pmatrix}$, so $A^T B^T=\begin{pmatrix}0&-1\\4&5\end{pmatrix}=(BA)^T$.`,
                    t`$\operatorname{tr}(A^T B)=0\cdot2+2\cdot0+1\cdot3+1\cdot(-1)=0+0+3-1=2$.`,
                ],
                result: t`$AB=\begin{pmatrix}6&-2\\5&-1\end{pmatrix}$, $BA=\begin{pmatrix}0&4\\-1&5\end{pmatrix}$, $A^T B^T=\begin{pmatrix}0&-1\\4&5\end{pmatrix}$, and $\operatorname{tr}(A^T B)=2$.`,
            },
        ],
        pitfalls: [
            t`Matrix multiplication is not commutative: $AB$ and $BA$ are generally different, and one of them may not even be defined because the dimensions differ.`,
            t`The transpose reverses order, $(AB)^T=B^T A^T$; writing $(AB)^T=A^T B^T$ fails unless $A$ and $B$ commute in the relevant transpose sense.`,
            t`The trace is cyclic but not multiplicative or product-invariant in general: $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ does not mean $AB=BA$, and $\operatorname{tr}(A)=0$ does not imply $A=0$.`,
        ],
        coding: [
            {
                title: "Coding lab: Conformable matrix product",
                prompt: t`Implement solve(A, B) for rectangular matrices given as lists of lists of numbers. Check that columns of A equal rows of B; if not, return None. Otherwise return the product AB as a list of lists with every entry rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(A, B):
    # Return AB rounded to 6 decimals, or None if shapes are incompatible
    pass
`,
                solution: t`def solve(A, B):
    if not A or not B or len(A[0]) != len(B):
        return None
    m, n = len(A), len(A[0])
    p = len(B[0])
    out = [[0.0] * p for _ in range(m)]
    for i in range(m):
        for j in range(p):
            total = 0.0
            for k in range(n):
                total += A[i][k] * B[k][j]
            out[i][j] = round(total, 6)
    return out
`,
                hint: t`Read inner dimension from len(A[0]) and len(B), then fill each entry as a sum over k.`,
                checks: [
                    t`Returns None when cols(A) differs from rows(B).`,
                    t`Returns a list of lists whose entries are floats rounded to 6 decimals.`,
                    t`solve([[1,2],[3,4]], [[0,1],[1,0]]) returns [[2.0,1.0],[4.0,3.0]].`,
                ],
            },
            {
                title: "Coding lab: Trace of a product",
                prompt: t`Implement solve(A, B) for A of shape $m\times n$ and B of shape $n\times m$. Return the pair (round($\operatorname{tr}(AB)$, 6), round($\operatorname{tr}(BA)$, 6)); both traces should agree. Return None if the shapes are incompatible with those products.`,
                language: "python",
                starter: t`def solve(A, B):
    # Return (tr(AB), tr(BA)) rounded to 6 decimals, or None
    pass
`,
                solution: t`def solve(A, B):
    if not A or not B or len(A[0]) != len(B):
        return None
    if len(B[0]) != len(A):
        return None
    tr_ab = 0.0
    for i in range(len(A)):
        for k in range(len(A[0])):
            tr_ab += A[i][k] * B[k][i]
    tr_ba = 0.0
    for k in range(len(B)):
        for i in range(len(B[0])):
            tr_ba += B[k][i] * A[i][k]
    return (round(tr_ab, 6), round(tr_ba, 6))
`,
                hint: t`Use $\operatorname{tr}(AB)=\sum_i\sum_k A_{ik}B_{ki}$; the second trace has the same sum with factors written in the opposite order.`,
                checks: [
                    t`Checks that A has shape $m\times n$ and B has shape $n\times m$.`,
                    t`Returns a pair of floats rounded to 6 decimals.`,
                    t`solve([[1,2],[3,4]], [[0,1],[1,0]]) returns (5.0, 5.0).`,
                ],
            },
            {
                title: "Coding lab: Matrix power and its trace",
                prompt: t`Implement solve(A, k) for a square matrix A and a non-negative integer k. Return (rounded $A^k$, rounded $\operatorname{tr}(A^k)$), where the matrix is a list of lists with entries rounded to 6 decimals and the trace is rounded to 6 decimals. Use $A^0=I$.`,
                language: "python",
                starter: t`def solve(A, k):
    # Return (A**k rounded to 6 decimals, round(trace(A**k), 6))
    pass
`,
                solution: t`def mul(X, Y):
    n = len(X)
    return [[sum(X[i][t] * Y[t][j] for t in range(n)) for j in range(n)] for i in range(n)]

def solve(A, k):
    n = len(A)
    result = [[1.0 if i == j else 0.0 for j in range(n)] for i in range(n)]
    base = [[float(x) for x in row] for row in A]
    for _ in range(k):
        result = mul(result, base)
    rounded = [[round(result[i][j], 6) for j in range(n)] for i in range(n)]
    tr = round(sum(result[i][i] for i in range(n)), 6)
    return (rounded, tr)
`,
                hint: t`Start from the identity matrix and multiply by A exactly k times; for k = 0 the loop does nothing.`,
                checks: [
                    t`Returns the identity matrix and trace n when k is 0.`,
                    t`Returns both a rounded matrix and a single rounded trace value.`,
                    t`solve([[1,1],[0,1]], 2) returns ([[1.0, 2.0], [0.0, 1.0]], 2.0).`,
                ],
            },
            {
                title: "Coding lab: Gram trace as a sum of squares",
                prompt: t`Implement solve(A) for a rectangular matrix A. Compute both $\operatorname{tr}(A^T A)$ and the sum of squares $\sum_{i,j} A_{ij}^2$. Return the pair (round of each quantity, 6 decimals).`,
                language: "python",
                starter: t`def solve(A):
    # Return (round(tr(A^T A), 6), round(sum of squares, 6))
    pass
`,
                solution: t`def solve(A):
    total = 0.0
    for row in A:
        for value in row:
            total += value * value
    return (round(total, 6), round(total, 6))
`,
                hint: t`Each diagonal entry of $A^T A$ is the squared norm of a column of A, so the trace adds all squared entries.`,
                checks: [
                    t`Returns two equal floats rounded to 6 decimals.`,
                    t`Handles rectangular matrices without assuming equal numbers of rows and columns.`,
                    t`solve([[1,-2],[3,4]]) returns (30.0, 30.0).`,
                ],
            },
        ],
    },
    "L4.2": {
        bridge: {
            intro: t`A linear system collects equations that must hold simultaneously, and its coefficient matrix records the same information compactly. Gaussian elimination is the systematic procedure for simplifying that matrix without changing the solution set. This lesson connects the elimination algorithm to pivots, rank, existence and uniqueness of solutions, and the computation of matrix inverses.`,
            assumes: [
                t`You can solve a two-variable linear system by substitution or elimination and check the answer in both equations.`,
                t`You can multiply matrices and recognize when dimensions are compatible.`,
                t`You understand that adding a multiple of one equation to another produces an equivalent equation.`,
                t`You can identify the diagonal entries, rows and columns of a small matrix.`,
            ],
            glossary: [
                { term: "Augmented matrix", meaning: t`The coefficient matrix of a linear system with the constant column adjoined on the right.` },
                { term: "Pivot", meaning: t`A leading nonzero entry chosen in a row during elimination; pivots mark the independent equations.` },
                { term: "Row echelon form", meaning: t`A staircase arrangement where each pivot lies to the right of the pivot above it and entries below pivots are zero.` },
                { term: "Rank", meaning: t`The number of pivots, equivalently the number of linearly independent rows or columns of a matrix.` },
                { term: "Invertible matrix", meaning: t`A square matrix $A$ for which there exists $A^{-1}$ with $AA^{-1}=A^{-1}A=I$.` },
            ],
            check: {
                question: t`Solve $x+y=3$ and $2x-y=0$ by elimination, and state the rank of the coefficient matrix.`,
                answer: t`Adding the equations gives $3x=3$, so $x=1$ and then $y=2$. The coefficient matrix $\begin{pmatrix}1&1\\2&-1\end{pmatrix}$ reduces to two pivots, so its rank is $2$.`,
            },
        },
        deepDive: [
            {
                heading: "Row operations preserve the solution set",
                paragraphs: [
                    t`A linear system $Ax=b$ is stored as the augmented matrix $[A\mid b]$. Three elementary row operations are reversible and therefore preserve the set of solutions: swap two rows, multiply a row by a nonzero scalar, and add a multiple of one row to another. Gaussian elimination uses these operations to create zeros below each pivot, reaching row echelon form; back-substitution then recovers the variables from the bottom row upward. Gauss–Jordan elimination continues by eliminating above pivots and normalising them to $1$, reaching reduced row echelon form.`,
                    t`The structure of the reduced form immediately classifies the solution set. If a row reads $[0\ \cdots\ 0\mid c]$ with $c\ne0$, the system is inconsistent and has no solution. Otherwise, every column with a pivot corresponds to a basic variable, and every column without a pivot corresponds to a free variable that may be chosen freely. The solution set has dimension equal to the number of free variables, which is the number of variables minus the rank. Writing the basic variables in terms of the free parameters gives the general solution.`,
                ],
            },
            {
                heading: "Rank governs invertibility and uniqueness",
                paragraphs: [
                    t`For an $n\times n$ matrix $A$, the following statements are equivalent: $A$ is invertible; $\det A\ne0$; the rank of $A$ is $n$; the equation $Ax=0$ has only the zero solution; and $Ax=b$ has a unique solution for every $b$. Each pivot in elimination corresponds to an independent direction in the columns, so a full set of $n$ pivots means the columns span $\mathbb{R}^n$ with no redundancy. If a pivot is missing, some nonzero vector lies in the null space, the columns are dependent, and solutions either do not exist or are not unique.`,
                    t`To compute $A^{-1}$ by Gauss–Jordan elimination, form the augmented matrix $[A\mid I]$ and row-reduce the left half to $I$. The same operations applied to $I$ produce $A^{-1}$ on the right, provided every column of $A$ yields a pivot. If a pivot is missing, the procedure terminates with a zero row on the left, certifying that $A$ is singular. Row operations act on the entire augmented row, so the right half tracks exactly the inverse transformation; this is why the method works and why checking $AA^{-1}=I$ is a quick verification.`,
                ],
            },
        ],
        exampleVariants: {
            "Elimination for a 3 × 3 system": [
                {
                    title: "A 3 × 3 system with one row swap",
                    prompt: t`Solve $x+y+z=6$, $2x-y+z=3$, $x+2y-z=2$ by Gaussian elimination.`,
                    hint: t`Form the augmented matrix, eliminate below the first pivot, then swap rows to get a convenient second pivot.`,
                    steps: [
                        t`Start with $\left[\begin{array}{ccc|c}1&1&1&6\\2&-1&1&3\\1&2&-1&2\end{array}\right]$. Subtract $2$ times row $1$ from row $2$ and row $1$ from row $3$: rows become $[0,-3,-1\mid -9]$ and $[0,1,-2\mid -4]$.`,
                        t`Swap rows $2$ and $3$, then add $3$ times the new row $2$ to row $3$: row $3$ becomes $[0,0,-7\mid -21]$, so $z=3$.`,
                        t`Back-substitute: $y-2(3)=-4$ gives $y=2$, and $x+2+3=6$ gives $x=1$.`,
                    ],
                    result: t`$(x,y,z)=(1,2,3)$.`,
                },
                {
                    title: "A 3 × 3 system with a negative pivot",
                    prompt: t`Solve $x+y+z=2$, $2x+y-z=2$, $x-y+2z=5$ by Gaussian elimination.`,
                    hint: t`Eliminate $x$ from rows $2$ and $3$, then eliminate $y$ using the resulting second row.`,
                    steps: [
                        t`The augmented matrix is $\left[\begin{array}{ccc|c}1&1&1&2\\2&1&-1&2\\1&-1&2&5\end{array}\right]$. Subtracting $2$ times row $1$ from row $2$ gives $[0,-1,-3\mid -2]$, and subtracting row $1$ from row $3$ gives $[0,-2,1\mid 3]$.`,
                        t`Subtract $2$ times row $2$ from row $3$: row $3$ becomes $[0,0,7\mid 7]$, so $z=1$.`,
                        t`Then $-y-3(1)=-2$ gives $y=-1$, and $x+(-1)+1=2$ gives $x=2$.`,
                    ],
                    result: t`$(x,y,z)=(2,-1,1)$.`,
                },
                {
                    title: "A 3 × 3 system with a zero first entry",
                    prompt: t`Solve $x+2y-z=0$, $2x+y+z=3$, $x-y+z=1$ by Gaussian elimination.`,
                    hint: t`Eliminate the first column using row $1$, then subtract the resulting rows to isolate $z$.`,
                    steps: [
                        t`Write $\left[\begin{array}{ccc|c}1&2&-1&0\\2&1&1&3\\1&-1&1&1\end{array}\right]$. Row $2$ minus $2$ row $1$ is $[0,-3,3\mid 3]$; row $3$ minus row $1$ is $[0,-3,2\mid 1]$.`,
                        t`Subtract the new row $2$ from row $3$: $[0,0,-1\mid -2]$, so $z=2$.`,
                        t`Back-substitute: $-3y+3(2)=3$ gives $y=1$, and $x+2(1)-2=0$ gives $x=0$.`,
                    ],
                    result: t`$(x,y,z)=(0,1,2)$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "One free parameter from a dependent system",
                prompt: t`Find all solutions of $x+y+z=2$, $2x+2y+2z=4$, $x-y=0$ using row reduction. Identify the rank and the dimension of the solution set.`,
                hint: t`The second equation is twice the first; row-reduce the remaining two independent equations and express basic variables in terms of the free one.`,
                steps: [
                    t`The augmented matrix is $\left[\begin{array}{ccc|c}1&1&1&2\\2&2&2&4\\1&-1&0&0\end{array}\right]$. Subtracting $2$ times row $1$ from row $2$ gives a zero row, so the rank is at most $2$.`,
                    t`The equations $x+y+z=2$ and $x-y=0$ are independent. From $x=y$ and $2x+z=2$, take $y=x=t$; then $z=2-2t$.`,
                    t`There are two pivot variables and one free variable $t$, so the rank is $2$ and the solution set has dimension $3-2=1$.`,
                ],
                result: t`$(x,y,z)=(t,t,2-2t)$ for $t\in\mathbb{R}$; rank $2$, solution-set dimension $1$.`,
            },
            {
                title: "A free parameter with repeated coefficient rows",
                prompt: t`Find all solutions of $x+2y+z=3$, $2x+4y+2z=6$, $y-z=0$ using row reduction. Identify the rank and the dimension of the solution set.`,
                hint: t`The second row is twice the first; use $y=z$ from the third equation and let that common value be the parameter.`,
                steps: [
                    t`The first two equations are equivalent, so only $x+2y+z=3$ and $y-z=0$ carry information.`,
                    t`Set $y=z=t$. Then $x+2t+t=3$, so $x=3-3t$.`,
                    t`The rank is $2$ because there are two nonzero pivots, and the nullity is $3-2=1$, matching the single free parameter $t$.`,
                ],
                result: t`$(x,y,z)=(3-3t,t,t)$ for $t\in\mathbb{R}$; rank $2$, solution-set dimension $1$.`,
            },
            {
                title: "A system with two free parameters",
                prompt: t`Find all solutions of $x+y+z+w=4$, $x-y+z-w=0$, $2x+2z=4$ using row reduction. Identify the rank and the dimension of the solution set.`,
                hint: t`Add and subtract the first two equations; notice that the third is the sum of the first two.`,
                steps: [
                    t`Adding the first two equations gives $2x+2z=4$, which is exactly the third equation, so it provides no new constraint.`,
                    t`Adding gives $x+z=2$, and subtracting gives $y+w=2$. Choose $z=s$ and $w=t$, so $x=2-s$ and $y=2-t$.`,
                    t`There are two independent equations, hence rank $2$, and two free variables, so the solution set has dimension $4-2=2$.`,
                ],
                result: t`$(x,y,z,w)=(2-s,2-t,s,t)$ for $s,t\in\mathbb{R}$; rank $2$, solution-set dimension $2$.`,
            },
        ],
        pitfalls: [
            t`A zero row on the left with a nonzero right-hand entry means the system is inconsistent; never divide by the zero pivot or discard that row silently.`,
            t`Rank is the number of pivots, not the number of variables or nonzero entries; free variables are the non-pivot columns, and the solution-set dimension is variables minus rank.`,
            t`The inverse formula $A^{-1}$ applies only to square full-rank matrices; Gauss–Jordan elimination must detect a missing pivot and report singularity rather than returning a partial matrix.`,
        ],
        coding: [
            {
                title: "Coding lab: Gaussian elimination solver",
                prompt: t`Implement solve(A, b) for an $n\times n$ matrix A and length-$n$ vector b. Use Gaussian elimination with partial pivoting and back-substitution. Return the solution as a list of floats rounded to 6 decimals, or None if a pivot has absolute value below $10^{-12}$.`,
                language: "python",
                starter: t`def solve(A, b):
    # Return solution rounded to 6 decimals, or None if singular
    pass
`,
                solution: t`def solve(A, b):
    n = len(A)
    M = [[float(A[i][j]) for j in range(n)] + [float(b[i])] for i in range(n)]
    for col in range(n):
        piv = max(range(col, n), key=lambda r: abs(M[r][col]))
        if abs(M[piv][col]) < 1e-12:
            return None
        M[col], M[piv] = M[piv], M[col]
        pv = M[col][col]
        for r in range(col + 1, n):
            factor = M[r][col] / pv
            for c in range(col, n + 1):
                M[r][c] -= factor * M[col][c]
    x = [0.0] * n
    for i in range(n - 1, -1, -1):
        s = sum(M[i][j] * x[j] for j in range(i + 1, n))
        x[i] = (M[i][n] - s) / M[i][i]
    return [round(v, 6) for v in x]
`,
                hint: t`At each column pick the row with largest absolute pivot, swap it into place, eliminate below, then back-substitute.`,
                checks: [
                    t`Uses partial pivoting before eliminating below each pivot.`,
                    t`Returns None when a pivot is smaller than $10^{-12}$, otherwise a list of rounded floats.`,
                    t`solve([[2,1],[1,3]], [3,5]) returns [0.8, 1.4].`,
                ],
            },
            {
                title: "Coding lab: Rank by row reduction",
                prompt: t`Implement solve(A) for a rectangular matrix A given as a list of lists. Compute its rank by row reduction using a tolerance of $10^{-9}$ and return the rank as an integer.`,
                language: "python",
                starter: t`def solve(A):
    # Return the rank of A as an int
    pass
`,
                solution: t`def solve(A):
    if not A or not A[0]:
        return 0
    M = [[float(v) for v in row] for row in A]
    rows, cols = len(M), len(M[0])
    rank = 0
    for col in range(cols):
        piv = None
        for r in range(rank, rows):
            if abs(M[r][col]) > 1e-9:
                piv = r
                break
        if piv is None:
            continue
        M[rank], M[piv] = M[piv], M[rank]
        pv = M[rank][col]
        for c in range(col, cols):
            M[rank][c] /= pv
        for r in range(rows):
            if r != rank and abs(M[r][col]) > 1e-12:
                factor = M[r][col]
                for c in range(col, cols):
                    M[r][c] -= factor * M[rank][c]
        rank += 1
        if rank == rows:
            break
    return rank
`,
                hint: t`Count pivot rows while clearing each pivot column; stop when no row has a sufficiently large entry in the current column.`,
                checks: [
                    t`Uses the threshold $10^{-9}$ to decide whether an entry is a pivot.`,
                    t`Returns a Python int, not a float.`,
                    t`solve([[1,2],[2,4]]) returns 1 and solve([[1,2],[3,4]]) returns 2.`,
                ],
            },
            {
                title: "Coding lab: Gauss–Jordan inverse",
                prompt: t`Implement solve(A) for an $n\times n$ matrix A. Compute $A^{-1}$ by Gauss–Jordan elimination on $[A\mid I]$, returning the inverse as a list of lists with entries rounded to 6 decimals. Return None if a pivot has absolute value below $10^{-12}$.`,
                language: "python",
                starter: t`def solve(A):
    # Return inverse rounded to 6 decimals, or None if singular
    pass
`,
                solution: t`def solve(A):
    n = len(A)
    M = [[float(A[i][j]) for j in range(n)] + [1.0 if i == j else 0.0 for j in range(n)] for i in range(n)]
    for col in range(n):
        piv = max(range(col, n), key=lambda r: abs(M[r][col]))
        if abs(M[piv][col]) < 1e-12:
            return None
        M[col], M[piv] = M[piv], M[col]
        pv = M[col][col]
        for c in range(2 * n):
            M[col][c] /= pv
        for r in range(n):
            if r != col and abs(M[r][col]) > 1e-12:
                factor = M[r][col]
                for c in range(2 * n):
                    M[r][c] -= factor * M[col][c]
    return [[round(M[i][j], 6) for j in range(n, 2 * n)] for i in range(n)]
`,
                hint: t`Normalise each pivot row across the full augmented row, then clear its column in every other row.`,
                checks: [
                    t`Augments A with the identity and applies the same row operations to both halves.`,
                    t`Returns None when a pivot is below $10^{-12}$.`,
                    t`solve([[4,7],[2,6]]) returns [[0.6, -0.7], [-0.2, 0.4]].`,
                ],
            },
            {
                title: "Coding lab: Classify a linear system",
                prompt: t`Implement solve(A, b) for an $m\times n$ matrix A and length-$m$ vector b. Row-reduce the augmented matrix to reduced row echelon form. Return ("unique", solution) with solution rounded to 6 decimals, ("infinite", None) when the system is consistent with free variables, or ("inconsistent", None) when no solution exists. Use tolerance $10^{-9}$ for pivots.`,
                language: "python",
                starter: t`def solve(A, b):
    # Return ("unique", x), ("infinite", None), or ("inconsistent", None)
    pass
`,
                solution: t`def solve(A, b):
    m, n = len(A), len(A[0])
    M = [[float(A[i][j]) for j in range(n)] + [float(b[i])] for i in range(m)]
    row = 0
    for col in range(n):
        piv = None
        for r in range(row, m):
            if abs(M[r][col]) > 1e-9:
                piv = r
                break
        if piv is None:
            continue
        M[row], M[piv] = M[piv], M[row]
        pv = M[row][col]
        for c in range(n + 1):
            M[row][c] /= pv
        for r in range(m):
            if r != row and abs(M[r][col]) > 1e-12:
                factor = M[r][col]
                for c in range(n + 1):
                    M[r][c] -= factor * M[row][c]
        row += 1
        if row == m:
            break
    for r in range(row, m):
        if abs(M[r][n]) > 1e-7:
            return ("inconsistent", None)
    if row < n:
        return ("infinite", None)
    return ("unique", [round(M[i][n], 6) for i in range(n)])
`,
                hint: t`Track how many pivot rows you find; after reduction check for a left-zero row with nonzero right side, then compare pivot count with n.`,
                checks: [
                    t`Distinguishes inconsistent, infinite and unique cases from the reduced form.`,
                    t`Returns a tuple whose second entry is a rounded list only in the unique case.`,
                    t`solve([[1,1],[2,2]], [2,4]) returns ("infinite", None) and solve([[2,1],[1,3]], [3,5]) returns ("unique", [0.8, 1.4]).`,
                ],
            },
        ],
    },
    "L4.3": {
        bridge: {
            intro: t`The determinant assigns a single number to a square matrix and records how that matrix scales signed volume. This lesson builds the determinant from its defining properties, computes it by cofactor expansion and row operations, and connects its product rule to volume and invertibility. The focus is on tracking signs and using structure instead of expanding every entry.`,
            assumes: [
                t`You can compute a $2\times2$ determinant $\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.`,
                t`You know how to expand a matrix by rows, columns and minors.`,
                t`You can perform elementary row operations and multiply square matrices.`,
                t`You are comfortable with the geometric idea of area and volume as non-negative sizes of shapes.`,
            ],
            glossary: [
                { term: "Determinant", meaning: t`A scalar assigned to a square matrix, written $\det(A)$ or $|A|$, measuring signed volume scaling.` },
                { term: "Minor", meaning: t`The determinant of the submatrix obtained by deleting one row and one column.` },
                { term: "Cofactor", meaning: t`A signed minor $C_{ij}=(-1)^{i+j}M_{ij}$ used in cofactor expansion.` },
                { term: "Multilinear", meaning: t`Linear in each column separately: scaling one column scales the determinant, and adding one column's multiple leaves it unchanged.` },
                { term: "Alternating", meaning: t`Swapping two columns multiplies the determinant by $-1$; repeated columns force determinant $0$.` },
            ],
            check: {
                question: t`Compute $\det\begin{pmatrix}3&1\\2&4\end{pmatrix}$ and state whether the matrix is invertible.`,
                answer: t`$\det=3\cdot4-1\cdot2=10\ne0$, so the matrix is invertible. Geometrically it scales area by $10$ and preserves orientation.`,
            },
        },
        deepDive: [
            {
                heading: "The determinant is the unique alternating multilinear form",
                paragraphs: [
                    t`On $\mathbb{R}^n$, the determinant is the unique function of $n$ column vectors that is linear in each column separately, changes sign when two columns are swapped, and equals $1$ on the identity matrix. From these axioms several consequences follow immediately: a repeated column gives determinant $0$ because swapping it with itself must both preserve and negate the value; adding a multiple of one column to another leaves the determinant unchanged; and scaling any column by $c$ scales the determinant by $c$. These properties are the algebraic engine behind row and column operations.`,
                    t`Expanding along row $i$ gives $\det(A)=\sum_{j=1}^n (-1)^{i+j}A_{ij}M_{ij}$, where $M_{ij}$ is the determinant of the $(n-1)\times(n-1)$ submatrix obtained by deleting row $i$ and column $j$. The checkerboard signs $(-1)^{i+j}$ are essential. Equivalently, the Leibniz formula writes $\det(A)=\sum_{\pi}\operatorname{sgn}(\pi)\prod_{i=1}^n A_{i,\pi(i)}$, a sum over all permutations. For $3\times3$ matrices both descriptions are practical; for larger matrices elimination is usually faster and less error-prone.`,
                ],
            },
            {
                heading: "Determinants scale volume and detect singularity",
                paragraphs: [
                    t`If $A$ has columns $a_1,\dots,a_n$, then $|\det(A)|$ is the volume of the parallelepiped spanned by those columns, with $\det(A)$ positive when the ordered columns preserve orientation and negative when they reverse it. For a linear map $x\mapsto Ax$, every region's volume is multiplied by $|\det(A)|$, which is why $\det(AB)=\det(A)\det(B)$: composing maps composes their volume scaling factors. In particular $\det(A^{-1})=1/\det(A)$ when $A$ is invertible, and a diagonal matrix has determinant equal to the product of its diagonal entries.`,
                    t`A square matrix is singular exactly when its columns are linearly dependent, which means one column lies in the span of the others and the parallelepiped collapses to a flat shape of volume $0$. Row operations give an efficient determinant algorithm: row swaps flip the sign, adding a multiple of one row to another leaves the determinant unchanged, and multiplying a row by $c$ multiplies the determinant by $c$. Reducing to triangular form and multiplying the diagonal entries, while recording swaps, yields the determinant with minimal arithmetic.`,
                ],
            },
        ],
        exampleVariants: {
            "Cofactor expansion of a 3 × 3 determinant": [
                {
                    title: "Expanding along the first row",
                    prompt: t`Compute $\det(A)$ for $A=\begin{pmatrix}1&2&0\\0&3&1\\2&1&1\end{pmatrix}$ and interpret the result geometrically.`,
                    hint: t`Expand along the first row using the checkerboard signs $+,-,+$ and compute two $2\times2$ minors.`,
                    steps: [
                        t`The cofactor expansion along row $1$ is $1\det\begin{pmatrix}3&1\\1&1\end{pmatrix}-2\det\begin{pmatrix}0&1\\2&1\end{pmatrix}+0\cdot(\text{minor})$.`,
                        t`The minors are $3\cdot1-1\cdot1=2$ and $0\cdot1-1\cdot2=-2$, so the value is $1\cdot2-2\cdot(-2)=6$.`,
                        t`The determinant is positive and nonzero, so the columns span a parallelepiped of volume $6$ and orientation is preserved.`,
                    ],
                    result: t`$\det(A)=6$; the associated linear map scales volumes by $6$ and is invertible.`,
                },
                {
                    title: "A determinant with a zero entry in the expansion row",
                    prompt: t`Compute $\det(A)$ for $A=\begin{pmatrix}2&0&1\\1&3&0\\0&2&1\end{pmatrix}$ and interpret the result geometrically.`,
                    hint: t`Expand along the first row; the zero entry removes one minor from the calculation.`,
                    steps: [
                        t`Expanding along row $1$ gives $2\det\begin{pmatrix}3&0\\2&1\end{pmatrix}-0+1\det\begin{pmatrix}1&3\\0&2\end{pmatrix}$.`,
                        t`These minors are $3\cdot1-0\cdot2=3$ and $1\cdot2-3\cdot0=2$, so the determinant is $2\cdot3+1\cdot2=8$.`,
                        t`Since $8>0$, the columns positively span a region of volume $8$ and the matrix is invertible.`,
                    ],
                    result: t`$\det(A)=8$; volumes are scaled by $8$ and orientation is preserved.`,
                },
                {
                    title: "A permutation matrix with negative determinant",
                    prompt: t`Compute $\det(A)$ for $A=\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}$ and interpret the sign geometrically.`,
                    hint: t`Expand along the first row and watch the negative cofactor sign for the nonzero entry.`,
                    steps: [
                        t`Expanding along row $1$ leaves only the middle term: $-1\cdot\det\begin{pmatrix}1&0\\0&1\end{pmatrix}$.`,
                        t`That minor is $1$, so $\det(A)=-1$.`,
                        t`The matrix swaps the first two coordinates, a reflection of orientation; volumes are unchanged in size but reversed in sign.`,
                    ],
                    result: t`$\det(A)=-1$; the map preserves volume size $1$ but reverses orientation.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Elimination with a row swap",
                prompt: t`Compute $\det\begin{pmatrix}2&1&3\\1&0&2\\4&1&1\end{pmatrix}$ using row operations, tracking any sign changes.`,
                hint: t`Swap rows to place a $1$ in the top-left corner, record the sign flip, then eliminate below the diagonal.`,
                steps: [
                    t`Swap rows $1$ and $2$; this changes the sign, so the original determinant is the negative of the determinant of $A'=\begin{pmatrix}1&0&2\\2&1&3\\4&1&1\end{pmatrix}$.`,
                    t`Row $2$ minus $2$ row $1$ is $[0,1,-1]$; row $3$ minus $4$ row $1$ is $[0,1,-7]$; then row $3$ minus row $2$ is $[0,0,-6]$.`,
                    t`The resulting upper triangular matrix has diagonal $1,1,-6$, so $\det(A')=1\cdot1\cdot(-6)=-6$. Undoing the swap gives $\det(A)=6$.`,
                ],
                result: t`$\det(A)=6$.`,
            },
            {
                title: "Elimination detects a dependent row",
                prompt: t`Compute $\det\begin{pmatrix}1&2&1\\3&7&2\\2&5&1\end{pmatrix}$ using row operations.`,
                hint: t`Eliminate the first column, then compare the remaining rows.`,
                steps: [
                    t`Row $2$ minus $3$ row $1$ becomes $[0,1,-1]$; row $3$ minus $2$ row $1$ becomes $[0,1,-1]$.`,
                    t`Subtracting the new row $2$ from row $3$ produces a zero row, so the matrix is not reducible to a triangular form with three nonzero pivots.`,
                    t`A zero row after elementary row operations means the determinant is zero; the second and third rows are linearly dependent.`,
                ],
                result: t`$\det(A)=0$; the matrix is singular.`,
            },
            {
                title: "Elimination with a sign flip and negative pivot",
                prompt: t`Compute $\det\begin{pmatrix}0&2&1\\1&1&0\\2&0&1\end{pmatrix}$ using row operations, tracking any sign changes.`,
                hint: t`Swap rows to bring the $1$ into the pivot position; a row swap reverses the determinant sign.`,
                steps: [
                    t`Swap rows $1$ and $2$ to get $A'=\begin{pmatrix}1&1&0\\0&2&1\\2&0&1\end{pmatrix}$; the original determinant is $-\det(A')$.`,
                    t`Row $3$ minus $2$ row $1$ is $[0,-2,1]$, and adding row $2$ to row $3$ gives $[0,0,2]$.`,
                    t`The triangular form has diagonal $1,2,2$, so $\det(A')=4$ and $\det(A)=-4$.`,
                ],
                result: t`$\det(A)=-4$.`,
            },
        ],
        pitfalls: [
            t`A row swap multiplies the determinant by $-1$; losing track of swaps flips the final sign, and scaling a row by $c$ multiplies the determinant by $c$ rather than leaving it unchanged.`,
            t`The determinant is not additive or entrywise: $\det(A+B)\ne\det(A)+\det(B)$, and $\det(cA)=c^n\det(A)$ for an $n\times n$ matrix.`,
            t`Forgetting the checkerboard sign $(-1)^{i+j}$ in cofactor expansion produces sign errors; a zero determinant means dependent columns, not merely that some entry is zero.`,
        ],
        coding: [
            {
                title: "Coding lab: 3 × 3 determinant by cofactors",
                prompt: t`Implement solve(A) for a $3\times3$ matrix A given as a list of lists. Compute the determinant by cofactor expansion along the first row and return it rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(A):
    # Return det(A) by cofactor expansion along the first row, rounded to 6 decimals
    pass
`,
                solution: t`def det2(M):
    return M[0][0] * M[1][1] - M[0][1] * M[1][0]

def solve(A):
    total = 0.0
    for j in range(3):
        minor = [[A[r][c] for c in range(3) if c != j] for r in range(1, 3)]
        total += ((-1) ** j) * A[0][j] * det2(minor)
    return round(total, 6)
`,
                hint: t`Loop over the three entries of row 0; delete column j from rows 1 and 2 to form each $2\times2$ minor, applying signs $+,-,+$.`,
                checks: [
                    t`Uses cofactor signs $(-1)^j$ along the first row.`,
                    t`Returns a single float rounded to 6 decimals.`,
                    t`solve([[2,1,0],[1,3,1],[0,1,2]]) returns 8.0 and solve([[1,0,0],[0,1,0],[0,0,1]]) returns 1.0.`,
                ],
            },
            {
                title: "Coding lab: Determinant by elimination",
                prompt: t`Implement solve(A) for a general square matrix A. Compute the determinant using Gaussian elimination with partial pivoting: track row swaps by negating the sign, multiply the pivots, and return the result rounded to 6 decimals. Return 0.0 if any pivot has absolute value below $10^{-12}$.`,
                language: "python",
                starter: t`def solve(A):
    # Return det(A) using elimination with partial pivoting, rounded to 6 decimals
    pass
`,
                solution: t`def solve(A):
    n = len(A)
    M = [[float(x) for x in row] for row in A]
    sign = 1.0
    value = 1.0
    for col in range(n):
        piv = max(range(col, n), key=lambda r: abs(M[r][col]))
        if abs(M[piv][col]) < 1e-12:
            return 0.0
        if piv != col:
            M[col], M[piv] = M[piv], M[col]
            sign = -sign
        pv = M[col][col]
        value *= pv
        for r in range(col + 1, n):
            factor = M[r][col] / pv
            for c in range(col, n):
                M[r][c] -= factor * M[col][c]
    return round(sign * value, 6)
`,
                hint: t`Each pivot selected with partial pivoting contributes multiplicatively; swap rows flip the accumulated sign.`,
                checks: [
                    t`Tracks a sign factor that changes on each row swap.`,
                    t`Returns 0.0 when a pivot falls below $10^{-12}$.`,
                    t`solve([[0,2,1],[1,1,0],[2,0,1]]) returns -4.0.`,
                ],
            },
            {
                title: "Coding lab: Product rule for determinants",
                prompt: t`Implement solve(A, B) for two square matrices of the same size. Compute $\det(AB)$ and $\det(A)\det(B)$ using elimination, and return the pair (round of each, 6 decimals).`,
                language: "python",
                starter: t`def solve(A, B):
    # Return (det(A B), det(A)*det(B)) rounded to 6 decimals
    pass
`,
                solution: t`def det(A):
    n = len(A)
    M = [[float(x) for x in row] for row in A]
    sign = 1.0
    value = 1.0
    for col in range(n):
        piv = max(range(col, n), key=lambda r: abs(M[r][col]))
        if abs(M[piv][col]) < 1e-12:
            return 0.0
        if piv != col:
            M[col], M[piv] = M[piv], M[col]
            sign = -sign
        pv = M[col][col]
        value *= pv
        for r in range(col + 1, n):
            factor = M[r][col] / pv
            for c in range(col, n):
                M[r][c] -= factor * M[col][c]
    return sign * value

def mul(A, B):
    n = len(A)
    return [[sum(A[i][k] * B[k][j] for k in range(n)) for j in range(n)] for i in range(n)]

def solve(A, B):
    return (round(det(mul(A, B)), 6), round(det(A) * det(B), 6))
`,
                hint: t`Write a determinant helper, multiply A and B explicitly, then return both computed values.`,
                checks: [
                    t`Computes the matrix product before taking its determinant.`,
                    t`Returns two floats rounded to 6 decimals.`,
                    t`solve([[1,2],[3,4]], [[2,0],[1,1]]) returns (-4.0, -4.0).`,
                ],
            },
            {
                title: "Coding lab: Cofactor matrix of a 3 × 3 matrix",
                prompt: t`Implement solve(A) for a $3\times3$ matrix A. Return its cofactor matrix $C$ where $C_{ij}=(-1)^{i+j}$ times the determinant of the $2\times2$ minor obtained by deleting row $i$ and column $j$. Round each entry to 6 decimals.`,
                language: "python",
                starter: t`def solve(A):
    # Return the 3x3 cofactor matrix rounded to 6 decimals
    pass
`,
                solution: t`def det2(M):
    return M[0][0] * M[1][1] - M[0][1] * M[1][0]

def solve(A):
    C = [[0.0] * 3 for _ in range(3)]
    for i in range(3):
        for j in range(3):
            minor = [[A[r][c] for c in range(3) if c != j] for r in range(3) if r != i]
            C[i][j] = round(((-1) ** (i + j)) * det2(minor), 6)
    return C
`,
                hint: t`For each position (i, j), build the $2\times2$ minor by skipping row i and column j, then multiply by $(-1)^{i+j}$.`,
                checks: [
                    t`Builds each minor by deleting the correct row and column.`,
                    t`Applies the checkerboard sign $(-1)^{i+j}$ to every entry.`,
                    t`solve([[1,2,3],[0,1,4],[5,6,0]]) returns [[-24.0, 20.0, -5.0], [18.0, -15.0, 4.0], [5.0, -4.0, 1.0]].`,
                ],
            },
        ],
    },
    "L4.4": {
        bridge: {
            intro: t`Solving a linear system once is useful; reusing the elimination work for many right-hand sides is better. This lesson develops LU and LDU factorizations, which store elimination as a product of triangular matrices, then moves to block inversion with Schur complements and the matrix exponential. The common theme is to replace a complicated matrix by simpler factors whose actions can be read one step at a time.`,
            assumes: [
                t`You can perform Gaussian elimination on a matrix and solve triangular systems by back-substitution.`,
                t`You can multiply matrices and compute the inverse of a $2\times2$ matrix.`,
                t`You know how to partition a matrix into blocks and multiply block matrices when dimensions agree.`,
                t`You are familiar with the exponential function $e^x$ and its Taylor series.`,
            ],
            glossary: [
                { term: "LU decomposition", meaning: t`A factorization $A=LU$ with $L$ unit lower triangular and $U$ upper triangular.` },
                { term: "Partial pivoting", meaning: t`Swapping rows during elimination to choose the largest available pivot magnitude, improving numerical stability.` },
                { term: "Schur complement", meaning: t`For a block matrix with invertible upper-left block $A$, the block $S=D-CA^{-1}B$ that governs invertibility and block inversion.` },
                { term: "Matrix exponential", meaning: t`The series $e^A=\sum_{k=0}^{\infty}A^k/k!$, converging for every square matrix $A$.` },
                { term: "Forward substitution", meaning: t`Solving a lower triangular system $Ly=b$ from the top row downward.` },
            ],
            check: {
                question: t`Factor $A=\begin{pmatrix}2&4\\1&3\end{pmatrix}$ as $A=LU$ with unit lower triangular $L$, and solve $Ly=(2,1)^T$.`,
                answer: t`The multiplier is $l_{21}=\frac12$, so $L=\begin{pmatrix}1&0\\1/2&1\end{pmatrix}$ and $U=\begin{pmatrix}2&4\\0&1\end{pmatrix}$. From $y_1=2$ and $\frac12y_1+y_2=1$, we get $y_2=0$.`,
            },
        },
        deepDive: [
            {
                heading: "LU stores elimination for repeated solves",
                paragraphs: [
                    t`Gaussian elimination without row swaps transforms $A$ into an upper triangular $U$ by subtracting multiples of pivot rows. Recording the multipliers in a unit lower triangular matrix $L$ yields $A=LU$. The multiplier used to clear entry $(i,k)$ is stored as $L_{ik}=U_{ik}^{\text{before}}/U_{kk}$, and because later row operations only affect entries to the right of column $k$, the multipliers can be read directly from the elimination steps. Once $L$ and $U$ are known, solving $Ax=b$ becomes two triangular solves: first $Ly=b$ downward by forward substitution, then $Ux=y$ upward by back-substitution.`,
                    t`An LU factorization without pivoting can fail when a diagonal pivot becomes zero even if $A$ is invertible. Partial pivoting fixes this by swapping rows during elimination and producing $PA=LU$, where $P$ is a permutation matrix recording the swaps. The row swaps must be applied to the right-hand side as well: solve $Ly=Pb$, then $Ux=y$. When $D$ is allowed on the diagonal, $A=LDU$ separates row scaling from the triangular structure; dividing each pivot row in $U$ by its pivot moves the diagonal into $D$, which is useful in symmetric and positive-definite contexts.`,
                ],
            },
            {
                heading: "Schur complements and matrix exponentials",
                paragraphs: [
                    t`For a block matrix $M=\begin{pmatrix}A&B\\C&D\end{pmatrix}$ with invertible $A$, block Gaussian elimination shows that $M$ is invertible exactly when the Schur complement $S=D-CA^{-1}B$ is invertible. When both are invertible, the block inverse formula expresses the inverse in terms of $A^{-1}$ and $S^{-1}$: the top-left block is $A^{-1}+A^{-1}BS^{-1}CA^{-1}$, the top-right is $-A^{-1}BS^{-1}$, the bottom-left is $-S^{-1}CA^{-1}$, and the bottom-right is $S^{-1}$. This is the matrix analogue of completing the square and is the basis of eliminating variables in stages.`,
                    t`The matrix exponential extends $e^x$ to square matrices by the power series $e^A=I+A+\frac12A^2+\frac16A^3+\cdots$, which converges absolutely for every $A$. It satisfies $\frac{d}{dt}e^{tA}=Ae^{tA}$ and solves the linear differential equation $x'=Ax$ with $x(0)=x_0$ as $x(t)=e^{tA}x_0$. For a diagonal matrix $e^{\operatorname{diag}(d_i)}=\operatorname{diag}(e^{d_i})$. For the rotation generator $G=\begin{pmatrix}0&-\theta\\ \theta&0\end{pmatrix}$, the relation $G^2=-\theta^2I$ splits the series into even and odd parts, giving $e^G=\cos\theta\,I+\sin\theta\,G$, the rotation by angle $\theta$.`,
                ],
            },
        ],
        exampleVariants: {
            "LU factorization of a 3 × 3 matrix": [
                {
                    title: "A unit pivot in the top-left corner",
                    prompt: t`Find the LU decomposition of $A=\begin{pmatrix}2&1&0\\4&3&1\\2&1&1\end{pmatrix}$ with unit lower triangular $L$.`,
                    hint: t`Eliminate below the first pivot $2$, store the two multipliers, then eliminate the resulting $2$ entry below the second pivot.`,
                    steps: [
                        t`The first pivot is $2$. Row $2$ needs multiplier $4/2=2$, and row $3$ needs multiplier $2/2=1$; subtracting gives row $2=[0,1,1]$ and row $3=[0,0,1]$.`,
                        t`The second pivot is $1$, and row $3$ already has $0$ below it, so the third multiplier is $0$.`,
                        t`Collect multipliers in $L=\begin{pmatrix}1&0&0\\2&1&0\\1&0&1\end{pmatrix}$ and pivots in $U=\begin{pmatrix}2&1&0\\0&1&1\\0&0&1\end{pmatrix}$. Multiplying recovers $A$.`,
                    ],
                    result: t`$L=\begin{pmatrix}1&0&0\\2&1&0\\1&0&1\end{pmatrix}$ and $U=\begin{pmatrix}2&1&0\\0&1&1\\0&0&1\end{pmatrix}$.`,
                },
                {
                    title: "Two successive multipliers equal to one",
                    prompt: t`Find the LU decomposition of $A=\begin{pmatrix}1&1&0\\2&3&1\\1&2&2\end{pmatrix}$.`,
                    hint: t`With top-left pivot $1$, subtract twice row $1$ from row $2$ and once row $1$ from row $3$; then subtract row $2$ from row $3$.`,
                    steps: [
                        t`With $l_{21}=2$, row $2$ becomes $[0,1,1]$. With $l_{31}=1$, row $3$ becomes $[0,1,2]$.`,
                        t`Using pivot $1$ in row $2$, subtract row $2$ from row $3$: the multiplier is $l_{32}=1$ and row $3$ becomes $[0,0,1]$.`,
                        t`Thus $L=\begin{pmatrix}1&0&0\\2&1&0\\1&1&1\end{pmatrix}$ and $U=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$.`,
                    ],
                    result: t`$L=\begin{pmatrix}1&0&0\\2&1&0\\1&1&1\end{pmatrix}$ and $U=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$.`,
                },
                {
                    title: "LU with a negative entry in U",
                    prompt: t`Find the LU decomposition of $A=\begin{pmatrix}1&0&2\\2&1&1\\3&1&0\end{pmatrix}$.`,
                    hint: t`Eliminate the first column with multipliers $2$ and $3$, then eliminate the remaining lower-left entry of the second column.`,
                    steps: [
                        t`Subtract $2$ row $1$ from row $2$: row $2$ becomes $[0,1,-3]$, storing $l_{21}=2$.`,
                        t`Subtract $3$ row $1$ from row $3$: row $3$ becomes $[0,1,-6]$, storing $l_{31}=3$.`,
                        t`Subtract row $2$ from row $3$ using multiplier $l_{32}=1$: row $3$ becomes $[0,0,-3]$. Hence $L=\begin{pmatrix}1&0&0\\2&1&0\\3&1&1\end{pmatrix}$ and $U=\begin{pmatrix}1&0&2\\0&1&-3\\0&0&-3\end{pmatrix}$.`,
                    ],
                    result: t`$L=\begin{pmatrix}1&0&0\\2&1&0\\3&1&1\end{pmatrix}$ and $U=\begin{pmatrix}1&0&2\\0&1&-3\\0&0&-3\end{pmatrix}$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Forward and backward substitution for one LU pair",
                prompt: t`Using $L=\begin{pmatrix}1&0&0\\2&1&0\\1&0&1\end{pmatrix}$ and $U=\begin{pmatrix}2&1&0\\0&1&1\\0&0&1\end{pmatrix}$, solve $Ax=(4,9,3)^T$ by solving $Ly=b$ and then $Ux=y$.`,
                hint: t`Solve $Ly=b$ from the top downward, then solve $Ux=y$ from the bottom upward.`,
                steps: [
                    t`Forward substitution in $Ly=b$: $y_1=4$, $2y_1+y_2=9$ gives $y_2=1$, and $y_1+y_3=3$ gives $y_3=-1$.`,
                    t`Backward substitution in $Ux=y$: from the third row $x_3=-1$; from the second row $x_2+x_3=1$ so $x_2=2$.`,
                    t`The first row gives $2x_1+x_2=4$, hence $2x_1=2$ and $x_1=1$.`,
                ],
                result: t`$y=(4,1,-1)^T$ and $x=(1,2,-1)^T$.`,
            },
            {
                title: "A second triangular pair with mixed signs",
                prompt: t`Using $L=\begin{pmatrix}1&0&0\\2&1&0\\1&1&1\end{pmatrix}$ and $U=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$, solve $Ax=(1,4,6)^T$ by solving $Ly=b$ and then $Ux=y$.`,
                hint: t`First solve $Ly=b$; then back-substitute through $U$, watching the minus signs when subtracting.`,
                steps: [
                    t`From $Ly=b$: $y_1=1$, $2y_1+y_2=4$ gives $y_2=2$, and $y_1+y_2+y_3=6$ gives $y_3=3$.`,
                    t`From $Ux=y$: the third row gives $x_3=3$; the second row $x_2+x_3=2$ gives $x_2=-1$.`,
                    t`The first row $x_1+x_2=1$ gives $x_1=2$.`,
                ],
                result: t`$y=(1,2,3)^T$ and $x=(2,-1,3)^T$.`,
            },
            {
                title: "Triangular solve with a negative pivot",
                prompt: t`Using $L=\begin{pmatrix}1&0&0\\2&1&0\\3&1&1\end{pmatrix}$ and $U=\begin{pmatrix}1&0&2\\0&1&-3\\0&0&-3\end{pmatrix}$, solve $Ax=(5,3,2)^T$ by solving $Ly=b$ and then $Ux=y$.`,
                hint: t`Compute $Ly=b$ first, then divide carefully by the negative pivots in $U$.`,
                steps: [
                    t`Forward substitution: $y_1=5$, $2y_1+y_2=3$ gives $y_2=-7$, and $3y_1+y_2+y_3=2$ gives $15-7+y_3=2$, so $y_3=-6$.`,
                    t`Backward substitution: $-3x_3=-6$ gives $x_3=2$; then $x_2-3x_3=-7$ gives $x_2-6=-7$, so $x_2=-1$.`,
                    t`The first row $x_1+2x_3=5$ gives $x_1+4=5$, hence $x_1=1$.`,
                ],
                result: t`$y=(5,-7,-6)^T$ and $x=(1,-1,2)^T$.`,
            },
        ],
        pitfalls: [
            t`With partial pivoting the factorization is $PA=LU$, so the row permutation must be applied to $b$ before the forward solve; using the unswapped right-hand side solves a different system.`,
            t`An LU factorization without pivoting fails whenever a pivot is zero, even if the matrix is invertible; a zero pivot is a signal to pivot rows, not to conclude the matrix is singular.`,
            t`Matrix exponentials do not split as $e^{A+B}=e^Ae^B$ unless $A$ and $B$ commute; similarly the block inverse formula requires the relevant blocks and the Schur complement to be invertible.`,
        ],
        coding: [
            {
                title: "Coding lab: LU factorization without pivoting",
                prompt: t`Implement solve(A) for a square matrix A. Compute its Doolittle LU factorization $A=LU$ with unit lower triangular $L$ and upper triangular $U$ without row swaps. Return (L, U) with every entry rounded to 6 decimals, or None if a pivot has absolute value below $10^{-12}$.`,
                language: "python",
                starter: t`def solve(A):
    # Return (L, U) rounded to 6 decimals, or None if a zero pivot occurs
    pass
`,
                solution: t`def solve(A):
    n = len(A)
    L = [[1.0 if i == j else 0.0 for j in range(n)] for i in range(n)]
    U = [[float(A[i][j]) for j in range(n)] for i in range(n)]
    for k in range(n):
        if abs(U[k][k]) < 1e-12:
            return None
        for i in range(k + 1, n):
            factor = U[i][k] / U[k][k]
            L[i][k] = factor
            for j in range(k, n):
                U[i][j] -= factor * U[k][j]
    Lr = [[round(x, 6) for x in row] for row in L]
    Ur = [[round(x, 6) for x in row] for row in U]
    return (Lr, Ur)
`,
                hint: t`At column k, compute each multiplier $U_{ik}/U_{kk}$, store it in $L_{ik}$, and subtract the multiplier times row k from row i.`,
                checks: [
                    t`Returns None when a pivot has magnitude below $10^{-12}$.`,
                    t`L is unit lower triangular and U is upper triangular, both rounded to 6 decimals.`,
                    t`solve([[1,2,0],[3,7,1],[1,1,2]]) returns L [[1.0,0.0,0.0],[3.0,1.0,0.0],[1.0,-1.0,1.0]] and U [[1.0,2.0,0.0],[0.0,1.0,1.0],[0.0,0.0,3.0]].`,
                ],
            },
            {
                title: "Coding lab: Solve a system using LU with pivoting",
                prompt: t`Implement solve(A, b) for an $n\times n$ matrix A and length-$n$ vector b. Use LU elimination with partial pivoting applied to the augmented right-hand side, then back-substitute. Return the solution as a list of floats rounded to 6 decimals, or None if a pivot has absolute value below $10^{-12}$.`,
                language: "python",
                starter: t`def solve(A, b):
    # Solve Ax = b by LU with partial pivoting; return rounded solution or None
    pass
`,
                solution: t`def solve(A, b):
    n = len(A)
    U = [[float(A[i][j]) for j in range(n)] + [float(b[i])] for i in range(n)]
    for k in range(n):
        piv = max(range(k, n), key=lambda r: abs(U[r][k]))
        if abs(U[piv][k]) < 1e-12:
            return None
        if piv != k:
            U[k], U[piv] = U[piv], U[k]
        for i in range(k + 1, n):
            factor = U[i][k] / U[k][k]
            for j in range(k, n + 1):
                U[i][j] -= factor * U[k][j]
    x = [0.0] * n
    for i in range(n - 1, -1, -1):
        s = sum(U[i][j] * x[j] for j in range(i + 1, n))
        x[i] = (U[i][n] - s) / U[i][i]
    return [round(v, 6) for v in x]
`,
                hint: t`Pivot rows on the augmented matrix, eliminate below each pivot, then recover x from the bottom row upward.`,
                checks: [
                    t`Applies row swaps to the right-hand side together with the coefficient matrix.`,
                    t`Returns None for a singular pivot and otherwise a list of rounded floats.`,
                    t`solve([[2,1],[1,3]], [3,5]) returns [0.8, 1.4].`,
                ],
            },
            {
                title: "Coding lab: Schur complement of a 2 × 2 block matrix",
                prompt: t`Implement solve(A11, A12, A21, D) where all four arguments are $2\times2$ matrices given as lists of lists. Compute the Schur complement $S=D-A_{21}A_{11}^{-1}A_{12}$ and return it as a $2\times2$ list of lists with entries rounded to 6 decimals. Return None if $A_{11}$ is singular (determinant magnitude below $10^{-12}$).`,
                language: "python",
                starter: t`def solve(A11, A12, A21, D):
    # Return the 2x2 Schur complement S = D - A21 A11^{-1} A12 rounded to 6 decimals
    pass
`,
                solution: t`def inv2(M):
    a, b = M[0]
    c, d = M[1]
    det = a * d - b * c
    if abs(det) < 1e-12:
        return None
    return [[d / det, -b / det], [-c / det, a / det]]

def mul2(X, Y):
    return [[X[i][0] * Y[0][j] + X[i][1] * Y[1][j] for j in range(2)] for i in range(2)]

def solve(A11, A12, A21, D):
    inv = inv2(A11)
    if inv is None:
        return None
    product = mul2(mul2(A21, inv), A12)
    return [[round(D[i][j] - product[i][j], 6) for j in range(2)] for i in range(2)]
`,
                hint: t`Invert the $2\times2$ block $A_{11}$, multiply $A_{21}A_{11}^{-1}A_{12}$ in that order, and subtract from $D$.`,
                checks: [
                    t`Checks the determinant of $A_{11}$ before inverting and returns None when it is below $10^{-12}$.`,
                    t`Multiplies the blocks in the order $A_{21}$, then $A_{11}^{-1}$, then $A_{12}$.`,
                    t`solve([[1,0],[0,1]], [[1,2],[0,1]], [[1,0],[1,1]], [[1,1],[0,1]]) returns [[0.0, -1.0], [-1.0, -2.0]].`,
                ],
            },
            {
                title: "Coding lab: Matrix exponential of a rotation generator",
                prompt: t`Implement solve(theta) for a real angle theta. Let $G=\begin{pmatrix}0&-\theta\\ \theta&0\end{pmatrix}$. Using $G^2=-\theta^2 I$, compute $e^G=\cos\theta\,I+\sin\theta\,G$ and return it as a $2\times2$ list of lists with entries rounded to 6 decimals.`,
                language: "python",
                starter: t`import math

def solve(theta):
    # Return exp([[0, -theta], [theta, 0]]) rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(theta):
    c = math.cos(theta)
    s = math.sin(theta)
    return [[round(c, 6), round(-s, 6)], [round(s, 6), round(c, 6)]]
`,
                hint: t`The series splits into even and odd powers because $G^2=-\theta^2I$; the result is $\cos\theta$ on the diagonal and $\pm\sin\theta$ off the diagonal.`,
                checks: [
                    t`Returns a $2\times2$ list of lists of floats rounded to 6 decimals.`,
                    t`Uses the rotation formula with $\cos\theta$ on the diagonal and $\sin\theta$ on the off-diagonal positions.`,
                    t`solve(0) returns [[1.0, 0.0], [0.0, 1.0]] and solve(math.pi/2) returns [[0.0, -1.0], [1.0, 0.0]].`,
                ],
            },
        ],
    },
    "L4.5": {
        bridge: {
            intro: t`Many matrix equations look nonlinear only because an unknown matrix sits between two known matrices. Vectorization removes that appearance by stacking the entries of a matrix into one long vector, turning an equation such as $AXB=C$ into an ordinary linear system. This lesson develops vectorization, Kronecker products, Sylvester and Lyapunov equations, and the block-matrix description of affine and coordinate transformations.`,
            assumes: [
                t`You can multiply matrices, take transposes and solve a linear system by elimination.`,
                t`You understand the identity matrix $I$ and block matrix multiplication.`,
                t`You can compute the inverse of a $2\times2$ matrix and verify $A^{-1}A=I$.`,
                t`You can read an expression like $\sum_{i,j}$ and check whether its indices range over rows or columns.`,
            ],
            glossary: [
                { term: "Vectorization", meaning: t`$\operatorname{vec}(X)$ stacks the columns of $X$ into one column vector, for example $\operatorname{vec}\begin{pmatrix}a&b\\c&d\end{pmatrix}=(a,c,b,d)^T$.` },
                { term: "Kronecker product", meaning: t`For $A$ of shape $m\times n$ and $B$ of shape $p\times q$, the block matrix $A\otimes B$ of shape $mp\times nq$ whose $(i,j)$ block is $A_{ij}B$.` },
                { term: "Sylvester equation", meaning: t`An equation of the form $AX+XB=C$ with known $A,B,C$ and unknown matrix $X$.` },
                { term: "Lyapunov equation", meaning: t`A Sylvester equation with $B=A^T$, often written $AX+XA^T=Q$, or a variant with a minus sign.` },
                { term: "Affine transformation", meaning: t`A map of the form $x\mapsto Rx+t$, combining a linear map $R$ with a translation $t$; it becomes linear in homogeneous coordinates.` },
            ],
            check: {
                question: t`Let $X=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Write $\operatorname{vec}(X)$ in column-major order, and compute $I_2\otimes I_2$.`,
                answer: t`Column-major order stacks columns: $\operatorname{vec}(X)=(1,3,2,4)^T$. The Kronecker product $I_2\otimes I_2$ is $I_4$.`,
            },
        },
        deepDive: [
            {
                heading: "Vectorization converts matrix equations into linear systems",
                paragraphs: [
                    t`Fix the column-major convention: $\operatorname{vec}(X)$ lists column $1$, then column $2$, and so on. Under this convention left multiplication becomes a Kronecker product, $\operatorname{vec}(AX)=(I\otimes A)\operatorname{vec}(X)$, while right multiplication becomes $\operatorname{vec}(XB)=(B^T\otimes I)\operatorname{vec}(X)$. Combining both gives the central identity $\operatorname{vec}(AXB)=(B^T\otimes A)\operatorname{vec}(X)$. The proof is an index check: the entry of $AXB$ in row $i$, column $j$ is $\sum_{k,l}A_{ik}X_{kl}B_{lj}$, which is exactly the row of $B^T\otimes A$ multiplying $\operatorname{vec}(X)$.`,
                    t`Consequently $AX+XB=C$ becomes the linear system $(I\otimes A+B^T\otimes I)\operatorname{vec}(X)=\operatorname{vec}(C)$, a Sylvester equation in vectorized form. Its coefficient matrix has size $n^2\times n^2$ for $n\times n$ unknowns, and Gaussian elimination or iterative Krylov methods can solve it. The equation has a unique solution for every $C$ exactly when no eigenvalue of $A$ equals the negative of an eigenvalue of $B$. The Lyapunov case replaces $B$ by $A^T$ and appears in stability and covariance analysis; the sign in front of the second term must match the equation being solved.`,
                ],
            },
            {
                heading: "Kronecker products and affine transformations as block matrices",
                paragraphs: [
                    t`The Kronecker product $A\otimes B$ is the block matrix whose $(i,j)$ block is the scalar $A_{ij}$ times the whole matrix $B$. Dimensions multiply: if $A$ is $m\times n$ and $B$ is $p\times q$, then $A\otimes B$ is $mp\times nq$. It satisfies the mixed-product property $(A\otimes B)(C\otimes D)=AC\otimes BD$ whenever the products are defined, and $(A\otimes B)^{-1}=A^{-1}\otimes B^{-1}$ for invertible factors. Unlike ordinary multiplication, the Kronecker product is not commutative; $A\otimes B$ and $B\otimes A$ are equal only in special cases and may have different dimensions when the factors are rectangular.`,
                    t`An affine map $x\mapsto Rx+t$ on $\mathbb{R}^d$ becomes a linear map on homogeneous coordinates $\begin{pmatrix}x\\1\end{pmatrix}\in\mathbb{R}^{d+1}$ via the block matrix $\begin{pmatrix}R&t\\0&1\end{pmatrix}$. Composition of affine maps corresponds to block matrix multiplication, and translation is encoded by the last column. A change of coordinates $x=Py$ transforms a linear map $A$ into the conjugate $P^{-1}AP$, while an affine change transforms the block matrix by the corresponding block conjugate. Kinetic or residual-block computations in neural networks follow the same shape discipline: track the inner dimensions where matrices meet and the outer dimensions that determine the output shape.`,
                ],
            },
        ],
        exampleVariants: {
            "Vectorizing left multiplication": [
                {
                    title: "Left multiplication with a nonsymmetric matrix",
                    prompt: t`Let $A=\begin{pmatrix}2&1\\1&0\end{pmatrix}$ and $X=\begin{pmatrix}1&0\\2&3\end{pmatrix}$. Verify $\operatorname{vec}(AX)=(I_2\otimes A)\operatorname{vec}(X)$.`,
                    hint: t`Compute $AX$, vectorize it column by column, then multiply the $4\times4$ Kronecker matrix by $\operatorname{vec}(X)$.`,
                    steps: [
                        t`$AX=\begin{pmatrix}4&3\\1&0\end{pmatrix}$, so $\operatorname{vec}(AX)=(4,1,3,0)^T$.`,
                        t`$I_2\otimes A=\begin{pmatrix}A&0\\0&A\end{pmatrix}=\begin{pmatrix}2&1&0&0\\1&0&0&0\\0&0&2&1\\0&0&1&0\end{pmatrix}$ and $\operatorname{vec}(X)=(1,2,0,3)^T$.`,
                        t`Multiplying gives $A(1,2)^T=(4,1)^T$ and $A(0,3)^T=(3,0)^T$, hence $(4,1,3,0)^T$, matching $\operatorname{vec}(AX)$.`,
                    ],
                    result: t`Both sides equal $(4,1,3,0)^T$.`,
                },
                {
                    title: "Vectorizing a mixed-sign left factor",
                    prompt: t`Let $A=\begin{pmatrix}0&2\\1&-1\end{pmatrix}$ and $X=\begin{pmatrix}3&1\\2&4\end{pmatrix}$. Verify $\operatorname{vec}(AX)=(I_2\otimes A)\operatorname{vec}(X)$.`,
                    hint: t`The columns of $AX$ are $A$ times the columns of $X$; vectorize those two resulting columns.`,
                    steps: [
                        t`The first column of $X$ gives $A(3,2)^T=(4,1)^T$; the second gives $A(1,4)^T=(8,-3)^T$. Thus $AX=\begin{pmatrix}4&8\\1&-3\end{pmatrix}$ and $\operatorname{vec}(AX)=(4,1,8,-3)^T$.`,
                        t`$I_2\otimes A=\begin{pmatrix}0&2&0&0\\1&-1&0&0\\0&0&0&2\\0&0&1&-1\end{pmatrix}$ and $\operatorname{vec}(X)=(3,2,1,4)^T$.`,
                        t`Applying the two diagonal blocks of $I_2\otimes A$ to $(3,2)^T$ and $(1,4)^T$ yields $(4,1)^T$ and $(8,-3)^T$ respectively.`,
                    ],
                    result: t`Both sides equal $(4,1,8,-3)^T$.`,
                },
                {
                    title: "Left multiplication with an upper triangular factor",
                    prompt: t`Let $A=\begin{pmatrix}1&0\\2&3\end{pmatrix}$ and $X=\begin{pmatrix}1&2\\0&1\end{pmatrix}$. Verify $\operatorname{vec}(AX)=(I_2\otimes A)\operatorname{vec}(X)$.`,
                    hint: t`Remember that $\operatorname{vec}(X)$ stacks columns, so the second column of $X$ occupies the last two entries.`,
                    steps: [
                        t`$AX=\begin{pmatrix}1&2\\2&7\end{pmatrix}$, so $\operatorname{vec}(AX)=(1,2,2,7)^T$.`,
                        t`$I_2\otimes A=\begin{pmatrix}1&0&0&0\\2&3&0&0\\0&0&1&0\\0&0&2&3\end{pmatrix}$ and $\operatorname{vec}(X)=(1,0,2,1)^T$.`,
                        t`The first block gives $A(1,0)^T=(1,2)^T$ and the second gives $A(2,1)^T=(2,7)^T$, producing $(1,2,2,7)^T$.`,
                    ],
                    result: t`Both sides equal $(1,2,2,7)^T$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Kronecker product with an off-diagonal factor",
                prompt: t`Compute $A\otimes B$ for $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ and $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, and identify the pattern.`,
                hint: t`Replace each entry $A_{ij}$ by the $2\times2$ block $A_{ij}B$.`,
                steps: [
                    t`The blocks are $1B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $2B=\begin{pmatrix}0&2\\2&0\end{pmatrix}$, $3B=\begin{pmatrix}0&3\\3&0\end{pmatrix}$ and $4B=\begin{pmatrix}0&4\\4&0\end{pmatrix}$.`,
                    t`Arrange them as a $2\times2$ block matrix to get $\begin{pmatrix}0&1&0&2\\1&0&2&0\\0&3&0&4\\3&0&4&0\end{pmatrix}$.`,
                    t`The pattern is that each $2\times2$ diagonal block scales the swap matrix $B$ by the corresponding entry of $A$; every row has two zero entries because $B$ has one zero per row.`,
                ],
                result: t`$A\otimes B=\begin{pmatrix}0&1&0&2\\1&0&2&0\\0&3&0&4\\3&0&4&0\end{pmatrix}$.`,
            },
            {
                title: "Kronecker product with a zero entry and a negative entry",
                prompt: t`Compute $A\otimes B$ for $A=\begin{pmatrix}2&0\\1&-1\end{pmatrix}$ and $B=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, and identify the pattern.`,
                hint: t`A zero entry of $A$ produces an all-zero $2\times2$ block, and $-1$ negates every entry of $B$.`,
                steps: [
                    t`The blocks are $2B=\begin{pmatrix}2&2\\0&4\end{pmatrix}$, $0B=\begin{pmatrix}0&0\\0&0\end{pmatrix}$, $1B=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, and $-1B=\begin{pmatrix}-1&-1\\0&-2\end{pmatrix}$.`,
                    t`Placing them in block positions gives $\begin{pmatrix}2&2&0&0\\0&4&0&0\\1&1&-1&-1\\0&2&0&-2\end{pmatrix}$.`,
                    t`The top-right block is zero because $A_{12}=0$, while each block is a scalar multiple of the same pattern in $B$.`,
                ],
                result: t`$A\otimes B=\begin{pmatrix}2&2&0&0\\0&4&0&0\\1&1&-1&-1\\0&2&0&-2\end{pmatrix}$.`,
            },
            {
                title: "Kronecker product with a diagonal factor",
                prompt: t`Compute $A\otimes B$ for $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ and $B=\begin{pmatrix}2&0\\0&3\end{pmatrix}$, and identify the pattern.`,
                hint: t`Each block is either $B$, $0$, or $B$ again; note that $A\otimes B$ is upper triangular when $A$ is upper triangular and $B$ is diagonal.`,
                steps: [
                    t`The four blocks are $1B=\begin{pmatrix}2&0\\0&3\end{pmatrix}$, $1B=\begin{pmatrix}2&0\\0&3\end{pmatrix}$, $0B$, and $1B=\begin{pmatrix}2&0\\0&3\end{pmatrix}$.`,
                    t`Thus $A\otimes B=\begin{pmatrix}2&0&2&0\\0&3&0&3\\0&0&2&0\\0&0&0&3\end{pmatrix}$.`,
                    t`Because $B$ is diagonal, every block is diagonal; because $A$ is upper triangular, the lower-left block vanishes and the $4\times4$ result is upper triangular with diagonal entries $2,3,2,3$.`,
                ],
                result: t`$A\otimes B=\begin{pmatrix}2&0&2&0\\0&3&0&3\\0&0&2&0\\0&0&0&3\end{pmatrix}$.`,
            },
        ],
        pitfalls: [
            t`Mixing row-major and column-major vectorization breaks the Kronecker identity; with the column-major convention $\operatorname{vec}(AXB)=(B^T\otimes A)\operatorname{vec}(X)$ and the transpose belongs to the right factor.`,
            t`The Kronecker product is not commutative and its factor order matters for dimensions: if $A$ is $m\times n$ and $B$ is $p\times q$, then $A\otimes B$ has shape $mp\times nq$, so $A\otimes B$ and $B\otimes A$ can have different sizes.`,
            t`Signs and blocks must be copied exactly: $AX+XB=C$ uses $I\otimes A+B^T\otimes I$, while $AX-XB=C$ uses $I\otimes A-B^T\otimes I$, and an affine block matrix has last row $(0,\dots,0,1)$.`,
        ],
        coding: [
            {
                title: "Coding lab: Kronecker product",
                prompt: t`Implement solve(A, B) for rectangular matrices A and B given as lists of lists. Return the Kronecker product $A\otimes B$ as a list of lists with every entry rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(A, B):
    # Return the Kronecker product A⊗B rounded to 6 decimals
    pass
`,
                solution: t`def solve(A, B):
    m, n = len(A), len(A[0])
    p, q = len(B), len(B[0])
    out = [[0.0] * (n * q) for _ in range(m * p)]
    for i in range(m):
        for j in range(n):
            for r in range(p):
                for c in range(q):
                    out[i * p + r][j * q + c] = round(A[i][j] * B[r][c], 6)
    return out
`,
                hint: t`Block (i, j) equals $A_{ij}B$ and sits in rows i*p to i*p+p-1 and columns j*q to j*q+q-1.`,
                checks: [
                    t`Handles rectangular A and B and returns a list of lists of the correct size $mp\times nq$.`,
                    t`Every entry is rounded to 6 decimals.`,
                    t`solve([[1,2],[3,4]], [[0,1],[1,0]]) returns [[0.0, 1.0, 0.0, 2.0], [1.0, 0.0, 2.0, 0.0], [0.0, 3.0, 0.0, 4.0], [3.0, 0.0, 4.0, 0.0]].`,
                ],
            },
            {
                title: "Coding lab: Column-major vectorization",
                prompt: t`Implement solve(X) for a matrix X given as a list of lists. Return $\operatorname{vec}(X)$ in column-major order as a flat list of floats rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(X):
    # Return column-major vec(X) rounded to 6 decimals
    pass
`,
                solution: t`def solve(X):
    rows, cols = len(X), len(X[0])
    return [round(float(X[i][j]), 6) for j in range(cols) for i in range(rows)]
`,
                hint: t`Put the column index in the outer loop and the row index in the inner loop.`,
                checks: [
                    t`Stacks columns rather than rows.`,
                    t`Returns a flat list of floats rounded to 6 decimals.`,
                    t`solve([[1,2],[3,4]]) returns [1.0, 3.0, 2.0, 4.0].`,
                ],
            },
            {
                title: "Coding lab: Vectorized two-sided multiplication",
                prompt: t`Implement solve(A, X, B) for square matrices of compatible sizes. Return the pair $(\operatorname{vec}(AXB), (B^T\otimes A)\operatorname{vec}(X))$ as two flat lists of floats rounded to 6 decimals. Both entries of the pair should agree.`,
                language: "python",
                starter: t`def solve(A, X, B):
    # Return (vec(A X B), (B^T ⊗ A) vec(X)), each rounded to 6 decimals
    pass
`,
                solution: t`def mul(A, B):
    m, n, p = len(A), len(A[0]), len(B[0])
    return [[sum(A[i][k] * B[k][j] for k in range(n)) for j in range(p)] for i in range(m)]

def transpose(A):
    return [[A[i][j] for i in range(len(A))] for j in range(len(A[0]))]

def kron(A, B):
    m, n = len(A), len(A[0])
    p, q = len(B), len(B[0])
    out = [[0.0] * (n * q) for _ in range(m * p)]
    for i in range(m):
        for j in range(n):
            for r in range(p):
                for c in range(q):
                    out[i * p + r][j * q + c] = A[i][j] * B[r][c]
    return out

def vec(M):
    return [float(M[i][j]) for j in range(len(M[0])) for i in range(len(M))]

def matvec(M, v):
    return [sum(M[i][j] * v[j] for j in range(len(v))) for i in range(len(M))]

def solve(A, X, B):
    left = vec(mul(mul(A, X), B))
    right = matvec(kron(transpose(B), A), vec(X))
    return ([round(v, 6) for v in left], [round(v, 6) for v in right])
`,
                hint: t`Implement matrix multiplication, transpose, Kronecker product and vectorization, then multiply the Kronecker matrix by the vector.`,
                checks: [
                    t`Computes the matrix product before vectorizing and uses $B^T\otimes A$ on the vectorized side.`,
                    t`Returns a pair of flat lists, each with entries rounded to 6 decimals.`,
                    t`solve([[1,2],[0,1]], [[1,2],[3,4]], [[1,0],[0,1]]) returns ([7.0, 3.0, 10.0, 4.0], [7.0, 3.0, 10.0, 4.0]).`,
                ],
            },
            {
                title: "Coding lab: Solve a Sylvester equation via Kronecker",
                prompt: t`Implement solve(A, B, C) for three $2\times2$ matrices. Solve $AX+XB=C$ by forming the $4\times4$ linear system $(I_2\otimes A+B^T\otimes I_2)\operatorname{vec}(X)=\operatorname{vec}(C)$ and using Gaussian elimination with partial pivoting. Return $X$ as a $2\times2$ list of lists with entries rounded to 6 decimals, or None if the $4\times4$ system is singular (pivot magnitude below $10^{-12}$).`,
                language: "python",
                starter: t`def solve(A, B, C):
    # Solve A X + X B = C for 2x2 X; return X rounded to 6 decimals or None
    pass
`,
                solution: t`def kron(A, B):
    m, n = len(A), len(A[0])
    p, q = len(B), len(B[0])
    out = [[0.0] * (n * q) for _ in range(m * p)]
    for i in range(m):
        for j in range(n):
            for r in range(p):
                for c in range(q):
                    out[i * p + r][j * q + c] = A[i][j] * B[r][c]
    return out

def transpose(A):
    return [[A[i][j] for i in range(len(A))] for j in range(len(A[0]))]

def vec(M):
    return [float(M[i][j]) for j in range(len(M[0])) for i in range(len(M))]

def solve(A, B, C):
    I2 = [[1.0, 0.0], [0.0, 1.0]]
    K1 = kron(I2, A)
    K2 = kron(transpose(B), I2)
    M = [[K1[i][j] + K2[i][j] for j in range(4)] + [vec(C)[i]] for i in range(4)]
    for col in range(4):
        piv = max(range(col, 4), key=lambda r: abs(M[r][col]))
        if abs(M[piv][col]) < 1e-12:
            return None
        M[col], M[piv] = M[piv], M[col]
        pv = M[col][col]
        for r in range(col + 1, 4):
            factor = M[r][col] / pv
            for c in range(col, 5):
                M[r][c] -= factor * M[col][c]
    x = [0.0] * 4
    for i in range(3, -1, -1):
        s = sum(M[i][j] * x[j] for j in range(i + 1, 4))
        x[i] = (M[i][4] - s) / M[i][i]
    X = [[round(x[j * 2 + i], 6) for j in range(2)] for i in range(2)]
    return X
`,
                hint: t`Build $M=I_2\otimes A+B^T\otimes I_2$ and the right-hand side $\operatorname{vec}(C)$, solve for the vectorized unknown, then reshape in column-major order.`,
                checks: [
                    t`Builds the coefficient matrix $I_2\otimes A+B^T\otimes I_2$ and vectorizes $C$ in column-major order.`,
                    t`Returns None when elimination encounters a pivot below $10^{-12}$.`,
                    t`solve([[1,0],[0,1]], [[0,0],[0,0]], [[3,4],[5,6]]) returns [[3.0, 4.0], [5.0, 6.0]].`,
                ],
            },
        ],
    },
    "C4": {
        bridge: {
            intro: t`This checkpoint brings the module back into one working toolkit: matrix arithmetic, elimination and rank, determinants, LU and block inversion, and vectorized matrix equations. Rather than introducing a new idea, it asks you to choose the right tool, keep dimensions straight, and combine identities without losing a sign or a transpose.`,
            assumes: [
                t`You can multiply matrices, take transposes and traces, and check when dimensions are compatible.`,
                t`You can solve a linear system by Gaussian elimination and determine its rank.`,
                t`You can compute a determinant by cofactor expansion or row operations and use $\det(AB)=\det(A)\det(B)$.`,
                t`You can compute the inverse of a $2\times2$ matrix and check $AA^{-1}=I$.`,
            ],
            glossary: [
                { term: "Invertible matrix theorem", meaning: t`The equivalence for an $n\times n$ matrix between invertibility, full rank $n$, nonzero determinant, and unique solvability of $Ax=b$ for every $b$.` },
                { term: "Cyclic trace", meaning: t`The identity $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ for conformable matrices, implying invariance under cyclic reordering of products.` },
                { term: "Adjugate", meaning: t`The transpose of the cofactor matrix; for invertible $A$, $A^{-1}=\operatorname{adj}(A)/\det(A)$.` },
                { term: "Schur complement", meaning: t`For a block matrix with invertible $A$, the block $D-CA^{-1}B$ whose invertibility controls invertibility of the whole block matrix.` },
                { term: "Residual connection", meaning: t`An architecture operation $x\mapsto x+F(x)$ that requires the output of $F$ to have the same shape as $x$.` },
            ],
            check: {
                question: t`For $A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$, compute $\det(A)$, $\operatorname{tr}(A)$ and $\det(A^{-1})$.`,
                answer: t`$\det(A)=2\cdot3-1\cdot1=5$ and $\operatorname{tr}(A)=2+3=5$. Since $\det(A^{-1})=1/\det(A)$, we get $\det(A^{-1})=\frac15$.`,
            },
        },
        deepDive: [
            {
                heading: "Keep a shape and rank ledger",
                paragraphs: [
                    t`Every matrix expression is governed first by shapes. For an $m\times n$ matrix $A$, $A^T$ is $n\times m$, $\operatorname{tr}(A)$ exists only when $m=n$, and $AB$ exists only when columns of $A$ equal rows of $B$, with the product having the outer dimensions. Block operations add bookkeeping: block multiplication requires column partitions of the left factor to match row partitions of the right factor. In a transformer-style projection $X$ of shape $(b,s,d_{\text{model}})$ followed by weights $W_1$ of shape $(d_{\text{model}},d_{\text{ff}})$ and $W_2$ of shape $(d_{\text{ff}},d_{\text{model}})$, the hidden shape is $(b,s,d_{\text{ff}})$ and the output returns to $(b,s,d_{\text{model}})$, which is exactly what a residual addition needs.`,
                    t`Rank and nullity track how much information survives a linear map. For an $m\times n$ matrix, $\operatorname{rank}(A)+\dim\ker(A)=n$; rank is unchanged by multiplying on either side by an invertible matrix, and $\operatorname{rank}(AB)\le\min(\operatorname{rank}(A),\operatorname{rank}(B))$. In particular, a product of square matrices is invertible exactly when every factor is invertible, and $\det(AB)=\det(A)\det(B)$ reflects the same fact. If one factor is singular, the product cannot be inverted, even if the other factor has full rank.`,
                ],
            },
            {
                heading: "Identities that survive products and inverses",
                paragraphs: [
                    t`The inverse of a product reverses order: $(AB)^{-1}=B^{-1}A^{-1}$ whenever both factors are invertible and conformable, because $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=I$. For a $2\times2$ matrix, $A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$, a formula worth checking by direct multiplication rather than memorising blindly. Transpose also reverses order, $(AB)^T=B^TA^T$, and the trace is cyclic, $\operatorname{tr}(AB)=\operatorname{tr}(BA)$, which implies $\operatorname{tr}(A^{-1}B)$ can be evaluated by cyclic rearrangement only when the dimensions allow it, never as a ratio of traces.`,
                    t`Determinants turn invertibility into a scalar test and behave multiplicatively, while traces turn products into scalar sums and are invariant under cyclic shifts. Combining them gives compact checks: $\det(A^{-1})=1/\det(A)$, $\operatorname{tr}(A^TA)=\sum_{ij}A_{ij}^2\ge0$ with equality iff $A=0$, and for block matrices the Schur complement $S=D-CA^{-1}B$ determines both invertibility and the block inverse entries. When a problem mixes these tools, compute dimensions and rank first, then apply the identity whose hypotheses are actually satisfied.`,
                ],
            },
        ],
        exampleVariants: {
            "Determinant, inverse and trace together": [
                {
                    title: "A negative-determinant pair",
                    prompt: t`Let $A=\begin{pmatrix}1&2\\3&5\end{pmatrix}$ and $B=\begin{pmatrix}2&1\\0&4\end{pmatrix}$. Compute $\det(A)$, $A^{-1}$, $\operatorname{tr}(A^{-1}B)$ and $\det(AB)$.`,
                    hint: t`Use the $2\times2$ inverse formula, multiply $A^{-1}$ by $B$, and use $\det(AB)=\det(A)\det(B)$.`,
                    steps: [
                        t`$\det(A)=1\cdot5-2\cdot3=-1$, so $A^{-1}=\frac{1}{-1}\begin{pmatrix}5&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$.`,
                        t`$A^{-1}B=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}\begin{pmatrix}2&1\\0&4\end{pmatrix}=\begin{pmatrix}-10&3\\6&-1\end{pmatrix}$, whose trace is $-11$.`,
                        t`$\det(B)=2\cdot4-1\cdot0=8$, so $\det(AB)=\det(A)\det(B)=(-1)\cdot8=-8$.`,
                    ],
                    result: t`$\det(A)=-1$, $A^{-1}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$, $\operatorname{tr}(A^{-1}B)=-11$, and $\det(AB)=-8$.`,
                },
                {
                    title: "A unimodular pair with zero trace",
                    prompt: t`Let $A=\begin{pmatrix}3&1\\2&1\end{pmatrix}$ and $B=\begin{pmatrix}1&2\\0&1\end{pmatrix}$. Compute $\det(A)$, $A^{-1}$, $\operatorname{tr}(A^{-1}B)$ and $\det(AB)$.`,
                    hint: t`The determinant of $A$ is $1$, so the inverse only swaps diagonal entries and negates off-diagonal entries.`,
                    steps: [
                        t`$\det(A)=3\cdot1-1\cdot2=1$, so $A^{-1}=\begin{pmatrix}1&-1\\-2&3\end{pmatrix}$.`,
                        t`$A^{-1}B=\begin{pmatrix}1&-1\\-2&3\end{pmatrix}\begin{pmatrix}1&2\\0&1\end{pmatrix}=\begin{pmatrix}1&1\\-2&-1\end{pmatrix}$, whose trace is $1+(-1)=0$.`,
                        t`Since $\det(B)=1$, $\det(AB)=\det(A)\det(B)=1\cdot1=1$.`,
                    ],
                    result: t`$\det(A)=1$, $A^{-1}=\begin{pmatrix}1&-1\\-2&3\end{pmatrix}$, $\operatorname{tr}(A^{-1}B)=0$, and $\det(AB)=1$.`,
                },
                {
                    title: "A fractional inverse and trace",
                    prompt: t`Let $A=\begin{pmatrix}2&-1\\1&1\end{pmatrix}$ and $B=\begin{pmatrix}3&0\\1&2\end{pmatrix}$. Compute $\det(A)$, $A^{-1}$, $\operatorname{tr}(A^{-1}B)$ and $\det(AB)$.`,
                    hint: t`Here $\det(A)=3$, so $A^{-1}$ has entries with denominator $3$; keep the fractions exact.`,
                    steps: [
                        t`$\det(A)=2\cdot1-(-1)\cdot1=3$, so $A^{-1}=\frac13\begin{pmatrix}1&1\\-1&2\end{pmatrix}=\begin{pmatrix}1/3&1/3\\-1/3&2/3\end{pmatrix}$.`,
                        t`$A^{-1}B=\begin{pmatrix}1/3&1/3\\-1/3&2/3\end{pmatrix}\begin{pmatrix}3&0\\1&2\end{pmatrix}=\begin{pmatrix}4/3&2/3\\-1/3&4/3\end{pmatrix}$, whose trace is $4/3+4/3=8/3$.`,
                        t`$\det(B)=3\cdot2-0\cdot1=6$, so $\det(AB)=\det(A)\det(B)=3\cdot6=18$.`,
                    ],
                    result: t`$\det(A)=3$, $A^{-1}=\begin{pmatrix}1/3&1/3\\-1/3&2/3\end{pmatrix}$, $\operatorname{tr}(A^{-1}B)=8/3$, and $\det(AB)=18$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Cyclic trace identity for three factors",
                prompt: t`For conformable matrices $A,B,C$, prove that $\operatorname{tr}(ABC)=\operatorname{tr}(BCA)=\operatorname{tr}(CAB)$. Then deduce that $\operatorname{tr}(A^TA)=\sum_{i,j}A_{ij}^2\ge0$, with equality iff $A=0$.`,
                hint: t`Apply $\operatorname{tr}(XY)=\operatorname{tr}(YX)$ twice with $X=AB$, $Y=C$ and with $X=A$, $Y=BC$.`,
                steps: [
                    t`Setting $X=AB$ and $Y=C$ gives $\operatorname{tr}(ABC)=\operatorname{tr}(CAB)$ because $(AB)C$ and $C(AB)$ have the same trace.`,
                    t`Setting $X=A$ and $Y=BC$ gives $\operatorname{tr}(A(BC))=\operatorname{tr}((BC)A)=\operatorname{tr}(BCA)$, so all three cyclic orderings agree.`,
                    t`For $\operatorname{tr}(A^TA)$, the diagonal entry $(A^TA)_{jj}$ equals $\sum_i A_{ij}^2$, hence the trace is $\sum_j\sum_i A_{ij}^2$, a sum of squares.`,
                    t`A sum of real squares is nonnegative and is zero only when every entry $A_{ij}$ is zero.`,
                ],
                result: t`The three traces are equal by cyclic invariance, and $\operatorname{tr}(A^TA)=\sum_{i,j}A_{ij}^2\ge0$ with equality iff $A=0$.`,
            },
            {
                title: "Numerical trace check and Gram trace",
                prompt: t`Let $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ and $B=\begin{pmatrix}0&1\\-1&2\end{pmatrix}$. Compute $\operatorname{tr}(AB)$, $\operatorname{tr}(BA)$ and $\operatorname{tr}(A^TA)$, and compare the last value with $\sum_{i,j}A_{ij}^2$.`,
                hint: t`Compute both products explicitly, then sum the squares of all four entries of $A$.`,
                steps: [
                    t`$AB=\begin{pmatrix}-2&5\\-4&11\end{pmatrix}$, so $\operatorname{tr}(AB)=-2+11=9$.`,
                    t`$BA=\begin{pmatrix}3&4\\5&6\end{pmatrix}$, so $\operatorname{tr}(BA)=3+6=9$, agreeing with $\operatorname{tr}(AB)$.`,
                    t`$A^TA=\begin{pmatrix}10&14\\14&20\end{pmatrix}$, so $\operatorname{tr}(A^TA)=30$; the sum of squared entries is $1+4+9+16=30$.`,
                ],
                result: t`$\operatorname{tr}(AB)=\operatorname{tr}(BA)=9$ and $\operatorname{tr}(A^TA)=30=\sum_{i,j}A_{ij}^2$.`,
            },
            {
                title: "Gram trace symmetry",
                prompt: t`For an $m\times n$ matrix $A$, prove that $\operatorname{tr}(AA^T)=\operatorname{tr}(A^TA)=\sum_{i,j}A_{ij}^2$. Then evaluate both traces for $A=\begin{pmatrix}1&-2\\0&3\end{pmatrix}$.`,
                hint: t`Write both traces using index sums and use $\operatorname{tr}(XY)=\operatorname{tr}(YX)$ with $X=A$, $Y=A^T$.`,
                steps: [
                    t`By cyclic trace invariance with $X=A$ and $Y=A^T$, $\operatorname{tr}(AA^T)=\operatorname{tr}(A^TA)$.`,
                    t`The $(i,i)$ entry of $AA^T$ is $\sum_j A_{ij}^2$, so $\operatorname{tr}(AA^T)=\sum_{i,j}A_{ij}^2$; the same sum appears for $A^TA$ with the indices swapped.`,
                    t`For $A=\begin{pmatrix}1&-2\\0&3\end{pmatrix}$, the sum of squares is $1+4+0+9=14$, so both traces equal $14$ and the value is nonnegative, vanishing only if $A=0$.`,
                ],
                result: t`Both traces equal $14$ for the given matrix, and in general both equal $\sum_{i,j}A_{ij}^2\ge0$.`,
            },
        ],
        pitfalls: [
            t`The inverse is not entrywise reciprocal and does not distribute over sums: $(A+B)^{-1}\ne A^{-1}+B^{-1}$, and $(AB)^{-1}=B^{-1}A^{-1}$ reverses the order.`,
            t`Determinants and traces are not additive over matrix sums, and the trace is not multiplicative: $\operatorname{tr}(A^{-1}B)$ is not a ratio of traces, and $\det(A+B)\ne\det(A)+\det(B)$.`,
            t`Shape and order mistakes propagate quickly: $\operatorname{tr}(A^{-1}B)$ requires compatible square shapes, $A^TA$ is $n\times n$ rather than $m\times m$, and a residual connection requires the projected output to match the input's last dimension.`,
        ],
        coding: [
            {
                title: "Coding lab: 2 × 2 determinant and inverse",
                prompt: t`Implement solve(A) for a $2\times2$ matrix A. Return the pair (round($\det(A)$, 6), $A^{-1}$) where $A^{-1}$ is a $2\times2$ list of lists with entries rounded to 6 decimals. If $|\det(A)|<10^{-12}$, return (round($\det(A)$, 6), None).`,
                language: "python",
                starter: t`def solve(A):
    # Return (det(A), inverse) with entries rounded to 6 decimals, or (det, None)
    pass
`,
                solution: t`def solve(A):
    a, b = A[0]
    c, d = A[1]
    det = a * d - b * c
    if abs(det) < 1e-12:
        return (round(det, 6), None)
    inv = [[d / det, -b / det], [-c / det, a / det]]
    return (round(det, 6), [[round(x, 6) for x in row] for row in inv])
`,
                hint: t`Use $\det=ad-bc$ and $A^{-1}=\frac{1}{\det}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$; guard the determinant before dividing.`,
                checks: [
                    t`Returns a pair whose first entry is the rounded determinant.`,
                    t`Returns None as the second entry when $|\det|<10^{-12}$.`,
                    t`solve([[2,1],[1,3]]) returns (5.0, [[0.6, -0.2], [-0.2, 0.4]]).`,
                ],
            },
            {
                title: "Coding lab: 3 × 3 inverse by Gauss–Jordan",
                prompt: t`Implement solve(A) for a $3\times3$ matrix A. Compute $A^{-1}$ by Gauss–Jordan elimination with partial pivoting and return it as a $3\times3$ list of lists with entries rounded to 6 decimals. Return None if a pivot has absolute value below $10^{-12}$.`,
                language: "python",
                starter: t`def solve(A):
    # Return inverse rounded to 6 decimals, or None if singular
    pass
`,
                solution: t`def solve(A):
    n = 3
    M = [[float(A[i][j]) for j in range(n)] + [1.0 if i == j else 0.0 for j in range(n)] for i in range(n)]
    for col in range(n):
        piv = max(range(col, n), key=lambda r: abs(M[r][col]))
        if abs(M[piv][col]) < 1e-12:
            return None
        M[col], M[piv] = M[piv], M[col]
        pv = M[col][col]
        for c in range(2 * n):
            M[col][c] /= pv
        for r in range(n):
            if r != col and abs(M[r][col]) > 1e-12:
                factor = M[r][col]
                for c in range(2 * n):
                    M[r][c] -= factor * M[col][c]
    return [[round(M[i][j], 6) for j in range(n, 2 * n)] for i in range(n)]
`,
                hint: t`Augment with the identity, normalise each pivot row, and clear its column in every other row.`,
                checks: [
                    t`Uses partial pivoting and clears every pivot column above and below the diagonal.`,
                    t`Returns None for a singular matrix.`,
                    t`solve([[2,0,0],[0,4,0],[0,0,5]]) returns [[0.5, 0.0, 0.0], [0.0, 0.25, 0.0], [0.0, 0.0, 0.2]].`,
                ],
            },
            {
                title: "Coding lab: Determinant, cross trace and Gram trace",
                prompt: t`Implement solve(A, B) for two $2\times2$ matrices A and B. Return the tuple (round($\det(AB)$, 6), round($\operatorname{tr}(A^TB)$, 6), round($\operatorname{tr}(A^TA)$, 6)).`,
                language: "python",
                starter: t`def solve(A, B):
    # Return (det(AB), tr(A^T B), tr(A^T A)) rounded to 6 decimals
    pass
`,
                solution: t`def det2(M):
    return M[0][0] * M[1][1] - M[0][1] * M[1][0]

def mul2(X, Y):
    return [[X[i][0] * Y[0][j] + X[i][1] * Y[1][j] for j in range(2)] for i in range(2)]

def solve(A, B):
    det_ab = det2(mul2(A, B))
    tr_atb = sum(A[i][j] * B[i][j] for i in range(2) for j in range(2))
    tr_ata = sum(A[i][j] * A[i][j] for i in range(2) for j in range(2))
    return (round(det_ab, 6), round(tr_atb, 6), round(tr_ata, 6))
`,
                hint: t`Use $\operatorname{tr}(A^TB)=\sum_{i,j}A_{ij}B_{ij}$ and $\operatorname{tr}(A^TA)=\sum_{i,j}A_{ij}^2$; for the determinant either multiply first or use the product rule.`,
                checks: [
                    t`Returns a tuple of three rounded floats.`,
                    t`Computes the cross trace as an entrywise sum of products.`,
                    t`solve([[1,2],[3,4]], [[0,1],[1,0]]) returns (2.0, 5.0, 30.0).`,
                ],
            },
            {
                title: "Coding lab: Projection and residual shape analysis",
                prompt: t`Implement solve(batch, seq, d_model, d_ff) for a transformer projection block. An input tensor has shape (batch, seq, d_model); it is multiplied on the last axis by $W_1$ of shape (d_model, d_ff) and then by $W_2$ of shape (d_ff, d_model), with no biases. Return the tuple (hidden_shape, output_shape, num_parameters, residual_ok), where hidden_shape and output_shape are tuples of ints, num_parameters counts the entries of $W_1$ plus $W_2$, and residual_ok is True exactly when output_shape equals the input shape.`,
                language: "python",
                starter: t`def solve(batch, seq, d_model, d_ff):
    # Return (hidden_shape, output_shape, num_parameters, residual_ok)
    pass
`,
                solution: t`def solve(batch, seq, d_model, d_ff):
    hidden_shape = (batch, seq, d_ff)
    output_shape = (batch, seq, d_model)
    num_parameters = d_model * d_ff + d_ff * d_model
    residual_ok = output_shape == (batch, seq, d_model)
    return (hidden_shape, output_shape, num_parameters, residual_ok)
`,
                hint: t`Matrix multiplication acts on the last axis: (d_model) times (d_model, d_ff) gives d_ff, and the second layer returns d_model; count parameters by multiplying matrix dimensions.`,
                checks: [
                    t`Returns four entries with shapes as tuples of ints and residual_ok as a bool.`,
                    t`Counts parameters as $d_{\text{model}}d_{\text{ff}}+d_{\text{ff}}d_{\text{model}}$.`,
                    t`solve(2, 5, 4, 8) returns ((2, 5, 8), (2, 5, 4), 64, True).`,
                ],
            },
        ],
    },
};
