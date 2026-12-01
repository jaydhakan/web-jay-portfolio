import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { privacyPolicy, projects, termsOfUse } from "@/data/content";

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

  return [...pages, ...caseStudies];
}
