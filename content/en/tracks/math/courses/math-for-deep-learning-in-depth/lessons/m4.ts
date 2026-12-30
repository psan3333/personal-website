import { callout, definition, example, formula, homework, interactive, list, p, quiz, theorem } from "@/lib/course/blocks";
import type { Lesson, Module } from "@/lib/course/types";

const t = String.raw;

const lessons: Lesson[] = [
    {
        id: "L4.1",
        slug: "matrix-operations-and-algebra",
        title: "Matrix Operations, Transpose and Block Structure",
        description: "Matrix addition, scaling, multiplication, transpose, special matrices, partitioned matrices, powers and the trace.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Multiply conformable matrices by rows times columns and interpret products as compositions of linear maps.`,
            t`Use the transpose rules, block multiplication and special matrices in symbolic calculations.`,
            t`Prove and apply basic trace identities such as tr(AB) = tr(BA).`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`A matrix is a rectangular array of scalars, but its real meaning is a linear map once bases are fixed. Matrix multiplication is defined so that the product $AB$ represents the composition $x \mapsto A(Bx)$. Block notation packages many entries into smaller matrices and lets familiar algebra work at the block level whenever the block shapes match.`),
                    list([t`**Conformability comes first.** $A \in \mathbb{F}^{m \times n}$ and $B \in \mathbb{F}^{n \times p}$ multiply to $C = AB \in \mathbb{F}^{m \times p}$ with $c_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj}$.`, t`**Transpose reverses order.** $(AB)^T = B^T A^T$; this is the index identity $(AB)^T_{ij} = (AB)_{ji} = \sum_k B_{jk} A_{ki}$.`, t`**Trace is cyclic, not commutative.** For square matrices, $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ whenever both products exist, and $\operatorname{tr}$ is linear.`, t`**Block matrices multiply like scalars.** Partitioned products are computed block by block as long as inner block dimensions agree.`]),
                    callout("insight", "Central idea", t`**Conformability comes first.** $A \in \mathbb{F}^{m \times n}$ and $B \in \mathbb{F}^{n \times p}$ multiply to $C = AB \in \mathbb{F}^{m \times p}$ with $c_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj}$.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Matrix multiplication, transpose and trace", t`For $A \in \mathbb{F}^{m \times n}$ and $B \in \mathbb{F}^{n \times p}$, the product $AB \in \mathbb{F}^{m \times p}$ has entries $(AB)_{ij} = \sum_{k=1}^{n} A_{ik} B_{kj}$. The transpose $A^T \in \mathbb{F}^{n \times m}$ has $(A^T)_{ij} = A_{ji}$. For a square matrix $A \in \mathbb{F}^{n \times n}$, the trace is $\operatorname{tr}(A) = \sum_{i=1}^{n} A_{ii}$.`, t`(AB)_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj}, \qquad \operatorname{tr}(A) = \sum_{i=1}^{n} a_{ii}`),
                    theorem("Transpose and trace identities", t`Whenever the products below are defined, $(AB)^T = B^T A^T$, $(A+B)^T = A^T + B^T$ and $(cA)^T = cA^T$. For conformable products, $\operatorname{tr}(AB) = \operatorname{tr}(BA)$. If $A \in \mathbb{F}^{m \times n}$ and $B \in \mathbb{F}^{n \times m}$ then $AB$ and $BA$ are square and share the same nonzero eigenvalues, though they may differ in size.`, t`\operatorname{tr}(AB) = \sum_{i=1}^{m} \sum_{k=1}^{n} A_{ik} B_{ki} = \sum_{k=1}^{n} \sum_{i=1}^{m} B_{ki} A_{ik} = \operatorname{tr}(BA)`),
                    formula(t`\begin{pmatrix} a & b \\ c & d \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} ax + by \\ cx + dy \end{pmatrix}`, "Matrix-vector product as a linear combination of columns"),
                    formula(t`\left(\begin{pmatrix} A & B \\ C & D \end{pmatrix}\right)^T = \begin{pmatrix} A^T & C^T \\ B^T & D^T \end{pmatrix}`, "Transpose of a block matrix"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("Non-commutativity in 2 × 2 matrices", t`Let $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$. Compute $AB$, $BA$ and compare their traces and determinants.`, { steps: [t`$AB = \begin{pmatrix} 1\cdot 1 + 1\cdot 1 & 1\cdot 0 + 1\cdot 1 \\ 0\cdot 1 + 1\cdot 1 & 0\cdot 0 + 1\cdot 1 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$.`, t`$BA = \begin{pmatrix} 1\cdot 1 + 0\cdot 0 & 1\cdot 1 + 0\cdot 1 \\ 1\cdot 1 + 1\cdot 0 & 1\cdot 1 + 1\cdot 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$.`, t`Clearly $AB \ne BA$, so matrix multiplication is not commutative. Both products have trace $3$ and determinant $1$, consistent with $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ and $\det(AB) = \det(BA)$.`, t`Check the transpose rule: $(AB)^T = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} = B^T A^T$ since both matrices are symmetric here.`], result: t`$AB \ne BA$, while trace and determinant agree for the two products.` }),
                    interactive("matrix-transform", t`A 2×2 matrix records where the two standard basis vectors land. Adjust the entries to see how the columns determine the image of the whole plane; matrix multiplication corresponds to composing such transformations.`),
                    callout("warning", "Common pitfall", t`Writing $(AB)^T = A^T B^T$ is wrong in general: the order must reverse. Similarly, $AB = 0$ does not imply $A = 0$ or $B = 0$: for example $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} = 0$.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Product, transpose and trace", prompt: t`Let $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ and $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Compute $AB$, $BA$, $A^T B^T$ and $\operatorname{tr}(A^T B)$.`, criteria: [t`Show the row-column computation for each product.`, t`Use the definition of trace on the resulting matrix.`], hint: t`$B$ swaps the columns of a matrix on the left and swaps the rows on the right.`, solution: t`$AB = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$ and $BA = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$. Also $A^T B^T = \begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix} = (BA)^T$. Finally $A^T B = \begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}$, so $\operatorname{tr}(A^T B) = 3 + 2 = 5$.` }, { title: "Block multiplication", prompt: t`Write $A = \begin{pmatrix} I_2 & C \\ 0 & I_2 \end{pmatrix}$ with $C \in \mathbb{R}^{2 \times 2}$ and compute $A^2$ and $A^3$ as block matrices. What is $A^k$?`, criteria: [t`Multiply blocks in the same order as scalar entries.`, t`Verify the block dimensions in every product.`], hint: t`Use the rule for upper triangular block matrices: the diagonal blocks multiply and the upper-right block adds a cross term.`, solution: t`$A^2 = \begin{pmatrix} I_2 & 2C \\ 0 & I_2 \end{pmatrix}$ because the upper-right block is $I_2 C + C I_2 = 2C$. By induction $A^k = \begin{pmatrix} I_2 & kC \\ 0 & I_2 \end{pmatrix}$ for every integer $k \ge 1$, which mirrors the binomial expansion of $1 + \varepsilon$ when $\varepsilon^2 = 0$.` }], t`Practice`),
                    quiz(t`For conformable matrices $A$ and $B$, which identity always holds?`, [t`$(AB)^T = A^T B^T$`, t`$AB = BA$`, t`$(AB)^T = B^T A^T$`, t`$\operatorname{tr}(AB) = \operatorname{tr}(A)\operatorname{tr}(B)$`], 2, t`Transposition reverses the order of multiplication. The other statements fail for general matrices; trace of a product is cyclic rather than multiplicative.`),
                ],
            },
        ],
        takeaway: "Matrix algebra mirrors linear-map composition: dimensions must conform, transpose reverses products, traces are cyclic and block notation works when block shapes match.",
    },
    {
        id: "L4.2",
        slug: "gaussian-elimination-and-invertibility",
        title: "Linear Systems, Gaussian Elimination and Invertibility",
        description: "Row reduction, pivots and rank; solving linear systems, computing inverses with Gauss–Jordan elimination, and the invertible matrix theorem.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Solve a linear system using Gaussian elimination and read the solution set from reduced row echelon form.`,
            t`Compute the inverse of an invertible matrix with Gauss–Jordan elimination.`,
            t`Use rank and the invertible matrix theorem to decide existence and uniqueness of solutions.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`Elementary row operations replace a linear system by an equivalent one without changing its solution set. Eliminating below pivots produces row echelon form and reveals consistency and free variables; eliminating above pivots as well gives reduced row echelon form and, for a square matrix, the inverse.`),
                    list([t`**Elementary row operations:** swap two rows, add a scalar multiple of one row to another, or multiply a row by a nonzero scalar. Each is reversible and preserves the solution set.`, t`**Rank equals the number of pivots** in any row echelon form of $A$. A system $Ax = b$ is consistent iff the augmented matrix and $A$ have the same rank.`, t`**Square case:** $A \in \mathbb{F}^{n \times n}$ is invertible iff its reduced row echelon form is $I_n$ iff $\operatorname{rank} A = n$.`, t`**Gauss–Jordan computes an inverse:** row-reduce $[A \mid I_n]$ to $[I_n \mid A^{-1}]$; if the left side never reaches $I_n$, $A$ is singular.`]),
                    callout("insight", "Central idea", t`**Elementary row operations:** swap two rows, add a scalar multiple of one row to another, or multiply a row by a nonzero scalar. Each is reversible and preserves the solution set.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Row echelon form and rank", t`A matrix is in row echelon form when all zero rows lie at the bottom, each nonzero row has a leading pivot strictly to the right of the pivot above it, and entries below every pivot are zero. It is in reduced row echelon form when additionally every pivot equals $1$ and every pivot column has zeros elsewhere. The rank is the number of pivot rows.`, t`r = \operatorname{rank}(A) = \#\{\text{pivot positions of } A\}`),
                    theorem("Invertible matrix theorem (square case)", t`For $A \in \mathbb{F}^{n \times n}$, the following are equivalent: $A$ is invertible; $Ax = 0$ has only the trivial solution; the columns of $A$ are linearly independent; $\operatorname{rank} A = n$; $\operatorname{RREF}(A) = I_n$; every system $Ax = b$ has a unique solution; $\det A \ne 0$.`, t`A \in GL_n(\mathbb{F}) \iff \operatorname{rank}(A) = n \iff \det(A) \ne 0`),
                    formula(t`[A \mid I_n] \xrightarrow{\text{row operations}} [I_n \mid A^{-1}]`, "Gauss–Jordan inversion"),
                    formula(t`\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix} \quad (ad - bc \ne 0)`, "Inverse of a 2 × 2 matrix"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("Elimination for a 3 × 3 system", t`Solve $x + y + z = 6$, $2x + y - z = 1$, $x - y + 2z = 5$ by Gaussian elimination.`, { steps: [t`Write the augmented matrix $\left(\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & 1 & -1 & 1 \\ 1 & -1 & 2 & 5 \end{array}\right)$.`, t`$R_2 \leftarrow R_2 - 2R_1$ and $R_3 \leftarrow R_3 - R_1$ give $\left(\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & -1 & -3 & -11 \\ 0 & -2 & 1 & -1 \end{array}\right)$.`, t`$R_3 \leftarrow R_3 - 2R_2$ gives $\left(\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & -1 & -3 & -11 \\ 0 & 0 & 7 & 21 \end{array}\right)$, so $z = 3$.`, t`Back-substitute: $-y - 9 = -11 \Rightarrow y = 2$, then $x + 2 + 3 = 6 \Rightarrow x = 1$.`, t`Three pivots, so $\operatorname{rank} A = 3$ and the solution is unique. Check in the second equation: $2(1) + 2 - 3 = 1$.`], result: t`$(x, y, z) = (1, 2, 3)$.` }),
                    callout("warning", "Common pitfall", t`When reading rank, use only the coefficient matrix. If a row reduces to $(\,0\ \cdots\ 0 \mid c\,)$ with $c \ne 0$, the system is inconsistent regardless of how many pivots appear elsewhere. Also remember row swaps and row scaling change the determinant even though they preserve the solution set.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Free variables", prompt: t`Find all solutions of $x + 2y + z = 4$, $2x + 5y + 3z = 9$, $y + z = 1$ using row reduction. Identify the rank and the dimension of the solution set.`, criteria: [t`Produce a row echelon form of the augmented matrix.`, t`Express the general solution using a free parameter and state the rank.`], hint: t`After eliminating $x$ from the second row, compare the second and third rows.`, solution: t`Subtracting twice the first row from the second gives $y + z = 1$, matching the third row. The rank of the coefficient matrix is $2$, so there is one free variable. Let $y = t$; then $z = 1 - t$ and $x = 4 - 2t - (1 - t) = 3 - t$. The solution set is $\{(3 - t, t, 1 - t) : t \in \mathbb{R}\}$, an affine line.` }, { title: "Inverse by row reduction", prompt: t`Use Gauss–Jordan elimination on $[A \mid I_2]$ with $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ to find $A^{-1}$, then solve $Ax = (5, 3)^T$.`, criteria: [t`Show each row operation on the augmented matrix.`, t`Multiply $A^{-1}$ by the right-hand side and verify $Ax = b$.`], hint: t`Swap rows first or eliminate the entry $2$ using the second row.`, solution: t`$\left(\begin{array}{cc|cc} 2 & 1 & 1 & 0 \\ 1 & 1 & 0 & 1 \end{array}\right) \to \left(\begin{array}{cc|cc} 1 & 1 & 0 & 1 \\ 2 & 1 & 1 & 0 \end{array}\right) \to \left(\begin{array}{cc|cc} 1 & 1 & 0 & 1 \\ 0 & -1 & 1 & -2 \end{array}\right) \to \left(\begin{array}{cc|cc} 1 & 0 & 1 & -1 \\ 0 & 1 & -1 & 2 \end{array}\right)$. Thus $A^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$ and $x = A^{-1}(5,3)^T = (2, 1)^T$. Check: $2(2) + 1 = 5$ and $2 + 1 = 3$.` }], t`Practice`),
                    quiz(t`A matrix $A \in \mathbb{R}^{4 \times 4}$ has $\operatorname{rank}(A) = 3$. What can be said about $Ax = b$?`, [t`It has a unique solution for every b.`, t`It has no solution for every b.`, t`It has either no solution or infinitely many solutions, never exactly one.`, t`It always has infinitely many solutions.`], 2, t`Rank 3 < 4 means the columns are dependent, so if a solution exists there is a nonzero kernel direction and hence infinitely many solutions; some right-hand sides may also be unreachable.`),
                ],
            },
        ],
        takeaway: "Row reduction preserves solution sets and exposes rank and consistency; for square matrices, full rank, trivial kernel, reduced row echelon form I and nonvanishing determinant are all the same invertibility condition.",
    },
    {
        id: "L4.3",
        slug: "determinants-and-volume",
        title: "Determinants, Alternating Forms and Volume",
        description: "Determinants via multilinearity and alternating columns, the Leibniz formula, cofactor expansion, product rule and geometric meaning as oriented volume.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Define the determinant as the unique normalized alternating multilinear form on columns.`,
            t`Compute determinants with cofactor expansion, the Leibniz formula and row operations.`,
            t`Use det(AB) = det(A)det(B) and interpret |det A| as a volume scaling factor.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`The determinant measures how a linear map scales oriented volume. Its algebraic definition as an alternating multilinear function of the columns forces the Leibniz permutation formula and makes the product rule transparent: volumes multiply under composition.`),
                    list([t`**Multilinear and alternating.** The determinant is linear in each column separately and changes sign when two columns are swapped; in particular equal columns force determinant $0$.`, t`**Normalization.** $\det(I_n) = 1$ fixes the scale uniquely, which gives $\det(A) = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) \prod_{i=1}^{n} a_{i,\sigma(i)}$.`, t`**Cofactor expansion.** Expanding along row $i$ or column $j$ replaces an $n \times n$ determinant by $n$ smaller ones with checkerboard signs $(-1)^{i+j}$.`, t`**Geometry.** For a linear map with matrix $A$, every $n$-dimensional volume is multiplied by $|\det A|$, while the sign of $\det A$ records whether orientation is preserved or reversed.`]),
                    callout("insight", "Central idea", t`**Multilinear and alternating.** The determinant is linear in each column separately and changes sign when two columns are swapped; in particular equal columns force determinant $0$.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Determinant and cofactor", t`The determinant $\det : \mathbb{F}^{n \times n} \to \mathbb{F}$ is the unique function that is linear in each column, alternating (vanishes when two columns coincide), and normalized by $\det(I_n) = 1$. The $(i,j)$-cofactor of $A$ is $C_{ij} = (-1)^{i+j} \det(M_{ij})$, where $M_{ij}$ deletes row $i$ and column $j$.`, t`\det(A) = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) \prod_{i=1}^{n} a_{i,\sigma(i)} = \sum_{j=1}^{n} (-1)^{i+j} a_{ij} \det(M_{ij})`),
                    theorem("Properties of the determinant", t`For $A, B \in \mathbb{F}^{n \times n}$: $\det(AB) = \det(A)\det(B)$; $\det(A^T) = \det(A)$; swapping two rows or columns changes the sign; adding a multiple of one row to another leaves the determinant unchanged; multiplying one row by $c$ multiplies the determinant by $c$. If $A$ is triangular or diagonal, $\det(A)$ is the product of its diagonal entries. Hence $A$ is invertible iff $\det(A) \ne 0$, and $\det(A^{-1}) = 1/\det(A)$.`, t`\det(AB) = \det(A)\det(B), \qquad \det(A^T) = \det(A), \qquad \det(A^{-1}) = \frac{1}{\det(A)}`),
                    formula(t`\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc`, "2 × 2 determinant"),
                    formula(t`\det \begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix} = a_{11}C_{11} + a_{12}C_{12} + a_{13}C_{13}`, "Cofactor expansion along the first row"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("Cofactor expansion of a 3 × 3 determinant", t`Compute $\det(A)$ for $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$ and interpret the result geometrically.`, { steps: [t`Expand along the first row: $\det(A) = 2 \det\begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix} - 1 \det\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix} + 0$.`, t`The $2 \times 2$ minors are $3\cdot 2 - 1\cdot 1 = 5$ and $1\cdot 2 - 1\cdot 0 = 2$.`, t`Therefore $\det(A) = 2 \cdot 5 - 1 \cdot 2 = 8$.`, t`Since $\det(A) > 0$, $A$ preserves orientation and scales volumes by a factor of $8$: the parallelepiped spanned by the columns has volume $8$ times that of the unit cube.`], result: t`$\det(A) = 8$; orientation preserved, volume scaled by $8$.` }),
                    callout("warning", "Common pitfall", t`The determinant is not additive: $\det(A + B) \ne \det(A) + \det(B)$ in general. Also remember the factor $(-1)^{i+j}$ in cofactors, and note that an alternating form vanishes on equal columns because swapping them both preserves and negates the value.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Elimination and determinant", prompt: t`Compute $\det\begin{pmatrix} 1 & 2 & 3 \\ 2 & 5 & 7 \\ 1 & 1 & 2 \end{pmatrix}$ using row operations, tracking any sign changes.`, criteria: [t`Record each row operation and its effect on the determinant.`, t`Finish with a triangular matrix and multiply the diagonal.`], hint: t`Eliminate below the first pivot, then exchange rows if needed to expose the second pivot.`, solution: t`$R_2 \leftarrow R_2 - 2R_1$ gives $(0, 1, 1)$ and $R_3 \leftarrow R_3 - R_1$ gives $(0, -1, -1)$. Then $R_3 \leftarrow R_3 + R_2$ gives a zero row, so the determinant is $0$. Equivalently, column 3 equals column 1 plus column 2: $(3,7,2)^T = (1,2,1)^T + (2,5,1)^T$, so the columns are linearly dependent.` }, { title: "Product rule with inverses", prompt: t`Let $A, B \in \mathbb{R}^{4 \times 4}$ satisfy $\det(A) = 3$ and $\det(B) = -2$. Find $\det(AB)$, $\det(A^T B^{-1})$ and $\det(-2A)$.`, criteria: [t`Use multiplicativity, transpose invariance and scalar scaling.`, t`Remember that scaling every entry multiplies the determinant by $c^n$.`], hint: t`For an $n \times n$ matrix, $\det(cA) = c^n \det(A)$.`, solution: t`$\det(AB) = 3 \cdot (-2) = -6$. $\det(A^T B^{-1}) = \det(A)\det(B)^{-1} = 3 \cdot (-1/2) = -3/2$. $\det(-2A) = (-2)^4 \cdot 3 = 48$.` }], t`Practice`),
                    quiz(t`An invertible $3 \times 3$ matrix $A$ has $\det(A) = 4$. What is $\det(2A^{-1})$?`, [t`1/2`, t`2`, t`4`, t`8`], 1, t`det(2A⁻¹) = 2³ det(A⁻¹) = 8 · (1/4) = 2.`),
                ],
            },
        ],
        takeaway: "The determinant is the normalized alternating multilinear form on columns; it multiplies under composition, vanishes exactly on singular matrices, and measures oriented volume scaling.",
    },
    {
        id: "L4.4",
        slug: "lu-decomposition-and-matrix-functions",
        title: "LU Decomposition, Block Inversion and Matrix Functions",
        description: "LU and LDU factorizations with partial pivoting, matrix inverse identities, block inversion via the Schur complement, and the matrix exponential.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Compute an LU decomposition of a small matrix and use it to solve linear systems.`,
            t`Apply matrix inverse identities and the block inversion formula with Schur complements.`,
            t`Define the matrix exponential and compute it for diagonal and rotation-generator matrices.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`Gaussian elimination records its multipliers in a lower triangular matrix $L$, factorizing $A = LU$. This separates a matrix into triangular factors that are cheap to solve with and explains block inversion: eliminating one block leaves a Schur complement. Matrix functions extend power series such as $e^x$ to square matrices, and convergence is governed by eigenvalues and norms.`),
                    list([t`**LU factorization** writes $A = LU$ with $L$ unit lower triangular and $U$ upper triangular when no row exchanges are needed; with pivoting, $PA = LU$.`, t`**Solving with LU:** solve $Ly = b$ by forward substitution, then $Ux = y$ by back substitution; the factorization can be reused for many right-hand sides.`, t`**Block inversion:** when $A$ and its Schur complement $S = D - CA^{-1}B$ are invertible, the inverse of $\begin{pmatrix} A & B \\ C & D \end{pmatrix}$ is expressed blockwise using $A^{-1}$ and $S^{-1}$.`, t`**Matrix exponential:** $e^{A} = \sum_{k=0}^{\infty} A^k/k!$ always converges; it satisfies $e^{A+B} = e^A e^B$ when $AB = BA$, and $\frac{d}{dt}e^{tA} = A e^{tA}$.`]),
                    callout("insight", "Central idea", t`**LU factorization** writes $A = LU$ with $L$ unit lower triangular and $U$ upper triangular when no row exchanges are needed; with pivoting, $PA = LU$.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("LU decomposition and matrix exponential", t`An LU decomposition of $A \in \mathbb{F}^{n \times n}$ is a factorization $A = LU$ with $L$ lower triangular having ones on the diagonal and $U$ upper triangular. With partial pivoting one obtains $PA = LU$ for a permutation matrix $P$. The matrix exponential is the convergent series $e^{A} = \sum_{k=0}^{\infty} \frac{1}{k!} A^k$.`, t`A = LU, \qquad e^{A} = I + A + \frac{A^2}{2!} + \frac{A^3}{3!} + \cdots`),
                    theorem("Inverse identities and block inversion", t`If $A, B$ are invertible then $(AB)^{-1} = B^{-1}A^{-1}$ and $(A^T)^{-1} = (A^{-1})^T$. For a block matrix with $A$ and $S = D - CA^{-1}B$ invertible,`, t`\begin{pmatrix} A & B \\ C & D \end{pmatrix}^{-1} = \begin{pmatrix} A^{-1} + A^{-1}BS^{-1}CA^{-1} & -A^{-1}BS^{-1} \\ -S^{-1}CA^{-1} & S^{-1} \end{pmatrix}`),
                    formula(t`\begin{pmatrix} A & B \\ 0 & D \end{pmatrix}^{-1} = \begin{pmatrix} A^{-1} & -A^{-1}BD^{-1} \\ 0 & D^{-1} \end{pmatrix}`, "Block upper-triangular inverse"),
                    formula(t`e^{tA} = \sum_{k=0}^{\infty} \frac{t^k A^k}{k!}, \qquad \frac{d}{dt} e^{tA} = A e^{tA} = e^{tA} A`, "Matrix exponential as a flow"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("LU factorization of a 3 × 3 matrix", t`Find the LU decomposition of $A = \begin{pmatrix} 1 & 2 & 0 \\ 3 & 7 & 1 \\ 1 & 1 & 2 \end{pmatrix}$.`, { steps: [t`Eliminate below the first pivot $1$: $R_2 \leftarrow R_2 - 3R_1$ gives $(0, 1, 1)$ and $R_3 \leftarrow R_3 - R_1$ gives $(0, -1, 2)$. The multipliers are $l_{21} = 3$ and $l_{31} = 1$.`, t`Eliminate below the second pivot $1$: $R_3 \leftarrow R_3 + R_2$ gives $(0, 0, 3)$, with multiplier $l_{32} = -1$.`, t`Read off $L = \begin{pmatrix} 1 & 0 & 0 \\ 3 & 1 & 0 \\ 1 & -1 & 1 \end{pmatrix}$ and $U = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 3 \end{pmatrix}$.`, t`Check the first column of $LU$: $(1, 3, 1)^T$; the second: $2(1,3,1)^T + (0,1,-1)^T = (2,7,1)^T$; the third: $(0,1,-1)^T + (0,0,3)^T = (0,1,2)^T$.`], result: t`$A = LU$ with the lower and upper triangular factors displayed above.` }),
                    callout("warning", "Common pitfall", t`An LU formula without pivoting fails when a leading pivot vanishes. The matrix $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ is invertible but needs a row swap ($PA = LU$). Also $e^{A+B} = e^A e^B$ requires $AB = BA$; otherwise the order of exponentials matters.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Solve using LU", prompt: t`Using the LU factors from the worked example, solve $Ax = (1, 4, 2)^T$ by solving $Ly = b$ and then $Ux = y$.`, criteria: [t`Perform forward substitution on $Ly = b$.`, t`Perform back substitution on $Ux = y$ and verify the result.`], hint: t`$L$ is unit lower triangular, so $y_1 = b_1$; then solve downward and upward.`, solution: t`Forward substitution: $y_1 = 1$; $3y_1 + y_2 = 4 \Rightarrow y_2 = 1$; $y_1 - y_2 + y_3 = 2 \Rightarrow y_3 = 2$. Back substitution: $3x_3 = 2 \Rightarrow x_3 = 2/3$; $x_2 + x_3 = 1 \Rightarrow x_2 = 1/3$; $x_1 + 2x_2 = 1 \Rightarrow x_1 = 1/3$. So $x = (1/3, 1/3, 2/3)^T$.` }, { title: "Rotation generator exponential", prompt: t`Let $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$. Compute $J^2$ and use the series $e^{\theta J}$ to show that $e^{\theta J}$ is the rotation matrix by angle $\theta$.`, criteria: [t`Group even and odd powers of the series.`, t`Recognize the Taylor series of cosine and sine.`], hint: t`Compute $J^2 = -I_2$, hence $J^{2k} = (-1)^k I_2$ and $J^{2k+1} = (-1)^k J$.`, solution: t`$J^2 = -I_2$, so $e^{\theta J} = \sum_{k=0}^{\infty} \frac{(\theta J)^{2k}}{(2k)!} + \sum_{k=0}^{\infty} \frac{(\theta J)^{2k+1}}{(2k+1)!} = \left(\sum_{k=0}^{\infty} \frac{(-1)^k \theta^{2k}}{(2k)!}\right) I_2 + \left(\sum_{k=0}^{\infty} \frac{(-1)^k \theta^{2k+1}}{(2k+1)!}\right) J = \cos\theta\, I_2 + \sin\theta\, J = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$.` }], t`Practice`),
                    quiz(t`Which condition guarantees $e^{A+B} = e^A e^B$ for square matrices $A$ and $B$?`, [t`A and B are individually invertible.`, t`AB = BA.`, t`A and B have the same trace.`, t`A + B is nilpotent.`], 1, t`The exponential series can be reordered safely when A and B commute; without commutativity there are cross terms such as [A, B].`),
                ],
            },
        ],
        takeaway: "LU records elimination in reusable triangular factors; inverse identities and Schur-complement block inversion organize matrix algebra; matrix exponentials extend power series to operators and generate continuous transformations.",
    },
    {
        id: "L4.5",
        slug: "matrix-equations-kronecker-vectorization",
        title: "Matrix Equations, Kronecker Products and Vectorization",
        description: "Vectorization, Kronecker products, Sylvester and Lyapunov equations, and coordinate/affine transformations as matrix algebra.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Vectorize a matrix equation AXB = C into a single linear system using Kronecker products.`,
            t`Compute Kronecker products and apply vec(AXB) = (B^T ⊗ A) vec(X).`,
            t`Represent affine and change-of-coordinate transformations with block matrices and verify conjugation formulas.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`Linear equations whose unknowns are matrices can be converted into ordinary linear systems by stacking columns. The Kronecker product encodes the coefficients, so existence and uniqueness reduce to invertibility of a larger matrix. The same block-matrix calculus describes affine maps and changes of coordinates, which appear constantly in neural architectures and geometric transformations.`),
                    list([t`**Vectorization stacks columns:** for $X \in \mathbb{F}^{m \times n}$, $\operatorname{vec}(X) \in \mathbb{F}^{mn}$ concatenates its columns.`, t`**Kronecker product:** $(A \otimes B)$ replaces each entry $a_{ij}$ of $A$ by the block $a_{ij} B$; it is associative and bilinear, with $(A \otimes B)(C \otimes D) = (AC) \otimes (BD)$ when dimensions conform.`, t`**Vectorization identity:** $\operatorname{vec}(AXB) = (B^T \otimes A)\operatorname{vec}(X)$. Hence the Sylvester equation $AX + XB = C$ becomes $(I_p \otimes A + B^T \otimes I_n)\operatorname{vec}(X) = \operatorname{vec}(C)$ for $X \in \mathbb{F}^{n \times p}$.`, t`**Affine maps become linear in homogeneous coordinates:** $x \mapsto Ax + b$ is multiplication by $\begin{pmatrix} A & b \\ 0 & 1 \end{pmatrix}$ on $\begin{pmatrix} x \\ 1 \end{pmatrix}$, and composition of affine maps corresponds to multiplication of these block matrices.`]),
                    callout("insight", "Central idea", t`**Vectorization stacks columns:** for $X \in \mathbb{F}^{m \times n}$, $\operatorname{vec}(X) \in \mathbb{F}^{mn}$ concatenates its columns.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Kronecker product and vectorization", t`For $A \in \mathbb{F}^{m \times n}$ and $B \in \mathbb{F}^{p \times q}$, $A \otimes B \in \mathbb{F}^{mp \times nq}$ is the block matrix whose $(i,j)$ block is $A_{ij} B$. For $X \in \mathbb{F}^{n \times p}$, $\operatorname{vec}(X) \in \mathbb{F}^{np}$ stacks the columns of $X$ into one column vector.`, t`A \otimes B = \begin{pmatrix} a_{11}B & \cdots & a_{1n}B \\ \vdots & \ddots & \vdots \\ a_{m1}B & \cdots & a_{mn}B \end{pmatrix}, \qquad \operatorname{vec}(AXB) = (B^T \otimes A)\operatorname{vec}(X)`),
                    theorem("Sylvester equation as a linear system", t`Let $A \in \mathbb{F}^{n \times n}$, $B \in \mathbb{F}^{p \times p}$ and $C \in \mathbb{F}^{n \times p}$. The matrix equation $AX + XB = C$ for $X \in \mathbb{F}^{n \times p}$ is equivalent to the vector equation $(I_p \otimes A + B^T \otimes I_n)\operatorname{vec}(X) = \operatorname{vec}(C)$. It has a unique solution for every $C$ iff $\sigma(A) \cap (-\sigma(B)) = \varnothing$, i.e. $\lambda_i(A) + \mu_j(B) \ne 0$ for all eigenvalues.`, t`(I_p \otimes A + B^T \otimes I_n)\operatorname{vec}(X) = \operatorname{vec}(C)`),
                    formula(t`\begin{pmatrix} A & b \\ 0 & 1 \end{pmatrix} \begin{pmatrix} x \\ 1 \end{pmatrix} = \begin{pmatrix} Ax + b \\ 1 \end{pmatrix}`, "Homogeneous coordinates for an affine map"),
                    formula(t`[T]_B = P^{-1} A P, \qquad P = \bigl[\,[b_1]_{\text{std}} \ \cdots \ [b_n]_{\text{std}}\,\bigr]`, "Change of basis for a linear operator"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("Vectorizing left multiplication", t`Let $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ and $X = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. Verify $\operatorname{vec}(AX) = (I_2 \otimes A)\operatorname{vec}(X)$.`, { steps: [t`Compute $AX = \begin{pmatrix} 1\cdot 1 + 2\cdot 3 & 1\cdot 2 + 2\cdot 4 \\ 3 & 4 \end{pmatrix} = \begin{pmatrix} 7 & 10 \\ 3 & 4 \end{pmatrix}$.`, t`Stacking columns gives $\operatorname{vec}(AX) = (7, 3, 10, 4)^T$ and $\operatorname{vec}(X) = (1, 3, 2, 4)^T$.`, t`$I_2 \otimes A = \begin{pmatrix} A & 0 \\ 0 & A \end{pmatrix} = \begin{pmatrix} 1 & 2 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 1 \end{pmatrix}$ (here $B = I_2$ so the transpose is immaterial).`, t`Multiplying by $(1,3,2,4)^T$ gives $(1 + 6,\ 3,\ 2 + 8,\ 4)^T = (7, 3, 10, 4)^T$, matching $\operatorname{vec}(AX)$.`], result: t`Both sides equal $(7, 3, 10, 4)^T$.` }),
                    callout("warning", "Common pitfall", t`The vectorization identity depends on column-stacking and on the order of the Kronecker factors: $(B^T \otimes A)$ places $B^T$ on the outside, not $A$. A common error is mixing row-major vec with the column-major formula; choose one convention and keep it consistent.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Kronecker product computation", prompt: t`Compute $A \otimes B$ for $A = \begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, and identify the pattern.`, criteria: [t`Write the 4 × 4 block matrix explicitly.`, t`Explain why the result is expected for a Kronecker product with the identity.`], hint: t`Each entry of A is multiplied by I₂.`, solution: t`$A \otimes I_2 = \begin{pmatrix} 1 & 0 & 2 & 0 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -1 \end{pmatrix}$. It is a block-scaled copy of $A$: each scalar entry $a_{ij}$ is replaced by the $2 \times 2$ block $a_{ij} I_2$.` }, { title: "Affine composition", prompt: t`Let $F(x) = R_\theta x + t$ where $R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$ and $t = (1, 2)^T$. Write the homogeneous matrix of $F$ and of $F^2$, and derive the translation part of $F^2$.`, criteria: [t`Construct the 3 × 3 homogeneous matrix.`, t`Multiply the block matrices and extract the translation component.`], hint: t`For $\begin{pmatrix} R & t \\ 0 & 1 \end{pmatrix}^2$, the upper-right block is $Rt + t$.`, solution: t`$F$ corresponds to $\begin{pmatrix} R_\theta & t \\ 0 & 1 \end{pmatrix}$. Its square is $\begin{pmatrix} R_\theta^2 & R_\theta t + t \\ 0 & 1 \end{pmatrix}$, so $F^2(x) = R_{2\theta} x + (R_\theta t + t)$. For $t = (1,2)^T$, the translation of $F^2$ is $(\cos\theta - 2\sin\theta + 1,\ \sin\theta + 2\cos\theta + 2)^T$.` }], t`Practice`),
                    quiz(t`If $X$ is $n \times p$ and $A$ is $m \times n$, which matrix has the right shape to multiply $\operatorname{vec}(X)$ and produce $\operatorname{vec}(AX)$?`, [t`A \otimes I_p`, t`I_p \otimes A`, t`A^T \otimes I_p`, t`X \otimes A`], 1, t`With column-stacking, vec(AX) = (I_p ⊗ A) vec(X); the size of I_p ⊗ A is mp × np matching the vectorized spaces.`),
                ],
            },
        ],
        takeaway: "Vectorization and Kronecker products turn matrix equations into standard linear systems, while homogeneous block matrices linearize affine maps and coordinate changes.",
    },
    {
        id: "C4",
        slug: "checkpoint-m4",
        title: "Checkpoint: Matrices, Linear Systems & Matrix Algebra",
        description: "Mixed review of matrix algebra, elimination, determinants, LU and block inversion, matrix equations and shape analysis for linear layers.",
        durationMinutes: 60,
        level: "intermediate",
        kind: "checkpoint",
        objectives: [
            t`Carry out Gaussian elimination, LU factorization, inverse and determinant computations accurately by hand.`,
            t`Prove rank, trace and determinant identities from definitions and matrix algebra.`,
            t`Analyze matrix algebra and input/output shapes in a symbolic transformer projection or residual block.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Diagnostic scope",
                blocks: [
                    p(t`This checkpoint consolidates the computational core of linear algebra. It mixes hand calculation with identities and finishes with a symbolic architecture analysis, so gaps in elimination, determinant rules or block multiplication show up before inner products and spectral theory.`),
                    list([t`**Core checklist:** conformable products and transpose rules; row reduction and rank; determinant via cofactors/elimination; LU solving; block inverse; vectorization identity.`, t`**Verification habit:** check every inverse by multiplying back, check every determinant by an independent row operation, and check shapes before multiplying.`, t`**Applied view:** a linear layer without bias is a matrix; with bias it is affine. Composition, residual connections and low-rank factorizations are all matrix algebra statements.`]),
                    callout("insight", "Checkpoint focus", t`**Core checklist:** conformable products and transpose rules; row reduction and rank; determinant via cofactors/elimination; LU solving; block inverse; vectorization identity.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    formula(t`\operatorname{rank}(A) + \dim \ker(A) = n \quad (A \in \mathbb{F}^{m \times n})`, "Rank–nullity for matrices"),
                    formula(t`\det(AB) = \det(A)\det(B), \qquad \operatorname{tr}(AB) = \operatorname{tr}(BA)`, "Product identities"),
                ],
            },
            {
                id: "worked",
                title: "Worked problem",
                blocks: [
                    example("Determinant, inverse and trace together", t`Let $A = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & -1 \\ 2 & 0 \end{pmatrix}$. Compute $\det(A)$, $A^{-1}$, $\operatorname{tr}(A^{-1}B)$ and $\det(AB)$.`, { steps: [t`$\det(A) = 2\cdot 3 - 1\cdot 1 = 5$, so $A^{-1} = \frac{1}{5}\begin{pmatrix} 3 & -1 \\ -1 & 2 \end{pmatrix}$.`, t`Compute $A^{-1}B = \frac{1}{5}\begin{pmatrix} 3 & -1 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 2 & 0 \end{pmatrix} = \frac{1}{5}\begin{pmatrix} 1 & -3 \\ 3 & 1 \end{pmatrix}$.`, t`Trace: $\operatorname{tr}(A^{-1}B) = \frac{1}{5}(1 + 1) = \frac{2}{5}$.`, t`Determinants: $\det(A) = 5$, $\det(B) = 1\cdot 0 - (-1)\cdot 2 = 2$, hence $\det(AB) = 10$.`], result: t`$\det(A) = 5$, $\operatorname{tr}(A^{-1}B) = 2/5$, $\det(AB) = 10$.` }),
                    callout("warning", "Common pitfall", t`Do not conflate $\operatorname{tr}(A^{-1}B)$ with $\operatorname{tr}(AB^{-1})$, and do not distribute inverses across sums: $(A+B)^{-1} \ne A^{-1} + B^{-1}$ in general. Always verify dimension compatibility for block products.`),
                ],
            },
            {
                id: "practice",
                title: "Checkpoint practice",
                blocks: [
                    homework([{ title: "Proof: trace of a projection-like identity", prompt: t`For $A \in \mathbb{R}^{m \times n}$ and $B \in \mathbb{R}^{n \times m}$, prove that $\operatorname{tr}(AB) = \operatorname{tr}(BA)$. Deduce that $\operatorname{tr}(A^T A) = \sum_{i,j} A_{ij}^2 \ge 0$, with equality iff $A = 0$.`, criteria: [t`Write the trace as a double sum and exchange the order of summation.`, t`Apply the identity to $A^T A$ and identify the diagonal entries.`], hint: t`$(A^T A)_{jj} = \sum_i (A^T)_{ji} A_{ij} = \sum_i A_{ij}^2$.`, solution: t`$\operatorname{tr}(AB) = \sum_{i=1}^{m} (AB)_{ii} = \sum_{i=1}^{m}\sum_{k=1}^{n} A_{ik} B_{ki} = \sum_{k=1}^{n}\sum_{i=1}^{m} B_{ki} A_{ik} = \sum_{k=1}^{n} (BA)_{kk} = \operatorname{tr}(BA)$. With $B = A^T$, $(A^T A)_{jj} = \sum_{i=1}^{m} A_{ij}^2$, so $\operatorname{tr}(A^T A) = \sum_{i,j} A_{ij}^2 \ge 0$, and the sum of squares vanishes iff every entry is zero.` }, { title: "LU and determinant computation", prompt: t`Find the LU decomposition of $A = \begin{pmatrix} 2 & 1 & 1 \\ 4 & 3 & 3 \\ 2 & 1 & 3 \end{pmatrix}$, then compute $\det(A)$ from the factors.`, criteria: [t`Record the multipliers explicitly.`, t`Use the product of the diagonal entries of U for the determinant.`], hint: t`Eliminate below pivot 2 in column 1, then below the new pivot in column 2, then below the last pivot.`, solution: t`Multipliers: $l_{21} = 2$, $l_{31} = 1$ give rows $(0, 1, 1)$ and $(0, 0, 2)$ after elimination. The second pivot is $1$ with $l_{32} = 0$. Thus $L = \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}$ and $U = \begin{pmatrix} 2 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \end{pmatrix}$. Since $L$ is unit lower triangular, $\det(A) = 1 \cdot (2 \cdot 1 \cdot 2) = 4$.` }, { title: "Applied: residual block algebra", prompt: t`A residual block computes $y = x + W_2\,\sigma(W_1 x + b_1) + b_2$, with $x \in \mathbb{R}^d$, $W_1 \in \mathbb{R}^{h \times d}$, $W_2 \in \mathbb{R}^{d \times h}$. Assume $\sigma$ is applied entrywise and differentiable along a small perturbation $\delta x$. Express the first-order change $\delta y$ as a matrix times $\delta x$, state the shape of the resulting Jacobian, and identify which term makes the block "residual".`, criteria: [t`Track shapes through every multiplication and nonlinearity.`, t`Write the linearization using a diagonal Jacobian of σ and the matrix product chain.`], hint: t`$\delta y = \delta x + W_2 D \delta(W_1 x + b_1)$ where $D = \operatorname{diag}(\sigma'(a_1), \dots, \sigma'(a_h))$ evaluated at $a_1 = W_1 x + b_1$.`, solution: t`With $a_1 = W_1 x + b_1 \in \mathbb{R}^h$, $D = \operatorname{diag}(\sigma'(a_{1,1}),\dots,\sigma'(a_{1,h})) \in \mathbb{R}^{h \times h}$, we get $\delta(W_1 x) = W_1 \delta x$ and $\delta(\sigma(a_1)) = D W_1 \delta x$. Therefore $\delta y = (I_d + W_2 D W_1)\delta x$, a $d \times d$ Jacobian. The term $I_d$ is the identity path $x \mapsto x$ that makes the block residual; without it the Jacobian would be $W_2 D W_1$, which has rank at most $h$ and can be zero.` }], t`Mixed practice set`),
                    quiz(t`If $A \in \mathbb{R}^{3 \times 3}$ has rank $2$, which statement is true?`, [t`A is invertible.`, t`det(A) = 0 and the columns of A are linearly dependent.`, t`A has exactly one nonzero column.`, t`The system Ax = b has a unique solution for every b.`], 1, t`Rank 2 < 3 means the columns are dependent and the determinant is zero; some right-hand sides are inconsistent and consistent ones have infinitely many solutions.`),
                ],
            },
        ],
        takeaway: "You can now perform and verify matrix computations, use elimination and LU as structural tools, prove basic rank/trace/determinant identities, and express affine blocks and shape logic in matrix algebra.",
    },
];

export const m4Module: Module = {
    id: "M4",
    layer: 3,
    title: "Matrices, Linear Systems & Matrix Algebra",
    subtitle: "Turn linear maps into fluent matrix computation: multiply, eliminate, factor, invert and read determinants as volume.",
    description: "Matrix operations and block structure, Gaussian elimination and the invertible matrix theorem, determinants as alternating multilinear forms, LU and block inversion, matrix exponentials, vectorization, Kronecker products and affine transformations.",
    published: true,
    lessons,
};
