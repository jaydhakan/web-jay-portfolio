import { notFound } from "next/navigation";
import { projects } from "@/data/content";
import { formatStat } from "@/data/work";
import { metricCard, ogSize } from "@/lib/og-card";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Case study share card";
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/** Share card: the case study's title and its headline result. Projects with
    no measured result show their outcome line instead of a number. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const first = project.caseStudy.results[0];
  return metricCard({
    eyebrow: `Case study · ${project.industry}`,
    title: project.title,
    metric: first ? formatStat(first) : "",
    metricLabel: first ? first.label : project.result,
  });
}
