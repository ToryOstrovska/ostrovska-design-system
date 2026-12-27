"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { Button } from "@/components/Button/Button";
import { useText } from "@/i18n/client";
import { CarouselControls } from "./CarouselPaws";
import { ReviewCard, type ReviewCardData } from "./ReviewCard";
import "./Reviews.css";
import { Section, SectionHeading } from "./Section";
import { useCarousel } from "./useCarousel";
import { WorkLink } from "./WorkLink";

const LINKEDIN_RECOMMENDATIONS =
  "https://www.linkedin.com/in/viktoriia-ostrovska-designer/details/recommendations/";

/**
 * Секція «Відгуки» на головній (docs/homepage.md, `reviews`): заголовок, картки, стрілки й лапки, коли є що гортати,
 * і під ними кнопка на /feedback та посилання на рекомендації в LinkedIn. Відгуків немає – після заголовка одразу кнопки.
 *
 * До 1024 кілька карток гортаються, як «Як я працюю» (useCarousel, CarouselControls). З 1024 картка завжди займає третину
 * контейнера; більше трьох – теж стрічка, вона йде до краю екрана, і видно край четвертої картки.
 */
export function Reviews({ reviews }: { reviews: ReviewCardData[] }) {
  const text = useText("home").reviews;
  return (
    <Section id="reviews" labelledBy="reviews-title" tone="cabinet" className="flex flex-col gap-6 md:gap-8">
      <SectionHeading id="reviews-title">{text.title}</SectionHeading>
      <div data-reveal="text" className="flex flex-col gap-6 md:gap-8">
        {reviews.length > 0 && <ReviewStrip reviews={reviews} />}
        <div className="flex flex-col items-center gap-x-6 gap-y-2 md:flex-row">
          <Button variant="secondary" href="/feedback" className="w-full md:w-auto">
            {text.leave}
            <span aria-hidden="true" className="arrow-nudge">→</span>
          </Button>
          <WorkLink href={LINKEDIN_RECOMMENDATIONS} external>{text.linkedin}</WorkLink>
        </div>
      </div>
    </Section>
  );
}

/** Без бічних полів на стрічці: її картки вміщуються в контейнер. */
const inContainer = "lg:mx-0 lg:px-0 lg:overflow-visible";
/** Стрічка на всю ширину екрана. */
const toEdges = "lg:-mx-gutter lg:scroll-px-gutter lg:px-gutter";

function ReviewStrip({ reviews }: { reviews: ReviewCardData[] }) {
  const text = useText("home").reviews;
  const listId = useId();
  const count = reviews.length;
  const positionLabel = useCallback((first: number, last: number) => text.position(first, last, count), [text, count]);
  const { listRef, stops, active, scrollable, goTo } = useCarousel<HTMLUListElement>(count, positionLabel);

  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [clamped, setClamped] = useState<Record<string, boolean>>({});
  const onClampChange = useCallback(
    (id: string, value: boolean) => setClamped((all) => (all[id] === value ? all : { ...all, [id]: value })),
    [],
  );

  /**
   * Висота ряду, доки всі картки згорнуті. Тримає її, коли якусь розгорнуто: інакше, якщо найвищою була саме вона,
   * сусідні картки стали б нижчими. Змінилася ширина вікна – висота вже інша, тож відпускаємо.
   */
  const [rowHeight, setRowHeight] = useState<number>();
  useEffect(() => {
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      setRowHeight(undefined);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const anyOpen = reviews.some(({ id }) => expanded[id]);
  const toggle = (id: string) => {
    if (!anyOpen) setRowHeight((listRef.current?.firstElementChild as HTMLElement | null)?.offsetHeight);
    setExpanded((all) => ({ ...all, [id]: !all[id] }));
  };

  const isExpandable = ({ id, rest }: ReviewCardData) => rest.length > 0 || Boolean(clamped[id]);
  const reserveToggle = reviews.some(isExpandable);
  const reserveTranslation = reviews.some(({ translation }) => Boolean(translation));
  const wide = count > 3;

  return (
    <>
      {/* Контур фокусу — всередину: стрічка торкається країв екрана. -my-2 py-2 — щоб він не лягав на картки. */}
      <ul
        id={listId}
        ref={listRef}
        role="list"
        aria-label={text.listLabel}
        tabIndex={scrollable ? 0 : undefined}
        data-count={count}
        className={`reviews-strip relative -mx-gutter-mobile -my-2 grid snap-x snap-mandatory scroll-px-gutter-mobile gap-x-4 overflow-x-auto overscroll-x-contain px-gutter-mobile py-2 scrollbar-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent md:-mx-gutter-tablet md:scroll-px-gutter-tablet md:gap-x-6 md:px-gutter-tablet ${wide ? toEdges : inContainer}`}
      >
        {reviews.map((review) => {
          const { id } = review;
          const open = Boolean(expanded[id]);
          return (
            <li
              key={id}
              data-expanded={open ? "" : undefined}
              style={anyOpen ? { minHeight: rowHeight } : undefined}
              className="flex min-w-0 snap-start"
            >
              <ReviewCard
                review={review}
                expanded={open}
                expandable={isExpandable(review)}
                reserveToggle={reserveToggle}
                reserveTranslation={reserveTranslation}
                onToggle={() => toggle(id)}
                onClampChange={onClampChange}
              />
            </li>
          );
        })}
      </ul>

      {count > 1 && (
        <CarouselControls
          listId={listId}
          stops={stops}
          active={active}
          goTo={goTo}
          prevLabel={text.previous}
          nextLabel={text.next}
          groupLabel={text.controls}
          className={`reviews-controls ${wide ? "" : "lg:hidden"}`}
        />
      )}
    </>
  );
}
