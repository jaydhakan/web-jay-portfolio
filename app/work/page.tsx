import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbs } from "@/lib/structured-data";
import { alsoBuilt, nav, sections, seo } from "@/data/content";
import { workFlightCopy, workFlightFilter, workFlightItems } from "@/data/work";
import { FlightStage } from "@/components/flight/FlightStage";
import { FlightFallback } from "@/components/flight/FlightFallback";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = pageMetadata({ path: "/work", ...seo.work });

/**
 * /work — The Flight.
 *
 * The flight is the visual page header, but its intro is a styled `p`: the
 * stage is display:none below 680px, so the h1 is the list heading, which
 * every viewport gets (FL-03). <FlightFallback> is always in the DOM: it is
 * the accessible, no-JS, sub-680px and skip-link destination.
 */
export default function WorkPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumbs([{ name: nav.pages.work.label, path: nav.pages.work.href }])} />
      <FlightStage
        items={workFlightItems}
        eyebrow={workFlightCopy.eyebrow}
        headline={workFlightCopy.headline}
        headingLevel="p"
        filter={workFlightFilter}
        fallbackId="work-index"
      />

      <div className="flight-index relative z-10 bg-gradient-to-b from-transparent to-canvas to-[14%] pt-28 min-[680px]:pt-[22vh]">
        <FlightFallback
          id="work-index"
          items={workFlightItems}
          eyebrow={workFlightCopy.indexEyebrow}
          heading={workFlightCopy.indexHeading}
          headingLevel="h1"
          blurb={workFlightCopy.indexBlurb}
          filter={workFlightFilter}
        />
      </div>

      {/* Smaller builds: one line each, no case study. */}
      <section aria-labelledby="also-built" className="relative z-10 mx-auto max-w-7xl px-6 pb-(--section-y)">
        <h2 id="also-built" className="font-display text-h2 font-bold text-ink">
          {sections.workPage.alsoBuiltHeading}
        </h2>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-card bg-line ring-1 ring-line sm:grid-cols-2">
          {alsoBuilt.map((item) => (
            <li key={item.title} className="bg-surface p-6">
              <h3 className="font-display text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-dim">{item.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <CTABanner />
    </main>
  );
}
