"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type SidebarItem = { id: string; label: string };

type CaseStudySidebarProps = {
  title: string;
  items: SidebarItem[];
};

/**
 * Sticky section nav for the case-study split (catalog #13). An accent indicator
 * slides along the rail to the section in view — the active-item line indicator
 * formalizing the scrollytelling. IntersectionObserver drives the active id;
 * the indicator transform/height are written straight to the DOM (no per-frame
 * state). Anchor clicks are native jumps (scroll-mt clears the header).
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
    indicator.style.transform = `translateY(${el.offsetTop}px)`;
    indicator.style.height = `${el.offsetHeight}px`;
  }, [activeId, items]);

  return (
    <nav aria-label="Case study sections" className="flex flex-col gap-6">
      <p className="text-sm font-semibold text-ink">{title}</p>
      <div className="relative">
        <span aria-hidden className="absolute left-0 top-0 h-full w-px bg-line" />
        <span
          ref={indicatorRef}
          aria-hidden
          className="absolute left-0 top-0 w-px bg-accent transition-[transform,height] duration-(--duration-spring) ease-spring"
          style={{ height: 0 }}
        />
        <ul ref={listRef} className="flex flex-col">
          {items.map((item) => (
            <li key={item.id} data-id={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={activeId === item.id ? "true" : undefined}
                className={cn(
                  "block rounded py-1.5 pl-4 text-sm transition-colors duration-200",
                  activeId === item.id ? "font-medium text-accent" : "text-ink-dim hover:text-ink",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Button href="/contact" size="md" className="w-fit">
        Start a Similar Project
      </Button>
    </nav>
  );
}
