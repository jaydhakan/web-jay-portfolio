import { testimonials, sections } from "@/data/content";
import { RevealText } from "@/components/motion/RevealText";
import { FadeUp } from "@/components/motion/FadeUp";

/**
 * Real client quotes only (data/content.ts). A large accent quote mark anchors
 * each card instead of review-site stars. Renders nothing if the list is empty.
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <RevealText
          as="h2"
          className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl"
        >
          {sections.testimonials.heading}
        </RevealText>

        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <li
              key={t.name}
              className="flex flex-col rounded-2xl bg-surface p-8 ring-1 ring-line sm:p-10"
            >
              <span aria-hidden className="font-display text-6xl leading-[0.5] text-accent/40">
                &ldquo;
              </span>
              <blockquote className="mt-5 flex-1">
                {/* FadeUp rather than RevealText: SplitText's aria-label is
                    prohibited on a <p> and fails the a11y audit. */}
                <FadeUp as="p" className="text-base leading-relaxed text-ink sm:text-lg">
                  {t.quote}
                </FadeUp>
              </blockquote>
              <footer className="mt-8 border-t border-line pt-5">
                <p className="text-sm font-semibold text-ink">{t.name}</p>
                <p className="mt-0.5 text-xs text-ink-dim">
                  {t.title}, {t.company}
                </p>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
