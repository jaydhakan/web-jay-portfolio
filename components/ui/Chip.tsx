import { cn } from "@/lib/utils";

type StaticChipProps = {
  variant?: "static";
  className?: string;
  children: React.ReactNode;
};

type FilterChipProps = {
  variant: "filter";
  pressed: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
  children: React.ReactNode;
};

export type ChipProps = StaticChipProps | FilterChipProps;

/* Static: a label, not a control, so it carries no border or hover. Its own
   translucent fill keeps it visible on any card fill, hovered or not. */
const staticClasses =
  "inline-flex items-center rounded-full bg-(--fill-press) px-3 py-1 text-xs font-medium text-ink-dim ring-1 ring-inset ring-line-subtle";

/* Filter: a toggle (aria-pressed), 44px tall, accent when selected. */
const filterClasses =
  "focus-pill inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium ring-1 ring-inset pressable";

/** Chip (§6): `static` for tags and skills, `filter` for toggle pills. */
export function Chip(props: ChipProps) {
  if (props.variant === "filter") {
    return (
      <button
        type="button"
        aria-pressed={props.pressed}
        onClick={props.onClick}
        className={cn(
          filterClasses,
          props.pressed
            ? "bg-(--accent-subtle) text-accent ring-(--accent-edge)"
            : "text-ink-dim ring-line-control hover:bg-(--fill-hover) hover:text-ink",
          props.className,
        )}
      >
        {props.children}
      </button>
    );
  }

  return <span className={cn(staticClasses, props.className)}>{props.children}</span>;
}
