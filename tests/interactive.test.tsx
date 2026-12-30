import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AbsoluteValueLab } from "@/components/course/interactive/AbsoluteValueLab";
import { LogicLab } from "@/components/course/interactive/LogicLab";
import { Quiz } from "@/components/course/Quiz";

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
