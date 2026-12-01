/**
 * /notes articles. Typed data rather than MDX: no extra build dependency, the
 * same content rules as data/content.ts (real figures only, no client names
 * beyond the allowed five, no confidential detail), and the draft flag and
 * metadata are type-checked.
 *
 * Drafts (`published: false`) render only under `next dev`, with a banner;
 * production builds never list, render or link them. Before publishing a note,
 * set `published: true` and `date` (ISO, the day it goes live), and resolve
 * every "[JAY: …]" marker in its body.
 *
 * Every figure below comes from the matching case study in data/content.ts.
 * No em dashes in copy; en dashes only in number ranges.
 */

export type NoteBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Note = {
  slug: string;
  title: string;
  /** One or two sentences: card text, meta description and OG description. */
  description: string;
  published: boolean;
  /** ISO date it went live. Required once published (checked at build). */
  date: string;
  /** ISO date of a meaningful revision, if any. */
  updated?: string;
  /** Slug of the case study this note is drawn from. */
  projectSlug: string;
  /** Headline figure for the share card, from that case study. */
  metric: { value: string; label: string };
  body: NoteBlock[];
};

export const notes: Note[] = [];
