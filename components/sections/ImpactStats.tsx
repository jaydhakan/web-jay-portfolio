import { ArrowRight } from "lucide-react";
import { impact } from "@/data/content";
import { FadeUp } from "@/components/motion/FadeUp";

/**
 * Oversized impact set-piece (P5 / Big Swing 5). Promotes the proof numbers from
 * a quiet row into one bold editorial moment: a featured before -> after
 * transformation in huge tabular figures, then three oversized stats, each
 * *bound to the system it came from* (anti the SaaS hero-metric template). Real
 * numbers only (PRODUCT.md), distinct from the bento's live tile so the home
 * never triple-counts the same figure. Motion: the shared FadeUp only; the
 * numbers are static (counters cut in B4, HM-26).
 */
export function ImpactStats() {
  return (
    <section className="border-y border-line section-y-tight">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="max-w-2xl font-display text-h2 font-bold text-ink">{impact.heading}</h2>
        <p className="mt-4 max-w-xl text-ink-dim">{impact.intro}</p>

        {/* Featured transformation — the signature before -> after. */}
        <FadeUp className="mt-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-baseline gap-4 font-mono tabular-nums leading-none">
              <span className="text-stat font-semibold text-ink-dim line-through decoration-ink-dim/40 decoration-[3px]">
                {impact.transform.from}
              </span>
              <ArrowRight
                aria-hidden
                className="size-8 shrink-0 self-center text-accent lg:size-10"
              />
              <span className="text-mega font-bold text-ink">
                {impact.transform.to.toFixed(impact.transform.decimals)}
                {impact.transform.suffix}
              </span>
            </div>
          </div>
          <div className="max-w-sm lg:pb-3 lg:text-right">
            <p className="font-display text-lg font-semibold text-ink">{impact.transform.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-dim">{impact.transform.context}</p>
          </div>
        </FadeUp>

        {/* Three supporting stats, hairline-divided, oversized + bound to context. */}
        <FadeUp
          as="ul"
          stagger
          className="mt-16 grid gap-px overflow-hidden rounded-card bg-line ring-1 ring-line sm:grid-cols-3"
        >
          {impact.stats.map((stat) => (
            <li key={stat.label} className="bg-canvas p-8 lg:p-10">
              <p className="font-mono text-stat font-semibold text-ink tabular-nums">
                {stat.value}
              </p>
              <p className="mt-5 font-display text-base font-semibold text-ink">{stat.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-dim">{stat.context}</p>
            </li>
          ))}
        </FadeUp>
      </div>
    </section>
  );
}
