import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { FlightItem } from "@/lib/flight/types";
import { flightCopy } from "@/data/content";
import { cn } from "@/lib/utils";

/**
 * One hologram card — the DOM half of a beacon.
 *
 * POSITIONING: the host <div> is moved every frame by the engine (transform +
 * opacity + a quantised blur), which is why it carries no layout classes of its
 * own and why `contain: layout style` is set — a card can never dirty the rest
 * of the page's layout.
 *
 * ACCESSIBILITY: the whole card layer is aria-hidden and every interactive
 * element inside it is tabIndex={-1}. This is deliberate. These cards are a
 * DECORATIVE DUPLICATE of <FlightFallback>, which is the real, always-present,
 * correctly-ordered content below the flight. Keyboard and screen-reader users
 * get the list; pointer users can still click a card through to its case study.
 * (aria-hidden is only an a11y violation when it hides FOCUSABLE content — hence
 * the tabIndex.)
 */

type HoloCardProps = {
  item: FlightItem;
  index: number;
};

/**
 * Shared surface: the glass treatment the whole card family uses. Every card
 * floats on `--shadow-float`; only the active card (the engine sets
 * `data-active` on the host) adds a small accent glow, 24px at 25% (FL-16).
 */
const surface =
  "relative overflow-hidden rounded-2xl border border-line bg-[color-mix(in_oklab,var(--surface)_78%,transparent)] " +
  "shadow-float [[data-active]>&]:shadow-[var(--shadow-float),0_0_24px_color-mix(in_oklab,var(--accent)_25%,transparent)] " +
  "backdrop-blur-xl [[data-noglass]_&]:backdrop-blur-none " +
  "[[data-noglass]_&]:bg-[color-mix(in_oklab,var(--surface)_96%,transparent)] " +
  "transition-colors duration-(--duration-hover) hover:border-(--accent-edge)";

export function HoloCard({ item, index }: HoloCardProps) {
  return (
    <div
      data-flight-card={index}
      // Hidden until the engine's first frame places it, so nothing flashes at
      // 0,0 before the loop starts.
      className="pointer-events-auto absolute left-0 top-0 invisible opacity-0 [contain:layout_style]"
    >
      {item.variant === "deep" ? <DeepCard item={item} /> : <LogCard item={item} />}
    </div>
  );
}

function DeepCard({ item }: { item: Extract<FlightItem, { variant: "deep" }> }) {
  return (
    <Link
      href={item.href}
      tabIndex={-1}
      className={cn(surface, "group block w-[min(390px,78vw)] p-7")}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-mono text-label font-semibold uppercase text-ink-dim">
          {item.tag}
        </span>
        <span className="font-mono text-label text-ink-dim">{item.meta}</span>
      </div>

      <p className="mt-3.5 font-display text-stat font-bold tabular-nums text-ink">
        {item.metric}
      </p>
      <p className="mt-1.5 font-mono text-label uppercase text-ink-dim">
        {item.metricLabel}
      </p>

      <h3 className="mt-3 font-display text-xl font-semibold text-ink">
        {item.title}
      </h3>
      <p className="mt-1.5 text-sm text-ink-dim">{item.description}</p>

      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        {flightCopy.readCaseStudy}
        <ArrowUpRight aria-hidden className="size-(--icon-sm) transition-transform duration-(--duration-hover) group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}

function LogCard({ item }: { item: Extract<FlightItem, { variant: "log" }> }) {
  return (
    <Link
      href={item.href}
      tabIndex={-1}
      className={cn(surface, "block w-[min(320px,72vw)] px-6 py-[18px]")}
    >
      <div className="flex items-baseline justify-between gap-2.5">
        <span className="font-mono text-label font-semibold uppercase text-ink-dim">
          {item.tag}
        </span>
        {/* Collapses entirely when the project has no quantified outcome. */}
        {item.metric && (
          <span className="whitespace-nowrap font-mono text-sm font-semibold tabular-nums text-ink">
            {item.metric}
          </span>
        )}
      </div>
      <p className="mt-1.5 font-display text-lg font-semibold text-ink">
        {item.title}
      </p>
    </Link>
  );
}
