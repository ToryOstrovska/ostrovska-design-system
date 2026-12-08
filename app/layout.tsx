import type { Metadata } from "next";
import { Navigation } from "@/components/Navigation/Navigation";
import { Footer } from "@/src/components/sections/Footer";
import { fontVariables } from "./fonts";
import { foxLandingScript } from "./fox-landing";
import { themeScript } from "./theme";
import { ThemeRestore } from "./ThemeRestore";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ostrovska Design System",
  description: "Дизайн-система для сайту-портфоліо",
};

/**
 * Спільне для всіх сторінок (docs/layout.md): шапка, футер і крапки `bg-dots` під сторінкою й верхом футера.
 * Обгортка з крапками одна, тож там, де сторінка внизу прозора, візерунок іде до смуги футера без стику.
 * Сторінка дає лише `<main className="flex-1">`: на високому екрані футер притиснутий до низу.
 * Що залежить від адреси (якорі шапки, бульбашка гри), Navigation і Footer визначають самі через usePathname.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: скрипти в <head> міняють data-theme і data-fox-landing на <html> ще до React, і це очікувано.
    <html lang="uk" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Збережена тема ставиться до першого показу сторінки — без блимання. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Перший захід за сесію: лисичка «приземляється» в плиту логотипа. */}
        <script dangerouslySetInnerHTML={{ __html: foxLandingScript }} />
      </head>
      <body>
        <ThemeRestore />
        <div className="flex min-h-dvh flex-col">
          <Navigation />
          <div className="flex flex-1 flex-col bg-dots">
            {children}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
