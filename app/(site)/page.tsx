import { cacheLife } from "next/cache";
import { getWorkList, workCard } from "@/lib/work";
import { MotionMain } from "@/src/components/motion/MotionMain";
import { About } from "@/src/components/sections/About";
import { Contact } from "@/src/components/sections/Contact";
import { FeaturedWork } from "@/src/components/sections/FeaturedWork";
import { Hero } from "@/src/components/sections/Hero";
import { Process } from "@/src/components/sections/Process";
import { Services } from "@/src/components/sections/Services";

/** Сторінка готова зі збірки: заглушка на час завантаження не потрібна (як на /work). */
export const instant = false;

/** Перші два опубліковані дизайн-кейси за полем «Порядок». */
async function getFeatured() {
  "use cache";
  // Як на /work: список змінюється лише зі збіркою, у dev – одразу після збереження в Keystatic.
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 30, revalidate: 1, expire: 3600 });
  else cacheLife("max");
  return (await getWorkList("design")).slice(0, 2).map(workCard);
}

/**
 * Головна: секції в порядку з docs/homepage.md — hero, work, services, about, process, contact. Шапка й футер — в app/layout.tsx.
 * Кожна секція сама дає фон на всю ширину й контейнер 1296 px. Клітинка — в hero
 * й contact; з contact вона переходить у верх футера без стику (`grid-end`).
 */
export default async function Home() {
  return (
    <MotionMain className="flex-1">
      <Hero />
      <FeaturedWork cases={await getFeatured()} />
      <Services />
      <About />
      <Process />
      <Contact />
    </MotionMain>
  );
}
