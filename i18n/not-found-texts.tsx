"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { splitLocale, type Lang, type SitePages } from "@/lib/i18n";
import { SiteTexts } from "./client";
import { common as de } from "./de/common";
import { common as en } from "./en/common";
import { uk } from "./uk";
import type { Translation } from "./types";

const none = { home: null, about: null, contact: null, feedback: null, play: null, work: null };
const texts: Record<Lang, Translation> = { uk, en: { ...none, common: en }, de: { ...none, common: de } };

const subscribe = () => () => {};
const readLang = () => {
  const { lang } = splitLocale(window.location.pathname);
  return texts[lang].common ? lang : "uk";
};

/**
 * Мова 404. Сторінка одна на всі адреси, і сервер не знає, яку саме шукали, тож віддає українську; у браузері вона
 * одразу стає мовою адреси (`/en/…`, `/de/…`), якщо є переклад `common`. Разом із нею міняються `<html lang>`, назва вкладки й опис.
 */
export function NotFoundTexts({ pages, children }: { pages: SitePages; children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => "uk" as const);

  useEffect(() => {
    if (lang === "uk") return;
    document.documentElement.lang = lang;
    const { title, description } = texts[lang].common!.notFound.meta;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [lang]);

  return (
    <SiteTexts lang={lang} texts={texts[lang]} pages={pages}>
      {children}
    </SiteTexts>
  );
}
