import type { Metadata } from "next";
import { langs, type Lang } from "./i18n";
import { pageMetadata } from "./seo";

export type LegalPageId = "impressum" | "datenschutz";

const texts: Record<LegalPageId, Record<Lang, { title: string; description: string }>> = {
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

/** Title, description, canonical і hreflang однієї мовної версії. Юридичні сторінки є всіма мовами. */
export const legalMetadata = (page: LegalPageId, lang: Lang): Metadata =>
  pageMetadata({ ...texts[page][lang], path: `/${page}`, lang, langs });
