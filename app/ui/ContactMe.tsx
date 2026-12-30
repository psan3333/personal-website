"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { FiLinkedin } from "react-icons/fi";
import { RiGithubLine } from "react-icons/ri";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { SectionHeading } from "./SectionHeading";

const EMAIL = "tsarev.alexey.work@gmail.com";
const LINKEDIN =
    "https://www.linkedin.com/in/%D0%B0%D0%BB%D0%B5%D0%BA%D1%81%D0%B5%D0%B9-%D1%86%D0%B0%D1%80%D0%B5%D0%B2-138787390/";

export function ContactMe() {
    const sectionRef = useRef<HTMLElement>(null);
    const timerRef = useRef<number | null>(null);
    const [copied, setCopied] = useState(false);
    const { t } = useTranslation();

    useEffect(() => {
        return () => {
            if (timerRef.current) window.clearTimeout(timerRef.current);
        };
    }, []);

    useGSAP(
        () => {
            const reduce = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;
            if (reduce) return;

            const items = gsap.utils.toArray<HTMLElement>(
                ".pl-contact-reveal",
                sectionRef.current,
            );
            if (!items.length) return;

            gsap.from(items, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 78%",
                },
                y: 28,
                opacity: 0,
                duration: 0.65,
                stagger: 0.09,
                ease: "power3.out",
            });
        },
        { scope: sectionRef },
    );

    const copyEmail = async () => {
        try {
            if (!navigator.clipboard?.writeText) {
                throw new Error("Clipboard is unavailable");
            }
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            if (timerRef.current) window.clearTimeout(timerRef.current);
            timerRef.current = window.setTimeout(
                () => setCopied(false),
                2200,
            );
        } catch {
            window.location.href = `mailto:${EMAIL}`;
        }
    };

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="pl-section overflow-hidden border-t border-pl-border/70"
        >
            <div
                className="pl-grid-bg pointer-events-none absolute inset-0 opacity-50"
                aria-hidden="true"
            />
            <div className="pl-container relative">
                <SectionHeading
                    index="05"
                    eyebrow={t("lab.sections.contact")}
                    title={t("contactMe.getIn")}
                    accent={t("contactMe.touch")}
                    description={t("contactMe.label")}
                />

                <div className="mt-12 grid gap-4 lg:grid-cols-[1.12fr_0.88fr]">
                    <div className="pl-panel pl-corners pl-contact-reveal flex flex-col p-5 md:p-8">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-pl-mono text-[9px] tracking-[0.16em] text-pl-fg-subtle uppercase sm:text-[10px]">
                            <span>{t("contactMe.panelLabel")}</span>
                            <span className="flex items-center gap-2 text-pl-accent">
                                <span
                                    className="pl-status-dot"
                                    aria-hidden="true"
                                />
                                {t("contactMe.channelOpen")}
                            </span>
                        </div>

                        <div className="mt-9">
                            <p className="font-pl-mono text-[9px] tracking-[0.18em] text-pl-fg-subtle uppercase">
                                EMAIL
                            </p>
                            <div className="mt-3 flex flex-wrap items-center gap-3">
                                <a
                                    href={`mailto:${EMAIL}`}
                                    className="font-pl-mono text-base font-medium break-all text-pl-fg transition-colors hover:text-pl-accent md:text-xl"
                                >
                                    {EMAIL}
                                </a>
                                <button
                                    type="button"
                                    className="pl-copy-btn"
                                    onClick={copyEmail}
                                    aria-label={t("contactMe.copyEmail")}
                                >
                                    {copied ? (
                                        <Check
                                            size={13}
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        <Copy
                                            size={13}
                                            aria-hidden="true"
                                        />
                                    )}
                                    <span aria-live="polite">
                                        {copied
                                            ? t("contactMe.copied")
                                            : t("contactMe.copyEmail")}
                                    </span>
                                </button>
                            </div>
                        </div>

                        <div className="mt-9 grid gap-2.5 sm:grid-cols-2">
                            <Link
                                href="https://github.com/psan3333"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pl-contact-link"
                            >
                                <RiGithubLine
                                    size={19}
                                    aria-hidden="true"
                                />
                                <span className="flex-1 font-pl-mono text-[11px] tracking-[0.08em]">
                                    github / psan3333
                                </span>
                                <ArrowUpRight
                                    size={14}
                                    aria-hidden="true"
                                />
                            </Link>
                            <Link
                                href={LINKEDIN}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pl-contact-link"
                            >
                                <FiLinkedin
                                    size={18}
                                    aria-hidden="true"
                                />
                                <span className="flex-1 font-pl-mono text-[11px] tracking-[0.08em]">
                                    linkedin / alexey-tsarev
                                </span>
                                <ArrowUpRight
                                    size={14}
                                    aria-hidden="true"
                                />
                            </Link>
                            <Link
                                href={`mailto:${EMAIL}`}
                                className="pl-contact-link sm:col-span-2"
                            >
                                <Mail size={18} aria-hidden="true" />
                                <span className="flex-1 font-pl-mono text-[11px] tracking-[0.08em]">
                                    direct.message / email
                                </span>
                                <ArrowUpRight
                                    size={14}
                                    aria-hidden="true"
                                />
                            </Link>
                        </div>

                        <div className="mt-auto pt-9">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-pl-border pt-4 font-pl-mono text-[9px] tracking-[0.14em] text-pl-fg-subtle uppercase">
                                <span className="text-pl-fg-muted">
                                    SYS.READY // MAILTO ENABLED
                                </span>
                                <span>RESPONSE: ASYNC</span>
                            </div>
                        </div>
                    </div>

                    <div className="pl-panel pl-contact-reveal flex flex-col justify-between gap-8 p-5 md:p-8">
                        <div className="flex items-center justify-between font-pl-mono text-[9px] tracking-[0.16em] text-pl-fg-subtle uppercase sm:text-[10px]">
                            <span>SIGNAL.MAP</span>
                            <span className="text-pl-accent-2">RX / TX</span>
                        </div>

                        <div className="flex items-center justify-center py-2">
                            <div className="pl-radar" aria-hidden="true" />
                        </div>

                        <p className="text-sm leading-relaxed text-pl-fg-muted md:text-[15px]">
                            {t("contactMe.availability")}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
