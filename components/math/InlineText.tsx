import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Math } from "@/components/math/Math";

type Segment = { type: "text" | "math"; value: string };

/** Split inline content into markdown text and `$...$` math segments. */
function splitMath(text: string): Segment[] {
    const segments: Segment[] = [];
    let buffer = "";
    let i = 0;

    const flush = () => {
        if (buffer) {
            segments.push({ type: "text", value: buffer });
            buffer = "";
        }
    };

    while (i < text.length) {
        const ch = text[i];

        if (ch === "$") {
            let j = i + 1;
            let escaped = false;
            while (j < text.length) {
                if (text[j] === "\\" && !escaped) {
                    escaped = true;
                    j++;
                    continue;
                }
                if (text[j] === "$" && !escaped) break;
                escaped = false;
                j++;
            }
            if (j < text.length) {
                flush();
                segments.push({ type: "math", value: text.slice(i + 1, j) });
                i = j + 1;
                continue;
            }
        }

        buffer += ch;
        i++;
    }

    flush();
    return segments;
}

// InlineText is always rendered inside a paragraph or heading, so block-level
// Markdown constructs (especially a lone "-" left between two math spans in
// "$0$-$1$") must never turn into <ul>/<ol> elements nested inside <p>.
const INLINE_MARKDOWN_ELEMENTS = [
    "p",
    "a",
    "strong",
    "em",
    "code",
    "del",
    "br",
];

const markdownComponents = {
    p: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
    a: ({
        href,
        children,
    }: {
        href?: string;
        children?: React.ReactNode;
    }) => {
        const external = Boolean(href && /^https?:\/\//.test(href));
        return (
            <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="text-kb-accent underline decoration-kb-accent/40 underline-offset-4 transition-colors hover:decoration-kb-accent"
            >
                {children}
            </a>
        );
    },
    strong: ({ children }: { children?: React.ReactNode }) => (
        <strong className="font-semibold text-kb-fg">{children}</strong>
    ),
    em: ({ children }: { children?: React.ReactNode }) => (
        <em className="italic text-kb-fg">{children}</em>
    ),
    code: ({ children }: { children?: React.ReactNode }) => (
        <code className="rounded-md border border-kb-border bg-kb-surface-2 px-1.5 py-0.5 font-kb-mono text-[0.86em] text-kb-accent">
            {children}
        </code>
    ),
};

/**
 * ReactMarkdown trims leading/trailing whitespace from each chunk. Since our
 * chunks are split around inline math, keep that whitespace explicitly so
 * `text $x$ text` does not collapse into `textxtext`.
 */
function MarkdownChunk({ text }: { text: string }) {
    const leading = text.match(/^\s+/)?.[0] ?? "";
    const trailing = text.match(/\s+$/)?.[0] ?? "";
    const core = text.slice(leading.length, text.length - trailing.length);

    if (!core) {
        return <>{text}</>;
    }

    // Chunks that consist only of punctuation/whitespace (for example the "-"
    // between $0$ and $1$) cannot contain meaningful Markdown and would be
    // misread as a thematic break or an empty list item.
    if (!/[\p{L}\p{N}]/u.test(core)) {
        return <>{text}</>;
    }

    return (
        <>
            {leading}
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                allowedElements={INLINE_MARKDOWN_ELEMENTS}
                unwrapDisallowed
                components={markdownComponents}
            >
                {core}
            </ReactMarkdown>
            {trailing}
        </>
    );
}

const TRAILING_PUNCTUATION = /^[.,;:!?)\]}"'”’]+/u;
const LEADING_OPENERS = /[(\[{"'“‘]+$/u;

/**
 * Keep closing punctuation attached to the math span it follows (and opening
 * punctuation attached to the math it precedes). Browsers otherwise allow a
 * line break between inline MathML and a neighbouring punctuation text node,
 * which can strand a lone "." or quote at the start of the next line.
 */
function groupMathPunctuation(segments: Segment[]): Segment[] {
    const grouped = segments.map((segment) => ({ ...segment }));
    for (let index = 0; index < grouped.length; index += 1) {
        const segment = grouped[index];
        if (segment.type !== "math") continue;

        const next = grouped[index + 1];
        let suffix = "";
        if (next?.type === "text") {
            const match = next.value.match(TRAILING_PUNCTUATION);
            if (match) {
                suffix = match[0];
                next.value = next.value.slice(suffix.length);
            }
        }

        const previous = grouped[index - 1];
        let prefix = "";
        if (previous?.type === "text") {
            const match = previous.value.match(LEADING_OPENERS);
            if (match) {
                prefix = match[0];
                previous.value = previous.value.slice(0, -prefix.length);
            }
        }

        if (prefix || suffix) {
            segment.value = `${prefix}\u0000${segment.value}\u0000${suffix}`;
        }
    }
    return grouped.filter(
        (segment) =>
            segment.type === "math" ||
            segment.value.length > 0,
    );
}

export function InlineText({
    text,
    className,
}: {
    text: string;
    className?: string;
}) {
    const content = groupMathPunctuation(splitMath(text)).map(
        (segment, index) => {
            if (segment.type !== "math") {
                return <MarkdownChunk key={`t-${index}`} text={segment.value} />;
            }
            const parts = segment.value.includes("\u0000")
                ? segment.value.split("\u0000")
                : ["", segment.value, ""];
            const [prefix = "", rest = segment.value, suffix = ""] = parts;
            const math = (
                <>
                    {prefix}
                    <Math tex={rest} />
                    {suffix}
                </>
            );
            // Inline chains that can exceed the narrowest reading column
            // (two-column bridge on tablet/mobile, carousel steps, result
            // strips) scroll inside their own box instead of being clipped by
            // the card edge.
            if (rest.length >= 24) {
                return (
                    <span key={`m-${index}`} className="kb-tex-scroll whitespace-nowrap">
                        {math}
                    </span>
                );
            }
            return prefix || suffix ? (
                <span key={`m-${index}`} className="whitespace-nowrap">
                    {math}
                </span>
            ) : (
                <React.Fragment key={`m-${index}`}>{math}</React.Fragment>
            );
        },
    );

    if (!className) {
        return <>{content}</>;
    }
    return <span className={className}>{content}</span>;
}
