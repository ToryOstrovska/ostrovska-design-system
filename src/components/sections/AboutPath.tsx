import { Section, SectionHeading } from "./Section";

/** Тексти — дослівно з docs/about.md, розділ about-path. */
const steps = [
  {
    label: "До 2022",
    title: "До дизайну: біологія і 8 років у підтримці",
    text: "Я 2,5 роки вчилася на біології і зрозуміла, що це не моє. Далі були 8 років у підтримці Ів Роше Україна та Київстару. Я пояснювала людям, як усе працює: спершу наживо, потім телефоном, у чатах і соцмережах.",
  },
  {
    label: "2022",
    title: "Перший дизайн і переїзд до Німеччини",
    text: "У 2022 році я переїхала до Німеччини з німецькою на рівні A0.5. Мене взяли в клінінг, а смолтоку навчили бабусі-клієнтки й сусіди. З 2022 по 2025 рік я робила дизайн для локалізації улюбленої гри: працювала в Photoshop і збирала сайти-гайди на WordPress.",
  },
  {
    label: "2026",
    title: "Дизайн всерйоз і перша перемога",
    text: "У 2026 році я пройшла курс UI/UX дизайну в GoIT і захистила фінальний проєкт на демодні. Благодійний фонд «Ранок Відродження» обрав мою концепцію сайту з-поміж робіт 17 учасників. Тепер я разом із фондом доробляю їхній сайт.",
  },
];

/** Зірочки на полях (docs/layout.md, «Зірочки»). 768 і 1024 — праве поле; 1440 — праворуч від колонки 960. */
const stars = [
  "hidden md:block lg:hidden -right-5 top-1/2 size-1.5 text-decor-star-4",
  "hidden lg:block -right-11 top-24 size-3 text-decor-star-3 xl:right-28",
  "hidden lg:block -right-9 bottom-28 size-3.75 text-decor-star-1 xl:right-8",
];

/**
 * Секція «Мій шлях»: список із 3 пунктів, між ними (і по краях, як у макеті) лінія `line`, яка малюється при гортанні.
 * 375 — мітка над назвою; з 768 — мітка 160 ліворуч, назва й текст праворуч. Колонка до 960 px.
 */
export function AboutPath() {
  return (
    <Section
      id="about-path"
      labelledBy="about-path-title"
      tone="none"
      stars={stars}
      className="flex flex-col gap-6 md:gap-8"
    >
      <SectionHeading id="about-path-title">Мій шлях</SectionHeading>
      {/* Обгортка: проявляється весь список, а лінії малюються окремо. */}
      <div data-reveal="text">
        <ol data-line="bottom" className="w-full max-w-240 border-b border-line">
          {steps.map((step) => (
            <li key={step.label} data-line="top" className="flex flex-col border-t border-line pt-4 pb-6 md:flex-row md:items-baseline md:gap-8 md:pt-6">
              <p className="text-small font-semibold text-decor-stone md:w-40 md:shrink-0">{step.label}</p>
              <div className="flex min-w-0 flex-col gap-4 md:flex-1">
                <h3 className="text-body font-semibold text-ink md:text-lead md:font-normal">{step.title}</h3>
                <p className="text-body text-ink-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
