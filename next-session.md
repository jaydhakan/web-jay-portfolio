# next-session.md: full UI / UX / motion audit and fix plan

**Stamp:** written 2026-12-01 against commit `8a02afe`. Before you start, run `git log 8a02afe..HEAD --stat`. If the files below have changed since, re-check each finding's line numbers first.
**Status:** executing on branch `ui-overhaul`, one commit per batch. Progress is in the §11 Status column; notes per batch are in §12.
**Relationship to `plan.md`:** `plan.md` stays the master roadmap. This file is the detailed frontend backlog. As batches land, tick them off here and record them in `plan.md` §2 / §7. Delete this file when it's empty.

---

## 0. How this was checked

| Method | Coverage |
|---|---|
| **Live in a browser** (production build, `npm start`) at 1440×900, 800×600 and 375×812 | Home, /work (the Flight + list), /about, /services, /contact (form errors, mobile menu, keyboard), a case study (desktop + phone), 404. Small-text contrast and font sizes measured with a script on home and /services. Focus order and tap-target sizes measured on home. |
| **Code read, every file** | `app/**`, `components/**`, `lib/**`, `app/globals.css`, `data/*`. Split into 4 parallel reviews: home + motion, case studies + notes, contact + services + booking, design system + every button. |
| **Scanner** | `frontend-master/scripts/scan.py` (168 candidate hits; each one confirmed or dropped by hand) |
| **Not done** | Real phone, Safari, Windows High Contrast, frame-rate profiling, Lighthouse re-run |

**Evidence tags:** `[live]` = seen in the browser. `[code]` = confirmed by reading the code. `[suspect]` = follows from the code but not measured.

**Caveat:** the browser pane was in the background during part of the live check, which slows timers and animation frames. Observations like "still invisible after 3 s" are therefore upper bounds. The code reviews independently confirm the root causes (HM-41, CV-12, CV-13, CS-08).

**Severity:** **P0** blocks a task or misstates a fact · **P1** clearly broken feel, real accessibility failure or real conversion leak · **P2** noticeably off · **P3** polish.

---

## 1. Verdicts (the short answers)

| Question | Verdict |
|---|---|
| **/work timeline (The Flight)** | **Keep the idea, fix a lot.** It's the most original thing on the site. But it's ~12 screens long, its text is 9–10.5 px, it has no visible "list view" exit, and it breaks the URL. On phones the page has **no H1** and a card's text overflows. Its HUD also sits on top of the next section. See §3.2: 19 items. |
| **/about timeline** | **Weakest use.** Same trick again for 5 items over ~4.6 screens. Recommendation: replace it with a static vertical timeline (Q1). |
| **Hero** | **Strong base, too many layers.** Keep the Descent Arena, but it renders at full frame rate for the whole visit, sweeps light behind the copy, and swings the camera with the cursor (HM-01…09). The letter-weight H1 effect is buggy and moves the LCP headline after it paints. Jay chose to **keep it and fix it** (Q3, HM-11…14). The headline breaks into 4 lines on large screens. |
| **Other animations** | About 50 distinct animations on home alone (§4). **Cut ~30, tune ~15, keep ~8.** Target: one entrance style (fade + 8 px rise, 400 ms), no infinite loops beside text, no motion on high-frequency chrome. |
| **Buttons and links** | 33 different clickable styles. They reduce to **7 primitives** (§6). One real failure: the contact form's **Send button has no keyboard focus**. Inline links are distinguished by colour alone (1.5:1). |
| **Colour** | Tokens exist but drift: 12 one-off hairline values, 4 colours for "a result number", 4 accent hues acting as UI colours. The rail colour variable is undefined. The hex table is stale. One clean token block is in §5. |
| **Type** | 24 arbitrary font sizes, 20 labels below 12 px, faux-bold mono (weight 600 is never loaded), and most home body copy at 14 px. An 11-step scale is in §5. |
| **Content truth** | **One P0:** home says "30× cheaper" while the case study says "20–30×". The bento's "99.9% uptime", "Live in production" and "deploys in minutes" are real (Q4) but hard-coded in the component, so they move into `data/content.ts`. The decorative sparkline goes. |
| **Apple feel** | The gap is mostly **deletion and consistency**, not new work. One grammar, quiet chrome, hover in 150 ms, nothing that loops beside text, nothing a skimmer has to wait for. |

---

## 2. The top 20: do these first

| # | ID | Sev | What | Where |
|---|---|---|---|---|
| 0 | BR-01 | P0 | **The site's icon is Vercel's logo.** The browser tab, bookmarks, Google results and WhatsApp/iMessage link previews all show the black-circle Vercel triangle | `app/favicon.ico` (create-next-app default) |
| 1 | HM-25 | P0 | "30× cheaper" contradicts the sourced "20–30×" | `data/content.ts:262` |
| 2 | HM-34 | P1 | "99.9% uptime", "Live in production", "deploys in minutes" are real (Q4) but hard-coded in the component; the sparkline is decorative | `BentoCapabilities.tsx:245-298` → move to `data/content.ts`, delete the sparkline |
| 3 | DS-01 / CV-01 | P1 | The contact form's Send button has no focus indicator (WCAG 2.4.7) | `ContactForm.tsx:304` |
| 4 | FL-01 | P1 | /about and /work write `#station-1` on load; a reload or shared link skips the H1 and bio | `FlightStage.tsx:118-123` |
| 5 | FL-03 | P1 | /work has **no H1 on phones** (the only H1 is inside the hidden stage) | `work/page.tsx`, `FlightStage.tsx:170` |
| 6 | FL-04 | P1 | BobiHealth outcome text overflows its card on phones | `FlightFallback.tsx:71` |
| 7 | G-01 | P1 | Page H1s on /about and /services show scrambled glyphs at load | `ScrambleHeading` |
| 8 | G-02 | P1 | Hero H1 breaks into 4 lines at ≥1280 px (2 at 800 px) | `Hero.tsx:23,35` |
| 9 | DS-02 | P1 | Inline links differ by colour only (1.5:1, WCAG 1.4.1) | CTABanner, 404, error, form success |
| 10 | HM-01 | P1 | Hero canvas renders at full rate for the whole visit with no pause (WCAG 2.2.2) | `DescentArenaCanvas.tsx:771` |
| 11 | HM-23 | P1 | Infinite marquee with no pause; duplicates the bento; skews ±7° with scroll | `Marquee.tsx` |
| 12 | HM-29 | P1 | Tab focus reaches off-screen case-study links inside the pinned reel | `WorkReel.tsx:52-98` |
| 13 | FL-07 | P1 | The Flight is 10,620 px (≈12 screens) for 14 projects | engine runway |
| 14 | CV-03 | P1 | /services tiers have no price, timeline or duration; the price slot says "Monthly" | `services/page.tsx:119` |
| 15 | CV-02 | P1 | "Book a Session" goes to a form, not a calendar | `content.ts:1158` |
| 16 | CS-00 | P1 | Case-study section tracker never reaches "The Results" | `CaseStudySidebar.tsx` |
| 17 | CV-04 | P1 | FAQ (8 questions) and Feasibility Sprint stay hidden because answers and price are empty | Jay content |
| 18 | HM-41 | P1 | Bento cards stay invisible for over 1 s after arrival (clip wipe with a slow-start ease) | `ClipReveal.tsx:40-50` |
| 19 | DS-05 | P2 | Rail tick colour uses an undefined `var(--muted)` | `engine.ts:1211` |
| 20 | DS-06 | P2 | Mono semibold/bold is faux-bold (only 400/500 loaded) | `layout.tsx:35` |

---

## 3. Findings by area

### 3.0 Brand icons and share previews (added 2026-12-01, reported by Jay)

**What Jay sees:** a Vercel logo as the site icon in the browser tab, and again when the link is shared in a message.

**Root cause (confirmed):**
- `app/favicon.ico` is the untouched create-next-app default: the Vercel triangle in a black circle. It has been there since the first commit (`adf9e66`).
- The live site serves exactly that file (same md5 `c30c7d42…`).
- There is no `app/icon.*`, no `app/apple-icon.*` (`/apple-touch-icon.png` → 404) and no web manifest. Messaging apps (WhatsApp, iMessage, Telegram, Slack) and Google show the favicon / apple-touch icon as the site's logo next to the preview.
- The big preview image itself (`app/opengraph-image.tsx` via `lib/og-card.tsx`) is already custom.

| ID | Sev | Where | Finding | Fix |
|---|---|---|---|---|
| ~~BR-01~~ | **P0** | `app/favicon.ico` `[live]` | The favicon is Vercel's logo, on every tab, bookmark, search result and link preview. | Replace it with Jay's own mark (Q9). Use Next.js file conventions: `app/icon.svg` (scalable, modern browsers) plus a new `app/favicon.ico` (16 + 32 + 48 px, for old browsers and crawlers) generated from the same artwork. Delete the old file. The mark must read at 16 px: a bold "JD" monogram (Syne 700) in `--ink` on `--accent-solid`, or the reverse on `--base`, with a ~20% rounded square. |
| ~~BR-02~~ | P1 | missing `app/apple-icon.png` `[live]` | iOS home screen, iMessage and many link-preview crawlers look for `apple-touch-icon` (180×180) and currently get a 404. | `app/apple-icon.png` 180×180, the same mark, solid background (iOS adds its own rounding; no transparency). |
| ~~BR-03~~ | P2 | missing `app/manifest.ts` | No web manifest, so Android/Chrome "Add to home screen" and some crawlers have no icons. | `app/manifest.ts`: name "Jay Dhakan, AI Lead & Team Lead", short_name "Jay Dhakan", `background_color`/`theme_color` = the corrected `--base` hex (DS-21), icons 192 + 512 PNG (`purpose: "any"`) + a 512 maskable with ~20% safe padding. |
| ~~BR-04~~ | P2 | `app/layout.tsx:64` | `themeColor: "#0b0b11"` uses the stale hex twin (DS-21); the real `--base` is `#090a0f`. Mobile browser chrome is slightly off. | Import from `lib/tokens.ts` (DS-21). |
| ~~BR-05~~ | P2 | share previews | Messaging apps cache previews per URL for days or weeks. After deploying, previews already shared won't change on their own. | After the deploy, Jay refreshes the caches: LinkedIn Post Inspector (`linkedin.com/post-inspector`) and Facebook Sharing Debugger "Scrape Again" (WhatsApp uses Meta's cache). New shares pick up the new icon; for a quick test, share `https://jay.vectanix.com/?v=2`. |
| ~~BR-06~~ | P3 | `vercel.json` | Leftover from Vercel hosting. The site now runs in Docker and these headers already come from `next.config.mjs`. Harmless, but it's dead config that keeps Vercel in the repo. | Delete `vercel.json` after confirming `next.config.mjs` sets the same three headers (it sets a stricter set). |

**Verify BR-01…03:**
- `curl -s https://localhost…/ | grep -E 'rel="(icon|apple-touch-icon|manifest)"'` shows all three.
- `/favicon.ico`, `/icon.svg`, `/apple-icon.png` and `/manifest.webmanifest` all return 200.
- The icon is legible at 16 px in a real browser tab (dark and light browser themes).
- After the deploy: the live favicon md5 differs from `c30c7d42…`, and a fresh WhatsApp share shows the new icon.

### 3.1 Global and cross-page `[live]` unless marked

| ID | Sev | Where | Finding | Fix |
|---|---|---|---|---|
| ~~G-01~~ | P1 | `app/about/page.tsx:53`, `app/services/page.tsx:69-73`, `components/motion/ScrambleHeading.tsx` | The page **H1** shows `-_+[O+ <<[/]>>…` glyph noise for 1+ s. It's a "hacker" costume on the page's most important text. | Plain `<h1>` with the same classes. Delete `ScrambleHeading.tsx`. |
| G-02 | P1 | `components/sections/Hero.tsx:23,35` | H1 written as 2 lines renders as 4 at 1440 px because `max-w-2xl` (672 px) is too narrow for 78 px Syne. The proof labels wrap to 3 lines. | Move `max-w-2xl` off the wrapper onto the sub, CTA and proof blocks. H1 `max-w-[17ch] text-(--text-display)`. Remove the unused `overflow-hidden pb-[0.12em]` line masks (:39, :42). Verify 2 lines at 1280/1440/1920. |
| G-03 | P1 | All `RevealText`, `FadeUp`, `ClipReveal` users | Content isn't readable until a long GSAP reveal finishes. Above-the-fold items paint, vanish on hydration, then fade back (CV-13). | §4 motion grammar: one `FadeUp` (opacity + 8 px, 400 ms, `power3.out`, start `top 90%`). Above the fold: CSS `.anim-rise` or nothing. |
| G-04 | P2 | Home | 14 distinct font sizes on one page; 75 of 156 text nodes are **14 px**. Body copy on a marketing page should be 16–17 px. | §5 type scale: body `text-base`/`text-lg`; `text-sm` only for meta. |
| G-05 | P2 | Footer email/WhatsApp (18 px tall), bento tile links (22 px), contact list rows (~36 px), filter pills (~33 px), header nav (~36 px) | Targets under 24 px (WCAG 2.5.8) and under 44 px on touch. | `min-h-11` on touch (`pointer-coarse:`); footer links `py-3 -my-3`. |
| G-06 | P2 | `components/layout/Header.tsx:232,244-276` | The mobile menu overlay is 95% opaque with a 24 px blur, so page text ghosts through during a slow staggered entrance. It has no exit animation; it just vanishes. | Solid `bg-canvas`. Links appear together (or a 30 ms stagger, 200 ms). Exit: 150 ms opacity fade. (Its dialog, focus, Escape and focus return are already correct; keep them.) |
| G-07 | P2 | Every page | **Header auto-hides on scroll down.** On phones the menu button leaves the screen. Fine on desktop; on phones it costs reach. | Keep it, but on phones show the header again on any upward scroll of ≥8 px (check the current threshold). |
| G-08 | P3 | /services H1 | "How **We** Can Work Together". The rest of the site is first person ("I"). | "How we can work together" → "How I can help" (Jay approves). |
| G-09 | P2 | Header nav dot (`Header.tsx:202`) | The active dot slides over 500 ms with a glow and lags after navigation. | 200 ms `--ease-out-strong`; no glow. |
| G-10 | P3 | Casing | Title Case buttons ("See My Work", "Send Message", "View All Work") mixed with sentence case ("Book a free consultation", "See my work" on the 404). | Sentence case everywhere (DS-25). |

### 3.2 The Flight (/work, /about)

| ID | Sev | Where | Finding | Fix |
|---|---|---|---|---|
| ~~FL-01~~ | P1 | `FlightStage.tsx:118-123` `[live]` | `onStation` writes `#station-1` as soon as the page loads, so reloading /about lands mid-flight, past the H1, photo and bio. While you read "Also built" the hash stays `#station-13`. | Only `replaceState` when the flight is in view and progress is past the intro window. Clear the hash (`replaceState(null,"",pathname+search)`) above or below the flight. Keep the mount-only deep link (:86). |
| FL-02 | P1 | `FlightHUD.tsx`, `FlightStage.tsx` sticky stage `[live]` | After the last station, the HUD ("13 / 14 SOCIAL VIDEO DATA PLATFORM") and progress bar sit **on top of the "Also built" heading** on desktop. | Fade the HUD out over the last 5% of progress (the engine already has fp), or end the sticky stage before the list. |
| ~~FL-03~~ | P1 | `app/work/page.tsx:24-31` `[live]` | On phones the stage is `display:none`, so the page's only H1 ("14 systems, shipped…") is gone. The visible heading is an H2. Screen readers get no H1. | Make the `FlightFallback` heading the H1 on /work and turn the flight intro into a `<p role="presentation">` styled heading. Or keep the H1 in `.flight-index` and hide it visually on desktop with `sr-only`. |
| ~~FL-04~~ | P1 | `FlightFallback.tsx:71` `[live]` | `whitespace-nowrap` metric: "AI companion across chat and voice" runs past the card edge at 375 px. | Drop `whitespace-nowrap`; `basis-full sm:basis-auto` for text metrics. |
| FL-05 | P2 | `FlightFallback.tsx:70-74` `[live]` | The list shows bare metrics ("25", "100%", "30 min") with **no label**. "25" means nothing. | Render `metricLabel` under the metric (`text-xs text-ink-dim`). |
| FL-06 | P3 | `/work` phone `[live]` | The category filter exists only inside the hidden flight, so phones can't filter. | Render the same `FilterChip` row above the list on phones. |
| FL-07 | P1 | engine runway (`lib/flight/engine.ts` + `path.ts`) `[live]` | /work runway **10,620 px** for 14 items; /about **4,140 px** for 5. Founders skim, so later projects go unseen. | Cut per-station spacing 35–40%; cap runway at `n × 55vh`. Re-run `npm test`. |
| FL-08 | P2 | `FlightStage.tsx:133-138` | The only shortcut to the list is a focus-only skip link, invisible to mouse users. | A visible "View as list" `Button variant=ghost size=sm` next to the filter (copy in content.ts). |
| FL-09 | P2 | `HoloCard.tsx:62,65,71,101,128,131`; `FlightHUD.tsx:35`; `FlightStage.tsx:177,238`; `FlightRail.tsx:36` | Card tags, meta, HUD, hint and rail labels at **9–10.5 px** mono uppercase with 0.2–0.3 em tracking, on perspective-tilted, blurred cards. | Floor 12 px (`text-label`, 0.1 em). The hint line goes to 13 px sentence case. |
| FL-10 | P2 | `FlightStage.tsx:227-241` | Boot overlay ("JD◆", sweep bar, "PREPARING FLIGHT PATH"): loading theatre for a canvas that builds in under 100 ms. | Delete it; the canvas fades in at 200 ms over the nebula. |
| FL-11 | P3 | `FlightStage.tsx:173` | Gradient headline text ("Fly through them."), the only one on the site and a template tell. | Solid `text-ink-dim` or `text-accent`. |
| FL-12 | P2 | `FlightStage.tsx:195-220` `[live]` | Filter pills wrap to 2 rows at 1440 px ("Data Infrastructure" alone), sit over the card zone, are about 33 px tall, use 11 px mono, and the selected state is **cyan** while every other "current" is indigo. | One row. `FilterChip` (§6): `min-h-11 text-sm`, selected = `accent-subtle / accent-edge / text-accent`. Move it into the intro or next to the HUD. |
| ~~FL-13~~ | P2 | `engine.ts:1211`; `globals.css:79-81` | `var(--muted)` doesn't exist (only `--color-muted`), so idle rail ticks inherit `ink`. If fixed as written, `muted` would be 2.14:1, below 3:1 for a control. | Define `--ink-decor`; idle ticks `--ink-dim` at ≥0.5 opacity (≥3:1). |
| FL-14 | P2 | `FlightRail.tsx:38` | Rail numerals are opacity 0 until active, so the rail is unlabelled ticks; `title` is the only hint. | Show the numeral on hover/focus as well as when active. |
| FL-15 | P2 | `FlightHUD.tsx:30` + `ScrollProgress.tsx` | Two progress bars at once on /work (global top bar + HUD), each with a different fill. | Hide `ScrollProgress` on Flight pages; HUD fill `bg-accent`. |
| FL-16 | P2 | `HoloCard.tsx:57,96,124`; `engine.ts:1239-1245` | Coloured zero-offset glows on every card (0 0 60px), plus a 90 px cyan flash on ignite. | `--shadow-float` on all cards; glow (≤24 px, 25%) on the active card only; ignite flash ≤40 px. |
| FL-17 | P3 | `[live, suspect]` | Mid-glide, the next active card sat in the top-right corner, half clipped and with no body text, while a non-active card read fine in the centre. | Feel-check at 25% speed; ignite should start once the card is ≥80% on-screen. |
| FL-18 | P2 | `FlightStage.tsx:137,178,239`; `HoloCard.tsx:81` | Hard-coded copy, plus an **em dash** in "Skip the flight — jump to the list". | Move to `data/content.ts`; no em dash. |
| FL-19 | Q1 | /about | Second Flight for 5 items. | Static vertical timeline: year column + card + one scrubbed `LineDraw` progress line. Or keep it with the runway halved. |

### 3.3 Home: sections, hero canvas and copy (`[code]` unless marked)

| ID | Sev | Where | Finding | Fix |
|---|---|---|---|---|
| HM-01 | P1 | `DescentArenaCanvas.tsx:771`, `DescentArena.tsx:22-25`, `lib/webgl-governance.ts:20-37` | `frameloop="always"`. Its in-view gate watches a `fixed inset-0` wrapper, so it's always "in view" and renders at display rate (120 fps on ProMotion) through to the footer. Below the fold it's only dimmed. No pause control (WCAG 2.2.2). | `frameloop="demand"` with a 60 Hz `invalidate()` loop while in the hero; one final frame then stop at `eased.scroll>0.98`; resume above 1.25 × innerHeight. Add a "Pause motion" toggle (12 px, `aria-pressed`) at the bottom-right of the hero. |
| HM-02 | P2 | `:759,768,777-786` | DPR up to 2, full-res mipmap Bloom, `powerPreference:"high-performance"` (wakes the discrete GPU). | `dpr:[1,1.5]`; `Bloom resolutionScale={0.5} intensity={0.5}`; `powerPreference:"default"`. |
| HM-03 | P2 | `:171-231, 538-541` | Only the terrain shader guards the text column, so bright trails and probe heads cross behind the H1. A click over the text spawns probes there. | Pass `vNdcX`; alpha `*= smoothstep(0.05,0.45,vNdcX)` in the trail/head shaders; `onClick` returns if `clientX < innerWidth*0.5`. |
| HM-04 | P2 | `:495-506` | Click-to-spawn: no affordance, and it fires after text selection or a double-click. | **Cut.** (If kept: selection/`detail>1` guard, right-half only, and a one-time hint.) |
| HM-05 | P2 | `:719-726` | Cursor parallax swings the camera ±2.0 / ±1.2 world units on every move toward a CTA. | ±0.6 / ±0.35, only while `raw<0.3`. |
| HM-06 | P2 | `:583` | Scroll easing time constant ~330 ms makes the camera drift after scroll stops. | `1-Math.exp(-8*dt)`. |
| HM-07 | P3 | `:563,610` | `uTime` from `clock.elapsedTime`, so the hills jump after the tab is hidden. | `simTime += dt` (dt already clamped). |
| HM-08 | P3 | `DescentArena.tsx:33` | The canvas fades in with a 16 px rise: the whole background slides. | Opacity only, 600 ms `--ease-out-strong`. |
| HM-09 | P2 | `:153-162` | A light band sweeps the screen every 20 s behind the copy. | Cut (`live = 1.0`, drop `crest`). |
| HM-10 | – | see G-02 | Exact H1 fix. | – |
| HM-11 | P2 | `HeroHeadlineKinetic.tsx:130` | `pointerout` on window bubbles from every element and resets the wave mid-gesture, so it stutters. | **Kept per Q3, so fix it:** listen for `pointerleave` on `document.documentElement` instead. |
| HM-12 | P2 | `:65-77,129` | Every pointermove anywhere (even at the footer) rewrites `font-variation-settings` on about 35 spans. | Gate with an IntersectionObserver on the H1 (attach the listener only while it's in view) and skip moves where `abs(clientY − h1 centerY) > 200`. |
| HM-13 | P3 | `:94` | `line.textContent=""` on React-owned markup. | Render the letter spans server-side in `Hero.tsx` (same markup, no client split), so React owns them. |
| HM-14 | P2 | `:112-127` | After fonts load, the LCP H1 flashes to weight 830 and settles over about 1 s. | Shorten the settle to ≤400 ms total (stagger 8 ms, 830 → 700), or drop it and keep only the cursor wave. Also re-pin on a `ResizeObserver` on the H1 (the M6 one-off glitch). |
| HM-15 | P2 | `Hero.tsx:25-28`, `Bento:248`, `Header:280` | Availability dot pulses forever beside the H1. | Static dot (or `animation-iteration-count:1`). |
| HM-16 | P2 | `Hero.tsx:26,50,57,86`; `globals.css:339-341` | Hero entrance 0.8 s with delays up to 0.7 s; the proof strip settles around 1.5 s. | `rise-in` 8 px, 500 ms `--ease-out-strong`, delays 0 / .06 / .12 / .18 s. |
| HM-17 | P2 | `globals.css:372-387` | Scroll drift fades the copy to 12% opacity while it's still being read; permanent `will-change`. | To `opacity:.55; translateY(-4%)`, `animation-range:30vh 100vh`; no `will-change`. |
| HM-18 | P3 | `Hero.tsx:55` | At 375 px the two lg CTAs wrap into a ragged stack. | `flex-col sm:flex-row`, children `w-full sm:w-auto`. |
| HM-19 | P2 | `MagneticButton.tsx:28-38` | The magnetic pull moves the click target; it measures its rect after the transform, so it feeds back on itself. | **Cut** the wrapper (hero + CTA banner). |
| HM-20 | P2 | `Button.tsx:39,49-53` | Colour transitions take 520 ms; always-on blurred accent halo (neon). | See §6 Button. |
| HM-21 | P3 | `TrustedBy.tsx:13-15` | An 11 px label is an `<h2>`. | `<p class="text-label">` + section `aria-label`. Better: merge into the hero (§7). |
| HM-22 | P3 | TrustedBy / Marquee / ImpactStats | Stacked `border-y` give doubled hairlines. | Fixed by §7 order. |
| HM-23 | P1 | `Marquee.tsx:35,45-54` | Infinite ticker, no pause, duplicates the bento titles, reverses and skews with scroll, and runs every frame for the whole visit. | **Cut the section.** |
| HM-24 | P2 | `lib/velocity-bus.ts:35-39,74-91`; `VelocityText.tsx` | Velocity bus calls listeners every frame forever; headings visibly lean as you scroll. | Cut `VelocityText` (ImpactStats:22, Bento:210). Bus: stop calling listeners while velocity is 0. |
| ~~HM-25~~ | **P0** | `data/content.ts:262` vs `:352,:542` | "30× cheaper" vs the sourced "20–30×". | `value: 30, prefix: "20–"` or static "20–30×". |
| HM-26 | P2 | `Counter.tsx:33-41` | The final value shows, snaps to 0, then counts up. "21d → 3d" counts **up** 0 → 3, the wrong direction for a reduction. Ranges count through nonsense ("5–0×", CS-02). | **Cut counters** (static numbers). If kept: `fromTo` + `immediateRender`, 0.8 s, skip ranges and prefixes. |
| HM-27 | P3 | `ImpactStats.tsx:37` | `items-end` across mixed sizes misaligns the baselines. | `items-baseline`; arrow `self-center`. |
| HM-28 | P3 | `content.ts:248-250` | "Numbers That Held Up in Production / Not vanity metrics." Defensive filler. | "Results from production"; drop the first sentence. |
| HM-29 | P1 | `WorkReel.tsx:52-65,98` | Tabbing inside the pinned track focuses off-screen links; the focus ring is invisible or the transform desyncs. | Remove the pin (§7). |
| HM-30 | P2 | `WorkReel.tsx:100-105` + `ScrollProgress` | Two 2 px progress bars at top 0; the reel's is never visible. | Cut both on home. |
| HM-31 | P2 | `WorkReel.tsx:70-87,127-138,151` | Copy drifts ±14% against the cover while you read it; 9 extra triggers; 11 permanent `will-change` layers. | Cut. |
| HM-32 | P2 | `FeaturedWork.tsx:16` | Every panel falls back to `MetricCover`, which repeats `result` from the copy column. 5 chips per panel. The strongest story (insurance payer) is dropped by `slice(0,3)`. | Static 2×2 grid, all 4 featured: category, title, result, one line, link. No tech chips. |
| HM-33 | P3 | `WorkReel.tsx:173` | Hard-coded "View case study", identical link text ×3. | content.ts + `sr-only` title. |
| ~~HM-34~~ | P1 | `BentoCapabilities.tsx:245-272,298` | "99.9% uptime", "Live in production" (pulsing), "deploys in minutes" and a sparkline are hard-coded in the component. Jay confirmed the figures are real (Q4). | Move all three figures into `data/content.ts` next to the 15M+ entry (`content.ts:904/911`), with their source project. Delete the sparkline (decorative, not data). Static dot, no pulse. |
| ~~HM-35~~ | P2 | `Bento:249` | "Live in production" is 10.4 px. | Goes with HM-34. |
| HM-36 | P2 | `Bento:85,96,125` | Agent graph and pipeline lanes animate `stroke-dashoffset` forever (repaint every frame, even off-screen). | `motion-safe:group-hover:` only. |
| HM-37 | P3 | `Bento:21-26,148` | Motifs no longer match the tiles (API ripples for "Applied ML", typing dots for "LLM & RAG"); cyan glow dot. | Re-match the motifs or use static icons; drop the glow. |
| HM-38 | P2 | `Bento:35-39,178` | Hover lift −4 px on a 520 ms spring, not reduced-motion gated ("every card lifts" tell). | `bg + ring` only, 150 ms; keep press `scale-[0.985]`. |
| HM-39 | P3 | `Bento:221-293` | Five tab stops all go to `/services`. | Tiles → `/services#<key>` (add anchors) or a single link. |
| HM-40 | P3 | `Bento:235` | Fixed `auto-rows-[13.5rem]` + `overflow-hidden` can clip text. | `auto-rows-[minmax(13.5rem,auto)]`. |
| HM-41 | P1 | `ClipReveal.tsx:40-50` | Root cause of the "invisible bento": `fromTo` hides at mount, the `jdFlow` ease barely moves in the first 30%, and the last tile finishes about 1.16 s after the trigger. | Tuned `FadeUp` instead; never use `jdFlow` for entrances. |
| HM-42 | P3 | `Process.tsx:4-10` | Imports `gsap` directly and re-registers plugins. | Import from `@/lib/gsap`. |
| HM-43 | P2 | `Process.tsx:33-50` | Steps hidden until the section reaches 72% of the viewport; 28 px / 0.6 s rise; 1.1 s line fill. | `top 88%`, 8 px, 0.45 s, stagger 0.06; fill 0.6 s. |
| HM-44 | P3 | `content.ts:978,1262` | "come alive", "From Idea to Live Product". | "How a project runs"; "measured against the metrics we agreed". |
| HM-45 | P3 | `Testimonials.tsx:19` | Only the quote fades, so an empty card frame shows first. | Remove FadeUp here. |
| HM-46 | P2 | `TechStack.tsx:71-141` | The spotlight renders the whole grid twice plus a mask repaint per mousemove; about 1,000 px tall on phones. | Move to /about or /services, static. |
| HM-47 | P3 | `CTABanner.tsx:23,30` | Orbs drift continuously (26 s / 32 s). | Static radials. |
| HM-48 | P2 | `CTABanner.tsx:48-53`; `content.ts:1274-1276` | The hero's primary action is booking; the CTA banner's primary is the form. "Have an AI project in mind?" is the generic heading tell. | Booking primary, form ghost. "Tell me what you're building." / "I reply within 24 hours." |
| HM-49 | P3 | `content.ts:202-203,149` | "I Build AI Systems That Actually Ship.": Title Case, defensive "Actually"; repeated in the footer. | Sentence case, built from the real nouns (Jay approves). |
| HM-50 | P3 | `content.ts:209-212` | "by AI" ×3 in the proof labels; "100%" shown without its ~2% baseline. | "Sales calls QA-scored (from ~2%)" etc. |
| HM-51 | P3 | `content.ts:1246-1271` | Eyebrow "MY WORK" repeats the heading; "Moved the Needle" cliché; "End to End" used twice. | "Selected work", "What I build", "Clients", sentence case. |
| HM-52 | P3 | ImpactStats / Bento / Testimonials / WorkReel | Same-level surfaces at 24 / 20 / 16 / 16 / 18 px radius. | `--radius-card` (§5). |
| HM-53 | P3 | all sections | Every section `py-24 lg:py-32`: no rhythm. | Proof cluster `py-16 lg:py-20`; openers and closers `py-24 lg:py-32`. |
| HM-54 | P2 | `ScrollProgress.tsx:20-24` | Scroll listener + layout read on every scroll for a reading bar on a marketing page. | Cut on home and Flight pages; elsewhere, CSS `animation-timeline: scroll(root)`. |
| HM-55 | P3 | `globals.css:384`, Marquee, VelocityText | Permanent `will-change` on big layers. | Remove. |
| HM-56 | P3 | home | About 32 ScrollTriggers, 2 window pointermove listeners, 3 scroll listeners. | After the cuts: about 8 triggers, 1 pointermove. |
| HM-57 | P3 | `SlideText.tsx` (header, footer) | Nav hover duplicates and slides the label over 450 ms on high-frequency chrome. | Cut; colour only, 150 ms. |
| HM-58 | P3 | `ScrambleText.tsx` (footer email), `KineticHeadline.tsx` (footer CTA) | Two more novelty effects. | Cut; plain text. |

### 3.4 Case studies and notes (`[code]` unless marked)

| ID | Sev | Where | Finding | Fix |
|---|---|---|---|---|
| ~~CS-00~~ | P1 | `CaseStudySidebar.tsx` `[live]` | The section tracker stays on "What I Built" even at the very bottom, so "The Results" never activates. | IntersectionObserver `rootMargin:"0px 0px -60% 0px"`, and force the last item when `scrollY + innerHeight ≥ scrollHeight - 2`. |
| CS-R1 | P2 | `app/work/[slug]/page.tsx` structure `[live]` | Results come last. A skimming founder reads three sections before the outcome. | Add a 2–4 stat "Outcome" strip under the meta row (reuse the results data); keep the full Results section. |
| ~~CS-01~~ | P2 | `:210-221` | `<dd>` before `<dt>` in the results `<dl>` is invalid HTML; screen readers read the value before the term. | `<dt>` first; `flex-col-reverse` for the visual order. |
| CS-02 | P2 | `Counter.tsx` + `content.ts:525,562,564,601,681` | Counting ranges show "5–0×", "20–3×", "<0 days" mid-count. | No counter when `prefix` matches `/[–<≤~]/`, or drop counters (HM-26). |
| CS-03 | P3 | `Counter.tsx:33-41` | Final value shows, snaps to 0, then climbs. | See HM-26. |
| CS-04 | P2 | `:212` `[suspect]` | `whitespace-nowrap` 36 px results in ~147 px cells at 375 px overflow ("80–100%"). | `text-[clamp(1.875rem,7vw,3.75rem)]`, no `nowrap`; or `grid-cols-1 min-[420px]:grid-cols-2`. |
| CS-05 | P2 | `:136-144`, `MetricCover.tsx:24-47` | The cover's dark overlay sits over the MetricCover text corner; the label drops to about 3:1. | Render the overlays only when `hasCover`. |
| CS-06 | P2 | `:248-271` `[live]` | "Next project" thumbnail is an empty dark box on every case study. | `<MetricCover project={next} size="md">`, or no thumbnail. |
| CS-07 | P2 | `:115-120` `[suspect]` | H1 with leading 1 inside SplitText line masks clips Syne descenders (g, y, p). | `leading-[1.08]`. |
| CS-08 | P2 | `:115` `[live]` | H1 paints, disappears when SplitText loads, then rises; it was still half-clipped in the screenshot. | Plain `<h1>` (readers came to read). |
| CS-09 | P2 | `lib/notes.ts:6-10` | Notes contain `[JAY: …]` markers; publishing would ship them. | Build throws if `published && body includes "[JAY"`. |
| CS-10/11/12 | P2/P3 | `:73-76, 236-238, 243, 281`; `CaseStudySidebar.tsx:54,81`; notes pages; OG image | Hard-coded labels ("Client", "My Role", "Start a Similar Project", "Building something similar?", "View case study", "Draft", aria-labels, OG alt). | `sections.caseStudy.*`, `notesCopy.*`. |
| CS-13 | P2 latent | `FlowImage.tsx:57` | The canvas fade uses `rise-in` (16 px), so there's a double image when real covers arrive. | Opacity only. |
| CS-14 | P2 latent | `FlowImage.tsx`, `:151` | The shimmer, ripple and hover "melt" distort proof screenshots; ken-burns crop mismatch. | Case-study hero: plain `<Image priority className="ken-burns">`. |
| CS-15 | P3 latent | `:148` | Cover alt repeats the H1 and lead. | `alt=""` or a real `coverAlt`. |
| CS-16 | P3 | `:134-136` | Dead `group` class and a stale comment. | Remove. |
| CS-17 | P3 | `MetricCover.tsx:23` | `aria-hidden` hides the only copy of `result` for no-stat projects. | `sr-only` copy. |
| CS-18 | P3 | `MetricCover.tsx:40-47` `[suspect]` | "20–30×" at `text-6xl` clips at 375 px. | `text-5xl sm:text-7xl lg:text-8xl`. |
| CS-19 | P3 | `:212` vs `--ok` | Result numbers are indigo here, mint elsewhere, cyan in the Flight. | All metrics `text-ink` (DS-09). |
| CS-20 | P3 | `CaseStudySidebar.tsx:58-63` | The indicator animates in from 0 on load; no reduced-motion gate; animates `height` (DS-19). | `translateY` + `scaleY`; skip the first transition; `motion-reduce:transition-none`. |
| CS-21 | P3 | `CaseStudySidebar.tsx:69` | `aria-current="true"`; 1 px rail. | `aria-current="location"`; 2 px. |
| CS-22 | P3 | `:103` | No section navigation below `lg`. | Optional horizontal chip row. |
| CS-23 | P3 | `:237` vs sidebar `:81` | The same CTA appears with and without an arrow. | Same props. |
| CS-24 | P3 | `:235,136`; `CaseStudyMedia.tsx:38`; `Tag.tsx` | Three border languages. | `.surface-card`, `ring-line`. |
| CS-25 | P3 | `:259,284` | Next-card hover scale and arrow have no reduced-motion guard. | `motion-reduce:` variants. |
| CS-26 | P3 | `:277` | The next-project title is an `<h2>` in the article outline. | `<p>`. |
| CS-27 | P3 | `:113` + `:74` | Year shown twice above the fold. | Show the year only when there is no timeline. |
| CS-28 | P3 | `:125-131` | 4-column meta at 640–767 px makes long client names wrap 4 lines. | `sm:grid-cols-2 lg:grid-cols-4`. |
| CS-29 | P3 | page | No link from a case study to its related note. | Render it when present. |
| CS-30 | P3 latent | `CaseStudyMedia.tsx:89-98` | No captions track; iframe `allow` incomplete. | `<track>`; `allow="autoplay; encrypted-media; fullscreen; picture-in-picture"`. |
| CS-31 | P3 latent | `CaseStudyMedia.tsx:35-53` | Diagrams are unreadable at 327 px and can't be opened full size. | Link to the full image. |
| CS-32 | P2 | `notes/[slug]/page.tsx:71,104` | `max-w-[68ch]` on the whole article makes the H1 break into about 5 lines. | Article `max-w-3xl`; measure on the body only. |
| CS-33 | P3 | `NoteBody.tsx` vs case study | Two long-form body styles. | One: `text-lg leading-[1.7]`. |
| CS-34 | P3 | notes draft UI | Draft shown in error red. | Neutral (`ink-dim`, `ring-line`). |
| CS-35 | P3 | `work/[slug]/opengraph-image.tsx:9` | Same OG alt for every project. | Per-project alt. |

### 3.5 Contact, services, booking (`[code]` unless marked)

| ID | Sev | Where | Finding | Fix |
|---|---|---|---|---|
| ~~CV-01~~ | P1 | `ContactForm.tsx:304` | **No focus ring on Send.** | Use the shared `Button` (DS-20). |
| CV-02 | P1 | `content.ts:1158` → `services/page.tsx:135` | Advisory "Book a Session" opens the form and pre-fills "Under $5k". | `BookingButton`, or relabel "Ask about advisory". "Book" only on Calendly buttons. |
| CV-03 | P1 | `services/page.tsx:119-125` `[live]` | The price-sized text is "Fixed scope / Monthly / Per session"; no number or timeline anywhere. | Jay: `fromPrice` + one timeline line per tier. Until then, show the model as a small label, not in the price slot. |
| CV-04 | P1 | `Faq.tsx:13`, `content.ts:1195-1212` | 8 FAQ answers empty, so the section is hidden. The sprint has no price, so it's hidden too. | Jay: answer at least hours overlap, IP and NDA; set the sprint price. |
| CV-05 | P2 | `ContactForm.tsx:29-33,69-73` | `?plan=build/lead` pre-fills budget "Let's discuss", which loses the budget signal. The plan isn't sent with the message. | Map plan → project type; leave budget empty; send `engagement`. |
| CV-06 | P2 | `services/page.tsx:37-44` | "AI Products, End to End" pre-selects "Other"; the map is hard-coded. | Add the type; move the map into `services[]`. |
| CV-07 | P2 | `ContactForm.tsx:254-274` | The 20-character minimum is only in an aria-hidden counter, and the counter disappears in the error state. | Hint "At least 20 characters…"; counter outside the hint/error toggle. |
| CV-08 | P2 | `actions/contact.ts:12` | Server-error message: plain-text email, no WhatsApp, generic "Something went wrong". | Error code → content.ts copy, `mailto:` + WhatsApp links, "your message is still here". |
| CV-09 | P2 | `BookingButton.tsx:25-37` | First click loads Calendly with no feedback; repeated clicks queue duplicate popups. | In-flight guard, `aria-busy` + spinner after 300 ms, prefetch on hover/focus. |
| CV-10 | P2 | `services/page.tsx:79-148` | "Scoped on a call", but no booking button near the tiers. | "Not sure which fits?" + ghost `BookingButton` under the grid. |
| CV-11 | P2 | /services | No "how it starts" steps. | Render `contact.whatNext` under the tiers. |
| CV-12 | P2 | `services/page.tsx:79-83` | Pricing cards flash out, then clip-wipe in (0.8 s). | No reveal on pricing. |
| CV-13 | P2 | `contact/page.tsx:46,50` | The subheading and contact list flicker (visible, hidden, fade in). | CSS `.anim-rise` or no reveal above the fold. |
| CV-14 | P2 | `contact/page.tsx:63,73,84` | Email, WhatsApp and booking rows are about 36 px tall. | `min-h-11`. |
| CV-15 | P2 | `ContactForm.tsx:278-287` `[suspect]` | Honeypot named `website`; autofill could fill it, and a real lead would be silently dropped as spam. | Rename `hp_ref`, add password-manager ignore attributes, plus a time-to-submit check. |
| CV-16 | P2 | `ParticleFinale.tsx:38-62` | 60vh decorative band with no action; the tagline describes particles that phones never see. | Booking button + "Back to the form"; a tagline about the buyer; `min-h-[40vh]` on phones. |
| CV-17 | P2 | `BookingInline.tsx:53` `[suspect]` | Fixed 700 px Calendly iframe on phones: scrolling inside a scrolling page. | `h-[1000px]` below sm; test on a device. |
| CV-18 | P2 | `KineticHeadline.tsx:87,96`; `contact/page.tsx:43` | /contact H1 renders at weight 500 despite `font-bold`; hover changes glyph widths and can reflow the H1. | Cut KineticHeadline (static H1 at 700). |
| CV-19 | P2 | `content.ts:1144,1146` | Highlighted-tier CTA "Let's Talk" (no object); "Most Requested" badge has no source. | "Discuss an AI lead role"; keep the badge only if true (Q5). |
| CV-20 | P3 | `ContactForm.tsx` (11 lines), `contact/page.tsx:87,133`, `services/page.tsx:218` | Hard-coded labels, placeholders, hint, "Message sent!", "Send Message", "Sending…", "What happens next", "Start this project". | `contact.form.*` in content.ts. |
| CV-21 | P3 | casing / tone | "Message sent!" (exclamation), Title Case buttons. | "Message sent", sentence case. |
| CV-22 | P3 | `ContactForm.tsx:296-316` | Pending state not announced. | `sr-only role="status"` "Sending your message". |
| CV-23 | P3 | `ContactForm.tsx:90-101` `[suspect]` | Possible double submit before `isPending`. | `disabled={isPending \|\| isSubmitting}`. |
| CV-24 | P3 | `ContactForm.tsx:152-160` | No `enterKeyHint` or `autoCapitalize`. | `enterKeyHint="next"`; `autoCapitalize="words"` on name. |
| CV-25 | P3 | `ContactForm.tsx:17-22` | Field focus = 50% ring + glow halo. | `focus:ring-2 focus:ring-accent`, no glow. |
| CV-26 | P3 | `content.ts:1225-1231` | Budget ranges use hyphens ("$5k-$15k"). | En dash. |
| CV-27 | P3 | `ContactForm.tsx:106-139` | Success doesn't echo the email address. | "I'll reply to {email} within 24 hours." |
| CV-28 | P3 | /contact | "I reply within 24 hours" ×4; "What happens next" sits below the 720 px calendar. | Keep it once; move `whatNext` under the form. |
| CV-29 | P3 | `content.ts:145` vs `:1219` | Two availability strings. | One string. |
| CV-30 | P3 | `contact/page.tsx:108` | Social icons press to `scale-90` with a 520 ms release. | `IconButton` (§6). |
| CV-31 | P3 | contact / CTA / booking links | New-tab links have no screen-reader hint. | `sr-only` "(opens in a new tab)". |
| CV-32 | P3 | `lib/calendly.ts:107-111` | Calendly popup is `aria-modal`, but the page behind isn't `inert`, so focus escapes. | `inert` on main, header and footer while open. |
| CV-33 | P3 | `lib/calendly.ts:38` `[suspect]` | `hide_gdpr_banner=1` while Calendly sets third-party cookies. | Jay decides (Q6); cover it in /privacy. |
| CV-34 | P3 | `ServiceMotif.tsx` | 6 infinite SVG loops + a cursor particle field behind decision content. | Hover/focus only. |
| CV-35 | P3 | /services H1 | Scramble. | G-01. |
| CV-36 | P3 | `services/page.tsx:99,119` `[suspect]` | Tier card about 251 px wide at 375 px. | `p-6 sm:p-8`. |
| CV-37 | P3 | `content.ts:1185` | Sprint CTA → `?type=Other`. | `?plan=sprint`. |
| CV-38 | P3 | `content.ts:1274` | "Have an AI project in mind?" | HM-48. |
| CV-L1 | P3 | `ContactForm` `[live]` | An empty email field says "Enter a valid email address." | Empty → "Enter your email"; malformed → current text. |
| CV-L2 | P2 | /contact `[live]` | Booking is a plain row in the contact list, not a co-primary action next to the form. | `BookingButton variant="ghost"` under the intro: "Prefer a call? Book a free consultation". |
| CV-L3 | P2 | /services `[live]` | Order is pricing → "What I build". Buyers need to know what you do before how to buy it. | "What I build" → engagement models → how it starts → FAQ → CTA. |

### 3.6 Design system: colour, type, spacing, focus (`[code]`)

| ID | Sev | Where | Finding | Fix |
|---|---|---|---|---|
| ~~DS-01~~ | P1 | `ContactForm.tsx:297-306` | See CV-01. | – |
| ~~DS-02~~ | P1 | CTABanner:57-71; not-found:257-262; error:340-345; ContactForm:125-130 | Inline links in sentences differ by colour only (accent vs ink-dim 1.50:1; WCAG 1.4.1). | `.link-inline`: underline, `decoration-(--accent-edge)`, offset 0.2em. |
| DS-03 | P2 | Header (5), Footer (5), AvailabilityBadge, WorkReel, case study, Bento, services | Focus drawn with `ring` (box-shadow) + `outline-none`, which **disappears in Windows High Contrast**. | Delete these groups; use the global outline. Stretched cards: `has-[a:focus-visible]:outline-2`. |
| DS-04 | P2 | `globals.css:290-299` + above | 6 focus implementations; the global rule adds `border-radius:4px`, which reshapes elements when focused. | One `--focus` outline (2 px, offset 3; pills 4); drop that `border-radius`. |
| ~~DS-05~~ | P2 | see FL-13 | Undefined `--muted`. | – |
| ~~DS-06~~ | P2 | `layout.tsx:24-36` | JetBrains Mono loaded at 400/500 only, so 17 places render faux-bold 600/700. DM Sans 300 is loaded and never used. | JetBrains `["400","500","600"]`; mono bold → semibold; drop DM Sans 300. |
| DS-07 | P2 | `globals.css:235-247` + 15 card sites | `.surface-card` ("ONE card language") is **used 0 times**; cards hand-built with 4 radii, 4 rings, 2 highlights. | Rebuild `.surface-card` / `.surface-card-link` (§5) and use them everywhere. |
| ~~DS-08~~ | P2 | 12 values (`ring-white/[0.06]` ×6, `[0.04]`, `[0.05]`, `border-white/[0.14]`, `ring-white/15`, `bg-white/[0.02]`, `[0.04]`, `[0.08]`, `/10`, `/15`) | Hairlines and fills outside the tokens. | `--line-subtle / line / line-control / fill-hover / fill-press / track` (§5). |
| DS-09 | P2 | WorkReel:165, Bento:269, FeasibilitySprint:33 (ok); HoloCard, FlightFallback (cyan); case study (accent); ImpactStats, MetricCover, Hero (ink) | "Result number" in 4 colours; `ok` also used for availability, success, char counter, FPS. | Metrics `text-ink tabular-nums`; `--ok` → `--positive` (availability, success, positive deltas only). |
| DS-10 | P2 | nav / sidebar (accent) vs filter / rail (cyan); 3 progress fills | "Current" means two different colours; three progress styles. | Selected = accent; progress = `bg-accent`. |
| DS-11 | P2 | violet labels ×5, cyan text/borders ×12 | Violet and cyan are documented as "≤5% canvas/glow stops" but are used as UI colours, giving 4 accent hues + mint. | Violet and cyan stay inside canvas and gradients; labels `ink-dim`; interactive = accent. |
| DS-12 | P2 | 9 arrow-link sites | 9 arrow-link styles; hover colour direction is reversed between them; ↗ used on internal links. | One `ArrowLink` (§6). |
| DS-13 | P2 | Footer / contact / about | 3 social-icon styles, 18 vs 20 px icons. | One `IconButton`. |
| DS-14 | P2 | 20 labels < 12 px; 24 arbitrary sizes | – | §5 scale; floor 12 px. |
| ~~DS-15~~ | P2 | `globals.css:58-60`; `text-[1rem]` ×23 | `--color-base` takes over the `text-base` font-size utility; the comment explaining it is garbled. | Rename the colour to `--color-canvas`; restore `text-base`. |
| DS-16 | P2 | 25× `tracking-tight` + 20 explicit values; 10 label trackings | Explicit tracking overrides the size-specific tokens. | Remove heading tracking (the scale carries it); labels 0.1em. |
| DS-17 | P2 | 11 glows (Button, field focus, nav dot, bento dot, HUD dot, service icon, HoloCards, engine) | Neon halo tell. | Glow only on primary CTA hover; elevation = `--shadow-card / --shadow-float`. |
| ~~DS-18~~ | P2 | `duration-[520ms]` ×14, hand-typed beziers ×4, `--dur-spring` referenced but undefined, weak `ease-out` ×19 | Motion tokens not enforced. | §5 motion tokens. |
| DS-19 | P2 | `CaseStudySidebar.tsx:49-61` | Animates `height` (layout). | `translateY` + `scaleY`. |
| DS-20 | P2 | `ContactForm.tsx:297-306` | A drifted copy of Button. | `Button` + a `loading` prop. |
| ~~DS-21~~ | P2 | `globals.css:8-20`, `layout.tsx:64`, `lib/flight/palette.ts`, canvases, Teleprompter | Hex twins stale (base is really #090a0f, accent #6077ff, err #f3625d…); canvases and `themeColor` use the wrong values. | Regenerate the twins; export them from one `lib/tokens.ts`. |
| DS-22 | P2 | CTABanner, TechStack, Spotlight, DescentArena, LatentField, ContactForm, HoloCard | Raw `oklch(...)` literals in components. | `color-mix(var(--accent) …)`, `--scrim`. |
| DS-23 | P3 | Button sm 36 px, nav 36 px, pills 33 px, footer nav 32 px, Testimonials LinkedIn ~20 px | Below 44 px on touch. | `pointer-coarse:min-h-11`. |
| DS-24 | P3 | text links, sidebar, notes, cards | No `:active` state. | Links `active:opacity-70`; cards `active:scale-[0.985]`. |
| DS-25 | P3 | buttons | Mixed casing. | Sentence case. |
| DS-26 | P3 | `FlightStage.tsx:173` | Gradient text. | FL-11. |
| DS-27 | P3 | ghost button 1.42:1, idle pill 1.18:1 borders | Faint control edges. | `--line-control` (20% under `prefers-contrast: more`). |
| DS-28 | P3 | stroke 1.5 vs 2; 7 icon sizes | Icon inconsistency. | Stroke 1.75; 16 / 20 / 24 sizes. |
| ~~DS-29~~ | P3 | z-index 0–60 partly undocumented; skip link and overlay share 50 | – | Named z tokens (§5); skip link 60. |
| DS-30 | P3 | 4 section-padding recipes | – | `--section-y`. |
| DS-31 | P3 | 5 reading measures; legal ≈90ch; /work list and "Also built" have different left edges | – | `--measure: 65ch`; FlightFallback inside `max-w-7xl`. |
| DS-32 | P3 | SectionLabel on 9 surfaces; mono as costume | Mono labels everywhere. | Labels in DM Sans `text-label`; mono only for numbers, code and email. |
| DS-33 | P3 | `layout.tsx:84` vs `FlightStage.tsx:135` | 2 skip-link styles. | `.skip-link`. |
| DS-34 | P3 | `Header.tsx:232` | Blur behind a 95% fill. | G-06. |
| DS-35 | P3 | `SkillBag.tsx:110/122`, `Tag.tsx` | Chips vanish on card hover; tags look like filter pills. | `Chip/static`. |
| DS-36 | P3 | error, Hero, CTABanner | Arrow placement is random. | Arrow = forward-navigation primary only. |
| DS-37 | P3 | 3 display clamps, one in px | – | `--text-display / -stat / -mega` in rem. |
| DS-38 | P3 `[suspect]` | HoloCard over bright beacons; transparent header over the arena | Contrast may dip on bright frames. | Check the brightest frame; 90% surface if low. |

---

## 4. Animation verdicts (every moving thing)

**Target motion grammar (one sentence):** content enters once with opacity + 8 px rise in 400 ms (`power3.out` / `--ease-out-strong`, stagger 50 ms, start `top 90%`); hover changes colour in 150 ms; press scales to 0.97 in 100 ms and springs back; nothing loops beside text; signature canvases calm down after their moment.

| Animation | File | Verdict | New values / reason |
|---|---|---|---|
| Arena canvas fade-in | `DescentArena.tsx:33` | TUNE | Opacity only, 600 ms |
| Arena probes / trails / flares | `DescentArenaCanvas.tsx:639-717` | TUNE | Hero only; freeze after the fold; 60 Hz cap; pause toggle |
| Arena hill drift | `:98` | KEEP | Slow, alive; freezes with HM-01 |
| Arena light-band sweep | `:153-162` | CUT | Behind the text, no meaning |
| Arena cursor bump | `:590-608` | TUNE | amp 1.2, right half only |
| Arena click-spawn | `:495-504` | CUT | Undiscoverable; fires on selection |
| Arena camera parallax | `:719-726` | TUNE | ±0.6 / ±0.35, only while `raw<0.3` |
| Arena scroll pull-up | `:582-586` | TUNE | rate 8/s, then freeze |
| Arena bloom | `:777-786` | TUNE | 0.5 intensity, half res |
| Hero copy rise | `Hero.tsx`, `globals.css:339` | TUNE | 8 px, 500 ms, delays 0 / .06 / .12 / .18 |
| H1 weight settle + cursor wave | `HeroHeadlineKinetic.tsx` | KEEP + FIX (Q3) | Fix HM-11…14: `pointerleave` on root, only while the H1 is in view, settle ≤400 ms |
| Hero scroll drift | `globals.css:372-387` | TUNE | → opacity .55, −4%, 30–100vh |
| Availability pulse (×3 places) | Hero, Bento, Header | CUT | Static dot |
| Magnetic CTA | `MagneticButton.tsx` | CUT | Moves the click target |
| Primary button glow | `Button.tsx:49-53` | CUT at rest | `shadow-glow` on hover only |
| Button colour transition | `Button.tsx:39` | TUNE | 150 ms ease |
| Button press | `Button.tsx:41` | KEEP | 0.97, 100 ms, spring release |
| Ghost fill-wipe | `Button.tsx:58-61` | TUNE | 200 ms `--ease-out-strong` (or 150 ms bg fade) |
| Button arrow swap | `Button.tsx:119-120` | KEEP | 200 ms |
| Marquee loop + velocity skew | `Marquee.tsx` | CUT | Duplicate, infinite, gimmick |
| VelocityText lean | `VelocityText.tsx` | CUT | Headings lean |
| RevealText line-mask (all h2s, case-study H1, 404) | `RevealText.tsx` | CUT | Static headings; one grammar |
| ScrambleHeading (H1s) | `ScrambleHeading.tsx` | CUT | Garbage glyphs on H1 |
| ScrambleText (footer email) | `ScrambleText.tsx` | CUT | Hurts reading |
| KineticHeadline (footer CTA, /contact H1) | `KineticHeadline.tsx` | CUT | Reflow risk; weight bug |
| SlideText (header and footer nav hover) | `SlideText.tsx` | CUT | High-frequency chrome |
| Teleprompter (/about bio, word dim → ink) | `Teleprompter.tsx` | TUNE | Keep as the one /about moment; finish by 40% of the element's travel |
| ClipReveal (bento, pricing, How I Work) | `ClipReveal.tsx` | CUT | Replace with FadeUp; never on pricing |
| FadeUp | `FadeUp.tsx` | TUNE | y 8, 400 ms, `power3.out`, start `top 90%`, stagger .05; below the fold only |
| Counter (all) | `Counter.tsx` | CUT | Flash, wrong direction, nonsense ranges |
| LineDraw (ImpactStats underline) | `ImpactStats.tsx:53` | CUT | Decoration |
| LineDraw (/about divider, 404 rings) | about, not-found | KEEP | Rare, one-off |
| ScrubReveal (case-study results) | `ScrubReveal.tsx` | KEEP | Transform-only, gated, never dims text |
| Reel pin + horizontal scrub + parallaxes + progress | `WorkReel.tsx` | CUT | Static 2×2 grid |
| Arrow nudges on links | various | KEEP → unify | 2 px x (internal), diagonal (external), 150 ms |
| Bento hover lift / icon lift | `Bento:35-39,178` | CUT | bg + ring 150 ms only |
| Bento press | `Bento:38` | KEEP | 0.985 |
| Bento motifs (agent, pipeline) | `Bento:85,96,125` | TUNE | Hover-only |
| Bento motifs (ripple, typing) | `Bento:144,161` | KEEP | Already hover-only; drop the glow |
| Process steps + connector | `Process.tsx` | TUNE | 8 px, .45 s, stagger .06, `top 88%`; fill .6 s |
| Testimonial quote fade | `Testimonials.tsx:19` | CUT | Empty frame first |
| TechStack spotlight | `TechStack.tsx` | CUT | Doubles the DOM |
| CTA orbs drift | `CTABanner.tsx` | CUT | Static radials |
| ScrollProgress | `ScrollProgress.tsx` | CUT on home + Flight; CSS elsewhere | – |
| Header show/hide | `Header.tsx:153` | KEEP | 520 ms spring is fine for chrome |
| Header nav dot | `Header.tsx:202` | TUNE | 200 ms, no glow |
| Mobile menu enter / exit | `Header.tsx:232-276` | TUNE | Opaque, 200 ms together; add a 150 ms exit |
| Case-study sidebar indicator | `CaseStudySidebar.tsx` | TUNE | Transform, not height; no first-load animation |
| Flight camera glide | engine | KEEP | It is the experience |
| Flight card ignite | `engine.ts:1232-1260` | TUNE | Flash ≤40 px, 500 ms; start ≥80% on-screen |
| Flight boot overlay sweep | `FlightStage.tsx:227-241` | CUT | Loading theatre |
| Flight list row hover slide | `FlightFallback.tsx:86` | TUNE | Colour + border only, 150 ms |
| SkillBag drag/fling | `SkillBag.tsx` | KEEP (about only) | Rare, playful, gated; label "drag me" → content.ts |
| ServiceMotif loops | `ServiceMotif.tsx` | TUNE | Hover/focus only |
| LatentField / ParticleFinale canvases | services / contact | KEEP | Governed; check they pause off-screen like HM-01 |
| Success check pop | `globals.css` success-pop | KEEP | Rare success moment |
| FAQ chevron | `Faq.tsx` | KEEP | 200 ms |
| Ken-burns covers | `globals.css` | KEEP | CSS scroll timeline, latent until covers exist |

Result: about 30 cut, about 20 tuned, about 15 kept. All of the "keep" ones already respect reduced motion.

---

## 5. Token block (paste over `app/globals.css` `:root` / `@theme`)

Values come from the design-system review. Existing OKLCH colours don't change; the hex comments are recomputed.

```css
:root {
  /* Surfaces */
  --base:      oklch(14.5% 0.012 278);  /* #090a0f */
  --surface:   oklch(18.5% 0.014 278);  /* #111219 */
  --elevated:  oklch(22.5% 0.016 278);  /* #1a1b23 */
  /* Text */
  --ink:       oklch(94.5% 0.012 280);  /* #ebecf5 */
  --ink-dim:   oklch(72% 0.028 278);    /* #a0a3b7 · 7.9 base / 7.5 surface / 6.9 elevated */
  --ink-decor: oklch(40% 0.018 278);    /* #454752 · 2.1:1 decorative only (was --color-muted / undefined --muted) */
  /* Accent: ONE interactive hue */
  --accent:        oklch(63% 0.21 272);    /* #6077ff */
  --accent-solid:  oklch(54% 0.215 272);   /* #4959e9 · white-on 5.4 */
  --accent-violet: oklch(66% 0.19 285);    /* canvas / gradient only */
  --accent-cyan:   oklch(86% 0.115 207);   /* Flight canvas only */
  --positive:      oklch(85.5% 0.125 181); /* was --ok: availability, success, +deltas */
  --err:           oklch(68% 0.18 25);     /* #f3625d */
  --focus:         var(--accent);
  /* Hairlines and fills */
  --line-subtle:  oklch(94.5% 0.012 280 / 5%);
  --line:         oklch(94.5% 0.012 280 / 8%);
  --line-control: oklch(94.5% 0.012 280 / 14%);
  --line-strong:  oklch(72% 0.028 278 / 55%);
  --highlight:    oklch(94.5% 0.012 280 / 10%);
  --fill-hover:   oklch(94.5% 0.012 280 / 4%);
  --fill-press:   oklch(94.5% 0.012 280 / 8%);
  --track:        oklch(94.5% 0.012 280 / 10%);
  --accent-subtle:       color-mix(in oklab, var(--accent) 12%, transparent);
  --accent-subtle-hover: color-mix(in oklab, var(--accent) 20%, transparent);
  --accent-edge:         color-mix(in oklab, var(--accent) 40%, transparent);
  --scrim:               color-mix(in oklab, var(--base) 50%, transparent);
  /* Elevation */
  --shadow-card:  inset 0 1px 0 var(--highlight), 0 18px 44px -28px rgb(0 0 0 / .85);
  --shadow-float: 0 2px 8px rgb(0 0 0 / .35), 0 28px 64px -24px rgb(0 0 0 / .75);
  --glow:         0 0 40px -12px color-mix(in oklab, var(--accent) 35%, transparent); /* primary CTA hover ONLY */
  /* Motion */
  --duration-press:  100ms;
  --duration-hover:  150ms;
  --duration-ui:     200ms;
  --duration-enter:  400ms;
  --duration-spring: 520ms;  /* press RELEASE + header show/hide only */
  /* Layout */
  --section-y: 6rem; --section-y-lg: 8rem;
  --measure: 65ch;
  --icon-sm: 1rem; --icon-md: 1.25rem; --icon-lg: 1.5rem;
  /* Z */
  --z-raised: 10; --z-float: 20; --z-header: 40; --z-progress: 45; --z-overlay: 50; --z-skip: 60;
}

@theme inline {
  --color-*: initial;
  --color-canvas: var(--base);          /* RENAMED from --color-base, frees text-base */
  --color-surface: var(--surface);
  --color-elevated: var(--elevated);
  --color-ink: var(--ink);
  --color-ink-dim: var(--ink-dim);
  --color-ink-decor: var(--ink-decor);
  --color-accent: var(--accent);
  --color-accent-solid: var(--accent-solid);
  --color-accent-violet: var(--accent-violet);
  --color-accent-cyan: var(--accent-cyan);
  --color-positive: var(--positive);
  --color-err: var(--err);
  --color-line-subtle: var(--line-subtle);
  --color-line: var(--line);
  --color-line-control: var(--line-control);
  --color-line-strong: var(--line-strong);
  --color-white: #fff; --color-black: #000; --color-transparent: transparent;
}

@theme {
  --radius-inline: 0.25rem; --radius-control: 0.5rem; --radius-field: 0.75rem;
  --radius-card: 1.125rem;  --radius-bezel: 1.5rem;   /* pills stay rounded-full */
  --shadow-card: var(--shadow-card); --shadow-float: var(--shadow-float); --shadow-glow: var(--glow);
  --ease-spring: linear(/* unchanged */);
  --ease-out-expo:   cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out-strong: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out:     cubic-bezier(0.77, 0, 0.175, 1);
  /* Type: floor 12px. Tracking/leading baked in; drop explicit tracking-* on headings. */
  --text-label: 0.75rem;   --text-label--line-height: 1rem;   --text-label--letter-spacing: 0.1em;
  --text-xs:   0.75rem;    --text-xs--line-height: 1rem;
  --text-sm:   0.875rem;   --text-sm--line-height: 1.45;
  --text-base: 1rem;       --text-base--line-height: 1.6;
  --text-lg:   1.125rem;   --text-lg--line-height: 1.65;      /* long-form body */
  --text-xl:   1.25rem;    --text-xl--line-height: 1.35;  --text-xl--letter-spacing: -0.01em;
  --text-2xl:  1.5rem;     --text-2xl--line-height: 1.25; --text-2xl--letter-spacing: -0.015em;
  --text-3xl:  1.875rem;   --text-3xl--line-height: 1.15; --text-3xl--letter-spacing: -0.02em;
  --text-h2:      clamp(2.25rem, 1.8rem + 1.6vw, 3rem);     --text-h2--line-height: 1.08;      --text-h2--letter-spacing: -0.025em;
  --text-h1:      clamp(3rem, 2.2rem + 3.2vw, 4.5rem);      --text-h1--line-height: 1.04;      --text-h1--letter-spacing: -0.03em;
  --text-display: clamp(2.75rem, 1.6rem + 4.6vw, 5.25rem);  --text-display--line-height: 1.04; --text-display--letter-spacing: -0.035em;
  --text-stat:    clamp(2.25rem, 1.6rem + 2.6vw, 3.75rem);  --text-stat--line-height: 1;       --text-stat--letter-spacing: -0.02em;
  --text-mega:    clamp(3.5rem, 1rem + 10vw, 8rem);         --text-mega--line-height: 0.85;    --text-mega--letter-spacing: -0.04em;
  /* Weights: 400 body · 500 UI/labels · 600 emphasis + mono numerals · 700 Syne display only. */
}
```

**Old → new mapping (main ones):**
- `text-[9px] / [9.5px] / [10px] / [0.65rem] / [10.5px] / [11px]` → `text-label`
- `[13px] / [13.5px]` → `text-sm`
- `text-[1rem]` / `[15px]` → `text-base`
- `[17px] / [1.0625rem]` → `text-lg`
- `[19px] / [21px] / [22px]` → `text-xl`
- `[1.6rem]` → `text-2xl`
- `text-4xl md:text-5xl` (section h2) → `text-h2`
- page H1s → `text-h1`
- hero / Flight clamps → `text-display`
- metric clamps → `text-stat`
- 8rem numbers → `text-mega`
- `bg-base` / `from-base` / `ring-offset-base` → `bg-canvas` …
- `text-ok` → `text-positive`
- `text-muted` → `text-ink-decor`
- `rounded-2xl` / `rounded-[1.25rem]` / `rounded-3xl` on cards → `rounded-card`
- `ring-white/[0.06]` on cards → `ring-line`
- `border-white/[0.14]` → `border-line-control`

---

## 6. Buttons and links: 33 styles become 7 primitives

| Primitive | Replaces (from the inventory) | Spec |
|---|---|---|
| **Button** (`primary` / `secondary` / `text`, sm/md/lg, `loading`) | Button primary + ghost, hand-rolled Send, BookingButton look, mobile-menu CTA | Heights 36 / 44 / 48 at `text-sm / sm / base`. Primary: `bg-accent-solid text-white`, hover lightens bg (`color-mix 88% + white`) + `shadow-glow`, **no glow at rest**. Secondary: `border-line-control`, hover `border-(--accent-edge) bg-(--fill-hover)`. Colour transition 150 ms ease; press `scale-[0.97]` 100 ms, release `--ease-spring` 520 ms. Disabled `opacity-50`. `loading` keeps the width, shows a spinner + `aria-busy`. Arrow only on forward navigation. |
| **IconButton** | Header menu/close, footer / contact / about socials | `size-11 rounded-full text-ink-dim hover:bg-(--fill-hover) hover:text-ink active:scale-[0.94]`, icon `--icon-md`. |
| **TextLink/inline** | Links inside sentences (CTA banner, 404, error, form success, testimonials) | `text-accent underline decoration-(--accent-edge) underline-offset-[0.2em] hover:decoration-current`. |
| **ArrowLink** | "View All Work", "Explore Services", "View case study", "Start this project", "Read the case study", back links, related note | `text-sm font-semibold text-accent hover:text-ink`; internal `ArrowRight` + 2 px nudge; external `ArrowUpRight` + `sr-only` "(opens in a new tab)"; back = `ink-dim` + `ArrowLeft`; `active:opacity-70`; 150 ms. |
| **NavLink** (header / quiet / toc) | Header nav, mobile menu, footer nav and legal, email links, contact list, case-study sidebar | Colour only on hover (no SlideText), `hover:bg-(--fill-hover)` for the header density, current = `text-accent` + `aria-current`, `pointer-coarse:min-h-11`. |
| **CardLink** (`.surface-card-link`) | Bento tiles, service tiles, next-project, FlightFallback rows, notes list, featured cards | `.surface-card` + `hover:bg-elevated hover:ring-(--accent-edge)` 150 ms, `active:scale-[0.985]`, focus via `has-[a:focus-visible]:outline`. No lift. |
| **Chip** (`static` / `filter`) | Tag, skill chips, Flight filter pills | Static: `bg-(--fill-press) ring-1 ring-line-subtle text-xs`. Filter: `min-h-11 text-sm`, `aria-pressed`, selected `bg-(--accent-subtle) ring-(--accent-edge) text-accent`. |

**Rules shared by all seven:** one global `:focus-visible` outline (`--focus`, 2 px, offset 3; pills 4), and no `ring` focus anywhere. Hover 150 ms, press 100 ms. Sentence case. No glows except primary hover.

---

## 7. Proposed page structures

**Home (cut from ~10,200 px to roughly 6,000 px):**
1. **Hero** with the Trusted-by names folded in as one quiet line under the proof strip. Booking is primary.
2. **Selected work**: a static 2×2 grid of all 4 featured projects (insurance payer included).
3. **Results** (ImpactStats, static, corrected 20–30×).
4. **Testimonials** (moved up from 8th, next to the numbers).
5. **What I build** (bento trimmed, the fake metric tile removed, motifs hover-only).
6. **Process** ("How a project runs").
7. **CTA**: booking primary, the form as secondary.
- **Cut:** Marquee, TechStack (move to /about), the standalone TrustedBy strip, ScrollProgress.

**/services:** "What I build" → engagement models (with real prices or timelines once Jay supplies them) → how it starts (`whatNext`) → FAQ (once answered) → CTA with booking primary. H1 in first person.

**/contact:** H1 + intro → form (left) and booking as a co-primary ghost button (right column top) → "What happens next" directly under the form → inline calendar → a smaller finale band with a button.

**Case study:** back link → H1 (static) → lead → **outcome strip (2–4 stats)** → meta → cover → Problem / Approach / Built / Media / Results → testimonial (if any) → next project (MetricCover thumb) → CTA banner.

**/work:** Flight (shorter, visible "View as list", one-row filters, no boot overlay) → list (with metric labels; the H1 lives here on phones) → Also built.

**/about:** H1 (static) → photo + bio → Teleprompter statement → static vertical career timeline (Q1) → toolkit (SkillBag; TechStack moves here) → How I work → platforms → CTA.

---

## 8. Already right: don't undo

- Contact form validation:
  - on blur, then live once a field has been touched
  - focus moves to the first error
  - `aria-invalid` + `aria-describedby` on all 5 fields `[live]`
  - inline, specific error messages
  - one shared schema for client and server action
  - input kept on failure
  - focus moves to the success message
- Mobile menu: dialog, `aria-modal`, focus moves to the close button, Escape closes, focus returns to the menu button `[live]`.
- Contrast of every small text measured on home and /services is ≥4.5:1 `[live]`. `--line-strong` field borders are 3.1:1.
- Button press physics; the spring token; Tailwind 4 `hover:` already applies only to devices that can hover.
- CSS-only hero entrance; LCP H1 server-rendered at opacity 1; hero drift and ken-burns on CSS scroll timelines.
- Canvas governance: always-painted poster, desktop + motion + WebGL only, armed after paint, `aria-hidden`, FPS guard, quality tiers in the Flight.
- FlightFallback list always in the DOM; CSS `<680px` cutoff (CLS 0); rail buttons labelled.
- Case-study media sections disappear when their data or files are missing; MetricCover as an honest no-screenshot cover.
- BookingButton is a real link (works without JS); Calendly loads lazily; the popup is patched for keyboard; the inline calendar reserves its height.
- `prefers-reduced-motion`, `prefers-contrast: more`, `prefers-reduced-transparency` handled; no em dashes in project or notes copy.

## 9. Considered and rejected

| Idea | Why not |
|---|---|
| "19 hover effects ungated" (scanner) | False positive: Tailwind 4 `hover:` applies only on devices that can hover. |
| Remove the Descent Arena or The Flight | Signature moments (`plan.md` P2). Calm and shorten them instead. |
| Light "Hearth" redesign | Parked in `plan.md`. |
| Bring back Lenis, the preloader or the page wipe | Removed on purpose for speed. |
| Raw hex in `emails/ContactEmail.tsx`, `lib/og-card.tsx` | Email clients and the OG renderer can't read CSS variables (but import from `lib/tokens.ts`, DS-21). |
| Spotlight CSS-variable writes (scanner) | One element; no measured cost (it goes anyway with TechStack). |
| View Transitions between the list and a case study | Nice, but only after the system work; add it to a later session if wanted. |

---

## 10. Decisions (answered by Jay, 2026-12-01)

| # | Question | Decision | Effect on the plan |
|---|---|---|---|
| Q1 | /about: second Flight or static timeline? | **Static vertical timeline** | FL-19 → build the static timeline in B7: year column + card + one scrubbed `LineDraw` progress line. Remove `FlightStage` from /about. |
| Q2 | Home featured work: pinned reel or 2×2 grid? | **Static 2×2 grid** | HM-29…32 → grid in B5, all 4 featured projects. Delete the WorkReel pin, parallaxes and progress bar. |
| Q3 | Delete the novelty effects? | **Delete all except the hero letter-weight headline** | Cut: ScrambleHeading, ScrambleText, KineticHeadline (footer + /contact H1), MagneticButton, Marquee, Counter. **Keep `HeroHeadlineKinetic` and fix it** (HM-11…13, see §3.3). |
| Q4 | Bento "15M+ / 99.9% uptime / Live in production / deploys in minutes" | **All real** | HM-34 changes from "remove" to "move the figures into `data/content.ts` with their source project". **The sparkline still goes** (decorative, not data). Keep the "Live in production" dot static. Font floor 12 px still applies (HM-35). |
| Q5 | "Most Requested" badge on AI Lead | **True, keep** | CV-19 → keep the badge; still rename the CTA "Let's Talk" → "Discuss an AI lead role" (Q7). |
| Q6 | Calendly GDPR banner | **Show it** | CV-33 → remove `hide_gdpr_banner=1` from `lib/calendly.ts:38`. |
| Q7 | Copy rewrites + sentence case | **Approve all** | B10 applies HM-28/44/49/50/51, CV-19/21/38, G-08, DS-25 as proposed. Hero H1 is drafted in sentence case without "Actually", from the real nouns ("I build voice agents, document AI and ML that run in production"); show Jay the final line in the PR. |
| Q9 | Site icon (BR-01): what should replace the Vercel logo? | **Answered: JD monogram** (shipped in B0, see §12). | BR-01…03 wait for this one answer; draft the monogram as the default so B0 isn't blocked. |
| Q8 | Content: tier prices or timelines, FAQ answers, sprint price, screenshots and diagrams | **Still open: Jay to supply** | CV-03, CV-04, CS-06 stay blocked; everything else proceeds. Until then, /services shows the model as a small label, not in the price slot. |

---

## 11. Execution plan (in order; each batch is one PR, ~300 changed lines max)

Gates for **every** batch (`plan.md` §5): `npm run lint`, `npm test`, `npm run build` green; no horizontal overflow at 375 / 768 / 1440; Accessibility 100; CLS < 0.02. Run a feel-check at 25% speed for any changed motion.

| Batch | Contents | Depends on | Done when | Status |
|---|---|---|---|---|
| **B0: Truth + blockers** | **BR-01…06 (site icon, ask Q9 first)**, HM-25, HM-34 (figures into content.ts, sparkline out), CV-01, DS-02, FL-01, FL-03, FL-04, G-01, CS-00, CS-01, FL-13 | – | No unsourced numbers; Send shows focus; /about reload stays at top; /work has an H1 at 375; no overflow; tracker reaches Results | **DONE** (2026-12-01) |
| **B1: Tokens** | §5 block, DS-15 rename (`bg-base` → `bg-canvas` codemod), DS-06 fonts, DS-21 `lib/tokens.ts`, DS-08, DS-18, DS-29 | B0 | `grep -E "white/\[0\.|duration-\[520ms\]|text-\[1rem\]|text-\[9|text-\[10"` returns nothing outside documented exceptions | **DONE** (2026-12-02; browser pass 2026-12-02) |
| **B2: Primitives** | §6 seven primitives, DS-03/04/12/13/17/20/23/24/27/33/35/36, CV-30/31 | B1 | One focus style; no `ring` focus; inventory reduced to 7 | **DONE** (2026-12-02; browser pass: 8 routes × 3 widths clean, one 2 px outline on every tab stop) |
| **B3: Type + layout system** | DS-07 (`.surface-card` everywhere), DS-09/10/11, DS-14/16/28/30/31/32/37, G-04, HM-52/53 | B1 | Floor 12 px; ≤11 sizes; one card language | **DONE** (2026-12-02; browser pass clean) |
| **B4: Motion cut + grammar** | §4 CUT list, FadeUp tune, G-02/G-03, HM-15…19/23/24/26/36/38/41/43/45/47/54/55/57/58, CV-12/13/18/34, CS-02/03/08/20, DS-19, G-06, G-09 | B2, Q3 | ≤8 ScrollTriggers on home; nothing readable waits >0.5 s; no infinite loop beside text | **DONE** (2026-12-02; browser pass: H1 two lines at 1280/1440, routes clean) |
| **B5: Home restructure** | §7 home order, HM-21/22/27/28/29…33/39/40/44/46/48…51 | B4, Q2, Q7 | Home ≈6,000 px; booking primary in hero and CTA | **DONE** (2026-12-02; home 10,229 → 6,173 px at 1440, CLS 0) |
| **B6: Descent Arena** | HM-01…09 | – (parallel with B1–B5) | Canvas idle after the fold; pause toggle; nothing bright behind the H1 | **DONE** (2026-12-02) |
| **B7: The Flight** | FL-02, FL-05…12, FL-14…19 | B2, Q1 | Runway ≤ n × 55vh; 12 px floor; "View as list" visible; no boot overlay | **DONE** (2026-12-02; /work 12,076 → 8,158 px at 1440) |
| **B8: Conversion pages** | CV-02…11, CV-14…17, CV-19, CV-21…29, CV-32, CV-36/37, CV-L1…L3 | B2, Q5, Q6 | Every "Book" opens a calendar; tiers show model + timeline; contact rows ≥44 px | **DONE** (2026-12-02; form errors + ?plan=lead verified without sending) |
| **B9: Case studies + notes** | CS-R1, CS-04…07, CS-09, CS-13…35, CS-32/33 | B3 | Outcome strip on top; next-project thumb filled; notes measure fixed | **DONE** (2026-12-02) |
| **B10: Copy + content rules** | All hard-coded strings (FL-18, CS-10/11/12, CV-20, HM-33, about page headings), casing (DS-25, CV-21), copy rewrites (Q7), G-08 | B5, B8 | `grep` for quoted English in `components/**` finds only aria-free tokens | **DONE** (2026-12-02; copy greps clean) |
| **B11: Verify + record** | Lighthouse every route, mobile + desktop; 375 / 768 / 1440 / 1920; reduced motion; keyboard-only through /work and /contact; Windows High Contrast spot check; a real mid-range Android | all | Numbers recorded in `plan.md` §7; this file deleted | **DONE** (2026-12-02; numbers in `plan.md` §7) |

**Jay-only items (run in parallel):** Q1–Q7 answered 2026-12-01 (§10). Still open (Q8): tier prices and timelines; 3+ FAQ answers; sprint price; project screenshots and diagrams (`plan.md` §3); testimonial photos.

---

## 12. Execution log (notes the findings didn't cover)

**B0 (2026-12-01)**
- Q9 answered: JD monogram. The glyphs are real Syne 700 outlines (not live text), slightly emboldened so they survive 16 px. Files: `app/favicon.ico` (16/32/48), `app/icon.svg`, `app/apple-icon.png` (180, square), `public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable-512.png`, `app/manifest.ts`. All return 200 and appear in `<head>`. **Jay, after the deploy:** run BR-05 (LinkedIn Post Inspector + Facebook Sharing Debugger "Scrape Again").
- `lib/tokens.ts` was created here (BR-03/04 needed the corrected `--base` hex). B1 points the other hex consumers at it.
- HM-34: the bento figures live in `sections.capabilities.proof`; each names its `alsoBuilt` source. The impact stats are now static strings (no Counter), so "20–30×" never counts through nonsense.
- CV-01: only the `focus-visible:outline-none` override was removed, so the global outline shows. Moving Send onto the shared `Button` + `loading` is still DS-20 (B2).
- DS-02: the line numbers in the finding were stale (`not-found.tsx:68`, `error.tsx:76`). New `.link-inline` class in `globals.css`.
- FL-01: the engine now reports `null` outside the station span (intro, past the end, off-screen) and FlightStage clears the hash. Verified: no hash on load, `#station-N` while flying, cleared at top and bottom; the `/work#station-3` deep link still lands on station 3.
- FL-03: the /work flight intro is a styled `<p>`; the list heading is the h1 (visually hidden on desktop once the flight runs, like the rest of the list).
- **Pre-existing, not B0:** home CLS ≈ 1.98 at ≥768 px during a scripted scroll; every shift is `.reel-root` (the WorkReel pin). Goes away with the reel in B5. The 404 shows CLS 0.01–0.03 at 768/1440; re-check after the B4 motion cuts.

**B1 (2026-12-02)**
- §5 token block is in `app/globals.css`, with one correction: `--shadow-card/-float` are defined in `@theme` only. §5 as written declared them in both `:root` and `@theme`, which is self-referential once Tailwind emits theme vars on `:root`.
- Codemod (116 lines): `*-base` → `*-canvas`, `text-[1rem]` → `text-base`, `*-ok` → `*-positive`, `text-muted` → gone, white-alpha hairlines → `line / line-subtle / line-control / --fill-hover / --fill-press / --highlight / --track`, `duration-[520ms]` → `duration-(--duration-spring)`, the (0.16,1,0.3,1) bezier → `ease-out-expo`, 9–11 px → `text-label`. The Tailwind `ease-out` is redefined to the strong curve, so every `ease-out` is upgraded.
- Kept on purpose: `--dur-1/2/3` (B4 retunes the entrances that use them); stock `text-4xl…6xl` tracking (B3 moves users onto h2/h1/display); `surface-card` (rebuilt in B3).
- DS-21: canvases (Arena, LatentField, ParticleFinale), the Flight palette, Teleprompter and both OG cards import `hex` / `rgb()` from `lib/tokens.ts`. **Exception:** `emails/ContactEmail.tsx` keeps its own light mail palette (§9). The Flight engine's ignite `rgba(103,232,249…)` literals are left for FL-16 (B7).
- DS-06: JetBrains Mono 400/500/600 (real semibold), DM Sans 300 dropped. No mono text used bold.
- DS-29: header/progress/overlay/skip use `z-(--z-*)`; the skip links are now 60.
- ~~**Not done:** the browser pass~~ **Done 2026-12-02** (headless Chrome via the repo's `puppeteer-core` + `/usr/bin/google-chrome`, 8 routes × 375/768/1440): no overflow, no console errors, no visible text under 12 px, flight cards fit at 1440. Only flag: home CLS ≈ 1.99 at ≥768 from `.reel-root` (B5). The old note follows. Restarting the local prod server was blocked by a permission prompt in that session. Run it first next session (see the script note in `prompt.md` §5). The flight cards' labels went from 9–10.5 px to 12 px here: check that HoloCard text still fits.

**B2 (2026-12-02)**
- New primitives in `components/ui/`: `Button.tsx` (rewritten: `variant` primary / secondary / text, `size` sm / md / lg, `withArrow`, `loading`; `ghost` renamed `secondary` at every call site), `IconButton.tsx` (`label` sr-only, `href` + `external` or `onClick` / `ref` / `aria-expanded`; icon sized by `[&_svg]:size-(--icon-md)`), `ArrowLink.tsx` (`href`, `external`, `back`), `NavLink.tsx` (`density` header / quiet / toc, `current`, `currentValue`, `external`, `ref`), `Chip.tsx` (static, or `variant="filter"` + `pressed` + `onClick`). TextLink = the existing `.link-inline` (now with `:active` opacity .7). CardLink = `@utility surface-card-link` in `globals.css` (hover fill + `--accent-edge` edge, press .985, `has(a:focus-visible)` outline, no lift); it layers on the card's current surface until B3 rebuilds `.surface-card`.
- Shared press physics: `@utility pressable` (colours 150 ms, press 100 ms to `--press-scale` (default .97), spring release 520 ms). Used by Button, IconButton (.94) and Chip filter.
- Focus (DS-03/04): every `focus-visible:outline-none … ring-*` group is gone; the global rule uses `--focus`, no `border-radius`. Stretched-link tiles (bento, services) draw the outline on the card via `surface-card-link`. Contact fields: ring + glow removed, the global outline shows, invalid fields get `outline-err`.
- Deleted: `components/ui/Tag.tsx` (→ `Chip`), `components/ui/SlideText.tsx` (NavLink is colour-only).
- DS-20: Send is `<Button type="submit" size="lg" className="w-full" loading={isPending}>`; label `contact.submitLabel` ("Send message"). Loading keeps the label at opacity 0 (keeps width and name), spinner on top, `aria-busy`.
- DS-36: arrows dropped from error "Try again", 404 "Back to home" and the hero secondaries. Kept on forward primaries (CTA banner, mobile-menu CTA, case-study CTA, Feasibility Sprint). The arrow is now a plain `ArrowRight` with a 2 px nudge (the circle + diagonal ArrowUpRight swap is gone).
- CV-31: `uiCopy.newTab` in `content.ts`; used by IconButton, ArrowLink, NavLink, Button `external`, Testimonials, BookingInline, CTA banner WhatsApp. **Not** on BookingButton: a click opens the Calendly dialog (`aria-haspopup`), the new tab is only the no-JS path.
- DS-33: `.skip-link` (fixed top-left, z 60) on both skip links; the Flight's one moved from top-centre to top-left.
- DS-35: SkillBag chips no longer override the fill, so they stay visible on the hovered card.
- DS-17: removed the Button rest glow, field-focus glow, header nav-dot glow, bento cyan-dot glow, services icon blur glow. **Left for B7 (FL-16):** FlightHUD dot, HoloCard shadows, engine.
- DS-23: Button sm grows to 44 px on coarse pointers; NavLink / ArrowLink / Testimonials LinkedIn / BookingInline link get `pointer-coarse:min-h-11`.
- **Not done here:** the Flight filter pills stay as they were (B7 can swap in `<Chip variant="filter">`; it changes their size over the canvas, so it belongs with the filter redesign). The mobile menu's large links keep their own style (no NavLink density fits them); only the ring was removed. FlightFallback rows use `surface-card-link` (lift and cyan border dropped). The Flight skip-link copy still has an em dash (FL-18, B10). Header/footer nav labels and "Close menu"/"Open menu" stay hard-coded (B10).

**B6 (2026-12-02)**
- HM-01: `frameloop="demand"` + own rAF loop (~60 fps on 120/144 Hz), stops on hidden tab, when paused, and once `scrollY ≥ 1.25×innerHeight` with eased scroll > 0.98 (one final frame); resumes on scroll back. "Pause motion" toggle (`aria-pressed`, `arena.pauseMotion` in content.ts), bottom-right of the first screen, persisted in localStorage `arena-motion-paused`. `<DescentArena/>` now renders after `<Hero/>` in `app/page.tsx` so the toggle follows the hero copy in tab order. Pressed state uses accent (DS-10), not cyan.
- HM-02: dpr [1,1.5], `powerPreference:"default"`, Bloom intensity 0.5. `resolutionScale` not added: with `mipmapBlur` postprocessing ignores it.
- HM-03 text-column guard in trail + head shaders; HM-04 click-spawn removed; HM-05 parallax ±0.6/±0.35 only while raw < 0.3 (and not before the first mouse move); HM-06 `1-exp(-8dt)`; HM-07 `simTime`; HM-08 opacity-only 600 ms fade; HM-09 light band removed.
- Browser: hero at 1440 shows no trails behind the H1; toggle visible. Frame-stop past the fold not profiled (headless).

**B3 (2026-12-02)**
- DS-07 / HM-52: `.surface-card` is now `@utility surface-card` (surface fill, `--radius-card`, 1 px ring drawn as `0 0 0 1px var(--card-edge, var(--line))` + `--shadow-card`). `surface-card-link` hover sets `--card-edge` to `--accent-edge`, so the ring turns accent on any card. Used on: bento tiles, service tiles, Feasibility Sprint, testimonials, BookingInline, contact success panel (positive edge), case-study cover + media frames + mobile CTA, WorkReel cover, SkillBag (hover via `[--card-edge:…]`), FlightFallback rows. The extra top-hairline `TopHighlight` spans are gone (the shadow already carries the lip). Hairline-divided grids (ImpactStats, /work "Also built") and the pricing inner card use `rounded-card`; the pricing shell `rounded-bezel`; fields and alerts `rounded-field`; the contact spotlight `rounded-bezel`; the finale panel `rounded-card`.
- Type (DS-14/16/37, G-04): section h2s `text-4xl md:text-5xl` → `text-h2`; page H1s → `text-h1`; metric clamps → `text-stat`; 8rem numbers → `text-mega`; `text-3xl` dropped (Faq/WorkReel/FlightFallback/contact/"Also built" section headings → `text-h2`; Teleprompter, next-project title, MetricCover md → `text-2xl`). All heading `tracking-*` removed outside the Flight internals. Process steps, How I work, What happens next, about tagline, service tile descriptions, FAQ answers → `text-base`. **Kept `text-sm`:** bento blurbs (fixed 13.5rem tiles would clip at 16 px; B5 trims the bento) and stat/proof context lines (meta).
- Sizes in use outside canvas/OG: 12 (`label`/`xs`), 14, 16, 18, 20, 24, `h2`, `h1`, `stat`, `mega` = 10, plus `display` reserved for the hero H1 (B4) = 11.
- DS-09: metrics `text-ink tabular-nums` (case-study results were accent, bento uptime / WorkReel result / sprint credit note / form char counter were positive). `positive` left only on availability dots + text and the form success state. **Left:** FlightCanvas FPS readout (B7).
- DS-10: WorkReel progress `bg-accent-solid` → `bg-accent`; every other progress fill was already `bg-accent`. Flight rail and filter pills are B7.
- DS-11: MetricCover category label violet → `text-ink-dim`; bento API dot cyan → accent. Kept the violet hub node in the bento agent graph (decorative SVG motif). FlightFallback tag (violet) and metric (cyan) untouched: B7 owns Flight colour roles.
- DS-32: SectionLabel, TrustedBy, SkillBag group, case-study "Next project", error/404 eyebrows, bento status → DM Sans `text-label font-medium uppercase text-ink-dim` (0.1em from the token). Mono kept only on numbers, the email links and the error digest. SectionLabel budget holds (home 2 of 10 sections; /services 1 visible while Faq and Sprint are empty).
- DS-28: `svg.lucide { stroke-width: 1.75 }` in base (CSS beats the attribute), explicit `strokeWidth` props removed; every lucide/brand icon is `size-(--icon-sm|md|lg)`. **Left:** the ImpactStats arrow (`size-8 lg:size-10`, sized to the mega numerals) and HoloCard (B7).
- DS-30 / HM-53: `@utility section-y` (6/8 rem: FeaturedWork, Bento, Process, TechStack, CTA, Faq, services coverage) and `section-y-tight` (4/5 rem, new `--section-y-tight(-lg)` tokens: ImpactStats, Testimonials). Page-level bottoms use `pb-(--section-y)`.
- DS-31: `@utility measure` (65ch) on case-study paragraphs, built list, narrative, legal paragraphs, FlightFallback descriptions. FlightFallback is `max-w-7xl` with the list `max-w-5xl`, so it shares a left edge with "Also built". **Not done:** the notes article keeps `max-w-[68ch]` (B9 "notes measure fixed").
- Remaining arbitrary sizes (`grep -rhoE "text-\[[0-9c][^]]*\]" app components --include=*.tsx | sort | uniq -c`):
  - `text-[clamp(2.75rem,8vw,4.9rem)]` Hero H1: G-02 is B4 (move to `text-display` there).
  - `text-[clamp(38px,5.4vw,84px)]` FlightStage, `text-[13px]` ×2, `text-[13.5px]` ×2, `text-[17px]`, `text-[21px]`, `text-[22px]` and stock `text-5xl` in HoloCard: Flight internals, B7 (FL-11, 12 px floor).
  - `text-[clamp(2.5rem,11vw,8rem)]` ParticleFinale wordmark: the ghost the particle canvas settles into; `text-mega` (min 3.5rem, 1rem + 10vw) would overflow "LET'S BUILD" at 375 and 640.
  - `text-[34vw]` / `md:text-[22vw]` WorkReel watermark: decorative CSS-generated content; the reel goes in B5.
  - Also below the floor: AvailabilityBadge ring text (8.5 px in an SVG viewBox, aria-hidden, footer). Leave for B4 (it is the spinning badge).
- **Look at in the browser:** card rings/shadows on bento, services, testimonials, SkillBag and FlightFallback rows (hover ring turns accent); the home rhythm (stats + testimonials tighter); case-study results now white; H1 sizes on /about, /services, /contact (KineticHeadline at `text-h1`), 404/error; Teleprompter at 24 px; ParticleFinale and FlightFallback at 375; footer CTA now `text-h2` (was up to 60 px).
- Lead browser pass: bento tiles overflowed their fixed 13.5rem rows (Applied ML icon clipped, pipeline lanes under the Document AI text). Fixed with HM-40 now: `lg:auto-rows-[minmax(13.5rem,auto)]`, and the PipelineFlow/ApiPulse motifs moved from absolute overlays into normal flow above the text.

**B4 (2026-12-02)**
- **Deleted:** `ScrambleText`, `KineticHeadline`, `MagneticButton`, `Marquee` (section + `hero.marquee` data, HM-23), `Counter` (HM-26, CS-02/03: case-study results use `formatStat`, ImpactStats prints the value), `VelocityText` (HM-24), `RevealText` (every h2, the case-study H1 (CS-08), 404/error H1 are plain), `ClipReveal` (HM-41: bento, How I work and services tiles → FadeUp; pricing has no reveal, CV-12). `ScrambleTextPlugin` dropped from the lazy GSAP chunk; `useVelocityFrame` removed.
- **One reveal:** `FadeUp` = opacity + 8 px, 400 ms, `power3.out`, `top 90%`, once; `stagger` is now a boolean (50 ms); `delay`/`start` props gone. It skips itself when the element is already above 90% of the viewport at mount, so nothing above the fold blinks on hydration (CV-13). Above the fold: `.anim-rise` = 8 px, 500 ms, `--ease-out-strong` (hero 0/.06/.12/.18; /contact sub + list .06/.12; /services sub).
- **Hero (G-02, HM-13…19):** H1 `max-w-[17ch] text-display`, wrapper `max-w-2xl` and the line masks gone; CTA row `max-w-2xl flex-col sm:flex-row`, buttons `w-full sm:w-auto`; proof strip `max-w-2xl`. Syne 700 metrics: at 84 px (≥1280) line 1 ≈ 755 px, line 2 ≈ 803 px, 17ch ≈ 1054 px, so two lines at 1280/1440/1920; at 375 each line wraps (44 px floor of `text-display`, as before). Letter spans are server-rendered in `Hero.tsx` (`[data-hero-letter]`, React owns them; side effect: no pair kerning in the H1 on any device, it was already lost on desktop after the old client split). `HeroHeadlineKinetic`: settle 830 → 700 in ≤400 ms (200 ms per letter, stagger ≤8 ms), pointermove only while the H1 intersects, ignored >200 px from its centre, `pointerleave` on `<html>`, re-pin on ResizeObserver + `fonts` `loadingdone`. Drift: opacity .55 / −4% / 30–100vh, no `will-change`. Availability dots static (hero, contact, mobile menu).
- **Cut loops:** CTA orbs static (HM-47); bento agent graph + pipeline lanes hover-only, icon lift gone (HM-36/38); ServiceMotif paused unless the tile is hovered or holds focus (`.service-motif` in globals.css, CV-34); footer AvailabilityBadge ring no longer spins (not in the finding list; "no loop beside text"); its 8.5 px ring text is unchanged.
- **Tuned:** Process `top 88%`, 8 px, .45 s, stagger .06, fill .6 s, `once`, imports `@/lib/gsap` (HM-42 done here); Teleprompter fully lit at 40% of its travel (start `top bottom`, end = start + 0.4·(vh + h)); velocity bus stops its ticker at rest (one final 0, restarts on scroll); hover transitions on the about photo and SkillBag → 150 ms; header dot 200 ms `ease-out-strong` (G-09); case-study indicator = 1 px bar with `translateY + scaleY`, first placement instant, transition `motion-safe` only (CS-20, DS-19).
- **Mobile menu (G-06):** opaque `bg-canvas` (no blur, `material-sheet` removed), one 200 ms fade for the whole sheet (no per-link stagger), 150 ms `anim-fade-out` exit while `inert`; reduced motion closes instantly.
- **ScrollProgress (HM-54, FL-15):** removed from the layout; now a server component with a CSS `animation-timeline: scroll(root)` bar, rendered only on case studies and notes articles (hidden where scroll timelines are unsupported). Nothing on home, /work, /about, /services, /contact.
- **LineDraw** only on /about and 404; services growth rings and the error page rings are static SVG. ScrubReveal kept on case-study results. `--dur-1/2/3`, marquee / pulse-dot / orb / hero-caret / hero-float / bento-stream / char-rise CSS removed; ken-burns `will-change` removed (HM-55).
- **Footer:** CTA is a plain `text-h2 font-bold` (KineticHeadline rendered it at 500), email plain mono text.
- **Left for later:** TechStack spotlight (HM-46, B5), WorkReel pin + parallax + `will-change` (B5), bento glow/motif matching (HM-37, B5), Flight internals (B7).
- **ScrollTriggers on home:** 6 outside the reel (FadeUp ×5: ImpactStats ×2, Bento, TechStack, CTA; Process ×1) + WorkReel up to 10 at ≥768 px (pin + 3 parallaxes × 3 panels). After B5 removes the reel: 6.

**B5 (2026-12-02)**
- Home order per §7: Hero (client names as one quiet "Clients" line under the proof strip) → Selected work (static 2×2 of all 4 featured, insurance payer included; whole card links, link name = title) → Results → Testimonials → What I build → Process → CTA. WorkReel and TrustedBy deleted (`trustedBy` data kept). TechStack deleted too: /about's SkillBag toolkit already covers it.
- Copy (Q7): H1 "I build voice agents, document AI and ML" / "that run in production." (3 visual lines at ≥1280 because line 1 is long; reads fine, flagged to Jay). Proof labels, "Selected work", "Results from production", "What I build", "How a project runs", CTA "Tell me what you're building." / "I reply within 24 hours." with booking primary (site-wide CTABanner).
- HM-39: bento tiles link to `/services#agents|llm-document-ai|applied-ml` (`Service.anchor`). OG card headline 76 px to fit the longer line.
- Browser: home 6,173 px at 1440, CLS 0 at every width (the `.reel-root` pin is gone), 6 ScrollTriggers.

**B7 (2026-12-02)**
- `runwayVh(n)` = min(50n + 40, 55n) in `path.ts`: /work 1180vh → 740vh (10,620 → 6,660 px at 900 for 14 items); new path test pins it.
- HUD fades over the last 5% (`data-flight-hud`), boot overlay + CSS deleted (canvas fades in 200 ms, 1.5 s safety). Filters are `Chip variant="filter"` in one row (the old row was squeezed by `left-1/2 -translate-x-1/2` to 50% width) with a "View as list" secondary button (`data-flight-list="open"` keeps the list visible). The list repeats the filter for phones and shows `metricLabel`.
- Active-card glow only (24 px/25%), ignite flash 40 px/500 ms from token colours, ignite at ≥80% on-screen; rail numerals on hover/focus; no cyan/violet in flight UI (canvas only); copy in `flightCopy`.
- Q1: /about uses the new `components/about/CareerTimeline.tsx` (static vertical timeline, GSAP `scaleY` progress line, static under reduced motion). The `epoch` variant and loss figures are gone.
- Browser: /work filters one row at 1440, card text legible; /work 375 filters + labels; /about timeline clean. Phones show text metrics (e.g. BobiHealth "AI companion across chat and voice") in mono at 18 px: acceptable, could switch to body font later.

**B8 (2026-12-02)**
- /services order: What I build → Ways to work together (tiers + "Not sure which fits?" booking row + hidden sprint) → How it starts (`components/contact/WhatNext.tsx`) → FAQ (hidden until answered) → Testimonials → CTA. H1 "How I can help".
- Tiers: `price` → `model` (a small label, not styled as a price); `fromPrice` / `timeline` render only once set (Q8). Advisory CTA "Ask about advisory" ("Book" only on BookingButton); AI Lead keeps "Most requested" (Q5), CTA "Discuss an AI lead role".
- Contact: `?plan=` maps to `contact.plans` (engagement sent and whitelisted server-side, may set the project type, never the budget). Server errors return codes → `contact.errors` copy (mailto + WhatsApp, "your message is still here"). Honeypot `hp_ref` with password-manager ignore attrs; a submit under 3 s asks to resend (no silent drop; test added). Empty email → "Enter your email."; "Prefer a call?" booking ghost button by the intro; reply time stated once; finale band has booking + "Back to the form", 40vh on phones.
- BookingButton: in-flight guard, spinner + `aria-busy` after 300 ms, Calendly prefetch on hover/focus. Popup makes the page `inert`; GDPR banner shown (Q6). Inline calendar 1000 px tall below sm (check on a real phone).
- Lead browser pass: empty submit focuses Name with 5 inline errors, bad email message, no POST; `?plan=lead` → type "AI Lead / Architecture", budget empty. Success / server-error states not exercised (would send).

**B9 (2026-12-02)**
- CS-R1 "Outcome" strip under the meta row (≤4 results, or the `result` line). Without a cover file the hero cover box is skipped (it repeated the strip); a real cover is a plain `<Image priority className="ken-burns">`, alt `coverAlt ?? ""`. Lead fix: outcome/results stats top-aligned (`flex-col-reverse justify-end`).
- Next-project thumbnail = `MetricCover size="sm" decorative`; CTABanner ends every case study (mobile "Building something similar?" card removed).
- CS-35 per-project OG alt via `generateImageMetadata`: URL is now `/work/<slug>/opengraph-image/card` (JSON-LD updated), rendered on first request and cached, not prerendered (returns 200 image/png).
- CS-09 build guard against "[JAY" in published notes; one long-form style (`longformText`); notes `max-w-3xl` + measure on body; neutral draft styling; latent media: `video.captions` → `<track>`, diagrams link to full size. `FlowImage`/`FlowImageCanvas` deleted (no users left).

**B10 (2026-12-02)**
- Every visible string in app/components now comes from content.ts (new: `nav`, `errorPages`, `uiCopy.*`, `sections.aboutPage.*`, more `flightCopy.*`); breadcrumbs use `nav.pages`; data/work.ts copy moved to `flightCopy`.
- Sentence case everywhere (buttons, headings, labels, eyebrows stored lowercase and uppercased by CSS, project/note/service/capability titles, categories, contact project types). Role names "AI Lead"/"Team Lead" and engagement names "AI Build"/"AI Lead"/"AI Feasibility Sprint" stay capitalised.
- No em dashes outside comments; ranges use an en dash with no spaces ("2025–Now", "July 2025–present"). `contentDates` bumped to 2026-12-02.
- Left on purpose: the canvas "LET'S BUILD" wordmark, the internal email template and subject, a client's own "!" in a testimonial.

**B11 (2026-12-02)**
- 20 sitemap routes + 404 × 375/768/1440/1920: no overflow, no console errors, CLS < 0.02, no visible text < 12 px. /work's H1 is visually hidden on desktop by design (B0 FL-03; the flight intro shows the heading text).
- Reduced motion (375/1440, 6 routes) clean. Keyboard: every tab stop gets the 2 px outline; stretched-link cards outline the whole card.
- Lighthouse in `plan.md` §7: mobile P 93–95, A/BP 100 everywhere, CLS 0. Fixed during B11: rail button names start with the visible numeral ("03 Fly to station: …", WCAG 2.5.3).
- **Open (Q8, Jay):** tier prices/timelines, FAQ answers, Feasibility Sprint price, screenshots/diagrams. Everything else in this plan is done; this file can be reduced to the Q8 list once the branch is merged.

