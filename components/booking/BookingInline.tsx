"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { booking, siteConfig } from "@/data/content";
import { loadCalendly, themedBookingUrl } from "@/lib/calendly";

/**
 * Inline Calendly calendar for /contact. The box reserves its final height up
 * front (no layout shift) and shows a plain link to the booking page until the
 * widget mounts, so no-JS visitors and script failures still get a working way
 * to book. Calendly loads only when the box scrolls near the viewport.
 */
export function BookingInline() {
  const url = siteConfig.bookingUrl;
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "failed">("idle");

  useEffect(() => {
    const host = hostRef.current;
    if (!url || !host) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setStatus("loading");
        loadCalendly()
          .then((calendly) => {
            if (cancelled) return;
            calendly.initInlineWidget({ url: themedBookingUrl(url), parentElement: host });
            host.querySelector("iframe")?.setAttribute("title", booking.heading);
            setStatus("ready");
          })
          .catch(() => !cancelled && setStatus("failed"));
      },
      { rootMargin: "100px 0px" },
    );
    io.observe(host);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [url]);

  if (!url) return null;

  return (
    <div className="surface-card mt-10 overflow-hidden">
      {/* Calendly mounts its iframe in here. Fixed height = no CLS. Phones get
          the height of Calendly's stacked mobile layout, so the page scrolls,
          not the iframe (CV-17). The light color-scheme matches Calendly's
          page; with our dark scheme inherited, the browser paints an opaque
          white canvas around its dark card. */}
      <div ref={hostRef} className="h-[1000px] w-full [color-scheme:light] sm:h-[720px]" />
      {status !== "ready" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <p className="max-w-sm text-sm text-ink-dim" aria-live="polite">
            {status === "failed" ? booking.inlineFailed : status === "loading" ? booking.inlineLoading : booking.inlineIdle}
          </p>
          <ArrowLink href={url} external>
            {booking.openInNewTab}
          </ArrowLink>
        </div>
      )}
    </div>
  );
}
