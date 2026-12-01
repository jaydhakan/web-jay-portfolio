import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { contentDates, privacyPolicy, projects, termsOfUse } from "@/data/content";
import { publishedNotes } from "@/lib/notes";

/**
 * <lastmod> comes from real content dates recorded in the data (contentDates,
 * each project's datePublished/dateModified, each note's date/updated, each
 * legal page's `updated`), never from build time. A route with no recorded
 * date gets no <lastmod> rather than a made-up one.
 */
const base = siteUrl;

const day = (iso: string | undefined) => (iso ? new Date(`${iso}T00:00:00Z`) : undefined);
const latest = (dates: (string | undefined)[]) => dates.filter(Boolean).sort().at(-1);

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = ["/", "/work", "/about", "/services", "/contact"].map((path) => ({
    url: path === "/" ? base : `${base}${path}`,
    lastModified: day(contentDates[path]),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));

  const legal: MetadataRoute.Sitemap = [
    { path: "/privacy", page: privacyPolicy },
    { path: "/terms", page: termsOfUse },
  ]
    .filter(({ page }) => page.published)
    .map(({ path, page }) => ({
      url: `${base}${path}`,
      lastModified: day(page.updated),
      changeFrequency: "yearly",
      priority: 0.3,
    }));

  const caseStudies: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${base}/work/${p.slug}`,
    lastModified: day(p.dateModified ?? p.datePublished),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const notes = publishedNotes();
  const notePages: MetadataRoute.Sitemap =
    notes.length === 0
      ? []
      : [
          {
            url: `${base}/notes`,
            lastModified: day(latest(notes.map((n) => n.updated ?? n.date))),
            changeFrequency: "monthly",
            priority: 0.7,
          },
          ...notes.map((n) => ({
            url: `${base}/notes/${n.slug}`,
            lastModified: day(n.updated ?? n.date),
            changeFrequency: "yearly" as const,
            priority: 0.6,
          })),
        ];

  return [...pages, ...legal, ...caseStudies, ...notePages];
}
