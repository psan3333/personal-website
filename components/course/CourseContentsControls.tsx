"use client";

import { useEffect, useSyncExternalStore } from "react";

const STORAGE_KEY = "kb-course-contents-collapsed";
const STORAGE_EVENT = "kb-course-contents-change";

let memoryCollapsed: boolean | null = null;

function readCollapsed() {
    if (memoryCollapsed !== null) return memoryCollapsed;
    try {
        return window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
        return false;
    }
}

function getServerSnapshot() {
    return false;
}

function subscribe(onStoreChange: () => void) {
    const onStorage = () => {
        memoryCollapsed = null;
        onStoreChange();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener(STORAGE_EVENT, onStoreChange);
    return () => {
        window.removeEventListener("storage", onStorage);
        window.removeEventListener(STORAGE_EVENT, onStoreChange);
    };
}

function applyContentsLayout(hidden: boolean) {
    if (typeof document === "undefined") return;
    const layout = document.getElementById("course-layout");
    const sidebar = document.getElementById("course-sidebar");
    if (layout) {
        layout.dataset.contentsCollapsed = hidden ? "true" : "false";
        layout.classList.toggle("lg:grid-cols-[264px_minmax(0,1fr)]", !hidden);
        layout.classList.toggle(
            "xl:grid-cols-[264px_minmax(0,820px)_228px]",
            !hidden,
        );
        layout.classList.toggle("lg:grid-cols-[minmax(0,1fr)]", hidden);
        layout.classList.toggle(
            "xl:grid-cols-[minmax(0,820px)_228px]",
            hidden,
        );
    }
    if (sidebar) {
        sidebar.classList.add("hidden");
        sidebar.classList.toggle("lg:flex", !hidden);
    }
}

function writeCollapsed(hidden: boolean) {
    memoryCollapsed = hidden;
    applyContentsLayout(hidden);
    try {
        window.localStorage.setItem(STORAGE_KEY, hidden ? "1" : "0");
    } catch {
        // Ignore persistence failures; the toggle still works for this page.
    }
    window.dispatchEvent(new Event(STORAGE_EVENT));
}

function ChevronLeftIcon() {
    return (
        <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="h-3 w-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M10 3.5 5.5 8 10 12.5" />
        </svg>
    );
}

function ChevronRightIcon() {
    return (
        <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M6 3.5 10.5 8 6 12.5" />
        </svg>
    );
}

export function CourseContentsSync() {
    const collapsed = useSyncExternalStore(
        subscribe,
        readCollapsed,
        getServerSnapshot,
    );

    useEffect(() => {
        applyContentsLayout(collapsed);
        if (collapsed) return;
        const container = document.getElementById("course-sidebar-scroll");
        if (!container || container.clientHeight === 0) return;
        const active = container.querySelector<HTMLElement>(
            '[aria-current="page"]',
        );
        if (!active) return;
        const containerRect = container.getBoundingClientRect();
        const activeRect = active.getBoundingClientRect();
        container.scrollTop = Math.max(
            0,
            container.scrollTop +
                (activeRect.top - containerRect.top) -
                container.clientHeight / 2 +
                activeRect.height / 2,
        );
    }, [collapsed]);

    return null;
}

export function HideContentsButton() {
    return (
        <button
            type="button"
            onClick={() => writeCollapsed(true)}
            aria-label="Hide course contents"
            aria-controls="course-sidebar"
            aria-expanded={true}
            title="Hide course contents"
            className="inline-flex items-center gap-1 rounded-md border border-kb-border/70 bg-kb-surface-2/40 px-2 py-1 font-kb-mono text-[9px] uppercase tracking-[0.14em] text-kb-muted transition-colors hover:border-kb-accent/45 hover:bg-kb-surface-2/70 hover:text-kb-fg"
        >
            <ChevronLeftIcon />
            Hide
        </button>
    );
}

export function ShowContentsButton() {
    const collapsed = useSyncExternalStore(
        subscribe,
        readCollapsed,
        getServerSnapshot,
    );

    if (!collapsed) return null;

    return (
        <button
            type="button"
            onClick={() => writeCollapsed(false)}
            aria-label="Show course contents"
            aria-controls="course-sidebar"
            aria-expanded={false}
            title="Show course contents"
            className="fixed top-24 left-0 z-40 hidden flex-col items-center gap-2 rounded-r-xl border border-l-0 border-kb-border bg-kb-surface-1/95 px-2 py-3 text-kb-muted shadow-[0_12px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-colors hover:border-kb-accent/45 hover:text-kb-fg lg:flex"
        >
            <ChevronRightIcon />
            <span className="font-kb-mono text-[9px] uppercase tracking-[0.16em] [writing-mode:vertical-rl]">
                Course contents
            </span>
        </button>
    );
}
