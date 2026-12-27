import type { Metadata } from "next";
import { dictionaries } from "../i18n";
import { uk } from "../i18n/uk";
import { defaultLang, localePath, ogLocales, type Lang } from "./i18n";

export const siteUrl = "https://ostrovska-design-system.vercel.app";

const siteNames: Record<Lang, string> = {
  uk: "Вікторія Островська",
  de: "Viktoriia Ostrovska",
  en: "Viktoriia Ostrovska",
};

/**
 * Спільна картинка для шерингу, 1200×630: для всіх сторінок і кейсів без власної `ogImage`.
 * Власної англійської й німецької поки немає: коли зʼявляться файли, впиши їх сюди замість української.
 */
const ukrainianImage = {
  url: "/og-default.jpg",
  width: 1200,
  height: 630,
};
const defaultImages: Record<Lang, typeof ukrainianImage> = { uk: ukrainianImage, de: ukrainianImage, en: ukrainianImage };

/** Опис картинки — мовою сторінки, доки словника немає — український. */
const defaultImage = (lang: Lang) => ({ ...defaultImages[lang], alt: (dictionaries[lang].common ?? uk.common).shareImageAlt });

export interface PageSeo {
  title: string;
  description: string;
  /** Українська адреса від кореня сайту, без мови: з неї й `lang` складається єдина правильна (`canonical`, `og:url`). Немає лише в 404. */
  path?: string;
  /** Мова сторінки. */
  lang?: Lang;
  /** Мови, якими ця сторінка вже є (`hreflang`), разом із її власною. */
  langs?: readonly Lang[];
  /** Власна картинка сторінки: адреса від кореня сайту. */
  image?: { url: string; width: number; height: number; alt: string };
}

/** Адреси сторінки всіма її мовами. `x-default` — українська: вона головна. Лише одна мова — перелічувати нічого. */
export const languageAlternates = (path: string, langs: readonly Lang[]) =>
  langs.length > 1
    ? { ...Object.fromEntries(langs.map((lang) => [lang, localePath(lang, path)])), "x-default": localePath(defaultLang, path) }
    : undefined;

/**
 * Title, description і Open Graph однієї сторінки. Кожна сторінка викликає його сама:
 * Next зливає metadata поверхнево, і без власного `openGraph` сторінка взяла б заголовок головної.
 * Повні адреси картинок Next складає з `metadataBase` (app/RootDocument.tsx).
 */
export function pageMetadata({ title, description, path, lang = defaultLang, langs = [lang], image = defaultImage(lang) }: PageSeo): Metadata {
  const url = path && localePath(lang, path);
  return {
    title,
    description,
    ...(path && { alternates: { canonical: url, languages: languageAlternates(path, langs) } }),
    openGraph: { type: "website", locale: ogLocales[lang], siteName: siteNames[lang], title, description, url, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
