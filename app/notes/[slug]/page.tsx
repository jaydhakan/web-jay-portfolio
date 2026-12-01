import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notesCopy, projects, siteConfig } from "@/data/content";
import { formatNoteDate, getNote, readingMinutes, visibleNotes } from "@/lib/notes";
import { pageMetadata, siteUrl } from "@/lib/site";
import { JsonLd } from "@/lib/json-ld";
import { NoteBody } from "@/components/notes/NoteBody";
import { CTABanner } from "@/components/sections/CTABanner";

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
              author: { "@type": "Person", name: siteConfig.name, url: `${siteUrl}/about` },
              publisher: { "@type": "Person", name: siteConfig.name, url: siteUrl },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
                { "@type": "ListItem", position: 2, name: notesCopy.navLabel, item: `${siteUrl}/notes` },
                { "@type": "ListItem", position: 3, name: note.title, item: url },
              ],
            },
          ]}
        />
      )}

      <article className="mx-auto max-w-[68ch] px-6 pb-24">
        <Link
          href="/notes"
          className="group -my-2 inline-flex items-center gap-1.5 rounded-full py-2 text-sm font-medium text-ink-dim transition-colors duration-200 hover:text-ink"
        >
          <ArrowLeft aria-hidden className="size-4 transition-transform duration-200 ease-out group-hover:-translate-x-0.5" />
          {notesCopy.backLabel}
        </Link>

        {!note.published && (
          <p role="note" className="mt-8 rounded-xl border border-err/40 bg-err/[0.06] px-4 py-3 text-sm text-err">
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
              "Draft"
            )}
            <span aria-hidden> · </span>
            {readingMinutes(note)} {notesCopy.readingTime}
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
            {note.title}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-ink">{note.description}</p>
        </header>

        <NoteBody blocks={note.body} />

        {project && (
          <nav aria-label={notesCopy.relatedLabel} className="mt-16 border-t border-line pt-8">
            <Link
              href={`/work/${project.slug}`}
              className="group inline-flex items-center gap-2 rounded text-[1rem] font-medium text-accent hover:text-ink"
            >
              {notesCopy.relatedLabel}: {project.title}
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
            </Link>
          </nav>
        )}
      </article>

      <CTABanner />
    </main>
  );
}
