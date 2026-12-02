import { notFound } from "next/navigation";
import { notesCopy } from "@/data/content";
import { getNote, visibleNotes } from "@/lib/notes";
import { metricCard, ogSize } from "@/lib/og-card";

export const size = ogSize;
export const contentType = "image/png";
export const alt = notesCopy.shareAlt;
export const dynamicParams = false;

export function generateStaticParams() {
  return visibleNotes().map((n) => ({ slug: n.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();
  return metricCard({
    eyebrow: notesCopy.eyebrow,
    title: note.title,
    metric: note.metric.value,
    metricLabel: note.metric.label,
  });
}
