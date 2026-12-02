import Link from "next/link";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { uiCopy } from "@/data/content";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "text";
export type ButtonSize = "sm" | "md" | "lg";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Trailing arrow. Forward-navigation primaries only (DS-36). */
  withArrow?: boolean;
  className?: string;
  children: React.ReactNode;
};

type AsLink = CommonProps & {
  href: string;
  external?: boolean;
  onClick?: never;
  type?: never;
  disabled?: never;
  loading?: never;
};

type AsButton = CommonProps & {
  href?: never;
  external?: never;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit";
  disabled?: boolean;
  /** Keeps the width, swaps the label for a spinner, sets aria-busy and
      blocks repeat presses. The label stays in the accessible name. */
  loading?: boolean;
};

export type ButtonProps = AsLink | AsButton;

/* Colour 150ms, press 0.97 in 100ms, spring release: the `pressable` utility
   (globals.css). Focus is the global outline (offset 4 for pills). */
const baseClasses =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold select-none " +
  "pressable focus-pill disabled:pointer-events-none disabled:opacity-50";

/* No glow at rest; the glow is the primary CTA's hover state and nothing else. */
const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-solid text-white hover:bg-[color-mix(in_oklab,var(--accent-solid)_88%,white)] hover:shadow-glow",
  secondary:
    "border border-line-control text-ink hover:border-(--accent-edge) hover:bg-(--fill-hover)",
  text: "text-ink-dim hover:bg-(--fill-hover) hover:text-ink",
};

/* 36 / 44 / 48 px. sm is for persistent chrome (the header) and grows to 44 on
   touch screens. */
const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm pointer-coarse:h-11",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-7 text-base",
};

type StyleProps = Pick<CommonProps, "variant" | "size" | "className">;

/** Shared styling, so other link/button elements (e.g. BookingButton) look and
    press exactly like Button. */
export function buttonClassName({ variant = "primary", size = "md", className }: StyleProps) {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
}

export function ButtonContent({
  withArrow = false,
  external = false,
  loading = false,
  children,
}: {
  withArrow?: boolean;
  external?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      {/* opacity, not visibility: the label keeps the width AND the name. */}
      <span className={cn("inline-flex items-center gap-2", loading && "opacity-0")}>
        {children}
        {withArrow && (
          <ArrowRight
            aria-hidden
            className="-mr-1 size-(--icon-sm) transition-transform duration-(--duration-hover) ease-out group-hover:translate-x-0.5"
          />
        )}
      </span>
      {loading && (
        <LoaderCircle aria-hidden className="absolute size-(--icon-md) animate-spin motion-reduce:animate-[spin_2s_linear_infinite]" />
      )}
      {external && <span className="sr-only"> {uiCopy.newTab}</span>}
    </>
  );
}

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", withArrow = false, className, children } = props;
  const classes = buttonClassName({ variant, size, className });

  if (props.href !== undefined) {
    const externalProps = props.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      <Link href={props.href} className={classes} {...externalProps}>
        <ButtonContent withArrow={withArrow} external={props.external}>
          {children}
        </ButtonContent>
      </Link>
    );
  }

  const loading = props.loading ?? false;
  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled || loading}
      aria-busy={loading || undefined}
      className={cn(classes, loading && "disabled:opacity-100")}
    >
      <ButtonContent withArrow={withArrow} loading={loading}>
        {children}
      </ButtonContent>
    </button>
  );
}
