import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { hasAutomation } from "@/lib/work-pages";
import { MotionMain } from "@/src/components/motion/MotionMain";
import { AboutCta } from "@/src/components/sections/AboutCta";
import { AboutDou } from "@/src/components/sections/AboutDou";
import { AboutExperience } from "@/src/components/sections/AboutExperience";
import { AboutIntro } from "@/src/components/sections/AboutIntro";
import { AboutLanguages } from "@/src/components/sections/AboutLanguages";
import { AboutLooking } from "@/src/components/sections/AboutLooking";
import { AboutOutside } from "@/src/components/sections/AboutOutside";
import { AboutPath } from "@/src/components/sections/AboutPath";
import { AboutTools } from "@/src/components/sections/AboutTools";

export const metadata: Metadata = pageMetadata({
  title: "Про мене – Вікторія Островська",
  path: "/about",
  description:
    "UX/UI дизайнерка з 8 роками досвіду в підтримці клієнтів. Мій шлях до дизайну, мови, досвід і робота, яку я шукаю.",
});

/** Сторінка готова зі збірки: заглушка на час завантаження не потрібна (як на головній). */
export const instant = false;

/**
 * Сторінка «Про мене»: секції в порядку з docs/about.md. Шапка й футер — в app/SiteShell.tsx.
 * Клітинка — під усіма секціями, крім «Мови» (`surface`). Фон дають дві обгортки, а не секції: так між секціями
 * немає стиків, а низ сторінки переходить у верх футера.
 */
export default async function AboutPage() {
  const automation = await hasAutomation();
  return (
    <MotionMain className="flex-1">
      <div className="bg-grid under-header">
        <AboutIntro />
        <AboutPath />
        <AboutExperience automation={automation} />
        <AboutTools />
      </div>
      <AboutLanguages />
      <div className="bg-grid-end">
        <AboutDou />
        <AboutLooking />
        <AboutOutside />
        <AboutCta />
      </div>
    </MotionMain>
  );
}
