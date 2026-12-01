"use client";

import { useEffect } from "react";
import Script from "next/script";
import { siteConfig } from "@/data/content";
import { linkEvent, track } from "@/lib/analytics";

/**
 * Self-hosted Umami (stats.vectanix.com): cookieless page views, plus the
 * booking / WhatsApp / email clicks, detected from the link itself so every
 * button, footer icon and contact link is covered from one place.
 * Loads at idle time; tracks only on the production domain; honours DNT.
 */
export function Analytics() {
  const { scriptSrc, websiteId, domain } = siteConfig.analytics;

  useEffect(() => {
    if (!websiteId) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      const event = link ? linkEvent(link.getAttribute("href") ?? "") : null;
      if (event) track(event, { page: window.location.pathname });
    };
    // Capture phase: runs even when a handler (e.g. the Calendly popup)
    // prevents the link's default action.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [websiteId]);

  if (!websiteId) return null;
  return (
    <Script
      src={scriptSrc}
      strategy="lazyOnload"
      data-website-id={websiteId}
      data-domains={domain}
      data-do-not-track="true"
    />
  );
}
