"use client";

import { usePathname } from "next/navigation";
import { useState, ViewTransition } from "react";

/**
 * Перехід між сторінками: короткий кросфейд усього екрана (docs/motion.md, «Перехід між сторінками»; час — globals.css).
 *
 * React запускає View Transition, лише коли міняється щось усередині `<ViewTransition>`, а знімок усього екрана лишає,
 * лише коли це «щось» змінило розмір. Тому тут невидима смужка 1 або 2 px завширшки: ширина міняється разом з адресою.
 * Сторінку навмисно не обгортаємо: у старої й нової різні висота й прокрутка, тож вона їхала б і розтягувалася.
 * `sticky`, а не `fixed`: розмір абсолютних елементів React не враховує, а смужка має бути на екрані за будь-якої прокрутки.
 *
 * Якір на тій самій сторінці `pathname` не міняє, тож переходу немає. «Назад» React робить миттєво.
 * Браузер без View Transitions просто показує нову сторінку.
 */
export function PageTransition() {
  const pathname = usePathname();
  const [shown, setShown] = useState({ pathname, wide: false });
  if (shown.pathname !== pathname) setShown({ pathname, wide: !shown.wide });

  return (
    <ViewTransition update="auto" default="none">
      <div aria-hidden="true" className={`pointer-events-none sticky top-0 -mb-px h-px ${shown.wide ? "w-0.5" : "w-px"}`} />
    </ViewTransition>
  );
}
