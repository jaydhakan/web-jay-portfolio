# prompt.md: hand-off prompt for a new session

Paste everything below the line into a new Claude Code chat opened in this repo
(`web-jay-portfolio`). It is written for a session that knows nothing about the
previous one.

---

You are taking over a frontend overhaul of Jay Dhakan's portfolio site
(`https://jay.vectanix.com`). A previous session audited the whole frontend and
wrote a complete, ordered fix plan. **Your job is to execute that plan from start
to finish**, batch by batch, verifying each batch, until every item that isn't
blocked on Jay is done.

## 0. Where things stand (2026-12-02)

- **All batches B0–B11 are DONE** on branch `ui-overhaul` (pushed, one commit per batch, not merged into `main`; merge only with Jay's OK). Per-batch notes: `next-session.md` §12; summary and Lighthouse numbers: `plan.md` §2a and §7.
- **Only Q8 is open, and it is Jay's content:** tier prices/timelines (`pricing[].fromPrice`, `timeline`), FAQ answers (`faq`), Feasibility Sprint price, project screenshots and diagrams (`plan.md` §3). The UI already shows each of these as soon as the field is filled. Never invent them.
- After Jay deploys: BR-05 (refresh LinkedIn Post Inspector + Facebook Sharing Debugger for the new icon).
- Browser checks without the pane: headless Chrome via the repo's `puppeteer-core` with `executablePath: "/usr/bin/google-chrome"` (Linux); Lighthouse from the npx cache works the same way.

## 1. Read these first, in this order

1. **`next-session.md`**: the plan. About 200 findings (IDs `G-`, `FL-`, `HM-`, `CS-`, `CV-`, `DS-`), each with file:line, the problem and the exact fix.
   - §4 rates every animation (keep / tune / cut).
   - §5 is a ready-to-paste token block.
   - §6 has the 7 button/link primitives.
   - §7 has the page structures.
   - §10 has Jay's decisions.
   - §11 is the batch order **B0 → B11**. Follow it.
2. **`plan.md`**: the master roadmap and the **content rules** (§1) and gates (§5). They override anything else.
3. **`README.md`**: stack, scripts, conventions.
4. If the `frontend-master` skill is available, load it and work in its **Mode C (execute plan)**. Its references (motion, visual craft, accessibility, anti-slop) give the exact values behind the plan.

The plan was written against commit `8a02afe`. Run `git log 8a02afe..HEAD --stat`. If a file a finding names has changed since, re-check that finding against the current code before editing. If it no longer matches, note it in the plan and move on. Don't improvise a different fix.

## 2. What the site is (context you need)

- **Owner and buyer:** Jay Dhakan, AI Lead & Team Lead (India, works worldwide). Buyers are startup founders, CTOs and product leads from Upwork, LinkedIn and referrals. They skim in seconds for two answers: *what does he build?* and *can I trust him with money?* The goal is qualified inquiries: the form, Calendly booking, email and WhatsApp.
- **Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 (OKLCH tokens in `app/globals.css`, dark-only), GSAP + ScrollTrigger (always import from `@/lib/gsap`), three.js / @react-three/fiber for the home hero canvas, react-hook-form + zod, Resend, lucide-react. There is no framer-motion and no Lenis.
- **Signature moments (keep them, but calm and shorten them):**
  - **Descent Arena:** the home hero WebGL canvas (`components/hero/*`).
  - **The Flight:** the /work timeline (`lib/flight/*`, `components/flight/*`, unit tests in `lib/flight/path.test.ts`).
- **Deploy:** Docker on Jay's server. **Never deploy.** That's Jay's job.

### Content rules (from `plan.md` §1; do not break)
- **All visible copy lives in `data/content.ts`.** Components hold no hard-coded copy. Several findings exist only to move strings there.
- **Only real numbers.** Never invent metrics, testimonials, logos or clients.
- Clients that may be named publicly: BobiHealth, Call2Let, CinqCare, Kinetiq, Markerr. Every other client is described, never named.
- **The repo is public.** No credentials, internal URLs, IPs or confidential architecture in code or docs.
- No em dashes in visible copy. En dashes are allowed only in number ranges.
- Roles on case studies are only "AI Lead" or "Team Lead".

## 3. Jay's decisions (already made; don't ask again)

| # | Decision |
|---|---|
| Q1 | /about: **replace the second Flight with a static vertical timeline** (year column, card, one scrubbed `LineDraw` progress line). |
| Q2 | Home featured work: **replace the pinned horizontal reel with a static 2×2 grid** of all 4 featured projects. |
| Q3 | **Delete** ScrambleHeading, ScrambleText, KineticHeadline (footer + /contact H1), MagneticButton, Marquee, Counter. **Keep the hero letter-weight headline (`HeroHeadlineKinetic`) and fix it** (HM-11…14). |
| Q4 | Bento figures "15M+/day", "99.9% uptime", "Live in production" and "deploys in minutes" are **real**. Move them into `data/content.ts` next to their source project. **Delete the decorative sparkline.** The home stat "30×" must become "20–30×" (HM-25). |
| Q5 | "Most Requested" badge on the AI Lead tier is **true; keep it**. Its CTA becomes "Discuss an AI lead role". |
| Q6 | Calendly: **show** its GDPR banner (remove `hide_gdpr_banner=1` in `lib/calendly.ts`). |
| Q7 | **All proposed copy rewrites and sentence case are approved** (HM-28/44/49/50/51, CV-19/21/38, G-08, DS-25). The hero H1 goes to sentence case without "Actually", built from the real nouns, e.g. "I build voice agents, document AI and ML that run in production". Show Jay the final hero line in your report. |
| Q9 | **Answered: JD monogram, shipped in B0.** (Original note: The site's favicon is Vercel's logo: `app/favicon.ico` is the create-next-app default, and there is no apple-touch-icon or manifest, so link previews in WhatsApp and iMessage show the Vercel triangle. Ask what mark to use. Default if Jay has no logo: a bold "JD" monogram (Syne 700, `--ink` on `--accent-solid`, rounded square). Then do BR-01…06 in `next-session.md` §3.0 (favicon.ico + icon.svg + apple-icon.png + manifest.ts, delete `vercel.json`). After the deploy, tell Jay to refresh LinkedIn Post Inspector and the Facebook Sharing Debugger, because WhatsApp caches previews.) |
| Q8 | **Still open, waiting on Jay:** tier prices or timelines, FAQ answers, Feasibility Sprint price, project screenshots and diagrams. **Skip CV-03, CV-04 and CS-06 content.** Do the code side only: show the model as a small label instead of in the price slot. Never fill these with made-up values. |

## 4. How to work

**Order:** B0 → B1 → B2 → B3 → B4 → B5 → B6 → B7 → B8 → B9 → B10 → B11, as in `next-session.md` §11.
- B6 (Descent Arena) has no dependencies and can be done whenever convenient.
- Respect each batch's "depends on" column.

**Git:**
- Decided (2026-12-01): branch `ui-overhaul` off `main`, **one commit per batch**, push after each batch, no merge without Jay's OK.
- Don't commit `.claude/`, `.env*` or build output.
- Commit messages follow the repo style (`feat(scope): …`, `fix(scope): …`, `refactor(scope): …`, `docs(plan): …`).
- Keep each batch around ~300 changed lines. If a batch is bigger, split it into B4a/B4b and so on.

**For every batch:**
1. Re-read the batch's finding IDs in `next-session.md`. Check them against the current code.
2. Make the changes, staying inside the batch. Don't reformat or "improve" untouched code.
3. Run the gates (all must pass):
   - `npm run lint`
   - `npm test` (includes the flight path tests; update the expected runway numbers only for FL-07, deliberately)
   - `npm run build`
4. Verify in the browser (§5 below): the batch's "Done when" column, plus no horizontal overflow at 375 / 768 / 1440, no console errors, and CLS < 0.02. Feel-check any changed motion at 25% speed and with reduced motion on.
5. Update `next-session.md`:
   - Add a **Status** column to the §11 table and mark the batch `DONE`, or `BLOCKED: reason`.
   - Strike or tag the finished finding IDs.
   - Note anything a finding didn't fully fix.
6. Commit (and push, if Jay agreed).

**When everything is done (B11):**
- Run Lighthouse on every route, mobile and desktop (serial runs, `--disable-full-page-screenshot`). Record the numbers in `plan.md` §7 and summarise the work in `plan.md` §2.
- Delete `next-session.md`, or leave only the Q8-blocked items in it.
- Report to Jay:
  - what changed
  - what was verified, and how
  - what is still blocked on Q8
  - the final hero headline line

## 5. Running and verifying (gotchas found last session)

- **Browser checks without the browser pane:** the last session used Playwright from a scratch folder (not a repo dependency): `npm i playwright` in a temp dir, `executablePath` pointed at the cached `~/Library/Caches/ms-playwright/chromium-1248/.../Google Chrome for Testing`, and a script that loads each route at 375/768/1440, scrolls the page, and reports `scrollWidth - innerWidth`, console errors, the h1 list and summed layout-shift. Rewrite it if the temp folder is gone; it's ~50 lines.
- **Production preview:**
  - `.claude/launch.json` has a `prod` config (`npm run start -- -p 3100`). It only serves the last build, so **run `npm run build` before starting it, every time.**
  - A stale or partial `.next` gives HTTP 500 "client reference manifest … does not exist". The fix is a fresh build, not a code change.
  - Next warns that `next start` doesn't support `output: standalone`. Ignore that warning locally.
- **The browser pane may be hidden.** Then timers and animation frames are throttled, so "content appears late" timings are inflated. Check `tabs_context`; ask Jay to show the pane before judging motion timing.
- **Tailwind gotcha:** `--color-base` takes over the `text-base` font-size utility today, which is why the code uses `text-[1rem]`. DS-15 renames the colour to `--color-canvas`. Do that codemod in B1, carefully, across `bg-base`, `from-base`, `to-base`, `ring-offset-base` and `text-[1rem]`.
- **Hex twins:** canvases, GSAP and `themeColor` use hex copies of the tokens, and they are stale (DS-21). B1 creates `lib/tokens.ts` and points every consumer at it.
- **Flight breakpoint:** `FLIGHT_MIN_WIDTH` 680 in `lib/flight/tiers.ts` is mirrored in a `globals.css` media query. Keep them in sync.
- **Tailwind 4's `hover:` variant already applies only on hover-capable devices.** Don't add `(hover:hover)` media queries.
- **Reduced motion is a hard requirement:** every animation must keep working, or turn itself off, under `prefers-reduced-motion`. Accessibility 100 and CLS 0 are hard gates (`plan.md` §5).
- Phones and reduced-motion users never load three.js. Keep it that way.

## 6. Pages and tools

- **Routes:** `/`, `/work`, `/work/[slug]` (14 case studies), `/about`, `/services`, `/contact`, `/notes` (all notes are unpublished, so it 404s), `/privacy` and `/terms` (unpublished), and the 404 page.
- **Useful check routes:**
  - Case studies: `/work/bobihealth-maternal-health-ai` (has a testimonial) and `/work/travel-agency-ai-platform` (has a full results grid).
  - `/work#station-3` (deep link), `/contact?plan=lead` (pre-fill).
- **Don't send real contact-form submissions.** Submitting the empty form to check validation is fine. Don't open Calendly bookings.

## 7. Definition of done

- Every finding in `next-session.md` is DONE, or marked BLOCKED with a reason (only the Q8 content items should be blocked).
- Gates pass, Lighthouse numbers are recorded, and Accessibility 100 and CLS < 0.02 hold on every route.
- `plan.md` is updated.
- Jay has a short report and knows exactly which Q8 content to send.
