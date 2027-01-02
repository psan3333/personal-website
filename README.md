# psan3333.ru

Personal site and static knowledge library: a dark Graphite & Ochre mathematics course library and the Obsidian & Phosphor portfolio at `/about_me/`.

## Stack

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4
- KaTeX native MathML for formulas, D3/SVG for interactive labs
- GSAP for the portfolio page; plain `<a>` links and server-rendered content for the knowledge pages

## Commands

```bash
pnpm dev              # local development server
pnpm test             # Vitest suite
pnpm lint             # ESLint
pnpm exec tsc --noEmit
pnpm build            # static export to out/ + link/anchor verifier
```

`content/` holds the typed course data. `PLAN.md` documents the content architecture, routes, totals and authoring rules.

## Static export

Production builds use `output: "export"` with `trailingSlash: true` and `images.unoptimized: true`; deployment is handled by `.github/workflows/nextjs.yml` on pushes to `main`. `public/CNAME` pins the GitHub Pages domain to `psan3333.ru`.

During `pnpm dev`, static export is disabled through the Next config phase callback so unknown dynamic URLs such as `/ru/...` or an unknown lesson slug return a normal 404 without Next logging a static-path error. `pnpm build` still verifies the full static export.
