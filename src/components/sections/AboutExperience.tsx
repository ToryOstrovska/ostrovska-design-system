import { Section, SectionHeading } from "./Section";

/** Зірочки на полях (docs/layout.md, «Зірочки»). 1024 — ліве поле; 1440 — праворуч від колонки 960. */
const stars = [
  "hidden lg:block -left-11 top-20 size-3 text-decor-star-2 xl:right-16 xl:left-auto",
];

/** Секція «З чим я працювала»: заголовок і абзац, колонка до 960 px. Текст — дослівно з docs/about.md, розділ about-experience. */
export function AboutExperience() {
  return (
    <Section
      id="about-experience"
      labelledBy="about-experience-title"
      tone="none"
      stars={stars}
      className="flex flex-col gap-6 md:gap-8"
    >
      <SectionHeading id="about-experience-title">З чим я працювала</SectionHeading>
      <p data-reveal="text" className="max-w-240 text-body text-ink-muted">
        У команді локалізації улюбленої гри я пройшла шлях від помічниці дизайнера до власниці Discord-спільноти на ~800
        учасників. У навчальному кейсі Family Flowers я переробила сайт львівського квіткового магазину й окремо
        продумала замовлення для українців за кордоном. Для «Видавництва Старого Лева» я спроєктувала MVP застосунку, де
        можна слухати й читати аудіокниги. Для фонду «Ранок Відродження» я зробила концепцію сайту з повною мобільною
        версією і всіма станами донату, а кожну цифру звірила з річним звітом фонду.
      </p>
    </Section>
  );
}
