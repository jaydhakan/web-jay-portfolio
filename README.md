# Jay Dhakan — Portfolio

A premium, motion-led portfolio for Jay Dhakan (Python & AI/ML engineer). Dark,
indigo-accented, editorial; the site is itself the engineering proof. **Accessibility
= 100 and CLS = 0 are hard gates.** Performance is measured, not capped (V3 "Go Loud"):
the desktop WebGL spectacle spends GPU freely while loading fast, and mobile stays
bold but functional (static posters for every heavy canvas).

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript** · **Tailwind CSS 4**
- **GSAP** (ScrollTrigger, SplitText, Flip, DrawSVG, ScrambleText, CustomEase) for all motion
- **Lenis** smooth scroll, driven off the GSAP ticker
- **three / @react-three/fiber** for the page-wide WebGL set-pieces — the `DescentArena`
  gradient-descent playground on home, `LatentField` elsewhere, plus the ARGMAX timeline
  canvas (governed: lazy + armed-after-paint, DPR-capped, FPS-guarded; static poster on
  mobile/RM/no-WebGL)
- `react-hook-form` + `zod` (contact form) · `resend` (email) · `lucide-react` (icons)

No `motion`/framer-motion — every animation is GSAP or CSS.

## Scripts

```bash
npm run dev     # dev server (http://localhost:3000)
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Run with Docker

This is a **server app** (server components, the contact server action, SSR/SSG,
image optimization) — it must run a Node server, not be served as static files.
The image uses Next's `standalone` output (`node server.js`), so it stays small
(~230MB) and ships without `node_modules`.

```bash
# build + run on http://localhost:3000
docker compose up --build

# with a working contact form (Resend):
RESEND_API_KEY=re_... CONTACT_FROM_EMAIL="Portfolio <contact@yourdomain>" \
  docker compose up --build

# or plain docker:
docker build -t jay-portfolio .
docker run -p 3000:3000 -e RESEND_API_KEY=re_... jay-portfolio
```

Canonical, OG, robots and sitemap URLs come from `siteConfig.siteUrl`
(`https://jay.vectanix.com`). `NEXT_PUBLIC_SITE_URL` is an optional **build arg**
that overrides it (only for a different domain; never set it to localhost for a
deploy). `RESEND_API_KEY` is a **runtime** env (the site runs without it — the
contact form just can't send mail).

## Structure

```
app/                 routes (App Router) + globals.css + opengraph-image + error/not-found
components/
  layout/            Header, Footer, SmoothScrollProvider, CustomCursor, FilmGrain,
                     OpeningChoreo, PageTransition, ScrollProgress, AnchorScroll
  motion/            reveal primitives: RevealText, FadeUp, Parallax, Pin, LineDraw,
                     Counter, ClipReveal, Spotlight, Teleprompter
  sections/ ui/ work/ contact/   page sections + UI atoms
data/content.ts      ALL copy (single source — no hardcoded strings in components)
lib/gsap.ts          single GSAP registration point (core eager, heavy plugins lazy)
```

## Docs

- **`plan.md`** — the single live plan: content rules, what's done, the prioritized
  roadmap, how to add case-study diagrams/screenshots/videos, and design/motion
  essentials. Older plans, audits and prototypes are in git history only.

## Conventions

- All visible copy lives in `data/content.ts`; no em dashes in copy (en dashes only in number ranges).
- Animate only `transform` / `opacity` / `clip-path` / `filter`; `prefers-reduced-motion`
  fully handled; mobile is a deliberately simplified experience.
- Closed z-index scale (see `app/globals.css`); nothing may create a blend-isolating context
  beneath the `mix-blend-difference` cursor.

## Owner to-dos

See the "Waiting on Jay" and P0 items in `plan.md` (booking link, Resend domain +
`RESEND_API_KEY` + `CONTACT_FROM_EMAIL`, diagrams/screenshots/videos).
