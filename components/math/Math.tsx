import katex from "katex";

export type MathProps = {
    tex: string;
    display?: boolean;
    className?: string;
};

/**
 * KaTeX parser + browser-native MathML output. KaTeX's HTML output would
 * repeat dozens of layout spans per formula (several MB per lesson once the
 * RSC payload is included), while MathML stays compact, accessible and
 * selectable. Invalid TeX still throws so broken formulas fail the build.
 */
export function Math({ tex, display = false, className }: MathProps) {
    const html = katex.renderToString(tex, {
        displayMode: display,
        throwOnError: true,
        strict: "ignore",
        output: "mathml",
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
