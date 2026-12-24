import type { MetadataRoute } from "next";
import { getLaunchpadSiteUrl } from "@/lib/launchpad/tokens";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getLaunchpadSiteUrl();
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/launchpad", "/sponsor", "/privacy-policy"],
      disallow: ["/api/", "/launchpad/verify/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
