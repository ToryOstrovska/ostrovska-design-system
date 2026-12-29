import type { Metadata } from "next";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { fontVariables } from "./fonts";
import { foxLandingScript } from "./fox-landing";
import { motionScript } from "./motion";
import { pageLangScript } from "./page-lang";
import { pageScrolledScript } from "./page-scrolled";
import { themeScript } from "./theme";
import { ThemeRestore } from "./ThemeRestore";
import "./globals.css";

// Title, description і og — для головної; інші сторінки мають свої (lib/seo.ts).
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({
    title: "Вікторія Островська – UX/UI-дизайнерка",
    description:
      "UX/UI-дизайнерка. Проєктую сайти й застосунки для e-commerce-команд, щоб покупець не кинув кошик на півдорозі.",
  }),
};

/**
 * Кореневий layout: html, шрифти, тема. Шапка й футер (docs/layout.md) — у SiteShell (app/(site)/layout.tsx),
 * щоб їх не було на /keystatic. Тло сторінки — однотонний `canvas` (body);
 * клітинку дають самі зони з малим текстом (`tone="grid"` / `"grid-end"` у Section, StatusPage) і верх футера.
 * Сторінка дає лише `<main className="flex-1">`: на високому екрані футер притиснутий до низу.
 * Що залежить від адреси (якорі шапки, бульбашка гри), Navigation і Footer визначають самі через usePathname.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: скрипти в <head> міняють data-theme, data-fox-landing, data-motion, data-page-scrolled і lang на <html> ще до React, і це очікувано.
    // data-scroll-behavior: під час переходу між сторінками Next вимикає плавну прокрутку з globals.css, і нова сторінка
    // відкривається одразу зверху. Якорі в межах сторінки лишаються плавними.
    <html lang="uk" data-scroll-behavior="smooth" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Мова сторінки для /impressum/de тощо: до того, як її прочитає скрінрідер. */}
        <script dangerouslySetInnerHTML={{ __html: pageLangScript }} />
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
