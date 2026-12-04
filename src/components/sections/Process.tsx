"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import chevronLeft from "@/assets/icon-chevron-left.svg";
import chevronRight from "@/assets/icon-chevron-right.svg";
import pawIcon from "@/assets/icon-paw.svg";
import { InfoCard } from "@/components/InfoCard/InfoCard";
import { Section, SectionHeading } from "./Section";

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

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Положення прокрутки стрічки: відступ і підпис лапки («Крок 2 з 4» або «Кроки 3–4 з 4», якщо видно кілька карток). */
interface Stop {
  left: number;
  label: string;
}

const stepLabel = (first: number, last: number) =>
  first === last ? `Крок ${first + 1} з ${steps.length}` : `Кроки ${first + 1}–${last + 1} з ${steps.length}`;

/** До вимірювання (сервер, перший рендер) — по лапці на картку. */
const initialStops: Stop[] = steps.map((_, i) => ({ left: 0, label: stepLabel(i, i) }));

function Icon({ href, viewBox = "0 0 20 20" }: { href: string; viewBox?: string }) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" className="size-5">
      <use href={`${href}#icon`} />
    </svg>
  );
}

/**
 * Секція «Як я працюю»: заголовок і 4 картки кроків (InfoCard).
 *
 * 1440 — 4 картки в ряд; 1024 — сітка 2 × 2 (як у макеті 1024).
 * 768 і 375 — карусель: стрічка карток гортається горизонтально всередині контейнера
 * (нативна прокрутка зі scroll-snap: палець, тачпад, стрілки клавіатури на сфокусованій стрічці).
 * Під нею керування з макета: лапки (1 лапка = 1 положення прокрутки) і на 768 — стрілки «назад» / «далі».
 * Карусель — частина секції, не компонент системи.
 */
export function Process() {
  const listId = useId();
  const listRef = useRef<HTMLOListElement>(null);
  const [stops, setStops] = useState<Stop[]>(initialStops);
  const [active, setActive] = useState(0);
  const [scrollable, setScrollable] = useState(false);
  /** Положення, до якого зараз їде плавна прокрутка від кнопки (null — прокрутку веде користувач). */
  const targetRef = useRef<number | null>(null);

  /** Найближче до поточної прокрутки положення. */
  const syncActive = useCallback((list: HTMLOListElement, current: Stop[]) => {
    let nearest = 0;
    current.forEach((stop, i) => {
      if (Math.abs(stop.left - list.scrollLeft) < Math.abs(current[nearest].left - list.scrollLeft)) nearest = i;
    });
    setActive(nearest);
  }, []);

  /** Рахує положення прокрутки з розмірів карток: на 375 їх 4, на 768 — 3 (дві останні картки видно разом). */
  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const max = list.scrollWidth - list.clientWidth;
    setScrollable(max > 1);
    if (max <= 1) return;

    const items = Array.from(list.children) as HTMLElement[];
    const next: Stop[] = [];
    for (const item of items) {
      const left = Math.min(item.offsetLeft, max);
      if (next.some((stop) => Math.abs(stop.left - left) < 2)) continue;
      const visible = items
        .map((card, i) => ({ i, start: card.offsetLeft, end: card.offsetLeft + card.offsetWidth }))
        .filter(({ start, end }) => start >= left - 1 && end <= left + list.clientWidth + 1)
        .map(({ i }) => i);
      next.push({ left, label: stepLabel(visible[0], visible[visible.length - 1]) });
    }
    setStops(next);
    syncActive(list, next);
  }, [syncActive]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let frame = 0;
    let settle = 0;
    const onScroll = () => {
      // Під час плавної прокрутки від кнопки лапка вже стоїть на цілі: не перебиваємо її проміжними положеннями.
      if (targetRef.current === null) {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => syncActive(list, stops));
      }
      // Прокрутка вщухла (scrollend є не всюди) — знімаємо ціль і звіряємося з фактичним положенням.
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        targetRef.current = null;
        syncActive(list, stops);
      }, 150);
    };
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      list.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
    };
  }, [stops, syncActive]);

  const goTo = (index: number) => {
    const list = listRef.current;
    if (!list || index < 0 || index >= stops.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (Math.abs(list.scrollLeft - stops[index].left) > 1) targetRef.current = index;
    list.scrollTo({ left: stops[index].left, behavior: reduce ? "auto" : "smooth" });
    setActive(index);
  };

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
            <Icon href={chevronLeft.src} />
          </button>

          <ul className="flex items-center gap-2">
            {stops.map((stop, i) => (
              <li key={i} className="flex">
                <button
                  type="button"
                  aria-label={stop.label}
                  aria-controls={listId}
                  aria-current={i === active ? "step" : undefined}
                  onClick={() => goTo(i)}
                  className={`flex size-6 cursor-pointer items-center justify-center rounded-control ${
                    i === active ? "text-accent" : "text-ink hover:bg-ink/5"
                  } ${focusRing}`}
                >
                  <Icon href={pawIcon.src} viewBox="0 0 20 18" />
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-label="Наступний крок"
            aria-controls={listId}
            aria-disabled={atEnd || undefined}
            onClick={() => !atEnd && goTo(active + 1)}
            className={`hidden md:flex ${arrowClass(atEnd)}`}
          >
            <Icon href={chevronRight.src} />
          </button>
        </div>
      </div>
    </Section>
  );
}
