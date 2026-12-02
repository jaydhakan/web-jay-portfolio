import Link from "next/link";
import type { FlightItem } from "@/lib/flight/types";
import { SectionLabel } from "@/components/ui/SectionLabel";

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
 *   - anyone who followed the "Skip the flight" link
 */
export function FlightFallback({
  id,
  items,
  eyebrow,
  heading,
  blurb,
  headingLevel = "h2",
}: {
  id: string;
  items: FlightItem[];
  eyebrow: string;
  heading: string;
  blurb: string;
  /** h1 on /work (the page's only h1, FL-03); h2 when the page owns an h1. */
  headingLevel?: "h1" | "h2" | "h3";
}) {
  const Heading = headingLevel;
  const Item = headingLevel === "h1" ? "h2" : headingLevel === "h2" ? "h3" : "h4";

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

      <ul className="mt-11 flex max-w-5xl flex-col gap-2.5">
        {items.map((item) => {
          const href = item.variant === "epoch" ? null : item.href;
          const body = (
            <>
              <span className="shrink-0 font-mono text-label font-semibold tabular-nums text-ink-dim">
                {item.num}
              </span>
              <span className="min-w-[240px] flex-1">
                <span className="mb-1.5 block text-label font-semibold uppercase text-accent-violet">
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
                <span className="basis-full font-mono text-base font-semibold tabular-nums text-accent-cyan sm:basis-auto sm:shrink-0">
                  {item.metric}
                </span>
              )}
            </>
          );

          const shell =
            "flex flex-wrap items-baseline gap-x-6 gap-y-3 surface-card px-6 py-5";

          return (
            <li key={item.id}>
              {href ? (
                <Link
                  href={href}
                  className={`${shell} surface-card-link`}
                >
                  {body}
                </Link>
              ) : (
                <div className={shell}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
