import Link from "next/link";
import { uiCopy } from "@/data/content";
import { cn } from "@/lib/utils";

export type NavLinkDensity = "header" | "quiet" | "toc";

type NavLinkProps = {
  href: string;
  density?: NavLinkDensity;
  /** Marks the current page/section: accent colour + aria-current. */
  current?: boolean;
  /** aria-current value when `current` (a section in a TOC is "location"). */
  currentValue?: "page" | "location" | "true";
  external?: boolean;
  ref?: React.Ref<HTMLAnchorElement>;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  className?: string;
  children: React.ReactNode;
};

/* Colour only on hover (no text slide). Every density reaches 44px on touch. */
const densityClasses: Record<NavLinkDensity, { base: string; idle: string; current: string }> = {
  /* Header bar: a pill that fills on hover. */
  header: {
    base:
      "inline-flex items-center rounded-full px-4 py-2 text-sm font-medium pointer-coarse:min-h-11 " +
      "transition-[color,background-color] duration-(--duration-hover) ease-out active:bg-(--fill-press)",
    idle: "text-ink-dim hover:bg-(--fill-hover) hover:text-ink",
    current: "text-accent",
  },
  /* Footer nav, contact list, email links: text that brightens. */
  quiet: {
    base:
      "inline-flex w-fit items-center py-2.5 text-sm pointer-coarse:min-h-11 " +
      "transition-[color,opacity] duration-(--duration-hover) ease-out active:opacity-70",
    idle: "text-ink-dim hover:text-ink",
    current: "text-accent",
  },
  /* Table of contents beside long pages. */
  toc: {
    base:
      "block py-1.5 pl-4 text-sm pointer-coarse:py-3 " +
      "transition-[color,opacity] duration-(--duration-hover) ease-out active:opacity-70",
    idle: "text-ink-dim hover:text-ink",
    current: "font-medium text-accent",
  },
};

/** Navigation link in three densities (§6). Internal paths use next/link;
    hashes, mailto: and external URLs are plain anchors. */
export function NavLink({
  href,
  density = "quiet",
  current = false,
  currentValue = "page",
  external = false,
  ref,
  onClick,
  className,
  children,
}: NavLinkProps) {
  const d = densityClasses[density];
  const shared = {
    ref,
    href,
    onClick,
    "aria-current": current ? currentValue : undefined,
    className: cn(d.base, current ? d.current : d.idle, className),
  };

  if (href.startsWith("/")) {
    return <Link {...shared}>{children}</Link>;
  }

  return (
    <a {...shared} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
      {external && <span className="sr-only"> {uiCopy.newTab}</span>}
    </a>
  );
}
