import type { MetadataRoute } from "next";
import { getCaseStudySlugs } from "@/lib/case-studies";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = [
    {
      url: siteConfig.url,
      changeFrequency: "monthly" as const,
      priority: 1,
    },
  ];

  const caseStudyRoutes = getCaseStudySlugs().map((slug) => ({
    url: `${siteConfig.url}/work/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...home, ...caseStudyRoutes];
}
