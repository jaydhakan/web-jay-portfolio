"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { NavLink } from "@/components/ui/NavLink";
import { notesCopy, profile, siteConfig } from "@/data/content";
import { cn } from "@/lib/utils";

const baseNavLinks = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const notesLink = { label: notesCopy.navLabel, href: "/notes" };

/** `showNotes` comes from the server layout: the Notes link appears only once
    at least one note is visible (published, or any note in `next dev`). */
export function Header({ showNotes = false }: { showNotes?: boolean }) {
  const navLinks = showNotes
    ? [...baseNavLinks.slice(0, 3), notesLink, baseNavLinks[3]]
    : baseNavLinks;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Sliding active-link indicator (new_plan 5.1): a small accent dot that
  // glides under the active desktop nav link. Measure the active link's box
  // (relative to the positioned <nav>) on route change / resize / font-load,
  // then drive a transform-only CSS transition.
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [indicator, setIndicator] = useState({ x: 0, top: 0, show: false });
  useEffect(() => {
    const measure = () => {
      const idx = navLinks.findIndex(
        (l) => pathname === l.href || pathname.startsWith(`${l.href}/`),
      );
      const el = idx >= 0 ? linkRefs.current[idx] : null;
      if (!el || el.offsetParent === null) {
        setIndicator((p) => (p.show ? { ...p, show: false } : p));
        return;
      }
      setIndicator({
        x: el.offsetLeft + el.offsetWidth / 2 - 2,
        top: el.offsetTop + el.offsetHeight - 6,
        show: true,
      });
    };
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    // Re-measure once Syne settles (display:swap shifts label widths).
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
    // navLinks changes only with showNotes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, showNotes]);

  // Scroll-driven chrome (scrolled bg + smart-hide) from native scroll. Read
  // menuOpen via ref so the subscription never needs to re-bind.
  const menuOpenRef = useRef(menuOpen);
  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);
  useEffect(() => {
    let prevY = window.scrollY;
    const onScroll = (y: number) => {
      setScrolled(y > 60);
      // Smart-hide: scrolling down past the hero margin hides; any upward
      // scroll shows. Suppressed while the mobile menu is open.
      setHidden(y > prevY && y > 160 && !menuOpenRef.current);
      prevY = y;
    };
    const handler = () => onScroll(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // The overlay stays mounted for a 150 ms fade after it closes (G-06).
  // `menuShown` = mounted; `menuOpen && !menuShown` adjusts during render.
  const [menuShown, setMenuShown] = useState(false);
  if (menuOpen && !menuShown) setMenuShown(true);
  const menuExiting = menuShown && !menuOpen;
  useEffect(() => {
    if (!menuExiting) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => setMenuShown(false), reduce ? 0 : 150);
    return () => window.clearTimeout(t);
  }, [menuExiting]);

  // Close the overlay on navigation (state adjustment during render, per
  // react.dev "adjusting state when props change" — no effect needed).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  // Lock scroll behind the mobile overlay.
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Dialog focus: move focus into the overlay when it opens, hand it back to the
  // toggle when it closes, and keep Tab cycling inside while it is open.
  const toggleRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  useEffect(() => {
    if (menuOpen) {
      wasOpen.current = true;
      dialogRef.current?.querySelector<HTMLElement>("button, a")?.focus();
      const onTab = (e: KeyboardEvent) => {
        if (e.key !== "Tab" || !dialogRef.current) return;
        const items = dialogRef.current.querySelectorAll<HTMLElement>("button, a");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      };
      window.addEventListener("keydown", onTab);
      return () => window.removeEventListener("keydown", onTab);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      toggleRef.current?.focus({ preventScroll: true });
    }
  }, [menuOpen]);

  // On /contact itself, "Let's Talk" jumps to the form instead of a no-op
  // same-page navigation.
  const talkHref = pathname === "/contact" ? "#contact-name" : "/contact";
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          // Chrome rides the critically damped spring both ways (hide and reveal
          // are the same path, mirrored). The material materializes — blur,
          // tint and hairline ease in together — instead of switching on.
          "fixed inset-x-0 top-0 z-(--z-header) transition-[translate,background-color,box-shadow,backdrop-filter] duration-(--duration-spring) ease-spring motion-reduce:transition-[background-color,box-shadow]",
          scrolled || menuOpen ? "material-chrome" : "bg-transparent",
          hidden && "-translate-y-full",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-full"
          >
            <Image
              src={profile.photo}
              alt=""
              width={32}
              height={32}
              className="size-8 rounded-full object-cover ring-1 ring-line-control"
            />
            <span className="text-sm font-semibold text-ink-dim transition-colors duration-(--duration-hover) group-hover:text-ink">
              Jay Dhakan
            </span>
          </Link>

          <nav aria-label="Primary" className="relative hidden items-center gap-1 md:flex">
            {navLinks.map((link, i) => (
              <NavLink
                key={link.href}
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                href={link.href}
                density="header"
                current={isActive(link.href)}
                className="focus-pill"
              >
                {link.label}
              </NavLink>
            ))}
            <div className="ml-3 flex items-center gap-2">
              <Button href={talkHref} size="sm">
                Let&apos;s Talk
              </Button>
            </div>
            <span
              aria-hidden
              className="pointer-events-none absolute left-0 size-1 rounded-full bg-accent transition-[transform,opacity] duration-(--duration-ui) ease-out-strong motion-reduce:transition-none"
              style={{
                top: indicator.top,
                transform: `translateX(${indicator.x}px)`,
                opacity: indicator.show ? 1 : 0,
              }}
            />
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <IconButton
              ref={toggleRef}
              label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="-mr-1.5 text-ink"
            >
              {menuOpen ? <X /> : <Menu />}
            </IconButton>
          </div>
        </div>
      </header>

      {menuShown && (
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            inert={menuExiting}
            className={cn(
              "fixed inset-0 z-(--z-overlay) flex flex-col bg-canvas md:hidden",
              menuExiting ? "anim-fade-out pointer-events-none" : "anim-fade",
            )}
          >
            <div className="flex h-16 items-center justify-end px-6">
              <IconButton label="Close menu" onClick={() => setMenuOpen(false)} className="-mr-1.5 text-ink">
                <X />
              </IconButton>
            </div>
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-2 px-8 pb-24">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "block rounded-lg py-3 font-display text-h2 font-semibold transition-[color,opacity] duration-(--duration-hover) active:opacity-70",
                      isActive(link.href) ? "text-accent" : "text-ink hover:text-accent",
                    )}
                  >
                    {link.label}
                  </Link>
                </div>
              ))}
              <div className="mt-6" onClick={() => setMenuOpen(false)}>
                <Button href={talkHref} size="lg" withArrow>
                  Let&apos;s Talk
                </Button>
              </div>
              <div className="mt-10 border-t border-line pt-6">
                {siteConfig.isAvailable && (
                  <p className="flex items-center gap-2 text-sm font-medium text-positive">
                    <span aria-hidden className="size-2 rounded-full bg-positive" />
                    {siteConfig.availabilityNote}
                  </p>
                )}
                <NavLink href={`mailto:${siteConfig.email}`} className="mt-2 font-mono">
                  {siteConfig.email}
                </NavLink>
              </div>
            </nav>
          </div>
        )}
    </>
  );
}
