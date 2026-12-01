import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { projects, sections, testimonials } from "@/data/content";
import { publicImageExists } from "@/lib/images";
import { pageMetadata } from "@/lib/site";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbs, caseStudyArticle } from "@/lib/structured-data";
import { MetricCover } from "@/components/work/MetricCover";
import { ArchitectureSection, DemoSection, availableImages, availableVideo } from "@/components/work/CaseStudyMedia";
import { blurProps } from "@/lib/blur";
import { FlowImage } from "@/components/media/FlowImage";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/motion/Counter";
import { RevealText } from "@/components/motion/RevealText";
import { ScrubReveal } from "@/components/motion/ScrubReveal";
import { CaseStudySidebar } from "@/components/work/CaseStudySidebar";
import { Testimonials } from "@/components/sections/Testimonials";

type PageProps = { params: Promise<{ slug: string }> };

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
  const hasCover = publicImageExists(project.coverImage);
  const nextHasCover = publicImageExists(next.coverImage);

  const labels = sections.caseStudy.sections;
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
    { label: "Client", value: project.client },
    { label: "Timeline", value: caseStudy.timeline },
    { label: "My Role", value: caseStudy.role },
    { label: "Category", value: project.category },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value));

  return (
    <main id="main-content" tabIndex={-1} className="pb-24 pt-32">
      <JsonLd
        data={[
          caseStudyArticle(project),
          breadcrumbs([
            { name: "Work", path: "/work" },
            { name: project.title, path: `/work/${project.slug}` },
          ]),
        ]}
      />
      <div className="mx-auto max-w-7xl px-6">
        <Link
          href="/work"
          className="group -my-2 inline-flex items-center gap-1.5 rounded-full py-2 text-sm font-medium text-ink-dim transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <ArrowLeft
            aria-hidden
            className="size-4 transition-transform duration-200 ease-out group-hover:-translate-x-0.5"
          />
          {sections.caseStudy.backLabel}
        </Link>

        <div className="mt-10 lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <CaseStudySidebar title={project.title} items={sidebarItems} />
            </div>
          </aside>

          <article className="max-w-3xl">
            <header>
              <div className="flex items-center gap-3">
                <Tag>{project.industry}</Tag>
                {project.year && <span className="text-xs text-ink-dim">{project.year}</span>}
              </div>
              <RevealText
                as="h1"
                className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl"
              >
                {project.title}
              </RevealText>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-dim sm:text-xl">
                {project.description}
              </p>

              <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6 sm:grid-cols-4">
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-medium text-ink-dim">{item.label}</dt>
                    <dd className="mt-1.5 text-sm font-medium text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>

              {/* Cinematic cover hero — duotone overlay + subtle scale on hover
                  (ken-burns proper lands in P11). */}
              <div className="group relative mt-10 aspect-video w-full overflow-hidden rounded-2xl border border-line">
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-canvas/50 via-transparent to-accent/10"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-10 opacity-60 [box-shadow:inset_0_0_80px_-20px_var(--color-canvas)]"
                />
                {hasCover ? (
                  <FlowImage
                    src={project.coverImage}
                    alt={`${project.title}: ${project.description}`}
                    priority
                    sizes="(min-width: 1024px) 768px, 100vw"
                    imageClassName="ken-burns"
                  />
                ) : (
                  <MetricCover project={project} />
                )}
              </div>
            </header>

            <section id="problem" className="scroll-mt-28">
              <h2 className="mt-16 font-display text-2xl font-semibold text-ink">
                {labels.problem}
              </h2>
              {caseStudy.problem.map((paragraph) => (
                <p key={paragraph} className="mt-4 max-w-[65ch] text-base leading-[1.7] text-ink-dim sm:text-[1.0625rem]">
                  {paragraph}
                </p>
              ))}
            </section>

            <section id="approach" className="scroll-mt-28">
              <h2 className="mt-14 font-display text-2xl font-semibold text-ink">
                {labels.approach}
              </h2>
              {caseStudy.approach.map((paragraph) => (
                <p key={paragraph} className="mt-4 max-w-[65ch] text-base leading-[1.7] text-ink-dim sm:text-[1.0625rem]">
                  {paragraph}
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
                    <Check aria-hidden className="mt-1.5 size-4 shrink-0 text-accent" />
                    <span className="max-w-[62ch] text-base leading-[1.7] text-ink-dim sm:text-[1.0625rem]">{item}</span>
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
                {/* Oversized scrubbed results set-piece (V3 P12) — the numbers
                    scale up + brighten through the viewport as a cinematic beat. */}
                <ScrubReveal
                  as="dl"
                  className="mt-10 grid grid-cols-2 gap-x-8 gap-y-12"
                >
                  {caseStudy.results.map((stat) => (
                    // dt before dd (valid <dl>, term read first); reversed visually.
                    <div key={stat.label} className="flex flex-col-reverse">
                      <dt className="mt-3 text-sm leading-snug text-ink-dim">{stat.label}</dt>
                      <dd className="whitespace-nowrap font-mono text-[clamp(2.25rem,6vw,3.75rem)] font-semibold leading-none tracking-tight text-accent">
                        <Counter
                          value={stat.value}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                          decimals={stat.decimals}
                        />
                      </dd>
                    </div>
                  ))}
                </ScrubReveal>
              </section>
            )}

            <p className="mt-12 max-w-[60ch] text-lg font-medium leading-relaxed text-ink sm:text-xl">
              {caseStudy.narrative}
            </p>

            <Testimonials projectSlug={project.slug} className="mt-14" />

            {/* Contact path below lg, where the sidebar (and its CTA) is hidden —
                every case study should end on a way to start one. */}
            <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl bg-surface p-6 ring-1 ring-line sm:flex-row sm:items-center sm:justify-between lg:hidden">
              <p className="font-display text-lg font-semibold text-ink">Building something similar?</p>
              <Button href="/contact" size="md" withArrow>
                Start a Similar Project
              </Button>
            </div>

            {/* Bold next-project card — chains case studies cinematically. */}
            <nav aria-label="Next project" className="mt-20 border-t border-line pt-10">
              <Link
                href={`/work/${next.slug}`}
                className="group flex items-center gap-6 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
              >
                <div className="relative aspect-[16/10] w-32 shrink-0 overflow-hidden rounded-xl ring-1 ring-line sm:w-44">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-canvas/40 to-transparent"
                  />
                  {nextHasCover ? (
                    <Image
                      src={next.coverImage}
                      alt=""
                      fill
                      sizes="176px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      {...blurProps(next.coverImage)}
                    />
                  ) : (
                    <div
                      aria-hidden
                      className="size-full bg-elevated"
                      style={{
                        backgroundImage:
                          "radial-gradient(ellipse 80% 90% at 70% 20%, color-mix(in oklab, var(--accent) 14%, transparent), transparent 65%)",
                      }}
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-dim">
                    {sections.caseStudy.nextProject}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink transition-colors duration-200 group-hover:text-accent sm:text-3xl">
                    {next.title}
                  </h2>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-ink-dim">
                    View case study
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </nav>
          </article>
        </div>
      </div>
    </main>
  );
}
