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
/** The site-wide share card from app/opengraph-image.tsx. Setting `openGraph`
    on a page replaces the parent's whole object, so pages re-declare it; a
    segment's own opengraph-image file still takes precedence. */
const defaultShareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}, ${siteConfig.role}`,
};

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
      images: [defaultShareImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [defaultShareImage] },
  };
}
