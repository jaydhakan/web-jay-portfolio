import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { privacyPolicy, projects, termsOfUse } from "@/data/content";
import { publishedNotes } from "@/lib/notes";

const base = siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  const legal = [
    ...(privacyPolicy.published ? ["/privacy"] : []),
    ...(termsOfUse.published ? ["/terms"] : []),
  ];
  const pages: MetadataRoute.Sitemap = ["", "/work", "/about", "/services", "/contact", ...legal].map(
    (path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: path === "" ? 1 : 0.8,
    }),
  );

  const caseStudies: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${base}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const notes = publishedNotes();
  const notePages: MetadataRoute.Sitemap = [
    ...(notes.length > 0 ? [{ url: `${base}/notes`, lastModified: new Date(notes.map((n) => n.updated ?? n.date).sort().at(-1)!), changeFrequency: "monthly" as const, priority: 0.7 }] : []),
    ...notes.map((n) => ({
      url: `${base}/notes/${n.slug}`,
      lastModified: new Date(n.updated ?? n.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];

  return [...pages, ...caseStudies, ...notePages];
}
