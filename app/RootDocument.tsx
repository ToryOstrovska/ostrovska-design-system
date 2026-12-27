import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";
import { fontVariables } from "./fonts";
import { foxLandingScript } from "./fox-landing";
import { motionScript } from "./motion";
import { pageScrolledScript } from "./page-scrolled";
import { themeScript } from "./theme";
import { ThemeRestore } from "./ThemeRestore";
import "./globals.css";

/** Спільне для всіх сторінок; title, description і og кожна сторінка дає сама (lib/seo.ts). */
export const rootMetadata: Metadata = { metadataBase: new URL(siteUrl) };

/**
 * Основа сторінки: html, шрифти, тема. Кореневих layout кілька, по одному на мову (`app/(site)`, `app/en`, `app/de`)
 * і свій в адмінки: так сервер одразу віддає правильний `<html lang>`. Перехід між ними — звичайне завантаження сторінки.
 * Шапка й футер (docs/layout.md) — у SiteShell, щоб їх не було на /keystatic. Тло сторінки — однотонний `canvas` (body);
 * клітинку дають самі зони з малим текстом (`tone="grid"` / `"grid-end"` у Section, StatusPage) і верх футера.
 * Сторінка дає лише `<main className="flex-1">`: на високому екрані футер притиснутий до низу.
 */
export function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: скрипти в <head> міняють data-theme, data-fox-landing, data-motion і data-page-scrolled на <html> ще до React, і це очікувано.
    // data-scroll-behavior: під час переходу між сторінками Next вимикає плавну прокрутку з globals.css, і нова сторінка
    // відкривається одразу зверху. Якорі в межах сторінки лишаються плавними.
    <html lang={lang} data-scroll-behavior="smooth" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Збережена тема ставиться до першого показу сторінки — без блимання. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Захід на сайт ззовні: лисичка «приземляється» в плиту логотипа. */}
        <script dangerouslySetInnerHTML={{ __html: foxLandingScript }} />
        {/* Прокручено: фон шапки суцільний ще до React. */}
        <script dangerouslySetInnerHTML={{ __html: pageScrolledScript }} />
        {/* Вміст, який зʼявляється через GSAP, схований ще до першого кадру. */}
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <ThemeRestore />
        {children}
      </body>
    </html>
  );
}
