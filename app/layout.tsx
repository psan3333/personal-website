import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./app.css";
import "./i18n";
import { I18nProvider } from "./ui/I18nProvider";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    authors: [{ name: "Alexey Tsarev" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <I18nProvider>
                <body>{children}</body>
            </I18nProvider>
        </html>
    );
}
