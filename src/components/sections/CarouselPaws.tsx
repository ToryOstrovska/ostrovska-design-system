import chevronLeft from "@/assets/icon-chevron-left.svg";
import chevronRight from "@/assets/icon-chevron-right.svg";
import pawIcon from "@/assets/icon-paw.svg";
import type { CarouselStop } from "./useCarousel";

export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function CarouselIcon({ href, viewBox = "0 0 20 20", className = "size-5" }: { href: string; viewBox?: string; className?: string }) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" className={className}>
      <use href={`${href}#icon`} />
    </svg>
  );
}

export interface CarouselControlsProps {
  listId: string;
  stops: CarouselStop[];
  active: number;
  goTo: (index: number) => void;
  /** Підписи стрілок: «Попередній крок» / «Наступний крок». */
  prevLabel: string;
  nextLabel: string;
  /** Підпис групи керування. */
  groupLabel: string;
  /** Класи групи: коли її ховати (`lg:hidden`) і відступи. */
  className?: string;
}

/**
 * Керування каруселлю: стрілки «назад» / «далі» (з `md`, на 375 їх немає) і лапки між ними.
 * Спільне для «Як я працюю» і галереї «Поза роботою». Крайню стрілку вимикає `aria-disabled`, не `disabled`.
 */
export function CarouselControls({ listId, stops, active, goTo, prevLabel, nextLabel, groupLabel, className = "" }: CarouselControlsProps) {
  const atStart = active === 0;
  const atEnd = active === stops.length - 1;

  const arrowClass = (disabled: boolean) =>
    [
      // display задає `hidden md:flex` на кнопці: на 375 стрілок немає, як у макеті.
      "hidden size-11 shrink-0 items-center justify-center rounded-control border-2 md:flex",
      disabled
        ? "cursor-not-allowed border-dashed border-ink-muted text-ink-muted"
        : "cursor-pointer border-ink-muted text-ink hover:border-ink hover:bg-ink/5",
      focusRing,
    ].join(" ");

  return (
    <div role="group" aria-label={groupLabel} className={`flex items-center justify-center gap-6 ${className}`.trim()}>
      <button
        type="button"
        aria-label={prevLabel}
        aria-controls={listId}
        aria-disabled={atStart || undefined}
        onClick={() => !atStart && goTo(active - 1)}
        className={arrowClass(atStart)}
      >
        <CarouselIcon href={chevronLeft.src} />
      </button>

      <CarouselPaws listId={listId} stops={stops} active={active} onSelect={goTo} />

      <button
        type="button"
        aria-label={nextLabel}
        aria-controls={listId}
        aria-disabled={atEnd || undefined}
        onClick={() => !atEnd && goTo(active + 1)}
        className={arrowClass(atEnd)}
      >
        <CarouselIcon href={chevronRight.src} />
      </button>
    </div>
  );
}

export interface CarouselPawsProps {
  /** id стрічки, яку гортають лапки. */
  listId: string;
  stops: CarouselStop[];
  active: number;
  onSelect: (index: number) => void;
  /** Лапки 40×36 у кнопках 44×44: головне керування сторінки (/work). Без нього — 20 у кнопках 24. */
  large?: boolean;
}

/** Лапки під стрічкою: 1 лапка = 1 положення прокрутки (useCarousel), поточна — `accent` і `aria-current`. */
export function CarouselPaws({ listId, stops, active, onSelect, large }: CarouselPawsProps) {
  return (
    <ul className="flex items-center gap-2">
      {stops.map((stop, i) => (
        <li key={i} className="flex">
          <button
            type="button"
            aria-label={stop.label}
            aria-controls={listId}
            aria-current={i === active ? "step" : undefined}
            onClick={() => onSelect(i)}
            className={`flex ${large ? "size-11" : "size-6"} cursor-pointer items-center justify-center rounded-control ${
              i === active ? "text-accent" : "text-ink hover:bg-ink/5"
            } ${focusRing}`}
          >
            <CarouselIcon href={pawIcon.src} viewBox="0 0 20 18" className={large ? "h-9 w-10" : undefined} />
          </button>
        </li>
      ))}
    </ul>
  );
}
