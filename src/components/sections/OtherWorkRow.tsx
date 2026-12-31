"use client";

import { useCallback, useId } from "react";
import { WorkCard } from "@/components/WorkCard/WorkCard";
import { useText } from "@/i18n/client";
import { CarouselControls, focusRing } from "./CarouselPaws";
import { CaseCover, type CaseCardData } from "./CaseCover";
import "./OtherWorkRow.css";
import { useCarousel } from "./useCarousel";
import { useDragScroll } from "./useDragScroll";

/** Ширина обкладинки в картці: до 513 (1440), 345 (1024), 257 (768), 235 (375). */
const sizes = {
  scene: { wide: "(min-width: 1280px) 515px, (min-width: 1024px) 345px, 270px", phone: "(min-width: 640px) 270px, calc(100vw - 140px)" },
  desktop: "(min-width: 1024px) 310px, 170px",
  phone: "(min-width: 1024px) 85px, 45px",
};

/**
 * Ряд «Інші роботи»: ті самі картки, що в «Моїх роботах» на головній, з гортанням, як в «Інструментах» на /about.
 * Палець, тачпад і клавіатура — нативна прокрутка (працює й без JavaScript), мишка — перетягування.
 * Усе вміщується — стрілок і лапок немає.
 */
export function OtherWorkRow({ items, labelledBy }: { items: CaseCardData[]; labelledBy: string }) {
  const text = useText("work").case;
  const { readCase } = useText("common");
  const listId = useId();
  const count = items.length;
  const getLabel = useCallback((first: number, last: number) => text.otherWorkPosition(first, last, count), [text, count]);
  const { listRef, stops, active, scrollable, goTo } = useCarousel<HTMLUListElement>(count, getLabel);
  const drag = useDragScroll(listRef, stops, goTo);

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      {/* -m-2 p-2: контур фокусу картки не обрізається краєм стрічки. */}
      <ul
        id={listId}
        ref={listRef}
        role="list"
        aria-labelledby={labelledBy}
        tabIndex={scrollable ? 0 : undefined}
        data-peek={count > 2 || undefined}
        {...drag}
        className={`other-work-row relative -m-2 flex snap-x snap-mandatory scroll-px-2 gap-4 overflow-x-auto overscroll-x-contain p-2 select-none scrollbar-none md:gap-6 ${focusRing}`}
      >
        {items.map(({ title, summary, href, ...cover }) => (
          <li key={href} data-reveal="card" className="flex shrink-0 snap-start">
            <WorkCard
              title={title}
              description={summary}
              href={href}
              media={<CaseCover {...cover} sizes={sizes} />}
              action={readCase}
              className="w-full"
            />
          </li>
        ))}
      </ul>

      {scrollable && (
        <CarouselControls
          listId={listId}
          stops={stops}
          active={active}
          goTo={goTo}
          prevLabel={text.otherWorkPrevious}
          nextLabel={text.otherWorkNext}
          groupLabel={text.otherWorkControls}
        />
      )}
    </div>
  );
}
