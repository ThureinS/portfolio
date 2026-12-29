import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.flatMap(({ page }) =>
      page
        ? [
            {
              url: baseUrl + page,
              lastModified: new Date(),
              changeFrequency: "monthly" as const,
              priority: 0.8,
            },
          ]
        : [],
    ),
  ];
}
