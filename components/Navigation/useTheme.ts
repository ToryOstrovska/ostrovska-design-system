"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY } from "@/app/theme";
import { finishLanding } from "./landing-run";
import { cancelPekmen, isPekmenRunning, startPekmen } from "./pekmen-run";

// Збережену тему ставить скрипт у <head> layout сайту (app/theme.ts), ще до показу сторінки.
// Тут лише читаємо поточний data-theme з <html> і змінюємо його по кліку,
// тому в Storybook тему з тулбара ніщо не перебиває.
//
// Дві теми: «логічна» — яку обрала людина (її показують aria-pressed і підпис кнопки, вона зберігається)
// і та, що зараз на <html> (її бачить сторінка). Під час «Пекмена» вони розходяться: логічна міняється
// одразу після кліку, <html> — у 1000 мс (з 1024 px — 1330), коли лисичка добігла до середини шляху.

type DocumentWithTransitions = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<unknown>; finished: Promise<unknown> };
};

const listeners = new Set<() => void>();
let observer: MutationObserver | null = null;
/** Тема, яку людина вже обрала, але на <html> її ще немає (іде «Пекмен»). `null` — вони збігаються. */
let chosenDark: boolean | null = null;
/** Номер останнього кліку: тему на <html> ставить лише він (див. `toggleTheme`). */
let latestClick = 0;

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribeTheme(callback: () => void) {
  listeners.add(callback);
  if (!observer) {
    observer = new MutationObserver(notify);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }
  return () => {
    listeners.delete(callback);
    if (listeners.size === 0) {
      observer?.disconnect();
      observer = null;
    }
  };
}

function isDarkOnPage() {
  return document.documentElement.getAttribute("data-theme") === "dark";
}

function isDark() {
  return chosenDark ?? isDarkOnPage();
}

/** Ставить тему на <html>: сторінка міняє кольори. Збереження вже зроблено в `toggleTheme`. */
function applyTheme(dark: boolean) {
  if (dark) document.documentElement.setAttribute("data-theme", "dark");
  else document.documentElement.removeAttribute("data-theme");
  chosenDark = null;
  notify();
}

function saveTheme(dark: boolean) {
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch {
    // Сховище недоступне (приватне вікно): тема просто не запамʼятається.
  }
}

/** Відкрите меню (модальне `<dialog>`) закриває шапку: «Пекмен» не потрібен. */
function menuIsOpen() {
  try {
    return document.querySelector("dialog:modal") !== null;
  } catch {
    return document.querySelector("dialog[open]") !== null;
  }
}

/**
 * Тема міняється фейдом: кросфейд сторінки (View Transitions, лише `opacity`, `--duration-fast`).
 * Для відкритого меню й `prefers-reduced-motion: reduce`. Мітка `data-theme-fade` на <html> дає CSS (Pekmen.css)
 * потрібну тривалість і живе лише поки йде фейд. Браузер без View Transitions — тема міняється миттєво.
 */
let latestFade: unknown = null;

function fadeTheme(dark: boolean, applyTheme: (dark: boolean) => void) {
  const start = (document as DocumentWithTransitions).startViewTransition;
  if (!start) {
    applyTheme(dark);
    return;
  }
  const root = document.documentElement;
  root.setAttribute("data-theme-fade", "");
  try {
    const active = start.call(document, () => applyTheme(dark));
    // Повторний клік скасовує попередній перехід, а мітка потрібна, доки йде останній.
    latestFade = active;
    const clear = () => {
      if (latestFade === active) root.removeAttribute("data-theme-fade");
    };
    // Пропущений перехід відхиляє ready з AbortError: це нормально, не помилка.
    active.ready.catch(() => {});
    active.finished.then(clear, clear);
  } catch {
    root.removeAttribute("data-theme-fade");
    applyTheme(dark);
  }
}

/**
 * Перемикає тему. Спільна дія кнопки теми й лисички-логотипа.
 *
 * Одразу після кліку: збереження, `aria-pressed` і підпис кнопки. Далі:
 * - повторний клік під час «Пекмена» — він одразу доходить до кінця, тема міняється ще раз миттєво, без другого «Пекмена»;
 * - відкрите меню або `prefers-reduced-motion: reduce` — без «Пекмена», лише фейд кольорів 150 мс (`fadeTheme`);
 * - інакше — «Пекмен» (pekmen-run.ts), а за браузера без бігу (немає шапки) — миттєво.
 *
 * Останній клік перемагає: `startViewTransition` викликає зміну теми асинхронно, навіть якщо перехід уже пропущено,
 * тож запізніла зміна від попереднього кліку перебила б новішу. Тому `apply` старого кліку нічого не робить.
 */
export function toggleTheme() {
  // Лисичка ще падає в плиту — вона одразу на місці, далі звичайна логіка.
  finishLanding();
  const dark = !isDark();
  const click = ++latestClick;
  const apply = (value: boolean) => {
    if (click === latestClick) applyTheme(value);
  };
  saveTheme(dark);
  chosenDark = dark;
  notify();

  if (isPekmenRunning()) {
    cancelPekmen();
    apply(dark);
    return;
  }
  if (menuIsOpen() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    fadeTheme(dark, apply);
    return;
  }
  if (startPekmen(dark, apply)) return;
  apply(dark);
}

/** `true`, коли людина обрала темну тему (на <html> вона може з'явитися трохи пізніше). На сервері — завжди світла. */
export function useIsDark() {
  return useSyncExternalStore(subscribeTheme, isDark, () => false);
}

/** `true`, коли темна тема вже на сторінці: під час «Пекмена» міняється на секунду пізніше за `useIsDark`. */
export function useIsDarkOnPage() {
  return useSyncExternalStore(subscribeTheme, isDarkOnPage, () => false);
}
