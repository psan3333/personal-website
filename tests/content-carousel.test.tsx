import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContentCarousel } from "@/components/course/ContentCarousel";

describe("content carousel", () => {
    const items = [
        { title: "First example", content: <p>First body</p> },
        { title: "Second example", content: <p>Second body</p> },
        { title: "Third example", content: <p>Third body</p> },
    ];

    it("moves between panels with next/previous controls and tabs", () => {
        render(
            <ContentCarousel
                label="Worked examples"
                itemNoun="example"
                items={items}
            />,
        );

        const first = screen.getByText("First body");
        const second = screen.getByText("Second body");
        const third = screen.getByText("Third body");
        expect(first).toBeVisible();
        expect(second).not.toBeVisible();
        expect(third).not.toBeVisible();

        fireEvent.click(screen.getByRole("button", { name: "Next example" }));
        expect(first).not.toBeVisible();
        expect(second).toBeVisible();

        fireEvent.click(screen.getByRole("tab", { name: /Third example/ }));
        expect(second).not.toBeVisible();
        expect(third).toBeVisible();
        expect(
            screen.getByRole("tab", { name: /Third example/ }),
        ).toHaveAttribute("aria-selected", "true");

        fireEvent.click(screen.getByRole("button", { name: "Previous example" }));
        expect(second).toBeVisible();
    });

    it("supports arrow-key tab navigation", () => {
        render(
            <ContentCarousel
                label="Coding labs"
                itemNoun="exercise"
                items={items}
            />,
        );

        const firstTab = screen.getByRole("tab", { name: /First example/ });
        firstTab.focus();
        fireEvent.keyDown(firstTab, { key: "ArrowRight" });
        expect(screen.getByText("Second body")).toBeVisible();
        expect(firstTab).toHaveAttribute("aria-selected", "false");
        expect(
            screen.getByRole("tab", { name: /Second example/ }),
        ).toHaveAttribute("aria-selected", "true");
    });
});
