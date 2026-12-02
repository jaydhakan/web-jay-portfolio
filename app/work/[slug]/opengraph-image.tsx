import { notFound } from "next/navigation";
import { projects, sections } from "@/data/content";
import { formatStat } from "@/data/work";
import { metricCard, ogSize } from "@/lib/og-card";

/** One card per project, with its own alt (CS-35). Served at
    /work/<slug>/opengraph-image/card (see caseStudyArticle in lib/structured-data).
    No generateStaticParams here: Next derives it from this function and the
    page's slugs, and exporting both is a duplicate-export build error. */
export function generateImageMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  return [
    {
      id: "card",
      size: ogSize,
      contentType: "image/png",
      alt: project ? `${sections.caseStudy.shareAlt}: ${project.title}` : sections.caseStudy.shareAlt,
    },
  ];
}

/** Share card: the case study's title and its headline result. Projects with
    no measured result show their outcome line instead of a number. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const first = project.caseStudy.results[0];
  return metricCard({
    eyebrow: `${sections.caseStudy.ogEyebrow} · ${project.industry}`,
    title: project.title,
    metric: first ? formatStat(first) : "",
    metricLabel: first ? first.label : project.result,
  });
}
