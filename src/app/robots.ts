import type { MetadataRoute } from "next";
import { getLaunchpadSiteUrl } from "@/lib/launchpad/tokens";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getLaunchpadSiteUrl();
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/sponsor", "/privacy-policy"],
      disallow: ["/api/", "/avz", "/launchpad/verify/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
