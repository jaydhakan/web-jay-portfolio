import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbs } from "@/lib/structured-data";
import { Mail, MapPin } from "lucide-react";
import { booking, contact, nav, sections, seo, siteConfig, uiCopy } from "@/data/content";
import { BookingButton } from "@/components/booking/BookingButton";
import { BookingInline } from "@/components/booking/BookingInline";
import { GitHubIcon, LinkedInIcon, UpworkIcon, WhatsAppIcon } from "@/components/ui/BrandIcon";
import { IconButton } from "@/components/ui/IconButton";
import { NavLink } from "@/components/ui/NavLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Spotlight } from "@/components/motion/Spotlight";
import { ContactForm } from "@/components/contact/ContactForm";
import { WhatNext } from "@/components/contact/WhatNext";
import { ParticleFinale } from "@/components/contact/ParticleFinale";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata: Metadata = pageMetadata({ path: "/contact", ...seo.contact });

const socialLinks = [
  { label: uiCopy.networks.github, href: siteConfig.githubUrl, Icon: GitHubIcon },
  { label: uiCopy.networks.linkedin, href: siteConfig.linkedinUrl, Icon: LinkedInIcon },
  { label: uiCopy.networks.upwork, href: siteConfig.upworkUrl, Icon: UpworkIcon },
];

/* Static page — the ?plan= pre-select is read client-side in ContactForm so this
   route prerenders (no per-request searchParams dynamic render). */
export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1} className="pb-24 pt-32">
      <JsonLd data={breadcrumbs([{ name: nav.pages.contact.label, path: nav.pages.contact.href }])} />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left "dark column": ambient spotlight follows the cursor (the
              section's one motion moment). */}
          <Spotlight className="-m-6 rounded-bezel p-6">
            <SectionLabel>{sections.contactPage.eyebrow}</SectionLabel>
            <h1 className="mt-4 font-display text-h1 font-bold text-ink">
              {sections.contactPage.heading}
            </h1>
            {/* Above the fold: CSS entrance only (CV-13), no hydration flicker. */}
            <p
              className="anim-rise mt-6 max-w-lg text-base leading-relaxed text-ink-dim sm:text-lg"
              style={{ animationDelay: "0.06s" }}
            >
              {sections.contactPage.subheading}
            </p>

            <div className="anim-rise" style={{ animationDelay: "0.12s" }}>
              {siteConfig.isAvailable && (
                <p className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-positive">
                  <span aria-hidden className="size-2 rounded-full bg-positive" />
                  {siteConfig.availabilityNote}
                </p>
              )}

              {/* Booking is a co-primary action beside the form (CV-L2). */}
              {siteConfig.bookingUrl && (
                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
                  <p className="text-base text-ink-dim">{booking.prompt}</p>
                  <BookingButton variant="secondary" />
                </div>
              )}

              {/* Rows are 44 px tall (CV-14). The reply time is stated once,
                  in "What happens next" (CV-28). */}
              <ul className="mt-8 space-y-1">
                <li>
                  <NavLink href={`mailto:${siteConfig.email}`} className="min-h-11 gap-3.5 font-medium">
                    <Mail aria-hidden className="size-(--icon-md) text-accent" />
                    {siteConfig.email}
                  </NavLink>
                </li>
                <li>
                  <NavLink href={siteConfig.whatsappUrl} external className="min-h-11 gap-3.5 font-medium">
                    <WhatsAppIcon className="size-(--icon-md) text-accent" />
                    {uiCopy.networks.whatsapp} {siteConfig.phone}
                  </NavLink>
                </li>
                <li className="flex min-h-11 items-center gap-3.5 text-ink-dim">
                  <MapPin aria-hidden className="size-(--icon-md) text-accent" />
                  <span className="text-sm">{contact.location}</span>
                </li>
              </ul>

              <div className="mt-10 flex items-center gap-2">
                {socialLinks.map(({ label, href, Icon }) => (
                  <IconButton key={label} href={href} external label={`${label} ${uiCopy.profileSuffix}`}>
                    <Icon />
                  </IconButton>
                ))}
              </div>
            </div>
          </Spotlight>

          <ContactForm />
        </div>

        <WhatNext heading={contact.whatNextHeading} id="what-next-heading" className="mt-24" />

        {siteConfig.bookingUrl && (
          <section id="book" aria-labelledby="book-heading" className="mt-24 scroll-mt-28 border-t border-line pt-14">
            <h2 id="book-heading" className="font-display text-h2 font-bold text-ink">
              {booking.heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-dim">{booking.intro}</p>
            <BookingInline />
          </section>
        )}

      </div>

      <Testimonials className="mt-24 border-t border-line" />

      <div className="mx-auto max-w-7xl px-6">
        {/* GPU particle finale (V3 P11 / S12) — the closing argument. */}
        <ParticleFinale
          text={sections.contactPage.finale.wordmark}
          tagline={sections.contactPage.finale.tagline}
          backLabel={sections.contactPage.finale.backToForm}
        />
      </div>
    </main>
  );
}
