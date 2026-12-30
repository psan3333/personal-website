"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/utils";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./LanguageSwitcher";

const navItems = [
    { name: "home", href: "#home" },
    { name: "about", href: "#about" },
    { name: "techStack", href: "#tech" },
    { name: "projects", href: "#projects" },
    { name: "qa", href: "#qa" },
    { name: "contact", href: "#contact" },
] as const;

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("#home");
    const { t } = useTranslation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 16);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const sections = navItems
            .map((item) => document.querySelector<HTMLElement>(item.href))
            .filter((section): section is HTMLElement => Boolean(section));

        if (!sections.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setActiveSection(`#${entry.target.id}`);
                    }
                }
            },
            { rootMargin: "-38% 0px -55% 0px", threshold: 0 },
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isOpen]);

    const scrollToSection = (href: string) => {
        setIsOpen(false);
        const target = document.querySelector<HTMLElement>(href);
        if (!target) return;

        const reduce = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        if (reduce) {
            target.scrollIntoView();
            return;
        }

        const top =
            target.getBoundingClientRect().top + window.scrollY - 72;
        gsap.to(window, {
            duration: 0.7,
            scrollTo: { y: top },
            ease: "power2.inOut",
        });
    };

    return (
        <nav
            className={cn(
                "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
                isOpen
                    ? "border-b border-pl-border bg-pl-bg py-2.5"
                    : isScrolled
                      ? "border-b border-pl-border bg-pl-bg/90 py-2.5 backdrop-blur-xl"
                      : "border-b border-transparent bg-transparent py-4",
            )}
            aria-label="Personal site"
        >
            <div className="pl-scroll-progress" aria-hidden="true" />
            <div className="pl-container">
                <div className="flex h-11 items-center justify-between gap-4">
                    <Link
                        href="/"
                        className="font-pl-mono text-base font-semibold tracking-tight text-pl-fg transition-colors hover:text-pl-accent"
                        aria-label="psan3333 — home"
                    >
                        <span className="text-pl-accent">&gt;</span> psan3333
                        <span className="pl-cursor" aria-hidden="true">
                            _
                        </span>
                    </Link>

                    <div className="hidden items-center gap-7 lg:flex">
                        {navItems.map((item) => (
                            <button
                                key={item.name}
                                type="button"
                                className="pl-nav-link"
                                data-active={activeSection === item.href}
                                aria-current={
                                    activeSection === item.href
                                        ? "location"
                                        : undefined
                                }
                                onClick={() => scrollToSection(item.href)}
                            >
                                {t(`nav.${item.name}`)}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <LanguageSwitcher />
                        <div className="lg:hidden">
                            <button
                                type="button"
                                className="pl-icon-btn"
                                onClick={() => setIsOpen((open) => !open)}
                                aria-expanded={isOpen}
                                aria-controls="personal-mobile-nav"
                                aria-label={
                                    isOpen
                                        ? t("nav.closeMenu")
                                        : t("nav.openMenu")
                                }
                            >
                                {isOpen ? (
                                    <X size={18} aria-hidden="true" />
                                ) : (
                                    <Menu size={18} aria-hidden="true" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                <div
                    id="personal-mobile-nav"
                    className={cn(
                        "grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 lg:hidden",
                        isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0",
                    )}
                >
                    <div className="overflow-hidden">
                        <div className="mt-3 flex flex-col gap-1 border-t border-pl-border pt-3 pb-1">
                            {navItems.map((item) => (
                                <button
                                    key={item.name}
                                    type="button"
                                    className={cn(
                                        "flex items-center justify-between border border-transparent px-2 py-2.5 text-left font-pl-mono text-[11px] tracking-[0.14em] uppercase transition-colors",
                                        activeSection === item.href
                                            ? "border-pl-border bg-pl-surface-2/70 text-pl-accent"
                                            : "text-pl-fg-muted hover:text-pl-fg",
                                    )}
                                    onClick={() => scrollToSection(item.href)}
                                    tabIndex={isOpen ? 0 : -1}
                                >
                                    <span>
                                        <span className="mr-2 text-pl-fg-subtle">
                                            &gt;
                                        </span>
                                        {t(`nav.${item.name}`)}
                                    </span>
                                    <span className="text-pl-fg-subtle">
                                        {item.href}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
