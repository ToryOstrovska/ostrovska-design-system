import { useEffect, useRef, type DragEvent, type MouseEvent, type PointerEvent, type RefObject } from "react";
import type { CarouselStop } from "./useCarousel";

/** Зсув, після якого це вже не клік, а перетягування (так само в WorkArcade). */
const CLICK_SLOP = 6;
/** Скільки px протягнути, щоб перейти до сусіднього положення. */
const SWIPE = 48;
/** Запас (мс), якщо браузер не знає `scrollend`. */
const SETTLE = 1000;

/**
 * Перетягування стрічки useCarousel мишкою. Палець і тачпад гортають нативно, їх не чіпаємо.
 * Після перетягування клік не спрацьовує: картка-посилання випадково не відкривається.
 */
export function useDragScroll<T extends HTMLElement>(listRef: RefObject<T | null>, stops: CarouselStop[], goTo: (index: number) => void) {
  /** Звідки почали тягнути; `null` — кнопку миші не натиснуто. */
  const start = useRef<{ x: number; left: number } | null>(null);
  const dragged = useRef(false);
  /** Повертає `scroll-snap`, вимкнений на час перетягування. */
  const restore = useRef<(() => void) | null>(null);

  useEffect(() => () => restore.current?.(), []);

  function onPointerDown(event: PointerEvent<T>) {
    dragged.current = false;
    const list = listRef.current;
    if (!list || event.pointerType !== "mouse" || event.button !== 0 || list.scrollWidth - list.clientWidth <= 1) return;
    start.current = { x: event.clientX, left: list.scrollLeft };
  }

  function onPointerMove(event: PointerEvent<T>) {
    const list = listRef.current;
    if (!list || !start.current) return;
    // Кнопку відпустили поза стрічкою ще до перетягування: pointerup сюди не дійшов.
    if (event.buttons === 0) return finish();
    const shift = event.clientX - start.current.x;
    if (!dragged.current) {
      if (Math.abs(shift) <= CLICK_SLOP) return;
      dragged.current = true;
      // Лише тепер: захоплений від початку вказівник забрав би клік у посилання.
      list.setPointerCapture(event.pointerId);
      restore.current?.();
      list.style.scrollSnapType = "none";
    }
    list.scrollLeft = start.current.left - shift;
  }

  function finish() {
    const list = listRef.current;
    const from = start.current;
    start.current = null;
    if (!list || !from || !dragged.current) return;

    const distance = (stop: CarouselStop, left: number) => Math.abs(stop.left - left);
    const nearest = (left: number) =>
      stops.reduce((best, stop, i) => (distance(stop, left) < distance(stops[best], left) ? i : best), 0);
    const moved = list.scrollLeft - from.left;
    let target = nearest(list.scrollLeft);
    if (target === nearest(from.left) && Math.abs(moved) > SWIPE) target += Math.sign(moved);
    target = Math.min(Math.max(target, 0), stops.length - 1);

    // Прилипання вмикаємо, коли стрічка доїхала: інакше вона стрибнула б на місце.
    const done = () => {
      window.clearTimeout(timer);
      list.removeEventListener("scrollend", done);
      list.style.scrollSnapType = "";
      restore.current = null;
    };
    const timer = window.setTimeout(done, SETTLE);
    list.addEventListener("scrollend", done);
    restore.current = done;
    goTo(target);
  }

  function onClickCapture(event: MouseEvent<T>) {
    // detail 0 — Enter з клавіатури: його не чіпаємо.
    if (dragged.current && event.detail > 0) {
      event.preventDefault();
      event.stopPropagation();
    }
    dragged.current = false;
  }

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: finish,
    onPointerCancel: finish,
    onClickCapture,
    // Рідне перетягування посилань і картинок забрало б рух у стрічки.
    onDragStart: (event: DragEvent<T>) => event.preventDefault(),
  };
}
