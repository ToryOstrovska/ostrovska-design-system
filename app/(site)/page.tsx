import type { Metadata } from "next";
import { getReviews } from "@/lib/reviews";
import { pageMetadata } from "@/lib/seo";
import { getFeaturedWork, hasAutomation } from "@/lib/work-pages";
import { MotionMain } from "@/src/components/motion/MotionMain";
import { About } from "@/src/components/sections/About";
import { Contact } from "@/src/components/sections/Contact";
import { FeaturedWork } from "@/src/components/sections/FeaturedWork";
import { Hero } from "@/src/components/sections/Hero";
import { Process } from "@/src/components/sections/Process";
import { Reviews } from "@/src/components/sections/Reviews";
import { Services } from "@/src/components/sections/Services";

export const metadata: Metadata = pageMetadata({
  title: "Вікторія Островська – UX/UI дизайнерка",
  description:
    "UX/UI дизайнерка. Проєктую сайти й застосунки для e-commerce-команд, щоб покупець не кинув кошик на півдорозі.",
  path: "/",
});

/** Сторінка готова зі збірки: заглушка на час завантаження не потрібна (як на /work). */
export const instant = false;

/**
 * Головна: секції в порядку з docs/homepage.md — hero, work, services, about, process, reviews, contact. Шапка й футер — в app/SiteShell.tsx.
 * Кожна секція сама дає фон на всю ширину й контейнер 1296 px. Клітинка — під hero й work (одна обгортка, тож без стику)
 * і в contact; з contact вона переходить у верх футера без стику (`grid-end`).
 */
export default async function Home() {
  const [{ cases, total }, automation, reviews] = await Promise.all([getFeaturedWork(), hasAutomation(), getReviews()]);
  return (
    <MotionMain className="flex-1">
      <div className="bg-grid under-header">
        <Hero />
        <FeaturedWork cases={cases} total={total} automation={automation} />
      </div>
      <Services />
      <About />
      <Process />
      <Reviews reviews={reviews} />
      <Contact />
    </MotionMain>
  );
}
