"use client";

import { useEffect, useRef, useState } from "react";
import { booking, siteConfig } from "@/data/content";
import { buttonClassName, ButtonContent, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { loadCalendly, openCalendlyPopup } from "@/lib/calendly";

type BookingButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

/** A slow first load shows the spinner only after this long (CV-09). */
const BUSY_DELAY_MS = 300;

/**
 * "Book a free consultation" button. A real link to the Calendly page (works
 * with no JS, middle-click and "open in new tab"); a plain click opens
 * Calendly's popup instead, loading its script on demand (prefetched on hover
 * or focus). One popup per click: repeat clicks while it loads are ignored,
 * and a load slower than 300 ms shows a spinner with `aria-busy`. If the
 * script can't load, the booking page opens in a new tab. Renders nothing
 * until `siteConfig.bookingUrl` is set.
 */
export function BookingButton({ variant = "primary", size = "md", className }: BookingButtonProps) {
  const url = siteConfig.bookingUrl;
  const inFlight = useRef(false);
  const busyTimer = useRef<number | undefined>(undefined);
  const [busy, setBusy] = useState(false);

  useEffect(() => () => window.clearTimeout(busyTimer.current), []);

  if (!url) return null;

  const prefetch = () => {
    loadCalendly().catch(() => {});
  };

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle new-tab/window intents.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    busyTimer.current = window.setTimeout(() => setBusy(true), BUSY_DELAY_MS);
    const trigger = e.currentTarget;
    const done = () => {
      window.clearTimeout(busyTimer.current);
      inFlight.current = false;
      setBusy(false);
    };
    loadCalendly()
      .then((calendly) => {
        done();
        openCalendlyPopup(calendly, url, { label: booking.heading, closeLabel: booking.closeLabel, trigger });
      })
      .catch(() => {
        done();
        const win = window.open(url, "_blank", "noopener,noreferrer");
        if (!win) window.location.assign(url);
      });
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-haspopup="dialog"
      aria-busy={busy || undefined}
      onClick={onClick}
      onPointerEnter={prefetch}
      onFocus={prefetch}
      className={buttonClassName({ variant, size, className })}
    >
      {/* Opens a dialog, not a page: no arrow, no new-tab hint (the popup is
          the normal path; the new tab only happens without JS). */}
      <ButtonContent loading={busy}>{siteConfig.bookingLabel}</ButtonContent>
    </a>
  );
}
