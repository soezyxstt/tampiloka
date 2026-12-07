import type { MetadataRoute } from "next";
import { absoluteSiteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/admin",
          "/f/",
          "/docs/internal",
          "/en/docs/internal",
        ],
      },
    ],
    sitemap: absoluteSiteUrl("/sitemap.xml"),
  };
}
