"use client";

import { useCallback, useId } from "react";
import { useText } from "@/i18n/client";
import { InfoCard } from "@/components/InfoCard/InfoCard";
import { CarouselControls } from "./CarouselPaws";
import { Section, SectionHeading } from "./Section";
import { useCarousel } from "./useCarousel";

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
  const text = useText("home").process;
  const count = text.items.length;
  const stepLabel = useCallback((first: number, last: number) => text.position(first, last, count), [text, count]);
  const listId = useId();
  const { listRef, stops, active, scrollable, goTo } = useCarousel<HTMLOListElement>(count, stepLabel);

  return (
    <Section id="process" labelledBy="process-title" tone="surface" className="flex flex-col gap-6 md:gap-8">
      <SectionHeading id="process-title">{text.title}</SectionHeading>

      <div data-reveal="text" className="flex flex-col gap-6 md:gap-8">
        {/* Контур фокусу — всередину: стрічка торкається країв екрана. -my-2 py-2 — щоб він не лягав на картки. */}
        <ol
          id={listId}
          ref={listRef}
          aria-label={text.listLabel}
          tabIndex={scrollable ? 0 : undefined}
          className="relative -mx-gutter-mobile -my-2 flex snap-x snap-mandatory scroll-px-gutter-mobile gap-4 overflow-x-auto overscroll-x-contain px-gutter-mobile py-2 scrollbar-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent md:-mx-gutter-tablet md:scroll-px-gutter-tablet md:gap-6 md:px-gutter-tablet lg:m-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:p-0 xl:grid-cols-4"
        >
          {text.items.map((step, index) => (
            <li key={index} className="flex w-70 shrink-0 snap-start md:w-80 lg:w-auto">
              <InfoCard {...step} number={String(index + 1).padStart(2, "0")} className="w-full" />
            </li>
          ))}
        </ol>

        <CarouselControls
          listId={listId}
          stops={stops}
          active={active}
          goTo={goTo}
          prevLabel={text.previous}
          nextLabel={text.next}
          groupLabel={text.controls}
          className="lg:hidden"
        />
      </div>
    </Section>
  );
}
