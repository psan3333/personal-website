import katex from "katex";

export type MathProps = {
    tex: string;
    display?: boolean;
    className?: string;
};

/**
 * KaTeX-backed math renderer. Throws on invalid TeX so that broken formulas
 * fail the static build instead of silently shipping as raw markup.
 */
export function Math({ tex, display = false, className }: MathProps) {
    const html = katex.renderToString(tex, {
        displayMode: display,
        throwOnError: true,
        strict: "ignore",
        output: "htmlAndMathml",
    });

    const classes = [
        "kb-tex",
        display ? "kb-tex-display" : "kb-tex-inline",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    if (display) {
        return (
            <div
                className={classes}
                dangerouslySetInnerHTML={{ __html: html }}
            />
        );
    }

    return (
        <span
            className={classes}
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}
