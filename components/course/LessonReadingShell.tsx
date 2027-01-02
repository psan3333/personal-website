import type { ReactNode } from "react";
import {
    CourseContentsSync,
    HideContentsButton,
    ShowContentsButton,
} from "@/components/course/CourseContentsControls";

/**
 * Server-rendered lesson layout. Keeping the article on the server means the
 * lesson body is not serialized into the client RSC payload; only the small
 * controls and table of contents cross the client boundary.
 */
export function LessonReadingShell({
    sidebar,
    toc,
    children,
}: {
    sidebar: ReactNode;
    toc: ReactNode;
    children: ReactNode;
}) {
    return (
        <div className="mx-auto w-full max-w-[1480px] px-5 sm:px-8">
            <CourseContentsSync />
            <div
                id="course-layout"
                className="grid gap-x-10 lg:grid-cols-[264px_minmax(0,1fr)] xl:grid-cols-[264px_minmax(0,820px)_228px] xl:justify-center 2xl:gap-x-14"
            >
                <aside
                    id="course-sidebar"
                    aria-label="Course contents"
                    className="hidden lg:flex sticky top-16 h-[calc(100vh-4rem)] flex-col border-r border-kb-border/70"
                >
                    <div className="flex items-center justify-between gap-3 border-b border-kb-border/60 py-3.5 pr-5">
                        <span className="font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-muted/70">
                            Course contents
                        </span>
                        <HideContentsButton />
                    </div>
                    <div
                        id="course-sidebar-scroll"
                        className="min-h-0 flex-1 overflow-y-auto overscroll-contain pt-5 pr-6 pb-9"
                    >
                        {sidebar}
                    </div>
                </aside>

                <ShowContentsButton />

                <main className="min-w-0 py-7 sm:py-9 lg:py-10">
                    {children}
                </main>

                {toc}
            </div>
        </div>
    );
}
