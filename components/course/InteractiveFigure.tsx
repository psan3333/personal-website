"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { InteractiveName } from "@/lib/course/types";

function LabLoading() {
    return (
        <div className="flex min-h-44 items-center justify-center font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/60">
            Loading interactive lab…
        </div>
    );
}

function lazyLab(
    loader: () => Promise<React.ComponentType>,
): React.ComponentType {
    return dynamic(loader, { ssr: false, loading: () => <LabLoading /> });
}

function LazyLab({ component: Component }: { component: React.ComponentType }) {
    const mountRef = useRef<HTMLDivElement>(null);
    const [shouldMount, setShouldMount] = useState(false);

    useEffect(() => {
        if (shouldMount) return;
        const target = mountRef.current;
        if (!target) return;

        if (typeof IntersectionObserver === "undefined") {
            const timer = window.setTimeout(() => setShouldMount(true), 0);
            return () => window.clearTimeout(timer);
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setShouldMount(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "240px 0px" },
        );
        observer.observe(target);
        return () => observer.disconnect();
    }, [shouldMount]);

    return (
        <div ref={mountRef}>
            {shouldMount ? <Component /> : <LabLoading />}
        </div>
    );
}

const labs: Record<
    InteractiveName,
    { title: string; component: React.ComponentType }
> = {
    "absolute-value": {
        title: "Absolute value as distance",
        component: lazyLab(() =>
            import("@/components/course/interactive/AbsoluteValueLab").then(
                (m) => m.AbsoluteValueLab,
            ),
        ),
    },
    "function-transform": {
        title: "Function transformations",
        component: lazyLab(() =>
            import("@/components/course/interactive/FunctionTransformLab").then(
                (m) => m.FunctionTransformLab,
            ),
        ),
    },
    "unit-circle": {
        title: "The unit circle and Euler's formula",
        component: lazyLab(() =>
            import("@/components/course/interactive/UnitCircleLab").then(
                (m) => m.UnitCircleLab,
            ),
        ),
    },
    series: {
        title: "Partial sums of a geometric series",
        component: lazyLab(() =>
            import("@/components/course/interactive/SeriesLab").then(
                (m) => m.SeriesLab,
            ),
        ),
    },
    conic: {
        title: "Conic sections in the plane",
        component: lazyLab(() =>
            import("@/components/course/interactive/ConicLab").then(
                (m) => m.ConicLab,
            ),
        ),
    },
    "set-venn": {
        title: "Set operations on a Venn diagram",
        component: lazyLab(() =>
            import("@/components/course/interactive/SetVennLab").then(
                (m) => m.SetVennLab,
            ),
        ),
    },
    logic: {
        title: "Truth table playground",
        component: lazyLab(() =>
            import("@/components/course/interactive/LogicLab").then(
                (m) => m.LogicLab,
            ),
        ),
    },
    binomial: {
        title: "Pascal's triangle and binomial coefficients",
        component: lazyLab(() =>
            import("@/components/course/interactive/BinomialLab").then(
                (m) => m.BinomialLab,
            ),
        ),
    },
    "vector-playground": {
        title: "Vectors, sums, projections and span",
        component: lazyLab(() =>
            import("@/components/course/interactive/VectorPlaygroundLab").then(
                (m) => m.VectorPlaygroundLab,
            ),
        ),
    },
    "matrix-transform": {
        title: "How a 2×2 matrix moves the plane",
        component: lazyLab(() =>
            import("@/components/course/interactive/MatrixTransformLab").then(
                (m) => m.MatrixTransformLab,
            ),
        ),
    },
    "eigen-explorer": {
        title: "Eigenvalues, eigenvectors and the unit circle",
        component: lazyLab(() =>
            import("@/components/course/interactive/EigenExplorerLab").then(
                (m) => m.EigenExplorerLab,
            ),
        ),
    },
    "derivative-explorer": {
        title: "Secant lines approaching the tangent",
        component: lazyLab(() =>
            import("@/components/course/interactive/DerivativeExplorerLab").then(
                (m) => m.DerivativeExplorerLab,
            ),
        ),
    },
    "riemann-integral": {
        title: "Riemann sums converging to an integral",
        component: lazyLab(() =>
            import("@/components/course/interactive/RiemannIntegralLab").then(
                (m) => m.RiemannIntegralLab,
            ),
        ),
    },
    "ode-explorer": {
        title: "Solutions and slope fields of ODEs",
        component: lazyLab(() =>
            import("@/components/course/interactive/OdeExplorerLab").then(
                (m) => m.OdeExplorerLab,
            ),
        ),
    },
    "gradient-descent": {
        title: "Gradient descent on a one-dimensional objective",
        component: lazyLab(() =>
            import("@/components/course/interactive/GradientDescentLab").then(
                (m) => m.GradientDescentLab,
            ),
        ),
    },
    "distribution-explorer": {
        title: "Probability distributions and their parameters",
        component: lazyLab(() =>
            import("@/components/course/interactive/DistributionExplorerLab").then(
                (m) => m.DistributionExplorerLab,
            ),
        ),
    },
    "bayes-update": {
        title: "Bayes' rule with natural frequencies",
        component: lazyLab(() =>
            import("@/components/course/interactive/BayesUpdateLab").then(
                (m) => m.BayesUpdateLab,
            ),
        ),
    },
    "softmax-explorer": {
        title: "Softmax with temperature",
        component: lazyLab(() =>
            import("@/components/course/interactive/SoftmaxExplorerLab").then(
                (m) => m.SoftmaxExplorerLab,
            ),
        ),
    },
    "fourier-series": {
        title: "Fourier partial sums and the Gibbs phenomenon",
        component: lazyLab(() =>
            import("@/components/course/interactive/FourierSeriesLab").then(
                (m) => m.FourierSeriesLab,
            ),
        ),
    },
    "kernel-ridge": {
        title: "Kernel ridge regression with an RBF kernel",
        component: lazyLab(() =>
            import("@/components/course/interactive/KernelRidgeLab").then(
                (m) => m.KernelRidgeLab,
            ),
        ),
    },
    "optimal-transport": {
        title: "Optimal transport between two distributions",
        component: lazyLab(() =>
            import("@/components/course/interactive/OptimalTransportLab").then(
                (m) => m.OptimalTransportLab,
            ),
        ),
    },
    "fisher-geometry": {
        title: "Fisher geometry and natural gradient on the simplex",
        component: lazyLab(() =>
            import("@/components/course/interactive/FisherGeometryLab").then(
                (m) => m.FisherGeometryLab,
            ),
        ),
    },
    "tensor-slices": {
        title: "Tensor slices and mode unfoldings",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsA").then(
                (m) => m.TensorSlicesLab,
            ),
        ),
    },
    "limit-explorer": {
        title: "Sequences, limits and growth rates",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsA").then(
                (m) => m.LimitExplorerLab,
            ),
        ),
    },
    "taylor-lab": {
        title: "Taylor polynomials and local approximation",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsA").then(
                (m) => m.TaylorLab,
            ),
        ),
    },
    "vector-field": {
        title: "Vector fields, divergence and curl",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsA").then(
                (m) => m.VectorFieldLab,
            ),
        ),
    },
    "autodiff-graph": {
        title: "Forward values and reverse-mode adjoints",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsA").then(
                (m) => m.AutodiffGraphLab,
            ),
        ),
    },
    "clt-convolution": {
        title: "Central limit theorem by convolution",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsA").then(
                (m) => m.CltConvolutionLab,
            ),
        ),
    },
    "entropy-explorer": {
        title: "Entropy, cross-entropy and KL divergence",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsA").then(
                (m) => m.EntropyExplorerLab,
            ),
        ),
    },
    "concentration-bounds": {
        title: "Tail bounds under one lens",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsB").then(
                (m) => m.ConcentrationBoundsLab,
            ),
        ),
    },
    "bias-variance": {
        title: "Bias–variance trade-off under ridge regularization",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsB").then(
                (m) => m.BiasVarianceLab,
            ),
        ),
    },
    "optimizer-compare": {
        title: "Optimizer trajectories on an ill-conditioned quadratic",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsB").then(
                (m) => m.OptimizerCompareLab,
            ),
        ),
    },
    "brownian-sde": {
        title: "Brownian motion, SDEs and Markov mixing",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsB").then(
                (m) => m.BrownianSdeLab,
            ),
        ),
    },
    "kernel-gp": {
        title: "Gaussian process regression with an RBF kernel",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsB").then(
                (m) => m.KernelGpLab,
            ),
        ),
    },
    "dft-aliasing": {
        title: "Sampling, aliasing and the DFT spectrum",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsB").then(
                (m) => m.DftAliasingLab,
            ),
        ),
    },
    "variational-euler": {
        title: "Euler–Lagrange functionals and variational inference",
        component: lazyLab(() =>
            import("@/components/course/interactive/TopicLabsB").then(
                (m) => m.VariationalEulerLab,
            ),
        ),
    },
};

export function InteractiveFigure({
    name,
    caption,
}: {
    name: InteractiveName;
    caption?: string;
}) {
    const lab = labs[name];
    if (!lab) return null;
    const Component = lab.component;

    return (
        <figure className="my-8 overflow-hidden rounded-2xl border border-kb-border bg-kb-surface-1">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-kb-border bg-kb-surface-2/45 px-5 py-3">
                <div className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded border border-kb-accent/40 font-kb-mono text-[10px] text-kb-accent">
                        ƒ
                    </span>
                    <figcaption className="text-sm font-medium text-kb-fg">
                        {lab.title}
                    </figcaption>
                </div>
                <span className="font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted">
                    Interactive lab
                </span>
            </div>
            <div className="p-5">
                <LazyLab component={Component} />
            </div>
            {caption && (
                <div className="border-t border-kb-border bg-kb-bg/35 px-5 py-3 text-xs leading-relaxed text-kb-muted">
                    {caption}
                </div>
            )}
        </figure>
    );
}
