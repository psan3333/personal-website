"use client";

import { ArrowUp, Mail } from "lucide-react";
import { FiLinkedin } from "react-icons/fi";
import { RiGithubLine } from "react-icons/ri";
import { gsap } from "gsap";
import { useTranslation } from "react-i18next";
import Link from "next/link";

const year = new Date().getFullYear();

export function Footer() {
    const { t } = useTranslation();

    const backToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        const reduce = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        if (reduce) {
            window.scrollTo(0, 0);
            return;
        }

        gsap.to(window, {
            duration: 0.7,
            scrollTo: { y: 0 },
            ease: "power2.inOut",
        });
    };

    return (
        <footer className="border-t border-pl-border bg-[#070a0b]">
            <div className="pl-container py-9 md:py-11">
                <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
                    <div>
                        <Link
                            href="/"
                            className="font-pl-mono text-lg font-semibold tracking-tight text-pl-fg transition-colors hover:text-pl-accent"
                        >
                            <span className="text-pl-accent">&gt;</span>{" "}
                            psan3333
                            <span className="pl-cursor" aria-hidden="true">
                                _
                            </span>
                        </Link>
                        <p className="mt-3 font-pl-mono text-[9px] tracking-[0.18em] text-pl-fg-subtle uppercase sm:text-[10px]">
                            {t("footer.status")}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 md:justify-end">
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
                        <a
                            href="#home"
                            onClick={backToTop}
                            className="pl-icon-btn pl-back-top ml-1 gap-2 font-pl-mono text-[9px] tracking-[0.14em] uppercase"
                        >
                            {t("footer.backToTop")}
                            <ArrowUp size={14} aria-hidden="true" />
                        </a>
                    </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-pl-border pt-5 font-pl-mono text-[9px] tracking-[0.12em] text-pl-fg-subtle uppercase sm:flex-row sm:items-center sm:justify-between sm:text-[10px]">
                    <p>© {year} Alexey Tsarev</p>
                    <p>
                        {t("footer.made")} {t("footer.with")} React,
                        TailwindCSS, GSAP, i18next {t("footer.and")} Next.js
                    </p>
                </div>
            </div>
        </footer>
    );
}
