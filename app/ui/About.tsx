"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { User, Code, Lightbulb, Rocket } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SectionHeading } from "./SectionHeading";

const aboutIcons = [User, Code, Lightbulb, Rocket];

export function About() {
    const cardsRef = useRef<HTMLDivElement>(null);
    const { t } = useTranslation();

    useGSAP(
        () => {
            const cards = cardsRef.current?.children;
            if (!cards || !cards.length) return;

            const reduce = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;
            if (reduce) return;

            gsap.from(cards, {
                scrollTrigger: {
                    trigger: cardsRef.current,
                    start: "top 80%",
                },
                y: 32,
                opacity: 0,
                duration: 0.65,
                stagger: 0.09,
                ease: "power3.out",
            });
        },
        { scope: cardsRef },
    );

    return (
        <section
            id="about"
            className="pl-section border-t border-pl-border/70"
        >
            <div className="pl-container">
                <SectionHeading
                    index="01"
                    eyebrow={t("lab.sections.about")}
                    title={t("aboutMe.about")}
                    accent={t("aboutMe.me")}
                    description={t("aboutMe.title")}
                />

                <div
                    ref={cardsRef}
                    className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
                >
                    {aboutIcons.map((Icon, index) => (
                        <article
                            key={index}
                            className="pl-card pl-about-card flex flex-col"
                        >
                            <div className="flex items-center justify-between font-pl-mono text-[9px] tracking-[0.16em] text-pl-fg-subtle uppercase">
                                <span>
                                    MOD-{String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="flex items-center gap-2 text-pl-fg-muted">
                                    <span
                                        className="pl-status-dot"
                                        aria-hidden="true"
                                    />
                                    {t("lab.active")}
                                </span>
                            </div>

                            <div className="mt-6">
                                <span className="pl-about-icon">
                                    <Icon
                                        size={22}
                                        aria-hidden="true"
                                    />
                                </span>
                            </div>

                            <h3 className="mt-5 text-xl font-semibold tracking-tight text-pl-fg">
                                {t(`aboutMe.${index}.title`)}
                            </h3>
                            <p className="mt-3 flex-1 text-sm leading-relaxed text-pl-fg-muted md:text-[15px]">
                                {t(`aboutMe.${index}.text`)}
                            </p>

                            <div
                                className="mt-6 h-px w-full bg-pl-border/70"
                                aria-hidden="true"
                            />
                            <p className="mt-3 font-pl-mono text-[9px] tracking-[0.14em] text-pl-fg-subtle uppercase">
                                FIELD.NOTE // 0{index + 1}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
