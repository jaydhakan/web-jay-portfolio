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
import { howIWork, nav, profile, sections, seo, siteConfig, uiCopy } from "@/data/content";
import { publicImageExists } from "@/lib/images";
import { blurProps } from "@/lib/blur";
import { GitHubIcon, LinkedInIcon, UpworkIcon } from "@/components/ui/BrandIcon";
import { IconButton } from "@/components/ui/IconButton";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Teleprompter } from "@/components/motion/Teleprompter";
import { FadeUp } from "@/components/motion/FadeUp";
import { LineDraw } from "@/components/motion/LineDraw";
import { SkillBag } from "@/components/about/SkillBag";
import { CareerTimeline } from "@/components/about/CareerTimeline";
import { CTABanner } from "@/components/sections/CTABanner";
import { aboutTimeline, aboutTimelineCopy } from "@/data/about";

export const metadata: Metadata = pageMetadata({ path: "/about", ...seo.about });

const howIconMap: Record<string, LucideIcon> = {
  MessagesSquare,
  ShieldCheck,
  Rocket,
};

const socialLinks = [
  { label: uiCopy.networks.github, href: siteConfig.githubUrl, Icon: GitHubIcon },
  { label: uiCopy.networks.linkedin, href: siteConfig.linkedinUrl, Icon: LinkedInIcon },
  ...(siteConfig.upworkUrl
    ? [{ label: uiCopy.networks.upwork, href: siteConfig.upworkUrl, Icon: UpworkIcon }]
    : []),
];

export default function AboutPage() {
  const hasPhoto = publicImageExists(profile.photo);

  return (
    <main id="main-content" tabIndex={-1} className="pt-32">
      <JsonLd data={breadcrumbs([{ name: nav.pages.about.label, path: nav.pages.about.href }])} />
      <div className="mx-auto max-w-7xl px-6">
        <header className="max-w-3xl">
          <SectionLabel>{sections.aboutPage.eyebrow}</SectionLabel>
          <h1 className="mt-4 font-display text-h1 font-bold text-ink">{sections.aboutPage.heading}</h1>
        </header>

        {/* Identity row — the headshot tile. */}
        <div className="mt-14 flex flex-col gap-8 sm:flex-row sm:items-center">
          <div className="group relative aspect-square w-40 shrink-0 overflow-hidden rounded-card ring-1 ring-line transition duration-(--duration-hover) ease-out hover:ring-accent/40 sm:w-48">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-accent/25 via-transparent to-transparent opacity-60 transition-opacity duration-(--duration-hover) group-hover:opacity-0"
            />
            {hasPhoto ? (
              // TODO(JAY): drop a real 400x400+ photo at public/images/profile/jay.jpg.
              <Image
                src={profile.photo}
                alt={`${sections.aboutPage.portraitAltPrefix} ${profile.name}`}
                fill
                sizes="192px"
                className="object-cover"
                {...blurProps(profile.photo)}
              />
            ) : (
              // TODO(JAY): drop a 400x400+ photo at public/images/profile/jay.jpg
              <div className="flex size-full items-center justify-center bg-elevated">
                <span className="font-display text-h2 font-bold text-accent">{sections.aboutPage.initials}</span>
              </div>
            )}
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-bold text-ink">{profile.name}</h2>
            <p className="mt-1 text-sm font-medium text-ink">{profile.role}</p>
            <p className="mt-0.5 text-sm text-ink-dim">{profile.location}</p>
            <p className="mt-4 max-w-md text-base text-ink-dim">
              {siteConfig.tagline}
            </p>
          </div>
        </div>

        {/* Teleprompter bio statement */}
        <Teleprompter className="mt-14 max-w-4xl font-body text-2xl font-medium leading-snug tracking-[-0.01em] text-ink">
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
        <section className="pb-(--section-y)">
          <h2 className="font-display text-h2 font-bold text-ink">{sections.aboutPage.toolkitHeading}</h2>
          <SkillBag toolkit={profile.toolkit} />
        </section>

        {/* Career: a static vertical timeline (FL-19, Q1). The page owns the
            h1, so its heading is an h2 and each milestone an h3. */}
        <CareerTimeline
          items={aboutTimeline}
          eyebrow={aboutTimelineCopy.eyebrow}
          heading={aboutTimelineCopy.heading}
          blurb={aboutTimelineCopy.blurb}
        />

        {/* How I Work — the shared FadeUp. Static items: no hover treatment,
            since they are not interactive and shouldn't look it. */}
        <section className="pb-(--section-y)">
          <h2 className="font-display text-h2 font-bold text-ink">{sections.aboutPage.howIWorkHeading}</h2>
          <FadeUp as="ul" stagger className="mt-12 grid gap-10 md:grid-cols-3">
            {howIWork.map((value) => {
              const Icon = howIconMap[value.icon];
              return (
                <li key={value.title}>
                  {Icon && (
                    <Icon
                      aria-hidden
                      className="size-(--icon-lg) text-accent"
                    />
                  )}
                  <h3 className="mt-4 text-lg font-semibold text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-base text-ink-dim">{value.description}</p>
                </li>
              );
            })}
          </FadeUp>
        </section>

        <section className="border-t border-line py-14">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <p className="text-sm font-semibold text-ink">{sections.aboutPage.platformsLabel}</p>
            <div className="flex items-center gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <IconButton key={label} href={href} external label={`${label} ${uiCopy.profileSuffix}`}>
                  <Icon />
                </IconButton>
              ))}
            </div>
          </div>
        </section>
      </div>

      <CTABanner />
    </main>
  );
}
