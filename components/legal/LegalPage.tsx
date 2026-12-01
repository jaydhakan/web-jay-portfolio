import { legalCopy, type LegalPage as LegalPageData } from "@/data/content";

/** Plain, readable long-form page for /privacy and /terms. */
export function LegalPage({ page }: { page: LegalPageData }) {
  const updated = new Date(`${page.updated}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <main id="main-content" tabIndex={-1} className="pb-24 pt-32">
      <article className="mx-auto max-w-3xl px-6">
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">{page.title}</h1>
        <p className="mt-4 text-sm text-ink-dim">
          {legalCopy.updatedPrefix} <time dateTime={page.updated}>{updated}</time>
        </p>
        <p className="mt-8 text-[1rem] leading-relaxed text-ink sm:text-lg">{page.intro}</p>
        {page.sections.map((section) => (
          <section key={section.heading} className="mt-12">
            <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">{section.heading}</h2>
            {section.body.map((para) => (
              <p key={para} className="mt-4 text-[1rem] leading-relaxed text-ink-dim">
                {para}
              </p>
            ))}
          </section>
        ))}
      </article>
    </main>
  );
}
