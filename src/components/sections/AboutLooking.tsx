import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";
import { NoWrap } from "./NoWrap";
import { Section, SectionHeading } from "./Section";

/** Зірочки на полях (docs/layout.md, «Зірочки»). З 1024 — ліве поле. */
const stars = [
  "hidden lg:block -left-12 top-28 size-3.75 text-decor-star-3",
];

/** Секція «Що я шукаю»: заголовок і панель `decor-stone-soft`, колонка до 960 px. Текст — дослівно з docs/about.md, розділ about-looking. */
export function AboutLooking({ lang }: { lang: Lang }) {
  const text = getText(lang, "about").looking;
  return (
    <Section
      id="about-looking"
      labelledBy="about-looking-title"
      tone="none"
      stars={stars}
      className="flex flex-col gap-6 md:gap-8"
    >
      <SectionHeading id="about-looking-title">{text.title}</SectionHeading>
      <p data-reveal="text" className="max-w-240 rounded-card bg-decor-stone-soft p-6 text-lead text-pretty text-ink md:p-8">
        <NoWrap>{text.text}</NoWrap>
      </p>
    </Section>
  );
}
