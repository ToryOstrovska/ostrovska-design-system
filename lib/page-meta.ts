import type { Metadata } from "next";
import { dictionaries } from "../i18n";
import type { Texts } from "../i18n/types";
import type { Lang } from "./i18n";
import { pageMetadata, type PageSeo } from "./seo";
import { indexedLangs } from "./site-pages";
import { sectionPath } from "./work";
import { getCaseMeta, getSitePages } from "./work-pages";

/** Метадані сторінки сайту: canonical і hreflang — за мовами, якими вона є. Порожній список робіт — `noindex`. */
export async function localizedMetadata(lang: Lang, page: Omit<PageSeo, "lang" | "langs"> & { path: string }): Promise<Metadata> {
  const pages = await getSitePages();
  const langs = indexedLangs(pages, page.path);
  const isEmpty = Boolean(pages[page.path]?.includes(lang)) && !langs.includes(lang);
  return { ...pageMetadata({ ...page, lang, langs: isEmpty ? [lang] : langs }), ...(isEmpty && { robots: { index: false } }) };
}

/** Те саме для сторінки, у якої title й description лежать у словнику (`meta`). Перекладу немає — сторінка віддасть 404. */
export async function textPageMetadata(lang: Lang, path: string, section: "home" | "about" | "contact" | "feedback" | "play") {
  const text = dictionaries[lang][section] as Texts[typeof section] | null;
  return text ? localizedMetadata(lang, { ...text.meta, path }) : {};
}

/** /work і /automation. */
export async function workListMetadata(lang: Lang, direction: "design" | "automation"): Promise<Metadata> {
  const text = dictionaries[lang].work;
  if (!text) return {};
  return localizedMetadata(lang, { ...(direction === "design" ? text.meta : text.automationMeta), path: sectionPath[direction] });
}

/** Сторінка кейсу. */
export async function caseMetadata(lang: Lang, direction: "design" | "automation", slug: string): Promise<Metadata> {
  const meta = await getCaseMeta(direction, slug, lang);
  return meta ? localizedMetadata(lang, meta) : {};
}
