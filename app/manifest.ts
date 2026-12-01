import type { MetadataRoute } from "next";
import { seo, siteConfig } from "@/data/content";
import { hex } from "@/lib/tokens";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name}, ${siteConfig.role}`,
    short_name: siteConfig.name,
    description: seo.home.description,
    start_url: "/",
    display: "browser",
    background_color: hex.base,
    theme_color: hex.base,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
