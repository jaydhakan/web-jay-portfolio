import type { Project } from "@/data/content";
import { formatStat } from "@/data/work";
import { cn } from "@/lib/utils";

/**
 * Cover for projects without a screenshot. Instead of an empty box or a fake
 * "screenshot", it leads with the project's real headline number (its first
 * structured result), or its one-line outcome when it has no figures.
 */
export function MetricCover({
  project,
  className,
  size = "lg",
}: {
  project: Project;
  className?: string;
  size?: "md" | "lg";
}) {
  const first = project.caseStudy.results[0];

  return (
    <div
      aria-hidden
      className={cn("relative flex size-full flex-col justify-between overflow-hidden bg-elevated p-6 sm:p-8", className)}
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 90% at 75% 15%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 65%)," +
          "linear-gradient(to right, color-mix(in oklab, var(--ink) 4%, transparent) 1px, transparent 1px)," +
          "linear-gradient(to bottom, color-mix(in oklab, var(--ink) 4%, transparent) 1px, transparent 1px)",
        backgroundSize: "auto, 48px 48px, 48px 48px",
      }}
    >
      <span className="text-label font-medium uppercase text-ink-dim">
        {project.category}
      </span>

      <div>
        {first ? (
          <>
            <p
              className={cn(
                "font-display font-bold leading-none text-ink tabular-nums",
                size === "lg" ? "text-mega" : "text-stat",
              )}
            >
              {formatStat(first)}
            </p>
            <p className="mt-3 max-w-xs text-sm font-medium text-ink-dim">{first.label}</p>
          </>
        ) : (
          <p
            className={cn(
              "max-w-md font-display font-bold leading-tight text-ink",
              size === "lg" ? "text-h2" : "text-2xl",
            )}
          >
            {project.result}
          </p>
        )}
      </div>
    </div>
  );
}
