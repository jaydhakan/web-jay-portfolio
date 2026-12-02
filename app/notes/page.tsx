import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { notesCopy } from "@/data/content";
import { formatNoteDate, readingMinutes, visibleNotes } from "@/lib/notes";
import { pageMetadata } from "@/lib/site";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbs } from "@/lib/structured-data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = pageMetadata({
  path: "/notes",
  title: notesCopy.heading,
  description: notesCopy.intro,
});

/** /notes index. 404 until at least one note is published. */
export default function NotesPage() {
  const list = visibleNotes();
  if (list.length === 0) notFound();

  return (
    <main id="main-content" tabIndex={-1} className="pt-32">
      <JsonLd data={breadcrumbs([{ name: notesCopy.navLabel, path: "/notes" }])} />
      <div className="mx-auto max-w-3xl px-6 pb-(--section-y)">
        <SectionLabel>{notesCopy.eyebrow}</SectionLabel>
        <h1 className="mt-4 font-display text-h1 font-bold text-ink">
          {notesCopy.heading}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-dim">{notesCopy.intro}</p>

        <ul className="mt-14 divide-y divide-line border-y border-line">
          {list.map((note) => (
            <li key={note.slug}>
              <Link
                href={`/notes/${note.slug}`}
                className="group block rounded py-8 transition-opacity duration-(--duration-hover) active:opacity-70"
              >
                <p className="text-xs font-medium text-ink-dim">
                  {note.published ? (
                    <time dateTime={note.date}>{formatNoteDate(note.date)}</time>
                  ) : (
                    <span className="rounded-full px-2 py-0.5 ring-1 ring-inset ring-line">{notesCopy.draftLabel}</span>
                  )}
                  <span aria-hidden> · </span>
                  {readingMinutes(note)} {notesCopy.readingTime}
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold text-ink transition-colors duration-200 group-hover:text-accent">
                  {note.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-dim">{note.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <CTABanner />
    </main>
  );
}
