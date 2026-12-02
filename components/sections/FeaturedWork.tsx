import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { FadeUp } from "@/components/motion/FadeUp";
import { projects, sections } from "@/data/content";

/**
 * Selected work (Q2, HM-29…33): a static 2×2 grid of every featured project.
 * Each card is a CardLink (stretched title link, `surface-card-link`): category,
 * title, result, one line, and a visual "read the case study" cue. No pin, no
 * covers, no tech chips. The link's accessible name is the project title, so
 * the four links are distinct.
 */
export function FeaturedWork() {
  const copy = sections.featuredWork;
  const featured = projects.filter((p) => p.featured);

  return (
    <section className="section-y">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-h2 font-bold text-ink">{copy.heading}</h2>
          <ArrowLink href={copy.viewAll.href}>{copy.viewAll.label}</ArrowLink>
        </div>

        <FadeUp as="ul" stagger className="mt-12 grid gap-3 md:grid-cols-2">
          {featured.map((project) => (
            <li
              key={project.slug}
              className="group surface-card surface-card-link flex h-full flex-col p-7 sm:p-8"
            >
              <p className="text-label font-medium uppercase text-ink-dim">{project.category}</p>
              <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                <Link
                  href={`/work/${project.slug}`}
                  className="after:absolute after:inset-0 after:z-10 after:rounded-card after:content-[''] focus-visible:outline-none"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-3 font-medium text-ink tabular-nums">{project.result}</p>
              <p className="measure mt-2 flex-1 text-sm leading-relaxed text-ink-dim">{project.description}</p>
              <span
                aria-hidden
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors duration-(--duration-hover) group-hover:text-ink"
              >
                {copy.viewCaseStudy}
                <ArrowRight className="size-(--icon-sm) transition-transform duration-(--duration-hover) ease-out group-hover:translate-x-0.5" />
              </span>
            </li>
          ))}
        </FadeUp>
      </div>
    </section>
  );
}
