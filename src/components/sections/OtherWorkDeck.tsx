"use client";

import { Fragment, useCallback, useId } from "react";
import pawIcon from "@/assets/icon-paw.svg";
import { Button } from "@/components/Button/Button";
import { PageLink } from "@/components/PageLink/PageLink";
import { useText } from "@/i18n/client";
import { CarouselControls, CarouselIcon, focusRing } from "./CarouselPaws";
import type { CaseCardData } from "./CaseCover";
import "./OtherWork.css";
import { ProjectCover } from "./ProjectCover";
import { useCarousel } from "./useCarousel";
import { useDragScroll } from "./useDragScroll";

export interface OtherWorkItem extends CaseCardData {
  /** Рік і не більше двох тегів: «2026 · Лендинг · UX-дослідження». */
  details: string[];
}

/** Обкладинка: 770 (1440), 410 (1024), 572 (768), 293 (375). */
const sizes = {
  desktop: "(min-width: 1280px) 590px, (min-width: 1024px) 350px, (min-width: 768px) 440px, 60vw",
  phone: "(min-width: 1280px) 155px, (min-width: 1024px) 90px, (min-width: 768px) 115px, 16vw",
  scene: "(min-width: 1280px) 770px, (min-width: 1024px) 455px, (min-width: 768px) 575px, 80vw",
};

function Slide({ title, summary, href, details, ...cover }: OtherWorkItem) {
  const { readCase } = useText("common");
  return (
    <article className="other-work-slide grid w-full gap-4">
      <div className="relative overflow-hidden rounded-field">
        <ProjectCover {...cover} sizes={sizes} />
        {/* Для миші й пальця: клавіатура й скрінрідер мають те саме посилання в кнопці. */}
        <PageLink href={href} aria-hidden="true" tabIndex={-1} draggable={false} className="absolute inset-0 z-1" />
      </div>
      <div className="flex min-w-0 flex-col gap-3 rounded-field bg-surface p-4 theme-dark:bg-canvas md:p-6 lg:p-4">
        <h3 className="flex items-start gap-3 text-lead font-bold">
          <CarouselIcon href={pawIcon.src} viewBox="0 0 20 18" className="mt-1.5 h-4.5 w-5 shrink-0 text-accent" />
          <span className="min-w-0 wrap-break-word">{title}</span>
        </h3>
        <p className="text-body text-pretty">{summary}</p>
        {details.length > 0 && (
          <p className="text-small text-ink-muted">
            {details.map((detail, index) => (
              // Рядок переноситься лише між частинами: «UX-дослідження» на дефісі не рветься.
              <Fragment key={detail}>
                {index > 0 && " "}
                <span className="whitespace-nowrap">
                  {detail}
                  {index < details.length - 1 && " ·"}
                </span>
              </Fragment>
            ))}
          </p>
        )}
        <Button href={href} className="mt-auto w-full">
          <span>
            {readCase}
            <span className="sr-only">: {title}</span>
          </span>
        </Button>
      </div>
    </article>
  );
}

/**
 * Блок-автомат «Інших робіт»: рамка стоїть на місці, а кейси гортаються в ній по одному. Один кейс — без стрілок і лапок.
 * Палець, тачпад і клавіатура — нативна прокрутка (працює й без JavaScript), мишка — перетягування.
 * Слайди однакової висоти: стрічка — flex, найдовший опис задає висоту решті.
 */
export function OtherWorkDeck({ items, labelledBy }: { items: OtherWorkItem[]; labelledBy: string }) {
  const text = useText("work").case;
  const listId = useId();
  const count = items.length;
  const getLabel = useCallback((first: number, last: number) => text.otherWorkPosition(first, last, count), [text, count]);
  const { listRef, stops, active, scrollable, goTo } = useCarousel<HTMLUListElement>(count, getLabel);
  const drag = useDragScroll(listRef, stops, goTo);

  return (
    <div data-reveal="card" className="flex flex-col gap-4 rounded-card border border-cabinet-line bg-cabinet p-4">
      <ul
        id={listId}
        ref={listRef}
        role="list"
        aria-labelledby={labelledBy}
        tabIndex={scrollable ? 0 : undefined}
        {...drag}
        className={`relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain rounded-field scrollbar-none print:flex-col print:overflow-visible ${count > 1 ? "select-none" : ""} ${focusRing}`}
      >
        {items.map((item) => (
          <li key={item.href} className="flex w-full shrink-0 snap-start snap-always">
            <Slide {...item} />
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
          className="print:hidden"
        />
      )}
    </div>
  );
}
