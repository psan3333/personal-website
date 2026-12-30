import Link from "next/link";

const courseHref = "/en/tutorials/math/math-for-deep-learning-in-depth";

export function SiteHeader() {
    return (
        <header className="sticky top-0 z-50 border-b border-kb-border/80 bg-kb-bg/85 backdrop-blur-xl">
            <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
                <Link
                    href="/"
                    className="group flex items-center gap-3"
                    aria-label="psan3333 knowledge home"
                >
                    <span className="flex h-8 w-8 items-center justify-center rounded-md border border-kb-accent/35 bg-kb-surface-2 font-kb-serif text-lg leading-none text-kb-accent transition-colors group-hover:border-kb-accent/70">
                        ∑
                    </span>
                    <span className="text-[13px] font-semibold tracking-[0.02em] text-kb-fg">
                        psan3333
                        <span className="ml-2 hidden font-normal text-kb-muted sm:inline">
                            / knowledge
                        </span>
                    </span>
                </Link>

                <nav
                    aria-label="Main navigation"
                    className="flex items-center gap-4 text-[13px] text-kb-muted sm:gap-7"
                >
                    <Link
                        href="/en/tutorials"
                        className="transition-colors hover:text-kb-fg"
                    >
                        Tutorials
                    </Link>
                    <Link
                        href={courseHref}
                        className="hidden transition-colors hover:text-kb-fg sm:inline"
                    >
                        Math course
                    </Link>
                    <Link
                        href="/about_me"
                        className="transition-colors hover:text-kb-fg"
                    >
                        About me
                    </Link>
                </nav>
            </div>
        </header>
    );
}
