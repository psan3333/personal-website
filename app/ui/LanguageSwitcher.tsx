"use client";

import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Languages } from "lucide-react";

const languages = ["en", "ru"] as const;

export function LanguageSwitcher() {
    const { i18n, t } = useTranslation();
    const current = i18n.resolvedLanguage === "ru" ? "ru" : "en";

    const handleLanguageSwitch = useCallback(async () => {
        const next = current === "en" ? "ru" : "en";
        try {
            window.localStorage.setItem("personal-lang", next);
        } catch {
            // Storage may be unavailable in private mode; switching still works.
        }
        document.documentElement.lang = next;
        await i18n.changeLanguage(next);
    }, [current, i18n]);

    return (
        <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 border border-pl-border bg-pl-surface-1/60 px-2.5 font-pl-mono text-[10px] tracking-[0.14em] text-pl-fg-muted uppercase transition-colors hover:border-pl-accent/60 hover:text-pl-accent"
            onClick={handleLanguageSwitch}
            aria-label={t("nav.language")}
            title={t("nav.language")}
        >
            <Languages size={13} aria-hidden="true" />
            {languages.find((language) => language === current)}
        </button>
    );
}
