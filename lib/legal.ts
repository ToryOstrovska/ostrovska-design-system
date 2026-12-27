import type { Metadata } from "next";
import { pageMetadata } from "./seo";

/** Мови юридичних сторінок, у порядку чипів над заголовком. Решта сайту — лише українською. */
export const legalLangs = [
  { lang: "uk", label: "Українська" },
  { lang: "de", label: "Deutsch" },
  { lang: "en", label: "English" },
] as const;

export type LegalLang = (typeof legalLangs)[number]["lang"];
export type LegalPageId = "impressum" | "datenschutz";

/** Українська — `/impressum`, решта мов — `/impressum/<мова>`. */
export const legalPath = (page: LegalPageId, lang: LegalLang) => (lang === "uk" ? `/${page}` : `/${page}/${lang}`);

/** Усі адреси юридичних сторінок, для sitemap. */
export const legalPaths = (["impressum", "datenschutz"] as const).flatMap((page) =>
  legalLangs.map(({ lang }) => legalPath(page, lang)),
);

const locales: Record<LegalLang, string> = { uk: "uk_UA", de: "de_DE", en: "en_US" };

const texts: Record<LegalPageId, Record<LegalLang, { title: string; description: string }>> = {
  impressum: {
    uk: {
      title: "Правова інформація (Impressum) – Вікторія Островська",
      description: "Правова інформація сайту-портфоліо Вікторії Островської: дані власниці сайту за § 5 DDG.",
    },
    de: {
      title: "Impressum – Viktoriia Ostrovska",
      description: "Impressum der Portfolio-Website von Viktoriia Ostrovska: Angaben gemäß § 5 DDG.",
    },
    en: {
      title: "Legal Notice (Impressum) – Viktoriia Ostrovska",
      description: "Legal notice of Viktoriia Ostrovska’s portfolio website: information in accordance with § 5 DDG.",
    },
  },
  datenschutz: {
    uk: {
      title: "Політика конфіденційності – Вікторія Островська",
      description:
        "Політика конфіденційності сайту-портфоліо Вікторії Островської: які дані обробляє сайт і які ви маєте права.",
    },
    de: {
      title: "Datenschutzerklärung – Viktoriia Ostrovska",
      description:
        "Datenschutzerklärung der Portfolio-Website von Viktoriia Ostrovska: welche Daten die Website verarbeitet und welche Rechte Sie haben.",
    },
    en: {
      title: "Privacy Policy – Viktoriia Ostrovska",
      description:
        "Privacy policy of Viktoriia Ostrovska’s portfolio website: what data the website processes and what rights you have.",
    },
  },
};

/** Title, description, canonical і hreflang однієї мовної версії. `x-default` — українська: це мова сайту. */
export function legalMetadata(page: LegalPageId, lang: LegalLang): Metadata {
  return pageMetadata({
    ...texts[page][lang],
    path: legalPath(page, lang),
    locale: locales[lang],
    languages: {
      ...Object.fromEntries(legalLangs.map(({ lang: other }) => [other, legalPath(page, other)])),
      "x-default": legalPath(page, "uk"),
    },
  });
}
