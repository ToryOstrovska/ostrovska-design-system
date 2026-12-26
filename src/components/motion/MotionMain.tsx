"use client";

import { useRef, type ReactNode } from "react";
import { MOTION_ATTRIBUTE } from "@/app/motion";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import "./MotionMain.css";

/* Тривалості й кроки в секундах (правила — docs/motion.md, «Поява через GSAP»). */
const EASE = "power2.out";
/** Підйом елемента, px. */
const RISE = 24;
const DURATION = { text: 0.7, words: 0.55, photo: 0.8, line: 0.8, fade: 0.6 };
/** Слова заголовка: крок і межа, щоб довгий заголовок не затягувався. */
const WORDS = { each: 0.06, most: 0.25 };
/** Перший екран: крок між елементами й межа для всіх разом. Найпізніший старт + 0,8 с = до 1,5 с. */
const ENTER = { calm: { step: 0.12, most: 0.6 }, fast: { step: 0.05, most: 0.3 } };
/** При гортанні: крок між сусідами, які зʼявилися разом. */
const REVEAL = { step: 0.08, most: 0.32 };
/** Блоки, які видно вже на першому екрані, ідуть слідом за ним. */
const AFTER_ENTER = 0.3;
/** Гортають швидше за це (px/мс) — поява вдвічі коротша й без черги: блок не має проїхати порожнім. */
const HURRY = { speed: 1.8, scale: 2 };
/**
 * Коли стартує блок: `calm` — трохи зайшов в екран, `fast` — ще до появи, щоб устигнути за швидким гортанням.
 * Величезний верхній відступ: усе, що вище екрана (якір, стрибок), теж вважається показаним.
 */
const MARGIN = { calm: "100000px 0px -8% 0px", fast: "100000px 0px 15% 0px" };

/** Порядок виходу першого екрана. */
const ORDER = ["label", "title", "text", "actions", "photo", "card"];
const HIDDEN = "[data-enter]:not([data-shown]), [data-reveal]:not([data-shown])";

const kindOf = (element: HTMLElement) => element.dataset.enter ?? element.dataset.reveal ?? "text";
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

  function play(element: HTMLElement, delay = 0) {
    if ("shown" in element.dataset || "drawn" in element.dataset) return;

    if (element.dataset.line) {
      run(element, { "--line": 0 }, { "--line": 1, duration: DURATION.line, delay, ease: EASE, clearProps: "--line" }, () =>
        show(element),
      );
      return;
    }

    show(element);
    const kind = kindOf(element);

    if (reduced) {
      run(element, { opacity: 0 }, { opacity: 1, duration: DURATION.fade, delay, ease: "none", clearProps: "opacity" });
    } else if (kind === "title") {
      // reduceWhiteSpace: false — інакше нерозривні пробіли стали б звичайними, і рядки переносилися б інакше.
      const split = SplitText.create(element, { type: "words", reduceWhiteSpace: false });
      const amount = Math.min((split.words.length - 1) * WORDS.each, WORDS.most);
      run(
        split.words,
        { opacity: 0, y: RISE },
        { opacity: 1, y: 0, duration: DURATION.words, delay, ease: EASE, stagger: { amount } },
        () => split.revert(),
      );
    } else if (kind === "photo") {
      // Запас −12 % з трьох боків: нахилений поляроїд і контур фокусу виходять за свою рамку.
      run(
        element,
        { clipPath: "inset(-12% -12% 100% -12%)" },
        { clipPath: "inset(-12% -12% -12% -12%)", duration: DURATION.photo, delay, ease: "power1.inOut", clearProps: "clipPath" },
      );
    } else {
      run(
        element,
        { opacity: 0, y: RISE },
        { opacity: 1, y: 0, duration: DURATION.text, delay, ease: EASE, clearProps: "opacity,transform,translate,rotate,scale" },
      );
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
  first.sort((a, b) => ORDER.indexOf(kindOf(a)) - ORDER.indexOf(kindOf(b)));
  const enter = ENTER[pace];
  const step = Math.min(enter.step, enter.most / Math.max(first.length - 1, 1));
  first.forEach((element, index) => play(element, index * step));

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
        observer.unobserve(target);
        const element = target as HTMLElement;
        const row = "revealRow" in element.dataset;
        for (const item of row ? element.querySelectorAll<HTMLElement>("[data-reveal]") : [element]) {
          if (boundingClientRect.bottom <= 0) show(item);
          else play(item, hurry ? 0 : lead + Math.min(order++ * REVEAL.step, REVEAL.most));
        }
      }
      lead = 0;
      pacing = 1;
    }),
    { rootMargin: MARGIN[pace] },
  );
  const inRow = (element: HTMLElement) => element.closest("[data-reveal-row]") !== null;
  // Один список у порядку сторінки: у такому ж порядку сусіди зʼявляються.
  for (const element of all("[data-reveal], [data-reveal-row], [data-line], [data-enter]")) {
    const row = "revealRow" in element.dataset;
    if (row || element.dataset.line || below.includes(element) || (element.dataset.reveal && !inRow(element))) {
      observer.observe(element);
    }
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
  /** `fast` — для кейсу: коротші кроки, блоки стартують ще до появи на екрані. */
  pace?: Pace;
  children: ReactNode;
}

/**
 * `<main>` сторінки, вміст якої зʼявляється через GSAP: перший екран (`data-enter`) і блоки при гортанні
 * (`data-reveal`, `data-reveal-row`, `data-line`). Значення атрибутів і правила — docs/motion.md, «Поява через GSAP».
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
