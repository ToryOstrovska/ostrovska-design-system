import { Section, SectionHeading } from "./Section";
import { AutomationLink } from "./WorkLink";

/** Зірочки на полях (docs/layout.md, «Зірочки»). 1024 — ліве поле; 1440 — праворуч від колонки 960. */
const stars = [
  "hidden lg:block -left-11 top-20 size-3 text-decor-star-2 xl:right-16 xl:left-auto",
];

/**
 * Секція «З чим я працювала»: заголовок, два абзаци й посилання «Мої автоматизації», колонка до 960 px.
 * Текст — дослівно з docs/about.md, розділ about-experience. `automation` — чи є опублікований кейс автоматизації.
 */
export function AboutExperience({ automation = false }: { automation?: boolean }) {
  return (
    <Section
      id="about-experience"
      labelledBy="about-experience-title"
      tone="none"
      stars={stars}
      className="flex flex-col gap-6 md:gap-8"
    >
      <SectionHeading id="about-experience-title">З чим я працювала</SectionHeading>
      <div data-reveal="text" className="flex max-w-240 flex-col items-start gap-4 text-body text-ink-muted">
        <p>
          У команді локалізації улюбленої гри я пройшла шлях від помічниці дизайнера до власниці Discord-спільноти на ~800
          учасників. У навчальному кейсі Family Flowers я переробила сайт львівського квіткового магазину й окремо
          продумала замовлення для українців за кордоном. Для «Видавництва Старого Лева» я спроєктувала MVP застосунку, де
          можна слухати й читати аудіокниги. Для фонду «Ранок Відродження» я зробила концепцію сайту з повною мобільною
          версією і всіма станами донату, а кожну цифру звірила з річним звітом фонду.
        </p>
        <p>
          Ще я зібрала дві навчальні автоматизації в n8n. Одна сортує заявки фотостудії на гарячі, теплі й холодні, друга
          розшифровує й оцінює дзвінки кондитерської.
        </p>
        <div className="text-accent">
          <AutomationLink published={automation} />
        </div>
      </div>
    </Section>
  );
}
