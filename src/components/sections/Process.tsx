"use client";

import { useId } from "react";
import chevronLeft from "@/assets/icon-chevron-left.svg";
import chevronRight from "@/assets/icon-chevron-right.svg";
import { InfoCard } from "@/components/InfoCard/InfoCard";
import { CarouselIcon, CarouselPaws, focusRing } from "./CarouselPaws";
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
 * 768 і 375 — карусель: стрічка карток гортається горизонтально всередині контейнера
 * (нативна прокрутка зі scroll-snap: палець, тачпад, стрілки клавіатури на сфокусованій стрічці).
 * Під нею керування з макета: лапки (1 лапка = 1 положення прокрутки) і на 768 — стрілки «назад» / «далі».
 * Положення прокрутки й лапки — спільні з галереєю /about (useCarousel, CarouselPaws); це частини секцій, не компоненти системи.
 */
export function Process() {
  const listId = useId();
  const { listRef, stops, active, scrollable, goTo } = useCarousel<HTMLOListElement>(steps.length, stepLabel);

  const atStart = active === 0;
  const atEnd = active === stops.length - 1;

  const arrowClass = (disabled: boolean) =>
    [
      // display задає `hidden md:flex` на кнопці: на 375 стрілок немає, як у макеті.
      "size-11 shrink-0 items-center justify-center rounded-control border-2",
      disabled
        ? "cursor-not-allowed border-dashed border-ink-muted text-ink-muted"
        : "cursor-pointer border-ink-muted text-ink hover:border-ink hover:bg-ink/5",
      focusRing,
    ].join(" ");

  return (
    <Section id="process" labelledBy="process-title" tone="surface" className="flex flex-col gap-6 md:gap-8">
      <SectionHeading id="process-title">Як я працюю</SectionHeading>

      <div className="flex flex-col gap-6 md:gap-8">
        <ol
          id={listId}
          ref={listRef}
          aria-label="Кроки роботи"
          tabIndex={scrollable ? 0 : undefined}
          className={`relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scrollbar-none md:gap-6 lg:grid lg:grid-cols-2 lg:overflow-visible xl:grid-cols-4 ${focusRing}`}
        >
          {steps.map((step) => (
            <li key={step.number} className="flex w-70 shrink-0 snap-start md:w-80 lg:w-auto">
              <InfoCard {...step} className="w-full" />
            </li>
          ))}
        </ol>

        <div role="group" aria-label="Гортання кроків" className="flex items-center justify-center gap-6 lg:hidden">
          <button
            type="button"
            aria-label="Попередній крок"
            aria-controls={listId}
            aria-disabled={atStart || undefined}
            onClick={() => !atStart && goTo(active - 1)}
            className={`hidden md:flex ${arrowClass(atStart)}`}
          >
            <CarouselIcon href={chevronLeft.src} />
          </button>

          <CarouselPaws listId={listId} stops={stops} active={active} onSelect={goTo} />

          <button
            type="button"
            aria-label="Наступний крок"
            aria-controls={listId}
            aria-disabled={atEnd || undefined}
            onClick={() => !atEnd && goTo(active + 1)}
            className={`hidden md:flex ${arrowClass(atEnd)}`}
          >
            <CarouselIcon href={chevronRight.src} />
          </button>
        </div>
      </div>
    </Section>
  );
}
