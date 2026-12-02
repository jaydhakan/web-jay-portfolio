import { ArrowLink } from "@/components/ui/ArrowLink";
import { projects, sections } from "@/data/content";
import { publicImageExists } from "@/lib/images";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WorkReel } from "@/components/sections/WorkReel";

/**
 * Featured work — header + the horizontal cinematic reel (V3 P7 / S6). Stays a
 * server component so it can resolve covers via publicImageExists (fs-only); the
 * pinned lateral-scroll act + parallax live in the WorkReel client leaf. The
 * header sits OUTSIDE the reel's pin trigger so it scrolls away normally before
 * the reel pins.
 */
export function FeaturedWork() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const covers = Object.fromEntries(
    featured.map((p) => [p.slug, publicImageExists(p.coverImage)]),
  );

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>{sections.featuredWork.eyebrow}</SectionLabel>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
              {sections.featuredWork.heading}
            </h2>
          </div>
          <ArrowLink href={sections.featuredWork.viewAll.href}>{sections.featuredWork.viewAll.label}</ArrowLink>
        </div>
      </div>

      <div className="mt-12">
        <WorkReel featured={featured} covers={covers} />
      </div>
    </section>
  );
}
