import robotPixel from "@/assets/robot-pixel.svg";
import { Button } from "@/components/Button/Button";
import { typeset } from "@/lib/typography";
import { Section, SectionHeading } from "./Section";
import "./Services.css";

/** Піксельний малюнок: по одному `<path>` на колір, у порядку накладання. */
type Drawing = { viewBox: string; paths: [fill: string, d: string][] };

const stone = "fill-decor-stone";
const soft = "fill-decor-stone-soft";
const orange = "fill-decor-star-2";
const olive = "fill-decor-star-3";

const cart: Drawing = {
  viewBox: "0 0 26 20",
  paths: [
    [olive, "M9 3h4v4h-4zM24 2h1v3h-1zM23 3h1v1h-1zM25 3h1v1h-1z"],
    [orange, "M14 1h5v6h-5zM1 15h1v3h-1zM0 16h1v1h-1zM2 16h1v1h-1z"],
    [soft, "M15 2h3v1h-3z"],
    [
      stone,
      "M3 4h3v1h-3zM6 5h1v3h-1zM7 7h15v1h-15zM7 8h1v3h-1zM21 8h1v3h-1zM8 11h13v1h-13zM11 8h1v3h-1zM14 8h1v3h-1zM17 8h1v3h-1zM8 12h1v2h-1zM8 14h13v1h-13zM9 16h2v2h-2zM18 16h2v2h-2z",
    ],
  ],
};

const redesign: Drawing = {
  viewBox: "0 0 14 12",
  paths: [
    [stone, "M0 1h10v1h-10zM0 10h10v1h-10zM0 2h1v8h-1zM9 2h1v3h-1zM9 9h1v1h-1zM7 8h1v1h-1z"],
    [olive, "M2 3h6v2h-6z"],
    [soft, "M2 6h3v1h-3zM2 8h2v1h-2z"],
    [orange, "M11 3h2v2h-2zM10 4h2v2h-2zM9 5h2v2h-2zM8 6h2v2h-2z"],
  ],
};

const landing: Drawing = {
  viewBox: "0 0 14 12",
  paths: [
    [stone, "M0 1h14v2h-14zM0 10h14v1h-14zM0 3h1v7h-1zM13 3h1v7h-1zM2 4h5v1h-5z"],
    [orange, "M1 1h1v1h-1zM2 8h3v1h-3z"],
    [olive, "M3 1h1v1h-1zM8 4h4v5h-4z"],
    [soft, "M2 6h4v1h-4z"],
  ],
};

function PixelDrawing({ viewBox, paths, className }: Drawing & { className: string }) {
  return (
    <svg viewBox={viewBox} shapeRendering="crispEdges" aria-hidden="true" className={`block shrink-0 ${className}`}>
      {paths.map(([fill, d]) => (
        <path key={fill} className={fill} d={d} />
      ))}
    </svg>
  );
}

/** Робот 14×18, по 4 px на піксель. У сусідніх малюнках знизу порожній рядок (6 px): на стільки ж робот піднятий, тож низ в усіх на одній лінії. */
function Robot() {
  return (
    <svg
      width={56}
      height={72}
      viewBox="0 0 14 18"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="relative -top-1.5 block shrink-0"
    >
      <use href={`${robotPixel.src}#robot`} />
    </svg>
  );
}

/** Тексти — дослівно з docs/homepage.md, розділ services. `area` — місце в сітці, Services.css. */
const services = [
  {
    area: "services-shop",
    title: "Сайт або застосунок для магазину",
    text: "Від каталогу до оплати. Спершу розбираюся, що заважає вашим покупцям, потім малюю екрани й збираю прототип, який можна поклацати.",
    // 8, 10 і 12 px на піксель: ціле число, тож пікселі рівні.
    drawing: <PixelDrawing {...cart} className="h-40 w-52 md:h-50 md:w-65 lg:h-60 lg:w-78 lg:self-center" />,
    large: true,
  },
  {
    area: "services-redesign",
    title: "Редизайн",
    text: "Знаходжу, де клієнти плутаються й зупиняються, і роблю ці екрани зручнішими й доступнішими.",
    drawing: <PixelDrawing {...redesign} className="h-18 w-21" />,
  },
  {
    area: "services-landing",
    title: "Лендинг",
    text: "Одна сторінка під ваш товар, послугу або подію. Віддам макет чи вже готовий сайт.",
    drawing: <PixelDrawing {...landing} className="h-18 w-21" />,
  },
  {
    area: "services-automation",
    title: "Автоматизація",
    text: "Заявки, сповіщення й таблиці працюють самі, а у вас лишається більше часу на розмови з клієнтами.",
    drawing: <Robot />,
  },
];

/**
 * Секція «З чим допомагаю»: велика картка, три малі й заклик із кнопкою на #contact. Картки не клікабельні.
 * У коді — заголовок, картки, заклик; місця за ширинами дає сітка в Services.css (з lg заклик стає під заголовок).
 */
export function Services() {
  return (
    <Section id="services" labelledBy="services-title" tone="surface" className="services gap-4 xl:gap-6">
      {/* З lg заголовок і заклик разом – як невидима картка, заввишки з «Редизайн». -mt-2.5: над літерами Caveat у рядку
          порожньо, а верх літер має стояти на лінії верху карток. */}
      <div className="services-title lg:-mt-2.5">
        <SectionHeading id="services-title">З чим допомагаю</SectionHeading>
      </div>
      <ul role="list" data-reveal="text" className="services-cards">
        {services.map(({ area, title, text, drawing, large }) => (
          <li key={area} className={`${area} flex flex-col gap-6 rounded-card bg-canvas p-6 ${large ? "xl:p-8" : "md:p-4 xl:p-6"}`}>
            {drawing}
            <div className={`mt-auto flex flex-col ${large ? "gap-3" : "gap-2"}`}>
              <h3 className={`text-ink ${large ? "font-display text-heading-sm text-balance md:text-heading" : "text-lead font-semibold"}`}>
                {title}
              </h3>
              <p className="text-body text-pretty text-ink-muted">{typeset(text)}</p>
            </div>
          </li>
        ))}
      </ul>
      <div data-reveal="text" className="services-cta mt-4 flex flex-col gap-4 lg:mt-0 lg:gap-6 lg:pt-2 xl:pt-0">
        <p className="text-body text-pretty text-ink-muted">
          {typeset("Не знаєте, що саме вам треба? Напишіть, розберемося разом.")}
        </p>
        <Button size="lg" href="#contact" className="w-full lg:mt-auto">
          Обговорити проєкт
        </Button>
      </div>
    </Section>
  );
}
