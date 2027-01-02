"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { MOTION_ATTRIBUTE } from "@/app/motion";

/** Яка частина висоти малюнка має бути на екрані, щоб він ожив. */
const VISIBLE = 0.6;
/** Малюнки, що зʼявилися разом (один ряд), стартують зліва направо з таким кроком, мс. */
const STEP = 250;

/** Чекати має сенс, лише коли фігури справді сховано: скрипт у <head> міг показати все, не дочекавшись коду (app/motion.ts). */
const isHiding = () => ["wait", "on"].includes(document.documentElement.getAttribute(MOTION_ATTRIBUTE) ?? "");

/** Один раз: після руху — `done`, навіть якщо його перервали (перехід на іншу сторінку, «Зменшити рух»). */
function play(picture: SVGElement) {
  picture.dataset.picture = "play";
  const moves = picture.getAnimations({ subtree: true }).map(({ finished }) => finished);
  Promise.allSettled(moves).then(() => {
    picture.dataset.picture = "done";
  });
}

/** Список «Чим я працюю»: кожен малюнок оживає, коли до нього догортали (HomeToolsPictures.css, docs/motion.md). */
export function HomeToolsMotion({ className, children }: { className: string; children: ReactNode }) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const timers = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter(({ intersectionRatio }) => intersectionRatio >= VISIBLE);
        seen.forEach(({ target }, index) => {
          observer.unobserve(target);
          const picture = target as SVGElement;
          if (!isHiding()) {
            picture.dataset.picture = "done";
            return;
          }
          const timer = window.setTimeout(() => {
            timers.delete(timer);
            play(picture);
          }, index * STEP);
          timers.add(timer);
        });
      },
      { threshold: VISIBLE },
    );
    // Після повернення на сторінку чекають лише ті, яких ще не показували.
    for (const picture of listRef.current?.querySelectorAll(".tool-picture:not([data-picture])") ?? []) observer.observe(picture);

    return () => {
      observer.disconnect();
      for (const timer of timers) clearTimeout(timer);
    };
  }, []);

  return (
    <ul ref={listRef} role="list" className={className}>
      {children}
    </ul>
  );
}
