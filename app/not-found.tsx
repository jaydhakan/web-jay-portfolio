import type { Metadata } from "next";
import { errorPages, siteConfig } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { LineDraw } from "@/components/motion/LineDraw";

export const metadata: Metadata = {
  title: errorPages.notFound.title,
  robots: { index: false },
};

/**
 * Branded 404 — "Off the contour": a coordinate that fell outside the mapped
 * terrain of The Field. Server component composing the existing client
 * primitives (LineDraw / Button), so the page itself stays a server component.
 * The contour-ring LineDraw is the one motion moment (echoing the About-page
 * divider); the heading is static (B4 motion grammar).
 * Both render fully drawn / fully visible under reduced motion and no-JS (R7).
 */
export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-[80vh] flex-col items-center justify-center px-6 pb-24 pt-32 text-center"
    >
      <LineDraw
        viewBox="0 0 48 48"
        className="size-16 text-accent"
        ariaLabel={errorPages.notFound.ringLabel}
      >
        <circle data-draw cx="24" cy="24" r="7" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <circle data-draw cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.25" fill="none" />
        <circle data-draw cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1" fill="none" />
      </LineDraw>

      <p className="mt-10 flex items-center justify-center gap-3 text-label font-medium uppercase text-ink-dim">
        <span aria-hidden className="block h-px w-6 bg-accent" />
        {errorPages.notFound.eyebrow}
      </p>

      <h1 className="mt-5 max-w-xl font-display text-h1 font-bold text-ink">{errorPages.notFound.heading}</h1>

      <p className="mt-5 max-w-md text-base leading-relaxed text-ink-dim">
        {errorPages.notFound.body}
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Button href="/" size="lg">
          {errorPages.home}
        </Button>
        <Button href={errorPages.notFound.secondary.href} variant="secondary" size="lg">
          {errorPages.notFound.secondary.label}
        </Button>
      </div>

      <p className="mt-6 text-sm text-ink-dim">
        {errorPages.reachMe}{" "}
        <a
          href={`mailto:${siteConfig.email}`}
          className="link-inline"
        >
          {siteConfig.email}
        </a>
      </p>
    </main>
  );
}
