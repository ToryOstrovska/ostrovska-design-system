import { MotionMain } from "@/src/components/motion/MotionMain";
import { About } from "@/src/components/sections/About";
import { Contact } from "@/src/components/sections/Contact";
import { Hero } from "@/src/components/sections/Hero";
import { Process } from "@/src/components/sections/Process";
import { Services } from "@/src/components/sections/Services";

/**
 * Головна: секції в порядку з docs/homepage.md — hero, services, about, process, contact. Шапка й футер — в app/layout.tsx.
 * Кожна секція сама дає фон на всю ширину й контейнер 1296 px. Клітинка — в hero
 * й contact; з contact вона переходить у верх футера без стику (`grid-end`).
 */
export default function Home() {
  return (
    <MotionMain className="flex-1">
      <Hero />
      <Services />
      <About />
      <Process />
      <Contact />
    </MotionMain>
  );
}
