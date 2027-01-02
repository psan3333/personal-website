import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ModuleTopicVisual } from "@/components/knowledge/ModuleTopicVisual";
import { COURSE } from "@/lib/course/data";

describe("course topic visuals", () => {
    it("renders a distinct decorative SVG motif for every module", () => {
        const { container } = render(
            <div>
                {COURSE.modules.map((module) => (
                    <ModuleTopicVisual key={module.id} moduleId={module.id} />
                ))}
            </div>,
        );
        const visuals = Array.from(
            container.querySelectorAll<HTMLElement>(".kb-topic-visual"),
        );
        expect(visuals).toHaveLength(28);
        visuals.forEach((visual) => {
            expect(visual).toHaveAttribute("aria-hidden", "true");
            expect(visual.querySelector("svg")).not.toBeNull();
        });
        const markup = visuals.map((visual) => visual.innerHTML);
        expect(new Set(markup).size).toBe(28);
        expect(
            markup.every((html) => html.includes("kb-topic-draw")),
        ).toBe(true);
    });
});
