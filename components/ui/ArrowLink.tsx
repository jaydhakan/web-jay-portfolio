import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { uiCopy } from "@/data/content";
import { cn } from "@/lib/utils";

type ArrowLinkProps = {
  href: string;
  /** New tab: ArrowUpRight + an sr-only "(opens in a new tab)". */
  external?: boolean;
  /** Back link: quiet ink-dim, leading ArrowLeft. */
  back?: boolean;
  className?: string;
  children: React.ReactNode;
};

/* The arrow nudges 2px in its own direction; colour moves in 150ms; a press
   dims it. -my-2 keeps the 36px (44px on touch) hit area off the layout. */
const base =
  "group -my-2 inline-flex items-center gap-1.5 py-2 text-sm font-semibold pointer-coarse:min-h-11 " +
  "transition-[color,opacity] duration-(--duration-hover) ease-out active:opacity-70";
const icon = "size-(--icon-sm) shrink-0 transition-transform duration-(--duration-hover) ease-out";

/** One arrow link for "View all work", "View case study", back links… (§6). */
export function ArrowLink({ href, external = false, back = false, className, children }: ArrowLinkProps) {
  const classes = cn(base, back ? "text-ink-dim hover:text-ink" : "text-accent hover:text-ink", className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <ArrowUpRight
          aria-hidden
          className={cn(icon, "group-hover:translate-x-0.5 group-hover:-translate-y-0.5")}
        />
        <span className="sr-only"> {uiCopy.newTab}</span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {back && <ArrowLeft aria-hidden className={cn(icon, "group-hover:-translate-x-0.5")} />}
      {children}
      {!back && <ArrowRight aria-hidden className={cn(icon, "group-hover:translate-x-0.5")} />}
    </Link>
  );
}
