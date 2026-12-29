import { typeset } from "@/lib/typography";
import { Section, SectionHeading } from "./Section";

/** Піксельний візок 26×20: по одному `<path>` на колір, у порядку накладання. */
const cart: [fill: string, d: string][] = [
  ["fill-decor-star-3", "M9 3h4v4h-4zM24 2h1v3h-1zM23 3h1v1h-1zM25 3h1v1h-1z"],
  ["fill-decor-star-2", "M14 1h5v6h-5zM1 15h1v3h-1zM0 16h1v1h-1zM2 16h1v1h-1z"],
  ["fill-decor-stone-soft", "M15 2h3v1h-3z"],
  [
    "fill-decor-stone",
    "M3 4h3v1h-3zM6 5h1v3h-1zM7 7h15v1h-15zM7 8h1v3h-1zM21 8h1v3h-1zM8 11h13v1h-13zM11 8h1v3h-1zM14 8h1v3h-1zM17 8h1v3h-1zM8 12h1v2h-1zM8 14h13v1h-13zM9 16h2v2h-2zM18 16h2v2h-2z",
  ],
];

/** 8, 10 і 12 px на піксель: ціле число, тож пікселі рівні. */
function Cart() {
  return (
    <svg
      viewBox="0 0 26 20"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="my-auto block h-40 w-52 shrink-0 md:h-50 md:w-65 lg:h-60 lg:w-78"
    >
      {cart.map(([fill, d]) => (
        <path key={fill} className={fill} d={d} />
      ))}
    </svg>
  );
}

/** Тексти — дослівно з docs/homepage.md, розділ services. */
const services = [
  {
    title: "Редизайн",
    text: "Знаходжу, де клієнти плутаються й зупиняються, і роблю ці екрани зручнішими й доступнішими.",
  },
  {
    title: "Лендинг",
    text: "Одна сторінка під ваш товар, послугу або подію. Віддам макет чи вже готовий сайт.",
  },
  {
    title: "Автоматизація",
    text: "Заявки, сповіщення й таблиці працюють самі, а у вас лишається більше часу на розмови з клієнтами.",
  },
];

/**
 * Секція «З чим допомагаю»: велика картка з візком, три малі без малюнків і рядок із посиланням на #contact.
 * Картки не клікабельні. До md три малі послуги — в одній спільній картці з лініями між ними (не акордеон).
 * З md — дві рівні колонки: велика ліворуч на всю висоту, праворуч три окремі картки однакової висоти.
 */
export function Services() {
  return (
    <Section id="services" labelledBy="services-title" tone="surface" className="flex flex-col gap-6 md:gap-8">
      <SectionHeading id="services-title">З чим допомагаю</SectionHeading>

      <div data-reveal="text" className="flex flex-col gap-6">
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          <article className="flex flex-col gap-6 rounded-card bg-canvas p-6 xl:p-8">
            <Cart />
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-heading-sm text-balance text-ink md:text-heading">
                Сайт або застосунок для магазину
              </h3>
              <p className="text-body text-pretty text-ink-muted">
                {typeset(
                  "Від каталогу до оплати. Спершу розбираюся, що заважає вашим покупцям, потім малюю екрани й збираю прототип, який можна поклацати.",
                )}
              </p>
            </div>
          </article>

          {/* Та сама розмітка: до md картка — весь список, з md — кожен пункт. */}
          <ul
            role="list"
            className="divide-y divide-line rounded-card bg-canvas p-6 md:grid md:grid-rows-3 md:gap-6 md:divide-y-0 md:bg-transparent md:p-0"
          >
            {services.map(({ title, text }) => (
              <li
                key={title}
                className="flex flex-col justify-center gap-2 py-5 first:pt-0 last:pb-0 md:rounded-card md:bg-canvas md:p-6 md:first:pt-6 md:last:pb-6"
              >
                <h3 className="text-lead font-semibold text-ink">{title}</h3>
                <p className="text-body text-pretty text-ink-muted">{typeset(text)}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Якір на цій сторінці — звичайний <a>, як у Button: next/link не прокручує до того самого якоря вдруге. */}
        <p className="text-body text-pretty text-ink-muted">
          {typeset("Не знаєте, що саме вам треба?")}{" "}
          <a
            href="#contact"
            className="text-accent underline underline-fade decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Напишіть
          </a>
          {typeset(", розберемося разом.")}
        </p>
      </div>
    </Section>
  );
}
