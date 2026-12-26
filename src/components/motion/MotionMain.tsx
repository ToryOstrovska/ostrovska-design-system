"use client";

import { useRef, type ReactNode } from "react";
import { MOTION_ATTRIBUTE } from "@/app/motion";
import { gsap, useGSAP } from "@/lib/gsap";
import "./MotionMain.css";

/* Тривалості й кроки в секундах (правила — docs/motion.md, «Поява через GSAP»). */
const EASE = "power2.out";
/** Зсув на першому екрані, px. При гортанні зсуву немає. */
const RISE = 12;
const DURATION = { block: 0.5, line: 0.6 };
/** Перший екран: три кроки, кожен 0,5 с, один за одним через STEP. Разом 0,98 с. */
const STEP = 0.24;
const ENTER_STEP: Record<string, number> = { title: 0, text: 1, photo: 2, item: 1, panel: 1 };
/** Ці блоки першого екрана лише проявляються: назви й картка на /work стоять у рамці, зсув їх відірвав би від неї. */
const STILL = new Set(["item", "panel"]);
/** При гортанні: вміст і фото — трохи після заголовка, якщо зʼявилися разом із ним. */
const REVEAL = { step: 0.12, most: 0.24 };
/** Виходять по черзі, один за одним: картки кейсів і назви на /work. */
const ORDERED = '[data-reveal="card"], [data-enter="item"]';
/** Блоки, які видно вже на першому екрані, виходять разом з останнім кроком: усе разом до 1 с. */
const AFTER_ENTER = 0.4;
/** Гортають швидше за це (px/мс) — поява вдвічі коротша й без черги: блок не має проїхати порожнім. */
const HURRY = { speed: 1.8, scale: 2 };
/**
 * Коли стартує блок: `calm` — трохи зайшов в екран, `fast` — ще до появи, щоб устигнути за швидким гортанням.
 * Величезний верхній відступ: усе, що вище екрана (якір, стрибок), теж вважається показаним.
 */
const MARGIN = { calm: "100000px 0px -8% 0px", fast: "100000px 0px 15% 0px" };

const HIDDEN = "[data-enter]:not([data-shown]), [data-reveal]:not([data-shown])";

/** Місце серед сусідів, що виходять по черзі: затримка за REVEAL. */
const turn = (index: number) => Math.min(index * REVEAL.step, REVEAL.most);

/**
 * Елемент і його сусіди в тому самому ряду. Ряд виходить цілим, разом із тими, що за краєм екрана:
 * коли до них догорнуть убік, вони вже видимі. Картки одна під одною (телефон) чекають кожна на своє гортання.
 */
function rowOf(element: HTMLElement) {
  if (!element.matches(ORDERED)) return [element];
  const { top, bottom } = element.getBoundingClientRect();
  return [...(element.parentElement?.children ?? [])].filter((sibling): sibling is HTMLElement => {
    const box = sibling.getBoundingClientRect();
    return sibling.matches(ORDERED) && box.top < bottom && box.bottom > top;
  });
}

const isRendered = (element: HTMLElement) => element.getClientRects().length > 0;

type Pace = keyof typeof MARGIN;
type ContextSafe = <T extends (...args: never[]) => unknown>(callback: T) => T;

function startMotion(main: HTMLElement, pace: Pace, contextSafe: ContextSafe) {
  const root = document.documentElement;
  /** Код запізнився, і вміст уже показано: те, що на екрані, не ховаємо вдруге. */
  const late = root.getAttribute(MOTION_ATTRIBUTE) === "off";
  root.setAttribute(MOTION_ATTRIBUTE, "on");

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const all = (selector: string) => [...main.querySelectorAll<HTMLElement>(selector)];
  const running = new Set<gsap.core.Tween>();

  /** Прискорення для нових появ: 1 або HURRY.scale. */
  let pacing = 1;

  function run(targets: gsap.TweenTarget, from: gsap.TweenVars, to: gsap.TweenVars, onDone?: () => void) {
    // lazy: false — початковий стан записується одразу, а не з наступним кадром: інакше елемент міг би блимнути.
    const tween = gsap.fromTo(targets, from, {
      lazy: false,
      ...to,
      onComplete: () => {
        running.delete(tween);
        onDone?.();
      },
    });
    tween.timeScale(pacing);
    running.add(tween);
  }

  function show(element: HTMLElement) {
    if (element.dataset.line) element.dataset.drawn = "";
    else element.dataset.shown = "";
  }

  /** `rise` — зі зсувом: лише перший екран. */
  function play(element: HTMLElement, delay = 0, rise = false) {
    if ("shown" in element.dataset || "drawn" in element.dataset) return;

    if (element.dataset.line) {
      run(element, { "--line": 0 }, { "--line": 1, duration: DURATION.line, delay, ease: EASE, clearProps: "--line" }, () =>
        show(element),
      );
      return;
    }

    show(element);
    if (rise && !reduced) {
      run(
        element,
        { opacity: 0, y: RISE },
        { opacity: 1, y: 0, duration: DURATION.block, delay, ease: EASE, clearProps: "opacity,transform,translate,rotate,scale" },
      );
    } else {
      run(element, { opacity: 0 }, { opacity: 1, duration: DURATION.block, delay, ease: "none", clearProps: "opacity" });
    }
  }

  if (late) {
    for (const element of all(`${HIDDEN}, [data-line]`)) {
      if (element.getBoundingClientRect().top < window.innerHeight) show(element);
    }
  }

  // Нова сторінка відкривається зверху, а прокрутка тут ще може бути від попередньої: рахуємо від початку сторінки.
  const [first, below] = gsap.utils
    .toArray<HTMLElement>(all("[data-enter]:not([data-shown])"))
    .reduce<[HTMLElement[], HTMLElement[]]>(
      (groups, element) => {
        const top = element.getBoundingClientRect().top + window.scrollY;
        groups[isRendered(element) && top < window.innerHeight ? 0 : 1].push(element);
        return groups;
      },
      [[], []],
    );
  const items = first.filter((element) => element.dataset.enter === "item");
  for (const element of first) {
    const step = element.dataset.enter ?? "";
    play(element, (ENTER_STEP[step] ?? 1) * STEP + turn(Math.max(items.indexOf(element), 0)), !STILL.has(step));
  }

  let speed = 0;
  let last = { y: window.scrollY, time: performance.now() };
  const onScroll = () => {
    const time = performance.now();
    speed = Math.abs(window.scrollY - last.y) / Math.max(time - last.time, 1);
    last = { y: window.scrollY, time };
  };

  let lead = first.length > 0 ? AFTER_ENTER : 0;
  const observer = new IntersectionObserver(
    contextSafe((entries: IntersectionObserverEntry[]) => {
      let order = 0;
      const hurry = lead === 0 && speed > HURRY.speed && performance.now() - last.time < 150;
      pacing = hurry ? HURRY.scale : 1;
      for (const { isIntersecting, boundingClientRect, target } of entries) {
        if (!isIntersecting) continue;
        for (const [index, element] of rowOf(target as HTMLElement).entries()) {
          observer.unobserve(element);
          if ("shown" in element.dataset || "drawn" in element.dataset) continue;
          if (boundingClientRect.bottom <= 0) show(element);
          else play(element, hurry ? 0 : lead ? lead + turn(index) : turn(order++));
        }
      }
      lead = 0;
      pacing = 1;
    }),
    { rootMargin: MARGIN[pace] },
  );
  // Один список у порядку сторінки: у такому ж порядку сусіди зʼявляються.
  for (const element of all("[data-reveal], [data-line], [data-enter]")) {
    if (!element.dataset.enter || below.includes(element)) observer.observe(element);
  }

  // Tab міг привести до елемента, який ще не зʼявився (наприклад, біля самого низу екрана).
  const onFocus = contextSafe((event: FocusEvent) => {
    let hidden = (event.target as HTMLElement).closest<HTMLElement>(HIDDEN);
    while (hidden && main.contains(hidden)) {
      play(hidden);
      hidden = hidden.parentElement?.closest<HTMLElement>(HIDDEN) ?? null;
    }
  });
  // Решту для друку показує CSS (`@media screen`), а розпочатий рух доводимо до кінця.
  const onPrint = () => [...running].forEach((tween) => tween.progress(1));
  window.addEventListener("scroll", onScroll, { passive: true });
  main.addEventListener("focusin", onFocus);
  window.addEventListener("beforeprint", onPrint);

  // Next ховає попередню сторінку, а не видаляє її: мітки знімаємо, щоб після повернення все зʼявилося знову.
  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
    main.removeEventListener("focusin", onFocus);
    window.removeEventListener("beforeprint", onPrint);
    for (const element of all("[data-shown], [data-drawn]")) {
      delete element.dataset.shown;
      delete element.dataset.drawn;
    }
  };
}

export interface MotionMainProps {
  className?: string;
  /** `fast` — для кейсу: блоки стартують ще до появи на екрані. */
  pace?: Pace;
  children: ReactNode;
}

/**
 * `<main>` сторінки, вміст якої зʼявляється через GSAP: перший екран (`data-enter`) і блоки при гортанні
 * (`data-reveal`, `data-line`). Значення атрибутів і правила — docs/motion.md, «Поява через GSAP».
 * Вміст лишається серверним: обгортка лише знаходить у ньому атрибути.
 */
export function MotionMain({ className, pace = "calm", children }: MotionMainProps) {
  const mainRef = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      if (mainRef.current && contextSafe) return startMotion(mainRef.current, pace, contextSafe as ContextSafe);
    },
    { scope: mainRef },
  );

  return (
    <main ref={mainRef} data-motion-scope="" className={className}>
      {children}
    </main>
  );
}
