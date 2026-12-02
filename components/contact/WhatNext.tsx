import { contact } from "@/data/content";
import { FadeUp } from "@/components/motion/FadeUp";
import { cn } from "@/lib/utils";

/** The three steps after a brief: under the form on /contact (CV-28) and as
    "How it starts" on /services (CV-11). A genuine ordered flow, so the
    numbers are earned. */
export function WhatNext({ heading, id, className }: { heading: string; id: string; className?: string }) {
  return (
    <section aria-labelledby={id} className={cn("border-t border-line pt-14", className)}>
      <h2 id={id} className="font-display text-h2 font-bold text-ink">
        {heading}
      </h2>
      <FadeUp as="ol" stagger className="mt-10 grid gap-8 sm:grid-cols-3">
        {contact.whatNext.map((step, i) => (
          <li key={step.title}>
            <span aria-hidden className="font-mono text-xs tabular-nums text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 font-display text-lg font-semibold text-ink">{step.title}</h3>
            <p className="mt-2 text-base text-ink-dim">{step.desc}</p>
          </li>
        ))}
      </FadeUp>
    </section>
  );
}
