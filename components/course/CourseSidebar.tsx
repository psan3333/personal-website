import Link from "next/link";
import { COURSE_HREF, lessonHref, type NavModule } from "@/lib/course/data";

function NavList({
    modules,
    activeSlug,
}: {
    modules: NavModule[];
    activeSlug: string;
}) {
    return (
        <div className="space-y-7">
            {modules.map((module) => {
                const hasActive = module.lessons.some(
                    (lesson) => lesson.slug === activeSlug,
                );
                return (
                    <section key={module.id} aria-label={`Module ${module.id}`}>
                        <div className="flex items-baseline gap-2">
                            <span
                                className={`font-kb-mono text-[10px] uppercase tracking-[0.18em] ${
                                    hasActive ? "text-kb-accent" : "text-kb-muted/70"
                                }`}
                            >
                                {module.id}
                            </span>
                            <h3 className="font-kb-sans text-[11px] leading-snug font-semibold uppercase tracking-[0.12em] text-kb-muted">
                                {module.title}
                            </h3>
                        </div>
                        <ol className="mt-3 space-y-0.5 border-l border-kb-border/80">
                            {module.lessons.map((lesson) => {
                                const active = lesson.slug === activeSlug;
                                const isCheckpoint = lesson.kind === "checkpoint";
                                return (
                                    <li key={lesson.slug}>
                                        <Link
                                            href={lessonHref(lesson.slug)}
                                            aria-current={active ? "page" : undefined}
                                            className={`group relative flex items-start gap-2.5 py-2 pr-2 pl-3.5 text-[13px] leading-snug transition-colors ${
                                                active
                                                    ? "bg-kb-accent/[0.07] text-kb-fg"
                                                    : "text-kb-muted hover:bg-kb-surface-2/40 hover:text-kb-fg"
                                            }`}
                                        >
                                            <span
                                                aria-hidden
                                                className={`absolute top-1.5 bottom-1.5 -left-px w-[2px] rounded-full transition-colors ${
                                                    active
                                                        ? "bg-kb-accent"
                                                        : "bg-transparent group-hover:bg-kb-border"
                                                }`}
                                            />
                                            <span
                                                className={`mt-px shrink-0 font-kb-mono text-[10px] ${
                                                    active
                                                        ? "text-kb-accent"
                                                        : isCheckpoint
                                                          ? "text-kb-accent-2/80"
                                                          : "text-kb-muted/55"
                                                }`}
                                            >
                                                {lesson.id}
                                            </span>
                                            <span className="min-w-0">
                                                {lesson.title}
                                                {isCheckpoint && (
                                                    <span className="mt-0.5 block font-kb-mono text-[9px] uppercase tracking-[0.14em] text-kb-accent-2/80">
                                                        Checkpoint
                                                    </span>
                                                )}
                                            </span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ol>
                    </section>
                );
            })}
        </div>
    );
}

export function CourseSidebar({
    modules,
    activeSlug,
    currentIndex,
    total,
}: {
    modules: NavModule[];
    activeSlug: string;
    currentIndex: number;
    total: number;
}) {
    const progress = Math.round(((currentIndex + 1) / total) * 100);
    return (
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] overflow-y-auto border-r border-kb-border/70 py-9 pr-6 lg:block">
            <Link
                href={COURSE_HREF}
                className="group block rounded-xl border border-kb-border bg-kb-surface-1/60 p-4 transition-colors hover:border-kb-accent/40"
            >
                <p className="font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-accent">
                    Mathematics · Course
                </p>
                <p className="mt-1.5 font-kb-serif text-[17px] leading-tight text-kb-fg group-hover:text-kb-accent">
                    Math for Deep Learning in Depth
                </p>
                <div className="mt-3.5 flex items-center justify-between font-kb-mono text-[10px] text-kb-muted">
                    <span>
                        Lesson {currentIndex + 1} of {total}
                    </span>
                    <span className="text-kb-accent">{progress}%</span>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-kb-surface-3">
                    <div
                        className="h-full rounded-full bg-kb-accent/80"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </Link>

            <nav aria-label="Course contents" className="mt-8">
                <NavList modules={modules} activeSlug={activeSlug} />
            </nav>

            <div className="mt-9 border-t border-kb-border/70 pt-5 text-xs text-kb-muted">
                <Link
                    href="/en/tutorials"
                    className="transition-colors hover:text-kb-fg"
                >
                    ← All tutorials
                </Link>
            </div>
        </aside>
    );
}

export function CourseMobileNav({
    modules,
    activeSlug,
    currentIndex,
    total,
}: {
    modules: NavModule[];
    activeSlug: string;
    currentIndex: number;
    total: number;
}) {
    const progress = Math.round(((currentIndex + 1) / total) * 100);
    return (
        <details className="group mb-8 overflow-hidden rounded-xl border border-kb-border bg-kb-surface-1/70 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 marker:hidden">
                <span>
                    <span className="block font-kb-mono text-[10px] uppercase tracking-[0.18em] text-kb-accent">
                        Course contents · {currentIndex + 1}/{total}
                    </span>
                    <span className="mt-0.5 block text-sm text-kb-fg">
                        Math for Deep Learning in Depth
                    </span>
                </span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-kb-border font-kb-mono text-xs text-kb-muted transition-transform group-open:rotate-45">
                    +
                </span>
            </summary>
            <div className="border-t border-kb-border px-4 py-4">
                <div className="mb-5 h-1 overflow-hidden rounded-full bg-kb-surface-3">
                    <div
                        className="h-full rounded-full bg-kb-accent/80"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <NavList modules={modules} activeSlug={activeSlug} />
            </div>
        </details>
    );
}
