import type { Metadata } from "next";
import { AboutCta } from "@/src/components/sections/AboutCta";
import { AboutExperience } from "@/src/components/sections/AboutExperience";
import { AboutIntro } from "@/src/components/sections/AboutIntro";
import { AboutLanguages } from "@/src/components/sections/AboutLanguages";
import { AboutLooking } from "@/src/components/sections/AboutLooking";
import { AboutOutside } from "@/src/components/sections/AboutOutside";
import { AboutPath } from "@/src/components/sections/AboutPath";

export const metadata: Metadata = {
  title: "Про мене — Вікторія Островська",
};

/**
 * Сторінка «Про мене»: секції в порядку з docs/about.md. Шапка й футер — в app/layout.tsx.
 * Секції прозорі: під ними крапки обгортки з layout, спільні з футером. Виняток — «Мови», фон `surface`.
 */
export default function AboutPage() {
  return (
    <main className="flex-1">
      <AboutIntro />
      <AboutPath />
      <AboutExperience />
      <AboutLanguages />
      <AboutLooking />
      <AboutOutside />
      <AboutCta />
    </main>
  );
}
