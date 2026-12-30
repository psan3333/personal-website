import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { personNode } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { I18nProvider } from "@/app/ui/I18nProvider";
import { PersonalPage } from "./PersonalPage";

const title = "Alexey Tsarev — Fullstack & Deep Learning Developer";
const description =
    "Alexey Tsarev is a fullstack and deep-learning developer from Barnaul, Russia, building web systems with TypeScript, React and Go, and training models with PyTorch, Transformers and LLM tooling.";

export const metadata: Metadata = {
    title,
    description,
    alternates: {
        canonical: "/about_me/",
    },
    openGraph: {
        title,
        description,
        url: absoluteUrl("/about_me"),
        siteName: "psan3333",
        type: "profile",
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
    },
};

const person = {
    "@context": "https://schema.org",
    ...personNode(),
    jobTitle: "Fullstack & Deep Learning Developer",
    email: "mailto:tsarev.alexey.work@gmail.com",
    address: {
        "@type": "PostalAddress",
        addressLocality: "Barnaul",
        addressCountry: "RU",
    },
    sameAs: [
        "https://github.com/psan3333",
        "https://www.linkedin.com/in/%D0%B0%D0%BB%D0%B5%D0%BA%D1%81%D0%B5%D0%B9-%D1%86%D0%B0%D1%80%D0%B5%D0%B2-138787390/",
    ],
    knowsAbout: [
        "TypeScript",
        "React",
        "Next.js",
        "Go",
        "PostgreSQL",
        "MongoDB",
        "Deep Learning",
        "PyTorch",
        "FastAPI",
        "SQLAlchemy",
        "Transformers",
        "pandas",
        "matplotlib",
        "NeoVim",
        "LangChain",
        "LangGraph",
        "LlamaIndex",
        "Qdrant",
        "scikit-learn",
    ],
};

export default function AboutMePage() {
    return (
        <I18nProvider>
            <JsonLd data={person} />
            <PersonalPage />
        </I18nProvider>
    );
}
