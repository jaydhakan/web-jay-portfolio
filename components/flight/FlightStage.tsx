"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { FlightEngine } from "@/lib/flight/engine";
import type { FlightFilter, FlightItem } from "@/lib/flight/types";
import { FlightCanvas } from "@/components/flight/FlightCanvas";
import { FlightHUD } from "@/components/flight/FlightHUD";
import { FlightRail } from "@/components/flight/FlightRail";
import { HoloCard } from "@/components/flight/HoloCard";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { flightCopy } from "@/data/content";
import { cn } from "@/lib/utils";

/**
 * The Flight — orchestrator.
 *
 * LAYOUT (the load-bearing deviation from the design prototype): the prototype
 * owned the whole document — a position:fixed canvas plus a 900vh spacer, with
 * the camera driven by `scrollY / range`. That can only ever be a whole page.
 * Here the flight is a STICKY SECTION instead: the <section> is the scroll
 * runway (its height is set by the engine from the item count) and the sticky
 * child is the stage. The camera reads section-relative progress, so the maths
 * is untouched (fp is still 0..1) and the page keeps its list, "Also built"
 * and CTA around the flight instead of being consumed by it.
 *
 * STATE: React owns STRUCTURE (which cards exist, which filter button is on).
 * The engine owns PRESENTATION (where every card is, every frame). The filter is
 * pushed into the engine imperatively rather than re-rendering the card tree,
 * because rebuilding nine backdrop-filtered nodes mid-flight drops frames.
 */

/** The debug flag cannot change within a session, so the store never notifies. */
const NEVER_CHANGES = () => () => {};

export type FlightStageProps = {
  items: FlightItem[];
  /** Copy for the intro headline. */
  eyebrow: string;
  headline: readonly [string, string];
  /**
   * h2 when the page owns an h1. On /work the intro is a styled `p`: the
   * stage is display:none below 680px, so the page's h1 lives in the list
   * heading instead, which every viewport and screen reader gets (FL-03).
   */
  headingLevel?: "h2" | "p";
  /** Category filter, plus the "View as list" button next to it. */
  filter?: FlightFilter;
  /** Anchor of the fallback list, for the skip link. */
  fallbackId: string;
  className?: string;
};

export function FlightStage({
  items,
  eyebrow,
  headline,
  headingLevel = "h2",
  filter,
  fallbackId,
  className,
}: FlightStageProps) {
  const rootRef = useRef<HTMLElement>(null);
  const engineRef = useRef<FlightEngine | null>(null);
  const [active, setActive] = useState(filter ? filter.options[0] : "All");
  /**
   * "View as list" (FL-08): un-hides the list view (globals.css keeps it
   * visually hidden while the flight runs) and moves focus + scroll there.
   * One-way for the visit: a mouse click elsewhere must not collapse it again.
   */
  const [listOpen, setListOpen] = useState(false);
  const showList = useCallback(() => {
    setListOpen(true);
    requestAnimationFrame(() => {
      const list = document.getElementById(fallbackId);
      if (!list) return;
      list.focus({ preventScroll: true });
      list.scrollIntoView({ block: "start" });
    });
  }, [fallbackId]);

  /**
   * Dev FPS overlay flag, read from the URL in an effect rather than through
   * useSearchParams.
   *
   * LOAD-BEARING: useSearchParams opts the whole subtree out of prerendering,
   * which meant /work shipped its <h1> only after hydration — no heading for
   * crawlers or no-JS, and the LCP headline gated behind JS. Reading
   * window.location in an effect keeps this page fully static.
   */
  const debug = useSyncExternalStore(
    NEVER_CHANGES,
    () => new URLSearchParams(window.location.search).get("flightdebug") === "1",
    () => false, // server snapshot — the overlay is client-only by definition
  );

  const Heading = headingLevel;

  const jump = useCallback((i: number) => engineRef.current?.jumpTo(i), []);

  /**
   * Deep links: /work#station-3 (or ?station=3) lands the camera on a station.
   *
   * Runs once, deferred past the scroll-to-top Next performs on
   * every navigation — otherwise the restore is immediately
   * undone. Only fires when a station is actually requested.
   */
  useEffect(() => {
    const fromHash = /^#station-(\d+)$/.exec(window.location.hash)?.[1];
    const fromQuery = new URLSearchParams(window.location.search).get("station");
    const raw = fromHash ?? fromQuery;
    if (!raw) return;
    const index = Number(raw) - 1;
    if (!Number.isInteger(index) || index < 0 || index >= items.length) return;

    // Two rAFs past the route-reset, then a beat for the engine's deferred
    // build (it defers 32ms so a throwing build can still clear the overlay).
    let t = 0;
    const r1 = requestAnimationFrame(() => {
      const r2 = requestAnimationFrame(() => {
        t = window.setTimeout(() => engineRef.current?.snapTo(index), 120);
      });
      frames.push(r2);
    });
    const frames: number[] = [r1];
    return () => {
      for (const f of frames) cancelAnimationFrame(f);
      clearTimeout(t);
    };
    // Mount-only: a later hash change is handled by the browser, and re-running
    // would yank the camera while the user is flying.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * Keep the URL pointed at the station in view, so the address bar is always
   * shareable. replaceState (never pushState) — flying must not fill the
   * history stack with nine entries you then have to back out of. Outside the
   * station span (`null`: the intro, below the flight, off-screen) the hash is
   * cleared, so a reload there stays where the reader was (FL-01).
   */
  const onStation = useCallback((index: number | null) => {
    const hash = index === null ? "" : `#station-${index + 1}`;
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}${hash}`);
    }
  }, []);

  return (
    <section
      ref={rootRef}
      // Height is set by the engine from the item count (and collapsed to 0
      // below the flight breakpoint), so it can never be wrong for a dataset.
      data-flight-list={listOpen ? "open" : undefined}
      className={cn("relative", className)}
    >
      {/* Visible-on-focus skip link — the first focusable element in the flight. */}
      <a href={`#${fallbackId}`} className="skip-link">
        {flightCopy.skipLink}
      </a>

      <div
        data-flight-stage
        className="sticky top-0 h-[100dvh] w-full overflow-hidden"
      >
        {/* Nebula: a pure-CSS field behind the canvas, parallaxed on the
            compositor by the engine. Costs nothing per frame and is also the
            reduced-motion / build-failed backdrop. */}
        <div
          data-flight-nebula
          aria-hidden
          className="flight-fallback pointer-events-none absolute inset-0 z-0 will-change-transform"
        />

        <FlightCanvas
          rootRef={rootRef}
          items={items}
          filter={active}
          onStation={onStation}
          engineRef={engineRef}
          debug={debug}
        />

        {/* Intro: cross-faded out across the LEAD window by the engine. */}
        <div
          data-flight-intro
          className="absolute inset-0 z-[5] flex flex-col items-center justify-center px-10 pb-10 pt-26 text-center"
        >
          <p className="mb-4 text-label font-medium uppercase text-ink-dim">
            {eyebrow}
          </p>
          {/* Solid colours only (FL-11): the second line steps down to ink-dim. */}
          <Heading className="m-0 font-display text-h1 font-bold text-ink">
            {headline[0]}
            <br />
            <span className="text-ink-dim">{headline[1]}</span>
          </Heading>
          <p className="mt-8 text-[0.8125rem] text-ink-dim">{flightCopy.hint}</p>
        </div>

        {/* Card layer. aria-hidden + tabIndex={-1} inside: a decorative
            duplicate of the fallback list (see HoloCard). */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-[6]">
          {items.map((item, i) => (
            <HoloCard key={item.id} item={item} index={i} />
          ))}
        </div>

        <FlightRail items={items} onJump={jump} />
        <FlightHUD count={items.length} />

        {/* Category filter + "View as list" (/work only). One row at 1440
            (FL-12); the engine measures its bottom edge and keeps every card
            below it, so it never sits over a card. */}
        {filter && (
          <div
            data-flight-filters
            className="absolute inset-x-6 top-20 z-[8] flex flex-wrap items-center justify-center gap-2 md:inset-x-24"
          >
            <div role="group" aria-label={filter.label} className="flex flex-wrap justify-center gap-2">
              {filter.options.map((option) => (
                <Chip
                  key={option}
                  variant="filter"
                  pressed={option === active}
                  onClick={() => setActive(option)}
                >
                  {option}
                </Chip>
              ))}
            </div>
            <Button variant="secondary" size="sm" onClick={showList} className="ml-2 min-h-11">
              {flightCopy.viewAsList}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
