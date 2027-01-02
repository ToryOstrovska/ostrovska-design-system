import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/** Пошуковикам відкрито все, крім API. Адмінку й превʼю закриває `noindex` на самих сторінках. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
