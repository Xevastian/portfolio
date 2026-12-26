# Vex Ivan Sumang — Portfolio

A fast, accessible, and maintainable developer portfolio rebuilt from the ground up on
**Astro + TypeScript**, deployed to GitHub Pages.

Live: <https://xevastian.github.io/portfolio/>

---

## Why Astro?

The previous site was hand-written HTML/CSS/vanilla JS. It worked, but content and
presentation were tangled together across five scripts and eight stylesheets, which made
updates error-prone and hid the actual engineering signal behind presentation code.

This rebuild moves to **Astro** because:

- **Static-first, ships ~zero JavaScript.** The content is pre-rendered to plain HTML at
  build time, so pages load fast and remain fully readable with JS disabled. A single
  progressive-enhancement script powers the motion layer (below) and nothing else is
  required for the site to be complete.
- **TypeScript throughout.** Site data (projects, experience, achievements) lives in typed
  modules under `src/data/`, so the editor catches typos and missing fields at build time
  instead of in production.
- **Component architecture.** Reusable, scoped-styled components (`Header`, `Hero`,
  `ProjectCard`, …) replace the monolithic HTML, so the layout is easy to reason about and
  extend.
- **Zero-config GitHub Pages deployment.** The build emits a static `dist/` folder; a
  GitHub Actions workflow builds and publishes it automatically.
- **Great defaults for accessibility and SEO** (semantic output, static HTML, clean head).

The result is faster to load, easier to maintain, and easier for a reviewer to read.

---

## Tech stack

- [Astro](https://astro.build) (static output)
- TypeScript
- Inter + JetBrains Mono (self-hosted via Fontsource — no external font requests)
- [Vanta.js](https://www.vantajs.com) + [three.js](https://threejs.org) — the animated
  WebGL background (MIT-licensed, loaded from CDN on first visit)

---

## Background animation (Vanta)

The background is a **Vanta "net"** effect — a constellation of amber nodes that drift and
connect, reacting to the mouse/touch. It's configured in `src/components/Background.astro`.

- **Fallback** — a CSS aurora + starfield renders instantly and is used whenever Vanta
  can't run: no JavaScript, `prefers-reduced-motion`, or a CDN that's unreachable. When
  Vanta initializes, the CSS layer fades out automatically.
- **To change the effect** — edit the `effect` and `script` fields at the top of
  `Background.astro` to any matching pair from
  `https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/` (`net`, `dots`, `waves`, `globe`,
  `fog`, `rings`, `halo`, `cells`, `topology`, `trunk`, …). Effect-specific options live in
  the `options` object (the current values are for `net`).
- **Payload note** — three.js + Vanta add ~120 KB gzipped, loaded async from
  cdnjs/jsdelivr after the page renders, so it never blocks first paint and is cached on
  repeat visits. It is intentionally *not* bundled so the static HTML stays small and the
  effect degrades gracefully offline.

---

## Getting started

Requirements: Node.js **22+** (built and tested on Node 26) and npm.

```bash
npm install        # install dependencies
npm run dev        # start the dev server (http://localhost:4321)
npm run build      # production build -> dist/
npm run preview    # preview the production build locally
npm run check      # type-check the project (astro check)
```

---

## Project structure

```
.
├── astro.config.mjs          # site + base configuration
├── tsconfig.json
├── .github/workflows/
│   └── deploy.yml            # GitHub Actions -> GitHub Pages
├── public/
│   ├── favicon.svg
│   ├── resume.pdf            # ← drop your latest résumé here
│   └── .nojekyll             # keeps GitHub Pages from mangling the build
└── src/
    ├── layouts/Layout.astro  # HTML shell, <head>, fonts
    ├── components/           # Header, Footer, Hero, Section, ProjectCard, …
    ├── data/                 # ← all content lives here (typed)
    │   ├── site.ts           #   name, links, education
    │   ├── projects.ts       #   projects (problem/solution/contribution/outcome)
    │   ├── experience.ts
    │   ├── achievements.ts
    │   └── skills.ts         #   skills, certifications, interests
    ├── pages/index.astro     # the single page, assembled from components
    └── styles/global.css     # design tokens + shared styles
```

### Editing content

Nearly everything you'll want to change is plain typed data in `src/data/` — no markup
touching required:

- **Projects** — `src/data/projects.ts`. Each entry has `problem`, `solution`,
  `contribution`, `outcome`, `tech`, and `links`. Set `featured: true` to render it large,
  and `sourcePublic: true/false` to show the "source private" tag.
- **Identity & links** — `src/data/site.ts`.
- **Skills & certifications** — `src/data/skills.ts`.

---

## Deployment to GitHub Pages

The repo is configured for automatic deployment. On every push to `main`,
`.github/workflows/deploy.yml` runs `npm ci && npm run check && npm run build` and
publishes `dist/` via `actions/deploy-pages`.

To enable it once:

1. Push this repository to GitHub.
2. In the repo **Settings → Pages**, set **Source** to **GitHub Actions**.

That's it — no personal access token, no `gh-pages` branch.

> **Important:** `astro.config.mjs` sets `base: '/portfolio/'` because the site is served
> from a *project* subpath (`xevastian.github.io/portfolio/`). If you move to a custom
> domain or a user site, change `base` to `'/'` (and update `site` accordingly).

Manual deployment is also possible:

```bash
npm run build
# the contents of dist/ can be uploaded as a Pages artifact or pushed to gh-pages
```

---

## Could not verify — please confirm

The following were **not** verifiable from public sources, so I did not invent details.
Please review `src/data/projects.ts` and fill in or correct anything marked below:

- **Guide, DeTechs, MediCo, SpotMap** have **no public repository** — their descriptions
  come from your résumé/CV and the previous site, so I could not verify the specific stack,
  my exact role, or the outcome beyond what's written there. These cards carry a
  "source private" tag.
- **TapSitLog** has a public repository but it contains only a README (no source code).
- **SparkMap** — your specific contribution isn't stated in the repo; I wrote it as a
  generic "team contributor". Update `contribution` in `projects.ts` if you want it more
  precise.
- **Meta-Learning-NSGA** — you're listed as a thesis co-author (with Dorothy C. Salva and
  Jeff Lawrence C. Balbuena). I phrased your contribution as co-development of the
  framework; adjust if you own specific modules.
- **No CI or test suites** exist in any of the public repos. I deliberately did **not**
  claim testing/CI where there is none.
- **Headshot** — the previous site used a stylized avatar; this design is text-first and
  omits it. If you want a photo, drop `profile.jpg` into `public/` and add it in
  `src/components/Hero.astro`.
- **Images** — project screenshots were intentionally removed in favor of a motion-driven
  UI (see below). If you later want screenshots, drop them in `public/images/projects/`
  and reference them from `src/data/projects.ts` (the card layout can render them again).
- **Motion & interaction system** — a subtle, cohesive animation layer meant to read as
  polish, not distraction:
  - an animated **Vanta.js WebGL "net"** background — a drifting, mouse-reactive amber
    constellation (see "Background animation" below),
  - reveal-on-scroll with per-card stagger,
  - cursor-following card spotlight (desktop only),
  - animated count-up stats in the hero,
  - button shine / press / magnetic pull, animated nav underline, scroll progress bar,
    scroll-to-top button, and a header that condenses on scroll.
  Everything animates only `transform`/`opacity` (GPU-friendly) and is disabled entirely
  under `prefers-reduced-motion`; content stays visible if JS is unavailable.

Résumé file: the build ships `public/resume.pdf` (your previous `CV.pdf`, renamed). Replace
it with your current résumé whenever it changes.

---

## License

Site code is yours to use as you like. Project screenshots and résumé content are your own.
