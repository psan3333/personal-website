"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Hero } from "@/app/ui/Hero";
import { About } from "@/app/ui/About";
import { Projects } from "@/app/ui/Projects";
import { TechStack } from "@/app/ui/TechStack";
import { ContactMe } from "@/app/ui/ContactMe";
import QA from "@/app/ui/QA";
import { Navbar } from "@/app/ui/Navbar";
import { Footer } from "@/app/ui/Footer";
import { useLanguageUpdate } from "@/app/hooks/useLanguageUpdate";
import { onMounted } from "@/app/lib/utils";

if (typeof window !== "undefined") {
    onMounted();
}

export function PersonalPage() {
    const { i18n } = useTranslation();
    useLanguageUpdate();

    useEffect(() => {
        let saved: string | null = null;
        try {
            saved = window.localStorage.getItem("personal-lang");
        } catch {
            // Storage may be unavailable; fall back to the default language.
        }

        const next = saved === "ru" || saved === "en" ? saved : "en";
        document.documentElement.lang = next;

        if (next !== i18n.resolvedLanguage) {
            void i18n.changeLanguage(next);
        }
    }, [i18n]);

    return (
        <div className="personal-shell min-h-screen overflow-x-clip">
            <Navbar />
            <main>
                <Hero />
                <About />
                <TechStack />
                <Projects />
                <QA />
                <ContactMe />
            </main>
            <Footer />
        </div>
    );
}
