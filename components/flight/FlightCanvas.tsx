"use client";

import { useEffect, useRef } from "react";
import { FlightEngine } from "@/lib/flight/engine";
import type { FlightItem } from "@/lib/flight/types";

/**
 * The canvas + the engine's lifetime.
 *
 * This component is a LIFECYCLE WRAPPER, nothing more: it renders the <canvas>,
 * constructs the engine once, and tears it down on unmount. All rendering lives
 * in lib/flight/engine.ts.
 *
 * SCROLL: native window scroll. Jumps pass an explicit behavior, because the
 * page sets CSS `scroll-behavior: smooth` (motion allowed) and an "immediate"
 * snap must not glide.
 *
 * The engine is created ONCE per mount and is deliberately NOT re-created when
 * `filter` changes — the filter is pushed in imperatively. Re-creating it would
 * rebuild every beacon and restart the flight mid-scroll.
 */
export function FlightCanvas({
  rootRef,
  items,
  filter,
  onStation,
  engineRef,
  debug,
}: {
  rootRef: React.RefObject<HTMLElement | null>;
  items: FlightItem[];
  filter: string;
  onStation?: (index: number | null, item: FlightItem | null) => void;
  engineRef?: React.RefObject<FlightEngine | null>;
  debug?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const debugRef = useRef<HTMLDivElement>(null);

  // Latest-value refs, declared and synced BEFORE the mount effect that closes
  // over them. The engine reads them lazily every frame, so neither a new
  // callback identity can re-create the engine — and
  // re-creating it would rebuild every beacon and restart the flight mid-scroll.
  const onStationRef = useRef(onStation);
  useEffect(() => {
    onStationRef.current = onStation;
  });

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const engine = new FlightEngine({
      root,
      canvas,
      items,
      getScroll: () => window.scrollY,
      scrollTo: (y, immediate) =>
        window.scrollTo({ top: y, behavior: immediate ? "instant" : "smooth" }),
      onStation: (i, item) => onStationRef.current?.(i, item),
      getDebugEl: () => debugRef.current,
    });
    if (engineRef) engineRef.current = engine;
    // Dev affordance, gated behind ?flightdebug=1 alongside the FPS overlay:
    // exposes the live engine for poking at frame counts / park state.
    const devFlag =
      new URLSearchParams(window.location.search).get("flightdebug") === "1";
    if (devFlag) (window as unknown as { __flight?: FlightEngine }).__flight = engine;
    engine.mount();

    return () => {
      engine.destroy();
      if (engineRef) engineRef.current = null;
      if (devFlag) delete (window as unknown as { __flight?: FlightEngine }).__flight;
    };
    // `items` is a module-level constant per route; `debug` is a static query
    // read. Neither changes across a mount, and re-running would restart the
    // flight mid-scroll.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Push the filter in imperatively — no rebuild, no re-render of the cards.
  useEffect(() => {
    engineRef?.current?.setFilter(filter);
  }, [filter, engineRef]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        // Fades in over the nebula on the engine's first frame (FL-10).
        className="absolute inset-0 z-0 block size-full opacity-0 transition-opacity duration-(--duration-ui) ease-out"
      />
      {debug && (
        <div
          ref={debugRef}
          aria-hidden
          className="pointer-events-none absolute right-3 top-20 z-20 rounded-md bg-black/70 px-2.5 py-1.5 font-mono text-label tabular-nums text-positive"
        />
      )}
    </>
  );
}
