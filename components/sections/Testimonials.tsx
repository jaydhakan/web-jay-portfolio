import Image from "next/image";
import { testimonials as allTestimonials, sections, uiCopy, type Testimonial } from "@/data/content";
import { publicImageExists } from "@/lib/images";
import { LinkedInIcon } from "@/components/ui/BrandIcon";
import { RevealText } from "@/components/motion/RevealText";
import { FadeUp } from "@/components/motion/FadeUp";
import { cn } from "@/lib/utils";

function TestimonialCard({ t }: { t: Testimonial }) {
  const photo = t.photo && publicImageExists(t.photo) ? t.photo : null;
  return (
    <figure className="flex h-full flex-col rounded-2xl bg-surface p-8 ring-1 ring-line sm:p-10">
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
      <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-5">
        {photo && (
          <Image
            src={photo}
            alt=""
            width={48}
            height={48}
            className="size-12 shrink-0 rounded-full object-cover ring-1 ring-line"
          />
        )}
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-ink">
            {t.linkedinUrl ? (
              <a
                href={t.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="-my-2 inline-flex items-center gap-1.5 py-2 pointer-coarse:min-h-11 transition-[color,opacity] duration-(--duration-hover) ease-out hover:text-accent active:opacity-70"
              >
                {t.name}
                <LinkedInIcon className="size-3.5 text-ink-dim" />
                <span className="sr-only">
                  {sections.testimonials.linkedinLabel} {uiCopy.newTab}
                </span>
              </a>
            ) : (
              t.name
            )}
          </span>
          <span className="mt-0.5 block text-xs text-ink-dim">
            {t.title}, {t.company}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Real client quotes only (data/content.ts). A large accent quote mark anchors
 * each card instead of review-site stars. Photo and LinkedIn link render only
 * when supplied. Renders nothing if there are no quotes.
 *
 * - default: full section with its own heading (home, /services, /contact)
 * - `projectSlug`: only that case study's quotes, as a compact block inside
 *   the case-study article
 */
export function Testimonials({ projectSlug, className }: { projectSlug?: string; className?: string }) {
  const items = projectSlug
    ? allTestimonials.filter((t) => t.projectSlug === projectSlug)
    : allTestimonials;
  if (items.length === 0) return null;

  if (projectSlug) {
    return (
      <section id="testimonial" aria-labelledby="testimonial-heading" className={cn("scroll-mt-28", className)}>
        <h2 id="testimonial-heading" className="font-display text-2xl font-semibold text-ink">
          {sections.testimonials.caseStudyHeading}
        </h2>
        <ul className="mt-6 grid gap-6">
          {items.map((t) => (
            <li key={t.name}>
              <TestimonialCard t={t} />
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section className={cn("py-24 lg:py-32", className)}>
      <div className="mx-auto max-w-7xl px-6">
        <RevealText
          as="h2"
          className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl"
        >
          {sections.testimonials.heading}
        </RevealText>

        <ul className={cn("mt-14 grid gap-6", items.length > 1 && "md:grid-cols-2")}>
          {items.map((t) => (
            <li key={t.name}>
              <TestimonialCard t={t} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
