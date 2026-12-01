# plan.md — jay.vectanix.com

The single live plan for this site. It replaces every earlier plan, audit and
prototype doc (`timelineplan.md`, `prompt.md`, `audit.md`, `backend-requests.md`,
`DESIGN.md`, `ANIMATIONS.md`, `PRODUCT.md` and the `Phase 3 - *.dc.html`
prototypes). Those live on in git history if ever needed:
`git log --diff-filter=D --name-only`.

Last updated: 2026-12-01.

Legend: ✅ done · 🔶 in progress / partly done · ⬜ todo · 🅿️ parked (decided not now)
Owner: **Code** = a change in this repo · **Jay** = something only Jay can do.

**No backend.** The site is static pages plus one built-in Next.js server action for the contact form. Items that would need backend work are parked (see "Parked").

---

## 1. What this site is for

- **Who:** Jay Dhakan, AI Lead & Team Lead (India, works worldwide).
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

---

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
| ⬜ | **Fix localhost in production links.** OG image/url, `robots.txt` and `sitemap.xml` on the live site point to `http://localhost:3000`, so shared links have no preview card | Code | Cause: `Dockerfile:25` and `docker-compose.yml:10,17` default `NEXT_PUBLIC_SITE_URL` to localhost, which overrides `siteConfig.siteUrl`. Fix the defaults, redeploy, re-check with LinkedIn Post Inspector |
| 🔶 | **Contact form delivery (config only, no backend work).** Set `RESEND_API_KEY` (and later `CONTACT_FROM_EMAIL`) on the host, send a real test inquiry | Jay | The form already sends through a built-in Next.js server action. Without the key it shows an error with your email instead. If you'd rather not use Resend at all, swap the form for booking + WhatsApp + email links |
| ⬜ | **Booking link.** Add a Calendly / Google Calendar link (see §6) to the hero, /services, /contact and the form's success message; make "Book a 20-min call" the hero's primary button | Jay (link) + Code | Currently the primary hero button is "See My Work" |
| ⬜ | **/work mobile layout shift** (lab CLS 1.0, limit 0.1) | Code | The flight index block shifts after hydration; reserve its space |
| ⬜ | **Remove the custom cursor** (`cursor: none !important` hides the text cursor in the contact form) | Code | |
| ⬜ | **Keyboard focus on main buttons** (`Button` shows no focus ring; ghost variant shows nothing) | Code | From the November audit; still open |

### P1: next — trust and conversion

| | Item | Owner | Notes |
|---|---|---|---|
| ⬜ | **Hero names the buyer** ("for startup founders and CTOs shipping voice agents and LLM features") | Code (Jay approves copy) | Every strong consultant site says who it's for |
| ⬜ | **FAQ + "Working with me from India"**: overlap hours (US ET/PT, UK, AU), weekly written/Loom updates, reply time, NDA before the first call, IP transfer on payment, payment terms/currency, who does the work, data/PHI handling | Jay (answers) + Code | Offshore buyers' main worries |
| ⬜ | **Paid first step**: fixed-fee "AI Feasibility Sprint" (1–2 weeks, fee credited to the build) on /services | Jay (price) + Code | Peer pattern: audit → build → retainer |
| ⬜ | **Optional "from" price anchors** on the three engagement models | Jay decides | Buyers rank transparent pricing #1; optional |
| ⬜ | **Checkable testimonials**: client photo, full name, LinkedIn link (with permission); also show quotes on /services, /contact and the matching case study | Jay (asks clients) + Code | Ask Call2Let for an AI-focused line too |
| ⬜ | **Privacy page** (form data, Resend as processor, retention, contact) and short engagement-terms page; business identity (what "Vectanix" is) | Jay (details) + Code | `/privacy` is 404 today |
| ⬜ | **Domain email** (e.g. `jay@vectanix.com`) instead of Gmail | Jay | Then update `siteConfig.email` |
| ⬜ | **Cookieless analytics** (Plausible, Umami or Cloudflare Web Analytics) with events: `contact_sent`, `booking_click`, `whatsapp_click`, `email_click`, case-study views. UTM-tag links from Upwork/LinkedIn | Code + Jay (UTMs) | No analytics exist today |
| ⬜ | **Security headers** in `next.config.mjs` (CSP, HSTS, Referrer-Policy, Permissions-Policy, nosniff, frame-ancestors), `poweredByHeader: false`; Cloudflare "Always Use HTTPS" | Code + Jay (toggle) | `vercel.json` headers do nothing on this Docker host |

### P2: speed and polish (agreed)

| | Item | Owner | Notes |
|---|---|---|---|
| ⬜ | **Cut effect-stacking**: drop the preloader, page-wipe transition and film grain; native scroll instead of Lenis. **Keep** the Descent Arena and The Flight as the two signature moments | Code | |
| ⬜ | **Lighter JavaScript**: load three.js only where used; self-host or drop the jsDelivr devicons; consider `zod/mini` client-side | Code | ~753 KiB JS on desktop home; 17 third-party icon requests |
| ⬜ | Small text (9–11px) and form-field borders up to WCAG AA contrast | Code | From the November audit |
| ⬜ | **Run Lighthouse** (desktop + mobile, every route, serial runs) before and after; get a PageSpeed API key for field data | Code | Gate: Performance ≥ 90 mobile, Accessibility 100, CLS < 0.1 |
| ⬜ | **Real-device test**: a mid-range Android phone and a mid-range laptop (Chrome + Safari). Check the Arena/Flight frame rate, the contact form, WhatsApp and booking links | Jay + Code | |
| ⬜ | Cloudflare HTML caching (TTFB ~0.6 s today) | Jay | |

### P3: show how you think (agreed — Claude drafts, Jay reviews)

| | Item | Owner | Notes |
|---|---|---|---|
| ⬜ | `/notes` route: list + article pages from MDX or `data/notes.ts`, linked from the header and footer, each with its own OG image and `Article` JSON-LD | Code | |
| ⬜ | First 3 articles, drafted from the case studies (no confidential detail): (1) scoring 100% of sales calls with evidence-backed LLM grading, (2) why the payer-call agent never gives up its place in the hold queue, (3) gates, not averages: credit scoring for smallholder farms | Claude drafts → Jay approves | Then 1–2 a month, cross-posted to LinkedIn |

### P4: discoverability

| | Item | Owner | Notes |
|---|---|---|---|
| ⬜ | Google Search Console: verify `jay.vectanix.com`, submit the fixed sitemap | Jay | The site looks unindexed |
| ⬜ | Canonical tags; JSON-LD `Person`, `ProfessionalService`, `BreadcrumbList`; `Article` per case study. No self-review star markup | Code | |
| ⬜ | Per-case-study OG image showing the headline metric | Code | |
| ⬜ | Sitemap `lastmod` from real dates, not build time | Code | |

### Waiting on Jay (content)

| | Item | Notes |
|---|---|---|
| ⬜ | Architecture diagrams for case studies | Drop into §3 slots |
| ⬜ | Screenshots / 60–90 s demo videos | Drop into §3 slots |
| ⬜ | Calendly or Google Calendar booking link | See §6 |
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

## 6. How to get a booking link

**Calendly (simplest):**
1. Sign up free at calendly.com with your Google account and connect your Google Calendar.
2. Create an event type: "20-min intro call", Google Meet location, 20 minutes.
3. Availability: set your hours in IST that overlap US/UK mornings (e.g. 6:30 pm–11:30 pm IST covers US ET 8 am–1 pm and UK afternoon). Calendly shows each visitor their own time zone.
4. Add 2–3 questions (company, what you're building, budget range).
5. Copy the event link (e.g. `https://calendly.com/<you>/intro-call`) and send it over.

**Google Calendar booking page (no extra account):**
1. In Google Calendar on the web: **Create → Appointment schedule**.
2. Title "20-min intro call", duration 20 min, set the same availability, add Google Meet.
3. Under "Booking form", add the same questions.
4. Save → **Share** → copy the booking page link and send it over.

Either works. Calendly has better reminders and routing; Google's is free with
no branding. Once the link is in `siteConfig`, it goes on the hero, /services,
/contact and the form's success message.
