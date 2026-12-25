import { useCallback, useEffect, useRef, useState } from "react";

/** Положення прокрутки стрічки: відступ і підпис лапки. */
export interface CarouselStop {
  left: number;
  label: string;
}

/**
 * Стрічка карток із нативною прокруткою і scroll-snap: положення прокрутки, поточне положення й перехід до нього.
 * Спільна логіка «Як я працюю» (Process) і галереї «Поза роботою» (AboutGallery); стрілки й лапки малює CarouselControls.
 * Положення дають лише картки зі `scroll-snap-align` (не `none`): так галерея гортається сторінками.
 *
 * `listRef` — на стрічку (`relative`, картки — її прямі діти).
 * `getLabel(перша, остання)` — підпис положення за індексами видимих карток; функція має бути сталою (поза компонентом).
 * `scrollable` — чи є що гортати: лише тоді стрічка потрібна в порядку Tab.
 */
export function useCarousel<T extends HTMLElement>(count: number, getLabel: (first: number, last: number) => string) {
  const listRef = useRef<T>(null);
  const [stops, setStops] = useState<CarouselStop[]>(() =>
    // До вимірювання (сервер, перший рендер) — по лапці на картку.
    Array.from({ length: count }, (_, i) => ({ left: 0, label: getLabel(i, i) })),
  );
  const [active, setActive] = useState(0);
  const [scrollable, setScrollable] = useState(false);
  /** Положення, до якого зараз їде плавна прокрутка від кнопки (null — прокрутку веде користувач). */
  const targetRef = useRef<number | null>(null);

  /** Найближче до поточної прокрутки положення. */
  const syncActive = useCallback((list: T, current: CarouselStop[]) => {
    let nearest = 0;
    current.forEach((stop, i) => {
      if (Math.abs(stop.left - list.scrollLeft) < Math.abs(current[nearest].left - list.scrollLeft)) nearest = i;
    });
    setActive(nearest);
  }, []);

  /** Рахує положення прокрутки з розмірів карток: якщо останні картки видно разом, положень менше, ніж карток. */
  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const max = list.scrollWidth - list.clientWidth;
    setScrollable(max > 1);
    if (max <= 1) return;

    const items = Array.from(list.children) as HTMLElement[];
    // Бічне поле стрічки (/work): перша картка починається з нього, а прокрутка — з нуля.
    const origin = items[0]?.offsetLeft ?? 0;
    const next: CarouselStop[] = [];
    for (const item of items) {
      // Картка без `scroll-snap-align` не дає положення: галерея на 768 і 1024+ гортається сторінками по 2 і по 4 фото.
      if (getComputedStyle(item).scrollSnapAlign.startsWith("none")) continue;
      const left = Math.min(item.offsetLeft - origin, max);
      if (next.some((stop) => Math.abs(stop.left - left) < 2)) continue;
      const visible = items
        .map((card, i) => ({ i, start: card.offsetLeft - origin, end: card.offsetLeft - origin + card.offsetWidth }))
        .filter(({ start, end }) => start >= left - 1 && end <= left + list.clientWidth + 1)
        .map(({ i }) => i);
      next.push({ left, label: getLabel(visible[0], visible[visible.length - 1]) });
    }
    setStops(next);
    syncActive(list, next);
  }, [getLabel, syncActive]);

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

  return { listRef, stops, active, scrollable, goTo };
}
