import { callout, definition, example, formula, homework, interactive, list, p, quiz, table } from "@/lib/course/blocks";
import type { Lesson, Module } from "@/lib/course/types";

const t = String.raw;

const lessons: Lesson[] = [
    {
        id: "L1.1",
        slug: "real-numbers-and-inequalities",
        title: "Real Numbers, Inequalities & Logarithms",
        description: "The real line, intervals, absolute value, powers, exponentials and logarithms — the algebra that every later formula relies on.",
        durationMinutes: 18,
        level: "beginner",
        objectives: [
            t`Use order, intervals, absolute value and the triangle inequality geometrically.`,
            t`Solve linear, quadratic, absolute-value and logarithmic equations and inequalities.`,
            t`Use exponential/logarithmic identities, including the stable log-sum-exp rewrite.`,
        ],
        sections: [
            {
                id: "real-line",
                title: "The real line and absolute value",
                blocks: [
                    p(t`The real numbers $\mathbb{R}$ form an ordered line: between any two distinct reals there is another real, so there are no gaps. Rational numbers are dense in this line, but irrational numbers such as $\sqrt{2}$ and $\pi$ fill the remaining holes. An **interval** is a connected subset of the line, written with square brackets when an endpoint is included and parentheses when it is not.`),
                    definition("Absolute value", t`The absolute value of $x$ is its distance from the origin: $|x| = x$ if $x \ge 0$, and $|x| = -x$ if $x < 0$. More generally, $|x-a|$ is the distance between $x$ and $a$ on the number line.`, t`|x-a| \le r \iff a-r \le x \le a+r \quad (r \ge 0)`),
                    p(t`The last equivalence is the geometric reason behind absolute-value inequalities: $|x-a| \le r$ is a closed interval centred at $a$ with radius $r$. Two fundamental inequalities follow from distance:`),
                    formula(t`|x+y| \le |x| + |y|, \qquad \bigl||x| - |y|\bigr| \le |x-y|`, "Triangle inequality and reverse triangle inequality"),
                    interactive("absolute-value", t`The shaded interval is the solution set of |x − a| ≤ r. Notice how the radius is half the width, not the distance to the left endpoint.`),
                ],
            },
            {
                id: "inequalities",
                title: "Solving inequalities with sign charts",
                blocks: [
                    p(t`Linear inequalities are solved like equations, except multiplying or dividing by a negative number reverses the inequality. Quadratics are best solved by factoring and reading signs on intervals.`),
                    example("A quadratic inequality", t`Solve $x^2 - x - 6 \le 0$.`, { steps: [t`Factor: $x^2 - x - 6 = (x-3)(x+2)$.`, t`The roots are $x=-2$ and $x=3$; these split the line into three intervals.`, t`The product is non-positive between the roots: test $x=0$, giving $(-3)(2)=-6 \le 0$.`], result: t`$x \in [-2, 3]$.` }),
                    example("An absolute-value inequality", t`Solve $|2x-1| > 3$.`, { steps: [t`$|u| > 3$ means $u > 3$ or $u < -3$, where $u = 2x-1$.`, t`Case 1: $2x-1 > 3 \implies 2x > 4 \implies x > 2$.`, t`Case 2: $2x-1 < -3 \implies 2x < -2 \implies x < -1$.`], result: t`$x \in (-\infty, -1) \cup (2, \infty)$.` }),
                    callout("warning", "An inequality is not an equation", t`You cannot "move a variable across" an inequality without tracking sign. When you multiply by an expression such as $x-2$, split into cases according to whether the factor is positive or negative.`),
                ],
            },
            {
                id: "exponents",
                title: "Powers, roots and exponentials",
                blocks: [
                    p(t`For a real base $a>0$ and real exponents $x,y$, powers satisfy the laws`),
                    formula(t`a^x a^y = a^{x+y}, \qquad \frac{a^x}{a^y} = a^{x-y}, \qquad (a^x)^y = a^{xy}, \qquad a^{-x} = \frac{1}{a^x}`, "Exponent laws for a positive base"),
                    p(t`The exponential $e^x$ has base $e \approx 2.71828$, the unique base for which the instantaneous rate of change of $e^x$ equals its own value. Before calculus, think of $e^x$ as the function that converts addition in the exponent into multiplication: $e^{x+y} = e^x e^y$.`),
                    example("Solving an exponential equation", t`Solve $9^x = 27$.`, { steps: [t`Write both sides with base $3$: $9^x = (3^2)^x = 3^{2x}$ and $27 = 3^3$.`, t`Since the exponential base $3$ is injective, $2x = 3$.`], result: t`$x = \frac{3}{2}$.` }),
                    p(t`A non-integer exponent is defined by roots: $a^{1/n} = \sqrt[n]{a}$ for $a \ge 0$, and $a^{m/n} = (a^{1/n})^m$. Fractional exponents allow arbitrary real exponents by continuity; for negative bases, fractional powers are not well-defined as real numbers.`),
                ],
            },
            {
                id: "logarithms",
                title: "Logarithms: the inverse of exponentials",
                blocks: [
                    definition("Logarithm", t`For $a>0$, $a \ne 1$ and $x>0$, the logarithm base $a$ is the exponent needed to produce $x$: $\log_a x = y$ exactly when $a^y = x$. The natural logarithm is $\ln x = \log_e x$.`, t`\log_a x = y \iff a^y = x`),
                    p(t`The domain is strictly positive because $a^y$ is always positive. The logarithm turns products into sums and powers into multiples:`),
                    formula(t`\log_a(xy) = \log_a x + \log_a y, \qquad \log_a(x^p) = p \log_a x, \qquad \log_a\frac{x}{y} = \log_a x - \log_a y`, "Logarithm laws"),
                    example("Solving a logarithmic equation", t`Solve $\log_2 x + \log_2(x-2) = 3$ for $x$.`, { steps: [t`The domain requires $x>0$ and $x-2>0$, so $x>2$.`, t`Combine the left side: $\log_2(x(x-2)) = 3$.`, t`Exponentiate base $2$: $x(x-2) = 2^3 = 8$, so $x^2 - 2x - 8 = 0$.`, t`Factor: $(x-4)(x+2)=0$, giving $x=4$ or $x=-2$.`, t`Only $x=4$ lies in the domain.`], result: t`$x = 4$.` }),
                    callout("warning", "No logarithm of a sum", t`$\log(x+y)$ is not $\log x + \log y$ in either direction. The sum-to-log rule applies to a product inside the log: $\log(xy)=\log x+\log y$. Also never expand $\log$ across negative numbers or zero.`),
                ],
            },
            {
                id: "ml-connection",
                title: "Why ML papers use these identities",
                blocks: [
                    p(t`Two rewrites appear constantly in probabilistic modeling and numerical code. First, a product of probabilities becomes a sum of log-probabilities:`),
                    formula(t`\log \prod_{i=1}^{n} p_i = \sum_{i=1}^{n} \log p_i`, "Maximum likelihood is usually written as a sum of log-likelihoods"),
                    p(t`Second, probabilities are mapped to the whole real line by the **logit**, the inverse of the logistic sigmoid:`),
                    formula(t`\sigma(z) = \frac{1}{1+e^{-z}}, \qquad \operatorname{logit}(p) = \log\frac{p}{1-p}`, "Logistic sigmoid and its inverse"),
                    p(t`Summing exponentials directly overflows when inputs are large. The log-sum-exp identity removes the overflow by subtracting the largest entry $m$:`),
                    formula(t`\log\sum_{i=1}^{n} e^{x_i} = m + \log\sum_{i=1}^{n} e^{x_i - m}, \qquad m = \max_i x_i`, "Log-sum-exp trick"),
                    example("A stable computation", t`Evaluate $\log(e^{1000}+e^{1001})$ conceptually using the trick.`, { steps: [t`The naive exponentials overflow in float64, since $e^{1000}$ exceeds the largest representable double.`, t`Take $m = 1001$. Then $\log(e^{1000}+e^{1001}) = 1001 + \log(e^{-1}+1)$.`, t`The remaining exponential is between $0$ and $1$, so the computation is stable.`], result: t`$1001 + \log(1 + e^{-1}) \approx 1001.313$.` }),
                    callout("dl", "Small identity, huge numerical consequence", t`Cross-entropy losses, softmax, log-likelihoods and variational objectives are all built from logarithms and exponentials. Using the algebraically equal but numerically stable form is part of understanding the math.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`For which values of x is $\log_2(x-1)$ defined as a real number?`, [t`$x \ge 1$`, t`$x > 1$`, t`$x \ne 1$`, t`All real $x$`], 1, t`The argument of the logarithm must be strictly positive: $x-1>0$, so $x>1$.`),
                    homework([{ title: "Interval and absolute value", prompt: t`Solve $|x+2| \le 5$ and write the solution as an interval. Then solve $x^2 - 4 > 0$.`, criteria: [t`Both solutions are in interval notation.`, t`The absolute-value solution is justified using distance, not by squaring both sides.`, t`The quadratic solution uses sign analysis.`], solution: t`$|x+2|\le5 \iff -5\le x+2\le5 \iff -7\le x\le3$, so $[-7,3]$. $x^2-4=(x-2)(x+2)>0$ outside the roots: $(-\infty,-2)\cup(2,\infty)$.` }, { title: "Logarithm domain and equation", prompt: t`Solve $\ln(x-1) + \ln(x+3) = \ln 5$. State the domain before solving and reject any invalid root.`, criteria: [t`The domain is stated as an intersection of two conditions.`, t`The equation is exponentiated only after combining logs.`, t`Any root outside the domain is explicitly rejected.`], hint: t`Combine the left side as $\ln((x-1)(x+3))$.`, solution: t`Domain: $x>1$ and $x>-3$, so $x>1$. Then $(x-1)(x+3)=5 \implies x^2+2x-8=0 \implies (x+4)(x-2)=0$. Only $x=2$ is in the domain.` }, { title: "Log-sum-exp stability", prompt: t`Prove the log-sum-exp identity $\log\sum_i e^{x_i} = m + \log\sum_i e^{x_i-m}$ for $m=\max_i x_i$, and use it to compute $\log(e^{-2}+e^{-3})$ with a calculator or code.`, criteria: [t`The proof uses only exponent algebra.`, t`The numerical evaluation uses a value of $m$ and shows the intermediate sum.`, t`The result is compared with a naive evaluation where feasible.`], solution: t`$e^{x_i}=e^m e^{x_i-m}$, factor $e^m$ out of the sum, and take $\log$: $\log(e^m \sum e^{x_i-m}) = m + \log\sum e^{x_i-m}$. For $m=-2$: $-2+\log(1+e^{-1}) \approx -2+0.3133=-1.6867$.` }], t`Practice: algebra and logarithms`),
                ],
            },
        ],
        takeaway: "Absolute value measures distance, exponential converts sums to products, and logarithm converts products back to sums. Master these three views — they explain domains, inequalities and the stable forms of ML losses.",
    },
    {
        id: "L1.2",
        slug: "functions-and-graphs",
        title: "Functions, Graphs & Transformations",
        description: "Domain, range, composition, inverses, function families and the geometry of graph transformations.",
        durationMinutes: 20,
        level: "beginner",
        objectives: [
            t`Determine domain and range and decide when a function has an inverse.`,
            t`Apply the transformation y = a f(b(x−h)) + k to graphs and read parameters from a plot.`,
            t`Recognize polynomial, rational, exponential, logarithmic and sigmoid families and their roles in ML.`,
        ],
        sections: [
            {
                id: "domain-range",
                title: "Domain, range and composition",
                blocks: [
                    p(t`A function $f : X \to Y$ assigns exactly one output to each input in its domain $X$. The **range** is the set of outputs actually attained. Finding the domain means checking where every operation in the formula is defined: denominators cannot vanish, even roots need non-negative arguments, and logarithms need positive arguments.`),
                    example("Domain and range from a formula", t`Find the domain and range of $f(x) = \sqrt{x-2}$.`, { steps: [t`The square root requires $x-2 \ge 0$, so the domain is $[2, \infty)$.`, t`The square root is always non-negative; as $x$ ranges over $[2,\infty)$, $\sqrt{x-2}$ takes every value in $[0,\infty)$.`], result: t`Domain $[2,\infty)$, range $[0,\infty)$.` }),
                    p(t`Composition builds new functions by feeding the output of one into another. If $f : A \to B$ and $g : B \to C$, then $(g \circ f)(x) = g(f(x))$ is defined on those $x \in A$ for which $f(x)$ lies in the domain of $g$.`),
                    definition("Inverse function", t`If $f : X \to Y$ is bijective (each output has exactly one input), its inverse $f^{-1} : Y \to X$ undoes it: $f^{-1}(f(x))=x$ and $f(f^{-1}(y))=y$. Geometrically the graph of $f^{-1}$ is the reflection of the graph of $f$ across the line $y=x$.`, t`f^{-1}(f(x)) = x, \qquad f(f^{-1}(y)) = y`),
                    example("Finding an inverse", t`Find the inverse of $f(x)=2x+3$ and of $g(x)=x^2$ restricted to $[0,\infty)$.`, { steps: [t`For $f$: write $y=2x+3$, solve for $x$: $x=(y-3)/2$. So $f^{-1}(y)=(y-3)/2$.`, t`For $g$ on $[0,\infty)$: $y=x^2$ has the unique non-negative solution $x=\sqrt{y}$ for $y \ge 0$.`, t`Without the restriction, $g(x)=x^2$ on $\mathbb{R}$ is not injective: $g(-1)=g(1)=1$.`], result: t`$f^{-1}(x)=\frac{x-3}{2}$, and $g^{-1}(x)=\sqrt{x}$ on $[0,\infty)$.` }),
                ],
            },
            {
                id: "transformations",
                title: "Reading transformations from parameters",
                blocks: [
                    p(t`Most function families share a common geometry. Starting from a base graph $y=f(x)$, the transformed graph is`),
                    formula(t`y = a\, f\bigl(b(x-h)\bigr) + k`, "Stretch, shift and reflect parameters"),
                    list([t`$a$ stretches vertically by $|a|$; if $a<0$ it also reflects across the x-axis.`, t`$b$ scales horizontally by $1/|b|$; if $b<0$ it reflects across the y-axis.`, t`$h$ shifts the graph right by $h$ (because $f(b(x-h))$ equals the old $f(0)$ at $x=h$).`, t`$k$ shifts the graph upward by $k$.`]),
                    callout("warning", "Shifts go with the variable, not the constant", t`Inside the parentheses, $f(x-h)$ is a shift **right** by $h$, not left. Test one point: if $f(0)=0$, then $f(x-h)=0$ at $x=h$. Similarly, $f(bx)$ scales by $1/b$, not $b$.`),
                    interactive("function-transform", t`Start with x² and change one parameter at a time. Predict the direction of each shift before moving its slider.`),
                ],
            },
            {
                id: "families",
                title: "Function families you will meet constantly",
                blocks: [
                    table([t`Family`, t`Typical form`, t`Shape / feature`, t`Where it appears`], [[t`Polynomial`, t`$a_n x^n + \cdots + a_0$`, t`Smooth, growth set by leading term`, t`Losses, approximations`], [t`Rational`, t`$p(x)/q(x)$`, t`Asymptotes where denominator vanishes`, t`Normalization, ratios`], [t`Exponential`, t`$e^{kx}$`, t`Constant relative growth / decay`, t`Softmax, likelihoods`], [t`Logarithm`, t`$\ln x$`, t`Undoes exponential; defined for $x>0$`, t`Log-probability, entropy`], [t`Sigmoid`, t`$\sigma(z)=1/(1+e^{-z})$`, t`S-shaped map into $(0,1)$`, t`Binary probabilities, gating`]]),
                    p(t`The logistic sigmoid is worth memorizing, together with its symmetry and endpoints:`),
                    formula(t`\sigma(0)=\frac{1}{2}, \qquad \sigma(-z)=1-\sigma(z), \qquad \lim_{z\to\infty}\sigma(z)=1, \qquad \lim_{z\to-\infty}\sigma(z)=0`, "Properties of the logistic sigmoid"),
                    example("Sigmoid and logit are inverses", t`Show that $\operatorname{logit}(\sigma(z))=z$ where $\operatorname{logit}(p)=\ln\frac{p}{1-p}$.`, { steps: [t`Compute $1-\sigma(z)=1-\frac{1}{1+e^{-z}}=\frac{e^{-z}}{1+e^{-z}}$.`, t`Divide: $\frac{\sigma(z)}{1-\sigma(z)}=\frac{1}{e^{-z}}=e^z$.`, t`Take logs: $\ln\frac{\sigma(z)}{1-\sigma(z)}=z$.`], result: t`$\operatorname{logit}\circ\sigma = \mathrm{id}$, and similarly $\sigma\circ\operatorname{logit}=\mathrm{id}$ on $(0,1)$.` }),
                    p(t`Rational functions have vertical asymptotes where the denominator is zero (provided the numerator does not cancel the same factor) and possibly horizontal asymptotes determined by the leading terms. Exponential and logarithmic functions are inverses of one another: $y=e^x \iff x=\ln y$ for $y>0$.`),
                ],
            },
            {
                id: "composition-ml",
                title: "Composition and inverses in deep learning",
                blocks: [
                    p(t`A deep network is a composition of layers:`),
                    formula(t`f = f_L \circ f_{L-1} \circ \cdots \circ f_1`, "Deep network as a composition of maps"),
                    p(t`When every layer is a bijection with an accessible inverse, the whole composition is invertible. This is the mathematical condition behind normalizing flows: if $f$ is a bijection, a density $p_X$ can be transformed to a density $p_Y$ by the change-of-variables formula. Later, in M10 and M12, you will derive that formula rigorously; for now, notice that invertibility is a property of the composition, not a generic feature of neural layers.`),
                    callout("dl", "Sigmoid versus logit", t`Output layers produce logits $z$, and $\sigma(z)$ turns them into probabilities. The inverse map — logit — turns probabilities back into unbounded log-odds. Knowing both directions is essential for reading derivations of binary cross-entropy.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`What is the domain of $h(x)=\ln(x+1)+\sqrt{4-x}$?`, [t`$(-1, 4)$`, t`$[-1, 4]$`, t`$(-1, 4]$`, t`$[ -1, 4)$`], 2, t`The logarithm needs $x+1>0$ (strictly), so $x>-1$; the square root needs $4-x\ge 0$, so $x\le 4$. Intersect: $(-1,4]$.`),
                    homework([{ title: "Domain, range and inverse", prompt: t`For $f(x)=\frac{1}{x-2}$, find the domain, range and inverse. Verify algebraically that $f^{-1}(f(x))=x$.`, criteria: [t`Domain excludes $x=2$; range excludes $0$.`, t`The inverse is derived by solving $y=1/(x-2)$ for $x$.`, t`The composition check is shown.`], solution: t`Domain $\mathbb{R}\setminus\{2\}$, range $\mathbb{R}\setminus\{0\}$. Solve $y=1/(x-2)$: $x=2+1/y$, so $f^{-1}(y)=2+1/y$. Then $f^{-1}(f(x))=2+(x-2)=x$.` }, { title: "Transformation reasoning", prompt: t`Describe in words the transformations taking $y=x^2$ to $y=-3(x+2)^2+5$. Then state the vertex of the resulting parabola.`, criteria: [t`Each parameter $a,b,h,k$ is identified with its effect.`, t`The order of horizontal shift and other operations is unambiguous.`, t`The vertex is computed from the transformed formula.`], solution: t`Shift left $2$ ($h=-2$), stretch vertically by $3$, reflect across the x-axis ($a=-3$), then shift up $5$. Vertex: $(-2,5)$ since the squared term is zero at $x=-2$.` }, { title: "Composition and invertibility", prompt: t`Let $f(x)=e^x$ and $g(x)=1-x$. Give formulas for $f\circ g$ and $g\circ f$, and decide whether each is invertible on $\mathbb{R}$.`, criteria: [t`Both compositions are simplified.`, t`Injectivity/surjectivity are reasoned, not guessed.`, t`The inverse or reason for non-invertibility is given.`], solution: t`$(f\circ g)(x)=e^{1-x}$ is strictly decreasing with range $(0,\infty)$, so it is injective but not surjective onto $\mathbb{R}$ unless the codomain is restricted to $(0,\infty)$; its inverse is $1-\ln y$. $(g\circ f)(x)=1-e^x$ is strictly decreasing, range $(-\infty,1)$, inverse $\ln(1-y)$ on that range.` }], t`Practice: functions and graphs`),
                ],
            },
        ],
        takeaway: "A function is defined by its domain, codomain and rule. Transformations are easiest when read as composition, and invertibility is what allows a map to be undone — a property at the heart of probability flow models.",
    },
    {
        id: "L1.3",
        slug: "trigonometry-and-complex-numbers",
        title: "Trigonometry & Complex Numbers",
        description: "The unit circle, radians, identities, complex arithmetic, polar form, Euler's formula and rotations.",
        durationMinutes: 20,
        level: "beginner",
        objectives: [
            t`Use radians and the unit circle to evaluate sine and cosine and prove basic identities.`,
            t`Perform complex arithmetic and convert between rectangular and polar form.`,
            t`Use Euler's formula and De Moivre's theorem to compute powers, roots and rotations.`,
        ],
        sections: [
            {
                id: "unit-circle",
                title: "Angles, radians and the unit circle",
                blocks: [
                    p(t`Angles in mathematics are measured in radians, where an angle $\theta$ on a circle of radius $r$ subtends an arc of length $s = r\theta$. A full turn has arc length $2\pi r$, so $2\pi$ radians equals $360^\circ$. Radians make trigonometric derivatives and Fourier formulas clean because no conversion factor appears.`),
                    formula(t`\theta = \frac{s}{r}, \qquad 180^\circ = \pi \text{ rad}, \qquad 90^\circ = \frac{\pi}{2} \text{ rad}`, "Radian measure"),
                    p(t`A point on the unit circle at angle $\theta$ has coordinates $(\cos\theta, \sin\theta)$. Because the circle has radius $1$, the Pythagorean theorem gives the fundamental identity. The coordinates are periodic with period $2\pi$, and $\cos$ is even while $\sin$ is odd.`),
                    formula(t`\cos^2\theta + \sin^2\theta = 1, \qquad \cos(\theta+2\pi)=\cos\theta, \qquad \sin(-\theta)=-\sin\theta`, "Fundamental trigonometric identities"),
                    example("Exact values from geometry", t`Use the unit circle to find $\cos\frac{\pi}{3}$ and $\sin\frac{\pi}{3}$.`, { steps: [t`At $\theta=\pi/3=60^\circ$, the triangle formed with the x-axis is equilateral, so the adjacent side is $1/2$.`, t`Thus $\cos(\pi/3)=1/2$.`, t`The vertical side is $\sqrt{3}/2$, so $\sin(\pi/3)=\sqrt{3}/2$.`], result: t`$\left(\cos\frac{\pi}{3},\sin\frac{\pi}{3}\right)=\left(\frac12,\frac{\sqrt3}{2}\right)$.` }),
                    interactive("unit-circle", t`Watch cos θ and sin θ trace the coordinates of the point on the unit circle. The Euler readout shows the same point as e^{iθ}.`),
                ],
            },
            {
                id: "identities",
                title: "Identities that simplify derivations",
                blocks: [
                    p(t`The angle-addition formulas are the source of almost every trigonometric identity:`),
                    formula(t`\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta, \qquad \cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta`, "Angle addition"),
                    p(t`Set $\alpha=\beta$ to obtain the double-angle formulas:`),
                    formula(t`\sin(2\theta)=2\sin\theta\cos\theta, \qquad \cos(2\theta)=\cos^2\theta-\sin^2\theta = 1-2\sin^2\theta`, "Double-angle identities"),
                    example("Computing sin 15° exactly", t`Use the angle difference formula to evaluate $\sin 15^\circ = \sin(45^\circ-30^\circ)$.`, { steps: [t`$\sin(45^\circ-30^\circ)=\sin45^\circ\cos30^\circ-\cos45^\circ\sin30^\circ$.`, t`Substitute known values: $\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}-\frac{\sqrt2}{2}\cdot\frac12$.`, t`Combine over $4$: $\frac{\sqrt6-\sqrt2}{4}$.`], result: t`$\sin 15^\circ = \frac{\sqrt6-\sqrt2}{4} \approx 0.2588$.` }),
                    callout("insight", "Small-angle intuition", t`Near $0$, $\sin\theta \approx \theta$ and $\cos\theta \approx 1-\theta^2/2$. These are the first Taylor terms (M9) and explain why small rotations act linearly in linearized analyses.`),
                ],
            },
            {
                id: "complex-numbers",
                title: "Complex numbers",
                blocks: [
                    p(t`Complex numbers extend the real line by adjoining $i$ with $i^2=-1$. A complex number is $z=a+bi$ with real and imaginary parts $a,b \in \mathbb{R}$. Addition is componentwise; multiplication uses the distributive law and $i^2=-1$.`),
                    formula(t`(a+bi)+(c+di)=(a+c)+(b+d)i, \qquad (a+bi)(c+di)=(ac-bd)+(ad+bc)i`, "Arithmetic in Cartesian form"),
                    p(t`The complex conjugate $\bar z = a-bi$ reflects across the real axis, and the modulus $|z|=\sqrt{a^2+b^2}$ is the distance from the origin. Multiplication by the conjugate gives $z\bar z=|z|^2$, which lets us divide complex numbers:`),
                    formula(t`\frac{a+bi}{c+di} = \frac{(a+bi)(c-di)}{c^2+d^2}`, "Division by rationalizing the denominator"),
                    example("Dividing complex numbers", t`Simplify $\frac{3+2i}{1-i}$.`, { steps: [t`Multiply numerator and denominator by the conjugate $1+i$: $\frac{(3+2i)(1+i)}{(1-i)(1+i)}$.`, t`Denominator: $(1-i)(1+i)=1+1=2$.`, t`Numerator: $3+3i+2i+2i^2 = 3+5i-2 = 1+5i$.`], result: t`$\frac{3+2i}{1-i} = \frac12 + \frac52 i$.` }),
                ],
            },
            {
                id: "polar-euler",
                title: "Polar form and Euler's formula",
                blocks: [
                    p(t`Every non-zero complex number can be written with modulus $r=|z|$ and argument $\theta$ (the angle from the positive real axis):`),
                    definition("Euler's formula", t`For every real $\theta$, Euler's formula states $e^{i\theta} = \cos\theta + i\sin\theta$. It connects the exponential function to rotations on the complex plane.`, t`z = r(\cos\theta + i\sin\theta) = r e^{i\theta}, \qquad r>0`),
                    p(t`This form makes multiplication geometric: moduli multiply and arguments add.`),
                    formula(t`r_1 e^{i\theta_1} \cdot r_2 e^{i\theta_2} = r_1 r_2 e^{i(\theta_1+\theta_2)}, \qquad (e^{i\theta})^n = e^{in\theta}`, "Multiplying rotates and scales; De Moivre's theorem"),
                    example("A high power via polar form", t`Compute $(1+i)^{10}$.`, { steps: [t`$1+i$ has modulus $\sqrt2$ and angle $\pi/4$, so $1+i=\sqrt2\,e^{i\pi/4}$.`, t`Raise to the 10th power: $(\sqrt2)^{10} e^{i10\pi/4} = 2^5 e^{i5\pi/2}$.`, t`The angle $5\pi/2$ is $\pi/2$ modulo $2\pi$, so $e^{i5\pi/2}=i$.`], result: t`$(1+i)^{10}=32i$.` }),
                    p(t`The $n$-th roots of unity are the $n$ equally spaced points $e^{2\pi i k/n}$ for $k=0,\dots,n-1$; their $n$-th powers are all $1$. Multiplication by $e^{i\theta}$ rotates the plane by $\theta$, preserving lengths — the geometric fact behind rotation matrices, Fourier modes and circular positions.`),
                    callout("dl", "Rotations in modern sequence models", t`Sinusoidal positional encodings use $\sin$ and $\cos$ at different frequencies to encode position as a vector; rotary position embeddings apply angle-dependent rotations to pairs of features. Fourier analysis (M26) makes the connection between rotation, frequency and convolution precise.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`What is the polar form of $z = -1$?`, [t`$e^{i\pi}$`, t`$e^{i\pi/2}$`, t`$2e^{i\pi}$`, t`$e^{-i\pi/2}$`], 0, t`The modulus is 1 and the point −1 lies at angle π on the unit circle, so z = e^{iπ}.`),
                    homework([{ title: "Identity from the unit circle", prompt: t`Starting from $\cos(\alpha+\beta)$ and $\sin(\alpha+\beta)$, derive $\cos(2\theta)=1-2\sin^2\theta$.`, criteria: [t`The addition formula is applied with $\alpha=\beta=\theta$.`, t`The Pythagorean identity is used to convert $\cos^2$ or $\sin^2$.`, t`Every algebraic step is shown.`], solution: t`$\cos(2\theta)=\cos^2\theta-\sin^2\theta=(1-\sin^2\theta)-\sin^2\theta=1-2\sin^2\theta$.` }, { title: "Complex arithmetic", prompt: t`Let $z=2-i$ and $w=1+3i$. Compute $zw$, $|z|$, $\bar z$, and $z/w$.`, criteria: [t`All four quantities are computed correctly in Cartesian form.`, t`$z/w$ uses the conjugate of $w$.`, t`At least one result is checked in polar form or numerically.`], solution: t`$zw=2+6i-i-3i^2=5+5i$. $|z|=\sqrt5$. $\bar z=2+i$. $z/w=(2-i)(1-3i)/10=(2-6i-i-3)/10=(-1-7i)/10$.` }, { title: "Rotation", prompt: t`Show that multiplying $x+iy$ by $e^{i\theta}$ produces $(\cos\theta\,x-\sin\theta\,y) + i(\sin\theta\,x+\cos\theta\,y)$. Describe the transformation in geometric language.`, criteria: [t`Euler's formula is expanded and distributed.`, t`Real and imaginary parts are grouped correctly.`, t`The geometric description mentions rotation by $\theta$ and preservation of length.`], solution: t`$(x+iy)(\cos\theta+i\sin\theta) = (x\cos\theta - y\sin\theta) + i(x\sin\theta+y\cos\theta)$. This is a counterclockwise rotation by θ; its modulus is unchanged because $|e^{i\theta}|=1$.` }], t`Practice: trigonometry and complex numbers`),
                ],
            },
        ],
        takeaway: "The unit circle turns trigonometry into coordinates, and Euler's formula turns rotations into complex multiplication. Together they provide the cleanest language for periodic structure in signals, sequences and spectra.",
    },
    {
        id: "L1.4",
        slug: "sequences-series-and-limits",
        title: "Sequences, Limits & Series",
        description: "Limits of sequences, summation notation, geometric and harmonic series, convergence tests and the binomial theorem.",
        durationMinutes: 20,
        level: "beginner",
        objectives: [
            t`Explain the epsilon–N definition of a sequence limit and compute elementary limits.`,
            t`Evaluate finite and infinite geometric series and apply the ratio test.`,
            t`Use summation notation, telescoping sums and the binomial theorem fluently.`,
        ],
        sections: [
            {
                id: "sequences",
                title: "Sequences and limits",
                blocks: [
                    p(t`A **sequence** is a function from the natural numbers to a set, usually written $a_1, a_2, a_3,\dots$. Its terms may approach a value $L$ as the index grows. The precise definition is the quantifier chain from M0.3:`),
                    formula(t`\lim_{n\to\infty} a_n = L \iff \forall \varepsilon>0\ \exists N\ \forall n>N : |a_n-L|<\varepsilon`, "Convergence of a sequence"),
                    p(t`Intuitively, no matter how thin a strip of radius $\varepsilon$ you draw around $L$, all sufficiently late terms lie inside it. The limit laws let us combine known limits:`),
                    formula(t`\lim_{n\to\infty}(a_n\pm b_n)=L\pm M, \qquad \lim_{n\to\infty} a_n b_n = LM, \qquad \lim_{n\to\infty}\frac{a_n}{b_n}=\frac{L}{M}\ (M\ne0)`, "Limit laws for convergent sequences"),
                    example("A rational sequence", t`Compute $\lim_{n\to\infty}\frac{3n^2+2}{n^2+5}$.`, { steps: [t`Divide numerator and denominator by the dominant power $n^2$: $\frac{3+2/n^2}{1+5/n^2}$.`, t`As $n\to\infty$, $2/n^2\to0$ and $5/n^2\to0$.`, t`Limit laws give $\frac{3+0}{1+0}=3$.`], result: t`The limit is $3$.` }),
                    p(t`A bounded sequence that is increasing (or decreasing) must converge to its supremum (or infimum). This monotone convergence principle is one of the first places completeness of the real numbers appears, and we will use it repeatedly in analysis and optimization.`),
                ],
            },
            {
                id: "sums-products",
                title: "Summation notation and telescoping",
                blocks: [
                    p(t`A finite sum $\sum_{k=1}^{n} a_k$ can often be simplified by rearranging terms or recognizing cancellation. In a **telescoping sum**, each interior term cancels with its neighbour:`),
                    formula(t`\sum_{k=1}^{n}\left(\frac{1}{k}-\frac{1}{k+1}\right) = 1-\frac{1}{n+1}`, "Telescoping sum"),
                    p(t`The dummy index can be renamed or reindexed as long as the range adjusts: $\sum_{k=1}^{n} k = \sum_{j=0}^{n-1}(j+1)$. Products use the same idea: $\prod_{k=1}^{n} a^k = a^{n(n+1)/2}$ because exponents add.`),
                    example("A telescoping sum", t`Evaluate $\sum_{k=1}^{n} \frac{1}{k(k+1)}$ using partial fractions.`, { steps: [t`Write $\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$.`, t`Sum: $\left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \cdots + \left(\frac1n - \frac{1}{n+1}\right)$.`, t`Every interior term cancels with its neighbour, leaving $1 - \frac{1}{n+1}$.`], result: t`$\sum_{k=1}^{n} \frac{1}{k(k+1)} = 1 - \frac{1}{n+1} = \frac{n}{n+1}$, which tends to $1$ as $n\to\infty$.` }),
                ],
            },
            {
                id: "geometric-series",
                title: "Geometric series and convergence",
                blocks: [
                    p(t`A **series** adds infinitely many terms. Its meaning is defined through partial sums $S_N = \sum_{k=0}^{N} a_k$: the series converges to $L$ if $S_N \to L$. The most important example is the geometric series.`),
                    formula(t`S_N = \sum_{k=0}^{N} r^k = \frac{1-r^{N+1}}{1-r}\ (r\ne1), \qquad \sum_{k=0}^{\infty} r^k = \frac{1}{1-r}\ \text{if } |r|<1`, "Finite and infinite geometric series"),
                    p(t`When $|r|<1$, the power $r^{N+1}\to0$, so the partial sums approach $1/(1-r)$. When $|r|\ge1$, the terms do not shrink to zero, so the series cannot converge (for $r=1$ the partial sums equal $N+1$; for $r=-1$ they oscillate). The terms approaching zero is necessary but not sufficient: the harmonic series $\sum_{k=1}^\infty \frac1k$ diverges because its partial sums grow like $\ln N$.`),
                    interactive("series", t`The dashed line is the limit 1/(1−r). Notice that the partial sums approach it only when |r| < 1; at r = −1 they alternate forever.`),
                    definition("Ratio test", t`For a series with positive terms (or absolute values), let $L=\lim_{k\to\infty}\left|\frac{a_{k+1}}{a_k}\right|$. If $L<1$, the series converges absolutely; if $L>1$, it diverges; if $L=1$, the test is inconclusive.`, t`\lim_{k\to\infty}\left|\frac{a_{k+1}}{a_k}\right| < 1 \implies \sum a_k \text{ converges absolutely}`),
                    example("A geometric decision", t`Determine whether $\sum_{k=0}^{\infty} 3^{-k}$ converges and find its sum.`, { steps: [t`This is geometric with $r=1/3$, and $|r|<1$.`, t`Apply the formula: $\frac{1}{1-1/3} = \frac{1}{2/3} = \frac32$.`], result: t`Converges to $\frac32$.` }),
                ],
            },
            {
                id: "binomial",
                title: "The binomial theorem",
                blocks: [
                    p(t`Expanding $(x+y)^n$ produces coefficients known as binomial coefficients. They will be developed combinatorially in M2.4; here is the algebraic statement:`),
                    formula(t`(x+y)^n = \sum_{k=0}^{n}\binom{n}{k} x^{n-k} y^k, \qquad \binom{n}{k}=\frac{n!}{k!(n-k)!}`, "Binomial theorem"),
                    example("Expanding a cube", t`Expand $(1+x)^3$.`, { steps: [t`The coefficients are $\binom30=1$, $\binom31=3$, $\binom32=3$, $\binom33=1$.`, t`With $y=x$ and $x=1$: $(1+x)^3 = 1 + 3x + 3x^2 + x^3$.`], result: t`$1+3x+3x^2+x^3$.` }),
                    p(t`The special case $x=y=1$ gives $\sum_{k=0}^n \binom nk = 2^n$: the number of subsets of an $n$-element set. The exponential series $e^z = \sum_{k=0}^\infty z^k/k!$ and the limit $\lim_{n\to\infty}(1+1/n)^n=e$ connect exponential growth to infinite series; both become central in probability and calculus.`),
                    callout("warning", "Infinite sums need justification", t`Rearranging or regrouping an infinite series can change its sum — or turn a convergent series into a divergent one — unless absolute convergence or a theorem such as dominated convergence justifies it. We revisit this carefully with measure theory in M14.`),
                ],
            },
            {
                id: "why-ml",
                title: "Where these ideas reappear",
                blocks: [
                    p(t`Limits define continuity and derivatives, key ingredients of optimization. Every convergence proof for an iterative algorithm is a statement about a sequence of iterates or objective values: for example, showing that $\mathcal{L}(\theta_t) \to \mathcal{L}^*$ or that $\|\nabla\mathcal{L}(\theta_t)\|\to0$.`),
                    p(t`Geometric series underlie discounted rewards in reinforcement learning, exponential moving averages (with factor $1-\beta$), and the geometric distribution. The binomial theorem underlies the binomial distribution and counts of subsets, and the ratio test appears when bounding infinite sums in probability and analysis.`),
                    callout("dl", "Reading convergence claims", t`When a paper says an algorithm converges at rate $O(1/t)$, translate it into a sequence statement: after $t$ iterations, some error measure is at most a constant over $t$. Check what the hidden constant depends on — often the dimension, condition number or failure probability.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`What is $\sum_{k=0}^{\infty} (1/4)^k$?`, [t`$4/3$`, t`$1/3$`, t`$4$`, t`The series diverges`], 0, t`It is geometric with r = 1/4 and |r| < 1, so the sum is 1/(1−1/4) = 1/(3/4) = 4/3.`),
                    homework([{ title: "Limit from the definition", prompt: t`Show using the $\varepsilon$–$N$ definition that $\lim_{n\to\infty}\frac{1}{n}=0$. Then use limit laws to compute $\lim_{n\to\infty}\frac{2n+1}{n+3}$.`, criteria: [t`The epsilon–N proof gives an explicit choice of $N$ in terms of $\varepsilon$.`, t`The inequality $|1/n-0|<\varepsilon$ is connected to $n>N$.`, t`The second limit is justified by dividing by $n$.`], solution: t`Given $\varepsilon>0$, choose $N=1/\varepsilon$. For $n>N$, $|1/n|<\varepsilon$. For the second: $\frac{2n+1}{n+3}=\frac{2+1/n}{1+3/n}\to2$.` }, { title: "Prove the geometric formula", prompt: t`Prove by induction (M2.3) that $\sum_{k=0}^{N} r^k = \frac{1-r^{N+1}}{1-r}$ for $r\ne1$.`, criteria: [t`Base case $N=0$ is checked.`, t`The induction step adds $r^{N+1}$ and simplifies.`, t`The algebra explicitly reaches $\frac{1-r^{N+2}}{1-r}$.`], solution: t`Base: $S_0=1=(1-r)/(1-r)$. Step: if $S_N=(1-r^{N+1})/(1-r)$, then $S_{N+1}=\frac{1-r^{N+1}}{1-r}+r^{N+1}=\frac{1-r^{N+1}+r^{N+1}-r^{N+2}}{1-r}=\frac{1-r^{N+2}}{1-r}$.` }, { title: "Ratio test practice", prompt: t`Use the ratio test to decide convergence of $\sum_{k=1}^{\infty} \frac{2^k}{k!}$ and $\sum_{k=1}^{\infty} \frac{k!}{2^k}$.`, criteria: [t`The ratio $|a_{k+1}/a_k|$ is computed for both series.`, t`The limits are evaluated.`, t`The conclusion for each series follows the test correctly.`], solution: t`First: ratio $=2/(k+1)\to0<1$, converges. Second: ratio $=(k+1)/2\to\infty>1$, diverges.` }], t`Practice: limits and series`),
                ],
            },
        ],
        takeaway: "A limit is a quantifier statement about staying close forever; a series is a limit of partial sums. Geometric series, the binomial theorem and the ratio test are the working vocabulary for convergence arguments throughout the course.",
    },
    {
        id: "L1.5",
        slug: "analytic-geometry-and-conics",
        title: "Analytic Geometry & Conics",
        description: "Coordinates, lines, circles, parabolas, ellipses, hyperbolas, parametric curves and quadratic level sets.",
        durationMinutes: 16,
        level: "beginner",
        objectives: [
            t`Use coordinates to derive equations of lines, circles and conic sections.`,
            t`Complete the square to classify a conic and find its center and axes.`,
            t`Describe curves parametrically and connect conics to quadratic forms and loss contours.`,
        ],
        sections: [
            {
                id: "coordinates",
                title: "Points, lines and distance",
                blocks: [
                    p(t`Cartesian coordinates identify a point in the plane with an ordered pair $(x,y)$. Distance follows from the Pythagorean theorem, and the midpoint averages coordinates:`),
                    formula(t`d(P_1,P_2)=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}, \qquad M=\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right)`, "Distance and midpoint in the plane"),
                    p(t`A line through $(x_1,y_1)$ and $(x_2,y_2)$ with $x_1\ne x_2$ has slope $m=\frac{y_2-y_1}{x_2-x_1}$ and equation $y-y_1=m(x-x_1)$. Two non-vertical lines are perpendicular exactly when their slopes satisfy $m_1m_2=-1$.`),
                    example("Line through two points", t`Find the equation of the line through $(1,2)$ and $(3,6)$.`, { steps: [t`Slope: $m=\frac{6-2}{3-1}=2$.`, t`Point–slope form: $y-2=2(x-1)$.`, t`Simplify to slope–intercept form: $y=2x$.`], result: t`$y=2x$; at $x=0$, the y-intercept is $0$.` }),
                    p(t`A circle centred at $(h,k)$ with radius $r$ is the set of points at distance $r$ from the centre: $(x-h)^2+(y-k)^2=r^2$. Expanding the squares produces a quadratic equation in $x$ and $y$; completing the square reverses the expansion.`),
                ],
            },
            {
                id: "conics",
                title: "The four conic sections",
                blocks: [
                    p(t`Conics are the curves obtained by intersecting a cone with a plane — and equivalently, the level sets of quadratic equations in two variables. The table collects their standard forms with centre at the origin.`),
                    table([t`Conic`, t`Standard equation`, t`Geometric feature`], [[t`Circle`, t`$x^2+y^2=r^2$`, t`All points at distance $r$ from the centre`], [t`Ellipse`, t`$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$`, t`Closed oval; semi-axes $a,b$`], [t`Parabola`, t`$x^2=4ay$`, t`Focus at $(0,a)$, directrix $y=-a$`], [t`Hyperbola`, t`$\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$`, t`Two branches; asymptotes $y=\pm\frac{b}{a}x$`]], t`Standard forms with centre at the origin`),
                    interactive("conic", t`Switch between conic families and vary the semi-axes. Notice how changing the sign of one squared term opens an ellipse into a hyperbola.`),
                    example("Completing the square", t`Identify the curve $x^2+4x+y^2-2y=4$.`, { steps: [t`Group terms: $(x^2+4x)+(y^2-2y)=4$.`, t`Complete the square: $(x+2)^2-4+(y-1)^2-1=4$.`, t`Move constants: $(x+2)^2+(y-1)^2=9$.`], result: t`A circle with centre $(-2,1)$ and radius $3$.` }),
                    callout("insight", "Why conics matter for ML", t`The level sets of a positive-definite quadratic form $x^\top A x = c$ are ellipses. Their axes are the eigenvectors of $A$, and their aspect ratio is governed by the square root of the condition number. This is the geometric picture behind ill-conditioned loss surfaces in M7 and M19.`),
                ],
            },
            {
                id: "parametric",
                title: "Parametric curves",
                blocks: [
                    p(t`A parametric curve describes position as a function of a parameter $t$: $(x(t), y(t))$. Unlike $y=f(x)$, it can loop, move vertically and represent motion naturally.`),
                    formula(t`\text{circle: } (\cos t,\sin t), \quad t\in[0,2\pi]; \qquad \text{segment: } (1-t)P_0+tP_1, \quad t\in[0,1]`, "Two basic parametrizations"),
                    p(t`A quadratic Bézier curve uses three control points $P_0,P_1,P_2$:`),
                    formula(t`B(t) = (1-t)^2 P_0 + 2t(1-t)P_1 + t^2 P_2, \qquad t\in[0,1]`, "Quadratic Bézier curve"),
                    example("Parametrizing a segment", t`Parametrize the segment from $P_0=(1,2)$ to $P_1=(4,6)$ and find the midpoint.`, { steps: [t`$x(t)=1+3t$, $y(t)=2+4t$ for $t\in[0,1]$.`, t`The midpoint corresponds to $t=1/2$: $(1+1.5, 2+2)=(2.5,4)$.`, t`This matches the midpoint formula $\left(\frac{1+4}{2},\frac{2+6}{2}\right)$.`], result: t`$P(t)=(1+3t,\,2+4t)$, midpoint $(2.5,4)$.` }),
                    p(t`Differentiating parametric equations with respect to $t$ gives the velocity vector $(x'(t),y'(t))$, tangent to the curve; for a standard parameterization the speed is $\sqrt{x'(t)^2+y'(t)^2}$. Calculus of curves and surfaces returns in M10 and M25.`),
                ],
            },
            {
                id: "quadratic-forms",
                title: "Quadratic forms and level sets",
                blocks: [
                    p(t`Expanding a circle or ellipse equation produces a general quadratic in two variables. In vector notation, a quadratic form is $x^\top A x$ for a symmetric matrix $A$; the level set $x^\top A x = 1$ is an ellipse when $A$ is positive definite.`),
                    formula(t`\frac{x_1^2}{\lambda_1}+\frac{x_2^2}{\lambda_2}=1 \quad \text{in the eigenbasis of } A`, "Eigenvalues set the squared semi-axes of a quadratic level set"),
                    p(t`If one eigenvalue is negative, the level set $x^\top A x = 1$ becomes a hyperbola; if an eigenvalue is zero, the set is degenerate (parallel lines or a parabola-like cylinder in higher dimensions). The sign pattern of eigenvalues is exactly the classification used for Hessians in M10 and convexity in M19.`),
                    callout("dl", "Reading loss contours", t`For a quadratic loss $\mathcal{L}(\theta)=\frac12(\theta-\theta^*)^\top H(\theta-\theta^*)$, contours are ellipses centred at $\theta^*$. When $H$ is ill-conditioned, the ellipses are stretched and gradient descent zig-zags across the narrow direction.`),
                ],
            },
            {
                id: "practice",
                title: "Practice",
                blocks: [
                    quiz(t`The equation $9x^2+4y^2=36$ describes which conic?`, [t`A circle of radius 6`, t`An ellipse with semi-axes 2 and 3`, t`A hyperbola`, t`A parabola`], 1, t`Divide by 36: x²/4 + y²/9 = 1. Both coefficients are positive and denominators differ, so it is an ellipse with semi-axes 2 (x) and 3 (y).`),
                    homework([{ title: "Classify by completing the square", prompt: t`Identify the conic $4x^2-16x-y^2+2y=-11$, including its centre and the direction in which its branches open.`, criteria: [t`Both squares are completed correctly.`, t`The equation is put in standard hyperbola form with the right-hand side equal to 1.`, t`The centre and opening direction follow from the signs.`], solution: t`$4(x^2-4x)-(y^2-2y)=-11 \implies 4((x-2)^2-4)-((y-1)^2-1)=-11 \implies 4(x-2)^2-(y-1)^2=4 \implies \frac{(x-2)^2}{1}-\frac{(y-1)^2}{4}=1$. Hyperbola centred at $(2,1)$ opening left/right.` }, { title: "Parametric line and distance", prompt: t`Parametrize the segment from $(0,1)$ to $(2,5)$. Find the point at $t=1/4$ and its distance from the start.`, criteria: [t`The parametrization matches both endpoints at $t=0$ and $t=1$.`, t`The point at $t=1/4$ is computed.`, t`The distance uses the Euclidean formula or the speed times parameter length.`], solution: t`$P(t)=(2t,1+4t)$. At $t=1/4$: $(0.5,2)$. Distance from $(0,1)$: $\sqrt{0.5^2+1^2}=\sqrt{1.25}\approx1.118$.` }, { title: "Ellipse axes from eigenvalues", prompt: t`A quadratic form $x^\top A x$ has eigenvalues $\lambda_1=4$ and $\lambda_2=1$. Sketch the level set $x^\top A x=1$ conceptually: along which eigenvector direction is the ellipse longer, and what are the semi-axis lengths?`, criteria: [t`The semi-axis lengths are given as $1/\sqrt{\lambda_i}$.`, t`The longer axis direction is identified.`, t`The answer explains why the eigenvalue magnitude is inversely related to axis length.`], solution: t`Semi-axes: $1/\sqrt4=1/2$ along the $\lambda_1=4$ eigenvector and $1/\sqrt1=1$ along the $\lambda_2=1$ eigenvector. Larger curvature makes a tighter axis, so the ellipse is longer along the eigenvector with smaller eigenvalue.` }], t`Practice: analytic geometry`),
                ],
            },
        ],
        takeaway: "Coordinates turn geometry into equations, and completing the square turns quadratic equations into readable shapes. Conics are the two-dimensional face of quadratic forms — the same spectral geometry that controls Hessians and loss landscapes.",
    },
    {
        id: "C1",
        slug: "checkpoint-m1",
        title: "Checkpoint: Algebra, Functions & Precalculus",
        description: "A mixed assessment of inequalities, logarithms, function transformations, complex numbers, series and conics.",
        durationMinutes: 25,
        level: "beginner",
        kind: "checkpoint",
        objectives: [
            t`Solve algebraic, logarithmic and trigonometric problems accurately.`,
            t`Connect function/geometry formulas to their graphs and inverse maps.`,
            t`Evaluate limits, series and conic classifications with justification.`,
        ],
        sections: [
            {
                id: "recap",
                title: "Module recap",
                blocks: [
                    p(t`Module M1 made the precalculus toolkit explicit: intervals and logarithms, functions and transformations, the unit circle and Euler's formula, limits and series, and analytic geometry. The next module M2 turns these calculations into proof and combinatorial reasoning.`),
                    callout("insight", "A useful self-test", t`Can you explain why $\log(xy)=\log x+\log y$ from the exponent laws, why $f(x-h)$ shifts right, why $e^{i\pi}=-1$, and why $\sum r^k$ converges only for $|r|<1$? If any answer feels memorized, revisit that lesson's lab before continuing.`),
                ],
            },
            {
                id: "tasks",
                title: "Checkpoint tasks",
                blocks: [
                    homework([{ title: "Inequality and logarithm", prompt: t`Solve $\ln(x+2) \le 1$ and state the domain. Then solve $|x-3| \ge 2$.`, criteria: [t`The logarithm domain is stated before exponentiating.`, t`The solution is written in interval notation.`, t`The absolute-value inequality is split into two cases.`], solution: t`Domain $x>-2$; $x+2\le e$ gives $x\le e-2$, so $(-2,e-2]$. For absolute value: $x-3\ge2$ or $x-3\le-2$, giving $(-\infty,1]\cup[5,\infty)$.` }, { title: "Inverse and transformation", prompt: t`Let $f(x)=\sqrt{2x-4}$. Find its domain, range and inverse. Then describe how the graph of $g(x)=f(x-1)-3$ is obtained from $f$.`, criteria: [t`Domain, range and inverse are correct.`, t`The inverse is verified by composition.`, t`Both shifts in $g$ are identified with signs.`], solution: t`Domain $[2,\infty)$, range $[0,\infty)$. $y=\sqrt{2x-4}\implies y^2=2x-4\implies x=(y^2+4)/2$, so $f^{-1}(x)=\frac{x^2+4}{2}$ on $[0,\infty)$. $g$ shifts right by $1$ and down by $3$.` }, { title: "Complex rotation", prompt: t`Compute $(1-i)^8$ using polar form. Then explain what multiplication by $e^{i\pi/2}$ does to a vector in the plane.`, criteria: [t`The modulus and argument of $1-i$ are correct.`, t`De Moivre / Euler is used to compute the power.`, t`The rotation is identified as $90^\circ$ counterclockwise.`], solution: t`$|1-i|=\sqrt2$, argument $-\pi/4$, so $(1-i)^8=(\sqrt2)^8 e^{-i2\pi}=16$. Multiplying by $e^{i\pi/2}=i$ rotates counterclockwise by $90^\circ$: $(x,y)\mapsto(-y,x)$.` }, { title: "Geometric series and limit", prompt: t`For which $x$ does $\sum_{k=0}^{\infty} (2x)^k$ converge, and what is its sum? Evaluate $\lim_{n\to\infty}\frac{4n^2-n}{2n^2+1}$.`, criteria: [t`Convergence condition $|2x|<1$ is derived and solved.`, t`The sum is expressed in terms of $x$.`, t`The sequence limit is evaluated by dividing by $n^2$ and justified.`], solution: t`Converges iff $|2x|<1$, i.e. $|x|<1/2$; sum $=1/(1-2x)$. Limit: $\frac{4-1/n}{2+1/n^2}\to 2$.` }, { title: "Conic classification", prompt: t`Identify $y^2-6y-4x+13=0$ as a conic. Rewrite it in standard form and state where its vertex or centre lies.`, criteria: [t`The square in $y$ is completed correctly.`, t`The standard form is matched to the parabola/hyperbola/ellipse table.`, t`The vertex or centre is stated.`], solution: t`$(y-3)^2 -9 -4x +13=0 \implies (y-3)^2=4x-4=4(x-1)$. This is a parabola opening right with vertex $(1,3)$.` }], t`Mixed M1 checkpoint`),
                    quiz(t`Which claim is true for every real $x,y>0$?`, [t`$\ln(x+y)=\ln x+\ln y$`, t`$\ln(xy)=\ln x+\ln y$`, t`$\ln(x/y)=\ln x/\ln y$`, t`$\ln(x^2)=2+\ln x$`], 1, t`Logarithms turn products into sums: $\ln(xy)=\ln x+\ln y$. The other identities fail in general.`),
                ],
            },
        ],
        takeaway: "You can now handle the precalculus language papers assume: inequalities, exponentials and logs, function composition, complex rotations, series and conics. M2 adds the logic and proof discipline needed to use them rigorously.",
    },
];

export const m1Module: Module = {
    id: "M1",
    layer: 1,
    title: "Algebra, Functions & Precalculus",
    subtitle: "Make high-school algebra fluent and add the precalculus tools used throughout the course.",
    description: "The language of mathematical models: real inequalities and logarithms, function families and transformations, the unit circle and complex rotations, sequences and infinite series, then analytic geometry and conics.",
    published: true,
    lessons,
};
