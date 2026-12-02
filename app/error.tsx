"use client";

import { useEffect } from "react";
import { errorPages, siteConfig } from "@/data/content";
import { Button } from "@/components/ui/Button";

/**
 * Branded runtime-error boundary — "the descent diverged": the optimizer left
 * the mapped terrain. Must be a client component ({ error, reset }). The primary
 * action is reset() (Button in its no-href button form); error.message is never
 * shown (it could leak internals) — it is logged for debugging, and only the
 * server-stripped error.digest is surfaced as a quiet reference line. Same
 * "Off the contour" shell + contour-ring motion moment as not-found; fully
 * static under reduced motion and no-JS (R7).
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-[80vh] flex-col items-center justify-center px-6 pb-24 pt-32 text-center"
    >
      <svg viewBox="0 0 48 48" fill="none" role="img" aria-label={errorPages.error.ringLabel} className="size-16 text-accent">
        <circle cx="24" cy="24" r="7" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1" />
      </svg>

      <p className="mt-10 flex items-center justify-center gap-3 text-label font-medium uppercase text-ink-dim">
        <span aria-hidden className="block h-px w-6 bg-accent" />
        {errorPages.error.eyebrow}
      </p>

      <h1 className="mt-5 max-w-xl font-display text-h1 font-bold text-ink">{errorPages.error.heading}</h1>

      <p className="mt-5 max-w-md text-base leading-relaxed text-ink-dim">
        {errorPages.error.body}
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Button type="button" size="lg" onClick={() => reset()}>
          {errorPages.error.retry}
        </Button>
        <Button href="/" variant="secondary" size="lg">
          {errorPages.home}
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

      {error.digest && (
        <p className="mt-8 font-mono text-xs text-ink-dim">
          {errorPages.error.referencePrefix} {error.digest}
        </p>
      )}
    </main>
  );
}
