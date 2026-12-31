import type { MetadataRoute } from "next";
import { langs, localePath } from "@/lib/i18n";
import { languageAlternates, siteUrl } from "@/lib/seo";
import { indexedLangs } from "@/lib/site-pages";
import { getSitePages } from "@/lib/work-pages";

const absolute = (path: string) => new URL(path, siteUrl).href;

/** Спершу головні сторінки, далі автоматизації й кейси, юридичні — в кінці. */
const order = ["/", "/work", "/about", "/contact", "/feedback", "/automation"];
const last = ["/impressum", "/datenschutz"];
const rank = (path: string) => (last.includes(path) ? 200 + last.indexOf(path) : order.includes(path) ? order.indexOf(path) : 100);

/**
 * Сторінки для пошуковиків: без /play, превʼю й адмінки. Кожна мова — окрема адреса з посиланнями на решту (hreflang).
 * Мови беремо з `getSitePages`: сторінок без перекладу, чернеток і порожнього /work тут немає.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitePages = await getSitePages();
  const pages = Object.keys(sitePages)
    .map((path) => [path, indexedLangs(sitePages, path)] as const)
    .filter(([path]) => path !== "/play")
    .sort(([a], [b]) => rank(a) - rank(b));

  return pages.flatMap(([path, pageLangs]) => {
    const alternates = Object.entries(languageAlternates(path, pageLangs) ?? {}).map(([lang, url]) => [lang, absolute(url)]);
    return langs
      .filter((lang) => pageLangs.includes(lang))
      .map((lang) => ({
        url: absolute(localePath(lang, path)),
        ...(alternates.length > 0 && { alternates: { languages: Object.fromEntries(alternates) } }),
      }));
  });
}
