"use client";

import { useState } from "react";
import Link from "next/link";
import type { FlightFilter, FlightItem } from "@/lib/flight/types";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Chip } from "@/components/ui/Chip";

/**
 * The accessible content.
 *
 * This list is NOT a fallback in the "shown only when things break" sense — it
 * is ALWAYS in the DOM, below the flight, in correct reading order, with real
 * headings and real links. The canvas above it is decorative chrome over the
 * same information.
 *
 * It is therefore what these users actually get, and all of them get everything:
 *   - screen readers and keyboard users (the flight layer is aria-hidden)
 *   - no-JS and crawlers (server-rendered; the canvas never boots)
 *   - < 680px viewports (the engine collapses the flight's runway to zero)
 *   - anyone who followed the skip link or "View as list"
 *
 * The category filter is repeated here (FL-06), so phones can filter too. It
 * hides non-matching rows; the flight's own filter only dims stations.
 */
export function FlightFallback({
  id,
  items,
  eyebrow,
  heading,
  blurb,
  filter,
  headingLevel = "h2",
}: {
  id: string;
  items: FlightItem[];
  eyebrow: string;
  heading: string;
  blurb: string;
  filter?: FlightFilter;
  /** h1 on /work (the page's only h1, FL-03); h2 when the page owns an h1. */
  headingLevel?: "h1" | "h2" | "h3";
}) {
  const Heading = headingLevel;
  const Item = headingLevel === "h1" ? "h2" : headingLevel === "h2" ? "h3" : "h4";
  const all = filter?.options[0];
  const [active, setActive] = useState(all);

  return (
    <section
      id={id}
      // tabIndex so the skip link can move focus here, not just scroll to it.
      tabIndex={-1}
      className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 focus:outline-none"
    >
      <SectionLabel>{eyebrow}</SectionLabel>
      <Heading className="mt-3 font-display text-h2 font-bold text-ink">
        {heading}
      </Heading>
      <p className="mt-3 max-w-md text-base text-ink-dim">{blurb}</p>

      {filter && (
        <div role="group" aria-label={filter.label} className="mt-8 flex flex-wrap gap-2">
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
      )}

      <ul className={`${filter ? "mt-8" : "mt-11"} flex max-w-5xl flex-col gap-2.5`}>
        {items.map((item) => {
          const shown = !active || active === all || item.category === active;
          const body = (
            <>
              <span className="shrink-0 font-mono text-label font-semibold tabular-nums text-ink-dim">
                {item.num}
              </span>
              <span className="min-w-[240px] flex-1">
                <span className="mb-1.5 block text-label font-medium uppercase text-ink-dim">
                  {item.tag}
                </span>
                <Item className="font-display text-xl font-semibold text-ink">
                  {item.title}
                </Item>
                <span className="mt-1.5 block measure text-sm text-ink-dim">
                  {item.description}
                </span>
              </span>
              {item.metric && (
                <span className="flex basis-full flex-col sm:basis-auto sm:shrink-0 sm:items-end sm:text-right">
                  <span className="font-mono text-base font-semibold tabular-nums text-ink">
                    {item.metric}
                  </span>
                  {item.metricLabel && (
                    <span className="mt-0.5 text-xs text-ink-dim sm:max-w-48">
                      {item.metricLabel}
                    </span>
                  )}
                </span>
              )}
            </>
          );

          return (
            <li key={item.id} hidden={!shown}>
              <Link
                href={item.href}
                className="flex flex-wrap items-baseline gap-x-6 gap-y-3 surface-card surface-card-link px-6 py-5"
              >
                {body}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
