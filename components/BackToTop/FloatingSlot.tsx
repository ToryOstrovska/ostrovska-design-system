"use client";

import { useEffect, useRef, type ReactNode, type Ref } from "react";
import "./FloatingSlot.css";

/** Запас довкола кнопки, px: ближче чужа кнопка чи посилання не підходить. */
const CLEARANCE = 8;
/** Вищий за це елемент (фото на весь екран, велика картка) кнопка не закриває: натиснути є де. */
const TALL = 160;
/** Усе, що натискають або заповнюють. `data-keep-clear` – поступитися й великому елементу. */
const TARGETS = "a[href], button, input, select, textarea, summary, [data-keep-clear]";
const ALWAYS = "textarea, [data-keep-clear]";

/** Чи лежить кнопка на елементі. Посилання в тексті може мати кілька рядків, тож дивимось на кожен. */
function covers(box: DOMRect, element: Element) {
  const always = element.matches(ALWAYS);
  return Array.from(element.getClientRects()).some(
    ({ left, right, top, bottom, width, height }) =>
      // Ширина до 1 px – сховане для скрінрідера (`sr-only`).
      width > 1 &&
      (always || height <= TALL) &&
      left < box.right + CLEARANCE &&
      right > box.left - CLEARANCE &&
      top < box.bottom + CLEARANCE &&
      bottom > box.top - CLEARANCE,
  );
}

/**
 * Плаваюче місце внизу справа для однієї кнопки (`BackToTop`, `CaseTocButton`). Стоїть одразу перед футером.
 * Кнопка ховається сама, поки під нею посилання, кнопка чи поле, і під відкритим `<dialog>`: позначати їх не треба.
 */
export function FloatingSlot({ visible, children, ref }: { visible: boolean; children: ReactNode; ref?: Ref<HTMLDivElement> }) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const slot = box?.parentElement;
    const page = slot?.parentElement;
    if (!box || !slot || !page || !visible) return;

    /** Лише те, що на екрані або поруч (200 px): на прокрутці міряємо кілька елементів, а не всю сторінку. */
    const onScreen = new Set<Element>();
    let frame = 0;
    const check = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = box.getBoundingClientRect();
        slot.toggleAttribute("data-blocked", Array.from(onScreen).some((element) => covers(rect, element)));
      });
    };

    const seen = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) onScreen.add(target);
          else onScreen.delete(target);
        }
        check();
      },
      { rootMargin: "200px 0px" },
    );
    const collect = () => {
      seen.disconnect();
      onScreen.clear();
      for (const element of page.querySelectorAll(TARGETS)) if (!slot.contains(element)) seen.observe(element);
    };
    collect();

    // Вміст змінився (форма надіслана, відкрився пункт): збираємо елементи знову або лише переміряємо.
    const changed = new MutationObserver((records) => {
      if (records.some(({ target }) => !slot.contains(target))) collect();
    });
    changed.observe(page, { childList: true, subtree: true });
    const resized = new ResizeObserver(check);
    resized.observe(page);
    resized.observe(box);
    // capture: стрічки, що гортаються вбік, теж підводять кнопки під «↑», а їхня прокрутка не спливає.
    window.addEventListener("scroll", check, { passive: true, capture: true });
    window.addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      changed.disconnect();
      resized.disconnect();
      window.removeEventListener("scroll", check, { capture: true });
      window.removeEventListener("resize", check);
    };
  }, [visible]);

  return (
    // 16 px від низу екрана, а біля футера – на 8 px нижче його верху: відступу секції (48) вистачає, щоб не лягти на її останню кнопку.
    <div ref={ref} data-visible={visible || undefined} className="floating-slot sticky bottom-6 z-10 h-0 print:hidden">
      {/* Підкладка canvas: hover кнопки напівпрозорий, і без неї просвічував би текст. */}
      <div ref={boxRef} className="floating-slot-box absolute right-4 -bottom-2 rounded-control bg-canvas lg:right-3">
        {children}
      </div>
    </div>
  );
}
