import { uiCopy } from "@/data/content";
import { cn } from "@/lib/utils";

type CommonProps = {
  /** Accessible name (rendered sr-only, so the new-tab hint can follow it). */
  label: string;
  /** The icon. Sized by the button (--icon-md); pass it without a size class. */
  children: React.ReactNode;
  className?: string;
};

type AsLink = CommonProps & {
  href: string;
  /** Opens in a new tab and says so to screen readers. */
  external?: boolean;
  ref?: never;
  onClick?: never;
  "aria-expanded"?: never;
};

type AsButton = CommonProps & {
  href?: never;
  external?: never;
  ref?: React.Ref<HTMLButtonElement>;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  "aria-expanded"?: boolean;
};

export type IconButtonProps = AsLink | AsButton;

/* 44px round hit area, one icon size, quiet until hovered, presses to 0.94. */
const classes =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink-dim " +
  "pressable [--press-scale:0.94] hover:bg-(--fill-hover) hover:text-ink " +
  "[&_svg]:size-(--icon-md) [&_svg]:shrink-0";

/** Round icon-only control: header menu/close and every social icon link. */
export function IconButton(props: IconButtonProps) {
  const { label, children, className } = props;
  const icon = (
    <>
      <span aria-hidden className="contents">
        {children}
      </span>
      <span className="sr-only">
        {label}
        {props.external && ` ${uiCopy.newTab}`}
      </span>
    </>
  );

  if (props.href !== undefined) {
    const externalProps = props.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      <a href={props.href} className={cn(classes, className)} {...externalProps}>
        {icon}
      </a>
    );
  }

  const { ref, onClick, "aria-expanded": expanded } = props;
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      className={cn(classes, className)}
    >
      {icon}
    </button>
  );
}
