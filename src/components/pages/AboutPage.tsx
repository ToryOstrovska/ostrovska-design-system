import type { Lang } from "@/lib/i18n";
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

/**
 * Сторінка «Про мене»: секції в порядку з docs/about.md. Шапка й футер — в app/SiteShell.tsx.
 * Клітинка — під усіма секціями, крім «Мови» (`surface`). Фон дають дві обгортки, а не секції: так між секціями
 * немає стиків, а низ сторінки переходить у верх футера.
 */
export async function AboutPage({ lang }: { lang: Lang }) {
  const automation = await hasAutomation(lang);
  return (
    <MotionMain className="flex-1">
      <div className="bg-grid under-header">
        <AboutIntro lang={lang} />
        <AboutPath lang={lang} />
        <AboutExperience automation={automation} lang={lang} />
        <AboutTools />
      </div>
      <AboutLanguages lang={lang} />
      <div className="bg-grid-end">
        <AboutDou lang={lang} />
        <AboutLooking lang={lang} />
        <AboutOutside lang={lang} />
        <AboutCta lang={lang} />
      </div>
    </MotionMain>
  );
}
