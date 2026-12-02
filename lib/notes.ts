import { notes, type Note, type NoteBlock } from "@/data/notes";

/** Drafts are visible only under `next dev`; production builds never ship them. */
const showDrafts = process.env.NODE_ENV === "development";

for (const note of notes) {
  if (note.published && !/^\d{4}-\d{2}-\d{2}$/.test(note.date)) {
    throw new Error(`data/notes.ts: published note "${note.slug}" needs an ISO \`date\` (YYYY-MM-DD).`);
  }
  // CS-09: an unresolved "[JAY: …]" marker must never ship.
  if (note.published && JSON.stringify(note).includes("[JAY")) {
    throw new Error(`data/notes.ts: published note "${note.slug}" still contains a "[JAY" marker.`);
  }
}

/** Notes this build may render, newest first. */
export function visibleNotes(): Note[] {
  return notes
    .filter((n) => n.published || showDrafts)
    .sort((a, b) => (b.date || "9999").localeCompare(a.date || "9999"));
}

export function getNote(slug: string): Note | undefined {
  return visibleNotes().find((n) => n.slug === slug);
}

/** Published only, for the sitemap (never drafts, even in dev). */
export function publishedNotes(): Note[] {
  return notes.filter((n) => n.published);
}

export function hasVisibleNotes(): boolean {
  return visibleNotes().length > 0;
}

function blockWords(b: NoteBlock): number {
  const text = b.type === "ul" ? b.items.join(" ") : b.text;
  return text.split(/\s+/).filter(Boolean).length;
}

/** Whole minutes at ~220 words a minute, at least 1. */
export function readingMinutes(note: Note): number {
  return Math.max(1, Math.round(note.body.reduce((n, b) => n + blockWords(b), 0) / 220));
}

export function formatNoteDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
