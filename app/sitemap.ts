import type { MetadataRoute } from "next";
import { legalPaths } from "@/lib/legal";
import { siteUrl } from "@/lib/seo";
import { getPublishedWork, workHref } from "@/lib/work";
import { hasAutomation, workCacheLife } from "@/lib/work-pages";

const pages = ["/", "/work", "/about", "/contact", "/feedback", ...legalPaths];

/** Сторінки для пошуковиків: без /play, превʼю й адмінки. Кейси — кожен за адресою свого напряму, без чернеток. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  workCacheLife();
  const cases = (await getPublishedWork()).map(({ slug, entry }) => workHref(entry.direction, slug));
  const automation = (await hasAutomation()) ? ["/automation"] : [];
  return [...pages, ...automation, ...cases].map((path) => ({ url: new URL(path, siteUrl).href }));
}
