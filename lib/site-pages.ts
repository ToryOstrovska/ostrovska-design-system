import { dictionaries } from "../i18n";
import type { TextSection } from "../i18n/types";
import { langs, type Lang, type SitePages } from "./i18n";
import { getWorkList, sectionPath, workHref } from "./work";

/** Сторінки, тексти яких лежать у словнику: адреса → розділ. */
const textPages: Record<string, TextSection> = {
  "/": "home",
  "/about": "about",
  "/contact": "contact",
  "/feedback": "feedback",
  "/play": "play",
};

const legalPages = ["/impressum", "/datenschutz"];

/** Сторінки з картками кейсів: чи є вони певною мовою, видно лише за кейсами. */
const directions = Object.keys(sectionPath) as (keyof typeof sectionPath)[];

const translated = (lang: Lang, section: TextSection) => Boolean(dictionaries[lang].common && dictionaries[lang][section]);

/**
 * Які сторінки якими мовами є. Одне джерело для 404, sitemap, hreflang, посилань і перемикача мов.
 * Сторінка мовою зʼявляється, коли є переклад `common` і її розділу словника; кейс — коли є ще й опублікований переклад
 * у Keystatic. /work є, щойно перекладено словник: без кейсів там порожній стан; /automation — лише з кейсами.
 * Без кешу: її читає й next.config.ts. На сторінках — `getSitePages` (lib/work-pages.ts).
 */
export async function readSitePages(): Promise<SitePages> {
  const pages: SitePages = Object.fromEntries(legalPages.map((path) => [path, [...langs]]));
  const add = (path: string, lang: Lang) => (pages[path] ??= []).push(lang);

  for (const lang of langs) {
    for (const [path, section] of Object.entries(textPages)) if (translated(lang, section)) add(path, lang);
    if (!translated(lang, "work")) continue;
    for (const direction of directions) {
      const work = await getWorkList(direction, lang);
      if (work.length > 0 || direction === "design") add(sectionPath[direction], lang);
      for (const { slug } of work) add(workHref(direction, slug), lang);
    }
  }
  return pages;
}

/** Мови, якими сторінку варто показувати пошуковикам: /work без жодного кейсу цією мовою — порожній стан, тож його в sitemap і hreflang немає. */
export const indexedLangs = (pages: SitePages, path: string): Lang[] =>
  (pages[path] ?? []).filter(
    (lang) =>
      path !== sectionPath.design ||
      lang === "uk" ||
      Object.keys(pages).some((page) => page.startsWith(`${sectionPath.design}/`) && pages[page]?.includes(lang)),
  );

/** Адреси, які взагалі бувають, крім самих кейсів: у next.config.ts за ними відсікаються сторінки без перекладу. */
export const staticPaths = [...Object.keys(textPages), ...Object.values(sectionPath)];
