"use client";

import { useEffect } from "react";

/**
 * Kinetic-weight enhancer for the hero H1 (kept per Q3). Hero.tsx renders the
 * H1 server-side already split into `[data-hero-letter]` spans (HM-13), so this
 * never touches the markup: it only writes inline `width` and
 * `font-variation-settings` on those spans. No-JS / reduced motion / touch keep
 * the plain, fully legible headline.
 *
 * Desktop fine-pointer + motion-safe only:
 *  - A one-shot weight settle once the font is ready (bold -> rest, left to
 *    right), finished within 400 ms in total (HM-14).
 *  - Then each letter's Syne `wght` follows the cursor's distance (a bold wave).
 *    The pointermove listener is attached only while the H1 is on screen, and
 *    moves more than 200 px above or below the H1's centre are ignored (HM-12).
 *  - Leaving the document resets the wave (`pointerleave` on the root, HM-11;
 *    `pointerout` on window bubbled from every element and stuttered).
 *
 * Each letter is pinned to its rest width so the wave thickens glyphs in place
 * and never reflows the line. Widths are re-pinned when the H1 resizes and when
 * any font finishes loading.
 */
const REST = 700; // matches the H1's CSS font-bold, so the JS handoff is seamless
const PEAK = 830;
const SIGMA = 90; // px falloff radius of the cursor wave
const BAND = 200; // px above/below the H1 centre where the cursor still counts
const SETTLE_TOTAL = 400; // ms, whole left-to-right settle
const SETTLE_DUR = 200; // ms, each letter's own transition during the settle
const WAVE_TRANSITION = "font-variation-settings 300ms cubic-bezier(0.23,1,0.32,1)";

export function HeroHeadlineKinetic() {
  useEffect(() => {
    const fine =
      window.matchMedia("(pointer: fine)").matches &&
      window.matchMedia("(hover: hover)").matches;
    const motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || !motionOK) return; // mobile / reduced motion keep the static H1

    const h1 = document.querySelector<HTMLElement>("[data-hero-h1]");
    const letters = h1 ? Array.from(h1.querySelectorAll<HTMLElement>("[data-hero-letter]")) : [];
    if (!h1 || !letters.length) return;

    let cancelled = false;
    let settled = false;
    let listening = false;
    let waveOn = false;
    let raf = 0;
    let repinRAF = 0;
    let settleRAF = 0;
    let settleClear = 0;
    let pendingX = -1;
    let centers: number[] = [];
    let midY = 0; // document-relative vertical centre of the H1

    const setAll = (w: number) => {
      for (const el of letters) el.style.fontVariationSettings = `"wght" ${w}`;
    };

    // Pin each letter to its natural rest-weight width. Reads force one reflow;
    // runs only on build, H1 resize and font loads. Transitions are off while
    // measuring so the widths are the rest weight's, not a mid-wave weight's.
    const repin = () => {
      for (const el of letters) {
        el.style.transition = "none";
        el.style.width = "";
      }
      setAll(REST);
      const widths = letters.map((el) => el.getBoundingClientRect().width);
      letters.forEach((el, i) => (el.style.width = `${widths[i]}px`));
      centers = letters.map((el) => {
        const r = el.getBoundingClientRect();
        return r.left + r.width / 2;
      });
      const r = h1.getBoundingClientRect();
      midY = r.top + window.scrollY + r.height / 2;
      waveOn = false;
      if (settled) for (const el of letters) el.style.transition = WAVE_TRANSITION;
    };
    const scheduleRepin = () => {
      if (settled && !repinRAF) repinRAF = requestAnimationFrame(() => ((repinRAF = 0), repin()));
    };

    const apply = () => {
      raf = 0;
      waveOn = true;
      for (let i = 0; i < letters.length; i++) {
        const d = centers[i] - pendingX;
        const w = Math.round(REST + (PEAK - REST) * Math.exp(-(d * d) / (2 * SIGMA * SIGMA)));
        letters[i].style.fontVariationSettings = `"wght" ${w}`;
      }
    };
    const rest = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (waveOn) setAll(REST);
      waveOn = false;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (Math.abs(e.clientY + window.scrollY - midY) > BAND) return rest();
      pendingX = e.clientX;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    const listen = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      if (on) window.addEventListener("pointermove", onMove, { passive: true });
      else {
        window.removeEventListener("pointermove", onMove);
        rest();
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      listen(entry.isIntersecting);
    });
    const ro = new ResizeObserver(scheduleRepin);
    const root = document.documentElement;

    const build = () => {
      if (cancelled) return;
      repin();

      // One-shot settle: bold -> rest, staggered so the last letter lands by
      // SETTLE_TOTAL. Starts from PEAK without a transition, then eases down.
      const stagger = Math.min(8, (SETTLE_TOTAL - SETTLE_DUR) / Math.max(letters.length - 1, 1));
      for (const el of letters) el.style.transition = "none";
      setAll(PEAK);
      settleRAF = requestAnimationFrame(() => {
        settleRAF = requestAnimationFrame(() => {
          letters.forEach((el, i) => {
            el.style.transition = `font-variation-settings ${SETTLE_DUR}ms cubic-bezier(0.23,1,0.32,1) ${Math.round(i * stagger)}ms`;
            el.style.fontVariationSettings = `"wght" ${REST}`;
          });
        });
      });
      // After the settle: wave transition on, then start listening. The
      // ResizeObserver's first callback re-pins once more, which also covers a
      // font that finished loading during the settle.
      settleClear = window.setTimeout(() => {
        settled = true;
        for (const el of letters) el.style.transition = WAVE_TRANSITION;
        io.observe(h1);
        ro.observe(h1);
        root.addEventListener("pointerleave", rest);
        document.fonts?.addEventListener("loadingdone", scheduleRepin);
      }, SETTLE_TOTAL + 50);
    };

    // Measure after the variable font is ready (widths must be Syne's, not the
    // fallback) so the pinning is correct.
    if (document.fonts?.ready) void document.fonts.ready.then(build);
    else build();

    return () => {
      cancelled = true;
      listening = false;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(repinRAF);
      cancelAnimationFrame(settleRAF);
      window.clearTimeout(settleClear);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", rest);
      document.fonts?.removeEventListener("loadingdone", scheduleRepin);
    };
  }, []);

  return null;
}
