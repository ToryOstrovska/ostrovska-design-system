import { Section, SectionHeading } from "./Section";

/** Зірочки на полях (docs/layout.md, «Зірочки»). З 1024 — ліве поле. */
const stars = [
  "hidden lg:block -left-12 top-28 size-3.75 text-decor-star-3",
];

/** Секція «Що я шукаю»: заголовок і панель `decor-stone-soft`, колонка до 960 px. Текст — дослівно з docs/about.md, розділ about-looking. */
export function AboutLooking() {
  return (
    <Section
      id="about-looking"
      labelledBy="about-looking-title"
      tone="none"
      stars={stars}
      className="flex flex-col gap-6 md:gap-8"
    >
      <SectionHeading id="about-looking-title">Що я шукаю</SectionHeading>
      <p data-reveal="text" className="max-w-240 rounded-card bg-decor-stone-soft p-6 text-lead text-pretty text-ink md:p-8">
        Беру проєкти й часткову зайнятість. Також розглядаю ролі Junior Product або UI/UX Designer: віддалено чи гібрид
        поблизу Нордгаузена (Тюрингія), маю дозвіл на роботу в Німеччині.
      </p>
    </Section>
  );
}
