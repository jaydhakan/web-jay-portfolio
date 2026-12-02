import { Fragment } from "react";
import { hero, siteConfig, trustedBy } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { BookingButton } from "@/components/booking/BookingButton";
import { HeroHeadlineKinetic } from "@/components/sections/HeroHeadlineKinetic";

/**
 * Left-aligned full-viewport hero (DESIGN.md: never centered). The copy column
 * (availability badge, two-line H1, subheading, CTA pair, credibility proof strip)
 * holds the LEFT; the right half of the fold belongs to THE DESCENT ARENA (the
 * page-wide canvas behind this transparent section, see plan.md) — a live
 * gradient-descent run the visitor can perturb and seed. The old static "console"
 * mock was removed: a real system replaced the picture of one.
 *
 * All copy is server-rendered. The H1 (LCP) paints in place with no entrance;
 * the rest rises with the CSS `.anim-rise` (8 px, 500 ms, delays 0/.06/.12/.18).
 */

/**
 * One H1 line, pre-split into per-letter spans on the server (HM-13) so React
 * owns the markup HeroHeadlineKinetic animates. Words are `whitespace-nowrap`
 * groups so a line can only wrap between words.
 */
function HeadlineLine({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <span data-hero-line className="block">
      {words.map((word, wi) => (
        <Fragment key={wi}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((ch, ci) => (
              <span key={ci} data-hero-letter className="inline-block text-center">
                {ch}
              </span>
            ))}
          </span>
          {wi < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}
export function Hero() {
  return (
    // Top-aligned, not vertically centred: when the web fonts swap in and the
    // copy re-wraps, a centred block jumps as a whole (lab CLS ~0.3 on desktop).
    // Anchored to the top, only the lines below a re-wrapped line can move.
    <section className="relative isolate flex min-h-[100dvh] items-start overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-6 pb-16 pt-28 lg:pt-[clamp(7rem,14vh,10rem)]">
        <div className="hero-parallax">
          <div>
            <p className="anim-rise flex items-center gap-2.5 text-sm font-medium text-positive">
              <span aria-hidden className="size-2 rounded-full bg-positive" />
              {siteConfig.availabilityNote}
            </p>

            {/* H1 ships server-rendered at opacity:1 in final position: it is the
                LCP element. Two designed lines (G-02); the letter spans are the
                hook for the kinetic letter-weight effect (HeroHeadlineKinetic). */}
            <h1
              data-hero-h1
              className="mt-6 max-w-[17ch] font-display text-display font-bold text-ink"
            >
              <span className="sr-only">
                {hero.h1Line1} {hero.h1Line2}
              </span>
              <span aria-hidden className="block">
                <HeadlineLine text={hero.h1Line1} />
                <HeadlineLine text={hero.h1Line2} />
              </span>
            </h1>
            <HeroHeadlineKinetic />

            <p
              className="anim-rise mt-6 max-w-lg text-base leading-relaxed text-ink-dim sm:text-lg"
              style={{ animationDelay: "0.06s" }}
            >
              {hero.subheading}
            </p>

            <div
              className="anim-rise mt-10 flex max-w-2xl flex-col gap-4 sm:flex-row sm:items-center"
              style={{ animationDelay: "0.12s" }}
            >
              {siteConfig.bookingUrl ? (
                <>
                  <BookingButton size="lg" className="w-full sm:w-auto" />
                  <Button href={hero.ctaPrimary.href} variant="secondary" size="lg" className="w-full sm:w-auto">
                    {hero.ctaPrimary.label}
                  </Button>
                </>
              ) : (
                <>
                  <Button href={hero.ctaPrimary.href} size="lg" className="w-full sm:w-auto">
                    {hero.ctaPrimary.label}
                  </Button>
                  <Button href={hero.ctaSecondary.href} variant="secondary" size="lg" className="w-full sm:w-auto">
                    {hero.ctaSecondary.label}
                  </Button>
                </>
              )}
            </div>

            {/* Credibility proof — visible on every breakpoint (the console is xl+
                only, so this carries the proof on mobile/tablet). */}
            <ul
              className="anim-rise mt-12 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4"
              style={{ animationDelay: "0.18s" }}
            >
              {hero.proof.map((metric) => (
                <li key={metric.label}>
                  <p className="font-mono text-2xl font-semibold leading-none tabular-nums text-ink">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm leading-snug text-ink-dim">{metric.label}</p>
                </li>
              ))}
            </ul>

            {/* Client names as one quiet line under the proof (HM-21/22: the
                standalone TrustedBy strip is gone). Plain text, no logos. */}
            {trustedBy.names.length > 0 && (
              <div
                className="anim-rise mt-8 flex max-w-2xl flex-wrap items-baseline gap-x-4 gap-y-2"
                style={{ animationDelay: "0.18s" }}
              >
                <p id="hero-clients" className="text-label font-medium uppercase text-ink-dim">
                  {trustedBy.label}
                </p>
                <ul aria-labelledby="hero-clients" className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-ink/70">
                  {trustedBy.names.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
