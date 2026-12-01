import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbs } from "@/lib/structured-data";
import Image from "next/image";
import {
  MessagesSquare,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { howIWork, profile, sections, seo, siteConfig } from "@/data/content";
import { publicImageExists } from "@/lib/images";
import { blurProps } from "@/lib/blur";
import { GitHubIcon, LinkedInIcon, UpworkIcon } from "@/components/ui/BrandIcon";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealText } from "@/components/motion/RevealText";
import { ScrambleHeading } from "@/components/motion/ScrambleHeading";
import { Teleprompter } from "@/components/motion/Teleprompter";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { LineDraw } from "@/components/motion/LineDraw";
import { SkillBag } from "@/components/about/SkillBag";
import { FlightStage } from "@/components/flight/FlightStage";
import { FlightFallback } from "@/components/flight/FlightFallback";
import { CTABanner } from "@/components/sections/CTABanner";
import { aboutFlightCopy, aboutFlightItems } from "@/data/about";

export const metadata: Metadata = pageMetadata({ path: "/about", ...seo.about });

const howIconMap: Record<string, LucideIcon> = {
  MessagesSquare,
  ShieldCheck,
  Rocket,
};

const socialLinks = [
  { label: "GitHub", href: siteConfig.githubUrl, Icon: GitHubIcon },
  { label: "LinkedIn", href: siteConfig.linkedinUrl, Icon: LinkedInIcon },
  ...(siteConfig.upworkUrl
    ? [{ label: "Upwork", href: siteConfig.upworkUrl, Icon: UpworkIcon }]
    : []),
];

export default function AboutPage() {
  const hasPhoto = publicImageExists(profile.photo);

  return (
    <main id="main-content" tabIndex={-1} className="pt-32">
      <JsonLd data={breadcrumbs([{ name: "About", path: "/about" }])} />
      <div className="mx-auto max-w-7xl px-6">
        <header className="max-w-3xl">
          <SectionLabel>{sections.aboutPage.eyebrow}</SectionLabel>
          <ScrambleHeading
            as="h1"
            text={sections.aboutPage.heading}
            className="mt-4 font-display text-5xl font-bold tracking-[-0.03em] text-ink sm:text-6xl lg:text-7xl"
        />
        </header>

        {/* Identity row — the headshot tile. */}
        <div className="mt-14 flex flex-col gap-8 sm:flex-row sm:items-center">
          <div className="group relative aspect-square w-40 shrink-0 overflow-hidden rounded-2xl ring-1 ring-line transition duration-300 ease-out hover:ring-accent/40 sm:w-48">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-accent/25 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-0"
            />
            {hasPhoto ? (
              // TODO(JAY): drop a real 400x400+ photo at public/images/profile/jay.jpg.
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                sizes="192px"
                className="object-cover"
                {...blurProps(profile.photo)}
              />
            ) : (
              // TODO(JAY): drop a 400x400+ photo at public/images/profile/jay.jpg
              <div className="flex size-full items-center justify-center bg-elevated">
                <span className="font-display text-4xl font-bold text-accent">JD</span>
              </div>
            )}
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-bold text-ink">{profile.name}</h2>
            <p className="mt-1 text-sm text-ink-dim">
              {profile.role}, {profile.location}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-dim">
              {siteConfig.tagline}
            </p>
          </div>
        </div>

        {/* Teleprompter bio statement */}
        <Teleprompter className="mt-14 max-w-4xl font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
          {profile.bio}
        </Teleprompter>

        {/* Contour divider — the D4 SVG line-draw moment (echo of The Field) */}
        <div className="my-20 flex items-center gap-5">
          <span aria-hidden className="h-px flex-1 bg-line" />
          <LineDraw viewBox="0 0 48 48" scrub className="size-11 shrink-0 text-accent">
            <circle data-draw cx="24" cy="24" r="7" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <circle data-draw cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.25" fill="none" />
            <circle data-draw cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1" fill="none" />
          </LineDraw>
          <span aria-hidden className="h-px flex-1 bg-line" />
        </div>

        {/* Toolkit — throwable skill bag (V3 P8 / S11): grab, fling, self-heal.
            Plain wrap grid under mobile / touch / reduced motion / no-JS. */}
        <section className="pb-24">
          <RevealText as="h2" className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
            What I Work With
          </RevealText>
          <SkillBag toolkit={profile.toolkit} />
        </section>
      </div>

      {/* ── The career as a training run ────────────────────────────────────
          The Geoline timeline and the separate "Training Signal" loss curve
          told the same story twice; they are ONE flight now. Full-bleed, so it
          breaks out of the max-w-7xl column above and below.

          The page already owns an h1, so the flight's intro heading is an h2
          and the fallback list's is an h3 — one h1 per page, correctly nested. */}
      <FlightStage
        items={aboutFlightItems}
        eyebrow={aboutFlightCopy.eyebrow}
        headline={aboutFlightCopy.headline}
        headingLevel="h2"
        fallbackId="about-index"
        />

      <div className="flight-index relative z-10 bg-gradient-to-b from-transparent to-base to-[14%] pb-24 pt-16 min-[680px]:pt-[22vh]">
        <FlightFallback
          id="about-index"
        items={aboutFlightItems}
        eyebrow={aboutFlightCopy.indexEyebrow}
          heading={aboutFlightCopy.indexHeading}
          blurb={aboutFlightCopy.indexBlurb}
        headingLevel="h2"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        {/* How I Work — staggered left-wipe reveal. Static items: no hover treatment,
            since they are not interactive and shouldn't look it. */}
        <section className="pb-24">
          <RevealText
            as="h2"
            className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl"
          >
            How I Work
          </RevealText>
          <ClipReveal as="ul" stagger={0.12} className="mt-12 grid gap-10 md:grid-cols-3">
            {howIWork.map((value) => {
              const Icon = howIconMap[value.icon];
              return (
                <li key={value.title}>
                  {Icon && (
                    <Icon
                      aria-hidden
                      strokeWidth={1.5}
                      className="size-6 text-accent"
                    />
                  )}
                  <h3 className="mt-4 text-lg font-semibold text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-dim">{value.description}</p>
                </li>
              );
            })}
          </ClipReveal>
        </section>

        <section className="border-t border-line py-14">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <p className="text-sm font-semibold text-ink">{sections.aboutPage.platformsLabel}</p>
            <div className="flex items-center gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} profile`}
                  className="inline-flex size-11 items-center justify-center rounded-full text-ink-dim transition-[color,background-color,scale] duration-[520ms] ease-spring hover:bg-elevated hover:text-ink active:scale-90 active:duration-100"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>

      <CTABanner />
    </main>
  );
}
