import { Section, SectionHeading } from "./Section";
import { YearStickers, type YearStep } from "./YearStickers";

/** Тексти — дослівно з docs/about.md, розділ about-path. */
const steps: YearStep[] = [
  {
    label: "До 2022",
    note: "підтримка",
    title: "До дизайну: біологія і 8 років у підтримці",
    text: "Я 2,5 роки вчилася на біології і зрозуміла, що це не моє. Далі були 8 років у підтримці Ів Роше Україна та Київстару. Я пояснювала людям, як усе працює: спершу наживо, потім телефоном, у чатах і соцмережах.",
  },
  {
    label: "2022",
    note: "переїзд",
    title: "Перший дизайн і переїзд до Німеччини",
    text: "У 2022 році я переїхала до Німеччини з німецькою на рівні A0.5. Мене взяли в клінінг, а смолтоку навчили бабусі-клієнтки й сусіди. З 2022 по 2025 рік я робила дизайн для локалізації улюбленої гри: працювала в Photoshop і збирала сайти-гайди на WordPress.",
  },
  {
    label: "2026",
    note: "дизайн",
    title: "Дизайн всерйоз і перша перемога",
    text: (
      <>
        У 2026 році я пройшла курс <span className="whitespace-nowrap">UI/UX-дизайну</span> в GoIT і захистила фінальний
        проєкт на демодні. Благодійний фонд «Ранок Відродження» обрав мою концепцію сайту з-поміж робіт 17 учасників.
      </>
    ),
  },
];

/** Зірочки на полях (docs/layout.md, «Зірочки»). 768 і 1024 — праве поле; 1440 — праворуч від колонки 960. */
const stars = [
  "hidden md:block lg:hidden -right-5 top-1/2 size-1.5 text-decor-star-4",
  "hidden lg:block -right-11 top-24 size-3 text-decor-star-3 xl:right-28",
  "hidden lg:block -right-9 bottom-28 size-3.75 text-decor-star-1 xl:right-8",
];

/** Секція «Мій шлях»: три стікери з роками, під ними опис вибраного (`YearStickers`). Спершу відкрито 2026. Колонка до 960 px. */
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
      <div data-reveal="text">
        <YearStickers steps={steps} label="Мій шлях за роками" />
      </div>
    </Section>
  );
}
