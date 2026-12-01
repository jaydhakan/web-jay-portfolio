import { trustedBy } from "@/data/content";

/**
 * Quiet client-name strip under the hero. Names render as text wordmarks, so
 * nothing implies a logo licence. Hidden entirely when the list is empty.
 */
export function TrustedBy() {
  if (trustedBy.names.length === 0) return null;

  return (
    <section aria-labelledby="trusted-by" className="border-y border-line py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 md:flex-row md:items-center md:gap-10">
        <h2
          id="trusted-by"
          className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-dim"
        >
          {trustedBy.label}
        </h2>
        <ul className="flex flex-wrap items-center gap-x-10 gap-y-3">
          {trustedBy.names.map((name) => (
            <li
              key={name}
              className="font-display text-lg font-semibold tracking-[-0.01em] text-ink/70 sm:text-xl"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
