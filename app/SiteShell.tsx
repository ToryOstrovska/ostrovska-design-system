import { SiteBackToTop } from "@/components/BackToTop/SiteBackToTop";
import { Navigation } from "@/components/Navigation/Navigation";
import { PageTransition } from "@/src/components/motion/PageTransition";
import { Footer } from "@/src/components/sections/Footer";

/**
 * Шапка й футер сайту. Використовують layout кожної мови (`app/(site)`, `app/en`, `app/de`) і 404;
 * адмінка /keystatic має власну основу, тому їх не має.
 * `lang` — мова самої шапки й футера, коли вона інша, ніж у `<html>`: сторінка має тоді свій `<main lang>`.
 */
export function SiteShell({ lang, children }: { lang?: string; children: React.ReactNode }) {
  return (
    <div lang={lang} className="flex min-h-dvh flex-col">
      <PageTransition />
      <Navigation />
      <div className="flex flex-1 flex-col">
        {children}
        <SiteBackToTop />
        <Footer />
      </div>
    </div>
  );
}
