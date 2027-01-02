# Website Development Plan

Purpose: build `psan3333.ru` into a **deep, SEO-indexed knowledge platform** for mathematics and computing — long-form, theory-first courses with proofs, worked derivations, interactive visualizations and practice. Success is measured by clarity, depth and usefulness of the material.

Flagship: **“Math for Deep Learning in Depth”** — a complete, English-language, theory-first mathematics course from high-school algebra to the analysis, probability and optimization behind modern deep learning papers.

---

## 1. Current state

### Stack and hosting

- Next.js 16.2.2 (App Router), React 19, TypeScript, Tailwind CSS v4 (semantic tokens in `app/app.css`), KaTeX, D3, lucide-react/react-icons, GSAP.
- Math rendering: KaTeX `renderToString` with `throwOnError: true`, `strict: "ignore"`, `output: "mathml"` (browser-native MathML; KaTeX's HTML layout spans are intentionally omitted to keep lessons compact). Inline `$...$` math is split out of Markdown text; invalid TeX fails the static build.
- Testing: Vitest 5 + React Testing Library + jsdom; tests cover content integrity, interactive components, quiz behavior and structured data.
- Hosting: GitHub Pages static export (`output: "export"` on production builds, `trailingSlash: true`, `images.unoptimized: true`). `next.config.ts` exposes `output: "export"` through the phase callback only outside `PHASE_DEVELOPMENT_SERVER`, so invalid dynamic URLs in `pnpm dev` return a plain 404 instead of logging Next's static-path error; `pnpm build` remains a full static export. `public/CNAME` sets `psan3333.ru`.
- English only for now. Knowledge routes live under `/en/tutorials/...` and `/en/articles/...`; the portfolio remains at `/about_me` for this iteration.

### Content layer

- Course content is typed TypeScript data in `content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m0.ts`–`m27.ts`, one module per file, using shared block helpers from `lib/course/blocks.ts` and raw `Lesson[]` exports (`mXModule: Module`).
- `lib/course/data.ts` imports all 28 modules directly and derives `LESSONS`, `TOTAL_LESSONS`, `TOTAL_MINUTES`, `TOTAL_INTERACTIVE_LABS`, `CURRICULUM_PHASES` and navigation.
- `lib/courses.ts` is the course registry consumed by the homepage, tutorials index, track page and footer, so new courses can be added without layout changes.
- All lessons follow the same structure: objectives, sections with theory, worked examples, callouts, practice/homework with solutions, and a recap. Every lesson also receives an authored “In depth” section via `lib/course/enrich.ts`: mechanism, formula, theory deep-dive subheadings, several worked examples, pitfalls, caution, ML connection, an interactive lab, a coding exercise and a four-tier end-of-lesson problem ladder with collapsible hints and full solutions. Depth data lives in `depth/m0.ts`–`m27.ts`; the expansion data (deep dives, extra worked examples, ladder) lives in `depth/expansion/m0.ts`–`m27.ts`.
- Interactive blocks are registered in `components/course/InteractiveFigure.tsx` and lazily loaded; all plot labs use `ZoomableGraph` with independent X/Y zoom, legend and hover readouts.

### Course totals (verified)

- **28 modules** `M0`–`M27` across **27 dependency layers** (layers `0`–`26`).
- **189 pages**: 161 lessons + 28 module checkpoints.
- **10,427 minutes ≈ 173.8 hours** including the “In depth” sections (course metadata uses `estimatedHours: 174`).
- **228 interactive blocks** across 36 interactives/labs, including function transforms, unit circle, series, conics, logic, matrices, eigenvalues, distributions, Bayes, softmax, Fourier series, kernel ridge, Fisher geometry, optimal transport, concentration bounds and variational methods.
- Curriculum phases: `M0–M2` foundations, `M3–M8` linear algebra/geometry/tensors, `M9–M12` calculus/analysis/matrix calculus, `M13–M18` probability/information/learning theory, `M19–M27` optimization and advanced foundations.

### Routes

| Route | Status | Contents |
| --- | --- | --- |
| `/` | Complete | Library homepage: hero stats, feature strip, scalable course catalog from `COURSES`, flagship summary and phases, method, principles, CTA. |
| `/en/tutorials` | Complete | All courses grouped by track, derived from the course registry. |
| `/en/tutorials/math` | Complete | Mathematics track hub with course card and layer overview. |
| `/en/tutorials/math/math-for-deep-learning-in-depth` | Complete | Full syllabus for all 28 modules, outcomes, stats and curriculum map. |
| `/en/tutorials/math/math-for-deep-learning-in-depth/[lesson]` | Complete | Lesson renderer with sidebar, TOC, interactive blocks, quiz, homework, prev/next navigation. |
| `/about_me` | Untouched | Existing portfolio. |
| `/sitemap.xml`, `/robots.txt`, `/rss.xml` | Complete | Static SEO endpoints covering all 194 public content URLs and all 189 lessons. |

### SEO and structured data

- `lib/site.ts` holds site constants and `absoluteUrl`. `lib/seo.ts` builds JSON-LD graphs rendered by `components/seo/JsonLd.tsx`.
- Home: `Organization`, `Person`, `WebSite`, `CollectionPage`, `Course`, `ItemList`.
- Tutorials/track pages: `CollectionPage`, `BreadcrumbList`, `Course`, `ItemList`.
- Course overview: `CollectionPage`, `BreadcrumbList`, `Course`, `ItemList` of all 189 lessons.
- Every lesson: `BreadcrumbList`, `Course`, `LearningResource` (position, duration, objectives, module, author/publisher).
- Every knowledge page has canonical, Open Graph and Twitter metadata; static HTML includes KaTeX output and JSON-LD without client hydration. Generated `out/` was verified for JSON-LD parsing, XML validity, internal links and copy.

### Design

- Dark-first editorial palette **A. Graphite & Ochre**, scoped to knowledge pages via `.knowledge-shell`; no neon, glow or purple/indigo styling.
- Typography, spacing and tables tuned for long-form reading; interactive labs use D3/SVG with labeled controls and accessible text alternatives.
- No advertising copy or access messaging — copy focuses on curriculum, method and depth.

---

## 2. Principles

1. **Theory first, mathematics only.** Definitions, propositions and proofs are developed in dependency order. ML/DL appears as worked examples, derivations and exercises inside mathematics modules — never as standalone ML modules or Python fundamentals.
2. **High-school algebra prerequisite.** No prior calculus, probability, linear algebra or ML knowledge is assumed.
3. **Depth over volume.** Every module is complete before being listed: lessons, checkpoints, practice with solutions and interactive visuals where they aid understanding.
4. **Content is typed data in the repository.** Modules, course metadata and registries are reviewed in git; no CMS or runtime database is required.
5. **Scalable registry-driven architecture.** Routes, listings, homepage cards, sitemap and feeds derive from registries (`lib/courses.ts`, `lib/course/data.ts`) rather than hardcoded lists.
6. **Static-first, accessible and crawlable.** Server Components by default; interactive components are lazy client islands. Every page ships static HTML, canonical metadata and JSON-LD.
7. **Checked libraries over hand-rolled math/plotting.** KaTeX for equations, D3 for scales/curves, GSAP for motion. New packages are installed only after asking.
8. **Visual verification.** Changes to knowledge pages are checked at desktop and mobile widths, and interactive controls are keyboard-accessible.

---

## 3. Adding a course

1. Add the course data layer under `content/en/tracks/<track>/courses/<slug>/` and a loader/model in `lib/course/`.
2. Register course metadata and derived stats in `lib/courses.ts`; add track metadata if new.
3. Add routes under `app/[locale]/tutorials/...` following the existing templates (overview, lesson, metadata, breadcrumbs).
4. Add structured-data builders in `lib/seo.ts` and include new paths in `app/sitemap.ts` and `app/rss.xml/route.ts`.
5. Add tests for content integrity, block/TeX validity, navigation and structured data; run `pnpm test`, `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`.
6. Verify generated `out/` for broken internal links, valid JSON-LD/XML and absence of stale copy.

The current homepage and tutorials layouts use grid-based course cards and cap the flagship detail inside one featured card plus a compact catalog for additional courses, so they remain usable well beyond ten courses.

---

## 4. Content architecture

- **Tracks** — topic hubs (`math` first; future topics register in `lib/courses.ts`).
- **Courses** — ordered modules with metadata (`course.json`), outcomes and phase map.
- **Modules** — one typed file per module exporting `{ id, layer, title, subtitle, description, published, lessons }`.
- **Lessons** — `Lesson` objects with id, unique slug, level, duration, kind (`lesson` | `checkpoint`), objectives, sections and takeaway.
- **Blocks** — typed blocks rendered by `BlockRenderer`: paragraphs, headings, math, callouts, derivations, interactive figures, quizzes, homework and lists/tables.
- **Checkpoints** — one per module, closing with mixed recall and practice tasks.

Authoring rules:

- Inside `const t = String.raw;`, write single literal backslashes in TeX commands; matrix row breaks use actual double backslashes; escape `#` as `\#` to avoid KaTeX parse errors. Never re-serialize lesson text through non-raw strings.
- Only inline `$...$` math is supported; `$$...$$` and `\[...\]` are rejected by tests.
- Every lesson needs unique slug/id, measurable objectives, at least three sections (checkpoints at least two), a quiz and homework where appropriate, and a takeaway.
- No placeholder comments or handwritten/generated distinction — all modules follow the same style.

---

## 5. Verification workflow

```bash
pnpm test              # content integrity, TeX/Katex, interactive components, JSON-LD
pnpm lint
pnpm exec tsc --noEmit
pnpm build             # static export to out/; prerenders all routes
```

After building, check `out/` for internal link integrity, valid `sitemap.xml`/`rss.xml`, parseable JSON-LD on every page, canonical URLs and correct copy. Visual QA checks the homepage, tutorials index, track page, course overview, representative lessons (including labs) and mobile navigation.

---

## 6. Next iterations

- Russian localization mirror (`/ru/...`) and localized metadata/hreflang, with translation parity validation.
- Move the portfolio under `/[locale]/about_me` while preserving `/about_me` compatibility.
- Add standalone articles infrastructure (`/[locale]/articles/...`) and a static search index.
- Expand the math course with additional worked examples, exercises and visualizations where they improve understanding.
- Add further tracks/courses (e.g. ML applications built on the math foundations) through the course registry; add per-track feeds and related content.
- Consider a light theme variant for knowledge pages using semantic tokens (dark-first remains default).
- Keep dependencies current and continue verifying builds and performance budgets.
