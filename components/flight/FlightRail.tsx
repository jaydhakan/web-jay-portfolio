"use client";

import type { FlightItem } from "@/lib/flight/types";
import { flightCopy } from "@/data/content";

/**
 * Station navigation rail.
 *
 * Real buttons with real labels: this is the one piece of flight chrome that IS
 * in the tab order, because it is the keyboard user's way to fly. Active/near
 * state is painted by the engine (colour + a scaleX tick), never by React
 * state, so scrubbing the rail costs no renders.
 *
 * Touch targets: the engine swaps the vertical padding to 21px on coarse
 * pointers, taking each row past the 44px minimum.
 */
export function FlightRail({
  items,
  onJump,
}: {
  items: FlightItem[];
  onJump: (index: number) => void;
}) {
  return (
    <div
      data-flight-railgroup
      className="absolute right-4 top-1/2 z-[7] flex -translate-y-1/2 flex-col items-end gap-3 md:right-7"
    >
      {items.map((item, i) => (
        <button
          key={item.id}
          type="button"
          data-flight-rail={i}
          onClick={() => onJump(i)}
          aria-label={`${item.num} ${flightCopy.railLabel}: ${item.title}`}
          title={item.title}
          className="group flex cursor-pointer items-center justify-end gap-2.5 border-none bg-transparent py-2.5 pl-4 font-mono text-label font-semibold text-ink-dim transition-colors duration-(--duration-hover) hover:text-ink"
        >
          {/* Hidden at rest; the engine pins it on for the active station, and
              hover/focus reveal it for any station (FL-14). */}
          <span className="opacity-0 transition-opacity duration-(--duration-hover) group-hover:opacity-100 group-focus-visible:opacity-100">
            {item.num}
          </span>
          <span className="block h-0.5 w-10 origin-right scale-x-[0.4] rounded-sm bg-current transition-transform duration-[350ms] ease-out-expo" />
        </button>
      ))}
    </div>
  );
}
