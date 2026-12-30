"use client";

import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "../lib/utils";
import dynamic from "next/dynamic";
import { Plus } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SectionHeading } from "./SectionHeading";

const QAMarkdown = dynamic(
    () => import("./QAMarkdown").then((module) => module.QAMarkdown),
    {
        ssr: false,
        loading: () => (
            <p className="font-pl-mono text-[10px] tracking-[0.14em] text-pl-fg-subtle uppercase">
                Loading answer…
            </p>
        ),
    },
);

const NUM_OF_QA = 8;

function QAElement({ index }: { index: number }) {
    const [isOpen, setIsOpen] = useState(false);
    const { t } = useTranslation();
    const number = String(index + 1).padStart(2, "0");

    return (
        <div className="pl-card pl-qa-item">
            <button
                type="button"
                id={`qa-question-${index}`}
                className="pl-qa-button"
                aria-expanded={isOpen}
                aria-controls={`qa-answer-${index}`}
                onClick={() => setIsOpen((open) => !open)}
            >
                <span className="mt-0.5 shrink-0 font-pl-mono text-[10px] tracking-[0.1em] text-pl-fg-subtle uppercase">
                    QRY.{number}
                </span>
                <span className="flex-1 text-base leading-snug font-medium text-pl-fg md:text-lg">
                    <span
                        className="mr-2 font-pl-mono text-pl-accent"
                        aria-hidden="true"
                    >
                        &gt;
                    </span>
                    {t(`qa.${index}.title`)}
                </span>
                <span className="pl-qa-toggle" aria-hidden="true">
                    <Plus size={16} />
                </span>
            </button>

            <div
                id={`qa-answer-${index}`}
                role="region"
                aria-labelledby={`qa-question-${index}`}
                className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
            >
                <div className="overflow-hidden">
                    <div className="border-t border-pl-border px-5 py-5 md:px-6 md:pl-[6.1rem]">
                        <div className="pl-prose">
                            {isOpen && (
                                <QAMarkdown text={t(`qa.${index}.answer`)} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

const QA = () => {
    const { t } = useTranslation();
    const listRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const reduce = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;
            if (reduce) return;

            const items = gsap.utils.toArray<HTMLElement>(
                ".pl-qa-item",
                listRef.current,
            );
            if (!items.length) return;

            gsap.from(items, {
                scrollTrigger: {
                    trigger: listRef.current,
                    start: "top 82%",
                },
                y: 26,
                opacity: 0,
                duration: 0.55,
                stagger: 0.06,
                ease: "power3.out",
            });
        },
        { scope: listRef },
    );

    return (
        <section
            id="qa"
            className="pl-section border-t border-pl-border/70"
        >
            <div className="pl-container">
                <SectionHeading
                    index="04"
                    eyebrow={t("lab.sections.qa")}
                    title="Q"
                    accent="A"
                    description={t("qa.label")}
                />

                <div ref={listRef} className="mt-12 flex flex-col gap-3">
                    {Array.from({ length: NUM_OF_QA }, (_, index) => (
                        <QAElement key={index} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default QA;
