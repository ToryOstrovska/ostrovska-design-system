import { Section, SectionHeading } from "./Section";
import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";
import { NoWrap } from "./NoWrap";
import { YearStickers } from "./YearStickers";

/** Зірочки на полях (docs/layout.md, «Зірочки»). 768 і 1024 — праве поле; 1440 — праворуч від колонки 960. */
const stars = [
  "hidden md:block lg:hidden -right-5 top-1/2 size-1.5 text-decor-star-4",
  "hidden lg:block -right-11 top-24 size-3 text-decor-star-3 xl:right-28",
  "hidden lg:block -right-9 bottom-28 size-3.75 text-decor-star-1 xl:right-8",
];

/** Секція «Мій шлях»: три стікери з роками, під ними опис вибраного (`YearStickers`). Спершу відкрито 2026. Колонка до 960 px. */
export function AboutPath({ lang }: { lang: Lang }) {
  const text = getText(lang, "about").path;
  return (
    <Section
      id="about-path"
      labelledBy="about-path-title"
      tone="none"
      stars={stars}
      className="flex flex-col gap-6 md:gap-8"
    >
      <SectionHeading id="about-path-title">{text.title}</SectionHeading>
      <div data-reveal="text">
        <YearStickers steps={text.steps.map((step) => ({ ...step, text: <NoWrap>{step.text}</NoWrap> }))} label={text.label} />
      </div>
    </Section>
  );
}
