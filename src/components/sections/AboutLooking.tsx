import { Section, SectionHeading } from "./Section";

/** Секція «Що я шукаю»: заголовок і панель `decor-stone-soft`, колонка до 960 px. Текст — дослівно з docs/about.md, розділ about-looking. */
export function AboutLooking() {
  return (
    <Section
      id="about-looking"
      labelledBy="about-looking-title"
      tone="transparent"
      className="flex flex-col gap-6 md:gap-8"
    >
      <SectionHeading id="about-looking-title">Що я шукаю</SectionHeading>
      <p className="max-w-240 rounded-card bg-decor-stone-soft p-6 text-lead text-ink md:p-8">
        Беру проєкти й часткову зайнятість. Також розглядаю ролі Junior Product або UI/UX Designer: віддалено чи гібрид
        поблизу Нордгаузена (Тюрингія), маю дозвіл на роботу в Німеччині.
      </p>
    </Section>
  );
}
