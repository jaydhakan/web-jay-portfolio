import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { notesCopy, projects } from "@/data/content";
import { formatNoteDate, getNote, readingMinutes, visibleNotes } from "@/lib/notes";
import { pageMetadata, siteUrl } from "@/lib/site";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbs } from "@/lib/structured-data";
import { NoteBody } from "@/components/notes/NoteBody";
import { CTABanner } from "@/components/sections/CTABanner";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleNotes().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  const meta = pageMetadata({
    path: `/notes/${note.slug}`,
    title: note.title,
    description: note.description,
    type: "article",
    ownShareImage: true,
    ...(note.published ? { publishedTime: note.date, modifiedTime: note.updated } : {}),
  });
  // Drafts only ever render in dev, but never let one be indexed.
  return note.published ? meta : { ...meta, robots: { index: false, follow: false } };
}

export default async function NotePage({ params }: PageProps) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  const project = projects.find((p) => p.slug === note.projectSlug);
  const url = `${siteUrl}/notes/${note.slug}`;

  return (
    <main id="main-content" tabIndex={-1} className="pt-32">
      <ScrollProgress />
      {note.published && (
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: note.title,
              description: note.description,
              datePublished: note.date,
              dateModified: note.updated ?? note.date,
              mainEntityOfPage: url,
              url,
              image: `${url}/opengraph-image`,
              author: { "@id": `${siteUrl}/#person` },
              publisher: { "@id": `${siteUrl}/#person` },
            },
            breadcrumbs([
              { name: notesCopy.navLabel, path: "/notes" },
              { name: note.title, path: `/notes/${note.slug}` },
            ]),
          ]}
        />
      )}

      <article className="mx-auto max-w-3xl px-6 pb-24">
        <ArrowLink href="/notes" back>
          {notesCopy.backLabel}
        </ArrowLink>

        {!note.published && (
          <p role="note" className="mt-8 rounded-field bg-(--fill-hover) px-4 py-3 text-sm text-ink-dim ring-1 ring-inset ring-line">
            {notesCopy.draftBanner}
          </p>
        )}

        <header className="mt-10">
          <p className="text-sm text-ink-dim">
            {note.published ? (
              <>
                {notesCopy.publishedPrefix} <time dateTime={note.date}>{formatNoteDate(note.date)}</time>
                {note.updated && (
                  <>
                    <span aria-hidden> · </span>
                    {notesCopy.updatedPrefix} <time dateTime={note.updated}>{formatNoteDate(note.updated)}</time>
                  </>
                )}
              </>
            ) : (
              notesCopy.draftLabel
            )}
            <span aria-hidden> · </span>
            {readingMinutes(note)} {notesCopy.readingTime}
          </p>
          <h1 className="mt-4 font-display text-h1 font-bold text-ink">
            {note.title}
          </h1>
          <p className="mt-6 measure text-xl leading-relaxed text-ink">{note.description}</p>
        </header>

        <NoteBody blocks={note.body} />

        {project && (
          <nav aria-label={notesCopy.relatedLabel} className="mt-16 border-t border-line pt-8">
            <ArrowLink href={`/work/${project.slug}`} className="text-base">
              {notesCopy.relatedLabel}: {project.title}
            </ArrowLink>
          </nav>
        )}
      </article>

      <CTABanner />
    </main>
  );
}
