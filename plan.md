# plan.md — jay.vectanix.com

The single live plan for this site. It replaces every earlier plan, audit and
prototype doc (`timelineplan.md`, `prompt.md`, `audit.md`, `backend-requests.md`,
`DESIGN.md`, `ANIMATIONS.md`, `PRODUCT.md` and the `Phase 3 - *.dc.html`
prototypes). Those live on in git history if ever needed:
`git log --diff-filter=D --name-only`.

Last updated: 2026-12-02.

Legend: ✅ done · 🔶 in progress / partly done · ⬜ todo · 🅿️ parked (decided not now)
Owner: **Code** = a change in this repo · **Jay** = something only Jay can do.

**No backend.** The site is static pages plus one built-in Next.js server action for the contact form. Items that would need backend work are parked (see "Parked").

---

## 1. What this site is for

- **Who:** Jay Dhakan, Forward Deployed AI Engineer (India, works worldwide). Positioning set 2026-12-02 (Jay): one title everywhere (tab, Google, share card, /about); "AI Lead" and "Team Lead" appear only as proof (bio, career timeline, case-study roles, the AI Lead engagement).
- **Buyer:** startup founders, CTOs and product leads, arriving from Upwork,
  LinkedIn and referrals. They scan in seconds and need two answers fast:
  *what does he build?* and *can I trust him with money?*
- **Goal:** qualified inquiries (form, booking, email, WhatsApp).
- **Positioning:** AI first (voice agents, LLM/RAG/document AI, applied ML) and
  leadership second. Scraping/data work is supporting experience, never the
  headline.

### Content rules (do not break)

- All copy lives in `data/content.ts`. Components hold no hard-coded copy.
- **Only real numbers.** Never invent metrics, testimonials, logos or clients.
  Figures Jay's own docs labelled "assumption", "illustrative", "modelled",
  "projection" or "target" stay off the site.
- **Client names allowed publicly:** BobiHealth, Call2Let, CinqCare, Kinetiq,
  Markerr. Every other client is described, never named (including their
  product names).
- **This repo is public.** No client credentials, internal URLs, IPs or
  confidential architecture detail in code or docs.
- Roles on case studies are only "AI Lead" or "Team Lead".

---

## 2. Done (this session, 2026-11-30 → 2026-12-01)

| ✅ | Change |
|---|---|
| ✅ | Repositioned everything as **AI Lead & Team Lead**: hero, stats, services, toolkit, SEO, timeline |
| ✅ | 14 real case studies (4 featured), from Jay's case-study docs; 3 invented projects removed |
| ✅ | **BobiHealth** case study (featured, first) |
| ✅ | Real testimonials: Mohit S. (CTO, BobiHealth), Luke Muscat (CEO, Call2Let). Fake ones removed |
| ✅ | Real photo on /about, and as the header/footer logo (replaced the "JD" badge) |
| ✅ | Contact: real email, WhatsApp (contact page, footer, CTA banner), LinkedIn, Upwork, domain `jay.vectanix.com` |
| ✅ | Price tiers replaced by engagement models: AI Build (fixed scope), AI Lead (monthly), Advisory (per session) |
| ✅ | Covers built from each project's real headline number (no fake screenshots) |
| ✅ | "Also built" list on /work; scraping projects (Kinetiq, Markerr) kept but demoted |
| ✅ | Duplicate flight "index" list hidden on desktop (kept for phones, screen readers, no-JS); flight runway shortened 25% |
| ✅ | "Let's Talk" fixed on /contact and in the mobile menu; in-page jumps clear the header |
| ✅ | Horizontal overflow fixed (toolkit spotlight); case-study results in a 2×2 grid |
| ✅ | Contact sender configurable via `CONTACT_FROM_EMAIL` |
| ✅ | **Architecture diagrams slot** per case study, hidden until filled (see §3) |
| ✅ | **Screenshots / demo video slot** per case study, hidden until filled (see §3) |
| ✅ | **"Trusted by" strip** under the hero (text names, no logos) |
| ✅ | Earlier work, still live: the Descent Arena home hero; "The Flight" timeline on /work and /about |
| 🔄 | **Frontend overhaul in progress** on branch `ui-overhaul` (not merged or deployed). Backlog and status: `next-session.md` §11/§12. Done: **B0** (own JD site icon + manifest, "20–30×" fix, bento figures sourced, focus/link/H1/hash/tracker fixes), **B1** (token block, `lib/tokens.ts` hex twins, codemod; browser check pending). Next: B2 primitives |

---

## 2a. Frontend overhaul (2026-12-02, branch `ui-overhaul`)

The full audit in `next-session.md` (B0–B11) is implemented on `ui-overhaul`, one commit per batch:

| ✅ | Change |
|---|---|
| ✅ | **B0** Own site icon (JD monogram: favicon, icon.svg, apple-icon, manifest) replaces the Vercel logo; "20–30×" fixed; bento figures sourced in content.ts; Send focus ring; underlined inline links; Flight hash no longer hijacks reloads; /work has an H1 on phones; scrambled H1s removed |
| ✅ | **B1** One token system (`bg-canvas`, line/fill tokens, motion tokens, type scale, z scale, `lib/tokens.ts` hex twins); real JetBrains Mono 600 |
| ✅ | **B2** Seven primitives (Button with loading, IconButton, ArrowLink, NavLink, Chip, CardLink, skip link) and one 2 px focus outline everywhere |
| ✅ | **B3** One card language, 10 font sizes with a 12 px floor, accent = current/selected, labels in DM Sans, section rhythm, 65ch measure |
| ✅ | **B4** One entrance (8 px / 400 ms, below the fold only); scramble, kinetic footer/contact, magnetic, marquee, counters, velocity, line/clip reveals deleted; hero H1 weight wave kept and fixed |
| ✅ | **B5** Home: hero with client names → 2×2 selected work → results → testimonials → what I build → process → booking-first CTA; approved copy |
| ✅ | **B6** Descent Arena renders only while the hero is active, Pause motion toggle, no glow behind the text |
| ✅ | **B7** Flight runway −37%, HUD fades before the list, one-row filter chips + "View as list", no boot overlay; /about has a static career timeline |
| ✅ | **B8** /services: what I build first, tiers without fake prices, "Book" only opens Calendly; /contact: safer honeypot, coded errors with mail/WhatsApp fallback, plan pre-fill keeps the budget empty, GDPR banner shown |
| ✅ | **B9** Case studies: outcome strip up top, filled next-project card, CTA at the end, per-project OG alt; notes publish guard |
| ✅ | **B10** All copy in content.ts, sentence case, en-dash ranges |
| ✅ | **B11** Verified: 20 routes × 375/768/1440/1920, reduced motion, keyboard; Lighthouse below (§7) |

Still waiting on Jay (Q8): tier prices/timelines, FAQ answers, Feasibility Sprint price, project screenshots and diagrams. After deploying: refresh LinkedIn Post Inspector and the Facebook Sharing Debugger so shared links pick up the new icon (WhatsApp caches previews).

## 3. How to add diagrams, screenshots and demo videos

Add a `media` block to the project in `data/content.ts` and drop the files in
`public/`. Each section appears only when it has something real: an image whose
file is missing is skipped, and an empty section disappears along with its
sidebar link.

```ts
{
  slug: "travel-agency-ai-platform",
  media: {
    diagrams: [
      { src: "/images/projects/travel/architecture.png", alt: "…", caption: "…", width: 1600, height: 1000 },
    ],
    screenshots: [
      { src: "/images/projects/travel/dashboard.png", alt: "…", width: 1600, height: 1000 },
    ],
    // a file in /public (.mp4/.webm) or a YouTube / Loom / Vimeo link
    video: { src: "https://www.loom.com/share/…", title: "60-second demo" },
  },
  // …rest of the project
}
```

- Diagrams render under **"Architecture"** (between "My Approach" and "What I Built").
- Screenshots and video render under **"See It in Action"** (after "What I Built").
- Blur or anonymise client data; keep files under ~500 KB (PNG/JPG/WebP).
- A `coverImage` file (`/images/projects/<slug>.png`) replaces the number cover
  automatically once it exists.

---

## 4. Roadmap

### P0: now (broken, harmful or blocking leads)

| | Item | Owner | Notes |
|---|---|---|---|
| ✅ | **Fix localhost in production links.** OG image/url, `robots.txt` and `sitemap.xml` on the live site point to `http://localhost:3000`, so shared links have no preview card | Code + Jay | 2026-12-01: localhost defaults removed from `Dockerfile`/`docker-compose.yml`; `lib/site.ts` uses `NEXT_PUBLIC_SITE_URL` only when non-empty, else `siteConfig.siteUrl`. Every page has its own canonical + `og:url` (`pageMetadata()`). Redeployed 2026-12-01 (host port and secrets in a git-ignored `.env` next to the compose file); live canonical/OG/robots/sitemap verified. **Jay:** re-check a share with LinkedIn Post Inspector |
| ✅ | **Contact form delivery (config only, no backend work).** Set `RESEND_API_KEY` (and later `CONTACT_FROM_EMAIL`) on the host, send a real test inquiry | Jay | 2026-12-01: live. `RESEND_API_KEY` + `CONTACT_FROM_EMAIL="Portfolio <contact@vectanix.com>"` in the server's git-ignored `.env`; `vectanix.com` verified in Resend; test inquiry received in Gmail. The form already sends through a built-in Next.js server action. Without the key it shows an error with your email instead (re-verified 2026-12-01; an empty `CONTACT_FROM_EMAIL` now falls back to the default sender). If you'd rather not use Resend at all, swap the form for booking + WhatsApp + email links |
| ✅ | **Booking (Calendly).** Link ready: `https://calendly.com/jaydhakan11/30min` ("Project Consultation", 30 min, Google Meet). Buttons say "Book a consultation" ("Book a free consultation" if Jay confirms it's free). Placement: hero primary button ("See My Work" becomes secondary), CTA banner on every page, /contact contact list, form success message. Method: Calendly **popup text** on buttons + **inline embed** on /contact only; no floating widget. Calendly's script loads only on first click / when the /contact calendar scrolls into view; if it fails, the link opens in a new tab; popup themed dark | Code | 2026-12-01: done. Label "Book a free consultation" (Jay confirmed free). `components/booking/*` + `lib/calendly.ts`; popup patched for keyboard (dialog role, focusable close, Escape, focus return); `/contact#book` inline calendar loads when it scrolls into view. Colour params apply (Calendly honours them on this account). Note: once the calendar loads, Calendly sets third-party cookies, so Lighthouse Best Practices on /contact drops to ~78 if the calendar is in view. Optional: rename the URL ending `30min` → `consultation` (then update `siteConfig.bookingUrl`) |
| ✅ | **/work mobile layout shift** (lab CLS 1.0, limit 0.1) | Code | 2026-12-01: cause was the 100dvh flight stage being server-rendered on phones and hidden only after hydration. A CSS media query (<680px) hides it before first paint. Lab CLS now 0.000 mobile, 0.005 desktop |
| ✅ | **Remove the custom cursor** (`cursor: none !important` hides the text cursor in the contact form) | Code | 2026-12-01: component, CSS and `data-cursor` hooks deleted |
| ✅ | **Keyboard focus on main buttons** (`Button` shows no focus ring; ghost variant shows nothing) | Code | 2026-12-01: `Button` no longer cancels the global ring; every variant shows the 2px accent outline at 4px offset |

### P1: next — trust and conversion

| | Item | Owner | Notes |
|---|---|---|---|
| ✅ | **Hero names the buyer** ("for startup founders and CTOs shipping voice agents and LLM features") | Code (Jay approves copy) | 2026-12-01: Jay picked "I help startup founders and CTOs ship voice agents, LLM and document-AI features, and applied ML, then lead the team that runs them in production." |
| 🔶 | **FAQ + "Working with me from India"**: overlap hours (US ET/PT, UK, AU), weekly written/Loom updates, reply time, NDA before the first call, IP transfer on payment, payment terms/currency, who does the work, data/PHI handling | Jay (answers) + Code | 2026-12-01: built on /services (`faq` in `data/content.ts`, `components/sections/Faq.tsx`), 8 questions drafted, answers empty so it stays hidden. **Jay:** fill in the answers |
| 🔶 | **Paid first step**: fixed-fee "AI Feasibility Sprint" (1–2 weeks, fee credited to the build) on /services | Jay (price) + Code | 2026-12-01: block built on /services (`feasibilitySprint`), hidden until `price` is set. **Jay:** price, and check the drafted copy |
| 🔶 | **Optional "from" price anchors** on the three engagement models | Jay decides | 2026-12-01: `fromPrice` per model in `pricing`; shows "From …" only when set |
| 🔶 | **Checkable testimonials**: client photo, full name, LinkedIn link (with permission); also show quotes on /services, /contact and the matching case study | Jay (asks clients) + Code | 2026-12-01: code done: optional `photo` + `linkedinUrl` per quote; quotes now on home, /services, /contact and the BobiHealth case study (`projectSlug`). **Jay:** photos/LinkedIn URLs with permission; ask Call2Let for an AI-focused line |
| 🔶 | **Privacy page** (form data, Resend as processor, retention, contact) and short engagement-terms page; business identity (what "Vectanix" is) | Jay (details) + Code | 2026-12-01: `/privacy` and `/terms` drafted (`privacyPolicy`, `termsOfUse` in `data/content.ts`), unpublished: 404, no footer link, not in sitemap. **Jay:** fill the `[JAY: …]` lines, then set `published: true` |
| ⬜ | **Domain email** (e.g. `jay@vectanix.com`) instead of Gmail | Jay | Then update `siteConfig.email` |
| ✅ | **Cookieless analytics** (Plausible, Umami or Cloudflare Web Analytics) with events: `contact_sent`, `booking_click`, `whatsapp_click`, `email_click`, case-study views. UTM-tag links from Upwork/LinkedIn | Code + Jay (UTMs) | 2026-12-01: self-hosted **Umami** (open source, cookieless, honours Do Not Track). Page views (case-study views = `/work/*` pages) plus `booking_click`, `whatsapp_click`, `email_click`, `contact_sent`, verified end to end. Cloudflare Web Analytics switched off and removed from the CSP. Privacy draft describes Umami. **Jay:** UTM-tag the Upwork/LinkedIn links |
| 🔶 | **Security headers** in `next.config.mjs` (CSP, HSTS, Referrer-Policy, Permissions-Policy, nosniff, frame-ancestors), `poweredByHeader: false`; Cloudflare "Always Use HTTPS" | Code + Jay (toggle) | 2026-12-01: code done in `next.config.mjs` (CSP, HSTS, Referrer-Policy, Permissions-Policy, nosniff, X-Frame-Options/frame-ancestors, no `X-Powered-By`); all routes, Calendly popup + inline, the form and video iframes verified with no violations. Live since 2026-12-01. Cloudflare's Web Analytics beacon is allowed in the CSP (Jay, 2026-12-01). **Jay:** Cloudflare "Always Use HTTPS" |

### P2: speed and polish (agreed)

| | Item | Owner | Notes |
|---|---|---|---|
| ✅ | **Cut effect-stacking**: drop the preloader, page-wipe transition and film grain; native scroll instead of Lenis. **Keep** the Descent Arena and The Flight as the two signature moments | Code | 2026-12-01: all four removed with their CSS and the `lenis` package. Anchors glide via CSS `scroll-behavior` (instant under reduced motion); `data-scroll-behavior` keeps route changes at the top. Flight camera glide back to the prototype's 6.5. Anchors, Flight wheel/arrow keys/deep links verified |
| ✅ | **Lighter JavaScript**: load three.js only where used; self-host or drop the jsDelivr devicons; consider `zod/mini` client-side | Code | 2026-12-01: three.js was already split per canvas (`next/dynamic`, `ssr:false`) and gated to desktop + motion + WebGL, so phones never load it; removed the unused `@react-three/drei`. Devicons self-hosted (`public/icons/devicon`, MIT), jsDelivr dropped from the CSP. Contact schema on `zod/mini` (+ tests). See §7 |
| ✅ | Small text (9–11px) and form-field borders up to WCAG AA contrast | Code | 2026-12-01: measured every 9–11px style: all ≥ 5.5:1 except the error-page reference (3.5:1, fixed). Field borders 1.2:1 → 3.1:1 via a new `--line-strong` token (WCAG 1.4.11). `text-base` (a colour utility here, not 16px) replaced by `text-[1rem]` everywhere |
| 🔶 | **Run Lighthouse** (desktop + mobile, every route, serial runs) before and after; get a PageSpeed API key for field data | Code + Jay (API key) | 2026-12-01: lab before/after in §7. Field data still needs a PageSpeed API key and real traffic |
| ⬜ | **Real-device test**: a mid-range Android phone and a mid-range laptop (Chrome + Safari). Check the Arena/Flight frame rate, the contact form, WhatsApp and booking links | Jay + Code | |
| ⬜ | Cloudflare HTML caching (TTFB ~0.6 s today) | Jay | |

### P3: show how you think (agreed — Claude drafts, Jay reviews)

| | Item | Owner | Notes |
|---|---|---|---|
| ✅ | `/notes` route: list + article pages from MDX or `data/notes.ts`, linked from the header and footer, each with its own OG image and `Article` JSON-LD | Code | 2026-12-01: typed `data/notes.ts` (no MDX dependency). Per-article canonical, OG article tags, metric share card (`lib/og-card.tsx`), `Article` + `BreadcrumbList` JSON-LD. Header/footer link, `/notes` and the sitemap entries appear only once a note is published. Lighthouse (temporarily published): mobile 96–97, A11y 100 |
| 🔶 | First 3 articles, drafted from the case studies (no confidential detail): (1) scoring 100% of sales calls with evidence-backed LLM grading, (2) why the payer-call agent never gives up its place in the hold queue, (3) gates, not averages: credit scoring for smallholder farms | Claude drafts → Jay approves | 2026-12-01: all three drafted in `data/notes.ts`, unpublished. **Jay:** read them with `npm run dev` → `/notes`, resolve the 5 `[JAY: …]` markers, then per note set `published: true` and `date`. Then 1–2 a month, cross-posted to LinkedIn |

### P4: discoverability

| | Item | Owner | Notes |
|---|---|---|---|
| ⬜ | Google Search Console: verify `jay.vectanix.com`, submit the fixed sitemap | Jay | The site looks unindexed. Do it after redeploying (so the live sitemap has the real domain). Steps in the 2026-12-01 Phase 5 summary |
| ✅ | Canonical tags; JSON-LD `Person`, `ProfessionalService`, `BreadcrumbList`; `Article` per case study. No self-review star markup | Code | 2026-12-01: canonicals since P0. `lib/structured-data.ts`: site-wide `WebSite` + `Person` + `ProfessionalService` graph, `BreadcrumbList` below home, `Article` per case study and note. Validated on all 19 routes (parses, required fields, images 200, no ratings) |
| ✅ | Per-case-study OG image showing the headline metric | Code | 2026-12-01: `app/work/[slug]/opengraph-image.tsx` via shared `lib/og-card.tsx`; no-number projects show their outcome line |
| ✅ | Sitemap `lastmod` from real dates, not build time | Code | 2026-12-01: from dates in the data (`contentDates`, project `datePublished`/`dateModified`, note and legal dates). **Bump the date when you change a page's copy** |

### Waiting on Jay (content)

| | Item | Notes |
|---|---|---|
| ⬜ | Architecture diagrams for case studies | Drop into §3 slots |
| ⬜ | Screenshots / 60–90 s demo videos | Drop into §3 slots |
| ✅ | Calendly booking link | `https://calendly.com/jaydhakan11/30min`. Free consultation (confirmed 2026-12-01) |
| ⬜ | More testimonials (LinkedIn recommendations, Upwork reviews) | Real quotes only |

### Parked (decided not now)

| | Item | Why parked |
|---|---|---|
| 🅿️ | BobiHealth outcome numbers | Jay: not for now |
| 🅿️ | Matching Upwork / LinkedIn / GitHub headlines to the site | Jay will rework Upwork separately. Research notes for later: Upwork shows "Python Developer… Scraping" at $20/hr (below Upwork's own $35–60/hr AI band); LinkedIn shows "AI Developer - Botpro Solutions" from Jan 2023 vs the site's 2021 / "5+ years"; GitHub has a joke bio and no site link |
| 🅿️ | Full "Hearth" redesign (light, warm theme; remove WebGL, GSAP, Lenis, The Flight; ~11–14 days) | Keep the current dark identity and signature moments; revisit after measuring the P0–P2 changes for 60–90 days |
| 🅿️ | "Available for work" toggle without redeploying | Low value; edit `siteConfig.isAvailable` |
| 🅿️ | Anything needing backend work: contact-form rate limiting, structured error codes, confirmation email to the sender, server-side lead storage | No backend for now (Jay, 2026-12-01). Everything else in this plan is front-end, static content or hosting config |

---

## 5. Design and motion essentials (kept from the retired docs)

- **Tokens:** colours, easings and durations live in `app/globals.css` (Tailwind 4
  `@theme`, OKLCH, dark-only). Change them there, not in components.
- **Motion:** GSAP + ScrollTrigger via `lib/gsap.ts`; shared primitives in
  `components/motion/*`. Every animation must respect `prefers-reduced-motion`.
- **Signature moments:** the **Descent Arena** (home hero, `components/hero/*`,
  three.js) and **The Flight** (/work and /about, `lib/flight/*` +
  `components/flight/*`, 2D canvas, unit tests in `lib/flight/path.test.ts`).
  Both are progressive enhancement: phones, reduced motion and no-JS get the
  static fallback / list view.
- **Gates for every change:** `npm run lint`, `npm test`, `npm run build` green;
  no horizontal overflow at 375 / 768 / 1440 px; Accessibility 100.

---

## 6. Booking (Calendly) — set up

- **Event:** "Project Consultation", 30 min, Google Meet, one-on-one.
- **Link:** `https://calendly.com/jaydhakan11/30min`
- **Hours:** 5:30 pm – 2:00 am IST daily (covers US ET mornings to mid-afternoon,
  UK afternoon/evening; US PT early mornings only). 60 days ahead, 4 hours' notice.
- **Description (on the booking page):** a 30-minute consultation about your
  project (AI or voice agent, LLM/document-AI feature, data pipeline, backend that
  needs to scale, or a team that needs a technical lead); leave with a clear next
  step; no sales pitch.
- **Invitee questions:** company and website; what are you building and where are
  you stuck; kind of help (AI/LLM build, data pipeline or backend, technical/team
  lead, advisory, not sure); rough budget (matches the contact form); how did you
  find me.
- **Recommended Calendly settings still to check:** 15-min buffer after calls, ~4
  calls/day limit, consider dropping Sunday, email reminders 24 h and 1 h before,
  same profile photo as the site, landing name "Jay Dhakan, Forward Deployed AI Engineer".
- **Analytics:** count `booking_click` once analytics lands (parked with the backend work).

---

## 7. Measurements

Local production build (`next start`), Lighthouse 12, serial runs, simulated
throttling, `--disable-full-page-screenshot`. P = Performance, A = Accessibility,
BP = Best Practices. JS = script transfer size.

**After P0 (2026-12-01)** — the "before" for P2.

| Route | Mobile P / A / BP / CLS / LCP / JS | Desktop P / A / BP / CLS / JS |
|---|---|---|
| `/` | 91 / 100 / 100 / 0.000 / 3.4 s / 302 KiB | 99 / 100 / 100 / 0.000 / 744 KiB |
| `/work` | 91 / 100 / 100 / 0.000 / 3.5 s / 307 KiB | 100 / 100 / 100 / 0.005 / 408 KiB |
| `/about` | 92 / 100 / 100 / 0.000 / 3.4 s / 303 KiB | 100 / 100 / 100 / 0.000 / 404 KiB |
| `/services` | 92 / 100 / 100 / 0.000 / 3.4 s / 375 KiB | 100 / 100 / 100 / 0.000 / 639 KiB |
| `/contact` | 93 / 100 / 100 / 0.000 / 3.2 s / 372 KiB | 100 / 100 / 78* / 0.000 / 2.3 MiB* |

\* The desktop run had the inline Calendly calendar loaded (third-party
cookies, Calendly's own JS). It now loads only once scrolled into view.

All 19 routes × 375 / 768 / 1440 px: no horizontal overflow, no console errors,
all 28 internal links 200, CLS < 0.02.

**P2 before → after (2026-12-01).** Same setup; "before" is the build after
P1, "after" is the final P2 build. JS = script transfer on that route.

| Route | Mobile P | Mobile LCP | Mobile JS | Desktop P | Desktop JS | CLS (mob / desk) |
|---|---|---|---|---|---|---|
| `/` | 88 → 91 | 3.5 → 3.4 s | 320 → 311 KiB | 99 → 99 | 769 → 705 KiB | 0 / 0 |
| `/work` | 96 → 93 | 2.8 → 3.2 s | 327 → 318 KiB | 100 → 100 | 432 → 369 KiB | 0 / 0.005 |
| `/about` | 91 → 92 | 3.5 → 3.4 s | 322 → 313 KiB | 100 → 100 | 427 → 364 KiB | 0 / 0 |
| `/services` | 88 → 94 | 3.6 → 3.1 s | 396 → 333 KiB | 100 → 100 | 664 → 601 KiB | 0 / 0 |
| `/contact` | 88 → 91* | 3.8 → 3.2–3.7 s | 392 → 329 KiB | 100 → 100 | 427 → 364 KiB | 0 / 0 |
| `/work/bobihealth-…` | 92 → 96 | 3.4 → 2.7 s | 327 → 318 KiB | 100 → 100 | 432 → 369 KiB | 0 / 0 |

\* /contact mobile over four runs: 89, 90, 92, 93 (median 91). Mobile lab
runs vary by ±3 points run to run; single-run deltas of that size are noise.

- Accessibility 100 and Best Practices 100 on every route, both form factors.
- Main-thread work on /contact mobile: 1.7 s → 1.3 s; JS boot-up 740 → 480 ms.
- Third-party requests on first load: 1 → 0 (the devicons; Calendly loads only on use).
- Desktop home still carries three.js for the Descent Arena (705 KiB JS);
  phones never download it.
- Found and fixed during P2: the `loading.tsx` skeletons made static pages
  paint a skeleton before the real content (late LCP, footer shift on /contact).

**After the frontend overhaul (2026-12-02, `ui-overhaul`).** Lighthouse 13.4, local `next start`, serial runs, `--disable-full-page-screenshot`. JS = script transfer on that route.

| Route | Mobile P / A / BP / CLS / LCP / JS | Desktop P / A / BP / CLS / JS |
|---|---|---|
| `/` | 94 / 100 / 100 / 0.000 / 3.1 s / 264 KiB | 100* / 100 / 100 / 0.000 / 649 KiB |
| `/work` | 93 / 100 / 100 / 0.000 / 3.2 s / 268 KiB | 100 / 100 / 100 / 0.005 / 310 KiB |
| `/about` | 94 / 100 / 100 / 0.000 / 3.1 s / 292 KiB | 100 / 100 / 100 / 0.000 / 344 KiB |
| `/services` | 94 / 100 / 100 / 0.000 / 3.2 s / 285 KiB | 100 / 100 / 100 / 0.000 / 543 KiB |
| `/contact` | 93 / 100 / 100 / 0.000 / 3.2 s / 280 KiB | 100 / 100 / 100 / 0.000 / 306 KiB |
| `/work/bobihealth-…` | 94 / 100 / 100 / 0.000 / 3.1 s / 268 KiB | 100 / 100 / 100 / 0.000 / 310 KiB |
| `/work/travel-agency-…` | 95 / 100 / 100 / 0.000 / 3.0 s / 268 KiB | 100 / 100 / 100 / 0.000 / 310 KiB |

\* Home desktop: the first (cold-cache) run scored 81 (one 484 ms hydration task); two repeat runs scored 100 (TBT 24–29 ms). Mobile JS is ~45 KiB lighter than after P2 on every route; home is 6,173 px tall at 1440 (was 10,229) and /work 8,158 px (was 12,076). All 20 routes × 375/768/1440/1920: no horizontal overflow, no console errors, CLS < 0.02, no visible text under 12 px. Reduced-motion pass and keyboard pass (one 2 px outline on every stop, card links outline the whole card) clean.

