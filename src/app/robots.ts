import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { IS_UNDER_CONSTRUCTION } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  if (IS_UNDER_CONSTRUCTION) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: ["OAI-SearchBot", "PerplexityBot", "Claude-SearchBot"],
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
