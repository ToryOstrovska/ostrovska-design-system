import type { MetadataRoute } from "next";
import { langs, localePath, type Lang } from "@/lib/i18n";
import { languageAlternates, siteUrl } from "@/lib/seo";
import { getPublishedWork, workHref } from "@/lib/work";
import { hasAutomation, workCacheLife } from "@/lib/work-pages";

const pages = ["/", "/work", "/about", "/contact", "/feedback"];

const absolute = (path: string) => new URL(path, siteUrl).href;

/** Сторінка всіма мовами, якими вона є: кожна мова — окрема адреса з посиланнями на решту (hreflang). */
function entries(path: string, pageLangs: readonly Lang[]): MetadataRoute.Sitemap {
  const alternates = Object.entries(languageAlternates(path, pageLangs) ?? {}).map(([lang, url]) => [lang, absolute(url)]);
  return pageLangs.map((lang) => ({
    url: absolute(localePath(lang, path)),
    ...(alternates.length > 0 && { alternates: { languages: Object.fromEntries(alternates) } }),
  }));
}

/** Сторінки для пошуковиків: без /play, превʼю й адмінки. Кейси — кожен за адресою свого напряму, без чернеток. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  workCacheLife();
  const cases = (await getPublishedWork()).map(({ slug, entry }) => workHref(entry.direction, slug));
  const automation = (await hasAutomation()) ? ["/automation"] : [];
  return [
    ...[...pages, ...automation, ...cases].flatMap((path) => entries(path, ["uk"])),
    ...["/impressum", "/datenschutz"].flatMap((path) => entries(path, langs)),
  ];
}
