"use client";

import { createContext, use, type ReactNode } from "react";
import { localePath, type Lang, type SitePages } from "@/lib/i18n";
import type { Texts, TextSection, Translation } from "./types";

interface Site {
  lang: Lang;
  texts: Translation;
  /** Які сторінки якими мовами є: за ними перекладаються адреси посилань і працює перемикач мов. */
  pages: SitePages;
}

const SiteContext = createContext<Site | null>(null);

/** Мова й тексти для клієнтських компонентів. Ставлять його лише `uk/provider.tsx`, `en/provider.tsx` і `de/provider.tsx`: кожен несе в браузер одну мову. */
export function SiteTexts({ children, ...site }: Site & { children: ReactNode }) {
  return <SiteContext value={site}>{children}</SiteContext>;
}

function useSite() {
  const site = use(SiteContext);
  if (!site) throw new Error("Немає текстів сайту: компонент стоїть поза SiteShell (у Storybook — поза декоратором preview.tsx).");
  return site;
}

export const useLang = () => useSite().lang;
export const useSitePages = () => useSite().pages;

/** Розділ словника мовою сторінки: `useText("home").process.title`. На сервері — `getText` (i18n/server.ts). */
export function useText<Section extends TextSection>(section: Section): Texts[Section] {
  const { lang, texts } = useSite();
  const text = texts[section];
  if (!text) throw new Error(`Немає перекладу: i18n/${lang}/${section}.ts`);
  return text as Texts[Section];
}

/**
 * Адреса мовою сторінки. У коді пишемо українську (`/about`, `/#services`): на англійській сторінці вона стане `/en/about`,
 * якщо та сторінка англійською вже є, інакше лишиться українська. Зовнішні адреси, файли й `#якір` не міняються.
 */
export function useHref() {
  const { lang, pages } = useSite();
  return (href: string) => (pages[href.split("#")[0]]?.includes(lang) ? localePath(lang, href) : href);
}
