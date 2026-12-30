"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import {
    SiNextdotjs,
    SiGsap,
    SiExpo,
    SiJavascript,
    SiTailwindcss,
    SiDrizzle,
    SiMongodb,
    SiSqlite,
    SiPytorch,
    SiFastapi,
    SiSqlalchemy,
    SiHuggingface,
    SiPandas,
    SiNeovim,
    SiLangchain,
    SiLanggraph,
    SiScikitlearn,
} from "react-icons/si";
import { FaReact, FaCss3Alt } from "react-icons/fa";
import { BiLogoTypescript, BiLogoPostgresql } from "react-icons/bi";
import { FaGolang } from "react-icons/fa6";
import type { IconType } from "react-icons/lib";
import ZustandIcon from "./icons/ZustandIcon";
import { useTranslation } from "react-i18next";
import OpenCodeIcon from "./icons/OpenCodeIcon";
import { SectionHeading } from "./SectionHeading";
import { NeuralNetField } from "./NeuralNetField";

type StackItem = {
    tech: string;
    color: string;
    Icon?: IconType;
    mark?: string;
};

const coreStack: StackItem[] = [
    { color: "#5B9BE6", tech: "TypeScript", Icon: BiLogoTypescript },
    { color: "#61DAFB", tech: "React", Icon: FaReact },
    { color: "#73E59A", tech: "GSAP", Icon: SiGsap },
    { color: "#E6F1EF", tech: "Zustand", Icon: ZustandIcon },
    { color: "#E6F1EF", tech: "Expo", Icon: SiExpo },
    { color: "#F2F7F6", tech: "Next.js", Icon: SiNextdotjs },
    { color: "#F7E018", tech: "JavaScript", Icon: SiJavascript },
    { color: "#35BEF8", tech: "TailwindCSS", Icon: SiTailwindcss },
    { color: "#6F95F2", tech: "CSS", Icon: FaCss3Alt },
    { color: "#00ACD7", tech: "Go", Icon: FaGolang },
    { color: "#C5F74F", tech: "Drizzle", Icon: SiDrizzle },
    { color: "#7DB3E0", tech: "PostgreSQL", Icon: BiLogoPostgresql },
    { color: "#00ED64", tech: "MongoDB", Icon: SiMongodb },
    { color: "#62B6E8", tech: "SQLite", Icon: SiSqlite },
    { color: "#E6F1EF", tech: "OpenCode", Icon: OpenCodeIcon },
];

const neuralStack: StackItem[] = [
    { color: "#EE4C2C", tech: "PyTorch", Icon: SiPytorch },
    { color: "#009688", tech: "FastAPI", Icon: SiFastapi },
    { color: "#D71F00", tech: "SQLAlchemy", Icon: SiSqlalchemy },
    { color: "#FFD21E", tech: "Transformers", Icon: SiHuggingface },
    { color: "#E6C15A", tech: "pandas", Icon: SiPandas },
    { color: "#FF7F0E", tech: "matplotlib", mark: "MPL" },
    { color: "#57A143", tech: "NeoVim", Icon: SiNeovim },
    { color: "#8FD6A0", tech: "LangChain", Icon: SiLangchain },
    { color: "#62C8DD", tech: "LangGraph", Icon: SiLanggraph },
    { color: "#E7B45A", tech: "LlamaIndex", mark: "LI" },
    { color: "#DC244C", tech: "Qdrant", mark: "QD" },
    { color: "#F7931E", tech: "scikit-learn", Icon: SiScikitlearn },
];

const allTechnologies = [...coreStack, ...neuralStack];

function TechVisual({ item }: { item: StackItem }) {
    const { Icon, mark, tech, color } = item;

    return (
        <span className="pl-tech-icon" style={{ color }}>
            {Icon ? (
                <Icon size={38} aria-hidden="true" />
            ) : (
                <span className="pl-tech-monogram" aria-hidden="true">
                    {mark ?? tech.slice(0, 2).toUpperCase()}
                </span>
            )}
        </span>
    );
}

function RollingList({
    items,
    duration,
    reverse = false,
}: {
    items: StackItem[];
    duration: number;
    reverse?: boolean;
}) {
    const trackRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const track = trackRef.current;
            if (!track) return;

            const reduce = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;
            if (reduce) return;

            const totalWidth = track.scrollWidth / 2;
            if (!totalWidth) return;

            const tween = gsap.fromTo(
                track,
                { x: reverse ? -totalWidth : 0 },
                {
                    x: reverse ? 0 : -totalWidth,
                    duration,
                    repeat: -1,
                    ease: "none",
                },
            );

            return () => {
                tween.kill();
            };
        },
        { scope: trackRef, dependencies: [reverse, duration] },
    );

    return (
        <div className="pl-marquee py-7">
            <div ref={trackRef} className="pl-marquee-track">
                {[0, 1].map((loop) => (
                    <div
                        key={loop}
                        className="flex shrink-0"
                        aria-hidden={loop === 1 ? "true" : undefined}
                    >
                        {items.map((item) => (
                            <div
                                key={`${item.tech}-${loop}`}
                                className="pl-tech-item"
                            >
                                <TechVisual item={item} />
                                <p className="font-pl-mono text-[10px] tracking-[0.1em] text-pl-fg-muted uppercase">
                                    {item.tech}
                                </p>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

export function TechStack() {
    const { t } = useTranslation();

    return (
        <section
            id="tech"
            className="pl-section overflow-hidden border-t border-pl-border/70"
        >
            <div className="pl-container">
                <SectionHeading
                    index="02"
                    eyebrow={t("lab.sections.tech")}
                    title={t("techStack.tech")}
                    accent={t("techStack.stack")}
                    description={t("techStack.caption")}
                />

                <div className="pl-panel pl-corners mt-12 overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-pl-border px-4 py-3 font-pl-mono text-[9px] tracking-[0.16em] text-pl-fg-subtle uppercase sm:text-[10px]">
                        <span className="flex items-center gap-2 text-pl-fg-muted">
                            <span
                                className="pl-status-dot"
                                aria-hidden="true"
                            />
                            {t("techStack.manifest")}
                        </span>
                        <span>
                            {t("techStack.modules", {
                                count: allTechnologies.length,
                            })}{" "}
                            {"//"} {t("techStack.nominal")}
                        </span>
                    </div>

                    <div className="border-b border-pl-border">
                        <div className="flex items-center justify-between gap-2 border-b border-pl-border/70 px-4 py-2 font-pl-mono text-[9px] tracking-[0.16em] text-pl-fg-subtle uppercase sm:text-[10px]">
                            <span>
                                <span className="text-pl-accent">
                                    LANE.01
                                </span>{" "}
                                {"//"} CORE SYSTEM
                            </span>
                            <span>WEB / API / DATA</span>
                        </div>
                        <RollingList items={coreStack} duration={28} />
                    </div>

                    <div>
                        <div className="flex items-center justify-between gap-2 border-b border-pl-border/70 px-4 py-2 font-pl-mono text-[9px] tracking-[0.16em] text-pl-fg-subtle uppercase sm:text-[10px]">
                            <span>
                                <span className="text-pl-accent-2">
                                    LANE.02
                                </span>{" "}
                                {"//"} NEURAL SYSTEM
                            </span>
                            <span>DL / LLM / RAG</span>
                        </div>
                        <RollingList
                            items={neuralStack}
                            duration={24}
                            reverse
                        />
                    </div>

                    <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-pl-border px-4 py-3 font-pl-mono text-[9px] tracking-[0.12em] text-pl-fg-subtle uppercase sm:text-[10px]">
                        <span>
                            <span className="text-pl-accent">LANG</span> TS /
                            JS / PY / GO
                        </span>
                        <span>
                            <span className="text-pl-accent">WEB</span> REACT /
                            NEXT / TAILWIND
                        </span>
                        <span>
                            <span className="text-pl-accent">API</span> FASTAPI
                            / SQLALCHEMY / GO
                        </span>
                        <span>
                            <span className="text-pl-accent">DATA</span>{" "}
                            POSTGRES / MONGO / SQLITE / QDRANT
                        </span>
                        <span>
                            <span className="text-pl-accent">ML</span> PYTORCH /
                            TRANSFORMERS / SCIKIT-LEARN
                        </span>
                        <span>
                            <span className="text-pl-accent">LLM</span>{" "}
                            LANGCHAIN / LANGGRAPH / LLAMAINDEX
                        </span>
                    </div>
                </div>

                <div className="pl-panel pl-corners pl-neural-panel mt-5 overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-pl-border px-4 py-3 font-pl-mono text-[9px] tracking-[0.16em] text-pl-fg-subtle uppercase sm:text-[10px]">
                        <span className="flex items-center gap-2 text-pl-fg-muted">
                            <span
                                className="pl-status-dot pl-status-dot--cyan"
                                aria-hidden="true"
                            />
                            {t("techStack.neuralLabel")}
                        </span>
                        <span className="text-pl-accent">
                            {t("techStack.neuralActive")}
                        </span>
                    </div>

                    <div className="pl-neural-stage relative">
                        <NeuralNetField label={t("techStack.neuralAlt")} />
                        <div
                            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-t from-pl-bg via-pl-bg/80 to-transparent px-4 pt-10 pb-3 font-pl-mono text-[9px] tracking-[0.14em] text-pl-fg-subtle uppercase sm:text-[10px]"
                            aria-hidden="true"
                        >
                            <span>
                                <span className="text-pl-accent-2">
                                    INPUT
                                </span>{" "}
                                → HIDDEN ×3 →{" "}
                                <span className="text-pl-warning">
                                    OUTPUT
                                </span>
                            </span>
                            <span className="hidden sm:inline">
                                {t("techStack.neuralHint")}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
