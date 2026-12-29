import { Section, SectionHeading } from "./Section";
import { AutomationLink } from "./WorkLink";

/** Зірочки на полях (docs/layout.md, «Зірочки»). 1024 — ліве поле; 1440 — праворуч від колонки 960. */
const stars = [
  "hidden lg:block -left-11 top-20 size-3 text-decor-star-2 xl:right-16 xl:left-auto",
];

/** Тексти — дослівно з docs/about.md, розділ about-experience. Під пунктом із `automation` стоїть посилання «Мої автоматизації». */
const projects: { title: string; text: string; automation?: boolean }[] = [
  {
    title: "Фонд «Ранок Відродження»",
    text: "Концепція сайту з повною мобільною версією і всіма станами донату. Кожну цифру звірила з річним звітом фонду.",
  },
  {
    title: "Видавництво Старого Лева",
    text: "Дизайн MVP застосунку, де можна слухати аудіокниги й читати електронні.",
  },
  {
    title: "Family Flowers, навчальний кейс",
    text: "Переробила сайт львівського квіткового магазину й окремо продумала замовлення для українців за кордоном.",
  },
  {
    title: "AI-автоматизації, навчальні",
    text: "Одна сортує заявки фотостудії на гарячі, теплі й холодні, друга розшифровує й оцінює дзвінки кондитерської.",
    automation: true,
  },
  {
    title: "Локалізація улюбленої гри",
    text: "Шлях від помічниці дизайнера до власниці Discord-спільноти на ~800 учасників.",
  },
];

/**
 * Секція «З чим я працювала»: заголовок і список із пʼяти пунктів (назва жирним, під нею опис), колонка до 960 px.
 * `automation` — чи є опублікований кейс автоматизації.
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
      <ul role="list" data-reveal="text" className="flex max-w-240 flex-col gap-6">
        {projects.map(({ title, text, automation: withLink }) => (
          <li key={title} className="flex flex-col gap-2">
            <h3 className="text-body font-bold text-ink">{title}</h3>
            <p className="text-body text-ink-muted">{text}</p>
            {withLink && (
              <div className="text-accent">
                <AutomationLink published={automation} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
