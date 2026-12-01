import { Check } from "lucide-react";
import { feasibilitySprint as sprint } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** The paid first step on /services. Renders nothing until a price is set. */
export function FeasibilitySprint() {
  if (!sprint.price.trim()) return null;

  return (
    <section
      aria-labelledby="sprint-heading"
      className="mt-6 grid gap-8 rounded-3xl bg-surface p-8 ring-1 ring-line sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14"
    >
      <div>
        <SectionLabel>{sprint.eyebrow}</SectionLabel>
        <h2 id="sprint-heading" className="mt-4 text-2xl font-semibold text-ink">
          {sprint.name}
        </h2>
        <p className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-ink">{sprint.price}</p>
        <p className="mt-2 text-sm text-ink-dim">{sprint.duration}</p>
        <p className="mt-5 max-w-md text-base leading-relaxed text-ink-dim">{sprint.summary}</p>
      </div>
      <div className="flex flex-col">
        <ul className="flex-1 space-y-3">
          {sprint.includes.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-ink-dim">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm font-medium text-positive">{sprint.creditNote}</p>
        <div className="mt-6">
          <Button href={sprint.cta.href} withArrow>
            {sprint.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
