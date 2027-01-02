import type { ReactNode } from "react";
import { CarouselControls } from "@/components/course/CarouselControls";

export type CarouselItem = {
    title: string;
    content: ReactNode;
};

function stableId(label: string, titles: string[]) {
    const source = `${label}:${titles.join("|")}`;
    let hash = 2166136261;
    for (let i = 0; i < source.length; i += 1) {
        hash ^= source.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    const slug = label
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    return `carousel-${slug || "items"}-${(hash >>> 0).toString(36)}`;
}

/**
 * Server-rendered carousel. Panels stay on the server so their worked
 * examples are not serialized into the client RSC payload; only titles and
 * controls are hydrated by `CarouselControls`.
 */
export function ContentCarousel({
    label,
    items,
    itemNoun = "example",
}: {
    label: string;
    items: CarouselItem[];
    itemNoun?: "example" | "exercise";
}) {
    if (items.length === 0) return null;
    const titles = items.map((item) => item.title);
    const baseId = stableId(label, titles);

    return (
        <section
            data-carousel
            aria-roledescription="carousel"
            aria-label={`${label} carousel with ${items.length} ${itemNoun}s`}
            className="my-7 overflow-hidden rounded-xl border border-kb-border bg-kb-surface-1"
        >
            <CarouselControls
                baseId={baseId}
                titles={titles}
                label={label}
                itemNoun={itemNoun}
            />
            {items.map((item, index) => (
                <div
                    key={`${index}-${item.title}`}
                    id={`${baseId}-panel-${index}`}
                    data-carousel-panel
                    role="tabpanel"
                    aria-labelledby={`${baseId}-tab-${index}`}
                    hidden={index !== 0}
                    tabIndex={0}
                >
                    {item.content}
                </div>
            ))}
        </section>
    );
}
