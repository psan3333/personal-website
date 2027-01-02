"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
    return (
        <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {direction === "left" ? (
                <path d="M10 3.5 5.5 8 10 12.5" />
            ) : (
                <path d="M6 3.5 10.5 8 6 12.5" />
            )}
        </svg>
    );
}

export function CarouselControls({
    baseId,
    titles,
    label,
    itemNoun,
}: {
    baseId: string;
    titles: string[];
    label: string;
    itemNoun: "example" | "exercise";
}) {
    const [active, setActive] = useState(0);
    const rootRef = useRef<HTMLDivElement>(null);
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const count = titles.length;

    function getCarousel() {
        return rootRef.current?.closest<HTMLElement>("[data-carousel]") ?? null;
    }

    function syncPanels(next: number) {
        const carousel = getCarousel();
        if (!carousel) return;
        const panels = carousel.querySelectorAll<HTMLElement>(
            "[data-carousel-panel]",
        );
        panels.forEach((panel, index) => {
            panel.hidden = index !== next;
            panel.id = `${baseId}-panel-${index}`;
            panel.setAttribute("aria-labelledby", `${baseId}-tab-${index}`);
        });
    }

    useEffect(() => {
        const carousel = rootRef.current?.closest<HTMLElement>(
            "[data-carousel]",
        );
        if (!carousel) return;
        const panels = carousel.querySelectorAll<HTMLElement>(
            "[data-carousel-panel]",
        );
        panels.forEach((panel, index) => {
            panel.id = `${baseId}-panel-${index}`;
            panel.setAttribute("aria-labelledby", `${baseId}-tab-${index}`);
            panel.hidden = index !== active;
        });
    }, [active, baseId]);

    function goTo(index: number) {
        const next = ((index % count) + count) % count;
        setActive(next);
        syncPanels(next);
    }

    function handleTabKeyDown(
        event: KeyboardEvent<HTMLButtonElement>,
        index: number,
    ) {
        let next: number | null = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
            next = (index + 1) % count;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
            next = (index - 1 + count) % count;
        } else if (event.key === "Home") {
            next = 0;
        } else if (event.key === "End") {
            next = count - 1;
        }
        if (next === null) return;
        event.preventDefault();
        goTo(next);
        tabRefs.current[next]?.focus();
    }

    const currentTitle = titles[active] ?? titles[0] ?? "";

    return (
        <div ref={rootRef}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-kb-border bg-kb-surface-2/35 px-4 py-2.5 sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                    <span className="font-kb-mono text-[10px] uppercase tracking-[0.2em] text-kb-accent">
                        {label}
                    </span>
                    <span className="hidden h-3 w-px bg-kb-border sm:inline-block" />
                    <span className="hidden truncate font-kb-serif text-sm text-kb-fg/85 sm:inline">
                        {currentTitle}
                    </span>
                </div>
                <div className="flex items-center gap-1.5">
                    <span
                        aria-live="polite"
                        className="mr-1 font-kb-mono text-[10px] uppercase tracking-[0.14em] text-kb-muted"
                    >
                        {itemNoun} {active + 1} / {count}
                    </span>
                    <button
                        type="button"
                        onClick={() => goTo(active - 1)}
                        aria-label={`Previous ${itemNoun}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-kb-border bg-kb-bg/40 text-kb-muted transition-colors hover:border-kb-accent/45 hover:text-kb-fg"
                    >
                        <ArrowIcon direction="left" />
                    </button>
                    <button
                        type="button"
                        onClick={() => goTo(active + 1)}
                        aria-label={`Next ${itemNoun}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-kb-border bg-kb-bg/40 text-kb-muted transition-colors hover:border-kb-accent/45 hover:text-kb-fg"
                    >
                        <ArrowIcon direction="right" />
                    </button>
                </div>
            </div>

            <div
                role="tablist"
                aria-label={`Choose a ${itemNoun}`}
                className="flex gap-1.5 overflow-x-auto border-b border-kb-border/70 px-4 py-2.5 sm:px-5 [scrollbar-width:thin]"
            >
                {titles.map((title, index) => {
                    const selected = index === active;
                    return (
                        <button
                            key={`${baseId}-tab-${index}`}
                            ref={(node) => {
                                tabRefs.current[index] = node;
                            }}
                            id={`${baseId}-tab-${index}`}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            aria-controls={`${baseId}-panel-${index}`}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => goTo(index)}
                            onKeyDown={(event) => handleTabKeyDown(event, index)}
                            className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-kb-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                                selected
                                    ? "border-kb-accent/55 bg-kb-accent/[0.12] text-kb-accent"
                                    : "border-kb-border bg-kb-bg/30 text-kb-muted hover:border-kb-muted/50 hover:text-kb-fg"
                            }`}
                        >
                            <span>{String(index + 1).padStart(2, "0")}</span>
                            <span className="max-w-[170px] truncate normal-case tracking-normal">
                                {title}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
