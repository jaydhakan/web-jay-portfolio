import { ChevronDown } from "lucide-react";
import { faq } from "@/data/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

/**
 * FAQ as native disclosure widgets (<details>): keyboard and screen-reader
 * support for free, works without JS. Only answered questions render; the
 * section disappears while none are answered.
 */
export function Faq({ className }: { className?: string }) {
  const items = faq.items.filter((item) => item.a.trim());
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading" className={cn("py-24", className)}>
      <div className="mx-auto max-w-3xl px-6">
        <SectionLabel>{faq.eyebrow}</SectionLabel>
        <h2 id="faq-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {faq.heading}
        </h2>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded py-5 text-left text-[1rem] font-medium text-ink hover:text-accent [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown
                  aria-hidden
                  className="size-5 shrink-0 text-ink-dim transition-transform duration-200 ease-out group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <p className="pb-6 pr-10 text-sm leading-relaxed text-ink-dim sm:text-[1rem]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
