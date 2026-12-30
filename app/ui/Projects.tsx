"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { RiGithubLine } from "react-icons/ri";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { SectionHeading } from "./SectionHeading";
import { ProjectArtwork } from "./ProjectArtwork";

const projects = [
    {
        id: "EXP-01",
        slug: "flat",
        title: "FLAT",
        accent: "#5bd6a2",
        tags: [
            "Next.js",
            "TypeScript",
            "MongoDB",
            "Prisma ORM",
            "Yandex Maps",
        ],
        link: "https://github.com/psan3333/FLAT",
    },
    {
        id: "EXP-02",
        slug: "schedule",
        title: "Schedule",
        accent: "#62c8dd",
        tags: ["Expo", "Drizzle ORM", "Expo-SQLite", "Zustand"],
        link: "https://github.com/psan3333/Schedule",
    },
    {
        id: "EXP-03",
        slug: "collab-bot",
        title: "Collab Bot",
        accent: "#e7b45a",
        tags: ["Python", "Telegram API", "Mongo DB", "Docker"],
        link: "https://github.com/psan3333/collab_bot",
    },
    {
        id: "EXP-04",
        slug: "antibs",
        title: "AntiBS",
        accent: "#8bdb8b",
        tags: ["TypeScript", "React", "Browser API", "Chromium"],
        link: "https://github.com/psan3333/AntiBS",
    },
];

export function Projects() {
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
                y: 36,
                opacity: 0,
                duration: 0.65,
                stagger: 0.1,
                ease: "power3.out",
            });
        },
        { scope: cardsRef },
    );

    const onPointerMove = (event: PointerEvent<HTMLElement>) => {
        if (event.pointerType !== "mouse") return;
        if (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        const card = event.currentTarget;
        const rect = card.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;

        gsap.to(card, {
            rotateX: -ny * 5,
            rotateY: nx * 7,
            y: -4,
            transformPerspective: 1100,
            duration: 0.35,
            ease: "power2.out",
            overwrite: "auto",
        });
    };

    const onPointerLeave = (event: PointerEvent<HTMLElement>) => {
        gsap.to(event.currentTarget, {
            rotateX: 0,
            rotateY: 0,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
            overwrite: "auto",
        });
    };

    return (
        <section
            id="projects"
            className="pl-section border-t border-pl-border/70"
        >
            <div className="pl-container">
                <SectionHeading
                    index="03"
                    eyebrow={t("lab.sections.projects")}
                    title={t("projects.featured")}
                    accent={t("projects.projects")}
                    description={t("projects.label")}
                />

                <div
                    ref={cardsRef}
                    className="pl-projects-grid mt-12 grid gap-5 md:grid-cols-2"
                >
                    {projects.map((project) => (
                        <article
                            key={project.slug}
                            className="pl-card pl-project-card flex flex-col overflow-hidden"
                            style={
                                {
                                    "--pl-project-accent": project.accent,
                                } as CSSProperties
                            }
                            onPointerMove={onPointerMove}
                            onPointerLeave={onPointerLeave}
                        >
                            <div className="flex items-center justify-between border-b border-pl-border px-4 py-3 font-pl-mono text-[9px] tracking-[0.16em] text-pl-fg-subtle uppercase sm:text-[10px]">
                                <span className="text-pl-fg-muted">
                                    {project.id}
                                </span>
                                <span className="flex items-center gap-2">
                                    <span
                                        className="pl-status-dot pl-status-dot--amber"
                                        aria-hidden="true"
                                    />
                                    {t("projects.build")}
                                </span>
                            </div>

                            <div className="pl-project-art">
                                <ProjectArtwork slug={project.slug} />
                                <div
                                    className="pl-art-scan"
                                    aria-hidden="true"
                                />
                            </div>

                            <div className="flex flex-1 flex-col p-5 md:p-6">
                                <h3 className="text-2xl font-semibold tracking-tight text-pl-fg">
                                    {project.title}
                                </h3>
                                <p className="mt-3 flex-1 text-sm leading-relaxed text-pl-fg-muted md:text-[15px]">
                                    {t(
                                        `projects.projList.${project.title}`,
                                    )}
                                </p>

                                <div className="mt-5 flex flex-wrap gap-1.5">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="pl-tag"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <Link
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-6 inline-flex w-fit items-center gap-2 border-b border-transparent pb-1 font-pl-mono text-[10px] tracking-[0.14em] text-pl-accent uppercase transition-colors hover:border-pl-accent hover:text-pl-fg"
                                >
                                    <RiGithubLine
                                        size={16}
                                        aria-hidden="true"
                                    />
                                    {t("projects.source")}
                                    <ArrowUpRight
                                        size={14}
                                        aria-hidden="true"
                                    />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-10 flex justify-center">
                    <Link
                        href="https://github.com/psan3333"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pl-btn pl-btn-ghost"
                    >
                        <RiGithubLine size={16} aria-hidden="true" />
                        {t("projects.github")}
                        <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
