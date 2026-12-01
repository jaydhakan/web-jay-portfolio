/**
 * Umami custom events. A no-op until the Umami script has loaded, and always
 * a no-op off the production domain (the script's data-domains) or when the
 * visitor sends Do Not Track.
 */
export type AnalyticsEvent = "booking_click" | "whatsapp_click" | "email_click" | "contact_sent";

type Umami = { track: (event: string, data?: Record<string, string | number>) => void };

declare global {
  interface Window {
    umami?: Umami;
  }
}

export function track(event: AnalyticsEvent, data?: Record<string, string | number>) {
  try {
    window.umami?.track(event, data);
  } catch {
    // Analytics must never break the page.
  }
}

/** Which tracked action, if any, a link represents. */
export function linkEvent(href: string): AnalyticsEvent | null {
  if (href.startsWith("mailto:")) return "email_click";
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return "whatsapp_click";
  if (/^https:\/\/calendly\.com\//.test(href)) return "booking_click";
  return null;
}
