import type { NoteBlock } from "@/data/notes";

/** Long-form article body: a readable measure, real headings and lists. */
export function NoteBody({ blocks }: { blocks: NoteBlock[] }) {
  return (
    <div className="mt-10">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <h2 key={i} className="mt-12 font-display text-2xl font-semibold tracking-tight text-ink">
                {b.text}
              </h2>
            );
          case "ul":
            return (
              <ul key={i} className="mt-5 list-disc space-y-3 pl-5 text-[1.0625rem] leading-relaxed text-ink-dim marker:text-accent">
                {b.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote key={i} className="mt-8 border-l-2 border-accent pl-5 text-lg leading-relaxed text-ink">
                {b.text}
              </blockquote>
            );
          default:
            return (
              <p key={i} className="mt-5 text-[1.0625rem] leading-relaxed text-ink-dim">
                {b.text}
              </p>
            );
        }
      })}
    </div>
  );
}
