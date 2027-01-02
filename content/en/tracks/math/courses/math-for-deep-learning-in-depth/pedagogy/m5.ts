import type { LessonPedagogy } from "@/lib/course/pedagogy";

const t = String.raw;

export const m5Pedagogy: Record<string, LessonPedagogy> = {
    "L5.1": {
        bridge: {
            intro: t`An inner product is one algebraic rule that packages dot products, lengths and angles into a single structure. This lesson starts from the familiar dot product in $\mathbb{R}^n$, extends the idea to complex vectors through conjugation, and proves the inequality that makes geometric angles well defined. The only prerequisites are basic vector arithmetic and solving a quadratic equation.`,
            assumes: [
                t`You can add vectors, multiply by scalars, and compute a dot product in $\mathbb{R}^n$.`,
                t`You can compute square roots and solve a one-variable quadratic equation.`,
                t`You know that a real number squared is non-negative, and can work with complex conjugates using $i^2=-1$.`,
                t`You are comfortable adding inequalities term by term and multiplying an inequality by a non-negative number.`,
            ],
            glossary: [
                { term: "Inner product", meaning: t`A rule assigning a scalar to each pair of vectors, symmetric in the real case, conjugate-symmetric in the complex case, linear in one slot, and positive definite.` },
                { term: "Induced norm", meaning: t`The length $\|u\|=\sqrt{\langle u,u\rangle}$ built from an inner product; it is positive for every nonzero vector.` },
                { term: "Orthogonal vectors", meaning: t`Vectors whose inner product is zero, written $u\perp v$; in a real space their angle is $90^\circ$.` },
                { term: "Hermitian inner product", meaning: t`The complex pairing $\langle z,w\rangle=z^*w=\sum_j \overline{z_j}w_j$, which conjugates the first argument.` },
                { term: "Cauchy–Schwarz inequality", meaning: t`The bound $|\langle u,v\rangle|\le\|u\|\,\|v\|$, with equality exactly when the vectors are linearly dependent.` },
            ],
            check: {
                question: t`For $u=(1,2)$ and $v=(3,-1)$ in $\mathbb{R}^2$, compute $\langle u,v\rangle$, $\|u\|$, $\|v\|$, and compare $|\langle u,v\rangle|$ with $\|u\|\|v\|$.`,
                answer: t`$\langle u,v\rangle=1\cdot3+2\cdot(-1)=1$; $\|u\|=\sqrt5$ and $\|v\|=\sqrt{10}$, so $\|u\|\|v\|=\sqrt{50}\approx7.071$, and indeed $1\le\sqrt{50}$.`,
            },
        },
        deepDive: [
            {
                heading: "Axioms keep the geometry honest",
                paragraphs: [
                    t`A real inner product on a vector space pairs $u,v$ to a real number $\langle u,v\rangle$ satisfying symmetry $\langle u,v\rangle=\langle v,u\rangle$, linearity in each slot, and positive definiteness: $\langle u,u\rangle>0$ whenever $u\ne0$. The last axiom is what turns $\|u\|=\sqrt{\langle u,u\rangle}$ into a genuine length that vanishes only at the zero vector. In a complex space the symmetry becomes conjugate symmetry $\langle z,w\rangle=\overline{\langle w,z\rangle}$, and the standard choice is $\langle z,w\rangle=z^*w=\sum_j\overline{z_j}w_j$; then $\langle z,z\rangle=\sum_j|z_j|^2$ is real and positive.`,
                    t`From the inner product come distance $\|u-v\|$, orthogonality $\langle u,v\rangle=0$, and the polarization identity, which reconstructs the inner product from squared norms: in a real space $\langle u,v\rangle=\tfrac14(\|u+v\|^2-\|u-v\|^2)$. A real or complex vector space equipped with an inner product and complete in the induced norm is a Hilbert space; finite-dimensional examples are automatically complete, so the abstraction costs nothing here and prepares for infinite-dimensional function spaces.`,
                ],
            },
            {
                heading: "Cauchy–Schwarz turns algebra into angle",
                paragraphs: [
                    t`For a real space and $v\ne0$, expand $q(t)=\|u-tv\|^2=\|u\|^2-2t\langle u,v\rangle+t^2\|v\|^2$. Completing the square shows the minimum over $t\in\mathbb{R}$ equals $\|u\|^2-\langle u,v\rangle^2/\|v\|^2$. Since $q(t)\ge0$ for every $t$, this minimum is non-negative, so $\langle u,v\rangle^2\le\|u\|^2\|v\|^2$. Taking square roots gives $|\langle u,v\rangle|\le\|u\|\,\|v\|$; if $v=0$ both sides vanish. Equality forces $q(t)=0$ at the minimizer, meaning $u$ is a real multiple of $v$.`,
                    t`For nonzero vectors, Cauchy–Schwarz shows that $\cos\theta=\langle u,v\rangle/(\|u\|\|v\|)$ lies in $[-1,1]$, so the angle $\theta\in[0,\pi]$ between real vectors is well defined. In the complex case one first chooses a unit phase so that $\langle u,v\rangle$ becomes a non-negative real number and applies the same argument to the real span; the conclusion $|\langle u,v\rangle|\le\|u\|\|v\|$ is unchanged. Orthogonality is the zero-inner-product case, and it is the bridge from geometric intuition to coordinates, projections and orthogonal bases later in the module.`,
                ],
            },
        ],
        exampleVariants: {
            "Angles in R³ and orthogonality in C²": [
                {
                    title: "An acute angle in R³",
                    prompt: t`Find the angle between $u=(1,0,1)$ and $v=(0,1,1)$ in $\mathbb{R}^3$.`,
                    hint: t`Compute the dot product and both norms, then form the cosine ratio.`,
                    steps: [
                        t`$\langle u,v\rangle=1\cdot0+0\cdot1+1\cdot1=1$.`,
                        t`$\|u\|=\sqrt{1^2+0^2+1^2}=\sqrt2$ and $\|v\|=\sqrt{0^2+1^2+1^2}=\sqrt2$.`,
                        t`$\cos\theta=\frac{1}{\sqrt2\sqrt2}=\frac12$, so $\theta=\arccos\frac12=\frac{\pi}{3}$.`,
                    ],
                    result: t`$\theta=\frac{\pi}{3}$ radians, or $60^\circ$.`,
                },
                {
                    title: "Hermitian orthogonality in C²",
                    prompt: t`With the standard Hermitian inner product $\langle z,w\rangle=z^*w$ on $\mathbb{C}^2$, show that $z=(1,i)$ and $w=(1,-i)$ are orthogonal and compute their norms.`,
                    hint: t`Conjugate the first vector before multiplying componentwise.`,
                    steps: [
                        t`The conjugate transpose of $z=(1,i)$ is $z^*=(1,-i)$.`,
                        t`Multiply componentwise: $\langle z,w\rangle=1\cdot1+(-i)\cdot(-i)=1+i^2=1-1=0$.`,
                        t`Norm check: $\|z\|^2=|1|^2+|i|^2=2$ and $\|w\|^2=|1|^2+|-i|^2=2$, so both norms equal $\sqrt2$.`,
                    ],
                    result: t`$\langle z,w\rangle=0$, so $z\perp w$; both vectors have norm $\sqrt2$.`,
                },
                {
                    title: "A right angle and a Cauchy–Schwarz check in R³",
                    prompt: t`Find the angle between $u=(1,1,0)$ and $v=(1,-1,2)$, and verify Cauchy–Schwarz numerically.`,
                    hint: t`A zero dot product means a right angle; compute norms to check the inequality.`,
                    steps: [
                        t`$\langle u,v\rangle=1\cdot1+1\cdot(-1)+0\cdot2=0$.`,
                        t`Since $\langle u,v\rangle=0$ and both vectors are nonzero, $\cos\theta=0$ and $\theta=\frac{\pi}{2}$.`,
                        t`Norms: $\|u\|=\sqrt2$, $\|v\|=\sqrt{1+1+4}=\sqrt6$, so $\|u\|\|v\|=\sqrt{12}\approx3.464$ and $0\le\sqrt{12}$.`,
                    ],
                    result: t`$\theta=\frac{\pi}{2}$; Cauchy–Schwarz holds with strict inequality $0<\sqrt{12}$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Minimization proof with the optimal shift",
                prompt: t`Prove that $|\langle u,v\rangle|\le\|u\|\,\|v\|$ in a real inner product space by minimizing $q(t)=\|u-tv\|^2$ over $t\in\mathbb{R}$, and identify the minimizing $t$.`,
                hint: t`Expand the squared norm, complete the square in $t$, and use $q(t)\ge0$.`,
                steps: [
                    t`Expand: $q(t)=\|u\|^2-2t\langle u,v\rangle+t^2\|v\|^2$ for $v\ne0$.`,
                    t`Complete the square: $q(t)=\|v\|^2\left(t-\frac{\langle u,v\rangle}{\|v\|^2}\right)^2+\|u\|^2-\frac{\langle u,v\rangle^2}{\|v\|^2}$.`,
                    t`The minimum occurs at $t^*=\frac{\langle u,v\rangle}{\|v\|^2}$ and equals $\|u\|^2-\frac{\langle u,v\rangle^2}{\|v\|^2}$.`,
                    t`Since $q(t)\ge0$ for all $t$, the minimum is non-negative, so $\langle u,v\rangle^2\le\|u\|^2\|v\|^2$; taking square roots gives the bound. If $v=0$, both sides are zero.`,
                ],
                result: t`$|\langle u,v\rangle|\le\|u\|\,\|v\|$, with minimizer $t^*=\langle u,v\rangle/\|v\|^2$ when $v\ne0$.`,
            },
            {
                title: "Cauchy–Schwarz via a specific quadratic",
                prompt: t`Use $q(t)=\|u-tv\|^2$ for $u=(3,1)$ and $v=(1,2)$ in $\mathbb{R}^2$ to compute the minimum value and verify the Cauchy–Schwarz inequality.`,
                hint: t`Write $q(t)$ as a quadratic in $t$, complete the square, and compare with the bound.`,
                steps: [
                    t`Compute $u-tv=(3-t,1-2t)$, so $q(t)=(3-t)^2+(1-2t)^2=10-10t+5t^2$.`,
                    t`Complete the square: $q(t)=5(t-1)^2+5$, so the minimum is $5$ at $t=1$.`,
                    t`Here $\|u\|^2=10$, $\|v\|^2=5$, and $\langle u,v\rangle=3+2=5$; the identity gives $q_{\min}=10-25/5=5$.`,
                    t`Thus $25=\langle u,v\rangle^2\le\|u\|^2\|v\|^2=50$, so $|\langle u,v\rangle|=5\le\sqrt{50}\approx7.071$.`,
                ],
                result: t`Minimum $q(1)=5$; Cauchy–Schwarz holds: $5\le\sqrt{50}$.`,
            },
            {
                title: "Equality case in the discriminant proof",
                prompt: t`Follow the minimization proof to show that equality in Cauchy–Schwarz holds exactly when $u$ and $v$ are linearly dependent.`,
                hint: t`Equality means the minimum of $q(t)$ is zero, so some vector $u-tv$ has norm zero.`,
                steps: [
                    t`If $v=0$, both sides of $|\langle u,v\rangle|=\|u\|\|v\|$ are zero and $u,v$ are linearly dependent.`,
                    t`Assume $v\ne0$. For every $t$, $q(t)=\|u-tv\|^2\ge0$, with equality for some $t$ exactly when $u=tv$.`,
                    t`The minimum formula gives $q(t^*)=\|u\|^2-\frac{\langle u,v\rangle^2}{\|v\|^2}$, so $q(t^*)=0$ exactly when $\langle u,v\rangle^2=\|u\|^2\|v\|^2$.`,
                    t`Hence equality holds iff $u=t^*v$ for some real scalar, which is precisely linear dependence; conversely, dependent vectors satisfy the equality directly.`,
                ],
                result: t`Equality holds if and only if $u$ and $v$ are linearly dependent.`,
            },
        ],
        pitfalls: [
            t`In a complex inner product, conjugating the wrong slot changes the answer: with $\langle z,w\rangle=z^*w$, conjugate the first vector, and use $|\langle z,w\rangle|$ when comparing to norms.`,
            t`Cauchy–Schwarz equality is not generic; it requires linear dependence, so two orthogonal nonzero vectors give strict inequality $0<\|u\|\|v\|$.`,
            t`Defining the angle with $\cos\theta=\langle u,v\rangle/(\|u\|\|v\|)$ requires nonzero vectors; dividing by a zero norm is undefined.`,
        ],
        coding: [
            {
                title: "Coding lab: Real inner product and angle",
                prompt: t`Implement solve(u, v) for two vectors in $\mathbb{R}^n$ of equal length. Return the pair (dot, angle), where dot is the real inner product rounded to 6 decimals and angle is the angle between the vectors in radians rounded to 6 decimals. Return None if either vector is zero.`,
                language: "python",
                starter: t`import math

def solve(u, v):
    # Return (dot, angle) rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(u, v):
    dot = sum(a * b for a, b in zip(u, v))
    nu = math.sqrt(sum(a * a for a in u))
    nv = math.sqrt(sum(b * b for b in v))
    if nu == 0.0 or nv == 0.0:
        return None
    cos_angle = dot / (nu * nv)
    cos_angle = max(-1.0, min(1.0, cos_angle))
    return (round(dot, 6), round(math.acos(cos_angle), 6))
`,
                hint: t`Compute the dot product and both Euclidean norms, then use math.acos on the cosine after clamping it to $[-1,1]$.`,
                checks: [
                    t`Sums componentwise products for the inner product.`,
                    t`Clamps the cosine to $[-1,1]$ before calling math.acos.`,
                    t`solve((1, 1, 0), (1, 0, 1)) returns (1.0, 1.047198); a zero vector returns None.`,
                ],
            },
            {
                title: "Coding lab: Hermitian inner product in C²",
                prompt: t`Implement solve(z, w) for equal-length lists of complex numbers represented as pairs (re, im). Using $\langle z,w\rangle=\sum_j \overline{z_j}w_j$, return the pair (real_part, imag_part) rounded to 6 decimals. Return (0.0, 0.0) for empty lists.`,
                language: "python",
                starter: t`def solve(z, w):
    # Return (real_part, imag_part) of sum conj(z_j) * w_j
    pass
`,
                solution: t`def solve(z, w):
    re = 0.0
    im = 0.0
    for (zr, zi), (wr, wi) in zip(z, w):
        re += zr * wr + zi * wi
        im += zr * wi - zi * wr
    return (round(re, 6), round(im, 6))
`,
                hint: t`Conjugating $(zr, zi)$ gives $(zr, -zi)$; multiply complex pairs using $(a+bi)(c+di)=(ac-bd)+(ad+bc)i$.`,
                checks: [
                    t`Conjugates the first argument by negating its imaginary part.`,
                    t`Accumulates real and imaginary parts separately.`,
                    t`solve([(1, 0), (0, 1)], [(0, 1), (1, 0)]) returns (0.0, 0.0); solve([(1, 1)], [(1, 1)]) returns (2.0, 0.0).`,
                ],
            },
            {
                title: "Coding lab: Cauchy–Schwarz verification",
                prompt: t`Implement solve(u, v) for equal-length real vectors. Compute $L=|\langle u,v\rangle|$ and $R=\|u\|_2\|v\|_2$. Return the triple (round(L, 6), round(R, 6), L <= R + 1e-9). If either vector is zero, return (0.0, 0.0, True).`,
                language: "python",
                starter: t`import math

def solve(u, v):
    # Return (L, R, holds) for Cauchy-Schwarz
    pass
`,
                solution: t`import math

def solve(u, v):
    dot = abs(sum(a * b for a, b in zip(u, v)))
    nu = math.sqrt(sum(a * a for a in u))
    nv = math.sqrt(sum(b * b for b in v))
    if nu == 0.0 or nv == 0.0:
        return (0.0, 0.0, True)
    rhs = nu * nv
    return (round(dot, 6), round(rhs, 6), dot <= rhs + 1e-9)
`,
                hint: t`Take the absolute value of the inner product and multiply the two Euclidean norms; allow a small floating-point tolerance in the comparison.`,
                checks: [
                    t`Returns the absolute inner product as the first entry.`,
                    t`Returns the product of Euclidean norms as the second entry and a boolean third entry.`,
                    t`solve((3, 4), (1, 0)) returns (3.0, 5.0, True); a zero vector returns (0.0, 0.0, True).`,
                ],
            },
            {
                title: "Coding lab: Quadratic minimization witness",
                prompt: t`Implement solve(u, v) for real vectors with $v\ne0$. For $q(t)=\|u-tv\|^2$, find the minimizer $t^*=\langle u,v\rangle/\langle v,v\rangle$ and the minimum value $q(t^*)$. Return (round(t_star, 6), round(q_min, 6)); return None if $v$ is the zero vector.`,
                language: "python",
                starter: t`def solve(u, v):
    # Return (t_star, q_min) rounded to 6 decimals, or None
    pass
`,
                solution: t`def solve(u, v):
    vv = sum(b * b for b in v)
    if vv == 0.0:
        return None
    uv = sum(a * b for a, b in zip(u, v))
    t_star = uv / vv
    q_min = sum((a - t_star * b) ** 2 for a, b in zip(u, v))
    return (round(t_star, 6), round(q_min, 6))
`,
                hint: t`Compute the denominator $\langle v,v\rangle$ first, guard against zero, then evaluate the residual norm directly at $t^*$.`,
                checks: [
                    t`Returns None when the second vector is zero.`,
                    t`Computes $t^*=\langle u,v\rangle/\langle v,v\rangle$.`,
                    t`solve((1, 0), (1, 1)) returns (0.5, 0.5); solve((3, 1), (1, 2)) returns (1.0, 5.0).`,
                ],
            },
        ],
    },
    "L5.2": {
        bridge: {
            intro: t`A norm is a precise notion of vector length. This lesson compares the common $\ell_1$, $\ell_2$, $\ell_p$ and $\ell_\infty$ norms, studies the shape of their unit balls, introduces dual norms, and shows that in finite dimensions every norm is equivalent to every other up to dimension-dependent constants. The needed background is vector arithmetic, inner products, and basic inequalities.`,
            assumes: [
                t`You can compute absolute values, powers, square roots and maxima of finitely many numbers.`,
                t`You know the Euclidean norm $\|x\|_2=\sqrt{\sum_i x_i^2}$ and the dot product.`,
                t`You can check whether a function is non-negative and use the triangle inequality for absolute values.`,
                t`You understand what a subspace and a linear functional on $\mathbb{R}^n$ are.`,
            ],
            glossary: [
                { term: "Norm", meaning: t`A function $\|\cdot\|$ that is positive definite, absolutely homogeneous, and satisfies the triangle inequality.` },
                { term: "Unit ball", meaning: t`The set $\{x:\|x\|\le1\}$ whose shape encodes the geometry of a norm.` },
                { term: "$\ell_p$ norm", meaning: t`$\|x\|_p=(\sum_i|x_i|^p)^{1/p}$ for $p\ge1$, with $\|x\|_\infty=\max_i|x_i|$.` },
                { term: "Dual norm", meaning: t`For a norm on $\mathbb{R}^n$, $\|y\|_*=\sup_{\|x\|\le1}|\langle y,x\rangle|$; the dual of $\ell_p$ is $\ell_q$ with $1/p+1/q=1$.` },
                { term: "Norm equivalence", meaning: t`Two norms are equivalent if constants $c,C>0$ satisfy $c\|x\|\le\|x\|'\le C\|x\|$ for all $x$.` },
            ],
            check: {
                question: t`For $x=(1,-2,2)$, compute $\|x\|_1$, $\|x\|_2$ and $\|x\|_\infty$, and verify the chain $\|x\|_\infty\le\|x\|_2\le\|x\|_1$.`,
                answer: t`$\|x\|_1=1+2+2=5$, $\|x\|_2=\sqrt{1+4+4}=3$, and $\|x\|_\infty=2$. The chain is $2\le3\le5$.`,
            },
        },
        deepDive: [
            {
                heading: "Three axioms, many shapes",
                paragraphs: [
                    t`A norm on a real vector space must satisfy positive definiteness ($\|x\|>0$ for $x\ne0$), absolute homogeneity ($\|\alpha x\|=|\alpha|\|x\|$), and the triangle inequality $\|x+y\|\le\|x\|+\|y\|$. Absolute homogeneity forces the norm to scale linearly under stretching, while the triangle inequality says the unit ball $\{x:\|x\|\le1\}$ is convex: the line segment between two points in the ball stays inside it. Every norm defines a distance $d(x,y)=\|x-y\|$ that is translation invariant and homogeneous.`,
                    t`The $\ell_p$ family on $\mathbb{R}^n$ is the main source of examples. For $p=1$, $\|x\|_1=\sum_i|x_i|$ has the diamond-shaped unit ball $|x_1|+|x_2|\le1$ in the plane. For $p=2$, the Euclidean norm has the round disk $x_1^2+x_2^2\le1$. For $p=\infty$, $\|x\|_\infty=\max_i|x_i|$ has the square $[-1,1]^2$. As $p$ grows, the unit ball bulges from diamond to square; the triangle inequality holds for all $p\ge1$ by the Minkowski inequality, while $0<p<1$ violates it.`,
                ],
            },
            {
                heading: "Finite dimensions make all norms equivalent",
                paragraphs: [
                    t`In $\mathbb{R}^n$, the three standard norms satisfy the explicit chain $\|x\|_\infty\le\|x\|_2\le\|x\|_1\le\sqrt n\,\|x\|_2$ and $\|x\|_2\le\sqrt n\,\|x\|_\infty$. The last bounds use Cauchy–Schwarz with the all-ones vector, or the fact that every coordinate is bounded by $\|x\|_\infty$. More generally, any norm $\|\cdot\|$ on $\mathbb{R}^n$ is equivalent to the Euclidean norm: the unit sphere is compact, so the continuous function $x\mapsto\|x\|$ attains positive minimum and maximum values there, giving constants $c,C>0$ with $c\|x\|_2\le\|x\|\le C\|x\|_2$. Equivalence means convergence, continuity and openness of sets do not depend on the choice of norm in finite dimensions.`,
                    t`The dual norm of $\|\cdot\|$ is $\|y\|_*=\sup_{\|x\|\le1}|\langle y,x\rangle|$, the smallest constant such that $|\langle y,x\rangle|\le\|y\|_*\|x\|$ for all $x$. The Cauchy–Schwarz inequality says the dual of $\ell_2$ is again $\ell_2$. More generally, Hölder's inequality shows that the dual of $\ell_p$ is $\ell_q$ with $1/p+1/q=1$: $q=\infty$ for $p=1$, $q=1$ for $p=\infty$, and $q=p/(p-1)$ otherwise. Dual norms turn norm bounds into inner-product bounds and appear in robustness and operator-norm estimates.`,
                ],
            },
        ],
        exampleVariants: {
            "Norm values and unit-ball geometry": [
                {
                    title: "Norms and equivalence in R² for a Pythagorean vector",
                    prompt: t`For $x=(3,-4)\in\mathbb{R}^2$, compute $\|x\|_1$, $\|x\|_2$, $\|x\|_\infty$, and check the equivalence chain. Describe the unit balls of $\|\cdot\|_1$ and $\|\cdot\|_\infty$.`,
                    hint: t`Use absolute values for the $\ell_1$ norm, squares for $\ell_2$, and the largest absolute coordinate for $\ell_\infty$.`,
                    steps: [
                        t`$\|x\|_1=|3|+|-4|=7$, $\|x\|_2=\sqrt{9+16}=5$, and $\|x\|_\infty=\max(3,4)=4$.`,
                        t`The chain holds: $4\le5\le7\le\sqrt2\cdot5\approx7.071$.`,
                        t`The $\ell_1$ unit ball is the diamond $|a|+|b|\le1$ with vertices $(\pm1,0),(0,\pm1)$.`,
                        t`The $\ell_\infty$ unit ball is the square $[-1,1]^2$ with vertices $(\pm1,\pm1)$.`,
                    ],
                    result: t`$(\|x\|_1,\|x\|_2,\|x\|_\infty)=(7,5,4)$; $\ell_1$ ball is a diamond and $\ell_\infty$ ball is a square.`,
                },
                {
                    title: "Equality at the diagonal in R²",
                    prompt: t`For $x=(2,-2)\in\mathbb{R}^2$, compute $\|x\|_1$, $\|x\|_2$, $\|x\|_\infty$, and check the equivalence chain. Describe the two unit balls.`,
                    hint: t`Both coordinates have equal magnitude, so expect equality at the $\sqrt2$ bound.`,
                    steps: [
                        t`$\|x\|_1=2+2=4$, $\|x\|_2=\sqrt{4+4}=2\sqrt2\approx2.828427$, and $\|x\|_\infty=2$.`,
                        t`Chain: $2\le2\sqrt2\approx2.828\le4=\sqrt2\cdot2\sqrt2$, so the top bound is attained.`,
                        t`The $\ell_1$ unit ball is $|a|+|b|\le1$, a diamond; the $\ell_\infty$ unit ball is $\max(|a|,|b|)\le1$, the square $[-1,1]^2$.`,
                    ],
                    result: t`$(\|x\|_1,\|x\|_2,\|x\|_\infty)=(4,2\sqrt2,2)$; equality $\|x\|_1=\sqrt2\|x\|_2$ holds, and the unit balls are a diamond and a square.`,
                },
                {
                    title: "Small coordinates and unit-ball comparison",
                    prompt: t`For $x=(\tfrac12,-\tfrac12)\in\mathbb{R}^2$, compute $\|x\|_1$, $\|x\|_2$, $\|x\|_\infty$, and check the chain. Describe the two unit balls.`,
                    hint: t`Handle the absolute values of the fractions carefully and compare squared quantities if needed.`,
                    steps: [
                        t`$\|x\|_1=\tfrac12+\tfrac12=1$, $\|x\|_2=\sqrt{\tfrac14+\tfrac14}=\tfrac{1}{\sqrt2}\approx0.707107$, and $\|x\|_\infty=\tfrac12$.`,
                        t`Chain: $\tfrac12\le\tfrac{1}{\sqrt2}\le1\le\sqrt2\cdot\tfrac{1}{\sqrt2}=1$.`,
                        t`The $\ell_1$ unit ball is the diamond $|a|+|b|\le1$; the $\ell_\infty$ unit ball is the square $[-1,1]^2$.`,
                    ],
                    result: t`$(\|x\|_1,\|x\|_2,\|x\|_\infty)=(1,\tfrac{1}{\sqrt2},\tfrac12)$; the $\ell_1$ ball is a diamond and the $\ell_\infty$ ball is a square.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Euclidean bound by the infinity norm",
                prompt: t`Prove that $\|x\|_2\le\sqrt n\,\|x\|_\infty$ for every $x\in\mathbb{R}^n$, and characterize equality.`,
                hint: t`Bound each coordinate square by the largest coordinate square and sum over $n$ coordinates.`,
                steps: [
                    t`Write $\|x\|_2^2=\sum_{i=1}^n x_i^2$ and note that $x_i^2\le\|x\|_\infty^2$ for every $i$.`,
                    t`Summing the $n$ inequalities gives $\|x\|_2^2\le n\|x\|_\infty^2$.`,
                    t`Taking non-negative square roots yields $\|x\|_2\le\sqrt n\,\|x\|_\infty$.`,
                    t`Equality holds exactly when every $x_i^2=\|x\|_\infty^2$, that is, when all coordinates have equal absolute value.`,
                ],
                result: t`$\|x\|_2\le\sqrt n\,\|x\|_\infty$, with equality iff all $|x_i|$ are equal.`,
            },
            {
                title: "Euclidean norm bounded by the one norm",
                prompt: t`Prove that $\|x\|_2\le\|x\|_1$ for every $x\in\mathbb{R}^n$, and characterize equality.`,
                hint: t`Square both sides and compare $\sum_i x_i^2$ with the cross terms in $(\sum_i|x_i|)^2$.`,
                steps: [
                    t`Since $\|x\|_1=\sum_i|x_i|\ge0$, square it: $\|x\|_1^2=\sum_i x_i^2+2\sum_{i<j}|x_i||x_j|$.`,
                    t`The cross terms are non-negative, so $\|x\|_1^2\ge\sum_i x_i^2=\|x\|_2^2$.`,
                    t`Taking square roots gives $\|x\|_2\le\|x\|_1$.`,
                    t`Equality holds iff every cross term vanishes, meaning at most one coordinate of $x$ is nonzero.`,
                ],
                result: t`$\|x\|_2\le\|x\|_1$, with equality iff $x$ has at most one nonzero coordinate.`,
            },
            {
                title: "Equivalence bound in dimension four",
                prompt: t`Prove that $\|x\|_1\le2\|x\|_2$ for every $x\in\mathbb{R}^4$ using Cauchy–Schwarz, and verify equality at $x=(1,-1,1,-1)$.`,
                hint: t`Apply Cauchy–Schwarz to $x$ and the all-ones vector $(1,1,1,1)$ after taking absolute values.`,
                steps: [
                    t`Let $s\in\mathbb{R}^4$ have entries $\operatorname{sign}(x_i)$ when $x_i\ne0$ and $0$ otherwise; then $\|x\|_1=\langle s,x\rangle$ and $\|s\|_2\le2$.`,
                    t`By Cauchy–Schwarz, $\|x\|_1=|\langle s,x\rangle|\le\|s\|_2\|x\|_2\le2\|x\|_2$.`,
                    t`Equality in the first inequality requires $s$ parallel to $x$, so all $|x_i|$ are equal; equality in the second requires all four entries of $s$ to be $\pm1$, hence all $x_i\ne0$ have equal magnitude.`,
                    t`At $x=(1,-1,1,-1)$, $\|x\|_1=4$ and $2\|x\|_2=2\sqrt4=4$, so equality holds.`,
                ],
                result: t`$\|x\|_1\le2\|x\|_2$ in $\mathbb{R}^4$, with equality iff all four coordinates have equal absolute value, as at $(1,-1,1,-1)$.`,
            },
        ],
        pitfalls: [
            t`Do not drop the absolute value in $\|x\|_\infty=\max_i|x_i|$; the minimum and maximum of the signed entries can otherwise disagree in sign and magnitude.`,
            t`The constant in $\|x\|_1\le\sqrt n\,\|x\|_2$ grows with dimension; using $\|x\|_1\le\|x\|_2$ is false for $n\ge2$ and $x=(1,1)$.`,
            t`For $0<p<1$, the formula $(\sum|x_i|^p)^{1/p}$ is not a norm because its unit ball is not convex and the triangle inequality fails.`,
        ],
        coding: [
            {
                title: "Coding lab: Compute an $\ell_p$ norm",
                prompt: t`Implement solve(xs, p) for a non-empty list of floats and either $p\ge1$ or $p=\infty$. Return the $\ell_p$ norm rounded to 6 decimals, where $\|xs\|_\infty=\max_i|xs_i|$.`,
                language: "python",
                starter: t`import math

def solve(xs, p):
    # Return the lp norm rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(xs, p):
    if math.isinf(p):
        value = max(abs(x) for x in xs)
    else:
        value = sum(abs(x) ** p for x in xs) ** (1.0 / p)
    return round(value, 6)
`,
                hint: t`Handle p = float("inf") with max absolute value; otherwise sum |x|**p and raise to the power 1/p.`,
                checks: [
                    t`Handles $p=\infty$ separately with maximum absolute value.`,
                    t`Returns a float rounded to 6 decimals.`,
                    t`solve([3, -4], 1) returns 7.0; solve([3, -4], 2) returns 5.0; solve([3, -4], float("inf")) returns 4.0.`,
                ],
            },
            {
                title: "Coding lab: $\ell_p$ distance between vectors",
                prompt: t`Implement solve(x, y, p) for equal-length vectors and $p\ge1$ or $p=\infty$. Return $\|x-y\|_p$ rounded to 6 decimals. Return None if the lengths differ.`,
                language: "python",
                starter: t`import math

def solve(x, y, p):
    # Return the lp distance rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(x, y, p):
    if len(x) != len(y):
        return None
    diffs = [abs(a - b) for a, b in zip(x, y)]
    if math.isinf(p):
        value = max(diffs)
    else:
        value = sum(d ** p for d in diffs) ** (1.0 / p)
    return round(value, 6)
`,
                hint: t`Take absolute differences first, then apply the same $\ell_p$ norm calculation to the difference vector.`,
                checks: [
                    t`Returns None when the input lengths differ.`,
                    t`Computes absolute componentwise differences before pooling.`,
                    t`solve([1, 2], [4, 6], 2) returns 5.0; solve([1, 2], [4, 6], 1) returns 7.0; solve([1, 2], [4, 6], float("inf")) returns 4.0.`,
                ],
            },
            {
                title: "Coding lab: Dual norm of $\ell_p$",
                prompt: t`Implement solve(xs, p) for a non-empty list and $p\ge1$ or $p=\infty$. Return the dual norm $\|xs\|_q$ rounded to 6 decimals, where $q=\infty$ when $p=1$, $q=1$ when $p=\infty$, and $q=p/(p-1)$ otherwise.`,
                language: "python",
                starter: t`import math

def solve(xs, p):
    # Return the dual norm rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(xs, p):
    if p == 1:
        q = float("inf")
    elif math.isinf(p):
        q = 1.0
    else:
        q = p / (p - 1.0)
    if math.isinf(q):
        value = max(abs(x) for x in xs)
    else:
        value = sum(abs(x) ** q for x in xs) ** (1.0 / q)
    return round(value, 6)
`,
                hint: t`Determine q first: q is infinity for p=1, 1 for p=infinity, and p/(p-1) for finite p>1, then compute the $\ell_q$ norm.`,
                checks: [
                    t`Maps $p=1$ to $q=\infty$ and $p=\infty$ to $q=1$.`,
                    t`Uses $q=p/(p-1)$ for finite $p>1$.`,
                    t`solve([3, -4], 2) returns 5.0; solve([3, -4], 1) returns 4.0; solve([3, -4], float("inf")) returns 7.0.`,
                ],
            },
            {
                title: "Coding lab: Norm equivalence ratios",
                prompt: t`Implement solve(xs) for a non-empty list of floats. Return (round(l1/l2, 6), round(l2/linf, 6)) using the $\ell_1$, $\ell_2$ and $\ell_\infty$ norms. Return None if the vector is zero.`,
                language: "python",
                starter: t`import math

def solve(xs):
    # Return (l1/l2, l2/linf) rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(xs):
    l1 = sum(abs(x) for x in xs)
    l2 = math.sqrt(sum(x * x for x in xs))
    linf = max(abs(x) for x in xs)
    if l2 == 0.0:
        return None
    return (round(l1 / l2, 6), round(l2 / linf, 6))
`,
                hint: t`Compute the three norms explicitly, guard against the zero vector, then take the two ratios.`,
                checks: [
                    t`Computes $l_1$, $l_2$ and $l_\infty$ before dividing.`,
                    t`Returns None for the all-zero vector.`,
                    t`solve([3, 4]) returns (1.4, 1.25); solve([0, 0]) returns None.`,
                ],
            },
        ],
    },
    "L5.3": {
        bridge: {
            intro: t`Orthogonality becomes a computational tool when a vector space has an orthonormal basis: coordinates are inner products and lengths are sums of squares. This lesson constructs such bases by Gram–Schmidt orthogonalization, packages the calculation as a QR factorization, and explains why orthogonal and unitary matrices preserve inner products, norms and volumes. It relies on inner products, norms, linear independence and matrix multiplication.`,
            assumes: [
                t`You can compute inner products, norms and linear combinations of vectors in $\mathbb{R}^n$ and $\mathbb{C}^n$.`,
                t`You know what linear independence, a basis and dimension mean.`,
                t`You can multiply small matrices and compute $2\times2$ and $3\times3$ determinants.`,
                t`You can solve small linear systems and perform square roots accurately.`,
            ],
            glossary: [
                { term: "Orthogonal set", meaning: t`A collection of vectors whose pairwise inner products are zero.` },
                { term: "Orthonormal basis", meaning: t`An orthogonal set of unit vectors that spans the space.` },
                { term: "Gram–Schmidt", meaning: t`The procedure that subtracts projections onto earlier unit vectors and normalizes to turn an independent list into an orthonormal basis.` },
                { term: "QR factorization", meaning: t`A factorization $A=QR$ in which $Q$ has orthonormal columns and $R$ is upper triangular with positive diagonal entries when $A$ has full column rank.` },
                { term: "Orthogonal/unitary matrix", meaning: t`A square real matrix with $Q^TQ=I$, or complex matrix with $Q^*Q=I$; it preserves inner products and norm.` },
            ],
            check: {
                question: t`Orthonormalize $v_1=(3,4)$ and $v_2=(1,0)$ in $\mathbb{R}^2$.`,
                answer: t`$q_1=(3/5,4/5)$. Then $\langle v_2,q_1\rangle=3/5$, so $w_2=(1,0)-\tfrac35(\tfrac35,\tfrac45)=(\tfrac{16}{25},-\tfrac{12}{25})$ with norm $w_2=4/5$, giving $q_2=(\tfrac45,-\tfrac35)$.`,
            },
        },
        deepDive: [
            {
                heading: "Orthogonal expansions are just inner products",
                paragraphs: [
                    t`If $\{q_1,\dots,q_k\}$ is orthonormal, then the coordinates of any vector $x$ in its span are $\langle q_i,x\rangle$: expand $x=\sum_j c_j q_j$ and take the inner product with $q_i$ to isolate $c_i$. Consequently $x=\sum_i\langle q_i,x\rangle q_i$ and Parseval's identity holds, $\|x\|^2=\sum_i|\langle q_i,x\rangle|^2$. For an orthogonal but unnormalized list $\{u_i\}$, divide each coefficient by $\|u_i\|^2$. These formulas are the algebraic core of projection, least squares and Fourier-type expansions.`,
                    t`A list of nonzero orthogonal vectors is automatically linearly independent: if $\sum_i c_i u_i=0$, taking the inner product with $u_j$ gives $c_j\|u_j\|^2=0$, hence $c_j=0$. Therefore an orthogonal list of $n$ nonzero vectors in $\mathbb{R}^n$ is a basis, and normalizing it gives an orthonormal basis. This is why Gram–Schmidt works: each new residual is orthogonal to all previous directions by construction, and nonzero residuals record genuine new independent directions.`,
                ],
            },
            {
                heading: "QR is Gram–Schmidt in matrix form",
                paragraphs: [
                    t`Let the columns of $A$ be $v_1,\dots,v_n$ and apply Gram–Schmidt to obtain orthonormal columns $q_1,\dots,q_n$, with residual $w_j=v_j-\sum_{i<j}\langle q_i,v_j\rangle q_i$ and $r_{jj}=\|w_j\|$. Define $r_{ij}=\langle q_i,v_j\rangle$ for $i<j$ and $r_{ij}=0$ for $i>j$. Then $A=QR$, where $Q$ has columns $q_i$ and $R=(r_{ij})$ is upper triangular. If the $v_j$ are linearly independent, every $r_{jj}>0$, so $R$ is invertible and $A^T A=R^T R$.`,
                    t`For a real square matrix $Q$, the condition $Q^TQ=I$ means the columns are orthonormal. Then $\langle Qx,Qy\rangle=x^TQ^TQy=\langle x,y\rangle$, so $\|Qx\|=\|x\|$ and the angle between vectors is unchanged. Orthogonal matrices have $|\det Q|=1$, so they preserve areas and volumes up to sign; $\det Q=-1$ corresponds to a reflection and $\det Q=1$ to a rotation. Over $\mathbb{C}$, unitary matrices $U^*U=I$ play the same role and preserve the Hermitian inner product.`,
                ],
            },
        ],
        exampleVariants: {
            "Gram–Schmidt and QR in R³": [
                {
                    title: "Gram–Schmidt on two coordinate-plane vectors",
                    prompt: t`Apply Gram–Schmidt to $v_1=(1,0,0)$ and $v_2=(1,1,0)$, then write the QR factorization of $A=[\,v_1\ v_2\,]$.`,
                    hint: t`The first vector is already unit length; subtract its projection from $v_2$.`,
                    steps: [
                        t`Since $\|v_1\|=1$, $q_1=(1,0,0)$ and $r_{11}=1$.`,
                        t`$\langle v_2,q_1\rangle=1$, so $w_2=(1,1,0)-1\cdot(1,0,0)=(0,1,0)$ and $r_{22}=\|w_2\|=1$.`,
                        t`Normalize $w_2$ to get $q_2=(0,1,0)$, and record $r_{12}=\langle v_2,q_1\rangle=1$.`,
                        t`Thus $Q$ has columns $q_1,q_2$ and $R=\begin{pmatrix}1&1\\0&1\end{pmatrix}$; multiplying $QR$ recovers the columns of $A$.`,
                    ],
                    result: t`$Q=\begin{pmatrix}1&0\\0&1\\0&0\end{pmatrix}$ and $R=\begin{pmatrix}1&1\\0&1\end{pmatrix}$.`,
                },
                {
                    title: "Gram–Schmidt with a non-right first pair",
                    prompt: t`Apply Gram–Schmidt to $v_1=(1,1,0)$ and $v_2=(0,1,1)$, then write the QR factorization of $A=[\,v_1\ v_2\,]$.`,
                    hint: t`Normalize $v_1$ first, then compute $r_{12}=\langle v_2,q_1\rangle$ before subtracting.`,
                    steps: [
                        t`$\|v_1\|=\sqrt2$, so $q_1=\frac{1}{\sqrt2}(1,1,0)$ and $r_{11}=\sqrt2$.`,
                        t`$r_{12}=\langle v_2,q_1\rangle=\frac{1}{\sqrt2}$; hence $w_2=v_2-r_{12}q_1=(0,1,1)-\frac12(1,1,0)=(-\frac12,\frac12,1)$.`,
                        t`$\|w_2\|=\sqrt{\frac14+\frac14+1}=\sqrt{\frac32}=\frac{\sqrt6}{2}$, so $r_{22}=\frac{\sqrt6}{2}$ and $q_2=\frac{1}{\sqrt6}(-1,1,2)$.`,
                        t`Assemble $Q$ with columns $q_1,q_2$ and $R=\begin{pmatrix}\sqrt2&1/\sqrt2\\0&\sqrt6/2\end{pmatrix}$; check $v_2=\frac{1}{\sqrt2}q_1+\frac{\sqrt6}{2}q_2$.`,
                    ],
                    result: t`$Q$ has columns $\frac{1}{\sqrt2}(1,1,0)$ and $\frac{1}{\sqrt6}(-1,1,2)$, and $R=\begin{pmatrix}\sqrt2&1/\sqrt2\\0&\sqrt6/2\end{pmatrix}$.`,
                },
                {
                    title: "Gram–Schmidt on two tilted vectors",
                    prompt: t`Apply Gram–Schmidt to $v_1=(1,0,1)$ and $v_2=(1,1,0)$, then write the QR factorization of $A=[\,v_1\ v_2\,]$.`,
                    hint: t`Compute the first unit vector, subtract its projection from $v_2$, then normalize the residual.`,
                    steps: [
                        t`$\|v_1\|=\sqrt2$, so $q_1=\frac{1}{\sqrt2}(1,0,1)$ and $r_{11}=\sqrt2$.`,
                        t`$r_{12}=\langle v_2,q_1\rangle=\frac{1}{\sqrt2}$, so $w_2=(1,1,0)-\frac12(1,0,1)=(\frac12,1,\frac12)$.`,
                        t`$\|w_2\|=\sqrt{\frac14+1+\frac14}=\frac{\sqrt6}{2}$, so $r_{22}=\frac{\sqrt6}{2}$ and $q_2=\frac{1}{\sqrt6}(1,2,1)$.`,
                        t`Thus $Q$ has columns $q_1,q_2$ and $R=\begin{pmatrix}\sqrt2&1/\sqrt2\\0&\sqrt6/2\end{pmatrix}$; $QR$ reproduces $v_1,v_2$.`,
                    ],
                    result: t`$Q$ has columns $\frac{1}{\sqrt2}(1,0,1)$ and $\frac{1}{\sqrt6}(1,2,1)$, and $R=\begin{pmatrix}\sqrt2&1/\sqrt2\\0&\sqrt6/2\end{pmatrix}$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Gram–Schmidt on three symmetric vectors",
                prompt: t`Orthonormalize $v_1=(1,1,0)$, $v_2=(0,1,1)$, $v_3=(1,0,1)$ using Gram–Schmidt.`,
                hint: t`Normalize $v_1$, remove its component from $v_2$ and $v_3$, then remove the $q_1,q_2$ components from the third residual.`,
                steps: [
                    t`$\|v_1\|=\sqrt2$, so $q_1=\frac{1}{\sqrt2}(1,1,0)$.`,
                    t`$\langle v_2,q_1\rangle=\frac{1}{\sqrt2}$, so $w_2=(0,1,1)-\frac12(1,1,0)=(-\frac12,\frac12,1)$ with norm $\sqrt{\frac32}=\frac{\sqrt6}{2}$; hence $q_2=\frac{1}{\sqrt6}(-1,1,2)$.`,
                    t`For $v_3$: $\langle v_3,q_1\rangle=\frac{1}{\sqrt2}$ and $\langle v_3,q_2\rangle=\frac{1}{\sqrt6}$. Thus $w_3=(1,0,1)-\frac12(1,1,0)-\frac16(-1,1,2)=(\frac23,-\frac23,\frac23)$.`,
                    t`$\|w_3\|=\sqrt{\frac{12}{9}}=\frac{2}{\sqrt3}$, so $q_3=\frac{1}{\sqrt3}(1,-1,1)$.`,
                ],
                result: t`$q_1=\frac{1}{\sqrt2}(1,1,0)$, $q_2=\frac{1}{\sqrt6}(-1,1,2)$, $q_3=\frac{1}{\sqrt3}(1,-1,1)$.`,
            },
            {
                title: "Gram–Schmidt on a nested list",
                prompt: t`Orthonormalize $v_1=(1,1,1)$, $v_2=(0,1,1)$, $v_3=(0,0,1)$ using Gram–Schmidt.`,
                hint: t`The vectors get simpler at each step; subtract all earlier projections from each new vector before normalizing.`,
                steps: [
                    t`$\|v_1\|=\sqrt3$, so $q_1=\frac{1}{\sqrt3}(1,1,1)$.`,
                    t`$\langle v_2,q_1\rangle=\frac{2}{\sqrt3}$, so $w_2=(0,1,1)-\frac23(1,1,1)=(-\frac23,\frac13,\frac13)$ with norm $\frac{\sqrt6}{3}$; hence $q_2=\frac{1}{\sqrt6}(-2,1,1)$.`,
                    t`For $v_3$: $\langle v_3,q_1\rangle=\frac{1}{\sqrt3}$ and $\langle v_3,q_2\rangle=\frac{1}{\sqrt6}$. Thus $w_3=(0,0,1)-\frac13(1,1,1)-\frac16(-2,1,1)=(0,-\frac12,\frac12)$.`,
                    t`$\|w_3\|=\frac{1}{\sqrt2}$, so $q_3=\frac{1}{\sqrt2}(0,-1,1)$.`,
                ],
                result: t`$q_1=\frac{1}{\sqrt3}(1,1,1)$, $q_2=\frac{1}{\sqrt6}(-2,1,1)$, $q_3=\frac{1}{\sqrt2}(0,-1,1)$.`,
            },
            {
                title: "Gram–Schmidt on cyclic coordinate vectors",
                prompt: t`Orthonormalize $v_1=(1,0,1)$, $v_2=(1,1,0)$, $v_3=(0,1,1)$ using Gram–Schmidt.`,
                hint: t`Track each projection coefficient before subtracting, and normalize only after all earlier directions are removed.`,
                steps: [
                    t`$\|v_1\|=\sqrt2$, so $q_1=\frac{1}{\sqrt2}(1,0,1)$.`,
                    t`$\langle v_2,q_1\rangle=\frac{1}{\sqrt2}$, so $w_2=(1,1,0)-\frac12(1,0,1)=(\frac12,1,-\frac12)$ with norm $\sqrt{\frac32}=\frac{\sqrt6}{2}$; hence $q_2=\frac{1}{\sqrt6}(1,2,-1)$.`,
                    t`For $v_3$: $\langle v_3,q_1\rangle=\frac{1}{\sqrt2}$ and $\langle v_3,q_2\rangle=\frac{1}{\sqrt6}$. Thus $w_3=(0,1,1)-\frac12(1,0,1)-\frac16(1,2,-1)=(-\frac23,\frac23,\frac23)$.`,
                    t`$\|w_3\|=\frac{2}{\sqrt3}$, so $q_3=\frac{1}{\sqrt3}(-1,1,1)$.`,
                ],
                result: t`$q_1=\frac{1}{\sqrt2}(1,0,1)$, $q_2=\frac{1}{\sqrt6}(1,2,-1)$, $q_3=\frac{1}{\sqrt3}(-1,1,1)$.`,
            },
        ],
        pitfalls: [
            t`Skipping normalization or dividing by the wrong norm corrupts Gram–Schmidt: each new vector must be normalized only after all projections onto earlier orthonormal vectors have been subtracted.`,
            t`In a complex space the QR coefficients are $r_{ij}=\langle q_i,v_j\rangle=q_i^*v_j$; conjugating the other slot changes the phase and can break $A=QR$.`,
            t`An orthogonal matrix need not have determinant $+1$: reflections have determinant $-1$, and the preserved volume factor is $|\det Q|=1$.`,
        ],
        coding: [
            {
                title: "Coding lab: Gram–Schmidt for two vectors",
                prompt: t`Implement solve(v1, v2) for two linearly independent vectors in $\mathbb{R}^n$. Apply Gram–Schmidt and return the pair (q1, q2) of unit vectors as tuples rounded to 6 decimals. Return None if the vectors are dependent (second residual norm at most $10^{-12}$).`,
                language: "python",
                starter: t`import math

def solve(v1, v2):
    # Return (q1, q2) as rounded tuples, or None if dependent
    pass
`,
                solution: t`import math

def solve(v1, v2):
    n1 = math.sqrt(sum(x * x for x in v1))
    if n1 == 0.0:
        return None
    q1 = [x / n1 for x in v1]
    dot = sum(a * b for a, b in zip(v2, q1))
    w = [b - dot * a for a, b in zip(q1, v2)]
    n2 = math.sqrt(sum(x * x for x in w))
    if n2 <= 1e-12:
        return None
    q2 = [x / n2 for x in w]
    return (tuple(round(x, 6) for x in q1), tuple(round(x, 6) for x in q2))
`,
                hint: t`Normalize the first vector to get q1; subtract the q1 projection from v2, then normalize the residual to get q2.`,
                checks: [
                    t`Normalizes $v_1$ before projecting $v_2$.`,
                    t`Subtracts $\langle v_2,q_1\rangle q_1$ from $v_2$.`,
                    t`solve((3, 4), (1, 0)) returns ((0.6, 0.8), (0.8, -0.6)); solve((1, 0), (2, 0)) returns None.`,
                ],
            },
            {
                title: "Coding lab: Full Gram–Schmidt on a list",
                prompt: t`Implement solve(vectors) for a list of linearly independent vectors in $\mathbb{R}^n$. Return a list of orthonormal vectors rounded to 6 decimals, each as a tuple. Return None if the input is empty or if any residual norm is at most $10^{-12}$.`,
                language: "python",
                starter: t`import math

def solve(vectors):
    # Return a list of rounded orthonormal tuples, or None
    pass
`,
                solution: t`import math

def solve(vectors):
    if not vectors:
        return None
    basis = []
    for v in vectors:
        w = [float(x) for x in v]
        for q in basis:
            dot = sum(a * b for a, b in zip(w, q))
            w = [wi - dot * qi for wi, qi in zip(w, q)]
        norm = math.sqrt(sum(x * x for x in w))
        if norm <= 1e-12:
            return None
        basis.append([x / norm for x in w])
    return [tuple(round(x, 6) for x in q) for q in basis]
`,
                hint: t`Maintain a list of unrounded orthonormal vectors, subtract each projection from the current vector, then normalize and append it.`,
                checks: [
                    t`Rejects empty input and dependent lists with None.`,
                    t`Keeps full precision internally before rounding the output.`,
                    t`solve([(1, 0, 0), (1, 1, 0)]) returns [(1.0, 0.0, 0.0), (0.0, 1.0, 0.0)].`,
                ],
            },
            {
                title: "Coding lab: QR factorization from columns",
                prompt: t`Implement solve(A) where $A$ is given as a list of columns in $\mathbb{R}^m$, with $m\ge n$ and full column rank. Return (Q, R), where $Q$ is a list of $n$ orthonormal columns as tuples and $R$ is an $n\times n$ upper-triangular matrix as a list of rows, all rounded to 6 decimals. Return None if rank deficient.`,
                language: "python",
                starter: t`import math

def solve(A):
    # Return (Q, R) for column-list A, or None if rank deficient
    pass
`,
                solution: t`import math

def solve(A):
    n = len(A)
    Q = []
    R = [[0.0] * n for _ in range(n)]
    for j, v in enumerate(A):
        w = [float(x) for x in v]
        for i, q in enumerate(Q):
            r = sum(a * b for a, b in zip(w, q))
            R[i][j] = r
            w = [wi - r * qi for wi, qi in zip(w, q)]
        norm = math.sqrt(sum(x * x for x in w))
        if norm <= 1e-12:
            return None
        R[j][j] = norm
        Q.append([x / norm for x in w])
    q_out = [tuple(round(x, 6) for x in q) for q in Q]
    r_out = [[round(x, 6) for x in row] for row in R]
    return (q_out, r_out)
`,
                hint: t`Process columns left to right, storing $r_{ij}=\langle q_i,w\rangle$ in row i of column j, then set $r_{jj}=\|w\|$ and normalize.`,
                checks: [
                    t`Fills the upper triangle of $R$ and leaves entries below the diagonal as zero.`,
                    t`Returns None when a column residual vanishes.`,
                    t`solve([(1, 0, 0), (1, 1, 0)]) returns ([(1.0, 0.0, 0.0), (0.0, 1.0, 0.0)], [[1.0, 1.0], [0.0, 1.0]]).`,
                ],
            },
            {
                title: "Coding lab: Orthogonal matrix and volume",
                prompt: t`Implement solve(M) for a square matrix $M$ given as a list of rows. Return (is_orthogonal, abs_det), where is_orthogonal is True when $M^TM$ equals the identity within tolerance $10^{-6}$ and abs_det is $|\det M|$ rounded to 6 decimals. Use Gaussian elimination for the determinant.`,
                language: "python",
                starter: t`def solve(M):
    # Return (is_orthogonal, abs_det)
    pass
`,
                solution: t`def solve(M):
    n = len(M)
    orthogonal = True
    for i in range(n):
        for j in range(n):
            s = sum(M[k][i] * M[k][j] for k in range(n))
            target = 1.0 if i == j else 0.0
            if abs(s - target) > 1e-6:
                orthogonal = False
    A = [[float(x) for x in row] for row in M]
    det = 1.0
    for col in range(n):
        pivot = max(range(col, n), key=lambda r: abs(A[r][col]))
        if abs(A[pivot][col]) < 1e-12:
            return (orthogonal, 0.0)
        if pivot != col:
            A[col], A[pivot] = A[pivot], A[col]
            det = -det
        det *= A[col][col]
        pv = A[col][col]
        for r in range(col + 1, n):
            factor = A[r][col] / pv
            for c in range(col, n):
                A[r][c] -= factor * A[col][c]
    return (orthogonal, round(abs(det), 6))
`,
                hint: t`Check every entry of $M^TM$ against the identity, and in parallel run row reduction on a copy of $M$, flipping the determinant sign on row swaps.`,
                checks: [
                    t`Checks every entry of $M^TM$ against the identity with tolerance $10^{-6}$.`,
                    t`Computes the determinant with partial pivoting and returns its absolute value rounded to 6 decimals.`,
                    t`solve([[0, -1], [1, 0]]) returns (True, 1.0); solve([[2, 0], [0, 1]]) returns (False, 2.0).`,
                ],
            },
        ],
    },
    "L5.4": {
        bridge: {
            intro: t`Orthogonality supplies a notion of best approximation: the closest point in a subspace is the point whose error is orthogonal to the subspace. This lesson derives the projection formula, solves least-squares problems with the normal equations and QR, and introduces the pseudoinverse as the general minimum-norm least-squares tool. It relies on inner products, bases and basic matrix algebra.`,
            assumes: [
                t`You can compute inner products, norms, matrix-vector products and transposes.`,
                t`You can solve $2\times2$ linear systems and check invertibility with a determinant.`,
                t`You know what a subspace, a spanning set and a basis are.`,
                t`You are familiar with minimizing a quadratic in one variable, or completing the square.`,
            ],
            glossary: [
                { term: "Orthogonal projection", meaning: t`The point $P_W x\in W$ such that $x-P_W x$ is orthogonal to $W$; it is the closest point in $W$ to $x$.` },
                { term: "Residual", meaning: t`The error vector $r=x-P_W x$ or, in least squares, $r=b-Ax$.` },
                { term: "Least-squares problem", meaning: t`Minimizing $\|Ax-b\|_2^2$ over the coefficient vector $x$.` },
                { term: "Normal equations", meaning: t`The linear system $A^TAx=A^Tb$, whose solutions are exactly the least-squares minimizers.` },
                { term: "Pseudoinverse", meaning: t`The Moore–Penrose inverse $A^+$, which returns the minimum-norm least-squares solution $x=A^+b$.` },
            ],
            check: {
                question: t`Project $v=(2,4)$ onto the line $W=\operatorname{span}\{(1,0)\}$.`,
                answer: t`The unit direction is $(1,0)$, so $P_Wv=\langle v,(1,0)\rangle(1,0)=(2,0)$ and the residual is $(0,4)$, which is orthogonal to $W$.`,
            },
        },
        deepDive: [
            {
                heading: "Two equivalent descriptions of projection",
                paragraphs: [
                    t`If $\{q_1,\dots,q_k\}$ is an orthonormal basis of a subspace $W$, the orthogonal projection of $v$ is $P_Wv=\sum_{i=1}^k\langle q_i,v\rangle q_i$. The residual $r=v-P_Wv$ satisfies $\langle r,q_i\rangle=\langle v,q_i\rangle-\langle q_i,v\rangle=0$ for every $i$, so $r\in W^\perp$. Conversely, any point $w\in W$ satisfies $\|v-w\|^2=\|r\|^2+\|P_Wv-w\|^2$ by Pythagoras, because $r\perp(P_Wv-w)$; hence $P_Wv$ is the unique nearest point. If the columns of $A$ are a basis of $W$, then $P_Wv=A(A^TA)^{-1}A^Tv$, requiring $A$ to have full column rank.`,
                    t`The projection matrix $P_W$ is symmetric and idempotent: $P_W^2=P_W$ and $P_W^T=P_W$. These identities reflect geometric facts: projecting twice does nothing, and the residual $v-P_Wv$ lies in the orthogonal complement. For a hyperplane $W=\{x:n\cdot x=0\}$ in $\mathbb{R}^d$, the complement is $\operatorname{span}\{n\}$ and the formula specializes to $P_Wv=v-\frac{n\cdot v}{n\cdot n}n$. The same linear algebra describes removing a mean, regressing out controls, and whitening data.`,
                ],
            },
            {
                heading: "Least squares: normal equations, QR and the pseudoinverse",
                paragraphs: [
                    t`Minimizing $\|Ax-b\|^2$ is equivalent to solving $A^TAx=A^Tb$, obtained by setting the gradient $-2A^T(b-Ax)$ to zero. At a solution the residual $b-Ax$ satisfies $A^T(b-Ax)=0$, so the residual is orthogonal to the column space of $A$. If $A$ has full column rank, $A^TA$ is invertible and the minimizer is unique. QR factorization is better numerically: with $A=QR$, the normal equations reduce to $Rx=Q^Tb$, solved by back substitution without forming $A^TA$ and without squaring the condition number.`,
                    t`When $A$ is rank deficient or has more columns than rows, minimizers form an affine set and the pseudoinverse selects the one with smallest Euclidean norm. Via the SVD $A=U\Sigma V^T$, define $\Sigma^+$ by inverting every nonzero singular value and leaving zeros as zeros; then $A^+=V\Sigma^+U^T$ and $x=A^+b$ is the minimum-norm least-squares solution. In practice regularization adds $\lambda\|x\|^2$ to the objective, replacing $A^TA$ by $A^TA+\lambda I$ and producing the ridge solution $(A^TA+\lambda I)^{-1}A^Tb$, which shrinks coefficients toward zero.`,
                ],
            },
        ],
        exampleVariants: {
            "Least-squares line fit by normal equations": [
                {
                    title: "Line fit with slope above one",
                    prompt: t`Fit a line $y=c_0+c_1t$ to the points $(0,1),(1,3),(2,4)$ by least squares. Compute the fitted values and the residual vector.`,
                    hint: t`Build the design columns $(1,1,1)$ and $(0,1,2)$, then solve $A^TAc=A^Tb$.`,
                    steps: [
                        t`$A^TA=\begin{pmatrix}3&3\\3&5\end{pmatrix}$, and $A^Tb=\begin{pmatrix}1+3+4\\0+3+8\end{pmatrix}=\begin{pmatrix}8\\11\end{pmatrix}$.`,
                        t`The determinant is $15-9=6$, so $c_0=\frac{5\cdot8-3\cdot11}{6}=\frac76$ and $c_1=\frac{3\cdot11-3\cdot8}{6}=\frac32$.`,
                        t`Fitted values: at $t=0$, $\frac76$; at $t=1$, $\frac76+\frac32=\frac83$; at $t=2$, $\frac76+3=\frac{25}{6}$.`,
                        t`Residuals $b-\hat b$: $(1-\frac76,\,3-\frac83,\,4-\frac{25}{6})=(-\frac16,\frac13,-\frac16)$.`,
                    ],
                    result: t`$\hat y=\frac76+\frac32t$, fitted values $(\frac76,\frac83,\frac{25}{6})$, residual $(-\frac16,\frac13,-\frac16)$.`,
                },
                {
                    title: "Line fit with shifted time values",
                    prompt: t`Fit a line $y=c_0+c_1t$ to the points $(1,1),(2,2),(3,4)$ by least squares. Compute the fitted values and the residual vector.`,
                    hint: t`The design columns are $(1,1,1)$ and $(1,2,3)$; compute the five sums carefully.`,
                    steps: [
                        t`$A^TA=\begin{pmatrix}3&6\\6&14\end{pmatrix}$, and $A^Tb=\begin{pmatrix}1+2+4\\1+4+12\end{pmatrix}=\begin{pmatrix}7\\17\end{pmatrix}$.`,
                        t`The determinant is $42-36=6$, so $c_0=\frac{14\cdot7-6\cdot17}{6}=-\frac23$ and $c_1=\frac{3\cdot17-6\cdot7}{6}=\frac32$.`,
                        t`Fitted values: at $t=1$, $-\frac23+\frac32=\frac56$; at $t=2$, $-\frac23+3=\frac73$; at $t=3$, $-\frac23+\frac92=\frac{23}{6}$.`,
                        t`Residuals: $(1-\frac56,\,2-\frac73,\,4-\frac{23}{6})=(\frac16,-\frac13,\frac16)$.`,
                    ],
                    result: t`$\hat y=-\frac23+\frac32t$, fitted values $(\frac56,\frac73,\frac{23}{6})$, residual $(\frac16,-\frac13,\frac16)$.`,
                },
                {
                    title: "Line fit with a high intercept",
                    prompt: t`Fit a line $y=c_0+c_1t$ to the points $(0,2),(1,2),(2,5)$ by least squares. Compute the fitted values and the residual vector.`,
                    hint: t`Use the same design matrix as the original example but a different target vector.`,
                    steps: [
                        t`$A^TA=\begin{pmatrix}3&3\\3&5\end{pmatrix}$, and $A^Tb=\begin{pmatrix}2+2+5\\0+2+10\end{pmatrix}=\begin{pmatrix}9\\12\end{pmatrix}$.`,
                        t`With determinant $6$, $c_0=\frac{5\cdot9-3\cdot12}{6}=\frac32$ and $c_1=\frac{3\cdot12-3\cdot9}{6}=\frac32$.`,
                        t`Fitted values: at $t=0$, $\frac32$; at $t=1$, $3$; at $t=2$, $\frac92$.`,
                        t`Residuals: $(2-\frac32,\,2-3,\,5-\frac92)=(\frac12,-1,\frac12)$.`,
                    ],
                    result: t`$\hat y=\frac32+\frac32t$, fitted values $(\frac32,3,\frac92)$, residual $(\frac12,-1,\frac12)$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Projection onto a sloped line in R²",
                prompt: t`Project $v=(2,0)$ orthogonally onto the line $W=\operatorname{span}\{(1,2)\}$ in $\mathbb{R}^2$. Give $P_Wv$, the residual, the projection matrix $P_W$, and verify that the residual is orthogonal to $W$.`,
                hint: t`Use $P_Wv=\frac{\langle v,w\rangle}{\langle w,w\rangle}w$ with $w=(1,2)$, then form $\frac{ww^T}{w^Tw}$.`,
                steps: [
                    t`$\langle v,w\rangle=2\cdot1+0\cdot2=2$ and $\langle w,w\rangle=1+4=5$, so $P_Wv=\frac25(1,2)=(\frac25,\frac45)$.`,
                    t`The residual is $v-P_Wv=(2-\frac25,0-\frac45)=(\frac85,-\frac45)$.`,
                    t`The projection matrix is $P_W=\frac{1}{5}\begin{pmatrix}1&2\\2&4\end{pmatrix}$.`,
                    t`Orthogonality check: $\langle(\frac85,-\frac45),(1,2)\rangle=\frac85-\frac85=0$.`,
                ],
                result: t`$P_Wv=(\frac25,\frac45)$, residual $(\frac85,-\frac45)$, and $P_W=\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}$.`,
            },
            {
                title: "Projection onto a line in R³",
                prompt: t`Project $v=(1,2,1)$ orthogonally onto the line $W=\operatorname{span}\{(1,1,1)\}$ in $\mathbb{R}^3$. Give $P_Wv$, the residual, the projection matrix $P_W$, and verify that the residual is orthogonal to $W$.`,
                hint: t`Compute the scalar coefficient $\frac{v\cdot w}{w\cdot w}$ and multiply by $w$; the matrix is $\frac{ww^T}{w^Tw}$.`,
                steps: [
                    t`$\langle v,w\rangle=1+2+1=4$ and $\langle w,w\rangle=3$, so $P_Wv=\frac43(1,1,1)=(\frac43,\frac43,\frac43)$.`,
                    t`The residual is $v-P_Wv=(1-\frac43,2-\frac43,1-\frac43)=(-\frac13,\frac23,-\frac13)$.`,
                    t`The projection matrix is $P_W=\frac13\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$.`,
                    t`Orthogonality check: $\langle(-\frac13,\frac23,-\frac13),(1,1,1)\rangle=-\frac13+\frac23-\frac13=0$.`,
                ],
                result: t`$P_Wv=(\frac43,\frac43,\frac43)$, residual $(-\frac13,\frac23,-\frac13)$, and $P_W=\frac13\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$.`,
            },
            {
                title: "Projection onto a negative-slope line",
                prompt: t`Project $v=(1,3)$ orthogonally onto the line $W=\operatorname{span}\{(1,-1)\}$ in $\mathbb{R}^2$. Give $P_Wv$, the residual, the projection matrix $P_W$, and verify that the residual is orthogonal to $W$.`,
                hint: t`The inner product with $(1,-1)$ can be negative; keep the sign when forming the projection.`,
                steps: [
                    t`$\langle v,w\rangle=1\cdot1+3\cdot(-1)=-2$ and $\langle w,w\rangle=2$, so $P_Wv=\frac{-2}{2}(1,-1)=(-1,1)$.`,
                    t`The residual is $v-P_Wv=(1+1,3-1)=(2,2)$.`,
                    t`The projection matrix is $P_W=\frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$.`,
                    t`Orthogonality check: $\langle(2,2),(1,-1)\rangle=2-2=0$.`,
                ],
                result: t`$P_Wv=(-1,1)$, residual $(2,2)$, and $P_W=\frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$.`,
            },
        ],
        pitfalls: [
            t`The formula $A(A^TA)^{-1}A^T$ assumes $A$ has full column rank; if columns are dependent, $A^TA$ is singular and you need an orthonormal basis or the pseudoinverse.`,
            t`Always check the residual condition $A^Tr=0$; a sign error in projection or normal equations shows up immediately because the residual will not be orthogonal to the column space.`,
            t`Projection is onto the span of the columns, not onto the nullspace: mixing up $A$ and its orthogonal complement gives the wrong subspace and the complement of the desired residual.`,
        ],
        coding: [
            {
                title: "Coding lab: Projection onto a line",
                prompt: t`Implement solve(v, w) for real vectors of equal length with $w\ne0$. Return (projection, residual), where projection is $P_Wv$ for $W=\operatorname{span}\{w\}$ and residual is $v-P_Wv$, each as a tuple of floats rounded to 6 decimals. Return None if $w$ is the zero vector.`,
                language: "python",
                starter: t`def solve(v, w):
    # Return (projection, residual) as rounded tuples, or None
    pass
`,
                solution: t`def solve(v, w):
    ww = sum(x * x for x in w)
    if ww == 0.0:
        return None
    t = sum(a * b for a, b in zip(v, w)) / ww
    proj = [t * b for b in w]
    res = [a - p for a, p in zip(v, proj)]
    return (tuple(round(x, 6) for x in proj), tuple(round(x, 6) for x in res))
`,
                hint: t`Compute $t=\langle v,w\rangle/\langle w,w\rangle$, set projection $=tw$, and subtract from $v$.`,
                checks: [
                    t`Returns None when the direction vector $w$ is zero.`,
                    t`Uses the scalar coefficient $\langle v,w\rangle/\langle w,w\rangle$.`,
                    t`solve((2, 0), (1, 1)) returns ((1.0, 1.0), (1.0, -1.0)).`,
                ],
            },
            {
                title: "Coding lab: Least-squares line fit",
                prompt: t`Implement solve(ts, ys) for data with at least two distinct $t$ values. Fit $y=c_0+c_1t$ by least squares using the normal equations and return (round(c0, 6), round(c1, 6)). Return None if the design matrix is singular (fewer than two distinct $t$ values).`,
                language: "python",
                starter: t`def solve(ts, ys):
    # Return (c0, c1) rounded to 6 decimals, or None
    pass
`,
                solution: t`def solve(ts, ys):
    n = len(ts)
    s1 = sum(t for t in ts)
    s2 = sum(t * t for t in ts)
    sy = sum(y for y in ys)
    sty = sum(t * y for t, y in zip(ts, ys))
    det = n * s2 - s1 * s1
    if abs(det) < 1e-12:
        return None
    c0 = (sy * s2 - s1 * sty) / det
    c1 = (n * sty - s1 * sy) / det
    return (round(c0, 6), round(c1, 6))
`,
                hint: t`Form the normal equations with $n$, $\sum t$, $\sum t^2$, $\sum y$ and $\sum ty$, then solve the $2\times2$ system by its determinant.`,
                checks: [
                    t`Uses the five sufficient sums of the normal equations.`,
                    t`Returns None when all $t$ values coincide.`,
                    t`solve([0, 1, 2], [1, 2, 2]) returns (1.166667, 0.5).`,
                ],
            },
            {
                title: "Coding lab: Projection onto an orthonormal basis",
                prompt: t`Implement solve(basis, v) for a list of orthonormal vectors in $\mathbb{R}^n$ and a vector $v$. Return (projection, residual_norm), with projection as a tuple rounded to 6 decimals and residual_norm rounded to 6 decimals. An empty basis gives the zero projection and $\|v\|_2$.`,
                language: "python",
                starter: t`import math

def solve(basis, v):
    # Return (projection tuple, residual_norm), both rounded
    pass
`,
                solution: t`import math

def solve(basis, v):
    n = len(v)
    proj = [0.0] * n
    for q in basis:
        c = sum(a * b for a, b in zip(v, q))
        for i in range(n):
            proj[i] += c * q[i]
    res = [a - p for a, p in zip(v, proj)]
    rn = math.sqrt(sum(x * x for x in res))
    return (tuple(round(x, 6) for x in proj), round(rn, 6))
`,
                hint: t`Sum $\langle q,v\rangle q$ over the orthonormal basis vectors, then take the Euclidean norm of $v$ minus that sum.`,
                checks: [
                    t`Uses one inner product per basis vector.`,
                    t`Handles an empty basis by returning a zero vector and the norm of $v$.`,
                    t`solve([(1, 0, 0), (0, 1, 0)], (3, 4, 5)) returns ((3.0, 4.0, 0.0), 5.0).`,
                ],
            },
            {
                title: "Coding lab: Projection matrix onto a line",
                prompt: t`Implement solve(w) for a nonzero vector $w\in\mathbb{R}^n$. Return the orthogonal projection matrix onto $\operatorname{span}\{w\}$ as a list of $n$ rows, each a list of floats rounded to 6 decimals, using $P=\frac{ww^T}{w^Tw}$. Return None if $w$ is zero.`,
                language: "python",
                starter: t`def solve(w):
    # Return the projection matrix as rounded rows, or None
    pass
`,
                solution: t`def solve(w):
    ww = sum(x * x for x in w)
    if ww == 0.0:
        return None
    return [[round((a * b) / ww, 6) for b in w] for a in w]
`,
                hint: t`Compute the denominator $w^Tw$ once, then fill entry $(i,j)$ with $w_iw_j/(w^Tw)$.`,
                checks: [
                    t`Returns None for the zero vector.`,
                    t`Returns an $n\times n$ matrix of rounded floats.`,
                    t`solve([1, 1]) returns [[0.5, 0.5], [0.5, 0.5]].`,
                ],
            },
        ],
    },
    "L5.5": {
        bridge: {
            intro: t`Every subspace of an inner product space has a perpendicular companion: the set of vectors orthogonal to all of it. This lesson computes orthogonal complements, decomposes the ambient space as a direct sum, reads the four fundamental subspaces of a matrix, and measures the distance from a point to a subspace. It builds on orthogonality, projections, and the rank–nullity theorem.`,
            assumes: [
                t`You can compute dot products and solve small linear systems.`,
                t`You know what a subspace, span, basis and dimension are.`,
                t`You know the rank–nullity theorem $\dim\operatorname{null}(A)+\dim\operatorname{row}(A)=n$.`,
                t`You can project a vector onto a line or hyperplane using a normal vector.`,
            ],
            glossary: [
                { term: "Orthogonal complement", meaning: t`$W^\perp=\{v:\langle v,w\rangle=0\text{ for all }w\in W\}$, the set of vectors perpendicular to all of $W$.` },
                { term: "Direct sum", meaning: t`$V=W\oplus W^\perp$: every $v\in V$ decomposes uniquely as $w+w^\perp$ with $w\in W$ and $w^\perp\in W^\perp$.` },
                { term: "Four fundamental subspaces", meaning: t`The column space $\operatorname{col}(A)$, row space $\operatorname{row}(A)$, nullspace $\operatorname{null}(A)$ and left nullspace $\operatorname{null}(A^T)$.` },
                { term: "Hyperplane", meaning: t`A subspace of codimension one, written $\{x:n\cdot x=0\}$ for a nonzero normal vector $n$.` },
                { term: "Distance to a subspace", meaning: t`$\operatorname{dist}(v,W)=\min_{w\in W}\|v-w\|=\|v-P_Wv\|=\|P_{W^\perp}v\|$.` },
            ],
            check: {
                question: t`For $W=\{(x,y,z): x-y=0\}$ in $\mathbb{R}^3$, find $W^\perp$ and the distance from $v=(1,2,3)$ to $W$.`,
                answer: t`The equation is $n\cdot(x,y,z)=0$ with $n=(1,-1,0)$, so $W^\perp=\operatorname{span}\{(1,-1,0)\}$. The distance is $\frac{|n\cdot v|}{\|n\|}=\frac{|1-2|}{\sqrt2}=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$.`,
            },
        },
        deepDive: [
            {
                heading: "Decompose first, then measure distance",
                paragraphs: [
                    t`For any subspace $W$ of a finite-dimensional inner product space $V$, $W^\perp$ is a subspace and $W\cap W^\perp=\{0\}$: a vector in both must satisfy $\langle w,w\rangle=0$, hence $w=0$. Dimension counting gives $V=W\oplus W^\perp$ and $\dim W+\dim W^\perp=\dim V$. Concretely, if the columns of $A$ span $W$ and $A$ has full column rank, then $P_Wv=A(A^TA)^{-1}A^Tv$; in general an orthonormal basis $\{q_i\}$ of $W$ gives $P_Wv=\sum_i\langle q_i,v\rangle q_i$ and $P_{W^\perp}v=v-P_Wv$.`,
                    t`The distance from $v$ to $W$ is $\|v-P_Wv\|=\|P_{W^\perp}v\|$, because $P_Wv$ is the closest point in $W$. For a hyperplane $W=\{x:n\cdot x=0\}$ the complement is the line $\operatorname{span}\{n\}$, giving the compact formula $\operatorname{dist}(v,W)=\frac{|n\cdot v|}{\|n\|}$. More generally, for a codimension-$k$ subspace described by independent equations $Bx=0$, the distance is the norm of the projection onto the row space of $B$. These formulas are used for least-squares residuals, constraint violation measures and separating hyperplanes.`,
                ],
            },
            {
                heading: "The fundamental theorem organizes $A$",
                paragraphs: [
                    t`For an $m\times n$ matrix $A$, the column space $\operatorname{col}(A)\subseteq\mathbb{R}^m$ and the nullspace $\operatorname{null}(A)\subseteq\mathbb{R}^n$ are linked by the identity $\operatorname{col}(A)^\perp=\operatorname{null}(A^T)$. Indeed, $y\perp Ax$ for every $x$ iff $A^Ty=0$. Similarly, $\operatorname{row}(A)^\perp=\operatorname{null}(A)$. Hence $\mathbb{R}^m=\operatorname{col}(A)\oplus\operatorname{null}(A^T)$ and $\mathbb{R}^n=\operatorname{row}(A)\oplus\operatorname{null}(A)$. If $r=\operatorname{rank}(A)$, then $\dim\operatorname{col}(A)=\dim\operatorname{row}(A)=r$, $\dim\operatorname{null}(A)=n-r$, and $\dim\operatorname{null}(A^T)=m-r$.`,
                    t`These four subspaces describe what a linear map does: $A$ maps $\operatorname{row}(A)$ isomorphically onto $\operatorname{col}(A)$ and kills $\operatorname{null}(A)$, while the left nullspace carries the compatibility conditions for $Ax=b$. The normal equations $A^TAx=A^Tb$ are solvable precisely because $b-Ax\in\operatorname{col}(A)^\perp=\operatorname{null}(A^T)$ for the least-squares residual. For square matrices, invertibility means all four complementary dimensions collapse: $\operatorname{null}(A)=\operatorname{null}(A^T)=\{0\}$ and $\operatorname{col}(A)=\operatorname{row}(A)=\mathbb{R}^n$.`,
                ],
            },
        ],
        exampleVariants: {
            "Complement and distance to a hyperplane": [
                {
                    title: "Complement and distance for a tilted plane",
                    prompt: t`Let $W=\{(x,y,z)\in\mathbb{R}^3: 2x-y+z=0\}$. Find $W^\perp$ and the distance from $v=(1,1,1)$ to $W$.`,
                    hint: t`Read the normal vector from the coefficients of the defining equation and use the hyperplane distance formula.`,
                    steps: [
                        t`The defining equation is $n\cdot(x,y,z)=0$ with $n=(2,-1,1)$, so $W^\perp=\operatorname{span}\{(2,-1,1)\}$.`,
                        t`$n\cdot v=2\cdot1-1\cdot1+1\cdot1=2$, and $\|n\|=\sqrt{4+1+1}=\sqrt6$.`,
                        t`Distance $=\frac{|n\cdot v|}{\|n\|}=\frac{2}{\sqrt6}=\frac{\sqrt6}{3}\approx0.816497$.`,
                        t`The closest point is $v-\frac{n\cdot v}{\|n\|^2}n=(1,1,1)-\frac{2}{6}(2,-1,1)=(\frac13,\frac43,\frac23)$, which satisfies $2x-y+z=0$.`,
                    ],
                    result: t`$W^\perp=\operatorname{span}\{(2,-1,1)\}$ and $\operatorname{dist}(v,W)=\frac{\sqrt6}{3}\approx0.816497$.`,
                },
                {
                    title: "Complement and distance for a plane with normal length three",
                    prompt: t`Let $W=\{(x,y,z)\in\mathbb{R}^3: x+2y-2z=0\}$. Find $W^\perp$ and the distance from $v=(3,0,0)$ to $W$.`,
                    hint: t`The normal vector is $(1,2,-2)$; its Euclidean norm is an integer.`,
                    steps: [
                        t`For $n=(1,2,-2)$, the hyperplane is $n\cdot x=0$, so $W^\perp=\operatorname{span}\{(1,2,-2)\}$.`,
                        t`$n\cdot v=3$ and $\|n\|=\sqrt{1+4+4}=3$, so the distance is $\frac{3}{3}=1$.`,
                        t`The projection onto $W$ is $v-\frac{n\cdot v}{\|n\|^2}n=(3,0,0)-\frac{3}{9}(1,2,-2)=(\frac83,-\frac23,\frac23)$.`,
                        t`Check the defining equation $x+2y-2z$ at the projection: $\frac83+2(-\frac23)-2(\frac23)=\frac83-\frac43-\frac43=0$.`,
                    ],
                    result: t`$W^\perp=\operatorname{span}\{(1,2,-2)\}$ and $\operatorname{dist}(v,W)=1$; the projection is $(\frac83,-\frac23,\frac23)$.`,
                },
                {
                    title: "Complement and distance to the coordinate plane",
                    prompt: t`Let $W=\{(x,y,z)\in\mathbb{R}^3: z=0\}$. Find $W^\perp$ and the distance from $v=(1,2,5)$ to $W$.`,
                    hint: t`The plane is the $xy$-plane, so its perpendicular direction is the $z$-axis.`,
                    steps: [
                        t`The equation $z=0$ is $n\cdot(x,y,z)=0$ with $n=(0,0,1)$, so $W^\perp=\operatorname{span}\{(0,0,1)\}$.`,
                        t`The distance from $(1,2,5)$ to the $xy$-plane is the absolute $z$-coordinate, $|5|=5$.`,
                        t`The nearest point is the projection $(1,2,0)$, and the residual $(0,0,5)$ lies in $W^\perp$.`,
                    ],
                    result: t`$W^\perp=\operatorname{span}\{(0,0,1)\}$ and $\operatorname{dist}(v,W)=5$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Orthogonal complement of a coordinate-tilted plane",
                prompt: t`Let $W=\operatorname{span}\{(1,0,1),(0,1,1)\}\subseteq\mathbb{R}^3$. Find a basis of $W^\perp$ and verify that $\dim W+\dim W^\perp=3$.`,
                hint: t`A normal vector $n=(a,b,c)$ must satisfy $a+c=0$ and $b+c=0$; solve those two equations.`,
                steps: [
                    t`The two spanning vectors are linearly independent, so $\dim W=2$.`,
                    t`Orthogonality to $(1,0,1)$ gives $a+c=0$; orthogonality to $(0,1,1)$ gives $b+c=0$. Thus $a=b=-c$, so $n$ is a scalar multiple of $(1,1,-1)$.`,
                    t`Check: $(1,1,-1)\cdot(1,0,1)=0$ and $(1,1,-1)\cdot(0,1,1)=0$, so $W^\perp=\operatorname{span}\{(1,1,-1)\}$.`,
                    t`Therefore $\dim W^\perp=1$ and $2+1=3=\dim\mathbb{R}^3$.`,
                ],
                result: t`$W^\perp=\operatorname{span}\{(1,1,-1)\}$, with $\dim W=2$, $\dim W^\perp=1$, and $2+1=3$.`,
            },
            {
                title: "Orthogonal complement of another span in R³",
                prompt: t`Let $W=\operatorname{span}\{(1,1,0),(0,1,1)\}\subseteq\mathbb{R}^3$. Find a basis of $W^\perp$ and verify that $\dim W+\dim W^\perp=3$.`,
                hint: t`Set $n\cdot(1,1,0)=0$ and $n\cdot(0,1,1)=0$, then solve for the entries of $n$.`,
                steps: [
                    t`The two spanning vectors are not scalar multiples, so $\dim W=2$.`,
                    t`Write $n=(a,b,c)$. The conditions are $a+b=0$ and $b+c=0$, so $a=-b$ and $c=-b$; hence $n$ is a multiple of $(1,-1,1)$.`,
                    t`Verify: $(1,-1,1)\cdot(1,1,0)=0$ and $(1,-1,1)\cdot(0,1,1)=0$, so $W^\perp=\operatorname{span}\{(1,-1,1)\}$.`,
                    t`Dimension count: $\dim W=2$ and $\dim W^\perp=1$, so $2+1=3=\dim\mathbb{R}^3$.`,
                ],
                result: t`$W^\perp=\operatorname{span}\{(1,-1,1)\}$, with $\dim W=2$, $\dim W^\perp=1$, and $2+1=3$.`,
            },
            {
                title: "Orthogonal complement of a coordinate plane span",
                prompt: t`Let $W=\operatorname{span}\{(1,0,0),(0,1,1)\}\subseteq\mathbb{R}^3$. Find a basis of $W^\perp$ and verify that $\dim W+\dim W^\perp=3$.`,
                hint: t`The normal vector must have first coordinate zero and be orthogonal to $(0,1,1)$.`,
                steps: [
                    t`The vectors $(1,0,0)$ and $(0,1,1)$ are independent, so $\dim W=2$.`,
                    t`Let $n=(a,b,c)$. Orthogonality to $(1,0,0)$ gives $a=0$, and orthogonality to $(0,1,1)$ gives $b+c=0$.`,
                    t`Thus $n=(0,b,-b)$ is a multiple of $(0,1,-1)$, so $W^\perp=\operatorname{span}\{(0,1,-1)\}$.`,
                    t`The dimensions are $\dim W=2$ and $\dim W^\perp=1$, giving $2+1=3=\dim\mathbb{R}^3$.`,
                ],
                result: t`$W^\perp=\operatorname{span}\{(0,1,-1)\}$, with $\dim W=2$, $\dim W^\perp=1$, and $2+1=3$.`,
            },
        ],
        pitfalls: [
            t`The orthogonal complement is taken inside the ambient space: for a subspace $W\subseteq\mathbb{R}^3$, $\dim W+\dim W^\perp=3$, not $2$, and $W^\perp$ is not a subspace of a lower-dimensional space.`,
            t`For a rectangular matrix, $\operatorname{row}(A)\subseteq\mathbb{R}^n$ and $\operatorname{col}(A)\subseteq\mathbb{R}^m$ live in different spaces; their orthogonal complements are $\operatorname{null}(A)$ and $\operatorname{null}(A^T)$ respectively.`,
            t`The hyperplane distance formula is $\frac{|n\cdot v|}{\|n\|}$ for a hyperplane through the origin; dropping the absolute value can report a negative distance.`,
        ],
        coding: [
            {
                title: "Coding lab: Orthogonal complement in R²",
                prompt: t`Implement solve(w) for a nonzero vector $w=(a,b)\in\mathbb{R}^2$. Return a unit vector orthogonal to $w$ as a tuple of two floats rounded to 6 decimals, using $(-b,a)/\|w\|$. Return None if $w$ is the zero vector.`,
                language: "python",
                starter: t`import math

def solve(w):
    # Return unit orthogonal vector as rounded tuple, or None
    pass
`,
                solution: t`import math

def solve(w):
    a, b = w
    n = math.sqrt(a * a + b * b)
    if n == 0.0:
        return None
    return (round(-b / n, 6), round(a / n, 6))
`,
                hint: t`Rotate the vector by 90 degrees to $(-b,a)$, then divide by its Euclidean norm.`,
                checks: [
                    t`Returns None for the zero vector.`,
                    t`Normalizes the rotated vector to unit length.`,
                    t`solve((3, 4)) returns (-0.8, 0.6); solve((1, 0)) returns (0.0, 1.0).`,
                ],
            },
            {
                title: "Coding lab: Distance and projection to a hyperplane",
                prompt: t`Implement solve(n, v) for a nonzero normal vector $n$ and vector $v$ in $\mathbb{R}^d$. For the hyperplane $W=\{x:n\cdot x=0\}$, return (distance, projection), where distance is the Euclidean distance from $v$ to $W$ rounded to 6 decimals and projection is $P_Wv$ as a tuple of floats rounded to 6 decimals. Return None if $n$ is zero.`,
                language: "python",
                starter: t`import math

def solve(n, v):
    # Return (distance, projection tuple), both rounded, or None
    pass
`,
                solution: t`import math

def solve(n, v):
    nn = sum(x * x for x in n)
    if nn == 0.0:
        return None
    nv = sum(a * b for a, b in zip(n, v))
    coeff = nv / nn
    proj = [b - coeff * a for a, b in zip(n, v)]
    dist = abs(nv) / math.sqrt(nn)
    return (round(dist, 6), tuple(round(x, 6) for x in proj))
`,
                hint: t`Project onto the normal line: $P_Wv=v-\frac{n\cdot v}{n\cdot n}n$, and the distance is $|n\cdot v|/\|n\|$.`,
                checks: [
                    t`Returns None when the normal vector is zero.`,
                    t`Subtracts the normal component from $v$ to get $P_Wv$.`,
                    t`solve((1, 1, 1), (1, 2, 3)) returns (3.464102, (-1.0, 0.0, 1.0)).`,
                ],
            },
            {
                title: "Coding lab: Cross-product normal in R³",
                prompt: t`Implement solve(a, b) for two vectors in $\mathbb{R}^3$. Return their cross product $a\times b$ as a tuple rounded to 6 decimals. Return None if the cross product has norm at most $10^{-12}$ (the vectors are parallel or one is zero).`,
                language: "python",
                starter: t`import math

def solve(a, b):
    # Return cross product tuple rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(a, b):
    cx = a[1] * b[2] - a[2] * b[1]
    cy = a[2] * b[0] - a[0] * b[2]
    cz = a[0] * b[1] - a[1] * b[0]
    if math.sqrt(cx * cx + cy * cy + cz * cz) <= 1e-12:
        return None
    return (round(cx, 6), round(cy, 6), round(cz, 6))
`,
                hint: t`Use $a\times b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)$ and test the norm before returning.`,
                checks: [
                    t`Computes the three cross-product components with the standard formula.`,
                    t`Returns None for parallel vectors or a zero input.`,
                    t`solve((1, 1, 1), (1, -1, 0)) returns (1.0, 1.0, -2.0).`,
                ],
            },
            {
                title: "Coding lab: Dimensions of the four subspaces",
                prompt: t`Implement solve(A) for an $m\times n$ matrix $A$ given as a list of rows. Compute the rank over the reals by Gaussian elimination with tolerance $10^{-9}$, and return the tuple (rank, dim_col, dim_row, dim_null, dim_left_null).`,
                language: "python",
                starter: t`def solve(A):
    # Return (rank, dim_col, dim_row, dim_null, dim_left_null)
    pass
`,
                solution: t`def solve(A):
    if not A or not A[0]:
        return (0, 0, 0, 0, 0)
    m = len(A)
    n = len(A[0])
    M = [[float(x) for x in row] for row in A]
    rank = 0
    for col in range(n):
        pivot = None
        for r in range(rank, m):
            if abs(M[r][col]) > 1e-9:
                pivot = r
                break
        if pivot is None:
            continue
        M[rank], M[pivot] = M[pivot], M[rank]
        pv = M[rank][col]
        for r in range(rank + 1, m):
            factor = M[r][col] / pv
            if factor != 0.0:
                for c in range(col, n):
                    M[r][c] -= factor * M[rank][c]
        rank += 1
        if rank == m:
            break
    return (rank, rank, rank, n - rank, m - rank)
`,
                hint: t`Reduce $A$ to row-echelon form with partial pivoting; then $\dim\operatorname{col}=\dim\operatorname{row}=\operatorname{rank}$, $\dim\operatorname{null}=n-\operatorname{rank}$, and $\dim\operatorname{null}(A^T)=m-\operatorname{rank}$.`,
                checks: [
                    t`Uses tolerance $10^{-9}$ to test pivot entries.`,
                    t`Returns five non-negative integers.`,
                    t`solve([[1, 2, 3], [2, 4, 6]]) returns (1, 1, 1, 2, 1); solve([[1, 0], [0, 1]]) returns (2, 2, 2, 0, 0).`,
                ],
            },
        ],
    },
    "C5": {
        bridge: {
            intro: t`This checkpoint combines the module's main tools: inner products, Cauchy–Schwarz, norms, Gram–Schmidt and QR, projections, least squares and orthogonal complements. It also connects them to regularization geometry, where the choice of norm changes the shape of the penalty. Work through each calculation and justify the orthogonality claims rather than relying on the final formula alone.`,
            assumes: [
                t`You can compute inner products, norms and projections in $\mathbb{R}^2$ and $\mathbb{R}^3$.`,
                t`You can solve small linear systems and perform Gram–Schmidt or least squares by normal equations.`,
                t`You know the Cauchy–Schwarz and triangle inequalities, and the dimension identity for orthogonal complements.`,
                t`You can compute determinants of $2\times2$ matrices and recognize $\ell_1$ and $\ell_2$ unit-ball shapes.`,
            ],
            glossary: [
                { term: "Projection onto a plane", meaning: t`For a plane $W=\{x:n\cdot x=0\}$, subtract the projection onto the normal line: $P_Wv=v-\frac{n\cdot v}{n\cdot n}n$.` },
                { term: "Residual norm", meaning: t`The distance $\|v-P_Wv\|$ from $v$ to $W$, equal to the norm of the projection onto $W^\perp$.` },
                { term: "Ridge regularization", meaning: t`Adding a penalty $\lambda\|\theta\|_2^2$ to a least-squares objective, yielding smooth shrinkage toward zero.` },
                { term: "Lasso regularization", meaning: t`Adding a penalty $\lambda\|\theta\|_1$, whose diamond-shaped unit ball promotes sparse coefficient vectors.` },
                { term: "Fundamental theorem of linear algebra", meaning: t`The orthogonal decompositions $\mathbb{R}^n=\operatorname{row}(A)\oplus\operatorname{null}(A)$ and $\mathbb{R}^m=\operatorname{col}(A)\oplus\operatorname{null}(A^T)$.` },
            ],
            check: {
                question: t`Solve the least-squares problem $Ax=b$ for $A=\begin{pmatrix}1&0\\1&1\end{pmatrix}$ and $b=(1,3)$.`,
                answer: t`$A^TA=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ and $A^Tb=(4,3)$. Solving gives $x=(1,2)$ with zero residual, because $b$ lies in the column space of $A$.`,
            },
        },
        deepDive: [
            {
                heading: "Orthogonality unifies the module",
                paragraphs: [
                    t`An inner product gives all at once a norm, an angle and a test for orthogonality. Cauchy–Schwarz bounds inner products and yields the triangle inequality; Pythagoras follows by expanding $\|u+v\|^2$ when $\langle u,v\rangle=0$. A subspace $W$ and its orthogonal complement satisfy $V=W\oplus W^\perp$, and projections split each vector into its parts in $W$ and $W^\perp$. Gram–Schmidt is the algorithmic version of this decomposition: it produces an orthonormal basis by repeatedly removing projections, and QR records those coefficients in an upper-triangular matrix whose columns are the projected pieces.`,
                    t`For matrices, orthogonality becomes the pairing between row spaces and nullspaces. The normal equations $A^TAx=A^Tb$ say exactly that the residual $b-Ax$ lies in $\operatorname{col}(A)^\perp=\operatorname{null}(A^T)$. Checking $A^Tr=0$ therefore verifies both a least-squares solution and hand arithmetic. When columns are dependent or the system is underdetermined, the pseudoinverse $A^+=V\Sigma^+U^T$ selects the minimum-norm solution, and the SVD makes the four subspaces visible as the spans of the left and right singular vectors.`,
                ],
            },
            {
                heading: "Norm geometry explains regularization",
                paragraphs: [
                    t`For an orthogonal design, regularized least squares separates coordinate by coordinate. Ridge regression minimizes $\|X\theta-y\|^2+\lambda\|\theta\|^2$ and gives $\hat\theta_i=\theta_i/(1+\lambda)$, shrinking every coefficient smoothly without setting any exactly to zero. Its constraint region $\|\theta\|_2\le r$ is a disk or sphere, so the optimum is generally a balanced direction with all coordinates nonzero. Lasso minimizes $\|X\theta-y\|^2+\lambda\|\theta\|_1$ and gives soft thresholding $\operatorname{sign}(\theta_i)\max(|\theta_i|-\lambda,0)$ in the orthogonal case; the diamond $\|\theta\|_1\le r$ has corners on the axes, where sparsity occurs.`,
                    t`Geometrically, regularization replaces the unconstrained least-squares optimum by a point where an objective contour first touches the constraint ball. A smooth round $\ell_2$ ball typically touches at a generic point, while the flat faces and sharp corners of the $\ell_1$ ball make contact at corners likely, zeroing coordinates. Larger $\lambda$ shrinks more strongly; as $\lambda\to\infty$ the ridge solution tends to zero and lasso also collapses to zero once $\lambda$ exceeds the largest coordinate. These are exactly the geometry-of-norms lessons applied to model fitting, and they explain why feature selection often pairs with $\ell_1$ penalties while stability and shrinkage pair with $\ell_2$.`,
                ],
            },
        ],
        exampleVariants: {
            "Projection, orthogonality and residual norm": [
                {
                    title: "Projection onto the sum-zero plane from the positive octant",
                    prompt: t`Project $v=(2,1,1)$ onto the plane $W=\{(x,y,z):x+y+z=0\}$, verify the residual is orthogonal to $W$, and compute the distance.`,
                    hint: t`The normal is $n=(1,1,1)$; subtract the normal projection from $v$.`,
                    steps: [
                        t`Here $n\cdot v=2+1+1=4$ and $\|n\|^2=3$, so $P_{W^\perp}v=\frac43(1,1,1)=(\frac43,\frac43,\frac43)$.`,
                        t`Thus $P_Wv=v-P_{W^\perp}v=(2-\frac43,1-\frac43,1-\frac43)=(\frac23,-\frac13,-\frac13)$.`,
                        t`Residual $r=(2,1,1)-(\frac23,-\frac13,-\frac13)=(\frac43,\frac43,\frac43)$. It is orthogonal to $W$: for any $w$ with sum zero, $r\cdot w=\frac43(w_1+w_2+w_3)=0$; for a basis, check $(1,-1,0)$ and $(1,0,-1)$ give zero.`,
                        t`Distance $\|r\|=\sqrt{3\cdot(\frac43)^2}=\frac{4}{\sqrt3}=\frac{4\sqrt3}{3}\approx2.309401$.`,
                    ],
                    result: t`$P_Wv=(\frac23,-\frac13,-\frac13)$, residual $(\frac43,\frac43,\frac43)\perp W$, distance $\frac{4\sqrt3}{3}\approx2.309401$.`,
                },
                {
                    title: "Projection onto the sum-zero plane for a mixed vector",
                    prompt: t`Project $v=(2,-1,0)$ onto the plane $W=\{(x,y,z):x+y+z=0\}$, verify the residual is orthogonal to $W$, and compute the distance.`,
                    hint: t`The sum of the coordinates is small, so the distance should be small as well.`,
                    steps: [
                        t`$n\cdot v=2-1+0=1$ and $\|n\|^2=3$, so $P_{W^\perp}v=\frac13(1,1,1)$.`,
                        t`$P_Wv=v-P_{W^\perp}v=(2-\frac13,-1-\frac13,0-\frac13)=(\frac53,-\frac43,-\frac13)$.`,
                        t`Residual $r=(\frac13,\frac13,\frac13)$; its dot product with $(1,1,1)$ is $1$, so it lies in $W^\perp$, and with any $w\in W$ it is $\frac13(w_1+w_2+w_3)=0$.`,
                        t`Distance $\|r\|=\sqrt{3\cdot\frac19}=\frac{1}{\sqrt3}=\frac{\sqrt3}{3}\approx0.577350$.`,
                    ],
                    result: t`$P_Wv=(\frac53,-\frac43,-\frac13)$, residual $(\frac13,\frac13,\frac13)\perp W$, distance $\frac{\sqrt3}{3}\approx0.577350$.`,
                },
                {
                    title: "Projection onto a differently tilted plane",
                    prompt: t`Project $v=(1,2,3)$ onto the plane $W=\{(x,y,z):x-2y+2z=0\}$, verify the residual is orthogonal to $W$, and compute the distance.`,
                    hint: t`The normal vector is $n=(1,-2,2)$ with norm $3$.`,
                    steps: [
                        t`$n\cdot v=1-4+6=3$ and $\|n\|^2=1+4+4=9$, so $P_{W^\perp}v=\frac{3}{9}(1,-2,2)=(\frac13,-\frac23,\frac23)$.`,
                        t`$P_Wv=v-P_{W^\perp}v=(1-\frac13,2+\frac23,3-\frac23)=(\frac23,\frac83,\frac73)$.`,
                        t`Residual $r=(\frac13,-\frac23,\frac23)$. A basis of $W$ is $(2,1,0)$ and $(-2,0,1)$; $r\cdot(2,1,0)=\frac23-\frac23=0$ and $r\cdot(-2,0,1)=-\frac23+\frac23=0$, so $r\perp W$.`,
                        t`Distance $\|r\|=\sqrt{\frac19+\frac49+\frac49}=1$.`,
                    ],
                    result: t`$P_Wv=(\frac23,\frac83,\frac73)$, residual $(\frac13,-\frac23,\frac23)\perp W$, distance $1$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Reverse triangle inequality from Cauchy–Schwarz",
                prompt: t`Using Cauchy–Schwarz, prove that $\big|\|u\|-\|v\|\big|\le\|u-v\|$ in a real inner product space, and state when equality holds for nonzero $u,v$.`,
                hint: t`Expand $\|u-v\|^2$ and bound $-2\langle u,v\rangle$ below using Cauchy–Schwarz.`,
                steps: [
                    t`Expand: $\|u-v\|^2=\|u\|^2-2\langle u,v\rangle+\|v\|^2$.`,
                    t`By Cauchy–Schwarz, $\langle u,v\rangle\le\|u\|\|v\|$, so $-2\langle u,v\rangle\ge-2\|u\|\|v\|$.`,
                    t`Therefore $\|u-v\|^2\ge\|u\|^2-2\|u\|\|v\|+\|v\|^2=(\|u\|-\|v\|)^2$.`,
                    t`Taking non-negative square roots gives $\|u-v\|\ge\big|\|u\|-\|v\|\big|$. Equality requires Cauchy–Schwarz equality with $\langle u,v\rangle\ge0$, so $u=cv$ with $c\ge0$.`,
                ],
                result: t`$\big|\|u\|-\|v\|\big|\le\|u-v\|$, with equality iff $u=cv$ for some $c\ge0$ (including zeros).`,
            },
            {
                title: "Triangle inequality for three vectors",
                prompt: t`Using Cauchy–Schwarz and the two-vector triangle inequality, prove $\|u+v+w\|\le\|u\|+\|v\|+\|w\|$ and state when equality holds.`,
                hint: t`Apply the two-vector triangle inequality to $(u+v)$ and $w$, and use Cauchy–Schwarz for $\|u+v\|$.`,
                steps: [
                    t`First, $\|u+v\|^2=\|u\|^2+2\langle u,v\rangle+\|v\|^2\le\|u\|^2+2\|u\|\|v\|+\|v\|^2=(\|u\|+\|v\|)^2$ using Cauchy–Schwarz, so $\|u+v\|\le\|u\|+\|v\|$.`,
                    t`Treat $u+v$ and $w$ as two vectors: $\|(u+v)+w\|\le\|u+v\|+\|w\|$.`,
                    t`Combine the two bounds: $\|u+v+w\|\le\|u\|+\|v\|+\|w\|$.`,
                    t`Equality requires equality in both steps, so $u,v$ are nonnegative multiples of one another and $w$ is a nonnegative multiple of $u+v$; hence all three nonzero vectors point in the same direction.`,
                ],
                result: t`$\|u+v+w\|\le\|u\|+\|v\|+\|w\|$, with equality iff $u,v,w$ are nonnegative scalar multiples of a common vector.`,
            },
            {
                title: "Equality condition for the triangle inequality",
                prompt: t`Using the Cauchy–Schwarz inequality, prove that for nonzero $u,v$ in a real inner product space, $\|u+v\|=\|u\|+\|v\|$ holds if and only if $v=cu$ for some $c>0$.`,
                hint: t`Square both sides, compare with the expansion of $\|u+v\|^2$, and use the equality case of Cauchy–Schwarz.`,
                steps: [
                    t`Squaring gives $\|u+v\|^2=\|u\|^2+2\langle u,v\rangle+\|v\|^2$, while $(\|u\|+\|v\|)^2=\|u\|^2+2\|u\|\|v\|+\|v\|^2$.`,
                    t`Equality of the squared norms is equivalent to $\langle u,v\rangle=\|u\|\|v\|$.`,
                    t`Since both sides are non-negative, this is exactly the equality case of Cauchy–Schwarz, which occurs iff $u$ and $v$ are linearly dependent; write $v=cu$.`,
                    t`Substituting $v=cu$ gives $\langle u,cu\rangle=c\|u\|^2$ and $\|u\|\|cu\|=|c|\|u\|^2$; equality forces $c>0$. Conversely, $v=cu$ with $c>0$ makes the expansions identical.`,
                ],
                result: t`$\|u+v\|=\|u\|+\|v\|$ iff $v=cu$ with $c>0$; equivalently the vectors point in the same direction.`,
            },
        ],
        pitfalls: [
            t`In projection onto a plane, subtracting the normal projection gives $P_Wv$; calling that same vector the residual reverses the sign and breaks orthogonality to $W$.`,
            t`Ridge and lasso penalties are not interchangeable: ridge uses $\theta_i/(1+\lambda)$ and keeps coordinates nonzero, while lasso uses soft thresholding and can set coordinates exactly to zero.`,
            t`A least-squares formula requiring $A^TA$ to be invertible assumes full column rank; check the residual condition $A^Tr=0$ and use a pseudoinverse or regularization when columns are dependent.`,
        ],
        coding: [
            {
                title: "Coding lab: Plane projection, residual and distance",
                prompt: t`Implement solve(v, n) for a nonzero normal vector $n$ and vector $v$ in $\mathbb{R}^d$. Let $W=\{x:n\cdot x=0\}$. Return (projection, residual, distance), where projection is $P_Wv$ and residual is $v-P_Wv$ as tuples of floats rounded to 6 decimals, and distance is the Euclidean distance from $v$ to $W$ rounded to 6 decimals. Return None if $n$ is zero.`,
                language: "python",
                starter: t`import math

def solve(v, n):
    # Return (projection, residual, distance) or None
    pass
`,
                solution: t`import math

def solve(v, n):
    nn = sum(x * x for x in n)
    if nn == 0.0:
        return None
    nv = sum(a * b for a, b in zip(v, n))
    coeff = nv / nn
    proj = [b - coeff * a for a, b in zip(v, n)]
    res = [b - p for b, p in zip(v, proj)]
    dist = abs(nv) / math.sqrt(nn)
    return (tuple(round(x, 6) for x in proj), tuple(round(x, 6) for x in res), round(dist, 6))
`,
                hint: t`Compute the normal component $\frac{n\cdot v}{n\cdot n}n$, subtract from $v$ for the projection, subtract again for the residual, and use $|n\cdot v|/\|n\|$ for the distance.`,
                checks: [
                    t`Returns None for a zero normal vector.`,
                    t`Projection and residual are rounded tuples; distance is a rounded float.`,
                    t`solve((1, 2, 2), (1, 1, 1)) returns ((-0.666667, 0.333333, 0.333333), (1.666667, 1.666667, 1.666667), 2.886751).`,
                ],
            },
            {
                title: "Coding lab: Cauchy–Schwarz cosine bound",
                prompt: t`Implement solve(u, v) for equal-length real vectors. Return $|\langle u,v\rangle|/(\|u\|_2\|v\|_2)$ rounded to 6 decimals, clamped to at most $1.0$. Return None if either vector is zero.`,
                language: "python",
                starter: t`import math

def solve(u, v):
    # Return the non-negative cosine bound rounded to 6 decimals, or None
    pass
`,
                solution: t`import math

def solve(u, v):
    nu = math.sqrt(sum(a * a for a in u))
    nv = math.sqrt(sum(b * b for b in v))
    if nu == 0.0 or nv == 0.0:
        return None
    value = abs(sum(a * b for a, b in zip(u, v))) / (nu * nv)
    return round(min(1.0, value), 6)
`,
                hint: t`Take the absolute inner product and divide by the product of Euclidean norms, guarding against zero vectors and clamping rounding overshoot.`,
                checks: [
                    t`Returns None if either vector is zero.`,
                    t`Uses the absolute inner product so the result lies in $[0,1]$.`,
                    t`solve((3, 4), (4, 3)) returns 0.96; solve((1, 0), (-1, 0)) returns 1.0.`,
                ],
            },
            {
                title: "Coding lab: Ridge regression closed form",
                prompt: t`Implement solve(X, y, lam) for an $m\times n$ design matrix $X$ given as a list of rows, target list $y$, and $\lambda\ge0$. Return the ridge solution $(X^TX+\lambda I)^{-1}X^Ty$ as a tuple of $n$ floats rounded to 6 decimals. Return None if the regularized system is singular.`,
                language: "python",
                starter: t`def solve(X, y, lam):
    # Return the ridge solution tuple rounded to 6 decimals, or None
    pass
`,
                solution: t`def solve(X, y, lam):
    m = len(X)
    n = len(X[0])
    A = [[sum(X[k][i] * X[k][j] for k in range(m)) + (lam if i == j else 0.0) for j in range(n)] for i in range(n)]
    b = [sum(X[k][i] * y[k] for k in range(m)) for i in range(n)]
    for col in range(n):
        pivot = max(range(col, n), key=lambda r: abs(A[r][col]))
        if abs(A[pivot][col]) < 1e-12:
            return None
        A[col], A[pivot] = A[pivot], A[col]
        b[col], b[pivot] = b[pivot], b[col]
        pv = A[col][col]
        for j in range(col, n):
            A[col][j] /= pv
        b[col] /= pv
        for r in range(n):
            if r != col:
                factor = A[r][col]
                for j in range(col, n):
                    A[r][j] -= factor * A[col][j]
                b[r] -= factor * b[col]
    return tuple(round(x, 6) for x in b)
`,
                hint: t`Form $A=X^TX+\lambda I$ and $b=X^Ty$, then solve $A\theta=b$ by Gauss–Jordan elimination with partial pivoting.`,
                checks: [
                    t`Adds $\lambda$ only to the diagonal entries of $X^TX$.`,
                    t`Returns None when a pivot vanishes.`,
                    t`solve([[1, 0], [1, 1], [1, 2]], [1, 2, 2], 0) returns (1.166667, 0.5); with lam=1 it returns (0.8, 0.6).`,
                ],
            },
            {
                title: "Coding lab: Lasso sparsity versus ridge",
                prompt: t`For an orthogonal design and coefficient vector $\theta$, ridge applies $\theta_i/(1+\lambda)$ and lasso applies $\operatorname{sign}(\theta_i)\max(|\theta_i|-\lambda,0)$. Implement solve(theta, lam) for $\lambda\ge0$. Return (ridge_tuple, lasso_tuple, nonzero_count), where the two tuples contain floats rounded to 6 decimals and nonzero_count counts nonzero entries in the rounded lasso tuple.`,
                language: "python",
                starter: t`def solve(theta, lam):
    # Return (ridge_tuple, lasso_tuple, nonzero_count)
    pass
`,
                solution: t`def solve(theta, lam):
    ridge = [x / (1.0 + lam) for x in theta]
    lasso = []
    for x in theta:
        mag = max(abs(x) - lam, 0.0)
        sign = 1.0 if x > 0 else (-1.0 if x < 0 else 0.0)
        lasso.append(sign * mag)
    ridge_out = tuple(round(x, 6) for x in ridge)
    lasso_out = tuple(round(x, 6) for x in lasso)
    count = sum(1 for x in lasso_out if x != 0.0)
    return (ridge_out, lasso_out, count)
`,
                hint: t`Scale every entry for ridge; for lasso subtract $\lambda$ from the absolute value, clamp at zero, and restore the sign.`,
                checks: [
                    t`Ridge divides each entry by $1+\lambda$.`,
                    t`Lasso uses soft thresholding and clamps at zero before restoring the sign.`,
                    t`solve([2.0, -1.0, 0.2], 0.5) returns ((1.333333, -0.666667, 0.133333), (1.5, -0.5, 0.0), 2).`,
                ],
            },
        ],
    },
};
