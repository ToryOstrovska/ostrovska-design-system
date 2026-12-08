import pawIcon from "@/assets/icon-paw.svg";
import type { CarouselStop } from "./useCarousel";

export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function CarouselIcon({ href, viewBox = "0 0 20 20" }: { href: string; viewBox?: string }) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" className="size-5">
      <use href={`${href}#icon`} />
    </svg>
  );
}

export interface CarouselPawsProps {
  /** id стрічки, яку гортають лапки. */
  listId: string;
  stops: CarouselStop[];
  active: number;
  onSelect: (index: number) => void;
}

/** Лапки під стрічкою: 1 лапка = 1 положення прокрутки (useCarousel), поточна — `accent` і `aria-current`. */
export function CarouselPaws({ listId, stops, active, onSelect }: CarouselPawsProps) {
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
            className={`flex size-6 cursor-pointer items-center justify-center rounded-control ${
              i === active ? "text-accent" : "text-ink hover:bg-ink/5"
            } ${focusRing}`}
          >
            <CarouselIcon href={pawIcon.src} viewBox="0 0 20 18" />
          </button>
        </li>
      ))}
    </ul>
  );
}
