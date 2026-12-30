import Link from "next/link";
import { COURSE_HREF } from "@/lib/course/data";
import { LIBRARY_STATS } from "@/lib/courses";

export function SiteFooter() {
    return (
        <footer className="border-t border-kb-border/80 bg-kb-surface-1/35">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
                <div>
                    <p className="font-kb-serif text-lg text-kb-fg">
                        psan3333<span className="text-kb-accent">.</span>
                    </p>
                    <p className="mt-1 max-w-md text-sm leading-relaxed text-kb-muted">
                        Deep, theory-first courses for reading modern machine
                        learning papers with confidence.
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-kb-muted">
                    <Link href="/en/tutorials" className="transition-colors hover:text-kb-fg">
                        Tutorials
                    </Link>
                    <Link href={COURSE_HREF} className="transition-colors hover:text-kb-fg">
                        Math for DL
                    </Link>
                    <Link href="/about_me" className="transition-colors hover:text-kb-fg">
                        About me
                    </Link>
                    <span className="font-kb-mono text-xs text-kb-muted/70">
                        {LIBRARY_STATS.courses}{" "}
                        {LIBRARY_STATS.courses === 1 ? "course" : "courses"} ·{" "}
                        {LIBRARY_STATS.modules} modules · {LIBRARY_STATS.lessons} lessons
                    </span>
                </div>
            </div>
        </footer>
    );
}
