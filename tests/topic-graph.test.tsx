import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
    CourseTopicGraph,
    TOPIC_GRAPH_BRIDGES,
    type TopicGraphModule,
} from "@/components/knowledge/CourseTopicGraph";
import { COURSE, lessonHref } from "@/lib/course/data";

const MODULES: TopicGraphModule[] = COURSE.modules.map((module, index) => {
    const first = module.lessons[0];
    return {
        id: module.id,
        index,
        layer: module.layer,
        title: module.title,
        subtitle: module.subtitle,
        description: module.description,
        lessonCount: module.lessons.length,
        minutes: module.lessons.reduce(
            (sum, lesson) => sum + lesson.durationMinutes,
            0,
        ),
        startId: first.id,
        startTitle: first.title,
        startHref: lessonHref(first.slug),
    };
});

describe("course topic dependency graph", () => {
    it("renders all 28 modules, phase columns and directed links", () => {
        const { container } = render(<CourseTopicGraph modules={MODULES} />);
        const nodes = screen.getAllByRole("button", { name: /^M\d+: .*Show module details$/ });
        expect(nodes).toHaveLength(28);
        expect(container.querySelectorAll(".kb-topic-graph-column")).toHaveLength(5);
        expect(container.querySelectorAll(".kb-topic-graph-edge")).toHaveLength(
            27 + TOPIC_GRAPH_BRIDGES.length,
        );
        nodes.forEach((node) => expect(node.querySelector("rect")).not.toBeNull());
    });

    it("shows module details when a vertex is focused, hovered or clicked", () => {
        render(<CourseTopicGraph modules={MODULES} />);
        const panel = screen.getByRole("complementary", {
            name: "Details for module M0",
        });
        expect(
            within(panel).getByRole("heading", {
                name: "Orientation, Notation & Study Method",
            }),
        ).toBeInTheDocument();

        const m6 = screen.getByRole("button", {
            name: /^M6: Eigenvalues, Spectral Theory/,
        });
        fireEvent.focus(m6);
        expect(m6).toHaveAttribute("aria-pressed", "true");
        const m6Panel = screen.getByRole("complementary", {
            name: "Details for module M6",
        });
        expect(
            within(m6Panel).getByRole("heading", {
                name: "Eigenvalues, Spectral Theory & SVD",
            }),
        ).toBeInTheDocument();
        expect(within(m6Panel).getByText(/M12/)).toBeInTheDocument();

        const m12 = screen.getByRole("button", {
            name: /^M12: Matrix Calculus/,
        });
        fireEvent.pointerEnter(m12);
        expect(m12).toHaveAttribute("aria-pressed", "true");
        expect(
            screen.getByRole("complementary", {
                name: "Details for module M12",
            }),
        ).toBeInTheDocument();
        const lessonLink = screen.getByRole("link", { name: /Start L12\.1/ });
        expect(lessonLink).toHaveAttribute(
            "href",
            lessonHref(COURSE.modules[12].lessons[0].slug),
        );
        expect(
            screen.getByRole("link", { name: /Open module/ }),
        ).toHaveAttribute("href", "#module-m12");

        const m0 = screen.getByRole("button", {
            name: /^M0: Orientation/,
        });
        fireEvent.click(m0);
        expect(
            screen.getByRole("complementary", { name: "Details for module M0" }),
        ).toBeInTheDocument();
    });
});
