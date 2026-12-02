import { nav, profile, seo, services, siteConfig, type Project } from "@/data/content";
import { siteUrl } from "@/lib/site";

/**
 * schema.org JSON-LD builders. Facts only (no ratings or reviews: self-review
 * star markup is against Google's guidelines and the site's content rules).
 */

const PERSON_ID = `${siteUrl}/#person`;
const SERVICE_ID = `${siteUrl}/#service`;
const WEBSITE_ID = `${siteUrl}/#website`;

const sameAs = [siteConfig.linkedinUrl, siteConfig.githubUrl, siteConfig.upworkUrl];

/** Site-wide graph: the website, Jay as a Person, and his consulting service. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: siteUrl,
        name: siteConfig.name,
        description: seo.home.description,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        description: siteConfig.tagline,
        url: `${siteUrl}/about`,
        image: `${siteUrl}${profile.photo}`,
        email: `mailto:${siteConfig.email}`,
        address: { "@type": "PostalAddress", addressCountry: "IN" },
        knowsAbout: profile.skills,
        sameAs,
      },
      {
        "@type": "ProfessionalService",
        "@id": SERVICE_ID,
        name: `${siteConfig.name}, ${siteConfig.role}`,
        description: seo.services.description,
        url: `${siteUrl}/services`,
        image: `${siteUrl}/opengraph-image`,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        address: { "@type": "PostalAddress", addressCountry: "IN" },
        areaServed: "Worldwide",
        founder: { "@id": PERSON_ID },
        sameAs,
        makesOffer: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.description },
        })),
      },
    ],
  };
}

/** Home › … breadcrumb trail. `trail` excludes Home; paths are site-relative. */
export function breadcrumbs(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: nav.home, path: "" }, ...trail].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${siteUrl}${c.path}`,
    })),
  };
}

export function caseStudyArticle(project: Project) {
  const url = `${siteUrl}/work/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.title,
    description: project.description,
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image/card`,
    datePublished: project.datePublished,
    dateModified: project.dateModified ?? project.datePublished,
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    about: project.category,
    keywords: project.tech.join(", "),
  };
}
