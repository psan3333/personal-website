import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AbsoluteValueLab } from "@/components/course/interactive/AbsoluteValueLab";
import { LogicLab } from "@/components/course/interactive/LogicLab";
import { Quiz } from "@/components/course/Quiz";
import { BlockRenderer } from "@/components/course/BlockRenderer";

describe("interactive course components", () => {
    it("updates the absolute-value interval when the radius slider moves", () => {
        render(<AbsoluteValueLab />);
        expect(screen.getByText(/\[−1\.00, 3\.00\]/)).toBeInTheDocument();

        const radius = screen.getByRole("slider", { name: /Radius r/ });
        fireEvent.change(radius, { target: { value: "3" } });

        expect(screen.getByText(/\[−2\.00, 4\.00\]/)).toBeInTheDocument();
        expect(
            screen.getByLabelText(
                "Number line showing the interval from -2.00 to 4.00.",
            ),
        ).toBeInTheDocument();
    });

    it("changes the truth-table result when a logic operator is selected", () => {
        render(<LogicLab />);
        const implication = screen.getByRole("button", { name: "P → Q" });
        const conjunction = screen.getByRole("button", { name: "P ∧ Q" });
        expect(implication).toHaveAttribute("aria-pressed", "true");

        fireEvent.click(conjunction);
        expect(conjunction).toHaveAttribute("aria-pressed", "true");
        expect(implication).toHaveAttribute("aria-pressed", "false");
    });

    it("grades a quiz answer, explains it, and resets on retry", () => {
        render(
            <Quiz
                question="What is $1+1$?"
                options={["$1$", "$2$", "$3$"]}
                answer={1}
                explanation="Adding one and one gives two."
            />,
        );

        fireEvent.click(screen.getAllByRole("button")[0]);
        expect(screen.getByText("Not quite")).toBeInTheDocument();
        expect(
            screen.getByText("Adding one and one gives two."),
        ).toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "Try again" }));
        expect(screen.queryByText("Not quite")).not.toBeInTheDocument();

        fireEvent.click(screen.getAllByRole("button")[1]);
        expect(screen.getByText("Correct")).toBeInTheDocument();
    });
});

import { CodingExercise } from "@/components/course/CodingExercise";
import { ZoomableGraph } from "@/components/course/interactive/ZoomableGraph";
import { EntropyExplorerLab } from "@/components/course/interactive/TopicLabsA";

describe("in-depth interactive features", () => {
    it("reveals coding hints and solutions and resets the attempt", () => {
        render(
            <CodingExercise
                title="Finite difference"
                prompt="Implement a central difference."
                language="python"
                starter={"def solve():\n    pass"}
                solution={"def solve():\n    return 42"}
                hint="Use h = 1e-5."
                checks={["Returns 42."]}
            />,
        );
        const textarea = screen.getByLabelText("Your attempt");
        fireEvent.change(textarea, { target: { value: "changed" } });
        expect(textarea).toHaveValue("changed");

        fireEvent.click(screen.getByRole("button", { name: "Hint" }));
        expect(screen.getByText("Use h = 1e-5.")).toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "Reveal solution" }));
        expect(screen.getByText(/return 42/)).toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "Reset" }));
        expect(textarea).toHaveValue("def solve():\n    pass");
    });

    it("toggles graph series and exposes independent axis zoom controls", () => {
        render(
            <ZoomableGraph
                ariaLabel="Test plot"
                series={[
                    { id: "a", label: "Line A", points: [[0, 0], [1, 1]] },
                    { id: "b", label: "Line B", points: [[0, 1], [1, 0]], dashed: true },
                ]}
                xDomain={[0, 1]}
                yDomain={[0, 1]}
            />,
        );
        expect(screen.getByLabelText("Test plot")).toBeInTheDocument();
        const toggle = screen.getByRole("button", { name: "Toggle Line A" });
        expect(toggle).toHaveAttribute("aria-pressed", "true");
        fireEvent.click(toggle);
        expect(toggle).toHaveAttribute("aria-pressed", "false");

        fireEvent.click(screen.getByRole("button", { name: "Zoom in X" }));
        fireEvent.click(screen.getByRole("button", { name: "Zoom in Y" }));
        fireEvent.click(screen.getByRole("button", { name: "Reset zoom" }));
        expect(screen.getByRole("button", { name: "Reset zoom" })).toBeInTheDocument();
    });

    it("renders depth subheadings and a tiered problem ladder with hints and solutions", () => {
        render(
            <>
                <BlockRenderer
                    block={{ type: "subheading", text: "How to read the central statement" }}
                />
                <BlockRenderer
                    block={{
                        type: "problem-ladder",
                        title: "Test ladder",
                        intro: "Work upward through the tiers.",
                        groups: [
                            {
                                tier: "warm-up",
                                title: "Recall and decode",
                                problems: [
                                    {
                                        title: "Decode the formula",
                                        prompt: "Explain what the display asserts.",
                                        hint: "Name every object first.",
                                        steps: ["Identify the objects.", "State the quantifiers."],
                                        result: "A typed statement.",
                                    },
                                ],
                            },
                            {
                                tier: "real-world",
                                title: "Apply to ML",
                                problems: [
                                    {
                                        title: "Diagnostic task",
                                        prompt: "Design a falsifiable experiment.",
                                        hint: "Start from the estimator.",
                                        steps: ["Define the model.", "Measure the failure mode."],
                                        result: "A reproducible diagnostic.",
                                    },
                                ],
                            },
                        ],
                    }}
                />
            </>,
        );
        expect(
            screen.getByRole("heading", { name: "How to read the central statement" }),
        ).toBeInTheDocument();
        expect(screen.getByText(/Example ladder/)).toBeInTheDocument();
        expect(screen.getByText(/2 tiers · 2 solved problems/)).toBeInTheDocument();
        expect(screen.getAllByText("Hint")).toHaveLength(2);
        expect(screen.getAllByText("Full solution")).toHaveLength(2);
        expect(screen.getAllByText(/Tier 1 · Warm-up/).length).toBeGreaterThan(0);
        expect(screen.getAllByText(/Tier 2 · Real-world/).length).toBeGreaterThan(0);
    });

    it("updates entropy readouts when model probability changes", () => {
        render(<EntropyExplorerLab />);
        const q = screen.getByRole("slider", { name: /model probability q/ });
        fireEvent.change(q, { target: { value: "0.99" } });
        expect(screen.getAllByText("KL(p ‖ q)").length).toBeGreaterThan(0);
        expect(screen.getByText(/Cross-entropy touches entropy/)).toBeInTheDocument();
    });
});
