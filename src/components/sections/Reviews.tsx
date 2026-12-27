"use client";

import { useCallback, useEffect, useId, useState } from "react";
import iconArrow from "@/assets/icon-arrow-up-right.svg";
import { Button } from "@/components/Button/Button";
import { Icon, NewTabHint } from "@/components/SocialLinks/SocialLinks";
import { uiText } from "@/lib/ui-text";
import { CarouselControls } from "./CarouselPaws";
import { ReviewCard, type ReviewCardData } from "./ReviewCard";
import "./Reviews.css";
import { Section, SectionHeading } from "./Section";
import { useCarousel } from "./useCarousel";
import { WorkLink } from "./WorkLink";

const LINKEDIN_RECOMMENDATIONS =
  "https://www.linkedin.com/in/viktoriia-ostrovska-designer/details/recommendations/";

const text = uiText.reviews;

/**
 * Секція «Що кажуть про мене» на головній (docs/homepage.md, `reviews`): заголовок, кнопка на рекомендації в LinkedIn,
 * посилання на /feedback і картки відгуків. Відгуків немає – немає й карток, секція лишається.
 *
 * До 1024 картки гортаються, як «Як я працюю» (useCarousel, CarouselControls). Один відгук – на всю ширину. З 1024: 2 – дві колонки, 3 – три;
 * більше трьох – теж стрічка, вона йде до краю екрана, і видно край четвертої картки.
 */
export function Reviews({ reviews }: { reviews: ReviewCardData[] }) {
  return (
    <Section id="reviews" labelledBy="reviews-title" tone="cabinet" className="flex flex-col gap-6 md:gap-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
        {/* text-balance успадковує заголовок: на 375 два рядки рівні, «мене» не лишається саме. */}
        <div className="flex flex-col gap-2 text-balance">
          <SectionHeading id="reviews-title">{text.title}</SectionHeading>
          <p data-reveal="text" className="text-body text-ink text-pretty">
            {reviews.length > 0 ? text.more : text.empty}
          </p>
        </div>
        <div
          data-reveal="text"
          className="flex flex-col items-start gap-x-6 gap-y-2 md:flex-row md:flex-wrap md:items-center lg:shrink-0 lg:flex-nowrap"
        >
          <Button
            variant="secondary"
            href={LINKEDIN_RECOMMENDATIONS}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto"
          >
            <span>
              {text.linkedin}
              <NewTabHint />
            </span>
            <Icon src={iconArrow.src} size={16} className="arrow-nudge" />
          </Button>
          <WorkLink href="/feedback">{text.leave}</WorkLink>
        </div>
      </div>
      {reviews.length > 0 && <ReviewStrip reviews={reviews} />}
    </Section>
  );
}

/** Без бічних полів на стрічці: її картки вміщуються в контейнер. */
const inContainer = "lg:mx-0 lg:px-0 lg:overflow-visible";
/** Стрічка на всю ширину екрана. */
const toEdges = "lg:-mx-gutter lg:scroll-px-gutter lg:px-gutter";

function ReviewStrip({ reviews }: { reviews: ReviewCardData[] }) {
  const listId = useId();
  const count = reviews.length;
  const positionLabel = useCallback((first: number, last: number) => text.position(first, last, count), [count]);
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
  const wide = count > 3;

  return (
    <div data-reveal="text" className="flex flex-col gap-6">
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
    </div>
  );
}
