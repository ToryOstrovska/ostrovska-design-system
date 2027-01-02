import type { ComponentType, ReactNode } from "react";
import type { Lang, SitePages } from "@/lib/i18n";
import { getSitePages } from "@/lib/work-pages";
import { SiteBackToTop } from "@/components/BackToTop/SiteBackToTop";
import { Navigation } from "@/components/Navigation/Navigation";
import { PageTransition } from "@/src/components/motion/PageTransition";
import { Footer } from "@/src/components/sections/Footer";
import { SiteAnalytics } from "./SiteAnalytics";

/**
 * Шапка й футер сайту. Використовують layout кожної мови (`app/(site)`, `app/en`, `app/de`) і 404;
 * адмінка /keystatic має власну основу, тому їх не має.
 * `Texts` — провайдер мови (`i18n/<мова>/provider.tsx`). Його дає layout, а не вибір тут: інакше браузер вантажив би
 * словники всіх мов на кожній сторінці. `lang` — мова шапки й футера, коли вона інша, ніж у `<html>`.
 */
export async function SiteShell({
  Texts,
  lang,
  children,
}: {
  Texts: ComponentType<{ pages: SitePages; children: ReactNode }>;
  lang?: Lang;
  children: ReactNode;
}) {
  return (
    <Texts pages={await getSitePages()}>
      <Shell lang={lang}>{children}</Shell>
    </Texts>
  );
}

/** Сама розкладка, без текстів: їх дає провайдер мови. Окремо — лише для 404 (app/global-not-found.tsx). */
export function Shell({ lang, children }: { lang?: Lang; children: ReactNode }) {
  return (
    <div lang={lang} className="flex min-h-dvh flex-col">
      <PageTransition />
      <Navigation />
      <div className="flex flex-1 flex-col">
        {children}
        <SiteBackToTop />
        <Footer />
      </div>
      <SiteAnalytics />
    </div>
  );
}
