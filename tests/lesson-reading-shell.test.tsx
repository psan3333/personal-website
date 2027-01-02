import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LessonReadingShell } from "@/components/course/LessonReadingShell";

describe("lesson reading shell", () => {
    it("keeps the course sidebar mounted and lets readers hide or restore it", () => {
        render(
            <LessonReadingShell
                sidebar={<div>Sidebar contents</div>}
                toc={<div>On this page</div>}
            >
                <div>Lesson body</div>
            </LessonReadingShell>,
        );

        const sidebar = document.getElementById("course-sidebar");
        expect(sidebar).not.toBeNull();
        expect(sidebar).toHaveClass("sticky");
        expect(sidebar).toHaveClass("lg:flex");
        expect(screen.queryByText("Lesson body")).toBeInTheDocument();

        fireEvent.click(
            screen.getByRole("button", { name: "Hide course contents" }),
        );
        expect(sidebar).not.toHaveClass("lg:flex");
        expect(
            screen.getByRole("button", { name: "Show course contents" }),
        ).toBeInTheDocument();

        fireEvent.click(
            screen.getByRole("button", { name: "Show course contents" }),
        );
        expect(sidebar).toHaveClass("lg:flex");
        expect(
            screen.queryByRole("button", { name: "Show course contents" }),
        ).toBeNull();
    });
});
