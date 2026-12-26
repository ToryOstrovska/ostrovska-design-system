"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, ViewTransition } from "react";

/** Скільки часу після «Назад» прокрутка миттєва: браузер відновлює місце, щойно зʼявиться стара сторінка. */
const RESTORE_MS = 1000;

/**
 * Перехід між сторінками: короткий кросфейд усього екрана (docs/motion.md, «Перехід між сторінками»; час — globals.css).
 *
 * React запускає View Transition, лише коли міняється щось усередині `<ViewTransition>`, а знімок усього екрана лишає,
 * лише коли це «щось» змінило розмір. Тому тут невидима смужка 1 або 2 px завширшки: ширина міняється разом з адресою.
 * Сторінку навмисно не обгортаємо: у старої й нової різні висота й прокрутка, тож вона їхала б і розтягувалася.
 * `sticky`, а не `fixed`: розмір абсолютних елементів React не враховує, а смужка має бути на екрані за будь-якої прокрутки.
 *
 * Якір на тій самій сторінці `pathname` не міняє, тож переходу немає. «Назад» React робить миттєво.
 * Місце на сторінці після «Назад» відновлює сам браузер, але слухається `scroll-behavior: smooth` і їхав би до нього
 * через усю сторінку. Тому на цей час плавність вимкнено.
 * Браузер без View Transitions просто показує нову сторінку.
 */
export function PageTransition() {
  const pathname = usePathname();
  const [shown, setShown] = useState({ pathname, wide: false });
  if (shown.pathname !== pathname) setShown({ pathname, wide: !shown.wide });

  useEffect(() => {
    const root = document.documentElement;
    let timer: ReturnType<typeof setTimeout> | undefined;
    /** Запис історії сторінки, на якій востаннє натиснули. */
    let page = { path: "", state: null as unknown };

    const restore = () => root.style.removeProperty("scroll-behavior");
    const onClick = () => {
      // Одразу після «Назад» натиснули «Нагору»: чекати, поки мине RESTORE_MS, не треба.
      restore();
      page = { path: window.location.pathname, state: window.history.state };
    };
    const onPopState = (event: PopStateEvent) => {
      // Натиснули якір: popstate є й тут, але новий запис порожній. Прокрутка лишається плавною, а запис отримує дані
      // сторінки: без них Next після «Назад» з іншої сторінки міняв би лише адресу, а не вміст.
      if (event.state === null) {
        if (page.state && page.path === window.location.pathname) window.history.replaceState(page.state, "");
        return;
      }
      clearTimeout(timer);
      root.style.setProperty("scroll-behavior", "auto");
      timer = setTimeout(restore, RESTORE_MS);
    };
    window.addEventListener("popstate", onPopState);
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("click", onClick, true);
      clearTimeout(timer);
      restore();
    };
  }, []);

  return (
    <ViewTransition update="auto" default="none">
      <div aria-hidden="true" className={`pointer-events-none sticky top-0 -mb-px h-px ${shown.wide ? "w-0.5" : "w-px"}`} />
    </ViewTransition>
  );
}
