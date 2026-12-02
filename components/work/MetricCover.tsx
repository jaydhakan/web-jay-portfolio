import type { Project } from "@/data/content";
import { formatStat } from "@/data/work";
import { cn } from "@/lib/utils";

/**
 * Cover for projects without a screenshot. Instead of an empty box or a fake
 * "screenshot", it leads with the project's real headline number (its first
 * structured result), or its one-line outcome when it has no figures.
 *
 * `decorative` hides it from screen readers (e.g. a thumbnail inside a link
 * whose name is the title). Otherwise the figure or outcome line is read; only
 * the category label is hidden (CS-17).
 */
export function MetricCover({
  project,
  className,
  size = "lg",
  decorative = false,
}: {
  project: Project;
  className?: string;
  size?: "sm" | "md" | "lg";
  decorative?: boolean;
}) {
  const first = project.caseStudy.results[0];
  const sm = size === "sm";

  return (
    <div
      aria-hidden={decorative || undefined}
      className={cn(
        "relative flex size-full flex-col justify-between overflow-hidden bg-elevated",
        sm ? "p-3" : "p-6 sm:p-8",
        className,
      )}
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 90% at 75% 15%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 65%)," +
          "linear-gradient(to right, color-mix(in oklab, var(--ink) 4%, transparent) 1px, transparent 1px)," +
          "linear-gradient(to bottom, color-mix(in oklab, var(--ink) 4%, transparent) 1px, transparent 1px)",
        backgroundSize: sm ? "auto, 24px 24px, 24px 24px" : "auto, 48px 48px, 48px 48px",
      }}
    >
      {sm ? (
        <span />
      ) : (
        <span aria-hidden className="text-label font-medium uppercase text-ink-dim">
          {project.category}
        </span>
      )}

      <div>
        {first ? (
          <>
            <p
              className={cn(
                "font-display font-bold leading-none text-ink tabular-nums",
                size === "lg" ? "text-mega" :size === "md" ? "text-stat" : "text-2xl",
              )}
            >
              {formatStat(first)}
            </p>
            {!sm && <p className="mt-3 max-w-xs text-sm font-medium text-ink-dim">{first.label}</p>}
          </>
        ) : (
          <p
            className={cn(
              "max-w-md font-display font-bold text-ink",
              size === "lg" ? "text-h2 leading-tight" : size === "md" ? "text-2xl leading-tight" : "line-clamp-2 text-sm leading-snug",
            )}
          >
            {project.result}
          </p>
        )}
      </div>
    </div>
  );
}
