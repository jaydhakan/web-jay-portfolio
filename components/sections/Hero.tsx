import { hero, siteConfig } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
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
 * All copy is server-rendered with a CSS entrance (`.anim-rise`); the client
 * islands are the booking button and the magnetic CTA wrapper.
 */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100dvh] items-center overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-6 pt-16">
        <div className="hero-parallax">
          <div className="max-w-2xl">
            <p
              className="anim-rise flex items-center gap-2.5 text-sm font-medium text-positive"
              style={{ animationDelay: "0.05s" }}
            >
              <span aria-hidden className="size-2 animate-pulse-dot rounded-full bg-positive" />
              {siteConfig.availabilityNote}
            </p>

            {/* H1 ships server-rendered at opacity:1 in final position: it is the
                LCP element. [data-hero-line] spans are the hook for the kinetic
                letter-weight effect (HeroHeadlineKinetic). */}
            <h1 className="mt-6 font-display text-[clamp(2.75rem,8vw,4.9rem)] font-bold leading-[1.04] tracking-[-0.03em] text-ink">
              <span className="sr-only">
                {hero.h1Line1} {hero.h1Line2}
              </span>
              <span aria-hidden className="block overflow-hidden pb-[0.12em]">
                <span data-hero-line className="block">{hero.h1Line1}</span>
              </span>
              <span aria-hidden className="block overflow-hidden pb-[0.12em]">
                <span data-hero-line className="block">{hero.h1Line2}</span>
              </span>
            </h1>
            <HeroHeadlineKinetic />

            <p
              className="anim-rise mt-6 max-w-lg text-base leading-relaxed text-ink-dim sm:text-lg"
              style={{ animationDelay: "0.4s" }}
            >
              {hero.subheading}
            </p>

            <div
              className="anim-rise mt-10 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "0.55s" }}
            >
              {siteConfig.bookingUrl ? (
                <>
                  <MagneticButton>
                    <BookingButton size="lg" />
                  </MagneticButton>
                  <Button href={hero.ctaPrimary.href} variant="ghost" size="lg" withArrow>
                    {hero.ctaPrimary.label}
                  </Button>
                </>
              ) : (
                <>
                  <MagneticButton>
                    <Button href={hero.ctaPrimary.href} size="lg">
                      {hero.ctaPrimary.label}
                    </Button>
                  </MagneticButton>
                  <Button href={hero.ctaSecondary.href} variant="ghost" size="lg" withArrow>
                    {hero.ctaSecondary.label}
                  </Button>
                </>
              )}
            </div>

            {/* Credibility proof — visible on every breakpoint (the console is xl+
                only, so this carries the proof on mobile/tablet). */}
            <ul
              className="anim-rise mt-12 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4"
              style={{ animationDelay: "0.7s" }}
            >
              {hero.proof.map((metric) => (
                <li key={metric.label}>
                  <p className="font-mono text-[1.6rem] font-semibold leading-none tracking-tight tabular-nums text-ink">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs leading-snug text-ink-dim sm:text-[13px]">{metric.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
