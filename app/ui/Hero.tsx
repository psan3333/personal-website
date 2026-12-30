"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, Mail } from "lucide-react";
import { FiLinkedin } from "react-icons/fi";
import { RiGithubLine } from "react-icons/ri";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { SignalField } from "./SignalField";

const cubeFaces = ["front", "back", "right", "left", "top", "bottom"] as const;

export function Hero() {
    const containerRef = useRef<HTMLElement>(null);
    const copyRef = useRef<HTMLDivElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<HTMLDivElement>(null);
    const { t } = useTranslation();

    useGSAP(
        () => {
            const reduce = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;
            if (reduce || !copyRef.current) return;

            const copyItems = copyRef.current.children;
            const tl = gsap.timeline({
                defaults: { ease: "power3.out" },
            });

            tl.from(copyItems, {
                y: 26,
                opacity: 0,
                duration: 0.7,
                stagger: 0.075,
                delay: 0.12,
            }).from(
                stageRef.current,
                {
                    opacity: 0,
                    scale: 0.94,
                    duration: 1,
                    ease: "power2.out",
                },
                "-=0.6",
            );
        },
        { scope: containerRef, dependencies: [] },
    );

    useEffect(() => {
        const stage = stageRef.current;
        const scene = sceneRef.current;
        if (!stage || !scene) return;

        const reduce = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        if (reduce) return;

        gsap.set(scene, { rotationX: -12, rotationY: 18 });
        const rotateX = gsap.quickTo(scene, "rotationX", {
            duration: 0.8,
            ease: "power3.out",
        });
        const rotateY = gsap.quickTo(scene, "rotationY", {
            duration: 0.8,
            ease: "power3.out",
        });

        const onPointerMove = (event: PointerEvent) => {
            if (event.pointerType === "touch") return;
            const rect = stage.getBoundingClientRect();
            const nx = (event.clientX - rect.left) / rect.width - 0.5;
            const ny = (event.clientY - rect.top) / rect.height - 0.5;
            rotateY(18 + nx * 18);
            rotateX(-12 - ny * 13);
        };

        const onPointerLeave = () => {
            rotateX(-12);
            rotateY(18);
        };

        stage.addEventListener("pointermove", onPointerMove);
        stage.addEventListener("pointerleave", onPointerLeave);

        return () => {
            stage.removeEventListener("pointermove", onPointerMove);
            stage.removeEventListener("pointerleave", onPointerLeave);
        };
    }, []);

    return (
        <section
            id="home"
            ref={containerRef}
            className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
        >
            <div
                className="pl-hero-grid pointer-events-none absolute inset-0"
                aria-hidden="true"
            />
            <div
                className="pl-hero-glow pointer-events-none absolute inset-0"
                aria-hidden="true"
            />
            <SignalField />
            <div className="pl-scanline" aria-hidden="true" />

            <div className="pl-container relative z-10 grid w-full items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
                <div ref={copyRef} className="pl-hero-copy">
                    <div className="flex items-center gap-3 font-pl-mono text-[10px] uppercase tracking-[0.2em] text-pl-accent">
                        <span
                            className="pl-status-dot pl-status-dot--cyan"
                            aria-hidden="true"
                        />
                        <span>{t("hero.kicker")}</span>
                    </div>

                    <p className="mt-7 font-pl-mono text-xs uppercase tracking-[0.24em] text-pl-fg-muted md:text-sm">
                        {t("hero.hello")}
                    </p>

                    <h1 className="mt-4 text-[clamp(2.9rem,7.4vw,6.4rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-pl-fg">
                        {t("hero.me")}
                    </h1>

                    <p className="mt-4 text-[clamp(1.3rem,2.6vw,2rem)] leading-tight font-medium tracking-tight text-pl-fg">
                        {t("hero.fullstack")}{" "}
                        <span className="text-pl-accent">
                            {t("hero.dev")}
                        </span>
                    </p>

                    <p className="mt-6 max-w-xl text-base leading-relaxed text-pl-fg-muted md:text-lg">
                        {t("hero.desc")}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link href="#projects" className="pl-btn pl-btn-primary">
                            {t("hero.viewWork")}
                            <ArrowDown size={14} aria-hidden="true" />
                        </Link>
                        <Link
                            href="#contact"
                            className="pl-btn pl-btn-ghost"
                        >
                            {t("hero.getInTouch")}
                        </Link>
                    </div>

                    <div className="mt-8 flex items-center gap-2">
                        <Link
                            href="https://github.com/psan3333"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pl-icon-btn"
                            aria-label="GitHub"
                        >
                            <RiGithubLine size={18} />
                        </Link>
                        <Link
                            href="https://www.linkedin.com/in/%D0%B0%D0%BB%D0%B5%D0%BA%D1%81%D0%B5%D0%B9-%D1%86%D0%B0%D1%80%D0%B5%D0%B2-138787390/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pl-icon-btn"
                            aria-label="LinkedIn"
                        >
                            <FiLinkedin size={18} />
                        </Link>
                        <Link
                            href="mailto:tsarev.alexey.work@gmail.com"
                            className="pl-icon-btn"
                            aria-label="Email"
                        >
                            <Mail size={18} />
                        </Link>
                    </div>

                    <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-pl-border pt-5 font-pl-mono text-[9px] uppercase tracking-[0.15em] text-pl-fg-subtle sm:text-[10px]">
                        <div>
                            <dt>{t("hero.statusLabel")}</dt>
                            <dd className="mt-1.5 flex items-center gap-2 text-pl-fg-muted">
                                <span
                                    className="pl-status-dot"
                                    aria-hidden="true"
                                />
                                {t("hero.statusValue")}
                            </dd>
                        </div>
                        <div>
                            <dt>{t("hero.baseLabel")}</dt>
                            <dd className="mt-1.5 text-pl-fg-muted">
                                {t("hero.baseValue")}
                            </dd>
                        </div>
                        <div>
                            <dt>{t("hero.focusLabel")}</dt>
                            <dd className="mt-1.5 text-pl-fg-muted">
                                {t("hero.focusValue")}
                            </dd>
                        </div>
                    </dl>
                </div>

                <div
                    ref={stageRef}
                    className="pl-core-stage mx-auto w-full max-w-[32rem]"
                    aria-hidden="true"
                >
                    <span className="pl-core-bracket pl-core-bracket--tl" />
                    <span className="pl-core-bracket pl-core-bracket--tr" />
                    <span className="pl-core-bracket pl-core-bracket--bl" />
                    <span className="pl-core-bracket pl-core-bracket--br" />

                    <div className="pl-core-crosshair" />

                    <div className="pl-core-hud pl-core-hud--tl">
                        <strong>LAB.CHAMBER 01</strong>
                        CORE: CSS-3D
                    </div>
                    <div className="pl-core-hud pl-core-hud--tr">
                        <strong>AXIS X / Y / Z</strong>
                        RING: 03
                    </div>
                    <div className="pl-core-hud pl-core-hud--bl">
                        <strong>TRAIN.LOOP</strong>
                        EPOCH: 001
                    </div>
                    <div className="pl-core-hud pl-core-hud--br">
                        <strong>SIGNAL: NOMINAL</strong>
                        LAB.NODE // 01
                    </div>

                    <div ref={sceneRef} className="pl-core-scene">
                        <div className="pl-ring pl-ring--a" />
                        <div className="pl-ring pl-ring--b" />
                        <div className="pl-ring pl-ring--c" />

                        <div className="pl-cube">
                            {cubeFaces.map((face) => (
                                <div
                                    key={face}
                                    className={`pl-cube-face pl-cube-face--${face}`}
                                />
                            ))}
                        </div>

                        <div className="pl-core-orb" />
                        <span className="pl-core-node pl-core-node--1" />
                        <span className="pl-core-node pl-core-node--2" />
                        <span className="pl-core-node pl-core-node--3" />
                        <span className="pl-core-node pl-core-node--4" />
                    </div>
                </div>
            </div>

            <Link
                href="#about"
                className="pl-hero-scroll absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
            >
                <span>{t("hero.scroll")}</span>
                <ArrowDown size={14} aria-hidden="true" />
            </Link>
        </section>
    );
}
