import type { Metadata } from "next";
import { siteConfig } from "@/data/content";

/**
 * Absolute site origin. `NEXT_PUBLIC_SITE_URL` (inlined at build) overrides it
 * only when set to a non-empty value; otherwise the real domain in
 * `siteConfig.siteUrl` wins. Never defaults to localhost.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || siteConfig.siteUrl).replace(/\/+$/, "");

/**
 * Per-page metadata: title/description plus a canonical URL and matching
 * Open Graph / Twitter fields. `path` is the route ("/work", "/work/slug").
 * Relative URLs resolve against `metadataBase` set in the root layout.
 */
export function pageMetadata({
  path,
  title,
  description,
  type = "website",
}: {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "en_US",
      type,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
