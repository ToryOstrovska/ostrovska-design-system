import { SiteBackToTop } from "@/components/BackToTop/SiteBackToTop";
import { Navigation } from "@/components/Navigation/Navigation";
import { PageTransition } from "@/src/components/motion/PageTransition";
import { Footer } from "@/src/components/sections/Footer";

/**
 * Шапка й футер сайту. Використовують app/(site)/layout.tsx і 404 (app/not-found.tsx);
 * адмінка /keystatic лежить поза (site), тому їх не має.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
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
