"use client";

import { useEffect, useRef, type ReactNode, type Ref } from "react";
import "./FloatingSlot.css";

/** Запас довкола кнопки, px: ближче чужа кнопка не підходить. */
const CLEARANCE = 8;

/**
 * Плаваюче місце внизу справа для однієї кнопки (`BackToTop`, `CaseTocButton`). Стоїть одразу перед футером.
 * Кнопку ховає, поки під нею елемент з атрибутом `data-keep-clear` («Пауза», «На весь екран»), і під відкритим `<dialog>`.
 */
export function FloatingSlot({ visible, children, ref }: { visible: boolean; children: ReactNode; ref?: Ref<HTMLDivElement> }) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const slot = box?.parentElement;
    if (!box || !slot || !visible) return;

    let observer: IntersectionObserver | undefined;
    // Стежимо лише за клаптиком екрана, де стоїть кнопка. Змінився її розмір чи екран — клаптик рахуємо знову.
    const watch = () => {
      observer?.disconnect();
      // Кнопку прибрали разом зі сторінкою: місця вже немає, рахувати нічого (інакше відступ — NaN і помилка в консолі).
      if (box.getClientRects().length === 0) return;
      const { clientWidth, clientHeight } = document.documentElement;
      const { left, right, height } = box.getBoundingClientRect();
      const gap = Number.parseFloat(getComputedStyle(box).bottom);
      const margin = [
        clientHeight - gap - height - CLEARANCE,
        clientWidth - right - CLEARANCE,
        gap - CLEARANCE,
        left - CLEARANCE,
      ].map((value) => `${-Math.max(0, Math.round(value))}px`);
      const under = new Set<Element>();
      observer = new IntersectionObserver(
        (entries) => {
          for (const { target, isIntersecting } of entries) {
            if (isIntersecting) under.add(target);
            else under.delete(target);
          }
          slot.toggleAttribute("data-blocked", under.size > 0);
        },
        { rootMargin: margin.join(" ") },
      );
      for (const element of document.querySelectorAll("[data-keep-clear]")) observer.observe(element);
    };

    const resize = new ResizeObserver(watch);
    resize.observe(box);
    window.addEventListener("resize", watch);
    return () => {
      resize.disconnect();
      observer?.disconnect();
      window.removeEventListener("resize", watch);
    };
  }, [visible]);

  return (
    <div ref={ref} data-visible={visible || undefined} className="floating-slot sticky bottom-0 z-10 h-0 print:hidden">
      {/* Підкладка canvas: hover кнопки напівпрозорий, і без неї просвічував би текст. */}
      <div ref={boxRef} className="floating-slot-box absolute right-4 bottom-4 rounded-control bg-canvas lg:right-3">
        {children}
      </div>
    </div>
  );
}
