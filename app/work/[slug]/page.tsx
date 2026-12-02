import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { nav, projects, sections, testimonials } from "@/data/content";
import { formatStat } from "@/data/work";
import { publicImageExists } from "@/lib/images";
import { visibleNotes } from "@/lib/notes";
import { pageMetadata } from "@/lib/site";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbs, caseStudyArticle } from "@/lib/structured-data";
import { MetricCover } from "@/components/work/MetricCover";
import { ArchitectureSection, DemoSection, availableImages, availableVideo } from "@/components/work/CaseStudyMedia";
import { blurProps } from "@/lib/blur";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Chip } from "@/components/ui/Chip";
import { ScrubReveal } from "@/components/motion/ScrubReveal";
import { CaseStudySidebar } from "@/components/work/CaseStudySidebar";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTABanner } from "@/components/sections/CTABanner";
import { longformText } from "@/components/notes/NoteBody";
import { cn } from "@/lib/utils";

type PageProps = { params: Promise<{ slug: string }> };

/* sm column count of the outcome strip, by number of stats (static classes). */
const outcomeCols = ["", "", "sm:grid-cols-2", "sm:grid-cols-3", "sm:grid-cols-4"];

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({
    path: `/work/${project.slug}`,
    title: project.title,
    description: project.description,
    type: "article",
    ownShareImage: true,
    publishedTime: project.datePublished,
    modifiedTime: project.dateModified,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const { caseStudy } = project;
  const copy = sections.caseStudy;
  const hasCover = publicImageExists(project.coverImage);
  const nextHasCover = publicImageExists(next.coverImage);
  const outcome = caseStudy.results.slice(0, 4);
  const relatedNote = visibleNotes().find((n) => n.projectSlug === project.slug);

  const labels = copy.sections;
  const diagrams = availableImages(project.media?.diagrams);
  const screenshots = availableImages(project.media?.screenshots);
  const video = availableVideo(project.media?.video);
  const hasDemo = Boolean(video) || screenshots.length > 0;
  const sidebarItems = [
    { id: "problem", label: labels.problem },
    { id: "approach", label: labels.approach },
    ...(diagrams.length > 0 ? [{ id: "architecture", label: labels.architecture }] : []),
    { id: "built", label: labels.built },
    ...(hasDemo ? [{ id: "demo", label: labels.demo }] : []),
    ...(caseStudy.results.length > 0 ? [{ id: "results", label: labels.results }] : []),
    ...(testimonials.some((t) => t.projectSlug === project.slug)
      ? [{ id: "testimonial", label: sections.testimonials.caseStudyHeading }]
      : []),
  ];

  const meta = [
    { label: copy.meta.client, value: project.client },
    { label: copy.meta.timeline, value: caseStudy.timeline },
    { label: copy.meta.role, value: caseStudy.role },
    { label: copy.meta.category, value: project.category },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value));

  const paragraph = cn("mt-4 measure text-ink-dim", longformText);

  return (
    <main id="main-content" tabIndex={-1} className="pt-32">
      <ScrollProgress />
      <JsonLd
        data={[
          caseStudyArticle(project),
          breadcrumbs([
            { name: nav.pages.work.label, path: nav.pages.work.href },
            { name: project.title, path: `/work/${project.slug}` },
          ]),
        ]}
      />
      <div className="mx-auto max-w-7xl px-6 pb-(--section-y)">
        <ArrowLink href="/work" back>
          {copy.backLabel}
        </ArrowLink>

        <div className="mt-10 lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <CaseStudySidebar title={project.title} items={sidebarItems} />
            </div>
          </aside>

          <article className="max-w-3xl">
            <header>
              <div className="flex items-center gap-3">
                <Chip>{project.industry}</Chip>
                {/* The timeline in the meta row already carries the dates (CS-27). */}
                {project.year && !caseStudy.timeline && (
                  <span className="text-xs text-ink-dim">{project.year}</span>
                )}
              </div>
              <h1 className="mt-5 font-display text-h1 font-bold text-ink">{project.title}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-dim sm:text-xl">
                {project.description}
              </p>

              <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6 lg:grid-cols-4">
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-medium text-ink-dim">{item.label}</dt>
                    <dd className="mt-1.5 text-sm font-medium text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>

              {/* Outcome strip (CS-R1): the headline results up front, so a skim
                  gets the outcome before the story. The full Results section stays. */}
              <section aria-labelledby="outcome-label" className="mt-8">
                <p id="outcome-label" className="text-label font-medium uppercase text-ink-dim">
                  {copy.outcomeLabel}
                </p>
                {outcome.length > 0 ? (
                  <dl className={cn("mt-4 grid grid-cols-2 gap-x-6 gap-y-5", outcomeCols[outcome.length])}>
                    {outcome.map((stat) => (
                      <div key={stat.label} className="flex flex-col-reverse justify-end">
                        <dt className="mt-1.5 text-sm leading-snug text-ink-dim">{stat.label}</dt>
                        <dd className="font-mono text-2xl font-semibold tabular-nums text-ink">
                          {formatStat(stat)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="mt-3 font-display text-2xl font-semibold text-ink">{project.result}</p>
                )}
              </section>

              {/* Only a real cover is shown: without one, the outcome strip above
                  already says what a MetricCover would (CS-05, CS-14, CS-15). */}
              {hasCover && (
                <div className="surface-card mt-10 aspect-video w-full overflow-hidden">
                  <Image
                    src={project.coverImage}
                    alt={project.coverAlt ?? ""}
                    fill
                    priority
                    sizes="(min-width: 1024px) 768px, 100vw"
                    className="ken-burns object-cover"
                    {...blurProps(project.coverImage)}
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-canvas/50 via-transparent to-accent/10"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-60 [box-shadow:inset_0_0_80px_-20px_var(--color-canvas)]"
                  />
                </div>
              )}
            </header>

            {/* Section jumps below lg, where the sidebar is hidden (CS-22). */}
            <nav aria-label={copy.sectionsNavLabel} className="-mx-6 mt-10 lg:hidden">
              <ul className="flex gap-2 overflow-x-auto px-6 py-1 [scrollbar-width:none]">
                {sidebarItems.map((item) => (
                  <li key={item.id} className="shrink-0">
                    <a
                      href={`#${item.id}`}
                      className="pressable inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-ink-dim ring-1 ring-inset ring-line-control hover:bg-(--fill-hover) hover:text-ink"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <section id="problem" className="scroll-mt-28">
              <h2 className="mt-16 font-display text-2xl font-semibold text-ink">
                {labels.problem}
              </h2>
              {caseStudy.problem.map((text) => (
                <p key={text} className={paragraph}>
                  {text}
                </p>
              ))}
            </section>

            <section id="approach" className="scroll-mt-28">
              <h2 className="mt-14 font-display text-2xl font-semibold text-ink">
                {labels.approach}
              </h2>
              {caseStudy.approach.map((text) => (
                <p key={text} className={paragraph}>
                  {text}
                </p>
              ))}
            </section>

            <ArchitectureSection id="architecture" heading={labels.architecture} images={diagrams} />

            <section id="built" className="scroll-mt-28">
              <h2 className="mt-14 font-display text-2xl font-semibold text-ink">
                {labels.built}
              </h2>
              <ul className="mt-6 space-y-4">
                {caseStudy.built.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check aria-hidden className="mt-1.5 size-(--icon-sm) shrink-0 text-accent" />
                    <span className={cn("measure text-ink-dim", longformText)}>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <DemoSection id="demo" heading={labels.demo} screenshots={screenshots} video={video} />

            {caseStudy.results.length > 0 && (
              <section id="results" className="scroll-mt-28">
                <h2 className="mt-14 font-display text-2xl font-semibold text-ink">
                  {labels.results}
                </h2>
                {/* The numbers scale up and brighten as they scroll through. */}
                <ScrubReveal
                  as="dl"
                  className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 min-[420px]:grid-cols-2"
                >
                  {caseStudy.results.map((stat) => (
                    // dt before dd (valid <dl>, term read first); reversed visually.
                    <div key={stat.label} className="flex flex-col-reverse justify-end">
                      <dt className="mt-3 text-sm leading-snug text-ink-dim">{stat.label}</dt>
                      <dd className="font-mono text-stat font-semibold tabular-nums text-ink">
                        {formatStat(stat)}
                      </dd>
                    </div>
                  ))}
                </ScrubReveal>
              </section>
            )}

            <p className="mt-12 measure text-lg font-medium leading-relaxed text-ink sm:text-xl">
              {caseStudy.narrative}
            </p>

            {relatedNote && (
              <ArrowLink href={`/notes/${relatedNote.slug}`} className="mt-8 text-base">
                {copy.relatedNote}: {relatedNote.title}
              </ArrowLink>
            )}

            <Testimonials projectSlug={project.slug} className="mt-14" />

            <nav aria-label={copy.nextProject} className="mt-20 border-t border-line pt-10">
              <Link
                href={`/work/${next.slug}`}
                className="group flex items-center gap-6 rounded-card transition-[scale] duration-(--duration-spring) ease-spring focus-visible:outline-offset-4 active:scale-[0.985] active:duration-(--duration-press) active:ease-out motion-reduce:active:scale-100"
              >
                <div className="surface-card aspect-[16/10] w-32 shrink-0 overflow-hidden sm:w-44">
                  {nextHasCover ? (
                    <Image
                      src={next.coverImage}
                      alt=""
                      fill
                      sizes="176px"
                      className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
                      {...blurProps(next.coverImage)}
                    />
                  ) : (
                    <MetricCover project={next} size="sm" decorative />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-label font-medium uppercase text-ink-dim">{copy.nextProject}</p>
                  <p className="mt-2 font-display text-2xl font-bold text-ink transition-colors duration-200 group-hover:text-accent">
                    {next.title}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-ink-dim">
                    {copy.viewCaseStudy}
                    <ArrowRight
                      aria-hidden
                      className="size-(--icon-sm) transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </nav>
          </article>
        </div>
      </div>
      <CTABanner />
    </main>
  );
}
