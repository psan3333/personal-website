"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function QAMarkdown({ text }: { text: string }) {
    return (
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
    );
}
