import { SiteBackToTop } from "@/components/BackToTop/SiteBackToTop";
import { Navigation } from "@/components/Navigation/Navigation";
import { hasAutomation } from "@/lib/work-pages";
import { PageTransition } from "@/src/components/motion/PageTransition";
import { Footer } from "@/src/components/sections/Footer";
import { PageLang } from "./PageLang";

/**
 * Шапка й футер сайту. Використовують app/(site)/layout.tsx і 404 (app/not-found.tsx);
 * адмінка /keystatic лежить поза (site), тому їх не має.
 * `lang="uk"`: шапка й футер українські і на сторінках іншою мовою, а ті мають свій `<main lang>`.
 */
export async function SiteShell({ children }: { children: React.ReactNode }) {
  const automation = await hasAutomation();
  return (
    <div lang="uk" className="flex min-h-dvh flex-col">
      <PageLang />
      <PageTransition />
      <Navigation automation={automation} />
      <div className="flex flex-1 flex-col">
        {children}
        <SiteBackToTop />
        <Footer />
      </div>
    </div>
  );
}
