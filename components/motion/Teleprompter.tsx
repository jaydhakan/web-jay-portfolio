"use client";

import { useRef } from "react";
import { gsap, useGSAP, type ScrollTrigger } from "@/lib/gsap";
import { hex } from "@/lib/tokens";

type TeleprompterProps = {
  /** Plain text: it is split into word spans at render time. */
  children: string;
  className?: string;
  as?: "p" | "div" | "blockquote";
};

/**
 * Scroll-lit word reveal. Words start dim and light up in sequence tied to
 * scroll progress (scrubbed), fully lit by 40% of the element's travel.
 *
 * The words are rendered as spans on the server, so GSAP only changes their
 * colour. It used to run SplitText after load, and that re-split landed when
 * the web fonts arrived and registered as a layout shift (~0.19 at 768px).
 * The dim state is set at runtime under no-preference only; reduced motion and
 * no-JS keep the text fully lit and readable.
 */
export function Teleprompter({ children, className, as = "p" }: TeleprompterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const Tag = as;
  const words = children.split(/\s+/).filter(Boolean);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = root.querySelectorAll<HTMLElement>("[data-word]");
        // Light words from --ink-dim (~8:1, readable) up to --ink, never from
        // near-zero opacity. Hex twins because GSAP can't tween oklch.
        gsap.set(targets, { color: hex.inkDim });
        gsap.to(targets, {
          color: hex.ink,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: (st: ScrollTrigger) =>
              st.start + 0.4 * (window.innerHeight + (root.offsetHeight ?? 0)),
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  // The readable copy is the sr-only span (read once, full contrast); the
  // visible word spans are aria-hidden, so the dim state never trips contrast
  // checks or duplicates for screen readers.
  return (
    <Tag className={className}>
      <span className="sr-only">{children}</span>
      <span aria-hidden ref={ref}>
        {words.map((w, i) => (
          <span key={i} data-word>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </Tag>
  );
}
