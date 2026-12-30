import { callout, definition, example, formula, homework, interactive, list, p, quiz, theorem } from "@/lib/course/blocks";
import type { Lesson, Module } from "@/lib/course/types";

const t = String.raw;

const lessons: Lesson[] = [
    {
        id: "L5.1",
        slug: "inner-products-and-cauchy-schwarz",
        title: "Inner Products, Cauchy–Schwarz and Angles",
        description: "Real and complex inner products, the Cauchy–Schwarz inequality, geometric angles, orthogonality and a first look at Hilbert spaces.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Verify the inner-product axioms for real and complex examples.`,
            t`Prove and apply the Cauchy–Schwarz inequality to norm and angle estimates.`,
            t`Compute angles, orthogonality and complex Hermitian inner products explicitly.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`An inner product adds geometry to a vector space: it measures lengths through $\langle v, v\rangle$ and angles through $\langle u, v\rangle$. The Cauchy–Schwarz inequality is the engine behind nearly all of this geometry — it bounds the inner product by the product of norms and makes the cosine of an angle well defined.`),
                    list([t`**Real inner product:** symmetric, bilinear, and positive definite: $\langle v,v\rangle \ge 0$ with equality only for $v = 0$.`, t`**Complex Hermitian inner product:** conjugate-symmetric and linear in the second argument, with $\langle \alpha u, v\rangle = \bar{\alpha}\langle u, v\rangle$; the standard example is $\langle z, w\rangle = z^* w = \sum_i \bar{z}_i w_i$.`, t`**Cauchy–Schwarz:** $|\langle u,v\rangle| \le \|u\|\,\|v\|$, with equality iff $u$ and $v$ are linearly dependent. It implies the triangle inequality for $\|v\| = \sqrt{\langle v,v\rangle}$.`, t`**Hilbert-space preview:** an inner product space that is complete in the induced norm is a Hilbert space; every finite-dimensional inner product space is complete, while infinite-dimensional examples include $L^2([0,1])$ with $\langle f,g\rangle = \int_0^1 f(t)\overline{g(t)}\,dt$.`]),
                    callout("insight", "Central idea", t`**Real inner product:** symmetric, bilinear, and positive definite: $\langle v,v\rangle \ge 0$ with equality only for $v = 0$.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Inner product and induced norm", t`A real inner product on $V$ assigns to $u,v \in V$ a real number $\langle u,v\rangle$ that is symmetric, bilinear, and positive definite. On a complex vector space, $\langle \cdot,\cdot\rangle$ is linear in the second argument, conjugate-linear in the first, and satisfies $\langle u,v\rangle = \overline{\langle v,u\rangle}$ with $\langle v,v\rangle > 0$ for $v \ne 0$. The induced norm is $\|v\| = \sqrt{\langle v,v\rangle}$.`, t`\langle u, v \rangle = \overline{\langle v, u \rangle}, \qquad \|v\| = \sqrt{\langle v, v \rangle}`),
                    theorem("Cauchy–Schwarz inequality", t`For all vectors $u,v$ in an inner product space, $|\langle u,v\rangle| \le \|u\|\,\|v\|$. If $v \ne 0$, equality holds iff $u$ is a scalar multiple of $v$. For nonzero real vectors in $\mathbb{R}^n$, the angle $\theta \in [0,\pi]$ between them is well defined by $\cos\theta = \langle u,v\rangle / (\|u\|\|v\|)$.`, t`|\langle u, v \rangle| \le \|u\| \, \|v\|, \qquad \cos\theta = \frac{\langle u, v \rangle}{\|u\|\,\|v\|}`),
                    formula(t`\|u + v\|^2 = \|u\|^2 + 2\langle u,v\rangle + \|v\|^2`, "Expansion of the squared norm"),
                    formula(t`u \perp v \iff \langle u, v \rangle = 0 \implies \|u + v\|^2 = \|u\|^2 + \|v\|^2`, "Pythagorean theorem"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("Angles in R³ and orthogonality in C²", t`(a) Find the angle between $u = (1,1,0)$ and $v = (1,0,1)$ in $\mathbb{R}^3$. (b) With the standard Hermitian inner product $\langle z,w\rangle = z^* w$ on $\mathbb{C}^2$, show that $z = (1, i)$ and $w = (i, 1)$ are orthogonal.`, { steps: [t`(a) $\langle u,v\rangle = 1\cdot 1 + 1\cdot 0 + 0\cdot 1 = 1$, while $\|u\| = \sqrt{2}$ and $\|v\| = \sqrt{2}$.`, t`Hence $\cos\theta = 1/(\sqrt{2}\sqrt{2}) = 1/2$, so $\theta = \pi/3 = 60^\circ$.`, t`(b) Compute $z^* w = \bar{1}\cdot i + \bar{i}\cdot 1 = i + (-i) = 0$, so $z \perp w$.`, t`Check norms: $\|z\|^2 = |1|^2 + |i|^2 = 2$ and $\|w\|^2 = |i|^2 + |1|^2 = 2$. Since both are nonzero, the orthogonality is genuine.`], result: t`(a) $\theta = 60^\circ$; (b) $\langle z,w\rangle = 0$, so $z$ and $w$ are orthogonal.` }),
                    interactive("vector-playground", t`Drag the tips of a and b to watch the dot product, angle and projection onto b change. The vectors become orthogonal exactly when a·b = 0, and collinear when the determinant vanishes.`),
                    callout("warning", "Common pitfall", t`For complex spaces, $\langle u,v\rangle$ is not symmetric: $\langle v,u\rangle = \overline{\langle u,v\rangle}$, so order matters. Also $\langle u,v\rangle = 0$ requires testing the Hermitian inner product, not the bilinear dot product of real and imaginary parts separately.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Proof: Cauchy–Schwarz for real spaces", prompt: t`Prove that $|\langle u,v\rangle| \le \|u\|\,\|v\|$ in a real inner product space by minimizing the quadratic $q(t) = \|u - t v\|^2$ over $t \in \mathbb{R}$.`, criteria: [t`Expand $q(t)$ and identify it as a quadratic in $t$.`, t`Use nonnegativity of $q$ (discriminant or completing the square) to deduce the inequality.`], hint: t`If $v = 0$ both sides are zero. Otherwise $q(t) = \|u\|^2 - 2t\langle u,v\rangle + t^2\|v\|^2 \ge 0$ for all $t$.`, solution: t`For $v = 0$ the claim is immediate. Otherwise set $t = \langle u,v\rangle / \|v\|^2$ (the vertex of the quadratic). Then $q(t) = \|u\|^2 - \langle u,v\rangle^2/\|v\|^2 \ge 0$, hence $\langle u,v\rangle^2 \le \|u\|^2\|v\|^2$. Taking square roots gives $|\langle u,v\rangle| \le \|u\|\|v\|$. Equality forces $q(t) = 0$, so $u = tv$ is a multiple of $v$.` }, { title: "Angle and orthogonality", prompt: t`In $\mathbb{R}^3$, find all $\lambda \in \mathbb{R}$ such that $u = (1,2,\lambda)$ and $v = (1,-1,1)$ are orthogonal. For $\lambda = 0$, compute $\cos\theta$ where $\theta$ is the angle between $u$ and $v$.`, criteria: [t`Set the dot product equal to zero and solve for λ.`, t`Use the standard inner product and norms for the cosine.`], hint: t`$\langle u,v\rangle = 1 - 2 + \lambda$.`, solution: t`$\langle u,v\rangle = 1\cdot 1 + 2\cdot(-1) + \lambda\cdot 1 = \lambda - 1$, so the vectors are orthogonal iff $\lambda = 1$. For $\lambda = 0$, $u = (1,2,0)$ and $v = (1,-1,1)$: $\langle u,v\rangle = 1 - 2 + 0 = -1$, $\|u\| = \sqrt{5}$, $\|v\| = \sqrt{3}$, so $\cos\theta = -1/\sqrt{15}$.` }], t`Practice`),
                    quiz(t`In an inner product space, what does equality in Cauchy–Schwarz $|\langle u,v\rangle| = \|u\|\|v\|$ imply for nonzero $u,v$?`, [t`u and v are orthogonal.`, t`u and v are linearly dependent.`, t`The space must be one-dimensional.`, t`u = v.`], 1, t`Equality occurs exactly when one vector is a scalar multiple of the other (for complex spaces, a complex scalar multiple with the appropriate phase); orthogonality gives the opposite extreme, inner product zero.`),
                ],
            },
        ],
        takeaway: "Inner products supply length and angle; Cauchy–Schwarz bounds the pairing and yields the triangle inequality, with equality precisely in the collinear case.",
    },
    {
        id: "L5.2",
        slug: "norms-unit-balls-and-equivalence",
        title: "Norms, Unit Balls and Equivalence in Finite Dimensions",
        description: "General norms, ℓ1/ℓ2/ℓp/ℓ∞ norms, distances, unit balls, dual norms and the equivalence of all norms on finite-dimensional spaces.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Verify the norm axioms and compute ℓ1, ℓ2 and ℓ∞ norms and distances.`,
            t`Describe unit balls of ℓp norms in the plane and compute dual norms.`,
            t`Prove norm equivalence inequalities with explicit constants in finite dimensions.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`A norm measures the size of a vector without requiring an angle. Different norms assign different shapes to the unit ball, yet in finite dimensions all of them are equivalent: they differ only by constant factors and induce the same topology and convergence. For a linear functional, the dual norm measures its largest value on the unit ball.`),
                    list([t`**Norm axioms:** positive definiteness $\|v\| \ge 0$ with equality iff $v = 0$; absolute homogeneity $\|\alpha v\| = |\alpha|\|v\|$; triangle inequality $\|u+v\| \le \|u\| + \|v\|$.`, t`**The ℓp family:** $\|x\|_p = \left(\sum_{i=1}^n |x_i|^p\right)^{1/p}$ for $1 \le p < \infty$, with the limits $\|x\|_1 = \sum_i |x_i|$ and $\|x\|_\infty = \max_i |x_i|$.`, t`**Dual norm:** for a linear functional $f$ on $(V,\|\cdot\|)$, $\|f\|_* = \sup_{\|x\| \le 1} |f(x)|$. The dual of $\|\cdot\|_p$ is $\|\cdot\|_q$ with $1/p + 1/q = 1$; in particular $\ell_1$ and $\ell_\infty$ are dual, while $\ell_2$ is self-dual.`, t`**Equivalence in finite dimensions:** any two norms $\|\cdot\|_a, \|\cdot\|_b$ on $\mathbb{R}^n$ satisfy $c\|x\|_a \le \|x\|_b \le C\|x\|_a$ for constants $0 < c \le C$ depending only on the dimension.`]),
                    callout("insight", "Central idea", t`**Norm axioms:** positive definiteness $\|v\| \ge 0$ with equality iff $v = 0$; absolute homogeneity $\|\alpha v\| = |\alpha|\|v\|$; triangle inequality $\|u+v\| \le \|u\| + \|v\|$.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Norm, distance and dual norm", t`A norm on a real or complex vector space $V$ is a function $\|\cdot\| : V \to [0,\infty)$ satisfying positive definiteness, absolute homogeneity and the triangle inequality. It induces the distance $d(u,v) = \|u - v\|$. The dual norm of a linear functional $f \in V^*$ is $\|f\|_* = \sup_{\|x\| \le 1} |f(x)|$.`, t`\|u + v\| \le \|u\| + \|v\|, \qquad \|\alpha v\| = |\alpha|\,\|v\|, \qquad \|f\|_* = \sup_{\|x\| \le 1} |f(x)|`),
                    theorem("Norm equivalence and dual of ℓp", t`On $\mathbb{R}^n$, for every $x$, $\|x\|_\infty \le \|x\|_2 \le \|x\|_1 \le \sqrt{n}\,\|x\|_2 \le n\,\|x\|_\infty$. More generally, any two norms on a finite-dimensional space are equivalent. For $f(x) = a^T x$ on $(\mathbb{R}^n, \|\cdot\|_p)$ with $1/p + 1/q = 1$, the dual norm equals $\|a\|_q$.`, t`\|x\|_\infty \le \|x\|_2 \le \|x\|_1 \le \sqrt{n}\,\|x\|_2 \le n\,\|x\|_\infty`),
                    formula(t`\|x\|_1 = \sum_{i=1}^{n} |x_i|, \qquad \|x\|_2 = \sqrt{\sum_{i=1}^{n} |x_i|^2}, \qquad \|x\|_\infty = \max_{1 \le i \le n} |x_i|`, "Three standard norms on Rⁿ"),
                    formula(t`\|a\|_* = \|a\|_q \quad \text{for } f(x) = a^T x \text{ on } (\mathbb{R}^n, \|\cdot\|_p), \quad \frac{1}{p} + \frac{1}{q} = 1`, "Dual norm of an ℓp norm"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("Norm values and unit-ball geometry", t`For $x = (3, -4) \in \mathbb{R}^2$, compute $\|x\|_1$, $\|x\|_2$, $\|x\|_\infty$ and check the equivalence chain. Describe the unit balls of $\|\cdot\|_1$ and $\|\cdot\|_\infty$.`, { steps: [t`$\|x\|_1 = |3| + |-4| = 7$, $\|x\|_2 = \sqrt{9 + 16} = 5$, $\|x\|_\infty = \max(3,4) = 4$.`, t`Chain check: $4 \le 5 \le 7 \le \sqrt{2}\cdot 5 \approx 7.07 \le 2 \cdot 4 = 8$. Consistent.`, t`The $\ell_1$ unit ball is $\{(x_1,x_2) : |x_1| + |x_2| \le 1\}$, a diamond with vertices $(\pm 1, 0)$ and $(0, \pm 1)$.`, t`The $\ell_\infty$ unit ball is $\{(x_1,x_2) : \max(|x_1|,|x_2|) \le 1\} = [-1,1]^2$, an axis-aligned square; the $\ell_2$ ball is the Euclidean disk.`], result: t`$\|x\|_1 = 7$, $\|x\|_2 = 5$, $\|x\|_\infty = 4$; unit balls are a diamond, disk and square respectively.` }),
                    callout("warning", "Common pitfall", t`For $0 < p < 1$, the formula $\|x\|_p = (\sum |x_i|^p)^{1/p}$ does not define a norm because the triangle inequality fails: with $p = 1/2$, $x = (1,0)$ and $y = (0,1)$ give $\|x+y\|_{1/2} = 4 > 1 + 1$. Absolute homogeneity alone is not enough.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Prove an equivalence bound", prompt: t`Prove that $\|x\|_1 \le \sqrt{n}\,\|x\|_2$ for every $x \in \mathbb{R}^n$ using Cauchy–Schwarz. When is equality achieved?`, criteria: [t`Write $\|x\|_1 = \sum_i |x_i| \cdot 1$ and apply Cauchy–Schwarz.`, t`Characterize the equality case from the Cauchy–Schwarz condition.`], hint: t`Apply Cauchy–Schwarz to the vectors $(|x_1|,\dots,|x_n|)$ and $(1,\dots,1)$.`, solution: t`$\|x\|_1 = \sum_{i=1}^n |x_i|\cdot 1 \le \left(\sum_i |x_i|^2\right)^{1/2}\left(\sum_i 1^2\right)^{1/2} = \sqrt{n}\,\|x\|_2$. Equality holds iff $(|x_1|,\dots,|x_n|)$ is a nonnegative scalar multiple of $(1,\dots,1)$, i.e. all $|x_i|$ are equal.` }, { title: "Dual norms of two functionals", prompt: t`On $\mathbb{R}^2$, compute the dual norm of $f(x) = x_1 - 2x_2$ with respect to $\|\cdot\|_1$, with respect to $\|\cdot\|_\infty$, and with respect to $\|\cdot\|_2$.`, criteria: [t`Use the relation between ℓp and ℓq norms.`, t`Give a maximizer on the appropriate unit ball for at least one case.`], hint: t`The coefficient vector is $a = (1, -2)$; the dual of $\ell_1$ is $\ell_\infty$ and the dual of $\ell_\infty$ is $\ell_1$.`, solution: t`With $a = (1,-2)$: dual of $\ell_1$ is $\|a\|_\infty = 2$ (attained at $x = (0,-1)$, where $f = 2$); dual of $\ell_\infty$ is $\|a\|_1 = 3$ (attained at $x = (1,-1)$ on the square); dual of $\ell_2$ is $\|a\|_2 = \sqrt{5}$ (attained at $x = a/\|a\|_2 = (1,-2)/\sqrt{5}$).` }], t`Practice`),
                    quiz(t`What is the dual norm of the ℓ1 norm on $\mathbb{R}^n$?`, [t`The ℓ1 norm`, t`The ℓ2 norm`, t`The ℓ∞ norm`, t`The nuclear norm`], 2, t`For 1/p + 1/q = 1, the dual of ℓp is ℓq. With p = 1, q = ∞ (in the limiting sense), so the dual of ℓ1 is ℓ∞.`),
                ],
            },
        ],
        takeaway: "Norms generalize length with different unit-ball shapes; in finite dimensions all norms are equivalent up to constants, and dual norms describe the largest possible linear measurement on the unit ball.",
    },
    {
        id: "L5.3",
        slug: "orthogonal-bases-gram-schmidt-qr",
        title: "Orthogonal Bases, Gram–Schmidt and QR Decomposition",
        description: "Orthogonal and orthonormal sets, Gram–Schmidt orthogonalization, QR factorization, and orthogonal/unitary matrices with their determinant and volume properties.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Apply Gram–Schmidt to construct an orthonormal basis from a linearly independent list.`,
            t`Compute a QR factorization and use it to express coordinates.`,
            t`Prove that orthogonal/unitary matrices preserve inner products, norms and volumes.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`Working in an orthonormal basis makes inner products and projections trivial: coordinates are just inner products with basis vectors. Gram–Schmidt turns any independent list into an orthonormal list without changing the span, and recording the process as $A = QR$ separates an orthonormal frame from triangular coordinates.`),
                    list([t`**Orthogonal implies independent.** A list of nonzero pairwise orthogonal vectors is linearly independent because each coefficient is isolated by taking inner products. An orthonormal list has $\langle q_i, q_j\rangle = \delta_{ij}$.`, t`**Gram–Schmidt:** subtract from $v_k$ its projections onto the previous $q_j$'s, then normalize: $u_k = v_k - \sum_{j<k}\langle v_k,q_j\rangle q_j$, $q_k = u_k/\|u_k\|$.`, t`**QR factorization:** for $A \in \mathbb{F}^{m \times n}$ with independent columns, $A = QR$ with $Q$ having orthonormal columns and $R$ upper triangular with positive diagonal; when $A$ is square, $Q$ is orthogonal/unitary.`, t`**Isometries:** orthogonal matrices ($Q^TQ = I$) and unitary matrices ($U^*U = I$) preserve inner products and norms; $|\det Q| = 1$, so they preserve volume and only possibly reverse orientation.`]),
                    callout("insight", "Central idea", t`**Orthogonal implies independent.** A list of nonzero pairwise orthogonal vectors is linearly independent because each coefficient is isolated by taking inner products. An orthonormal list has $\langle q_i, q_j\rangle = \delta_{ij}$.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Orthonormal list, orthogonal matrix and QR", t`A list $(q_1,\dots,q_k)$ is orthonormal if $\langle q_i,q_j\rangle = \delta_{ij}$. A square matrix $Q \in \mathbb{R}^{n \times n}$ is orthogonal if $Q^T Q = I_n$ (equivalently $Q^{-1} = Q^T$). A complex matrix $U$ is unitary if $U^* U = I_n$, where $U^* = \overline{U}^T$. A QR factorization writes $A = QR$ with $Q$ having orthonormal columns and $R$ upper triangular.`, t`\langle q_i, q_j\rangle = \delta_{ij}, \qquad Q^T Q = I_n, \qquad A = QR`),
                    theorem("Properties of orthogonal/unitary matrices", t`If $Q \in \mathbb{R}^{n \times n}$ is orthogonal, then $\|Qx\|_2 = \|x\|_2$ and $\langle Qx, Qy\rangle = \langle x,y\rangle$ for all $x,y$, so $Q$ preserves angles and distances. Its rows and columns are orthonormal, $\det Q = \pm 1$, and $|\det Q| = 1$ means volumes are preserved. Every orthogonal matrix has the form of a rotation/reflection composition; in dimension $2$, rotations have determinant $1$ and reflections determinant $-1$. For an orthonormal basis $(q_1,\dots,q_n)$, the coordinates of $x$ are $\langle x,q_i\rangle$.`, t`\|Qx\|_2^2 = x^T Q^T Q x = x^T x = \|x\|_2^2, \qquad |\det Q| = 1`),
                    formula(t`u_k = v_k - \sum_{j=1}^{k-1} \langle v_k, q_j\rangle q_j, \qquad q_k = \frac{u_k}{\|u_k\|}`, "Gram–Schmidt step"),
                    formula(t`A = QR, \qquad R = Q^T A`, "Reduced QR factorization"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("Gram–Schmidt and QR in R³", t`Apply Gram–Schmidt to $v_1 = (1,1,0)$ and $v_2 = (1,0,1)$, then write the resulting QR factorization of $A = [\,v_1\ v_2\,]$.`, { steps: [t`$\|v_1\| = \sqrt{2}$, so $q_1 = \frac{1}{\sqrt{2}}(1,1,0)$.`, t`$\langle v_2, q_1\rangle = \frac{1}{\sqrt{2}}(1\cdot 1 + 0\cdot 1 + 1\cdot 0) = \frac{1}{\sqrt{2}}$.`, t`Subtract the projection: $u_2 = (1,0,1) - \frac{1}{2}(1,1,0) = \left(\frac{1}{2}, -\frac{1}{2}, 1\right)$. Its norm is $\sqrt{\frac{1}{4} + \frac{1}{4} + 1} = \sqrt{\frac{3}{2}}$, so $q_2 = \frac{1}{\sqrt{6}}(1,-1,2)$.`, t`Check orthonormality: $\langle q_1,q_2\rangle = \frac{1}{\sqrt{12}}(1 - 1 + 0) = 0$ and $\|q_2\|^2 = (1+1+4)/6 = 1$.`, t`Compute $R = Q^T A$: $R_{11} = \langle q_1,v_1\rangle = \sqrt{2}$, $R_{12} = \langle q_1,v_2\rangle = 1/\sqrt{2}$, $R_{21} = 0$, $R_{22} = \langle q_2,v_2\rangle = \frac{1}{\sqrt{6}}(1 + 0 + 2) = \frac{3}{\sqrt{6}} = \sqrt{\frac{3}{2}}$.`], result: t`$Q = \begin{pmatrix} 1/\sqrt{2} & 1/\sqrt{6} \\ 1/\sqrt{2} & -1/\sqrt{6} \\ 0 & 2/\sqrt{6} \end{pmatrix}$, $R = \begin{pmatrix} \sqrt{2} & 1/\sqrt{2} \\ 0 & \sqrt{3/2} \end{pmatrix}$.` }),
                    callout("warning", "Common pitfall", t`Gram–Schmidt fails on a linearly dependent list at the step where $u_k = 0$ (the vector lies in the span of the previous ones). Also an orthogonal matrix need not have determinant $+1$: a reflection has $\det = -1$ and still preserves lengths and volumes, but reverses orientation.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Gram–Schmidt in R³", prompt: t`Orthonormalize the list $v_1 = (1,1,1)$, $v_2 = (1,1,0)$, $v_3 = (1,0,0)$ using Gram–Schmidt.`, criteria: [t`Show each subtraction and normalization.`, t`Verify that the final three vectors are orthonormal.`], hint: t`After $q_1 = \frac{1}{\sqrt{3}}(1,1,1)$, note that $v_2$ and $v_3$ lie in the same planes; compute $u_2$ first.`, solution: t`$q_1 = \frac{1}{\sqrt{3}}(1,1,1)$. $\langle v_2,q_1\rangle = 2/\sqrt{3}$, so $u_2 = (1,1,0) - \frac{2}{3}(1,1,1) = \frac{1}{3}(1,1,-2)$, $\|u_2\| = \sqrt{6}/3$, $q_2 = \frac{1}{\sqrt{6}}(1,1,-2)$. Next $\langle v_3,q_1\rangle = 1/\sqrt{3}$ and $\langle v_3,q_2\rangle = 1/\sqrt{6}$, so $u_3 = (1,0,0) - \frac{1}{3}(1,1,1) - \frac{1}{6}(1,1,-2) = \left(\frac{1}{2}, -\frac{1}{2}, 0\right)$, $\|u_3\| = 1/\sqrt{2}$, $q_3 = \frac{1}{\sqrt{2}}(1,-1,0)$. Direct inner products confirm all three are unit and mutually orthogonal.` }, { title: "Proof: orthogonal matrices preserve geometry", prompt: t`Let $Q \in \mathbb{R}^{n \times n}$ satisfy $Q^T Q = I$. Prove that $\langle Qx, Qy\rangle = \langle x,y\rangle$ and that $|\det Q| = 1$. What are the possible values of $\det Q$?`, criteria: [t`Use the transpose property of matrix multiplication.`, t`Use multiplicativity of the determinant on $Q^T Q = I$.`], hint: t`$\langle Qx,Qy\rangle = (Qx)^T(Qy) = x^T Q^T Q y$. For the determinant, take determinants of both sides of $Q^T Q = I$.`, solution: t`$(Qx)^T(Qy) = x^T Q^T Q y = x^T y$, so all inner products are preserved. Taking determinants: $\det(Q^T)\det(Q) = \det(I) = 1$, and $\det(Q^T) = \det(Q)$, hence $(\det Q)^2 = 1$ and $\det Q = \pm 1$. Both signs occur: rotations have $+1$, reflections such as $\operatorname{diag}(1,-1)$ have $-1$.` }], t`Practice`),
                    quiz(t`An orthogonal $3 \times 3$ matrix $Q$ has $\det(Q) = -1$. What does this mean geometrically?`, [t`Q scales volumes by -1 and reverses orientation.`, t`Q scales volumes by 1 and preserves orientation.`, t`Q is necessarily the identity matrix.`, t`Q is not invertible.`], 0, t`Since |det Q| = 1, volumes are preserved; det Q = -1 means orientation is reversed, as for a reflection.`),
                ],
            },
        ],
        takeaway: "Gram–Schmidt builds orthonormal bases by removing projections, QR packages the result, and orthogonal/unitary matrices act as inner-product-preserving isometries with determinant of modulus one.",
    },
    {
        id: "L5.4",
        slug: "orthogonal-projections-and-least-squares",
        title: "Orthogonal Projections, Least Squares and the Pseudoinverse",
        description: "Orthogonal projections onto subspaces, best-approximation theorem, normal equations, QR-based least squares and the Moore–Penrose pseudoinverse.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Compute the orthogonal projection onto a subspace using an orthonormal basis or normal equations.`,
            t`Derive and solve least-squares problems via the normal equations and QR factorization.`,
            t`Explain the pseudoinverse and the minimum-norm least-squares solution.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`The closest point to $v$ in a subspace $W$ is the unique point whose error $v - w$ is orthogonal to $W$. This geometric fact produces the best-approximation theorem, the normal equations for least squares, and the projection matrix formulas used throughout statistics and machine learning.`),
                    list([t`**Projection formula:** if $Q$ has orthonormal columns spanning $W$, then $P_W v = Q Q^T v$ (or $Q Q^* v$ in the complex case). The matrix $P_W = Q Q^T$ is symmetric and idempotent: $P_W^2 = P_W$.`, t`**Best approximation:** $P_W v$ minimizes $\|v - w\|$ over $w \in W$, and the residual $v - P_W v$ is orthogonal to $W$.`, t`**Least squares:** to minimize $\|Ax - b\|^2$, solve the normal equations $A^T A x = A^T b$. If $A$ has full column rank, $A^T A$ is invertible and the unique minimizer is $\hat{x} = (A^T A)^{-1} A^T b$.`, t`**QR shortcut and pseudoinverse:** with $A = QR$ (thin QR), $A^T A = R^T R$ and $A^T b = R^T Q^T b$, so $R\hat{x} = Q^T b$. The pseudoinverse $A^+ = (A^T A)^{-1}A^T$ maps $b$ to $\hat{x}$ when $A$ has full column rank; the general Moore–Penrose pseudoinverse can be defined via the SVD.`]),
                    callout("insight", "Central idea", t`**Projection formula:** if $Q$ has orthonormal columns spanning $W$, then $P_W v = Q Q^T v$ (or $Q Q^* v$ in the complex case). The matrix $P_W = Q Q^T$ is symmetric and idempotent: $P_W^2 = P_W$.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Orthogonal projection and least-squares solution", t`For a subspace $W \subseteq V$, the orthogonal projection $P_W : V \to W$ sends $v$ to the unique $w \in W$ such that $v - w \perp W$. When $W = \operatorname{col}(A)$ and $A$ has full column rank, the least-squares solution of $Ax \approx b$ is the minimizer $\hat{x}$ of $\|Ax - b\|_2^2$, characterized by $A^T(b - A\hat{x}) = 0$.`, t`P_W = Q Q^T, \qquad A^T A \hat{x} = A^T b, \qquad \hat{x} = (A^T A)^{-1} A^T b`),
                    theorem("Normal equations and best approximation", t`Let $A \in \mathbb{R}^{m \times n}$ have linearly independent columns. Then $A^T A$ is symmetric positive definite and invertible. The vector $\hat{x} = (A^T A)^{-1} A^T b$ is the unique least-squares solution and the projection of $b$ onto $\operatorname{col}(A)$ is $P b = A\hat{x} = A(A^T A)^{-1}A^T b$. Moreover, $\|b - P b\| \le \|b - Aw\|$ for all $w$, with equality iff $Aw = Pb$.`, t`\|b - A\hat{x}\|^2 \le \|b - Ax\|^2 \quad \forall x \in \mathbb{R}^n`),
                    formula(t`A = QR \implies R\hat{x} = Q^T b`, "Least squares via thin QR"),
                    formula(t`(A^T A + \lambda I)\hat{x}_\lambda = A^T b`, "Ridge-regularized normal equations (λ > 0)"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("Least-squares line fit by normal equations", t`Fit a line $y = c_0 + c_1 t$ to the data points $(0,1), (1,2), (2,2)$ in the least-squares sense. Compute the fitted values and the residual vector.`, { steps: [t`The design matrix and response are $A = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix}$ and $b = \begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$.`, t`Compute $A^T A = \begin{pmatrix} 3 & 3 \\ 3 & 5 \end{pmatrix}$ and $A^T b = \begin{pmatrix} 5 \\ 6 \end{pmatrix}$.`, t`Solve $\begin{pmatrix} 3 & 3 \\ 3 & 5 \end{pmatrix}\begin{pmatrix} c_0 \\ c_1 \end{pmatrix} = \begin{pmatrix} 5 \\ 6 \end{pmatrix}$: subtracting the first equation from the second gives $2c_1 = 1$, so $c_1 = 1/2$ and then $3c_0 = 5 - 3/2 = 7/2$, giving $c_0 = 7/6$.`, t`Fitted values: $7/6$, $7/6 + 1/2 = 5/3$, $7/6 + 1 = 13/6$. Residuals: $r = b - A\hat{x} = (1 - 7/6,\ 2 - 5/3,\ 2 - 13/6)^T = (-1/6, 1/3, -1/6)^T$.`, t`Check orthogonality: the residuals sum to $-1/6 + 1/3 - 1/6 = 0$ and $\sum t_i r_i = 0\cdot(-1/6) + 1\cdot(1/3) + 2\cdot(-1/6) = 0$, matching $A^T r = 0$. The residual squared norm is $1/36 + 1/9 + 1/36 = 1/6$.`], result: t`$\hat{y}(t) = 7/6 + t/2$, residual $r = (-1/6, 1/3, -1/6)^T$, $\|r\|^2 = 1/6$.` }),
                    callout("warning", "Common pitfall", t`Do not form $A^{-1}b$ for an overdetermined system — $A$ is not square, and the normal equations solve $A^T A x = A^T b$ instead. If the columns of $A$ are linearly dependent, $A^T A$ is singular and the least-squares minimizer is not unique; extra criteria such as minimum norm or ridge regularization are needed.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Projection onto a line", prompt: t`Project $v = (2, 0)$ orthogonally onto the line $W = \operatorname{span}\{(1,1)\}$ in $\mathbb{R}^2$. Give $P_W v$, the residual, the projection matrix $P_W$, and verify that the residual is orthogonal to $W$.`, criteria: [t`Use an orthonormal basis of W or the formula for projection onto a single vector.`, t`Write the 2 × 2 matrix P_W and check idempotence.`], hint: t`$q = \frac{1}{\sqrt{2}}(1,1)$; compute $P_W v = \langle v,q\rangle q$.`, solution: t`$q = \frac{1}{\sqrt{2}}(1,1)$ and $\langle v,q\rangle = \sqrt{2}$, so $P_W v = (1,1)$. Residual $r = v - P_W v = (1,-1)$, which satisfies $\langle r,(1,1)\rangle = 0$. The projection matrix is $P_W = qq^T = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$, and $P_W^2 = P_W$.` }, { title: "Least squares with QR", prompt: t`Let $A = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix} = QR$ with $Q$ orthonormal columns and $R$ upper triangular. Compute $Q$ and $R$ by Gram–Schmidt, then solve the least-squares problem for $b = (1, 2, 2)^T$ using $R\hat{x} = Q^T b$.`, criteria: [t`Orthonormalize the two columns of A.`, t`Solve the resulting 2 × 2 upper-triangular system and compare with the normal equations.`], hint: t`The first column is $(1,1,1)^T$, with norm $\sqrt{3}$; subtract its projection from $(0,1,2)^T$.`, solution: t`$q_1 = \frac{1}{\sqrt{3}}(1,1,1)$. The second column $a_2 = (0,1,2)^T$ has $\langle a_2,q_1\rangle = 3/\sqrt{3} = \sqrt{3}$, so $u_2 = (0,1,2) - (1,1,1) = (-1,0,1)$ and $q_2 = \frac{1}{\sqrt{2}}(-1,0,1)$. Thus $R = \begin{pmatrix} \sqrt{3} & \sqrt{3} \\ 0 & \sqrt{2} \end{pmatrix}$. Next $Q^T b = \frac{1}{\sqrt{3}}(1+2+2),\ \frac{1}{\sqrt{2}}(-1+0+2) = (5/\sqrt{3}, 1/\sqrt{2})^T$. Solve $R\hat{x} = Q^T b$: $\sqrt{2} c_1 = 1/\sqrt{2} \Rightarrow c_1 = 1/2$; $\sqrt{3} c_0 + \sqrt{3}/2 = 5/\sqrt{3} \Rightarrow c_0 = 5/3 - 1/2 = 7/6$, matching the normal-equation result.` }], t`Practice`),
                    quiz(t`If $A \in \mathbb{R}^{m \times n}$ has full column rank ($m > n$), what is the least-squares solution of $Ax \approx b$?`, [t`$x = (A^T A)^{-1} A^T b$`, t`$x = A^T (A A^T)^{-1} b$`, t`$x = A^{-1} b$`, t`$x = (A^T A)^{-1} b$`], 0, t`The normal equations are AᵀA x = Aᵀb, and AᵀA is invertible when A has independent columns. Option B is the right-inverse formula for full row rank.`),
                ],
            },
        ],
        takeaway: "Orthogonal projection gives the closest point in a subspace; least squares is projection onto a column space, solved by normal equations or QR, with the pseudoinverse providing the canonical solution map.",
    },
    {
        id: "L5.5",
        slug: "orthogonal-complements-and-subspace-distance",
        title: "Orthogonal Complements and the Fundamental Theorem of Linear Algebra",
        description: "Orthogonal complements, dimension counting, the four fundamental subspaces of a matrix, and the distance from a vector to a subspace.",
        durationMinutes: 45,
        level: "intermediate",
        kind: "lesson",
        objectives: [
            t`Compute orthogonal complements and decompose a space as a direct sum with its complement.`,
            t`State and use the fundamental theorem of linear algebra for row, column, kernel and left-kernel spaces.`,
            t`Compute distances from vectors to subspaces and hyperplanes.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Overview",
                blocks: [
                    p(t`Every subspace $W$ comes with a perpendicular partner $W^\perp$, and finite-dimensional spaces split as $V = W \oplus W^\perp$. Applied to the four subspaces attached to a matrix, this split explains rank, solvability and least-squares residuals in one geometric picture.`),
                    list([t`**Orthogonal complement:** $W^\perp = \{v \in V : \langle v,w\rangle = 0 \text{ for all } w \in W\}$ is a subspace, and $W \cap W^\perp = \{0\}$. For finite-dimensional $V$, $\dim W + \dim W^\perp = \dim V$ and $(W^\perp)^\perp = W$.`, t`**Four subspaces:** for $A \in \mathbb{R}^{m \times n}$, the column space $\operatorname{col}(A) \subseteq \mathbb{R}^m$ and row space $\operatorname{row}(A) \subseteq \mathbb{R}^n$ have the same dimension $\operatorname{rank} A$; $\ker(A) \subseteq \mathbb{R}^n$ is the orthogonal complement of $\operatorname{row}(A)$, and $\ker(A^T) \subseteq \mathbb{R}^m$ is the orthogonal complement of $\operatorname{col}(A)$.`, t`**Splittings:** $\mathbb{R}^n = \operatorname{row}(A) \oplus \ker(A)$ and $\mathbb{R}^m = \operatorname{col}(A) \oplus \ker(A^T)$. Also $\operatorname{rank}(A^T A) = \operatorname{rank}(A A^T) = \operatorname{rank}(A)$.`, t`**Distance formula:** the distance from $v$ to $W$ is $\operatorname{dist}(v,W) = \|v - P_W v\|$; with an orthonormal basis $Q$ of $W$, $\operatorname{dist}(v,W)^2 = \|v\|^2 - \|Q^T v\|^2$. For a hyperplane $W = \{x : a^T x = 0\}$, $\operatorname{dist}(v,W) = |a^T v|/\|a\|$.`]),
                    callout("insight", "Central idea", t`**Orthogonal complement:** $W^\perp = \{v \in V : \langle v,w\rangle = 0 \text{ for all } w \in W\}$ is a subspace, and $W \cap W^\perp = \{0\}$. For finite-dimensional $V$, $\dim W + \dim W^\perp = \dim V$ and $(W^\perp)^\perp = W$.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    definition("Orthogonal complement and distance", t`For a subspace $W$ of an inner product space $V$, the orthogonal complement is $W^\perp = \{v \in V : \langle v,w\rangle = 0 \text{ for all } w \in W\}$. The distance from $v$ to $W$ is $\operatorname{dist}(v,W) = \inf_{w \in W} \|v - w\| = \|v - P_W v\|$.`, t`V = W \oplus W^\perp, \qquad \mathbb{R}^m = \operatorname{col}(A) \oplus \ker(A^T), \qquad \mathbb{R}^n = \operatorname{row}(A) \oplus \ker(A)`),
                    theorem("Fundamental theorem of linear algebra", t`For $A \in \mathbb{R}^{m \times n}$, orthogonality gives $\ker(A) = \operatorname{row}(A)^\perp$ and $\ker(A^T) = \operatorname{col}(A)^\perp$. Consequently $\operatorname{rank}(A) + \dim\ker(A) = n$ and $\operatorname{rank}(A) + \dim\ker(A^T) = m$. Moreover $\operatorname{rank}(A) = \operatorname{rank}(A^T) = \operatorname{rank}(A^T A) = \operatorname{rank}(A A^T)$, and the least-squares residual $b - A\hat{x}$ lies in $\ker(A^T) = \operatorname{col}(A)^\perp$.`, t`\operatorname{rank}(A) = \dim\operatorname{row}(A) = \dim\operatorname{col}(A) = \operatorname{rank}(A^T)`),
                    formula(t`\operatorname{dist}(v,W)^2 = \|v\|^2 - \sum_{i=1}^{k} |\langle v, q_i\rangle|^2`, "Distance to a subspace with orthonormal basis q₁, …, qₖ"),
                    formula(t`\operatorname{dist}(v, \{x : a^T x = 0\}) = \frac{|a^T v|}{\|a\|}`, "Distance to a hyperplane"),
                ],
            },
            {
                id: "worked",
                title: "Worked example",
                blocks: [
                    example("Complement and distance to a hyperplane", t`Let $W = \{(x,y,z) \in \mathbb{R}^3 : x + y + z = 0\}$. Find $W^\perp$ and the distance from $v = (1,2,3)$ to $W$.`, { steps: [t`$W$ is the solution set of $a^T x = 0$ with $a = (1,1,1)$, so $W = \operatorname{span}\{a\}^\perp$ and therefore $W^\perp = \operatorname{span}\{(1,1,1)\}$.`, t`Dimension check: $\dim W = 2$ and $\dim W^\perp = 1$, summing to $3$; indeed $W \cap W^\perp = \{0\}$.`, t`The distance to the hyperplane is $|a^T v|/\|a\| = |1+2+3|/\sqrt{3} = 6/\sqrt{3} = 2\sqrt{3}$.`, t`The closest point is $P_W v = v - \frac{a^T v}{a^T a}a = (1,2,3) - \frac{6}{3}(1,1,1) = (-1,0,1)$, which satisfies $x+y+z = 0$, so the residual is $v - P_W v = (2,2,2) \perp W$.`], result: t`$W^\perp = \operatorname{span}\{(1,1,1)\}$ and $\operatorname{dist}(v,W) = 2\sqrt{3}$, with projection $(-1,0,1)$.` }),
                    callout("warning", "Common pitfall", t`For a subspace $W$, the orthogonal complement of $\operatorname{span}\{a\}$ is a hyperplane (dimension $n-1$), while the complement of a hyperplane is a line. Keep track of which space lives in $\mathbb{R}^n$ and which in $\mathbb{R}^m$ when working with $A$: $\ker A$ lives in the domain, $\ker A^T$ in the codomain.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    homework([{ title: "Orthogonal complement in R³", prompt: t`Let $W = \operatorname{span}\{(1,1,1), (1,-1,0)\} \subseteq \mathbb{R}^3$. Find a basis of $W^\perp$ and verify that $\dim W + \dim W^\perp = 3$.`, criteria: [t`Set up the orthogonality equations for a vector in W⊥.`, t`Solve the homogeneous system and state the dimension.`], hint: t`A vector $(x,y,z)$ must satisfy $x+y+z = 0$ and $x - y = 0$.`, solution: t`From $x - y = 0$ we have $y = x$; then $x + x + z = 0$ gives $z = -2x$. Hence $W^\perp = \operatorname{span}\{(1,1,-2)\}$, which has dimension $1$. Since the two generators of $W$ are not scalar multiples, $\dim W = 2$, and $2 + 1 = 3 = \dim\mathbb{R}^3$.` }, { title: "Proof: double complement", prompt: t`For a finite-dimensional inner product space $V$ and a subspace $W \subseteq V$, prove that $(W^\perp)^\perp = W$.`, criteria: [t`Show $W \subseteq (W^\perp)^\perp$ directly from the definition.`, t`Use dimension counting to turn inclusion into equality.`], hint: t`Apply $\dim U + \dim U^\perp = \dim V$ twice, first to $W$ and then to $W^\perp$.`, solution: t`If $w \in W$, then $\langle w, u\rangle = 0$ for every $u \in W^\perp$, so $w \in (W^\perp)^\perp$; hence $W \subseteq (W^\perp)^\perp$. Applying the dimension formula to $W$ gives $\dim W^\perp = \dim V - \dim W$. Applying it again to $W^\perp$ gives $\dim((W^\perp)^\perp) = \dim V - \dim W^\perp = \dim W$. A subspace of the same finite dimension containing $W$ must equal $W$.` }], t`Practice`),
                    quiz(t`For $A \in \mathbb{R}^{5 \times 3}$ with rank $2$, what is the dimension of $\ker(A)$ and of $\ker(A^T)$?`, [t`dim ker(A) = 1, dim ker(Aᵀ) = 2`, t`dim ker(A) = 1, dim ker(Aᵀ) = 3`, t`dim ker(A) = 2, dim ker(Aᵀ) = 3`, t`dim ker(A) = 2, dim ker(Aᵀ) = 2`], 1, t`Rank–nullity in the domain: 3 - 2 = 1; in the codomain: 5 - 2 = 3 for ker(Aᵀ) = col(A)⊥.`),
                ],
            },
        ],
        takeaway: "Orthogonal complements split every finite-dimensional inner product space and organize the four matrix subspaces; distances to subspaces and hyperplanes follow from projecting onto the complement.",
    },
    {
        id: "C5",
        slug: "checkpoint-m5",
        title: "Checkpoint: Inner Products, Norms & Orthogonality",
        description: "Mixed review of inner products, norm bounds, Gram–Schmidt/QR, projections, least squares, orthogonal complements and ridge regularization geometry.",
        durationMinutes: 60,
        level: "intermediate",
        kind: "checkpoint",
        objectives: [
            t`Prove Cauchy–Schwarz and standard norm-bound inequalities with correct equality cases.`,
            t`Compute QR factorizations and solve least-squares problems by hand.`,
            t`Derive ridge-like regularized solutions and analyze ℓ1/ℓ2 norm geometry in regularization exercises.`,
        ],
        sections: [
            {
                id: "overview",
                title: "Diagnostic scope",
                blocks: [
                    p(t`This checkpoint links geometry and computation: inequalities control inner products and norms, orthogonalization produces stable algorithms, and projections explain least squares and regularization. The applied task connects norm geometry to why different penalties shape solutions differently.`),
                    list([t`**Core checklist:** Cauchy–Schwarz and triangle inequality; norm equivalences; Gram–Schmidt and QR; normal equations and projection matrices; orthogonal complements and distance formulas.`, t`**Computation habit:** verify orthogonality of residuals ($A^T r = 0$), verify $Q^T Q = I$, and check that projection matrices satisfy $P^2 = P$ and $P^T = P$.`, t`**Regularization view:** ridge adds $\lambda \|x\|_2^2$ to the least-squares objective, producing $(A^T A + \lambda I)x = A^T b$, which is always uniquely solvable for $\lambda > 0$ and shrinks solutions; $\ell_1$ penalties instead create corners at axes, promoting sparse solutions.`]),
                    callout("insight", "Checkpoint focus", t`**Core checklist:** Cauchy–Schwarz and triangle inequality; norm equivalences; Gram–Schmidt and QR; normal equations and projection matrices; orthogonal complements and distance formulas.`),
                ],
            },
            {
                id: "formalism",
                title: "Definitions and formal tools",
                blocks: [
                    formula(t`|\langle u,v\rangle| \le \|u\|\,\|v\|`, "Cauchy–Schwarz"),
                    formula(t`(A^T A + \lambda I)x_\lambda = A^T b`, "Ridge normal equations"),
                ],
            },
            {
                id: "worked",
                title: "Worked problem",
                blocks: [
                    example("Projection, orthogonality and residual norm", t`Project $v = (1,2,2)$ onto the plane $W = \{(x,y,z) : x + y + z = 0\}$, verify the residual is orthogonal to $W$, and compute the distance.`, { steps: [t`The normal vector is $n = (1,1,1)$ and $n^T v = 1 + 2 + 2 = 5$, with $\|n\|^2 = 3$.`, t`Projection: $P_W v = v - \frac{n^T v}{n^T n} n = (1,2,2) - \frac{5}{3}(1,1,1) = \left(-\frac{2}{3}, \frac{1}{3}, \frac{1}{3}\right)$.`, t`Check membership: $-\frac{2}{3} + \frac{1}{3} + \frac{1}{3} = 0$. Residual: $r = v - P_W v = \frac{5}{3}(1,1,1)$, parallel to $n$, hence orthogonal to every vector in $W$.`, t`Distance: $\|r\| = \frac{5}{3}\sqrt{3} = \frac{5}{\sqrt{3}}$. Consistency check: $\|v\|^2 = 9$, $\|P_W v\|^2 = \frac{4 + 1 + 1}{9} = \frac{2}{3}$, so $\|r\|^2 = 9 - \frac{2}{3} = \frac{25}{3}$, matching $(5/\sqrt{3})^2$.`], result: t`$P_W v = (-2/3, 1/3, 1/3)$ and $\operatorname{dist}(v,W) = 5/\sqrt{3}$.` }),
                    callout("warning", "Common pitfall", t`Normal equations can square the condition number of $A$; in practice QR or SVD is preferred numerically. Also the ridge matrix $A^T A + \lambda I$ is invertible for $\lambda > 0$ even without full column rank, but then the unregularized least-squares problem has infinitely many minimizers.`),
                ],
            },
            {
                id: "practice",
                title: "Checkpoint practice",
                blocks: [
                    homework([{ title: "Proof: triangle inequality from Cauchy–Schwarz", prompt: t`Using Cauchy–Schwarz, prove the triangle inequality $\|u+v\| \le \|u\| + \|v\|$ in a real inner product space, and state when equality holds for nonzero $u,v$.`, criteria: [t`Expand $\|u+v\|^2$ and bound the cross term by Cauchy–Schwarz.`, t`Identify the equality conditions.`], hint: t`$\|u+v\|^2 = \|u\|^2 + 2\langle u,v\rangle + \|v\|^2 \le \|u\|^2 + 2\|u\|\|v\| + \|v\|^2 = (\|u\|+\|v\|)^2$.`, solution: t`Expanding and applying $\langle u,v\rangle \le \|u\|\|v\|$ gives $\|u+v\|^2 \le (\|u\|+\|v\|)^2$; taking square roots yields the triangle inequality. Equality requires both $\langle u,v\rangle = \|u\|\|v\|$ (so $u,v$ are nonnegative scalar multiples) and the square-root step; thus for nonzero vectors equality holds iff one is a nonnegative scalar multiple of the other.` }, { title: "Solve least squares two ways", prompt: t`For $A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 1 \end{pmatrix}$ and $b = (1, 1, 1)^T$, solve $\min_x \|Ax - b\|^2$ via normal equations, then compute the residual and verify $A^T r = 0$.`, criteria: [t`Form $A^T A$ and $A^T b$ and solve the 2 × 2 system.`, t`Compute the residual and check both orthogonality equations.`], hint: t`$A^T A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ and $A^T b = (2, 2)^T$.`, solution: t`The normal equations are $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 2 \\ 2 \end{pmatrix}$, whose solution is symmetric: $x_1 = x_2 = 2/3$. Then $A\hat{x} = (2/3, 2/3, 4/3)^T$ and $r = b - A\hat{x} = (1/3, 1/3, -1/3)^T$. Check: $A^T r = (1/3 - 1/3,\ 1/3 - 1/3)^T = (0,0)^T$. Residual norm squared $= 1/9 + 1/9 + 1/9 = 1/3$.` }, { title: "Applied: ridge solution and norm geometry", prompt: t`(a) Show that for $\lambda > 0$ the ridge system $(A^T A + \lambda I)x_\lambda = A^T b$ has a unique solution for every $A \in \mathbb{R}^{m \times n}$ and $b \in \mathbb{R}^m$. (b) Explain geometrically why minimizing $\|x\|_1$ subject to a linear constraint tends to produce sparse solutions with some coordinates exactly zero, whereas minimizing $\|x\|_2$ typically does not.`, criteria: [t`Show positive definiteness of $A^T A + \lambda I$ via $x^T(A^T A + \lambda I)x$.`, t`Contrast the diamond/cross-polytope shape of ℓ1 balls with the smooth disk of ℓ2 balls at the point of tangency with a constraint set.`], hint: t`For (a), $x^T A^T A x = \|Ax\|^2 \ge 0$. For (b), level sets of $\|x\|_1$ in $\mathbb{R}^2$ have corners on the axes.`, solution: t`(a) For $x \ne 0$, $x^T(A^T A + \lambda I)x = \|Ax\|^2 + \lambda\|x\|^2 \ge \lambda\|x\|^2 > 0$, so the matrix is positive definite, hence invertible, and the solution is unique. Equivalently, $x_\lambda$ minimizes $\|Ax - b\|^2 + \lambda\|x\|^2$: it trades residual error against weight size, and as $\lambda \to \infty$ it tends to $0$. (b) The $\ell_1$ unit ball is a diamond whose extreme points lie on coordinate axes (in higher dimensions, its faces/vertices include sparse coordinate vectors). Expanding the constraint set until it first touches the $\ell_1$ ball generically hits a vertex or low-dimensional face, forcing some coordinates to be zero. The $\ell_2$ ball is strictly convex and smooth, so tangency generally occurs at a point with all coordinates nonzero.` }], t`Mixed practice set`),
                    quiz(t`Which matrix is guaranteed invertible for every real matrix $A$ and every $\lambda > 0$?`, [t`$A^T A$`, t`$A^T A + \lambda I$`, t`$A A^T - \lambda I$`, t`$A + \lambda I$`], 1, t`For x ≠ 0, xᵀ(AᵀA + λI)x = ‖Ax‖² + λ‖x‖² ≥ λ‖x‖² > 0, so AᵀA + λI is positive definite and invertible regardless of the rank or shape of A. AᵀA can be singular when A does not have full column rank.`),
                ],
            },
        ],
        takeaway: "You can prove and apply inner-product inequalities, orthogonalize and factor matrices, solve and verify least-squares and ridge problems, and explain how norm geometry controls sparsity and shrinkage.",
    },
];

export const m5Module: Module = {
    id: "M5",
    layer: 4,
    title: "Inner Products, Norms, Geometry & Orthogonality",
    subtitle: "Equip vector spaces with lengths, angles and projections, then build QR, least squares and the geometry of regularized solutions.",
    description: "Real and complex inner products, Cauchy–Schwarz, norm families and duality, Gram–Schmidt and QR, orthogonal projections and least squares, the pseudoinverse, orthogonal complements, the fundamental theorem of linear algebra and distance formulas.",
    published: true,
    lessons,
};
