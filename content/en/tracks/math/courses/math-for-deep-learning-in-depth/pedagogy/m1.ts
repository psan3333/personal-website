import type { LessonPedagogy } from "@/lib/course/pedagogy";

const t = String.raw;

export const m1Pedagogy: Record<string, LessonPedagogy> = {
    "L1.1": {
        bridge: {
            intro: t`This lesson needs only high-school algebra, but it asks you to use that algebra carefully. It organises the real number line, order, distance, powers, exponentials and logarithms into tools for solving equations and inequalities. The aim is fluency with signs, domains and equivalent rewrites, because later work on limits, probabilities and optimization assumes these moves are automatic.`,
            assumes: [
                t`You can solve linear equations and factor simple quadratics such as $x^2-x-6=(x-3)(x+2)$.`,
                t`You know the basic power rules for positive bases, such as $a^m a^n=a^{m+n}$ and $(a^m)^n=a^{mn}$.`,
                t`You can plot points on a number line and compare signed numbers.`,
                t`You are willing to substitute a candidate answer back into an equation or inequality to test it.`,
            ],
            glossary: [
                { term: "Interval", meaning: t`A connected piece of the real line, such as $[2,5]$ (endpoints included) or $(2,5)$ (endpoints excluded).` },
                { term: "Absolute value", meaning: t`The distance of a real number from $0$; $|x-a|$ is the distance between $x$ and $a$.` },
                { term: "Exponential", meaning: t`A function of the form $a^x$ with positive base $a\ne1$; it turns addition in the exponent into multiplication.` },
                { term: "Logarithm", meaning: t`The inverse of an exponential: $\log_a x=y$ means $a^y=x$, defined only for $x>0$.` },
                { term: "Domain", meaning: t`The set of inputs for which an expression is defined; for a logarithm the domain is the positive reals.` },
            ],
            check: {
                question: t`Solve $|x-1|\le 2$ and state the solution in interval notation. Then solve $x^2-9>0$.`,
                answer: t`$|x-1|\le2$ means $-2\le x-1\le2$, so $-1\le x\le3$, or $x\in[-1,3]$. Since $x^2-9=(x-3)(x+3)$, the product is positive outside the roots: $x\in(-\infty,-3)\cup(3,\infty)$.`,
            },
        },
        deepDive: [
            {
                heading: "Inequalities record signs, not just equalities",
                paragraphs: [
                    t`An inequality such as $A(x)\le B(x)$ describes a set of real numbers. Legal moves preserve order: adding or subtracting a constant, multiplying by a positive constant, or applying a strictly increasing function. Multiplying by a negative number reverses the inequality, and applying a non-monotone operation such as squaring can both lose solutions and create false ones. When the multiplier is an expression whose sign is unknown, split into cases or use a sign chart.`,
                    t`A sign chart makes the cases visible: factor the expression, mark its zeros, and test one point in each interval. Absolute value is best read geometrically as distance on the line, so $|x-a|\le r$ is $[a-r,a+r]$ when $r\ge0$, while $|u|>r$ splits into two rays. For every equation or inequality involving a logarithm, determine the domain first and keep only candidates that lie in it.`,
                ],
            },
            {
                heading: "Logarithms rewrite products, and a shift stabilises exponentials",
                paragraphs: [
                    t`For $a>0$ and $a\ne1$, the logarithm $\log_a x$ is defined only for $x>0$ and satisfies $\log_a(xy)=\log_a x+\log_a y$, $\log_a(x/y)=\log_a x-\log_a y$, and $\log_a(x^p)=p\log_a x$. The logarithm of a sum has no such split: $\log(x+y)$ is not $\log x+\log y$. Taking logarithms converts a product of probabilities into a sum of log-probabilities, which is why likelihoods are usually written in log form.`,
                    t`The log-sum-exp identity is an exact algebraic rewrite with a numerical purpose. For $m=\max_i x_i$, write $e^{x_i}=e^m e^{x_i-m}$ and factor $e^m$ out of the sum to obtain $\log\sum_i e^{x_i}=m+\log\sum_i e^{x_i-m}$. Every shifted exponent $x_i-m$ is at most $0$, so every term $e^{x_i-m}$ lies in $(0,1]$ and at least one equals $1$; the sum is between $1$ and $n$, and the final logarithm is finite. Direct evaluation would overflow for large $x_i$.`,
                ],
            },
        ],
        exampleVariants: {
            "A quadratic inequality": [
                {
                    title: "Factoring a quadratic inequality",
                    prompt: t`Solve $x^2+x-6\le0$.`,
                    hint: t`Factor the left side, find the roots, and test one interior point.`,
                    steps: [
                        t`Factor: $x^2+x-6=(x+3)(x-2)$, so the roots are $x=-3$ and $x=2$.`,
                        t`The sign of the product can change only at the roots, which split the line into $(-\infty,-3)$, $(-3,2)$ and $(2,\infty)$.`,
                        t`Test $x=0$: $(3)(-2)=-6\le0$, so the middle interval is the solution.`,
                    ],
                    result: t`$x\in[-3,2]$.`,
                },
                {
                    title: "A quadratic inequality with no constant term",
                    prompt: t`Solve $x^2-4x>0$.`,
                    hint: t`Factor out $x$ and determine where the product of two factors is positive.`,
                    steps: [
                        t`Factor: $x^2-4x=x(x-4)$, with roots $0$ and $4$.`,
                        t`The product is positive outside the roots because the leading coefficient is positive.`,
                        t`Check $x=-1$: $(-1)(-5)=5>0$, and check $x=1$: $(1)(-3)=-3\not>0$.`,
                    ],
                    result: t`$x\in(-\infty,0)\cup(4,\infty)$.`,
                },
                {
                    title: "A quadratic inequality with a negative leading coefficient",
                    prompt: t`Solve $-x^2+2x+3\ge0$.`,
                    hint: t`Multiply both sides by $-1$ and remember to reverse the inequality.`,
                    steps: [
                        t`Multiplying by $-1$ reverses the inequality: $x^2-2x-3\le0$.`,
                        t`Factor: $(x-3)(x+1)\le0$, with roots $-1$ and $3$.`,
                        t`The product is non-positive between the roots; test $x=0$ gives $-3\le0$.`,
                    ],
                    result: t`$x\in[-1,3]$.`,
                },
            ],
            "An absolute-value inequality": [
                {
                    title: "An absolute-value inequality with a linear expression",
                    prompt: t`Solve $|3x+2|\le4$.`,
                    hint: t`Rewrite $|u|\le4$ as $-4\le u\le4$ and solve the compound inequality.`,
                    steps: [
                        t`Set $u=3x+2$: $-4\le3x+2\le4$.`,
                        t`Subtract $2$ everywhere: $-6\le3x\le2$.`,
                        t`Divide by the positive number $3$: $-2\le x\le\frac{2}{3}$.`,
                    ],
                    result: t`$x\in\left[-2,\frac23\right]$.`,
                },
                {
                    title: "A greater-than absolute-value inequality",
                    prompt: t`Solve $|x-4|\ge1$.`,
                    hint: t`Distance from $x$ to $4$ is at least $1$, so $x$ lies outside the open interval around $4$.`,
                    steps: [
                        t`$|x-4|\ge1$ means $x-4\ge1$ or $x-4\le-1$.`,
                        t`The first case gives $x\ge5$; the second gives $x\le3$.`,
                        t`The two rays are both included because the inequality is non-strict.`,
                    ],
                    result: t`$x\in(-\infty,3]\cup[5,\infty)$.`,
                },
                {
                    title: "A strict bound centered away from zero",
                    prompt: t`Solve $|2x+5|<1$.`,
                    hint: t`Write $-1<2x+5<1$ and isolate $x$.`,
                    steps: [
                        t`Remove the absolute value: $-1<2x+5<1$.`,
                        t`Subtract $5$: $-6<2x<-4$.`,
                        t`Divide by $2$: $-3<x<-2$; both endpoints are excluded because the inequality is strict.`,
                    ],
                    result: t`$x\in(-3,-2)$.`,
                },
            ],
            "Solving an exponential equation": [
                {
                    title: "Matching bases for a fractional exponent",
                    prompt: t`Solve $4^x=8$.`,
                    hint: t`Write $4$ and $8$ as powers of $2$.`,
                    steps: [
                        t`$4^x=(2^2)^x=2^{2x}$ and $8=2^3$.`,
                        t`Since $2^t$ is strictly increasing, $2^{2x}=2^3$ implies $2x=3$.`,
                        t`Divide by $2$ to reach $x=\frac32$.`,
                    ],
                    result: t`$x=\frac32$.`,
                },
                {
                    title: "An exponential equation with a shifted exponent",
                    prompt: t`Solve $25^{x+1}=5$.`,
                    hint: t`Rewrite $25$ and $5$ with base $5$.`,
                    steps: [
                        t`$25^{x+1}=(5^2)^{x+1}=5^{2x+2}$, while the right side is $5^1$.`,
                        t`Equality of powers with base $5$ gives $2x+2=1$.`,
                        t`Solve: $2x=-1$, so $x=-\frac12$.`,
                    ],
                    result: t`$x=-\frac12$.`,
                },
                {
                    title: "Equating exponents after rewriting base $3$",
                    prompt: t`Solve $3^{2x-1}=27$.`,
                    hint: t`Write $27$ as $3^3$.`,
                    steps: [
                        t`Since $27=3^3$, the equation becomes $3^{2x-1}=3^3$.`,
                        t`Injectivity of $3^t$ gives $2x-1=3$.`,
                        t`Then $2x=4$, so $x=2$.`,
                    ],
                    result: t`$x=2$.`,
                },
            ],
            "Solving a logarithmic equation": [
                {
                    title: "Combining two base-$3$ logarithms",
                    prompt: t`Solve $\log_3 x+\log_3(x-2)=1$ for $x$.`,
                    hint: t`State the domain first, then combine the logs into one log of a product.`,
                    steps: [
                        t`Domain: $x>0$ and $x-2>0$, so $x>2$.`,
                        t`Combine: $\log_3(x(x-2))=1$, hence $x(x-2)=3^1=3$.`,
                        t`Expand: $x^2-2x-3=0$, which factors as $(x-3)(x+1)=0$.`,
                        t`The candidates are $x=3$ and $x=-1$; only $x=3$ lies in $x>2$.`,
                    ],
                    result: t`$x=3$.`,
                },
                {
                    title: "A difference of squares hidden in a log equation",
                    prompt: t`Solve $\log_2(x+3)+\log_2(x-3)=4$ for $x$.`,
                    hint: t`The two arguments require $x>3$; then exponentiate base $2$.`,
                    steps: [
                        t`Domain: $x+3>0$ and $x-3>0$, so $x>3$.`,
                        t`Combine: $\log_2((x+3)(x-3))=4$, so $(x+3)(x-3)=2^4=16$.`,
                        t`This is $x^2-9=16$, so $x^2=25$ and $x=\pm5$.`,
                        t`Reject $x=-5$ because it is outside the domain; $x=5$ is valid.`,
                    ],
                    result: t`$x=5$.`,
                },
                {
                    title: "Natural logarithms with a product inside",
                    prompt: t`Solve $\ln(x+1)+\ln(x-1)=\ln 8$.`,
                    hint: t`Combine the left side as $\ln((x+1)(x-1))$ and compare arguments.`,
                    steps: [
                        t`Domain: $x+1>0$ and $x-1>0$, so $x>1$.`,
                        t`Combine: $\ln(x^2-1)=\ln 8$, hence $x^2-1=8$.`,
                        t`Then $x^2=9$, giving $x=3$ or $x=-3$.`,
                        t`Only $x=3$ satisfies $x>1$.`,
                    ],
                    result: t`$x=3$.`,
                },
            ],
            "A stable computation": [
                {
                    title: "Two equal exponential terms",
                    prompt: t`Evaluate $\log(e^{500}+e^{500})$ using the log-sum-exp identity.`,
                    hint: t`Take $m=500$ so both shifted exponents are $0$.`,
                    steps: [
                        t`With $m=500$, write $e^{500}+e^{500}=e^{500}(e^0+e^0)$.`,
                        t`Taking logs gives $500+\log(2)$.`,
                        t`Numerically, $500+\ln2\approx500.693147$.`,
                    ],
                    result: t`$500+\ln2\approx500.693147$.`,
                },
                {
                    title: "Shifting a two-term sum",
                    prompt: t`Evaluate $\log(e^{40}+e^{42})$ using the log-sum-exp identity.`,
                    hint: t`Choose the maximum exponent $m=42$.`,
                    steps: [
                        t`Factor out $e^{42}$: $e^{40}+e^{42}=e^{42}(e^{-2}+1)$.`,
                        t`Take logs: $42+\log(1+e^{-2})$.`,
                        t`Since $e^{-2}\approx0.135335$, the result is approximately $42.126928$.`,
                    ],
                    result: t`$42+\ln(1+e^{-2})\approx42.126928$.`,
                },
                {
                    title: "A stable computation with negative exponents",
                    prompt: t`Evaluate $\log(e^{-3}+e^{-1})$ using the log-sum-exp identity.`,
                    hint: t`Here the maximum exponent is $m=-1$.`,
                    steps: [
                        t`Factor out $e^{-1}$: $e^{-3}+e^{-1}=e^{-1}(e^{-2}+1)$.`,
                        t`Take logs: $-1+\log(1+e^{-2})$.`,
                        t`Using $\ln(1+e^{-2})\approx0.126928$ gives approximately $-0.873072$.`,
                    ],
                    result: t`$-1+\ln(1+e^{-2})\approx-0.873072$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Distance interval and upward parabola",
                prompt: t`Solve $|x-3|\le4$ and write the solution as an interval. Then solve $x^2-9>0$.`,
                hint: t`For the first, read $|x-3|\le4$ as distance at most $4$ from $3$; for the second, factor as a difference of squares.`,
                steps: [
                    t`$|x-3|\le4$ means $-4\le x-3\le4$, so $-1\le x\le7$.`,
                    t`$x^2-9=(x-3)(x+3)$ has roots $-3$ and $3$.`,
                    t`The leading coefficient is positive, so the product is positive outside the roots.`,
                ],
                result: t`The absolute-value solution is $[-1,7]$; the quadratic solution is $(-\infty,-3)\cup(3,\infty)$.`,
            },
            {
                title: "Strict bound and downward-facing quadratic sign",
                prompt: t`Solve $|2x+1|<5$ and write the solution as an interval. Then solve $x^2-5x+6\le0$.`,
                hint: t`Solve the strict compound inequality, then factor the quadratic and test between its roots.`,
                steps: [
                    t`$-5<2x+1<5$, so $-6<2x<4$ and hence $-3<x<2$.`,
                    t`Factor $x^2-5x+6=(x-2)(x-3)$, with roots $2$ and $3$.`,
                    t`The product is non-positive between the roots because the leading coefficient is positive.`,
                ],
                result: t`The absolute-value solution is $(-3,2)$; the quadratic solution is $[2,3]$.`,
            },
            {
                title: "Union of rays and a negative-leading quadratic",
                prompt: t`Solve $|x+1|\ge3$ and write the solution as a union of intervals. Then solve $x^2-2x-8<0$.`,
                hint: t`Split the absolute-value inequality into two cases; factor the quadratic and check a point inside.`,
                steps: [
                    t`$|x+1|\ge3$ gives $x+1\ge3$ or $x+1\le-3$, so $x\ge2$ or $x\le-4$.`,
                    t`Factor $x^2-2x-8=(x-4)(x+2)$, with roots $-2$ and $4$.`,
                    t`The leading coefficient is positive and the inequality is strict, so the product is negative between the roots.`,
                ],
                result: t`The absolute-value solution is $(-\infty,-4]\cup[2,\infty)$; the quadratic solution is $(-2,4)$.`,
            },
        ],
        pitfalls: [
            t`Squaring both sides of an absolute-value inequality without checking signs can create false solutions; use distance or split into cases instead.`,
            t`Combining logarithms can extend the apparent domain; solve the simplified equation, then reject roots outside the intersection of the original domains.`,
            t`Writing $\log(x+y)=\log x+\log y$ or $e^{x+y}=e^x+e^y$ is wrong; products inside a log become sums, and sums in an exponent become products.`,
        ],
        coding: [
            {
                title: "Coding lab: Stable log-sum-exp",
                prompt: t`Implement solve(xs) for a non-empty list of floats. Return the log-sum-exp $\log\sum_i e^{x_i}$ rounded to 6 decimals, computed with the max-shift identity so large inputs do not overflow.`,
                language: "python",
                starter: t`import math

def solve(xs):
    # Return log-sum-exp(xs) rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(xs):
    m = max(xs)
    total = sum(math.exp(x - m) for x in xs)
    return round(m + math.log(total), 6)
`,
                hint: t`Compute m = max(xs), then sum math.exp(x - m) and add m + math.log(total).`,
                checks: [
                    t`Computes $m=\max_i x_i$ before exponentiating.`,
                    t`Returns a single float rounded to 6 decimals.`,
                    t`solve([0.0, 0.0]) returns 0.693147, and solve([1000.0, 1001.0]) is finite.`,
                ],
            },
            {
                title: "Coding lab: Absolute-value interval",
                prompt: t`Implement solve(center, radius) that returns the closed interval solving $|x-\text{center}|\le\text{radius}$ as a tuple (low, high), with both endpoints rounded to 6 decimals. If radius < 0, return None.`,
                language: "python",
                starter: t`def solve(center, radius):
    # Return (low, high) or None if radius < 0
    pass
`,
                solution: t`def solve(center, radius):
    if radius < 0:
        return None
    return (round(center - radius, 6), round(center + radius, 6))
`,
                hint: t`The solution is [center - radius, center + radius] when radius is non-negative; guard the negative case first.`,
                checks: [
                    t`Returns a pair (low, high) with low <= high for non-negative radius.`,
                    t`Both endpoints are rounded to 6 decimals.`,
                    t`solve(1.0, 2.0) returns (-1.0, 3.0) and solve(0.0, -1.0) returns None.`,
                ],
            },
            {
                title: "Coding lab: Quadratic inequality on an interval",
                prompt: t`Implement solve(a, b, c) for $a>0$ and discriminant $b^2-4ac\ge0$. Return the closed interval where $ax^2+bx+c\le0$ as (low, high), endpoints rounded to 6 decimals. Use math.sqrt.`,
                language: "python",
                starter: t`import math

def solve(a, b, c):
    # Return the interval where a*x**2 + b*x + c <= 0
    pass
`,
                solution: t`import math

def solve(a, b, c):
    disc = b * b - 4 * a * c
    root = math.sqrt(disc)
    low = (-b - root) / (2 * a)
    high = (-b + root) / (2 * a)
    return (round(low, 6), round(high, 6))
`,
                hint: t`Use the quadratic formula for the two roots; since a > 0, the expression is non-positive between them.`,
                checks: [
                    t`Computes the roots with math.sqrt of the discriminant.`,
                    t`Returns (low, high) rounded to 6 decimals with low <= high.`,
                    t`solve(1, 1, -6) returns (-3.0, 2.0).`,
                ],
            },
            {
                title: "Coding lab: Logarithmic equation with domain check",
                prompt: t`Implement solve(k, c) that solves $\log_2 x+\log_2(x-k)=c$ for real $x>\max(0,k)$. Rewrite as $x(x-k)=2^c$, use the quadratic formula, and return the valid solution rounded to 6 decimals, or None if no root satisfies both domain conditions.`,
                language: "python",
                starter: t`import math

def solve(k, c):
    # Solve log2(x) + log2(x-k) = c subject to x > 0 and x > k
    pass
`,
                solution: t`import math

def solve(k, c):
    target = 2.0 ** c
    root = math.sqrt(k * k + 4.0 * target)
    candidates = sorted([(k - root) / 2.0, (k + root) / 2.0])
    for x in candidates:
        if x > max(0.0, k):
            return round(x, 6)
    return None
`,
                hint: t`The equation becomes x**2 - k*x - 2**c = 0; keep only the root with x > 0 and x > k.`,
                checks: [
                    t`Uses x(x-k) = 2**c and the quadratic formula.`,
                    t`Rejects roots that fail x > 0 or x > k.`,
                    t`solve(2, 3) returns 4.0 and solve(0, 3) returns 2.828427.`,
                ],
            },
        ],
    },
    "L1.2": {
        bridge: {
            intro: t`A function is a rule that assigns exactly one output to each allowed input. This lesson develops the bookkeeping around that idea: which inputs are legal, what outputs are possible, how graphs transform when parameters change, and when a function can be undone. No calculus is needed; the main skills are solving simple equations, reading coordinates and tracking domains.`,
            assumes: [
                t`You can evaluate expressions such as $f(x)=x^2-3x$ at a given number and solve linear equations.`,
                t`You can plot points in the coordinate plane and read coordinates from a graph.`,
                t`You know that a square root is non-negative and that division by zero is undefined.`,
                t`You can solve $y=2x+3$ for $x$ in terms of $y$.`,
            ],
            glossary: [
                { term: "Domain", meaning: t`The set of inputs for which a function is defined.` },
                { term: "Range", meaning: t`The set of outputs the function actually produces.` },
                { term: "Composition", meaning: t`The function $(f\circ g)(x)=f(g(x))$, obtained by applying $g$ first and then $f$.` },
                { term: "Inverse function", meaning: t`A function $f^{-1}$ that undoes $f$: $f^{-1}(f(x))=x$ and $f(f^{-1}(y))=y$ on the appropriate domains.` },
                { term: "Transformation", meaning: t`A change to a graph described by parameters, such as $y=a f(b(x-h))+k$.` },
            ],
            check: {
                question: t`For $f(x)=\sqrt{x-1}$, find the domain, the range, and $f(5)$.`,
                answer: t`The square root requires $x-1\ge0$, so the domain is $[1,\infty)$. The output is always at least $0$ and every non-negative value occurs, so the range is $[0,\infty)$. Finally $f(5)=\sqrt4=2$.`,
            },
        },
        deepDive: [
            {
                heading: "Domain first, then algebra",
                paragraphs: [
                    t`A formula alone does not specify a function; its domain must also be clear. Three recurring restrictions determine the domain: a denominator cannot vanish, the argument of an even root such as $\sqrt{u}$ must be non-negative, and the argument of a logarithm must be positive. The range is the set of outputs, which can often be read from monotonicity or from a bound such as $\sqrt{u}\ge0$. Composition adds two conditions: $x$ must be in the domain of $g$, and $g(x)$ must lie in the domain of $f$.`,
                    t`An inverse exists on a stated domain only when the function is one-to-one there: distinct inputs give distinct outputs. Graphically this is the horizontal line test. To find an inverse, write $y=f(x)$, solve for $x$ in terms of $y$ when possible, and record the inverse domain as the range of $f$. Restricting the domain can make a non-injective function invertible: $x^2$ on $\mathbb{R}$ fails the test, but on $[0,\infty)$ its inverse is $\sqrt{y}$. Always check an inverse by composing both ways.`,
                ],
            },
            {
                heading: "Read parameters as operations in a fixed order",
                paragraphs: [
                    t`For $y=a f(b(x-h))+k$, track one base point $(u,f(u))$ on the graph of $f$. Setting $b(x-h)=u$ gives the new horizontal coordinate $x=h+u/b$, and the new vertical coordinate is $y=a f(u)+k$. Thus horizontal scaling by $1/|b|$ and a shift by $h$ happen inside, followed by vertical scaling by $|a|$, reflection across the $x$-axis when $a<0$, and vertical shift by $k$. In particular, $f(x-h)$ shifts the graph right by $h$, while $f(x+h)$ shifts it left.`,
                    t`Reading transformations through point tracking prevents sign errors. For example, $y=-3(x+2)^2+5$ takes the vertex $(0,0)$ of $y=x^2$ to $x=-2$ and $y=5$, so the vertex is $(-2,5)$; the factor $-3$ reflects the parabola and stretches it vertically by $3$. When several parameters are present, apply horizontal operations before vertical ones and test at least one point to confirm the result.`,
                ],
            },
        ],
        exampleVariants: {
            "Domain and range from a formula": [
                {
                    title: "A reversed square-root argument",
                    prompt: t`Find the domain and range of $f(x)=\sqrt{4-x}$.`,
                    hint: t`Require the quantity under the root to be non-negative; the root itself is non-negative.`,
                    steps: [
                        t`The root requires $4-x\ge0$, which is $x\le4$; the domain is $(-\infty,4]$.`,
                        t`For every $x\le4$, $\sqrt{4-x}\ge0$, so the range is contained in $[0,\infty)$.`,
                        t`As $x$ moves from $4$ toward $-\infty$, the output passes continuously through every value in $[0,\infty)$, so no non-negative value is missed.`,
                    ],
                    result: t`Domain $(-\infty,4]$, range $[0,\infty)$.`,
                },
                {
                    title: "A shifted reciprocal",
                    prompt: t`Find the domain and range of $f(x)=\frac{1}{x+3}$.`,
                    hint: t`Exclude the input that makes the denominator zero, and ask which outputs a nonzero reciprocal can produce.`,
                    steps: [
                        t`The denominator $x+3$ vanishes at $x=-3$, so the domain is $\mathbb{R}\setminus\{-3\}$.`,
                        t`A reciprocal of a nonzero number is never $0$, so $0$ is not in the range.`,
                        t`For any $y\ne0$, solving $y=1/(x+3)$ gives $x=1/y-3\ne-3$, so every nonzero output occurs.`,
                    ],
                    result: t`Domain $\mathbb{R}\setminus\{-3\}$, range $\mathbb{R}\setminus\{0\}$.`,
                },
                {
                    title: "A square root shifted downward",
                    prompt: t`Find the domain and range of $f(x)=\sqrt{x+1}-2$.`,
                    hint: t`Find the domain of the root first, then use the inequality $\sqrt{x+1}\ge0$.`,
                    steps: [
                        t`The root requires $x+1\ge0$, so the domain is $[-1,\infty)$.`,
                        t`Since $\sqrt{x+1}\ge0$, subtracting $2$ gives $f(x)\ge-2$.`,
                        t`At $x=-1$ the value is $-2$, and the root grows without bound, so every value at least $-2$ is attained.`,
                    ],
                    result: t`Domain $[-1,\infty)$, range $[-2,\infty)$.`,
                },
            ],
            "Finding an inverse": [
                {
                    title: "Inverse of an affine function",
                    prompt: t`Find the inverse of $f(x)=5x-2$.`,
                    hint: t`Write $y=5x-2$ and solve for $x$.`,
                    steps: [
                        t`Set $y=5x-2$.`,
                        t`Add $2$ and divide by $5$: $x=(y+2)/5$.`,
                        t`Swap labels to write $f^{-1}(x)=\frac{x+2}{5}$; composing gives $f^{-1}(f(x))=\frac{(5x-2)+2}{5}=x$.`,
                    ],
                    result: t`$f^{-1}(x)=\frac{x+2}{5}$.`,
                },
                {
                    title: "Restricting a square to make it invertible",
                    prompt: t`Find the inverse of $g(x)=(x-1)^2$ on the domain $[1,\infty)$.`,
                    hint: t`Solve $y=(x-1)^2$ and choose the branch with $x\ge1$.`,
                    steps: [
                        t`The range of $g$ on $[1,\infty)$ is $[0,\infty)$.`,
                        t`Solving $y=(x-1)^2$ gives $x-1=\pm\sqrt{y}$; the condition $x\ge1$ forces the plus sign.`,
                        t`Thus $g^{-1}(y)=1+\sqrt{y}$ for $y\ge0$.`,
                        t`Without the domain restriction, $g(0)=g(2)=1$, so the function would not be one-to-one.`,
                    ],
                    result: t`$g^{-1}(x)=1+\sqrt{x}$ on $[0,\infty)$.`,
                },
                {
                    title: "Inverse of a reciprocal shift",
                    prompt: t`Find the domain, range and inverse of $f(x)=\frac{1}{x+2}$.`,
                    hint: t`Solve $y=1/(x+2)$ for $x$ and keep track of the excluded values.`,
                    steps: [
                        t`Domain: $x\ne-2$. Range: $y\ne0$, since a nonzero reciprocal is never zero.`,
                        t`From $y=1/(x+2)$ get $x+2=1/y$, so $x=1/y-2$.`,
                        t`For $x\ne0$, define $f^{-1}(x)=\frac{1}{x}-2$.`,
                        t`Check: $f^{-1}(f(x))=\frac{1}{1/(x+2)}-2=(x+2)-2=x$.`,
                    ],
                    result: t`Domain $\mathbb{R}\setminus\{-2\}$, range $\mathbb{R}\setminus\{0\}$, and $f^{-1}(x)=\frac1x-2$ on $\mathbb{R}\setminus\{0\}$.`,
                },
            ],
            "Sigmoid and logit are inverses": [
                {
                    title: "Sigmoid undoes logit",
                    prompt: t`Show that $\sigma(\operatorname{logit}(p))=p$ for $0<p<1$, where $\sigma(z)=\frac{1}{1+e^{-z}}$ and $\operatorname{logit}(p)=\ln\frac{p}{1-p}$.`,
                    hint: t`Let $z=\operatorname{logit}(p)$ and convert the logarithm into an exponential equation.`,
                    steps: [
                        t`Set $z=\ln\frac{p}{1-p}$, so $e^z=\frac{p}{1-p}$.`,
                        t`Then $e^{-z}=\frac{1-p}{p}$.`,
                        t`Substitute: $\sigma(z)=\frac{1}{1+(1-p)/p}=\frac{1}{1/p}=p$.`,
                    ],
                    result: t`$\sigma(\operatorname{logit}(p))=p$ on $(0,1)$.`,
                },
                {
                    title: "Evaluating a matched sigmoid and logit pair",
                    prompt: t`Compute $\operatorname{logit}(0.75)$ and verify numerically that $\sigma(\operatorname{logit}(0.75))=0.75$.`,
                    hint: t`The odds are $0.75/0.25=3$; use $\ln3$ in the sigmoid.`,
                    steps: [
                        t`The odds are $\frac{0.75}{0.25}=3$, so $\operatorname{logit}(0.75)=\ln3\approx1.098612$.`,
                        t`Substitute into the sigmoid: $e^{-\ln3}=e^{\ln(1/3)}=\frac13$.`,
                        t`Then $\sigma(\ln3)=\frac{1}{1+1/3}=\frac{3}{4}=0.75$, confirming the round trip.`,
                    ],
                    result: t`$\operatorname{logit}(0.75)=\ln3\approx1.098612$, and the sigmoid returns $0.75$.`,
                },
                {
                    title: "Solving a sigmoid equation by inverting",
                    prompt: t`Solve $\sigma(z)=0.8$ for $z$.`,
                    hint: t`Apply the inverse logit to both sides and simplify the odds.`,
                    steps: [
                        t`Since $\sigma$ is invertible, $z=\operatorname{logit}(0.8)=\ln\frac{0.8}{0.2}$.`,
                        t`The ratio is $4$, so $z=\ln4\approx1.386294$.`,
                        t`Check: $e^{-\ln4}=1/4$, so $\sigma(\ln4)=1/(1+1/4)=4/5=0.8$.`,
                    ],
                    result: t`$z=\ln4\approx1.386294$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Reciprocal shifted left",
                prompt: t`For $f(x)=\frac{1}{x+3}$, find the domain, range and inverse. Verify algebraically that $f^{-1}(f(x))=x$.`,
                hint: t`Exclude the pole $x=-3$, solve $y=1/(x+3)$ for $x$, and substitute back.`,
                steps: [
                    t`The denominator vanishes at $x=-3$, so the domain is $\mathbb{R}\setminus\{-3\}$; the reciprocal of a nonzero number is nonzero, and every nonzero value occurs, so the range is $\mathbb{R}\setminus\{0\}$.`,
                    t`Solve $y=1/(x+3)$: $x+3=1/y$, so $x=1/y-3$ and $f^{-1}(x)=\frac1x-3$ for $x\ne0$.`,
                    t`Verify: $f^{-1}(f(x))=\frac{1}{1/(x+3)}-3=(x+3)-3=x$.`,
                ],
                result: t`Domain $\mathbb{R}\setminus\{-3\}$, range $\mathbb{R}\setminus\{0\}$, and $f^{-1}(x)=\frac1x-3$; the composition check returns $x$.`,
            },
            {
                title: "Reciprocal with numerator two",
                prompt: t`For $f(x)=\frac{2}{x-1}$, find the domain, range and inverse. Verify algebraically that $f^{-1}(f(x))=x$.`,
                hint: t`Solve $y=2/(x-1)$ by multiplying both sides by $x-1$.`,
                steps: [
                    t`The domain excludes $x=1$; the range excludes $0$ because a nonzero numerator over a nonzero denominator is never zero.`,
                    t`From $y=2/(x-1)$ obtain $y(x-1)=2$, hence $x=1+2/y$. Thus $f^{-1}(x)=1+\frac2x$ on $\mathbb{R}\setminus\{0\}$.`,
                    t`Verify: $f^{-1}(f(x))=1+\frac{2}{2/(x-1)}=1+(x-1)=x$.`,
                ],
                result: t`Domain $\mathbb{R}\setminus\{1\}$, range $\mathbb{R}\setminus\{0\}$, and $f^{-1}(x)=1+\frac2x$; the composition check returns $x$.`,
            },
            {
                title: "Reciprocal with a scaled variable",
                prompt: t`For $f(x)=\frac{1}{2x}-1$, find the domain, range and inverse. Verify algebraically that $f^{-1}(f(x))=x$.`,
                hint: t`Add $1$, invert, then divide by $2$; the range excludes the horizontal level $-1$.`,
                steps: [
                    t`The domain is $\mathbb{R}\setminus\{0\}$. Since $\frac{1}{2x}$ is any nonzero number, subtracting $1$ gives any number except $-1$, so the range is $\mathbb{R}\setminus\{-1\}$.`,
                    t`Solve $y=\frac{1}{2x}-1$: $y+1=\frac{1}{2x}$, so $x=\frac{1}{2(y+1)}$. Hence $f^{-1}(x)=\frac{1}{2(x+1)}$ on $\mathbb{R}\setminus\{-1\}$.`,
                    t`Verify on the domain: $f^{-1}(f(x))=\frac{1}{2(1/(2x))}=\frac{1}{1/x}=x$.`,
                ],
                result: t`Domain $\mathbb{R}\setminus\{0\}$, range $\mathbb{R}\setminus\{-1\}$, and $f^{-1}(x)=\frac{1}{2(x+1)}$; the composition check returns $x$.`,
            },
        ],
        pitfalls: [
            t`Reading $f(x-h)$ as a shift left: inside the parentheses a minus sign shifts the graph right by $h$, because the base point at input $u=0$ moves to $x=h$.`,
            t`Writing an inverse before checking injectivity: $x^2$ on $\mathbb{R}$ has no inverse, while its restriction to $[0,\infty)$ does.`,
            t`Computing a composition without checking both domains: $f(g(x))$ requires $x$ in the domain of $g$ and $g(x)$ in the domain of $f$.`,
        ],
        coding: [
            {
                title: "Coding lab: Evaluate a transformed graph",
                prompt: t`Implement solve(x, a, b, h, k) for the transformation $y=a f(b(x-h))+k$ with base function $f(u)=u^2$. Return the value at $x$ rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(x, a, b, h, k):
    # Base function f(u) = u**2
    pass
`,
                solution: t`def solve(x, a, b, h, k):
    u = b * (x - h)
    y = a * (u ** 2) + k
    return round(y, 6)
`,
                hint: t`Apply the inside operations first: compute u = b*(x-h), then a*(u**2)+k.`,
                checks: [
                    t`Applies the horizontal shift and scaling inside before squaring.`,
                    t`Returns a float rounded to 6 decimals.`,
                    t`solve(1, 2, 3, 1, 4) returns 4.0 and solve(2, 1, 1, 0, 0) returns 4.0.`,
                ],
            },
            {
                title: "Coding lab: Inverse of an affine map",
                prompt: t`Implement solve(a, b) for $f(x)=ax+b$ with $a\ne0$. Return the pair (slope, intercept) for $f^{-1}(x)$, both rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(a, b):
    # Return the slope and intercept of the inverse of a*x + b
    pass
`,
                solution: t`def solve(a, b):
    return (round(1.0 / a, 6), round(-b / a, 6))
`,
                hint: t`From y = a*x + b, solve for x: x = (1/a)*y - b/a.`,
                checks: [
                    t`Uses the reciprocal of the slope $1/a$.`,
                    t`Returns two floats rounded to 6 decimals.`,
                    t`solve(2, 3) returns (0.5, -1.5).`,
                ],
            },
            {
                title: "Coding lab: Sigmoid and logit round trip",
                prompt: t`Implement solve(z) for $z\in[-50,50]$. Return the pair (round($\sigma(z)$, 6), round($\operatorname{logit}(\sigma(z))$, 6)), where $\sigma(z)=\frac{1}{1+e^{-z}}$ and $\operatorname{logit}(p)=\ln\frac{p}{1-p}$. Use a stable sigmoid computation that avoids overflow.`,
                language: "python",
                starter: t`import math

def solve(z):
    # Return (sigmoid(z), logit(sigmoid(z))) rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(z):
    if z >= 0:
        p = 1.0 / (1.0 + math.exp(-z))
    else:
        e = math.exp(z)
        p = e / (1.0 + e)
    value = math.log(p / (1.0 - p))
    return (round(p, 6), round(value, 6))
`,
                hint: t`For z >= 0 use 1/(1+exp(-z)); for z < 0 use exp(z)/(1+exp(z)), then apply math.log(p/(1-p)).`,
                checks: [
                    t`Avoids overflow for both positive and negative z.`,
                    t`Returns two floats rounded to 6 decimals.`,
                    t`solve(0) returns (0.5, 0.0) and solve(2) returns (0.880797, 2.0).`,
                ],
            },
            {
                title: "Coding lab: Inverse value by bisection",
                prompt: t`Implement solve(y) that returns $x$ rounded to 6 decimals satisfying $x^3+x+1=y$. Use 200 iterations of bisection on the increasing function $f(x)=x^3+x+1$ over $[-10,10]$. Return None if $y$ lies outside $[f(-10),f(10)]$.`,
                language: "python",
                starter: t`def solve(y):
    # Solve x**3 + x + 1 = y on [-10, 10] by bisection
    pass
`,
                solution: t`def solve(y):
    def f(x):
        return x ** 3 + x + 1.0
    lo = -10.0
    hi = 10.0
    if y < f(lo) or y > f(hi):
        return None
    for _ in range(200):
        mid = (lo + hi) / 2.0
        if f(mid) < y:
            lo = mid
        else:
            hi = mid
    return round((lo + hi) / 2.0, 6)
`,
                hint: t`Compare f(mid) with y; if f(mid) < y the root is to the right, so set lo = mid, otherwise set hi = mid.`,
                checks: [
                    t`Maintains the bracket [lo, hi] for 200 iterations.`,
                    t`Returns a float rounded to 6 decimals or None outside the bracket.`,
                    t`solve(3) returns 1.0 and solve(2000) returns None.`,
                ],
            },
        ],
    },
    "L1.3": {
        bridge: {
            intro: t`This lesson connects right-triangle trigonometry and circles to coordinates, then uses the same coordinate viewpoint to introduce complex numbers. You need only high-school trigonometry, the Pythagorean theorem and basic binomial algebra. Radians, angle identities and polar form are the standard language for rotations, periodic signals and Fourier methods later in the course.`,
            assumes: [
                t`You know the definitions of sine, cosine and tangent in a right triangle.`,
                t`You can use the Pythagorean theorem and the $30$–$60$–$90$ and $45$–$45$–$90$ triangles.`,
                t`You can multiply two binomials and collect real and imaginary terms.`,
                t`You know that a full turn is $360^\circ$ and a right angle is $90^\circ$.`,
            ],
            glossary: [
                { term: "Radian", meaning: t`The angle subtended by an arc of length equal to the radius on the unit circle; a full turn is $2\pi$ radians.` },
                { term: "Unit circle", meaning: t`The circle $x^2+y^2=1$; the point at angle $\theta$ has coordinates $(\cos\theta,\sin\theta)$.` },
                { term: "Modulus", meaning: t`The distance of a complex number $z=x+iy$ from the origin: $|z|=\sqrt{x^2+y^2}$.` },
                { term: "Complex conjugate", meaning: t`For $z=x+iy$, the conjugate is $\bar z=x-iy$, obtained by reflecting across the real axis.` },
                { term: "Euler's formula", meaning: t`The identity $e^{i\theta}=\cos\theta+i\sin\theta$, which encodes rotation by angle $\theta$.` },
            ],
            check: {
                question: t`Evaluate $\cos\frac{\pi}{3}$, $\sin\frac{\pi}{3}$ and the modulus $|3+4i|$.`,
                answer: t`The angle $\pi/3$ is $60^\circ$; from the $30$–$60$–$90$ triangle the coordinates on the unit circle are $\left(\frac12,\frac{\sqrt3}{2}\right)$. Thus $\cos\frac{\pi}{3}=\frac12$ and $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$. Also $|3+4i|=\sqrt{3^2+4^2}=\sqrt{25}=5$.`,
            },
        },
        deepDive: [
            {
                heading: "The unit circle is a coordinate dictionary",
                paragraphs: [
                    t`Radian measure is defined by arc length on the unit circle, so a full turn is $2\pi$ radians and $180^\circ=\pi$ radians. The point at angle $\theta$ has coordinates $(\cos\theta,\sin\theta)$, which immediately gives the Pythagorean identity $\cos^2\theta+\sin^2\theta=1$ and the sign pattern of the four quadrants. Exact values come from the two reference triangles: $\frac12$ and $\frac{\sqrt3}{2}$ at $30^\circ$ and $60^\circ$, and $\frac{\sqrt2}{2}$ at $45^\circ$.`,
                    t`The addition formulas $\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta$ and $\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$ express the composition of rotations. Double-angle identities are the special case $\alpha=\beta=\theta$: they convert a rotation by $2\theta$ into algebra in $\sin\theta$ and $\cos\theta$. Any triangle problem can be reduced to coordinates on the unit circle, which is why trigonometry and complex numbers share the same machinery.`,
                ],
            },
            {
                heading: "Polar form turns powers and division into arithmetic",
                paragraphs: [
                    t`Identify the complex number $z=x+iy$ with the point $(x,y)$. Its modulus is $r=\sqrt{x^2+y^2}$ and its argument $\theta$ satisfies $x=r\cos\theta$, $y=r\sin\theta$. Euler's formula writes this as $z=re^{i\theta}$. Multiplication then multiplies moduli and adds angles: $z_1z_2=r_1r_2e^{i(\theta_1+\theta_2)}$. Repeated powers follow from de Moivre's formula, $z^n=r^ne^{in\theta}$, after which the angle may be reduced modulo $2\pi$.`,
                    t`Division is easiest in rectangular form by multiplying numerator and denominator by the conjugate: $\frac{z}{w}=\frac{z\bar w}{|w|^2}$, since $(a+bi)(a-bi)=a^2+b^2$. In polar form division subtracts angles and divides moduli. When converting back from polar to rectangular coordinates, use the reduced angle and the exact values on the unit circle; keeping angles in radians throughout avoids conversion errors.`,
                ],
            },
        ],
        exampleVariants: {
            "Exact values from geometry": [
                {
                    title: "The $45^\circ$ reference triangle",
                    prompt: t`Use the unit circle to find $\cos\frac{\pi}{4}$ and $\sin\frac{\pi}{4}$.`,
                    hint: t`A $45^\circ$ right triangle with hypotenuse $1$ has equal legs by symmetry.`,
                    steps: [
                        t`Write $\frac{\pi}{4}=45^\circ$; the triangle formed with the $x$-axis has two equal legs $a$.`,
                        t`The Pythagorean theorem gives $a^2+a^2=1$, so $a^2=\frac12$ and $a=\frac{\sqrt2}{2}$.`,
                        t`Both coordinates are positive in the first quadrant, so $\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$ and $\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$.`,
                    ],
                    result: t`$\left(\cos\frac{\pi}{4},\sin\frac{\pi}{4}\right)=\left(\frac{\sqrt2}{2},\frac{\sqrt2}{2}\right)$.`,
                },
                {
                    title: "The $30^\circ$ reference triangle",
                    prompt: t`Use the unit circle to find $\cos\frac{\pi}{6}$ and $\sin\frac{\pi}{6}$.`,
                    hint: t`Split an equilateral triangle of side $1$ in half; the short leg is $\frac12$.`,
                    steps: [
                        t`The angle $\frac{\pi}{6}$ is $30^\circ$, opposite the short leg of a $30$–$60$–$90$ triangle with hypotenuse $1$.`,
                        t`Thus the vertical coordinate is $\sin\frac{\pi}{6}=\frac12$.`,
                        t`The other leg is $\frac{\sqrt3}{2}$, so $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$.`,
                    ],
                    result: t`$\left(\cos\frac{\pi}{6},\sin\frac{\pi}{6}\right)=\left(\frac{\sqrt3}{2},\frac12\right)$.`,
                },
                {
                    title: "A second-quadrant angle",
                    prompt: t`Use the unit circle to find $\cos\frac{2\pi}{3}$ and $\sin\frac{2\pi}{3}$.`,
                    hint: t`The angle $\frac{2\pi}{3}=120^\circ$ has reference angle $\frac{\pi}{3}$ in quadrant II.`,
                    steps: [
                        t`The reference angle is $\frac{\pi}{3}=60^\circ$, whose coordinates have magnitudes $\frac12$ and $\frac{\sqrt3}{2}$.`,
                        t`In quadrant II the $x$-coordinate is negative and the $y$-coordinate is positive.`,
                        t`Therefore $\cos\frac{2\pi}{3}=-\frac12$ and $\sin\frac{2\pi}{3}=\frac{\sqrt3}{2}$.`,
                    ],
                    result: t`$\left(\cos\frac{2\pi}{3},\sin\frac{2\pi}{3}\right)=\left(-\frac12,\frac{\sqrt3}{2}\right)$.`,
                },
            ],
            "Computing sin 15° exactly": [
                {
                    title: "Cosine of $15^\circ$ by difference",
                    prompt: t`Use the angle difference formula to evaluate $\cos 15^\circ=\cos(45^\circ-30^\circ)$.`,
                    hint: t`Use $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$.`,
                    steps: [
                        t`$\cos(45^\circ-30^\circ)=\cos45^\circ\cos30^\circ+\sin45^\circ\sin30^\circ$.`,
                        t`Substitute the known values: $\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac{\sqrt2}{2}\cdot\frac12$.`,
                        t`Combine terms over $4$: $\frac{\sqrt6+\sqrt2}{4}$.`,
                    ],
                    result: t`$\cos 15^\circ=\frac{\sqrt6+\sqrt2}{4}\approx0.965926$.`,
                },
                {
                    title: "Tangent of $15^\circ$ from tangent difference",
                    prompt: t`Use $\tan(45^\circ-30^\circ)$ to compute $\tan 15^\circ$ exactly.`,
                    hint: t`Use $\tan(\alpha-\beta)=\frac{\tan\alpha-\tan\beta}{1+\tan\alpha\tan\beta}$ with $\tan30^\circ=1/\sqrt3$.`,
                    steps: [
                        t`$\tan 15^\circ=\frac{1-1/\sqrt3}{1+1/\sqrt3}$.`,
                        t`Multiply numerator and denominator by $\sqrt3$: $\frac{\sqrt3-1}{\sqrt3+1}$.`,
                        t`Rationalise by multiplying by $\frac{\sqrt3-1}{\sqrt3-1}$: $\frac{(\sqrt3-1)^2}{3-1}=\frac{4-2\sqrt3}{2}$.`,
                        t`Simplify to $2-\sqrt3\approx0.267949$.`,
                    ],
                    result: t`$\tan 15^\circ=2-\sqrt3\approx0.267949$.`,
                },
                {
                    title: "Sine of $75^\circ$ by sum",
                    prompt: t`Use the angle sum formula to evaluate $\sin 75^\circ=\sin(45^\circ+30^\circ)$.`,
                    hint: t`Use $\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$.`,
                    steps: [
                        t`$\sin(45^\circ+30^\circ)=\sin45^\circ\cos30^\circ+\cos45^\circ\sin30^\circ$.`,
                        t`Substitute: $\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac{\sqrt2}{2}\cdot\frac12$.`,
                        t`Add over the common denominator $4$: $\frac{\sqrt6+\sqrt2}{4}$.`,
                    ],
                    result: t`$\sin 75^\circ=\frac{\sqrt6+\sqrt2}{4}\approx0.965926$.`,
                },
            ],
            "Dividing complex numbers": [
                {
                    title: "Dividing by $1+i$",
                    prompt: t`Simplify $\frac{4+2i}{1+i}$.`,
                    hint: t`Multiply numerator and denominator by the conjugate $1-i$.`,
                    steps: [
                        t`$\frac{4+2i}{1+i}=\frac{(4+2i)(1-i)}{(1+i)(1-i)}$.`,
                        t`The denominator is $1^2+1^2=2$.`,
                        t`The numerator is $4-4i+2i-2i^2=4-2i+2=6-2i$.`,
                        t`Divide both terms by $2$: $3-i$.`,
                    ],
                    result: t`$\frac{4+2i}{1+i}=3-i$.`,
                },
                {
                    title: "Dividing by $1+2i$",
                    prompt: t`Write $\frac{2-3i}{1+2i}$ in the form $a+bi$.`,
                    hint: t`Use the conjugate $1-2i$; the denominator becomes $1^2+2^2=5$.`,
                    steps: [
                        t`Multiply by $\frac{1-2i}{1-2i}$: denominator $1+4=5$.`,
                        t`Numerator: $(2-3i)(1-2i)=2-4i-3i+6i^2=2-7i-6=-4-7i$.`,
                        t`Divide each term by $5$: $-\frac45-\frac75 i$.`,
                    ],
                    result: t`$\frac{2-3i}{1+2i}=-\frac45-\frac75 i$.`,
                },
                {
                    title: "A real numerator over a complex denominator",
                    prompt: t`Simplify $\frac{5}{2-i}$.`,
                    hint: t`Multiply by the conjugate $2+i$; the denominator is $2^2+1^2=5$.`,
                    steps: [
                        t`$\frac{5}{2-i}=\frac{5(2+i)}{(2-i)(2+i)}$.`,
                        t`The denominator is $4+1=5$.`,
                        t`Cancel the factor $5$: $\frac{5(2+i)}{5}=2+i$.`,
                    ],
                    result: t`$\frac{5}{2-i}=2+i$.`,
                },
            ],
            "A high power via polar form": [
                {
                    title: "A negative imaginary power",
                    prompt: t`Compute $(1-i)^6$ using polar form.`,
                    hint: t`Find the modulus and argument of $1-i$, then apply $z^n=r^ne^{in\theta}$.`,
                    steps: [
                        t`$1-i$ has modulus $\sqrt{1^2+(-1)^2}=\sqrt2$ and argument $-\frac{\pi}{4}$.`,
                        t`Thus $(1-i)^6=(\sqrt2)^6 e^{-i6\pi/4}=8e^{-i3\pi/2}$.`,
                        t`Adding $2\pi$ gives angle $\frac{\pi}{2}$, and $e^{i\pi/2}=i$.`,
                    ],
                    result: t`$(1-i)^6=8i$.`,
                },
                {
                    title: "A fourth power with exact coordinates",
                    prompt: t`Compute $(\sqrt3+i)^4$ using polar form.`,
                    hint: t`The modulus is $2$ and the angle is $\frac{\pi}{6}$.`,
                    steps: [
                        t`$\sqrt3+i=2\left(\frac{\sqrt3}{2}+\frac12 i\right)=2e^{i\pi/6}$.`,
                        t`Raise to the fourth power: $2^4e^{i4\pi/6}=16e^{i2\pi/3}$.`,
                        t`Use $\cos\frac{2\pi}{3}=-\frac12$ and $\sin\frac{2\pi}{3}=\frac{\sqrt3}{2}$.`,
                        t`Thus the result is $16\left(-\frac12+\frac{\sqrt3}{2}i\right)=-8+8\sqrt3\,i$.`,
                    ],
                    result: t`$(\sqrt3+i)^4=-8+8\sqrt3\,i$.`,
                },
                {
                    title: "A full turn cancels",
                    prompt: t`Compute $(1+i)^8$ using polar form.`,
                    hint: t`The angle of $1+i$ is $\frac{\pi}{4}$, so multiplying by $8$ produces a full multiple of $2\pi$.`,
                    steps: [
                        t`$1+i=\sqrt2\,e^{i\pi/4}$.`,
                        t`Then $(1+i)^8=(\sqrt2)^8e^{i8\pi/4}=16e^{i2\pi}$.`,
                        t`Since $e^{i2\pi}=1$, the result is the positive real number $16$.`,
                    ],
                    result: t`$(1+i)^8=16$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "The cosine double-angle identity in cosine form",
                prompt: t`Starting from the addition formulas, derive $\cos(2\theta)=2\cos^2\theta-1$.`,
                hint: t`Set $\alpha=\beta=\theta$ in $\cos(\alpha+\beta)$ and replace $\sin^2\theta$ using the Pythagorean identity.`,
                steps: [
                    t`$\cos(2\theta)=\cos(\theta+\theta)=\cos\theta\cos\theta-\sin\theta\sin\theta=\cos^2\theta-\sin^2\theta$.`,
                    t`From $\sin^2\theta+\cos^2\theta=1$, write $\sin^2\theta=1-\cos^2\theta$.`,
                    t`Substitute: $\cos(2\theta)=\cos^2\theta-(1-\cos^2\theta)=2\cos^2\theta-1$.`,
                ],
                result: t`$\cos(2\theta)=2\cos^2\theta-1$.`,
            },
            {
                title: "The sine double-angle identity",
                prompt: t`Starting from the addition formulas, derive $\sin(2\theta)=2\sin\theta\cos\theta$.`,
                hint: t`Set $\alpha=\beta=\theta$ in $\sin(\alpha+\beta)$ and collect like terms.`,
                steps: [
                    t`Use the addition formula $\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$.`,
                    t`Set $\alpha=\beta=\theta$: $\sin(2\theta)=\sin\theta\cos\theta+\cos\theta\sin\theta$.`,
                    t`The two products are equal, so they add to $2\sin\theta\cos\theta$.`,
                ],
                result: t`$\sin(2\theta)=2\sin\theta\cos\theta$.`,
            },
            {
                title: "The tangent double-angle identity",
                prompt: t`Using the double-angle formulas for sine and cosine, derive $\tan(2\theta)=\frac{2\tan\theta}{1-\tan^2\theta}$.`,
                hint: t`Write $\tan(2\theta)=\sin(2\theta)/\cos(2\theta)$ and divide numerator and denominator by $\cos^2\theta$.`,
                steps: [
                    t`$\tan(2\theta)=\frac{\sin(2\theta)}{\cos(2\theta)}=\frac{2\sin\theta\cos\theta}{\cos^2\theta-\sin^2\theta}$.`,
                    t`Divide numerator and denominator by $\cos^2\theta$, assuming $\cos\theta\ne0$.`,
                    t`The numerator becomes $2\frac{\sin\theta}{\cos\theta}=2\tan\theta$.`,
                    t`The denominator becomes $1-\frac{\sin^2\theta}{\cos^2\theta}=1-\tan^2\theta$.`,
                ],
                result: t`$\tan(2\theta)=\frac{2\tan\theta}{1-\tan^2\theta}$ where both sides are defined.`,
            },
        ],
        pitfalls: [
            t`Plugging degrees into formulas derived in radians: convert with $\theta_{\text{rad}}=\theta_{\text{deg}}\pi/180$ before using derivative or series identities.`,
            t`Dividing complex numbers with the wrong conjugate sign: $(a+bi)(a-bi)=a^2+b^2$, and the conjugate of $1+2i$ is $1-2i$.`,
            t`Forgetting to reduce the angle modulo $2\pi$ or confusing modulus with squared modulus: $|x+iy|=\sqrt{x^2+y^2}$, not $x^2+y^2$.`,
        ],
        coding: [
            {
                title: "Coding lab: Trig values from degrees",
                prompt: t`Implement solve(degrees) that converts the angle to radians using $\theta=\text{degrees}\cdot\pi/180$ and returns the pair (round($\cos\theta$, 6), round($\sin\theta$, 6)).`,
                language: "python",
                starter: t`import math

def solve(degrees):
    # Convert degrees to radians and return (cos, sin)
    pass
`,
                solution: t`import math

def solve(degrees):
    theta = degrees * math.pi / 180.0
    return (round(math.cos(theta), 6), round(math.sin(theta), 6))
`,
                hint: t`Use math.radians(degrees) or multiply by math.pi/180, then call math.cos and math.sin.`,
                checks: [
                    t`Converts from degrees to radians before evaluating.`,
                    t`Returns two floats rounded to 6 decimals.`,
                    t`solve(60) returns (0.5, 0.866025) and solve(180) returns (-1.0, 0.0).`,
                ],
            },
            {
                title: "Coding lab: Complex multiplication",
                prompt: t`Implement solve(a, b, c, d) that multiplies $a+bi$ and $c+di$ and returns the result as (round(real, 6), round(imag, 6)).`,
                language: "python",
                starter: t`def solve(a, b, c, d):
    # Return the product (a + b*i)*(c + d*i) as (real, imag)
    pass
`,
                solution: t`def solve(a, b, c, d):
    real = a * c - b * d
    imag = a * d + b * c
    return (round(real, 6), round(imag, 6))
`,
                hint: t`Expand (a+bi)(c+di) and use i**2 = -1: real part ac - bd, imaginary part ad + bc.`,
                checks: [
                    t`Uses the rule $i^2=-1$ in the real part.`,
                    t`Returns two floats rounded to 6 decimals.`,
                    t`solve(1, 2, 3, 4) returns (-5.0, 10.0) and solve(1, 1, 1, -1) returns (2.0, 0.0).`,
                ],
            },
            {
                title: "Coding lab: Rectangular to polar",
                prompt: t`Implement solve(x, y) that converts $z=x+iy$ to polar form and returns (round(modulus, 6), round(argument, 6)), where the modulus is $\sqrt{x^2+y^2}$ and the argument is the principal angle in $(-\pi,\pi]$ computed with math.atan2(y, x). For $(0,0)$, return (0.0, 0.0).`,
                language: "python",
                starter: t`import math

def solve(x, y):
    # Return (modulus, argument) rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(x, y):
    if x == 0 and y == 0:
        return (0.0, 0.0)
    return (round(math.hypot(x, y), 6), round(math.atan2(y, x), 6))
`,
                hint: t`Use math.hypot(x, y) for the modulus and math.atan2(y, x) for the angle; guard the origin.`,
                checks: [
                    t`Computes the modulus with both coordinates squared.`,
                    t`Uses atan2 so the quadrant of the angle is correct.`,
                    t`solve(1, 1) returns (1.414214, 0.785398) and solve(-1, 0) returns (1.0, 3.141593).`,
                ],
            },
            {
                title: "Coding lab: Complex power via polar form",
                prompt: t`Implement solve(a, b, n) for an integer $n\ge1$ that computes $(a+bi)^n$ using polar form. Return (round(real, 6), round(imag, 6)), and replace any component with absolute value below $10^{-9}$ by $0.0$ before rounding. For $(a,b)=(0,0)$, return (0.0, 0.0).`,
                language: "python",
                starter: t`import math

def solve(a, b, n):
    # Compute (a + b*i)**n via modulus and argument
    pass
`,
                solution: t`import math

def solve(a, b, n):
    r = math.hypot(a, b)
    if r == 0.0:
        return (0.0, 0.0)
    theta = math.atan2(b, a)
    rn = r ** n
    angle = n * theta
    real = rn * math.cos(angle)
    imag = rn * math.sin(angle)
    if abs(real) < 1e-9:
        real = 0.0
    if abs(imag) < 1e-9:
        imag = 0.0
    return (round(real, 6), round(imag, 6))
`,
                hint: t`Compute r**n and n*atan2(b, a), then convert back with cos and sin; normalize tiny components to zero.`,
                checks: [
                    t`Uses modulus and argument rather than repeated multiplication.`,
                    t`Normalizes numerical noise below $10^{-9}$.`,
                    t`solve(1, 1, 10) returns (0.0, 32.0) and solve(1, -1, 8) returns (16.0, 0.0).`,
                ],
            },
        ],
    },
    "L1.4": {
        bridge: {
            intro: t`This lesson studies lists of numbers produced by a rule and asks what they approach in the long run. It then sums such lists and develops tests for whether an infinite sum settles on a finite value. The prerequisites are high-school algebra: fractions, powers, inequalities and function notation. No calculus is assumed; the formal definition of a limit is introduced here.`,
            assumes: [
                t`You can simplify fractions and factor or expand simple polynomials.`,
                t`You know exponent rules and are comfortable with inequalities and absolute value.`,
                t`You can evaluate a formula at integer values $n=1,2,3,\ldots$.`,
                t`You recognise the pattern of a finite sum and can add a small number of terms by hand.`,
            ],
            glossary: [
                { term: "Sequence", meaning: t`An ordered list $a_1,a_2,a_3,\ldots$ of numbers, one for each positive integer index.` },
                { term: "Limit", meaning: t`A number $L$ such that the terms $a_n$ eventually stay arbitrarily close to $L$; written $\lim_{n\to\infty}a_n=L$.` },
                { term: "Series", meaning: t`The formal sum $\sum_{k=1}^{\infty}a_k$ of a sequence, defined as the limit of its partial sums.` },
                { term: "Geometric series", meaning: t`A series whose terms have a constant ratio $r$; it converges exactly when $|r|<1$.` },
                { term: "Binomial coefficient", meaning: t`The number $\binom nk$ of ways to choose $k$ objects from $n$, appearing in the expansion of $(x+y)^n$.` },
            ],
            check: {
                question: t`Compute $\lim_{n\to\infty}\frac{2n+1}{n+2}$ and evaluate $\sum_{k=0}^{\infty}\left(\frac12\right)^k$.`,
                answer: t`Divide numerator and denominator by $n$: $\frac{2+1/n}{1+2/n}\to\frac21=2$. The geometric series has ratio $r=\frac12$ with $|r|<1$, so its sum is $\frac{1}{1-1/2}=2$.`,
            },
        },
        deepDive: [
            {
                heading: "A limit is a promise about every tolerance",
                paragraphs: [
                    t`The statement $\lim_{n\to\infty}a_n=L$ means: for every $\varepsilon>0$ there exists an integer $N$ such that for all $n>N$, $|a_n-L|<\varepsilon$. The order of quantifiers matters: $N$ may depend on $\varepsilon$, but once chosen it must work for every later index $n$. To prove a limit from this definition, start with the inequality $|a_n-L|<\varepsilon$ and solve it for a sufficient condition $n>N(\varepsilon)$. To compute limits of rational expressions in $n$, divide numerator and denominator by the highest power present and apply the limit laws.`,
                    t`A sequence converges only if it eventually stays inside every small interval around one number. Growth to infinity or continuing oscillation is divergence. In particular, infinity is not a number to substitute into expressions; expressions such as $\frac{1}{n}$ tend to $0$ because $1/n$ becomes smaller than any prescribed positive tolerance for all sufficiently large $n$.`,
                ],
            },
            {
                heading: "Series are limits of partial sums",
                paragraphs: [
                    t`An infinite series $\sum_{k=1}^{\infty}a_k$ is defined by the limit of its partial sums $S_N=\sum_{k=1}^{N}a_k$. A finite sum is ordinary arithmetic; convergence is a statement about the sequence $S_N$. For a geometric series starting at $k=0$, subtracting $rS_N$ from $S_N$ gives $(1-r)S_N=1-r^{N+1}$, so $\sum_{k=0}^{\infty}r^k=\frac{1}{1-r}$ when $|r|<1$, while $|r|\ge1$ gives divergence. If the sum starts at $k=1$, the first term is $ar$.`,
                    t`Telescoping sums make cancellation explicit: writing a term as a difference $b_k-b_{k+1}$ leaves only the first and last pieces in the partial sum. Partial fractions can produce such a form. The binomial theorem expands $(x+y)^n=\sum_{k=0}^{n}\binom nk x^{n-k}y^k$, and the ratio test examines $\rho=\lim_{k\to\infty}|a_{k+1}/a_k|$: convergence for $\rho<1$, divergence for $\rho>1$, and no conclusion at $\rho=1$. Rearranging an infinite series is justified only under additional conditions such as absolute convergence.`,
                ],
            },
        ],
        exampleVariants: {
            "A rational sequence": [
                {
                    title: "A cubic rational sequence",
                    prompt: t`Compute $\lim_{n\to\infty}\frac{5n^3-n}{2n^3+4}$.`,
                    hint: t`Divide numerator and denominator by the dominant power $n^3$.`,
                    steps: [
                        t`Divide by $n^3$: $\frac{5n^3-n}{2n^3+4}=\frac{5-1/n^2}{2+4/n^3}$.`,
                        t`As $n\to\infty$, $1/n^2\to0$ and $4/n^3\to0$.`,
                        t`Limit laws give $\frac{5-0}{2+0}=\frac52$.`,
                    ],
                    result: t`The limit is $\frac52$.`,
                },
                {
                    title: "A linear rational sequence",
                    prompt: t`Compute $\lim_{n\to\infty}\frac{4n+1}{2n-3}$.`,
                    hint: t`Divide numerator and denominator by $n$.`,
                    steps: [
                        t`Divide by $n$: $\frac{4n+1}{2n-3}=\frac{4+1/n}{2-3/n}$.`,
                        t`As $n\to\infty$, $1/n\to0$ and $3/n\to0$.`,
                        t`Therefore the limit is $\frac42=2$.`,
                    ],
                    result: t`The limit is $2$.`,
                },
                {
                    title: "A quadratic rational sequence",
                    prompt: t`Compute $\lim_{n\to\infty}\frac{n^2+3n}{2n^2-n+1}$.`,
                    hint: t`Divide every term by $n^2$ and evaluate the vanishing fractions.`,
                    steps: [
                        t`$\frac{n^2+3n}{2n^2-n+1}=\frac{1+3/n}{2-1/n+1/n^2}$.`,
                        t`As $n\to\infty$, $3/n\to0$, $1/n\to0$ and $1/n^2\to0$.`,
                        t`The limit is $\frac{1+0}{2-0+0}=\frac12$.`,
                    ],
                    result: t`The limit is $\frac12$.`,
                },
            ],
            "A telescoping sum": [
                {
                    title: "Partial fractions with a gap of two",
                    prompt: t`Evaluate $\sum_{k=1}^{n}\frac{1}{k(k+2)}$ using partial fractions, and find its limit as $n\to\infty$.`,
                    hint: t`Write $\frac{1}{k(k+2)}=\frac12\left(\frac1k-\frac1{k+2}\right)$ and list the surviving terms.`,
                    steps: [
                        t`Check the decomposition: $\frac12\left(\frac1k-\frac1{k+2}\right)=\frac12\cdot\frac{2}{k(k+2)}=\frac{1}{k(k+2)}$.`,
                        t`Summing leaves the first two positive terms and the last two negative terms: $\frac12\left(1+\frac12-\frac{1}{n+1}-\frac{1}{n+2}\right)$.`,
                        t`Simplify: $\frac34-\frac{1}{2(n+1)}-\frac{1}{2(n+2)}$.`,
                        t`As $n\to\infty$, both tail fractions tend to $0$, leaving $\frac34$.`,
                    ],
                    result: t`The partial sum is $\frac34-\frac{1}{2(n+1)}-\frac{1}{2(n+2)}$, which tends to $\frac34$.`,
                },
                {
                    title: "A difference of reciprocal squares",
                    prompt: t`Evaluate $\sum_{k=1}^{n}\frac{2k+1}{k^2(k+1)^2}$ and find its limit as $n\to\infty$.`,
                    hint: t`Verify that $\frac{2k+1}{k^2(k+1)^2}=\frac{1}{k^2}-\frac{1}{(k+1)^2}$.`,
                    steps: [
                        t`Combine the right side: $\frac{(k+1)^2-k^2}{k^2(k+1)^2}=\frac{2k+1}{k^2(k+1)^2}$.`,
                        t`The sum telescopes to $\left(1-\frac1{2^2}\right)+\left(\frac1{2^2}-\frac1{3^2}\right)+\cdots+\left(\frac1{n^2}-\frac1{(n+1)^2}\right)$.`,
                        t`All interior terms cancel, leaving $1-\frac{1}{(n+1)^2}$.`,
                        t`As $n\to\infty$, this approaches $1$.`,
                    ],
                    result: t`The partial sum is $1-\frac{1}{(n+1)^2}$, which tends to $1$.`,
                },
                {
                    title: "Odd-denominator telescoping",
                    prompt: t`Evaluate $\sum_{k=1}^{n}\frac{1}{(2k-1)(2k+1)}$ and find its limit as $n\to\infty$.`,
                    hint: t`Write $\frac{1}{(2k-1)(2k+1)}=\frac12\left(\frac{1}{2k-1}-\frac{1}{2k+1}\right)$.`,
                    steps: [
                        t`The difference of the two fractions is $\frac{(2k+1)-(2k-1)}{(2k-1)(2k+1)}=\frac{2}{(2k-1)(2k+1)}$, so the factor $\frac12$ is correct.`,
                        t`Summing cancels consecutive odd denominators, leaving $\frac12\left(1-\frac{1}{2n+1}\right)$.`,
                        t`As $n\to\infty$, $\frac{1}{2n+1}\to0$, so the limit is $\frac12$.`,
                    ],
                    result: t`The partial sum is $\frac12\left(1-\frac{1}{2n+1}\right)$, which tends to $\frac12$.`,
                },
            ],
            "A geometric decision": [
                {
                    title: "A geometric series with a small positive ratio",
                    prompt: t`Determine whether $\sum_{k=0}^{\infty}\left(\frac25\right)^k$ converges and find its sum.`,
                    hint: t`Identify the ratio $r$ and test $|r|<1$.`,
                    steps: [
                        t`The ratio is $r=\frac25$, and $|r|=\frac25<1$, so the series converges.`,
                        t`The first term is $1$, so the sum is $\frac{1}{1-\frac25}$.`,
                        t`Simplify: $\frac{1}{3/5}=\frac53$.`,
                    ],
                    result: t`The series converges to $\frac53$.`,
                },
                {
                    title: "A geometric series starting at $k=1$",
                    prompt: t`Determine whether $\sum_{k=1}^{\infty}3\left(-\frac12\right)^k$ converges and find its sum.`,
                    hint: t`The ratio has absolute value less than $1$; the first term is $3(-1/2)$.`,
                    steps: [
                        t`Here $r=-\frac12$, so $|r|=\frac12<1$ and the series converges.`,
                        t`The first term at $k=1$ is $a_1=3\left(-\frac12\right)=-\frac32$.`,
                        t`The sum is $\frac{a_1}{1-r}=\frac{-3/2}{1+1/2}=\frac{-3/2}{3/2}=-1$.`,
                    ],
                    result: t`The series converges to $-1$.`,
                },
                {
                    title: "A geometric series with ratio above one",
                    prompt: t`Determine whether $\sum_{k=0}^{\infty}\left(\frac43\right)^k$ converges.`,
                    hint: t`Compare the ratio with $1$; inspect whether the terms shrink.`,
                    steps: [
                        t`The ratio is $r=\frac43$, whose absolute value exceeds $1$.`,
                        t`The terms $\left(\frac43\right)^k$ grow without bound as $k$ increases.`,
                        t`Since the terms do not tend to $0$, the partial sums cannot approach a finite value.`,
                    ],
                    result: t`The series diverges.`,
                },
            ],
            "Expanding a cube": [
                {
                    title: "Cube with a positive constant",
                    prompt: t`Expand $(2+x)^3$.`,
                    hint: t`Use $(a+b)^3=a^3+3a^2b+3ab^2+b^3$ with $a=2$ and $b=x$.`,
                    steps: [
                        t`The binomial coefficients are $\binom30=1$, $\binom31=3$, $\binom32=3$, $\binom33=1$.`,
                        t`Substitute: $2^3+3\cdot2^2x+3\cdot2x^2+x^3$.`,
                        t`Simplify the powers and products: $8+12x+6x^2+x^3$.`,
                    ],
                    result: t`$(2+x)^3=8+12x+6x^2+x^3$.`,
                },
                {
                    title: "Cube with a negative constant",
                    prompt: t`Expand $(x-2)^3$.`,
                    hint: t`Use $a=x$ and $b=-2$ in the cube formula and track the signs.`,
                    steps: [
                        t`$(x-2)^3=x^3+3x^2(-2)+3x(-2)^2+(-2)^3$.`,
                        t`Evaluate each term: $x^3-6x^2+12x-8$.`,
                        t`The signs alternate because $b=-2$ is negative.`,
                    ],
                    result: t`$(x-2)^3=x^3-6x^2+12x-8$.`,
                },
                {
                    title: "Cube of a linear expression with slope two",
                    prompt: t`Expand $(1+2x)^3$.`,
                    hint: t`Use $a=1$ and $b=2x$; note that $(2x)^2=4x^2$ and $(2x)^3=8x^3$.`,
                    steps: [
                        t`$(1+2x)^3=1^3+3\cdot1^2(2x)+3\cdot1(2x)^2+(2x)^3$.`,
                        t`Compute the products: $1+6x+3\cdot4x^2+8x^3$.`,
                        t`Simplify: $1+6x+12x^2+8x^3$.`,
                    ],
                    result: t`$(1+2x)^3=1+6x+12x^2+8x^3$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "Reciprocal squares and a cubic-free rational limit",
                prompt: t`Show using the $\varepsilon$–$N$ definition that $\lim_{n\to\infty}\frac{1}{n^2}=0$. Then use limit laws to compute $\lim_{n\to\infty}\frac{3n+2}{n+1}$.`,
                hint: t`Solve $1/n^2<\varepsilon$ for $n$; then divide numerator and denominator by $n$.`,
                steps: [
                    t`Given $\varepsilon>0$, choose an integer $N>1/\sqrt{\varepsilon}$.`,
                    t`For $n>N$, we have $n^2>1/\varepsilon$, so $|1/n^2-0|=1/n^2<\varepsilon$; hence the first limit is $0$.`,
                    t`Write $\frac{3n+2}{n+1}=\frac{3+2/n}{1+1/n}$.`,
                    t`As $n\to\infty$, $2/n\to0$ and $1/n\to0$, so the limit is $\frac{3+0}{1+0}=3$.`,
                ],
                result: t`$\lim_{n\to\infty}1/n^2=0$, and $\lim_{n\to\infty}\frac{3n+2}{n+1}=3$.`,
            },
            {
                title: "A scaled harmonic term and a linear rational limit",
                prompt: t`Show using the $\varepsilon$–$N$ definition that $\lim_{n\to\infty}\frac{1}{2n}=0$. Then use limit laws to compute $\lim_{n\to\infty}\frac{5n-1}{2n+4}$.`,
                hint: t`Solve $1/(2n)<\varepsilon$ for $n$; then divide numerator and denominator by $n$.`,
                steps: [
                    t`Given $\varepsilon>0$, choose an integer $N>1/(2\varepsilon)$.`,
                    t`For $n>N$, $2n>1/\varepsilon$, so $\left|\frac{1}{2n}-0\right|=\frac{1}{2n}<\varepsilon$.`,
                    t`Divide numerator and denominator by $n$: $\frac{5n-1}{2n+4}=\frac{5-1/n}{2+4/n}$.`,
                    t`Letting $n\to\infty$ gives $\frac{5-0}{2+0}=\frac52$.`,
                ],
                result: t`$\lim_{n\to\infty}\frac{1}{2n}=0$, and $\lim_{n\to\infty}\frac{5n-1}{2n+4}=\frac52$.`,
            },
            {
                title: "A square-root reciprocal and a quadratic rational limit",
                prompt: t`Show using the $\varepsilon$–$N$ definition that $\lim_{n\to\infty}\frac{1}{\sqrt{n}}=0$. Then use limit laws to compute $\lim_{n\to\infty}\frac{4n^2+3}{2n^2+1}$.`,
                hint: t`Require $1/\sqrt n<\varepsilon$, which means $n>1/\varepsilon^2$; then divide by $n^2$.`,
                steps: [
                    t`Given $\varepsilon>0$, choose an integer $N>1/\varepsilon^2$.`,
                    t`For $n>N$, $\sqrt n>1/\varepsilon$, hence $\left|\frac{1}{\sqrt n}-0\right|=\frac{1}{\sqrt n}<\varepsilon$.`,
                    t`Divide numerator and denominator by $n^2$: $\frac{4n^2+3}{2n^2+1}=\frac{4+3/n^2}{2+1/n^2}$.`,
                    t`As $n\to\infty$, both fractions with $n^2$ vanish, so the limit is $\frac42=2$.`,
                ],
                result: t`$\lim_{n\to\infty}\frac{1}{\sqrt n}=0$, and $\lim_{n\to\infty}\frac{4n^2+3}{2n^2+1}=2$.`,
            },
        ],
        pitfalls: [
            t`Applying $\frac{1}{1-r}$ to a geometric series that starts at $k=1$; either use the first term $ar$ or factor out the starting power.`,
            t`Using the geometric sum formula when $|r|\ge1$: convergence requires $|r|<1$, not merely $r\ne1$.`,
            t`Reordering or regrouping an infinite series without justification: unconditional rearrangement requires absolute convergence.`,
        ],
        coding: [
            {
                title: "Coding lab: Rational sequence term",
                prompt: t`Implement solve(n) for a positive integer $n$ that returns the $n$-th term $\frac{3n^2+2}{n^2+5}$ rounded to 6 decimals.`,
                language: "python",
                starter: t`def solve(n):
    # Return (3*n**2 + 2) / (n**2 + 5) rounded to 6 decimals
    pass
`,
                solution: t`def solve(n):
    value = (3 * n * n + 2) / (n * n + 5)
    return round(value, 6)
`,
                hint: t`Compute the numerator and denominator with n as a float or integer, then round to 6 decimals.`,
                checks: [
                    t`Evaluates the rational expression exactly as stated.`,
                    t`Returns a single float rounded to 6 decimals.`,
                    t`solve(1) returns 0.833333 and solve(10) returns 2.87619.`,
                ],
            },
            {
                title: "Coding lab: Partial geometric sum",
                prompt: t`Implement solve(r, N) for a positive integer $N$ that returns $\sum_{k=0}^{N-1}r^k$ rounded to 6 decimals, using the closed form and handling $r=1$ separately.`,
                language: "python",
                starter: t`def solve(r, N):
    # Return sum_{k=0}^{N-1} r**k rounded to 6 decimals
    pass
`,
                solution: t`def solve(r, N):
    if r == 1:
        return round(float(N), 6)
    total = (1.0 - r ** N) / (1.0 - r)
    return round(total, 6)
`,
                hint: t`For r != 1 use (1 - r**N)/(1 - r); when r == 1 the sum is N.`,
                checks: [
                    t`Handles the ratio $r=1$ without dividing by zero.`,
                    t`Does not include the term with exponent $N$.`,
                    t`solve(0.5, 3) returns 1.75 and solve(1, 4) returns 4.0.`,
                ],
            },
            {
                title: "Coding lab: Telescoping partial sum",
                prompt: t`Implement solve(n) for a positive integer $n$ that returns $\sum_{k=1}^{n}\frac{1}{k(k+1)}$ rounded to 6 decimals. You may use the telescoping closed form $\frac{n}{n+1}$.`,
                language: "python",
                starter: t`def solve(n):
    # Return sum_{k=1}^{n} 1/(k*(k+1)) rounded to 6 decimals
    pass
`,
                solution: t`def solve(n):
    return round(n / (n + 1.0), 6)
`,
                hint: t`The partial sum simplifies to $1 - 1/(n+1) = n/(n+1)$.`,
                checks: [
                    t`Uses the telescoping simplification or an equivalent sum.`,
                    t`Returns a single float rounded to 6 decimals.`,
                    t`solve(1) returns 0.5 and solve(9) returns 0.9.`,
                ],
            },
            {
                title: "Coding lab: Epsilon-N threshold",
                prompt: t`Implement solve(eps) for a positive float $\varepsilon$ that returns the smallest positive integer $N$ satisfying $\frac{1}{N}<\varepsilon$. Return None if $\varepsilon\le0$.`,
                language: "python",
                starter: t`def solve(eps):
    # Return the smallest positive integer N with 1/N < eps
    pass
`,
                solution: t`def solve(eps):
    if eps <= 0:
        return None
    n = int(1.0 / eps) + 1
    while not (1.0 / n < eps):
        n += 1
    while n > 1 and (1.0 / (n - 1)) < eps:
        n -= 1
    return n
`,
                hint: t`Start near 1/eps and adjust with while loops so the strict inequality 1/N < eps is verified exactly.`,
                checks: [
                    t`Returns an integer satisfying the strict inequality $1/N<\varepsilon$.`,
                    t`Returns None for non-positive epsilon.`,
                    t`solve(0.1) returns 11, solve(0.5) returns 3, and solve(1.0) returns 2.`,
                ],
            },
        ],
    },
    "L1.5": {
        bridge: {
            intro: t`This lesson translates geometric figures in the plane into algebraic equations. It covers lines, distances, parametric segments, the conic sections and quadratic level sets. The only background needed is high-school coordinate geometry plus the ability to expand and complete squares; completing the square is reviewed as the central algebraic move.`,
            assumes: [
                t`You can locate points in the coordinate plane and substitute coordinates into equations.`,
                t`You know the Pythagorean theorem and the distance between two points.`,
                t`You can expand identities such as $(x-a)^2=x^2-2ax+a^2$.`,
                t`You can solve a quadratic equation by factoring or the quadratic formula.`,
            ],
            glossary: [
                { term: "Conic section", meaning: t`A curve obtained by intersecting a cone with a plane: circle, ellipse, parabola or hyperbola.` },
                { term: "Completing the square", meaning: t`Rewriting $x^2+bx$ as $(x+b/2)^2-b^2/4$ to expose a shift or centre.` },
                { term: "Parametric curve", meaning: t`A curve described by coordinates depending on a parameter, such as $P(t)=(x(t),y(t))$.` },
                { term: "Quadratic form", meaning: t`An expression $x^\top A x$ in a vector $x$ with a symmetric matrix $A$.` },
                { term: "Level set", meaning: t`A set of points where a function takes a fixed value, such as $x^\top A x=1$.` },
            ],
            check: {
                question: t`Find the distance and midpoint between $(1,2)$ and $(4,6)$.`,
                answer: t`Distance: $\sqrt{(4-1)^2+(6-2)^2}=\sqrt{9+16}=\sqrt{25}=5$. Midpoint: $\left(\frac{1+4}{2},\frac{2+6}{2}\right)=\left(2.5,4\right)$.`,
            },
        },
        deepDive: [
            {
                heading: "Completing the square is coordinate recentering",
                paragraphs: [
                    t`The identity $x^2-2hx=(x-h)^2-h^2$ replaces a linear term by a square plus a constant. Applied to a circle in general form $x^2+y^2+Dx+Ey+F=0$, it gives $\left(x+\frac D2\right)^2+\left(y+\frac E2\right)^2=\frac{D^2}{4}+\frac{E^2}{4}-F$. The right side determines the geometry: positive means a circle of radius equal to its square root, zero means a single point, and negative means the equation has no real solutions.`,
                    t`The same recentering classifies any conic without an $xy$ term. Complete the square separately in $x$ and $y$, move the constant to the right, and divide so that the right side is $1$. If the two squared terms have positive coefficients, the result is an ellipse (a circle when the denominators match); if the coefficients have opposite signs, it is a hyperbola; if only one variable is squared, it is a parabola. The numerators reveal the centre or vertex, and the denominators give the squared semi-axes.`,
                ],
            },
            {
                heading: "Parametric segments and quadratic level sets",
                paragraphs: [
                    t`The straight segment from $P_0$ to $P_1$ is $P(t)=(1-t)P_0+tP_1$ for $0\le t\le1$, or equivalently $P(t)=P_0+t(P_1-P_0)$. At $t=0$ the point is $P_0$, at $t=1$ it is $P_1$, and at $t=\frac12$ it is the midpoint. The vector $P_1-P_0$ is the direction, and its length is the total distance travelled as $t$ runs from $0$ to $1$. Letting $t$ range over all reals gives the infinite line through the two points, while restricting $t$ to $[0,1]$ keeps the segment.`,
                    t`A quadratic form $x^\top A x$ with symmetric matrix $A$ has level sets $x^\top A x=1$. When $A$ has positive eigenvalues $\lambda_1,\lambda_2$ along perpendicular eigenvectors, the level set is an ellipse whose semi-axis lengths are $1/\sqrt{\lambda_1}$ and $1/\sqrt{\lambda_2}$. Larger eigenvalue means tighter curvature along that direction and therefore a shorter axis. This is the geometric reason a quadratic loss with an ill-conditioned Hessian has stretched elliptical contours and makes gradient descent zig-zag.`,
                ],
            },
        ],
        exampleVariants: {
            "Line through two points": [
                {
                    title: "A line with negative slope",
                    prompt: t`Find the equation of the line through $(-1,2)$ and $(3,-6)$.`,
                    hint: t`Compute the slope first, then use point–slope form with either point.`,
                    steps: [
                        t`Slope: $m=\frac{-6-2}{3-(-1)}=\frac{-8}{4}=-2$.`,
                        t`Point–slope using $(-1,2)$: $y-2=-2(x+1)$.`,
                        t`Simplify: $y-2=-2x-2$, so $y=-2x$.`,
                    ],
                    result: t`$y=-2x$; the $y$-intercept is $0$.`,
                },
                {
                    title: "A line with fractional slope",
                    prompt: t`Find the equation of the line through $(0,1)$ and $(4,3)$.`,
                    hint: t`Since one point is the $y$-intercept, find the slope and read off $b$.`,
                    steps: [
                        t`Slope: $m=\frac{3-1}{4-0}=\frac24=\frac12$.`,
                        t`At $x=0$, $y=1$, so the intercept is $b=1$.`,
                        t`Slope–intercept form gives $y=\frac12x+1$.`,
                    ],
                    result: t`$y=\frac12x+1$.`,
                },
                {
                    title: "A vertical line",
                    prompt: t`Find the equation of the line through $(2,5)$ and $(2,-1)$.`,
                    hint: t`Check whether the $x$-coordinates are equal before dividing by their difference.`,
                    steps: [
                        t`Both points have $x=2$, so the run $x_2-x_1=0$ and the slope formula is undefined.`,
                        t`Every point on the line has $x=2$ and $y$ arbitrary.`,
                        t`The line is vertical, not a function $y=mx+b$.`,
                    ],
                    result: t`$x=2$.`,
                },
            ],
            "Completing the square": [
                {
                    title: "A circle found by completing two squares",
                    prompt: t`Identify the curve $x^2+y^2-6x+4y=12$.`,
                    hint: t`Group the $x$-terms and $y$-terms, complete each square, and collect constants.`,
                    steps: [
                        t`Group: $(x^2-6x)+(y^2+4y)=12$.`,
                        t`Complete the squares: $(x-3)^2-9+(y+2)^2-4=12$.`,
                        t`Move constants: $(x-3)^2+(y+2)^2=12+9+4=25$.`,
                    ],
                    result: t`A circle with centre $(3,-2)$ and radius $5$.`,
                },
                {
                    title: "An ellipse with unequal axes",
                    prompt: t`Identify the curve $x^2+4y^2-4x=0$.`,
                    hint: t`Complete the square in $x$, then divide by the constant on the right.`,
                    steps: [
                        t`Group and complete: $(x-2)^2-4+4y^2=0$.`,
                        t`Move the constant: $(x-2)^2+4y^2=4$.`,
                        t`Divide by $4$: $\frac{(x-2)^2}{4}+\frac{y^2}{1}=1$.`,
                    ],
                    result: t`An ellipse centred at $(2,0)$ with semi-axis $2$ in the $x$-direction and semi-axis $1$ in the $y$-direction.`,
                },
                {
                    title: "A parabola opening to the right",
                    prompt: t`Identify the curve $y^2-4y-8x+28=0$.`,
                    hint: t`Complete the square in $y$ and isolate the $x$-term.`,
                    steps: [
                        t`Complete the $y$-square: $(y-2)^2-4-8x+28=0$.`,
                        t`Simplify constants: $(y-2)^2=8x-24$.`,
                        t`Factor: $(y-2)^2=8(x-3)$.`,
                        t`This matches $(y-k)^2=4p(x-h)$ with vertex $(3,2)$ and positive $p=2$.`,
                    ],
                    result: t`A parabola with vertex $(3,2)$ opening to the right.`,
                },
            ],
            "Parametrizing a segment": [
                {
                    title: "A segment in the first quadrant",
                    prompt: t`Parametrize the segment from $(-2,1)$ to $(3,5)$ and find its midpoint.`,
                    hint: t`Use $P(t)=(1-t)P_0+tP_1$ for $0\le t\le1$ and set $t=\frac12$.`,
                    steps: [
                        t`Direction: $(3,5)-(-2,1)=(5,4)$.`,
                        t`Thus $x(t)=-2+5t$ and $y(t)=1+4t$ for $0\le t\le1$.`,
                        t`At $t=\frac12$: $\left(-2+\frac52,\,1+2\right)=\left(\frac12,3\right)$.`,
                    ],
                    result: t`$P(t)=(-2+5t,\,1+4t)$; midpoint $\left(\frac12,3\right)$.`,
                },
                {
                    title: "A segment travelling left and up",
                    prompt: t`Parametrize the segment from $(4,-1)$ to $(-2,7)$, find the midpoint, and evaluate the point at $t=\frac14$.`,
                    hint: t`The direction vector is $P_1-P_0$; substitute the two parameter values.`,
                    steps: [
                        t`Direction: $(-2,7)-(4,-1)=(-6,8)$.`,
                        t`$P(t)=(4-6t,\,-1+8t)$ for $0\le t\le1$; midpoint at $t=\frac12$ is $(1,3)$.`,
                        t`At $t=\frac14$: $\left(4-\frac64,\,-1+2\right)=\left(\frac52,1\right)$.`,
                    ],
                    result: t`$P(t)=(4-6t,\,-1+8t)$; midpoint $(1,3)$; point at $t=\frac14$ is $\left(\frac52,1\right)$.`,
                },
                {
                    title: "A segment through the origin",
                    prompt: t`Parametrize the segment from $(0,0)$ to $(6,8)$ and find its length and midpoint.`,
                    hint: t`The parametrization is $P(t)=(6t,8t)$; the length is the norm of the direction vector.`,
                    steps: [
                        t`$P(t)=(6t,8t)$ for $0\le t\le1$.`,
                        t`Midpoint at $t=\frac12$: $(3,4)$.`,
                        t`Length: $\sqrt{6^2+8^2}=\sqrt{36+64}=10$.`,
                    ],
                    result: t`$P(t)=(6t,8t)$; midpoint $(3,4)$; length $10$.`,
                },
            ],
        },
        depthWorkedVariants: [
            {
                title: "An ellipse centred off the axes",
                prompt: t`Identify the conic $9x^2+4y^2-36x+8y+4=0$, including its centre and the lengths of its semi-axes.`,
                hint: t`Complete the square in $x$ and $y$ separately, then divide so the right side equals $1$.`,
                steps: [
                    t`Group: $9(x^2-4x)+4(y^2+2y)=-4$.`,
                    t`Complete both squares: $9((x-2)^2-4)+4((y+1)^2-1)=-4$.`,
                    t`Expand constants: $9(x-2)^2+4(y+1)^2-36-4=-4$, so $9(x-2)^2+4(y+1)^2=36$.`,
                    t`Divide by $36$: $\frac{(x-2)^2}{4}+\frac{(y+1)^2}{9}=1$.`,
                ],
                result: t`An ellipse centred at $(2,-1)$ with semi-axis $2$ in the $x$-direction and semi-axis $3$ in the $y$-direction.`,
            },
            {
                title: "A hyperbola opening left and right",
                prompt: t`Identify the conic $9x^2-4y^2+18x-16y=43$, including its centre and the direction in which its branches open.`,
                hint: t`Complete the square in $x$ and $y$, move constants, and check the signs of the squared terms.`,
                steps: [
                    t`Group: $9(x^2+2x)-4(y^2+4y)=43$.`,
                    t`Complete: $9((x+1)^2-1)-4((y+2)^2-4)=43$.`,
                    t`Expand constants: $9(x+1)^2-9-4(y+2)^2+16=43$, so $9(x+1)^2-4(y+2)^2=36$.`,
                    t`Divide by $36$: $\frac{(x+1)^2}{4}-\frac{(y+2)^2}{9}=1$.`,
                    t`The positive $x$-term means the branches open left and right from the centre.`,
                ],
                result: t`A hyperbola centred at $(-1,-2)$ opening left and right, with semi-axis $2$ horizontally and $3$ vertically.`,
            },
            {
                title: "A parabola with a horizontal axis",
                prompt: t`Identify the conic $y^2+4y-8x+12=0$, including its vertex and opening direction.`,
                hint: t`Complete the square in $y$ and isolate $x$; compare with $(y-k)^2=4p(x-h)$.`,
                steps: [
                    t`Complete the $y$-square: $(y+2)^2-4-8x+12=0$.`,
                    t`Simplify: $(y+2)^2=8x-8$.`,
                    t`Factor the right side: $(y+2)^2=8(x-1)$.`,
                    t`This is $(y-k)^2=4p(x-h)$ with $h=1$, $k=-2$ and $4p=8$, so $p=2>0$.`,
                ],
                result: t`A parabola with vertex $(1,-2)$ opening to the right.`,
            },
        ],
        pitfalls: [
            t`Forgetting to add the completed-square constants to the other side: $(x-h)^2=x^2-2hx+h^2$, so replacing $x^2-2hx$ introduces a constant that must be balanced.`,
            t`Calling a vertical line a line with slope $0$: for $x_1=x_2$ the slope is undefined, and the slope-$0$ line is horizontal.`,
            t`Classifying a conic from the raw coefficients before completing the square and dividing to a right side of $1$; the shifted squares and signs determine the type.`,
        ],
        coding: [
            {
                title: "Coding lab: Distance and midpoint",
                prompt: t`Implement solve(x1, y1, x2, y2) that returns (round(distance, 6), (round(mid_x, 6), round(mid_y, 6))) using the Euclidean distance and midpoint formulas.`,
                language: "python",
                starter: t`import math

def solve(x1, y1, x2, y2):
    # Return (distance, (mid_x, mid_y))
    pass
`,
                solution: t`import math

def solve(x1, y1, x2, y2):
    distance = math.hypot(x2 - x1, y2 - y1)
    mid_x = (x1 + x2) / 2.0
    mid_y = (y1 + y2) / 2.0
    return (round(distance, 6), (round(mid_x, 6), round(mid_y, 6)))
`,
                hint: t`Use math.hypot(x2-x1, y2-y1) for the distance and average the coordinates for the midpoint.`,
                checks: [
                    t`Uses both coordinate differences in the distance.`,
                    t`Returns a rounded distance and a pair of rounded midpoint coordinates.`,
                    t`solve(1, 2, 4, 6) returns (5.0, (2.5, 4.0)).`,
                ],
            },
            {
                title: "Coding lab: Line through two points",
                prompt: t`Implement solve(x1, y1, x2, y2) that returns the pair (round(m, 6), round(b, 6)) for the line $y=mx+b$ through the two points. If $x_1=x_2$ (a vertical line), return None.`,
                language: "python",
                starter: t`def solve(x1, y1, x2, y2):
    # Return (slope, intercept) rounded to 6 decimals, or None if vertical
    pass
`,
                solution: t`def solve(x1, y1, x2, y2):
    if x1 == x2:
        return None
    m = (y2 - y1) / (x2 - x1)
    b = y1 - m * x1
    return (round(m, 6), round(b, 6))
`,
                hint: t`Compute m = (y2-y1)/(x2-x1), then b = y1 - m*x1; guard x1 == x2 first.`,
                checks: [
                    t`Returns None when the run is zero.`,
                    t`Uses point–slope algebra to compute the intercept.`,
                    t`solve(1, 2, 3, 6) returns (2.0, 0.0) and solve(2, 5, 2, -1) returns None.`,
                ],
            },
            {
                title: "Coding lab: Circle centre and radius",
                prompt: t`Implement solve(D, E, F) for the circle equation $x^2+y^2+Dx+Ey+F=0$. Complete the square to return (round(centre_x, 6), round(centre_y, 6), round(radius, 6)). If the squared radius is negative, return None.`,
                language: "python",
                starter: t`import math

def solve(D, E, F):
    # Return (cx, cy, radius) or None if no real circle
    pass
`,
                solution: t`import math

def solve(D, E, F):
    cx = -D / 2.0
    cy = -E / 2.0
    r_sq = (D * D + E * E) / 4.0 - F
    if r_sq < 0:
        return None
    return (round(cx, 6), round(cy, 6), round(math.sqrt(r_sq), 6))
`,
                hint: t`The centre is (-D/2, -E/2) and r**2 = (D**2 + E**2)/4 - F; check the sign before taking the root.`,
                checks: [
                    t`Computes the centre as (-D/2, -E/2).`,
                    t`Computes $r^2$ by completing the square.`,
                    t`solve(-6, 4, -12) returns (3.0, -2.0, 5.0) and solve(0, 0, 1) returns None.`,
                ],
            },
            {
                title: "Coding lab: Classify a centered conic",
                prompt: t`Implement solve(A, B, C) for $Ax^2+By^2=C$ with nonzero $A,B,C$. Rewrite it as $\frac{x^2}{C/A}+\frac{y^2}{C/B}=1$. Return (kind, (small, large)) where kind is "ellipse" when both $C/A$ and $C/B$ are positive, "hyperbola" when their signs differ, and semi-axis lengths are $\sqrt{|C/A|}$ and $\sqrt{|C/B|}$ sorted ascending and rounded to 6 decimals. If both are negative, return None.`,
                language: "python",
                starter: t`import math

def solve(A, B, C):
    # Classify A*x**2 + B*y**2 = C and return (kind, (small, large))
    pass
`,
                solution: t`import math

def solve(A, B, C):
    u = C / A
    v = C / B
    if u > 0 and v > 0:
        kind = "ellipse"
    elif u * v < 0:
        kind = "hyperbola"
    else:
        return None
    axes = sorted([math.sqrt(abs(u)), math.sqrt(abs(v))])
    return (kind, (round(axes[0], 6), round(axes[1], 6)))
`,
                hint: t`Set u = C/A and v = C/B; test the signs of u and v, then take square roots of their absolute values and sort.`,
                checks: [
                    t`Classifies by the signs of $C/A$ and $C/B$.`,
                    t`Returns semi-axis lengths sorted ascending and rounded to 6 decimals.`,
                    t`solve(9, 4, 36) returns ("ellipse", (2.0, 3.0)) and solve(4, -1, 4) returns ("hyperbola", (1.0, 2.0)).`,
                ],
            },
        ],
    },
    "C1": {
        bridge: {
            intro: t`This checkpoint brings together the five M1 topics: inequalities and logarithms, functions and inverses, trigonometry and complex numbers, sequences and series, and analytic geometry. It is not new material; it asks you to choose the right tool, keep track of domains and signs, and connect the pieces in a single problem. Use the recap to identify which step type still needs practice.`,
            assumes: [
                t`You can solve linear, quadratic and absolute-value inequalities and state answers in interval notation.`,
                t`You can find domains, inverses and compositions of simple functions.`,
                t`You can apply logarithm laws, geometric-series formulas and the distance and midpoint formulas.`,
                t`You know the unit-circle values and can perform complex arithmetic in rectangular and polar form.`,
            ],
            glossary: [
                { term: "Logit", meaning: t`The inverse of the logistic sigmoid: $\operatorname{logit}(p)=\ln\frac{p}{1-p}$ on $0<p<1$.` },
                { term: "Geometric series", meaning: t`A series with constant ratio $r$; it converges to a finite sum exactly when $|r|<1$.` },
                { term: "Inverse function", meaning: t`A map that undoes $f$; it exists on a domain where $f$ is one-to-one.` },
                { term: "Quadratic form", meaning: t`An expression $x^\top A x$ whose level sets are ellipses or hyperbolas when $A$ is symmetric.` },
                { term: "Bisection", meaning: t`A numerical method that shrinks an interval bracketing a root by testing the midpoint repeatedly.` },
            ],
            check: {
                question: t`State the domain of $\ln(x+1)$, solve $\ln(x+1)\le0$, and find the inverse of $f(x)=2x-5$.`,
                answer: t`The logarithm requires $x+1>0$, so the domain is $(-1,\infty)$. Since $\ln$ is increasing, $\ln(x+1)\le0$ means $0<x+1\le1$, so $x\in(-1,0]$. For the inverse, solve $y=2x-5$ to get $x=(y+5)/2$, so $f^{-1}(x)=\frac{x+5}{2}$.`,
            },
        },
        deepDive: [
            {
                heading: "A checklist for mixed M1 problems",
                paragraphs: [
                    t`When a checkpoint problem combines logarithms, absolute values and intervals, process the conditions in a fixed order: state every domain first, rewrite the equation or inequality using equivalent forms, intersect the candidate solution with the domain, and only then write interval notation. For example, $\ln(x+2)\le1$ is not simply $x\le e-2$; the domain $x>-2$ makes the answer $(-2,e-2]$. Absolute-value inequalities are handled separately by distance or by splitting into two cases, and strict versus non-strict endpoints must match the inequality.`,
                    t`For function, complex-number and geometry problems, identify the structure before computing. An inverse question requires checking injectivity, solving for the old variable, and stating the inverse's domain as the original range. A transformation question is safest with point tracking. A complex power or rotation is fastest in polar form with the angle reduced modulo $2\pi$. A conic question starts by completing the square in each variable and dividing to a right side of $1$. Naming the structure first prevents branch, sign and endpoint errors.`,
                ],
            },
            {
                heading: "How the five M1 topics reinforce each other",
                paragraphs: [
                    t`The module is one toolkit rather than five separate chapters. Logarithms invert exponentials, so their domains and inequalities are governed by the same order reasoning as absolute-value intervals. Inverse functions and compositions reuse the algebra of solving equations, and the sigmoid-logit pair is a concrete example of mutual inverses. Geometric series with ratio $r$ are the discrete version of exponential decay, and their convergence condition $|r|<1$ is exactly a statement about a sequence limit.`,
                    t`In machine learning these tools appear together: logits are mapped to probabilities and back by inverse functions; bounds on parameters and losses are written as absolute-value intervals; convergence rates are sequence limits; and quadratic forms give the elliptical contours of a quadratic loss. A reliable solution connects the steps, checks the domain at each stage, and verifies the final answer against the original statement rather than only against an intermediate equation.`,
                ],
            },
        ],
        exampleVariants: {},
        depthWorkedVariants: [
            {
                title: "Log inequality with base $e$ and exterior thresholds",
                prompt: t`Solve $\ln(x+1)\le2$ and state the domain. Then solve $|x-2|\ge3$.`,
                hint: t`State $x+1>0$ before exponentiating; for the absolute value, split into two cases.`,
                steps: [
                    t`Domain: $x+1>0$, so $x>-1$.`,
                    t`Since $\ln$ is increasing, $\ln(x+1)\le2$ means $0<x+1\le e^2$, so $x\le e^2-1$; intersecting with the domain gives $(-1,e^2-1]$.`,
                    t`For $|x-2|\ge3$, either $x-2\ge3$ or $x-2\le-3$.`,
                    t`These give $x\ge5$ or $x\le-1$, so the solution is $(-\infty,-1]\cup[5,\infty)$.`,
                ],
                result: t`The logarithm inequality has solution $(-1,e^2-1]$; the absolute-value inequality has solution $(-\infty,-1]\cup[5,\infty)$.`,
            },
            {
                title: "Log inequality after scaling and a strict absolute bound",
                prompt: t`Solve $\ln(2x-4)\le0$ and state the domain. Then solve $|x+1|>2$.`,
                hint: t`The domain requires $2x-4>0$; for the absolute value use strict inequalities in both cases.`,
                steps: [
                    t`Domain: $2x-4>0$, so $x>2$.`,
                    t`$\ln(2x-4)\le0$ means $0<2x-4\le1$, hence $4<2x\le5$ and $2<x\le\frac52$; this already includes the domain condition.`,
                    t`For $|x+1|>2$, either $x+1>2$ or $x+1<-2$.`,
                    t`These give $x>1$ or $x<-3$, so the solution is $(-\infty,-3)\cup(1,\infty)$.`,
                ],
                result: t`The logarithm inequality has solution $(2,\frac52]$; the absolute-value inequality has solution $(-\infty,-3)\cup(1,\infty)$.`,
            },
            {
                title: "Base-$3$ logarithm inequality and a closed exterior bound",
                prompt: t`Solve $\log_3(x-1)\le1$ and state the domain. Then solve $|x-4|\ge1$.`,
                hint: t`Require $x-1>0$ and use that $\log_3$ is increasing; for the absolute value, include both boundary points.`,
                steps: [
                    t`Domain: $x-1>0$, so $x>1$.`,
                    t`Because $\log_3$ is increasing, $\log_3(x-1)\le1$ means $0<x-1\le3^1=3$, so $1<x\le4$.`,
                    t`For $|x-4|\ge1$, either $x-4\ge1$ or $x-4\le-1$.`,
                    t`These give $x\ge5$ or $x\le3$, so the solution is $(-\infty,3]\cup[5,\infty)$.`,
                ],
                result: t`The logarithm inequality has solution $(1,4]$; the absolute-value inequality has solution $(-\infty,3]\cup[5,\infty)$.`,
            },
        ],
        pitfalls: [
            t`Exponentiating a logarithmic inequality without keeping the domain: $\ln(x+2)\le1$ gives $x\in(-2,e-2]$, not $(-\infty,e-2]$.`,
            t`Undoing a square without choosing a branch: when inverting a restricted square, state the original domain and make the inverse domain equal the original range.`,
            t`Classifying a conic from raw coefficients without completing the square, or mixing degrees and radians in Euler's formula; both produce sign and quadrant errors.`,
        ],
        coding: [
            {
                title: "Coding lab: Logarithmic inequality endpoints",
                prompt: t`Implement solve(a, b) for the inequality $\ln(x+a)\le b$. Return the pair (round(-a, 6), round($e^b-a$, 6)) representing the domain bound $x>-a$ and the upper bound $x\le e^b-a$.`,
                language: "python",
                starter: t`import math

def solve(a, b):
    # Return (domain_lower, upper_bound) rounded to 6 decimals
    pass
`,
                solution: t`import math

def solve(a, b):
    lower = -a
    upper = math.exp(b) - a
    return (round(lower, 6), round(upper, 6))
`,
                hint: t`The domain lower endpoint is -a and the upper endpoint solves x + a = exp(b).`,
                checks: [
                    t`Returns the lower endpoint $-a$ and upper endpoint $e^b-a$.`,
                    t`Both endpoints are rounded to 6 decimals.`,
                    t`solve(2, 1) returns (-2.0, 0.718282) and solve(0, 0) returns (0.0, 1.0).`,
                ],
            },
            {
                title: "Coding lab: Absolute-value exterior thresholds",
                prompt: t`Implement solve(center, radius) for the inequality $|x-\text{center}|\ge\text{radius}$. For radius > 0 return the boundary pair (round(center-radius, 6), round(center+radius, 6)); the solution is $x\le$ left or $x\ge$ right. If radius <= 0, return None.`,
                language: "python",
                starter: t`def solve(center, radius):
    # Return (left, right) thresholds rounded to 6 decimals, or None
    pass
`,
                solution: t`def solve(center, radius):
    if radius <= 0:
        return None
    return (round(center - radius, 6), round(center + radius, 6))
`,
                hint: t`The two boundary points are center minus radius and center plus radius; guard radius <= 0.`,
                checks: [
                    t`Returns the two boundary points with left <= right.`,
                    t`Returns None for non-positive radius.`,
                    t`solve(3, 2) returns (1.0, 5.0) and solve(0, 0) returns None.`,
                ],
            },
            {
                title: "Coding lab: Geometric series sum from $k=1$",
                prompt: t`Implement solve(r) for the series $\sum_{k=1}^{\infty}r^k$. If $|r|<1$, return (True, round(r/(1-r), 6)); otherwise return (False, None).`,
                language: "python",
                starter: t`def solve(r):
    # Return (converges, sum) for sum_{k=1}^{infinity} r**k
    pass
`,
                solution: t`def solve(r):
    if abs(r) < 1:
        return (True, round(r / (1.0 - r), 6))
    return (False, None)
`,
                hint: t`The first term is r and the ratio is r, so the sum is r/(1-r) when abs(r) < 1.`,
                checks: [
                    t`Checks the strict convergence condition $|r|<1$.`,
                    t`Returns a tuple whose second entry is rounded or None.`,
                    t`solve(0.5) returns (True, 1.0) and solve(2) returns (False, None).`,
                ],
            },
            {
                title: "Coding lab: Complex rotation by degrees",
                prompt: t`Implement solve(x, y, degrees) that rotates the point $x+iy$ by $\theta=\text{degrees}\cdot\pi/180$ radians: return (round(real, 6), round(imag, 6)) for $(x+iy)e^{i\theta}$. Replace any component with absolute value below $10^{-9}$ by $0.0$ before rounding.`,
                language: "python",
                starter: t`import math

def solve(x, y, degrees):
    # Rotate x + y*i counterclockwise by degrees
    pass
`,
                solution: t`import math

def solve(x, y, degrees):
    theta = degrees * math.pi / 180.0
    c = math.cos(theta)
    s = math.sin(theta)
    real = x * c - y * s
    imag = x * s + y * c
    if abs(real) < 1e-9:
        real = 0.0
    if abs(imag) < 1e-9:
        imag = 0.0
    return (round(real, 6), round(imag, 6))
`,
                hint: t`Multiply by cos(theta) + i sin(theta): real part x cos - y sin, imaginary part x sin + y cos.`,
                checks: [
                    t`Converts degrees to radians before calling trig functions.`,
                    t`Normalizes numerical noise below $10^{-9}$.`,
                    t`solve(1, 0, 90) returns (0.0, 1.0) and solve(1, 1, 180) returns (-1.0, -1.0).`,
                ],
            },
        ],
    },
};
