import { dictionaries } from "@/i18n";
import { DeTexts } from "@/i18n/de/provider";
import { EnTexts } from "@/i18n/en/provider";
import { UkTexts } from "@/i18n/uk/provider";
import { defaultLang, type Lang } from "@/lib/i18n";
import { getSitePages } from "@/lib/work-pages";
import { SiteBackToTop } from "@/components/BackToTop/SiteBackToTop";
import { Navigation } from "@/components/Navigation/Navigation";
import { PageTransition } from "@/src/components/motion/PageTransition";
import { Footer } from "@/src/components/sections/Footer";

const providers = { uk: UkTexts, en: EnTexts, de: DeTexts };

/**
 * Шапка й футер сайту. Використовують layout кожної мови (`app/(site)`, `app/en`, `app/de`) і 404;
 * адмінка /keystatic має власну основу, тому їх не має.
 * Перекладу шапки й футера (`common`) ще немає — вони українські, з власним `lang`: так зараз на юридичних сторінках,
 * у яких є свій `<main lang>`.
 */
export async function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const shellLang = dictionaries[lang].common ? lang : defaultLang;
  const Texts = providers[shellLang];
  return (
    <Texts pages={await getSitePages()}>
      <Shell lang={shellLang === lang ? undefined : shellLang}>{children}</Shell>
    </Texts>
  );
}

/** Сама розкладка, без текстів: їх дає провайдер мови. Окремо — лише для 404 (app/global-not-found.tsx). */
export function Shell({ lang, children }: { lang?: Lang; children: React.ReactNode }) {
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
