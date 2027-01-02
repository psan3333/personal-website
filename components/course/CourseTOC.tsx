"use client";

import { useEffect, useState } from "react";

export function CourseTOC({
    sections,
}: {
    sections: { id: string; title: string }[];
}) {
    const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

    useEffect(() => {
        const headings = sections
            .map((section) => document.getElementById(section.id))
            .filter((el): el is HTMLElement => el !== null);

        if (headings.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                }
            },
            { rootMargin: "-96px 0px -68% 0px", threshold: 0 },
        );

        headings.forEach((heading) => observer.observe(heading));
        return () => observer.disconnect();
    }, [sections]);

    return (
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain py-10 pl-2 xl:block">
            <p className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-muted/70">
                On this page
            </p>
            <nav aria-label="On this page" className="mt-4">
                <ol className="space-y-0.5 border-l border-kb-border/80">
                    {sections.map((section) => {
                        const active = section.id === activeId;
                        return (
                            <li key={section.id}>
                                <a
                                    href={`#${section.id}`}
                                    className={`-ml-px block border-l-2 py-1.5 pl-3.5 text-[13px] leading-snug transition-colors ${
                                        active
                                            ? "border-kb-accent text-kb-accent"
                                            : "border-transparent text-kb-muted hover:border-kb-border hover:text-kb-fg"
                                    }`}
                                >
                                    {section.title}
                                </a>
                            </li>
                        );
                    })}
                </ol>
            </nav>
            <a
                href="#top"
                className="mt-7 inline-flex items-center gap-2 font-kb-mono text-[10px] uppercase tracking-[0.16em] text-kb-muted/70 transition-colors hover:text-kb-fg"
            >
                <span aria-hidden>↑</span> Back to top
            </a>
        </aside>
    );
}
