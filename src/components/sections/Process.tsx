"use client";

import { useId } from "react";
import { InfoCard } from "@/components/InfoCard/InfoCard";
import { CarouselControls } from "./CarouselPaws";
import { Section, SectionHeading } from "./Section";
import { useCarousel } from "./useCarousel";

/** Тексти — дослівно з docs/homepage.md, розділ process. */
const steps = [
  {
    number: "01",
    title: "Спершу розбираюся, навіщо",
    text: "Не малюю екран, поки не зрозумію, для кого він і яку задачу вирішує. Немає бюджету на тести? Читаю відгуки покупців і сайти конкурентів.",
  },
  {
    number: "02",
    title: "Думаю про всі стани",
    text: "Помилка оплати, порожній пошук, мобільна версія. Звіряю цифри з джерелами й перевіряю контраст кольорів за WCAG.",
  },
  {
    number: "03",
    title: "Доводжу до запуску",
    text: "Малюю у Figma, а потім разом з AI збираю й запускаю сайт. Цей сайт зроблено саме так: від макета до живої адреси в інтернеті.",
  },
  {
    number: "04",
    title: "Передаю без здогадок",
    text: "Збираю компоненти й токени у Figma, описую стани й поведінку на всіх ширинах. Розробнику не треба вгадувати, як має виглядати екран.",
  },
];

/** Підпис лапки: «Крок 2 з 4» або «Кроки 3–4 з 4», якщо видно кілька карток. */
const stepLabel = (first: number, last: number) =>
  first === last ? `Крок ${first + 1} з ${steps.length}` : `Кроки ${first + 1}–${last + 1} з ${steps.length}`;

/**
 * Секція «Як я працюю»: заголовок і 4 картки кроків (InfoCard).
 *
 * 1440 — 4 картки в ряд; 1024 — сітка 2 × 2 (як у макеті 1024).
 * 768 і 375 — карусель: стрічка карток гортається горизонтально й іде до країв екрана, як в «Інструментах»
 * (нативна прокрутка зі scroll-snap: палець, тачпад, стрілки клавіатури на сфокусованій стрічці).
 * Під нею керування з макета: лапки (1 лапка = 1 положення прокрутки) і на 768 — стрілки «назад» / «далі».
 * Положення прокрутки, стрілки й лапки — в окремих файлах (useCarousel, CarouselControls); це частини секцій, не компоненти системи.
 */
export function Process() {
  const listId = useId();
  const { listRef, stops, active, scrollable, goTo } = useCarousel<HTMLOListElement>(steps.length, stepLabel);

  return (
    <Section id="process" labelledBy="process-title" tone="surface" className="flex flex-col gap-6 md:gap-8">
      <SectionHeading id="process-title">Як я працюю</SectionHeading>

      <div data-reveal="text" className="flex flex-col gap-6 md:gap-8">
        {/* Контур фокусу — всередину: стрічка торкається країв екрана. -my-2 py-2 — щоб він не лягав на картки. */}
        <ol
          id={listId}
          ref={listRef}
          aria-label="Кроки роботи"
          tabIndex={scrollable ? 0 : undefined}
          className="relative -mx-gutter-mobile -my-2 flex snap-x snap-mandatory scroll-px-gutter-mobile gap-4 overflow-x-auto overscroll-x-contain px-gutter-mobile py-2 scrollbar-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent md:-mx-gutter-tablet md:scroll-px-gutter-tablet md:gap-6 md:px-gutter-tablet lg:m-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:p-0 xl:grid-cols-4"
        >
          {steps.map((step) => (
            <li key={step.number} className="flex w-70 shrink-0 snap-start md:w-80 lg:w-auto">
              <InfoCard {...step} className="w-full" />
            </li>
          ))}
        </ol>

        <CarouselControls
          listId={listId}
          stops={stops}
          active={active}
          goTo={goTo}
          prevLabel="Попередній крок"
          nextLabel="Наступний крок"
          groupLabel="Гортання кроків"
          className="lg:hidden"
        />
      </div>
    </Section>
  );
}
