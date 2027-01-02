import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

/**
 * Static export is reserved for production builds. With `output: "export"` in
 * dev, Next throws a static-path error for every unmatched dynamic param (for
 * example `/ru/...` or an unknown lesson slug) before returning a 404, which
 * floods the dev log even though the URL is supposed to be a normal 404.
 * `pnpm build` still exports every prerendered page identically.
 */
const baseConfig: NextConfig = {
    trailingSlash: true,
    images: {
        unoptimized: true,
    },
};

export default function nextConfig(phase: string): NextConfig {
    if (phase === PHASE_DEVELOPMENT_SERVER) {
        return baseConfig;
    }

    return {
        ...baseConfig,
        output: "export",
    };
}
