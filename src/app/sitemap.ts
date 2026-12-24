import type { MetadataRoute } from "next";
import { getLaunchpadSiteUrl } from "@/lib/launchpad/tokens";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getLaunchpadSiteUrl();
  return [
    {
      url: `${siteUrl}/launchpad`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/sponsor`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
