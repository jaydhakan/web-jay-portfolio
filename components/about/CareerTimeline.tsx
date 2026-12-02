"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Chip } from "@/components/ui/Chip";
import type { AboutTimelineItem } from "@/data/about";

/**
 * /about career timeline (FL-19, Q1): year column + one card per milestone,
 * with a single progress line down the left edge, scrubbed to scroll.
 *
 * Static by default: the progress line ships fully drawn, so no-JS and
 * reduced-motion readers get a plain line. With motion allowed, GSAP sets it
 * to scaleY(0) at runtime and scrubs it to 1 as the list passes (transform
 * only, on the compositor). The content is a semantic <ol> with real headings,
 * so the timeline itself is the accessible version; there is no second list.
 */
export function CareerTimeline({
  items,
  eyebrow,
  heading,
  blurb,
}: {
  items: AboutTimelineItem[];
  eyebrow: string;
  heading: string;
  blurb: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 75%",
              end: "bottom 60%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    },
    { scope: listRef },
  );

  return (
    <section aria-labelledby="career-heading" className="pb-(--section-y)">
      <SectionLabel>{eyebrow}</SectionLabel>
      <h2
        id="career-heading"
        className="mt-3 font-display text-h2 font-bold text-ink"
      >
        {heading}
      </h2>
      <p className="mt-3 max-w-md text-base text-ink-dim">{blurb}</p>

      <div ref={listRef} className="relative mt-12 max-w-5xl">
        {/* Track + progress, decorative. Centred on the 1px edge at left-0. */}
        <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-line" />
        <span
          ref={lineRef}
          aria-hidden
          className="absolute inset-y-0 left-0 w-px origin-top bg-accent"
        />

        <ol className="flex flex-col gap-6">
          {items.map((item) => (
            <li
              key={item.id}
              className="relative pl-8 md:grid md:grid-cols-[8rem_1fr] md:gap-8 md:pl-10"
            >
              <span
                aria-hidden
                className="absolute left-0 top-6 size-2 -translate-x-1/2 rounded-full bg-accent ring-4 ring-canvas"
              />
              <p className="mb-2 pt-5 font-mono text-sm font-semibold tabular-nums text-ink-dim md:mb-0">
                {item.period}
              </p>
              <article className="surface-card p-6">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 measure text-base text-ink-dim">
                  {item.description}
                </p>
                {item.connections && item.connections.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {item.connections.map((tag) => (
                      <li key={tag}>
                        <Chip>{tag}</Chip>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
