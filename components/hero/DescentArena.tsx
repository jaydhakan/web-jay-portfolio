"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Pause } from "lucide-react";
import { arena } from "@/data/content";
import { useGovernedCanvas } from "@/lib/webgl-governance";
import { cn } from "@/lib/utils";

const DescentArenaCanvas = dynamic(() => import("./DescentArenaCanvas"), { ssr: false });

/**
 * Page-wide mount gate for THE DESCENT ARENA (plan.md) — home's one canvas: a live,
 * playable gradient-descent loss landscape fixed behind the whole route. Optimizer
 * probes are always descending it and the cursor deforms the objective. Past the fold
 * the camera pulls up, the arena dims into quiet contour cartography behind the rest
 * of the page, and rendering stops (HM-01).
 *
 * Same governed contract as the old LatentField mount: the static iridescent poster
 * (`.hero-fallback`) is ALWAYS painted (SSR / first paint / reduced-motion / mobile /
 * no-WebGL); the canvas (desktop + motion + WebGL + armed) fades in over it;
 * `aria-hidden` + `pointer-events-none` (interaction arrives via window listeners —
 * the DOM page stays authoritative); at most one page-wide canvas per route.
 *
 * "Pause motion" (WCAG 2.2.2) lives OUTSIDE the inert layer: absolutely positioned
 * against the initial containing block, i.e. the bottom-right of the hero fold. It
 * only exists while the live canvas does (poster users have nothing to pause), and
 * the choice persists in localStorage.
 */
const PAUSE_KEY = "arena-motion-paused";

function readPaused(): boolean {
  try {
    return window.localStorage.getItem(PAUSE_KEY) === "1";
  } catch {
    return false;
  }
}

export function DescentArena() {
  const { ref, show } = useGovernedCanvas<HTMLDivElement>({
    profile: "desktop-motion",
    arm: true,
  });
  const [paused, setPaused] = useState(() => (typeof window === "undefined" ? false : readPaused()));

  const toggle = () => {
    const next = !paused;
    setPaused(next);
    try {
      window.localStorage.setItem(PAUSE_KEY, next ? "1" : "0");
    } catch {
      // Storage blocked (private mode etc.): the toggle still works for this visit.
    }
  };

  return (
    <>
      <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        {/* Static iridescent poster — load / RM / mobile / no-WebGL state. */}
        <div className="hero-fallback absolute inset-0" />
        {show && (
          <>
            <div className="absolute inset-0 animate-[fade-in_600ms_var(--ease-out-strong)_both]">
              <DescentArenaCanvas paused={paused} />
            </div>
            {/* Contrast guard: a thin base scrim over the LIVE arena so emissive glow
                never drops body copy below AAA (DOM/text stays authoritative). */}
            <div className="absolute inset-0 bg-canvas/25" />
          </>
        )}
        {/* Cinematic vignette + depth — always painted (poster AND live), so the arena
            reads as deep cartography seated behind the content. Static CSS only. */}
        <div
          className="absolute inset-0 [background:radial-gradient(135%_115%_at_50%_36%,transparent_50%,oklch(14.5%_0.012_278/0.55)_100%),linear-gradient(to_bottom,oklch(14.5%_0.012_278/0.45)_0%,transparent_14%,transparent_82%,oklch(14.5%_0.012_278/0.5)_100%)]"
        />
      </div>
      {show && (
        <button
          type="button"
          aria-pressed={paused}
          onClick={toggle}
          className={cn(
            "focus-pill absolute bottom-6 right-6 z-(--z-raised) inline-flex min-h-9 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-[color,background-color,border-color] duration-(--duration-hover)",
            paused
              ? "border-(--accent-edge) bg-(--accent-subtle) text-accent"
              : "border-line-control bg-canvas/60 text-ink-dim hover:text-ink",
          )}
        >
          <Pause aria-hidden className="size-(--icon-sm)" />
          {arena.pauseMotion}
        </button>
      )}
    </>
  );
}
