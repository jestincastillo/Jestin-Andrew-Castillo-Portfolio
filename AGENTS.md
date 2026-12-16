# AGENTS.md

Guidance for AI coding agents (Codex, Claude, etc.) working in this repo.

## What this is
Version 2 of a personal engineering portfolio: React 18 + TypeScript + Vite, React Router v6, plain CSS with custom properties. Design: open, dark and personal (dark palette, generous whitespace, Calibri labels, no boxes or grid frames). It deploys to GitHub Pages through `.github/workflows/deploy.yml` on every push to `main`. It is a separate repo from version 1; never push this code to the v1 repo.

## Commands
- `npm install`: install dependencies
- `npm run dev`: local dev server
- `npm run build`: type-check (`tsc --noEmit`) and production build into `dist/`
- Run `npm run build` before finishing any change. It must pass with no TypeScript errors.

## Where things live
- `src/content/profile.ts`: name, headline, status line, quick-spec strip, bio, contact links, skills, resume and photo paths
- `src/content/about.ts`: leadership entries (shown under Experience and on each case study)
- `src/content/projects/*.ts`: one file per project; each default-exports an object that `satisfies Project`, including `metrics` (2–3 hard numbers) and `materials`
- `src/content/projects/index.ts`: ordered project list, plus `designProjects`, `industryExperience`, and the "More to come…" notes
- A project with `category: 'industry'` appears under Experience with its page at `/experience/<id>`; `category: 'leadership'` is a leadership role page at `/leadership/<id>` (featured first in the home page Leadership section and in the Experience nav dropdown; its Leadership Overview bullets come from its entry in `src/content/about.ts`); all others are Projects at `/projects/<id>`. Build links with `projectPath()` from `src/lib/paths.ts`.
- `layout: 'sections'` on a project makes each top-level section its own part of the page, in written order (used by `baja-leadership.ts`); the default groups sections into Objective / Design / Validation / Outcomes.
- `src/types.ts`: content types (`Project`, `ProjectSection`, `ProjectMetric`, `DossierPhase`, ...)
- `src/lib/format.ts`: year range, short summaries, and which case-study part a section belongs to
- `src/pages/`: `Home` (the single scrolling page), `ProjectDetail` (dossier), `NotFound`
- `src/components/`: `Navbar`, `EntryRow` (one home page row), `MetricsStrip` (case study pages), `SectionHead`, `Gallery`, `Lightbox`, `ZoomableImage`, `ImageFrame`, `ProfilePhoto`, `ResumeButton`, `Icon`
- `src/styles/theme.css`: all colors, fonts and timing as CSS variables; `src/styles/global.css`: all layout and components
- `public/images/<project>/`: project images

## Design rules (keep these)
- Colors only from `theme.css` variables. One accent (`--accent`, cobalt), used only for active states, links and status. `--text-3` is the darkest text color allowed anywhere: don't add a darker text color or fade text below it with opacity.
- **The owner's name is the largest text on the home page.** The headline/tagline sits below it, smaller.
- **No boxes or grid frames.** Open dark space, generous spacing, and a single 1px `--line` divider only where it helps (between entries, under the navbar). The one exception the owner chose: a thin `--accent` bar down the left of each Experience/Leadership/Projects row. No gradients, drop shadows, or glows.
- **Never use `//` as a separator and never number sections, nav links, or labels (no `01`, `02`, ...).** Use plain words; use `·` or `—` if a separator is needed.
- **Labels and metadata use Calibri** via `--font-label` (`'Calibri', 'Carlito', sans-serif`) and the `.label` class. Headings and body use Inter (`--font-sans`).
- Motion: `var(--dur)` (200ms) with `var(--ease)`. No springs, particles, or scroll-jacking.
- Grids collapse to single columns on small screens.
- **The home page stays high-level.** Each item shows only org, title, role, dates, a 1–2 sentence summary (`brief`, or the first sentence of `summary`), at most 2 metrics, at most 3 tools as plain text, and a "View case study" link. Everything else (full bullets, CAD/FEA notes, media, all metrics) belongs on the case study page.
- Sections get roughly 96–160px vertical padding; body text stays around 62–68ch wide at line-height ~1.75.

## Content conventions
- **Content stays in `src/content/`.** Never hard-code project text in components.
- **Every project page uses the `ProjectDetail.tsx` dossier template.** Sections are sorted into the four parts by their titles (see `sectionPhase`); set `phase` on a section to override.
- **Image paths** in content files are relative to `public/images/`: write `'baja/cad.png'` for `public/images/baja/cad.png`.
- Missing images render a placeholder automatically.
- Text in `[square brackets]` is a placeholder. Replace it only with real information the owner gives you. Don't invent results, numbers, metrics, or roles.
- Internal links use React Router `<Link>`/`<NavLink>`, never plain `<a href="/...">`.
- Don't change `base` in `vite.config.ts`. The deploy workflow sets `BASE_PATH` automatically.
