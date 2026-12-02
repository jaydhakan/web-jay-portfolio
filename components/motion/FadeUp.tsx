"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type FadeUpProps = {
  children: React.ReactNode;
  className?: string;
  /** Render element. Defaults to a div; pass "li"/"section" etc. for semantics. */
  as?: keyof React.JSX.IntrinsicElements;
  /** Animate the direct children 50 ms apart instead of the wrapper (grids, lists). */
  stagger?: boolean;
};

/**
 * The site's one content reveal (motion grammar, next-session.md §4): opacity +
 * 8 px rise, 400 ms, power3.out, once, when the element reaches 90% of the
 * viewport; stagger 50 ms.
 *
 * Below the fold only: if the element is already on screen (or above it) when
 * this mounts, nothing happens, so content that painted with the server HTML
 * never blinks out on hydration (CV-13). Above-the-fold entrances use the CSS
 * `.anim-rise` instead. The markup ships visible; GSAP only sets the hidden
 * start state at runtime, so no-JS and reduced motion see the final layout.
 */
export function FadeUp({ children, className, as = "div", stagger = false }: FadeUpProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as "div";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = ref.current;
        if (!el) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        const targets = stagger ? Array.from(el.children) : el;
        if (Array.isArray(targets) && targets.length === 0) return;

        gsap.from(targets, {
          opacity: 0,
          y: 8,
          duration: 0.4,
          ease: "power3.out",
          stagger: stagger ? 0.05 : undefined,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    },
    { scope: ref, dependencies: [stagger] },
  );

  return (
    <Tag ref={ref as React.Ref<HTMLDivElement>} className={className}>
      {children}
    </Tag>
  );
}
