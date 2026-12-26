import { useEffect, useRef, type MouseEvent, type PointerEvent, type RefObject } from "react";
import type { CarouselStop } from "./useCarousel";

/** Від якого зсуву (px) натискання — це вже перетягування, а не клік. */
const DRAG_START = 6;
/** Яку частину ширини стрічки треба протягнути, щоб перейти до сусіднього положення. */
const DRAG_TURN = 0.1;
/** Скільки (мс) прокрутка має мовчати, щоб знову ввімкнути scroll-snap. */
const SETTLE = 200;

/**
 * Перетягування стрічки мишкою. Палець і трекпад гортають її самі (нативна прокрутка), тож тут лише `pointerType: "mouse"`.
 * Після перетягування клік не спрацьовує: посилання під курсором не відкривається.
 * На тексті з `data-selectable` перетягування не починається — його можна виділити.
 * Поки тягнемо й поки стрічка доїжджає, на ній стоїть `data-dragging`: CSS вимикає scroll-snap і виділення.
 */
export function useMouseDrag<T extends HTMLElement>(
  listRef: RefObject<T | null>,
  stops: CarouselStop[],
  active: number,
  goTo: (index: number) => void,
) {
  const drag = useRef<{ x: number; left: number; index: number } | null>(null);
  const moved = useRef(false);
  const stopSettling = useRef<() => void>(undefined);

  useEffect(() => () => stopSettling.current?.(), []);

  /** Знімає `data-dragging`, коли прокрутка вщухла: інакше scroll-snap обірвав би плавний рух стрибком. */
  function settle(list: T) {
    let timer = 0;
    const wait = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        stopSettling.current?.();
        delete list.dataset.dragging;
      }, SETTLE);
    };
    stopSettling.current = () => {
      window.clearTimeout(timer);
      list.removeEventListener("scroll", wait);
      stopSettling.current = undefined;
    };
    list.addEventListener("scroll", wait, { passive: true });
    wait();
  }

  function onPointerDown(event: PointerEvent<T>) {
    moved.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0 || stops.length < 2) return;
    if ((event.target as Element).closest("[data-selectable]")) return;
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, index: active };
  }

  function onPointerMove(event: PointerEvent<T>) {
    if (!drag.current) return;
    const list = event.currentTarget;
    const shift = event.clientX - drag.current.x;
    if (!moved.current) {
      if (Math.abs(shift) < DRAG_START) return;
      moved.current = true;
      stopSettling.current?.();
      // Стрічка могла ще їхати від попереднього руху: тягнемо з того місця, де вона зараз.
      drag.current.left = list.scrollLeft + shift;
      list.setPointerCapture(event.pointerId);
      list.dataset.dragging = "";
      document.getSelection()?.removeAllRanges();
    }
    list.scrollTo({ left: drag.current.left - shift, behavior: "instant" });
  }

  function onPointerEnd(event: PointerEvent<T>) {
    const start = drag.current;
    drag.current = null;
    if (!start || !moved.current) return;
    const list = event.currentTarget;
    const shift = event.clientX - start.x;
    const step = Math.abs(shift) < list.clientWidth * DRAG_TURN ? 0 : shift < 0 ? 1 : -1;
    goTo(Math.min(stops.length - 1, Math.max(0, start.index + step)));
    settle(list);
    // Клік приходить одразу після відпускання. Не прийшов — наступний Enter не має загубитися.
    window.setTimeout(() => (moved.current = false));
  }

  function onClickCapture(event: MouseEvent<T>) {
    if (!moved.current) return;
    moved.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: onPointerEnd,
    onPointerCancel: onPointerEnd,
    onClickCapture,
    // Без цього браузер почав би тягнути саме посилання чи картинку.
    onDragStart: (event: { preventDefault: () => void }) => event.preventDefault(),
  };
}
