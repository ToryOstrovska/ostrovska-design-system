import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import { foxLandingScript } from "./fox-landing";
import { themeScript } from "./theme";
import { ThemeRestore } from "./ThemeRestore";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ostrovska Design System",
  description: "Дизайн-система для сайту-портфоліо",
};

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
        {children}
      </body>
    </html>
  );
}
