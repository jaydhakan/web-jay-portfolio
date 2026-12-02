import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbs } from "@/lib/structured-data";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  Database,
  Globe,
  MessageSquareText,
  Server,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { nav, pricing, pricingCopy, sections, seo, services } from "@/data/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { BookingButton } from "@/components/booking/BookingButton";
import { WhatNext } from "@/components/contact/WhatNext";
import { FadeUp } from "@/components/motion/FadeUp";
import { LatentField } from "@/components/three/LatentField";
import { ServiceMotif } from "@/components/sections/ServiceMotif";
import { CTABanner } from "@/components/sections/CTABanner";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { FeasibilitySprint } from "@/components/sections/FeasibilitySprint";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({ path: "/services", ...seo.services });

const iconMap: Record<string, LucideIcon> = {
  Bot,
  MessageSquareText,
  Database,
  Zap,
  Globe,
  Server,
};

export default function ServicesPage() {
  return (
    <main id="main-content" tabIndex={-1} className="pt-32">
      <JsonLd data={breadcrumbs([{ name: nav.pages.services.label, path: nav.pages.services.href }])} />
      {/* Quiet page-wide field echo (E4) so /services speaks the same latent-space
          language as home/about/work. Mostly ambient behind the opaque cards; one
          governed canvas, poster on mobile/RM. (/contact keeps its particle finale
          instead — never a 2nd live canvas on a route.) Lighter count: ambient echo
          mostly behind the opaque cards, so it needn't run the full particle budget. */}
      <LatentField count={5000} />

      {/* Order (CV-L3): what I build → ways to work → how it starts → FAQ → CTA. */}
      <div className="mx-auto max-w-7xl px-6">
        <header className="max-w-3xl">
          <SectionLabel>{sections.servicesPage.eyebrow}</SectionLabel>
          <h1 className="mt-4 font-display text-h1 font-bold text-ink">{sections.servicesPage.heading}</h1>
          <p className="anim-rise mt-5 max-w-xl text-base leading-relaxed text-ink-dim sm:text-lg">
            {sections.servicesPage.subheading}
          </p>
        </header>

        <section aria-labelledby="coverage-heading" className="mt-20">
          <h2 id="coverage-heading" className="font-display text-h2 font-bold text-ink">
            {sections.servicesPage.coverageHeading}
          </h2>

          {/* Bento 2.0 (P7): a deliberately varied tile grid — a wide feature
              tile + a wide footer tile + standard tiles. Every tile links to the
              contact form with its project type (CardLink: fill + accent edge on
              hover, a press, no lift). */}
          <FadeUp
            as="ul"
            stagger
            className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service, i) => {
              const Icon = iconMap[service.icon];
              // First tile spans two columns (feature); last spans the full row.
              const span = i === 0 ? "sm:col-span-2" : i === services.length - 1 ? "sm:col-span-2 lg:col-span-3" : "";
              return (
                <li
                  key={service.title}
                  id={service.anchor}
                  className={cn(
                    "group surface-card surface-card-link flex scroll-mt-28 flex-col overflow-hidden p-7",
                    span,
                  )}
                >
                  {/* Computational motif, animated only while the tile is
                      hovered or holds focus (CV-34). Cheap SVG/CSS, RM-safe. */}
                  <ServiceMotif icon={service.icon} />
                  {Icon && (
                    <span className="relative grid size-11 place-items-center rounded-xl bg-accent/10 ring-1 ring-accent/15 transition-colors duration-(--duration-hover) group-hover:bg-accent/20 group-hover:ring-accent/30">
                      <Icon aria-hidden className="relative size-(--icon-md) text-accent" />
                    </span>
                  )}
                  {/* Stretched link: the whole tile is the hit area, the title is
                      the accessible name. */}
                  {/* h3 + Link stay static so the ::after anchors to the <li>;
                      the inner span is what lifts the text above the motif. */}
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                    <Link
                      href={`/contact?type=${encodeURIComponent(service.projectType)}`}
                      className="after:absolute after:inset-0 after:z-10 after:rounded-card after:content-[''] focus-visible:outline-none"
                    >
                      <span className="relative">{service.title}</span>
                    </Link>
                  </h3>
                  <p className="relative mt-2.5 max-w-2xl text-base text-ink-dim">{service.description}</p>
                  <span
                    aria-hidden
                    className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors duration-(--duration-hover) group-hover:text-ink"
                  >
                    {sections.servicesPage.tileCta}
                    <ArrowRight className="size-(--icon-sm) transition-transform duration-(--duration-hover) ease-out group-hover:translate-x-0.5" />
                  </span>
                </li>
              );
            })}
          </FadeUp>
        </section>

        <section aria-labelledby="pricing-heading" className="section-y">
          <h2 id="pricing-heading" className="font-display text-h2 font-bold text-ink">
            {pricingCopy.heading}
          </h2>

          {/* No reveal on pricing (CV-12): decision content is there on arrival. */}
          <ul className="mt-12 grid items-start gap-6 lg:grid-cols-3">
            {pricing.map((plan) => {
              const highlighted = plan.highlighted;
              return (
                <li key={plan.name} className="h-full">
                  {/* Double-bezel (plan reserves the full bezel for pricing). The
                      highlighted tier gets an accent shell + the concentric-arc
                      "growth ring" echo of The Field (static). */}
                  <div
                    className={cn(
                      "h-full rounded-bezel p-1.5 ring-1",
                      highlighted
                        ? "bg-accent/[0.07] ring-accent/40"
                        : "bg-(--fill-hover) ring-line",
                    )}
                  >
                    <div className="relative flex h-full flex-col overflow-hidden rounded-card bg-surface p-6 ring-1 ring-inset ring-line-subtle sm:p-8">
                      {highlighted && (
                        <svg
                          aria-hidden
                          viewBox="0 0 96 96"
                          fill="none"
                          className="pointer-events-none absolute right-0 top-0 size-32 text-accent/35"
                        >
                          <circle cx="96" cy="0" r="26" stroke="currentColor" strokeWidth="1" />
                          <circle cx="96" cy="0" r="46" stroke="currentColor" strokeWidth="1" />
                          <circle cx="96" cy="0" r="66" stroke="currentColor" strokeWidth="1" />
                        </svg>
                      )}

                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-xl font-semibold text-ink">{plan.name}</h3>
                        {highlighted && plan.badge && (
                          <span className="rounded-full bg-accent-solid px-3 py-1 text-xs font-semibold text-white">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      {/* The commercial model is a label, not a price (CV-03).
                          A real figure shows only once Jay sets `fromPrice`. */}
                      <p className="mt-1.5 text-label font-medium uppercase text-ink-dim">{plan.model}</p>
                      {plan.fromPrice && (
                        <p className="mt-5 font-display text-2xl font-bold tabular-nums text-ink">
                          {pricingCopy.fromPrefix} {plan.fromPrice}
                        </p>
                      )}
                      {plan.timeline && <p className="mt-1 text-sm text-ink-dim">{plan.timeline}</p>}
                      <p className="mt-4 text-sm text-ink-dim">{plan.bestFor}</p>
                      <ul className="mt-7 flex-1 space-y-3">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3 text-sm text-ink-dim">
                            <Check aria-hidden className="mt-0.5 size-(--icon-sm) shrink-0 text-accent" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8">
                        <Button
                          href={plan.cta.href}
                          variant={highlighted ? "primary" : "secondary"}
                          className="w-full"
                        >
                          {plan.cta.label}
                        </Button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* "Scoped on a call": the call is one click away (CV-10). */}
          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-ink">{pricingCopy.notSureHeading}</h3>
              <p className="mt-1 text-base text-ink-dim">{pricingCopy.notSureBody}</p>
            </div>
            <BookingButton variant="secondary" className="shrink-0" />
          </div>

          {/* Hidden until the sprint has a price (Q8). */}
          <FeasibilitySprint />
        </section>

        <WhatNext heading={sections.servicesPage.howItStartsHeading} id="how-it-starts-heading" />
      </div>

      {/* Hidden until answers exist (Q8). */}
      <Faq className="mt-24 border-t border-line" />

      <Testimonials className="mt-24 border-t border-line" />

      <CTABanner />
    </main>
  );
}
