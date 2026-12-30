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

    return (
        <>
            {leading}
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={markdownComponents}
            >
                {core}
            </ReactMarkdown>
            {trailing}
        </>
    );
}

export function InlineText({
    text,
    className,
}: {
    text: string;
    className?: string;
}) {
    const content = splitMath(text).map((segment, index) =>
        segment.type === "math" ? (
            <Math key={`m-${index}`} tex={segment.value} />
        ) : (
            <MarkdownChunk key={`t-${index}`} text={segment.value} />
        ),
    );

    if (!className) {
        return <>{content}</>;
    }
    return <span className={className}>{content}</span>;
}
