"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { NavLink } from "@/components/ui/NavLink";
import { sections } from "@/data/content";

type SidebarItem = { id: string; label: string };

type CaseStudySidebarProps = {
  title: string;
  items: SidebarItem[];
};

/**
 * Sticky section nav for the case-study split (catalog #13). An accent indicator
 * slides along the rail to the section in view — the active-item line indicator
 * formalizing the scrollytelling. IntersectionObserver drives the active id;
 * the indicator is a 2 px bar placed with translateY + scaleY (transform only,
 * DS-19), written straight to the DOM. The first placement is instant; only
 * later moves glide (CS-20). Anchor clicks are native jumps (scroll-mt clears the header).
 */
export function CaseStudySidebar({ title, items }: CaseStudySidebarProps) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  /* Active = the LAST section (in document order) inside the top 40% of the
     viewport, so the one being entered wins over the one being left. At the
     very bottom of the page the last section is forced: a short final section
     ("The Results") can never reach that band on its own (CS-00). */
  useEffect(() => {
    const visible = new Set<string>();
    let atBottom = false;
    const pick = () => {
      if (atBottom) return setActiveId(items[items.length - 1]?.id ?? null);
      for (let i = items.length - 1; i >= 0; i--) {
        if (visible.has(items[i].id)) return setActiveId(items[i].id);
      }
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        pick();
      },
      { rootMargin: "0px 0px -60% 0px" },
    );
    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const root = document.documentElement;
        const bottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
        if (bottom !== atBottom) {
          atBottom = bottom;
          pick();
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  // Slide the accent indicator to the active item.
  useEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator || !activeId) return;
    const el = list.querySelector<HTMLElement>(`[data-id="${activeId}"]`);
    if (!el) return;
    indicator.style.transform = `translateY(${el.offsetTop}px) scaleY(${el.offsetHeight})`;
    if (indicator.dataset.placed) return;
    // First placement: show it in place, then enable the transition for later moves.
    indicator.style.opacity = "1";
    const raf = requestAnimationFrame(() => (indicator.dataset.placed = "true"));
    return () => cancelAnimationFrame(raf);
  }, [activeId, items]);

  return (
    <nav aria-label={sections.caseStudy.sectionsNavLabel} className="flex flex-col gap-6">
      <p className="text-sm font-semibold text-ink">{title}</p>
      <div className="relative">
        <span aria-hidden className="absolute left-0 top-0 h-full w-0.5 bg-line" />
        <span
          ref={indicatorRef}
          aria-hidden
          className="absolute left-0 top-0 h-px w-0.5 origin-top bg-accent motion-safe:data-placed:transition-transform motion-safe:data-placed:duration-(--duration-spring) motion-safe:data-placed:ease-spring"
          style={{ opacity: 0 }}
        />
        <ul ref={listRef} className="flex flex-col">
          {items.map((item) => (
            <li key={item.id} data-id={item.id}>
              <NavLink
                href={`#${item.id}`}
                density="toc"
                current={activeId === item.id}
                currentValue="location"
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
      <Button href="/contact" size="md" withArrow className="w-fit">
        {sections.caseStudy.ctaLabel}
      </Button>
    </nav>
  );
}
