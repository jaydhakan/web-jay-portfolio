"use client";

import { booking, siteConfig } from "@/data/content";
import { buttonClassName, ButtonContent } from "@/components/ui/Button";
import { loadCalendly, openCalendlyPopup } from "@/lib/calendly";

type BookingButtonProps = {
  variant?: "primary" | "ghost";
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
  className?: string;
};

/**
 * "Book a free consultation" button. A real link to the Calendly page (works
 * with no JS, middle-click and "open in new tab"); a plain click opens
 * Calendly's popup instead, loading its script on demand. If the script can't
 * load, the booking page opens in a new tab. Renders nothing until
 * `siteConfig.bookingUrl` is set.
 */
export function BookingButton({ variant = "primary", size = "md", withArrow = false, className }: BookingButtonProps) {
  const url = siteConfig.bookingUrl;
  if (!url) return null;

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle new-tab/window intents.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const trigger = e.currentTarget;
    loadCalendly()
      .then((calendly) =>
        openCalendlyPopup(calendly, url, { label: booking.heading, closeLabel: booking.closeLabel, trigger }),
      )
      .catch(() => {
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
      onClick={onClick}
      className={buttonClassName({ variant, size, withArrow, className })}
    >
      <ButtonContent variant={variant} size={size} withArrow={withArrow}>
        {siteConfig.bookingLabel}
      </ButtonContent>
    </a>
  );
}
