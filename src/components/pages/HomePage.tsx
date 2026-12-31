import { getReviews } from "@/lib/reviews";
import type { Lang } from "@/lib/i18n";
import { getFeaturedWork, hasAutomation } from "@/lib/work-pages";
import { MotionMain } from "@/src/components/motion/MotionMain";
import { About } from "@/src/components/sections/About";
import { Contact } from "@/src/components/sections/Contact";
import { FeaturedWork } from "@/src/components/sections/FeaturedWork";
import { Hero } from "@/src/components/sections/Hero";
import { HomeTools } from "@/src/components/sections/HomeTools";
import { Process } from "@/src/components/sections/Process";
import { Reviews } from "@/src/components/sections/Reviews";
import { Services } from "@/src/components/sections/Services";

/**
 * Головна: секції в порядку з docs/homepage.md — hero, work, services, process, tools, reviews, about, contact. Шапка й футер — в app/SiteShell.tsx.
 * Кожна секція сама дає фон на всю ширину й контейнер 1296 px. Клітинка — під hero й work (одна обгортка, тож без стику),
 * у tools і в contact; з contact вона переходить у верх футера без стику (`grid-end`).
 */
export async function HomePage({ lang }: { lang: Lang }) {
  const [{ cases, total }, automation, reviews] = await Promise.all([getFeaturedWork(lang), hasAutomation(lang), getReviews(lang)]);
  return (
    <MotionMain className="flex-1">
      <div className="bg-grid under-header">
        <Hero />
        <FeaturedWork cases={cases} total={total} automation={automation} lang={lang} />
      </div>
      <Services lang={lang} />
      <Process lang={lang} />
      <HomeTools lang={lang} />
      <Reviews reviews={reviews} />
      <About lang={lang} />
      <Contact lang={lang} />
    </MotionMain>
  );
}
