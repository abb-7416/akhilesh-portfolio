# Kakarla Akhilesh — Portfolio

A cinematic, dark-themed portfolio for Kakarla Akhilesh, Data Analyst & AI/Data Science
Professional, built with Next.js App Router, TypeScript, Three.js, and GSAP.

## Stack

- **Next.js 16 (App Router)** + TypeScript
- **Three.js** — floating particle field in the hero (custom WebGL layer, no R3F)
- **GSAP** (+ ScrollTrigger) — entrance animation and scroll-reveal across every section
- **CSS Modules** — no Tailwind; design tokens centralized in `src/styles/tokens.css`
- **next/font/local** — fonts are self-hosted (see note below)

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

```bash
npm run build && npm run start   # production build
npm run lint                     # eslint
```

## Project structure

```
src/
  app/                  # App Router entry: layout, page, sitemap, robots
  components/
    Hero/               # Dual video layers, loading sweep, GSAP intro, media controls
    Navbar/             # Fixed nav + mobile drawer
    ParticleField/       # Three.js engine (class) + React mount wrapper
    About/ Skills/ Experience/ Projects/ Certifications/ Contact/ Footer/
    shared/             # Icon components shared across sections
  data/content.ts       # Single source of truth for all copy/content
  hooks/                # useReducedMotion, useScrollReveal (GSAP ScrollTrigger wrapper)
  lib/gsap.ts           # Centralized GSAP + plugin registration
  styles/               # tokens.css (design system) + globals.css (reset, signature element)
  fonts/                # Self-hosted .ttf files used by next/font/local
public/
  video/hero-talking.mp4   # Hero foreground/background video source
  projects/*.svg           # Generated cover art for each project card
  resume/*.pdf              # Downloadable resume (placeholder content)
```

## Design system

Tokens live in `src/styles/tokens.css`:

- **Colors**: void/graphite dark surfaces, warm orange (`--orange-warm`) and soft blue
  (`--blue-monitor`) as the two signal accents, off-white ink for text.
- **Type**: Archivo Black (display/hero name), Inter (body), JetBrains Mono (labels, data,
  eyebrows) — chosen so the "data" framing (mono for metrics/labels) pairs with a cinematic
  display face for the name treatment.
- **Signature element**: the "signal trace" — a glowing horizontal scan-line (`.signal-trace`
  in `globals.css`) used as the hero's loading sweep and as a section divider, tying the
  data-analyst identity (signal/waveform) to the cinematic film-scan-line aesthetic.

## Hero video behavior

The hero renders the uploaded talking-head video twice: a sharp foreground layer and a
heavily blurred, darkened background layer for depth. Both are `autoplay`, `loop`, `muted`,
`playsInline`. If the video fails to load or decode (slow network, unsupported codec, blocked
autoplay), a 3.5s failsafe timer and `onError` handler reveal the page anyway with a gradient
fallback — the hero never hangs indefinitely on "Loading signal."

## Three.js particle field

`ParticleField.class.ts` owns the entire Three.js lifecycle (scene, camera, renderer,
buffers, RAF loop, resize observer, mouse-parallax) independent of React; the `.tsx` wrapper
only handles mount/unmount and calls `.dispose()` on cleanup to release GPU resources. Particles
use a generated radial-gradient canvas texture with additive blending for a soft bokeh look
rather than hard squares.

## Note on fonts

`next/font/google` requires reaching `fonts.googleapis.com` at build time. If your environment
can't reach that host, the project already self-hosts Archivo Black, Inter, and JetBrains Mono
as `.ttf` files in `src/fonts/` via `next/font/local` — no build-time network access required.

## Content

All copy (profile info, about text, skills, experience, projects, certifications, nav links)
lives in `src/data/content.ts`. Update that file to change site content without touching
component code.
