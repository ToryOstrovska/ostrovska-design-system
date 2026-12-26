"use client";

import { useSyncExternalStore } from "react";

/*
  Керування «Пекменом» — анімацією зміни теми (Figma 439:149699, docs/homepage.md, «Анімації»).
  Тут лише час і стан; увесь рух малює CSS (Pekmen.css), а шар — Pekmen.tsx.

  Що робить цей файл:
  - міряє шапку (куди бігти) і публікує стан «Пекмен іде» для шару й шапки;
  - у 1000 мс (з 1024 px — 1330) міняє тему сторінки під шапкою кросфейдом (View Transitions);
  - у 1500 мс (2000) прибирає шар;
  - у будь-який момент може одразу довести анімацію до кінця (повторний клік, зміна розміру вікна, відкрите меню).
*/

type Theme = "light" | "dark";

export interface PekmenRun {
  /** Тема до кліку: у ній лишається шапка, поки її не накрила «ніч». */
  from: Theme;
  /** Нова тема: в ній «ніч», копія шапки під нею і плита наприкінці. */
  to: Theme;
  /** Від 1024 px: усі кроки × 4/3, 2 с замість 1,5 с. */
  wide: boolean;
  /** Скільки px лисичка біжить: від місця приземлення біля плити до кнопки теми. */
  run: number;
  /** Ширина шапки, px: на стільки розтягується копія шапки в «ночі». */
  width: number;
  /** Де кнопка теми відносно лівого верхнього кута шапки, px: біля неї «пуф». */
  buttonX: number;
  buttonY: number;
  /** Вгорі сторінки шапка в клітинку: де в ній перша горизонтальна лінія, px. `null` — шапка однотонна. */
  gridY: number | null;
}

/** Часові точки (мс від кліку) з таблиці макета: сторінка під шапкою змінює тему, шар зникає. */
const TIMING = {
  narrow: { theme: 1000, end: 1500 },
  wide: { theme: 1330, end: 2000 },
};

/** `lg` у Tailwind. Від нього «Пекмен» довший (--duration-pekmen-wide). */
const WIDE_QUERY = "(min-width: 64rem)";

/** Відступ лисички від плиті й від кнопки теми, px (макет: фокс на x = 94 при плиті 76 і на 18 лівіше кнопки). */
const FOX_GAP = 18;

/** Коротший за це шлях бігти нема сенсу. */
const MIN_RUN = 30;

type ViewTransitionLike = { ready: Promise<unknown>; finished: Promise<unknown>; skipTransition(): void };
type DocumentWithTransitions = Document & {
  startViewTransition?: (update: () => void) => ViewTransitionLike;
};

let current: PekmenRun | null = null;
let applyFinalTheme: (() => void) | null = null;
let timers: number[] = [];
let transition: ViewTransitionLike | null = null;
let startWidth = 0;
let hosts = 0;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Поточний «Пекмен» (або `null`): шапка за ним закріплює стару тему, шар за ним малюється. */
export function usePekmenRun() {
  return useSyncExternalStore(subscribe, () => current, () => null);
}

/**
 * Шар «Пекмена» в шапці реєструється: без шапки (кнопка теми сама по собі, наприклад в історії)
 * бігти нікуди, тема міняється одразу. Коли шапка зникає, анімація доходить до кінця.
 */
export function registerPekmenHost() {
  hosts += 1;
  return () => {
    hosts -= 1;
    if (hosts === 0) endPekmen(true);
  };
}

export function isPekmenRunning() {
  return current !== null;
}

/** Модальне меню відкрите: його не видно крізь шапку, тож бігти нема кому. */
function menuIsOpen() {
  try {
    return document.querySelector("dialog:modal") !== null;
  } catch {
    return document.querySelector("dialog[open]") !== null;
  }
}

/** Крок клітинки, px (`bg-grid` у globals.css). */
const GRID = 24;

/**
 * Клітинка сторінки під прозорою шапкою (`under-header`): `bg-grid` рахує лінії від низу шапки, `bg-grid-end` — від низу зони.
 * Шар «Пекмена» непрозорий, тож малює ту саму клітинку сам.
 */
function gridUnder(header: HTMLElement, headerHeight: number) {
  if ("scrolled" in header.dataset) return null;
  const zone = [...document.querySelectorAll(".under-header")].find((element) => element.getClientRects().length > 0);
  if (!zone) return null;
  return (zone.classList.contains("bg-grid-end") ? zone.getBoundingClientRect().height : headerHeight) % GRID;
}

function measure(): Pick<PekmenRun, "run" | "width" | "buttonX" | "buttonY" | "gridY"> | null {
  const header = document.getElementById("nav");
  const plate = header?.querySelector<HTMLElement>("[data-pekmen-plate]");
  const target = header?.querySelector<HTMLElement>("[data-pekmen-target]");
  if (!header || !plate || !target) return null;
  const box = header.getBoundingClientRect();
  const plateBox = plate.getBoundingClientRect();
  const targetBox = target.getBoundingClientRect();
  if (targetBox.width === 0) return null;
  const landing = plateBox.right - box.left + FOX_GAP;
  const run = Math.round(targetBox.left - box.left - FOX_GAP - landing);
  if (run < MIN_RUN) return null;
  return {
    run,
    width: Math.round(box.width),
    buttonX: Math.round(targetBox.left - box.left),
    buttonY: Math.round(targetBox.top - box.top),
    gridY: gridUnder(header, box.height),
  };
}

/**
 * Запускає «Пекмена»: `true`, якщо він пішов. `false` — бігти не можна (рух вимкнено, меню відкрите,
 * шапки немає, шлях замалий): тоді тему міняє той, хто викликав.
 * `applyTheme` ставить нову тему на `<html>`; його викликає сам «Пекмен» у потрібний момент.
 */
export function startPekmen(toDark: boolean, applyTheme: (dark: boolean) => void) {
  if (current || hosts === 0) return false;
  if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches || menuIsOpen()) return false;
  const geometry = measure();
  if (!geometry) return false;

  const wide = window.matchMedia(WIDE_QUERY).matches;
  const time = wide ? TIMING.wide : TIMING.narrow;
  current = { ...geometry, wide, from: toDark ? "light" : "dark", to: toDark ? "dark" : "light" };
  applyFinalTheme = () => applyTheme(toDark);
  startWidth = window.innerWidth;
  // Метка для CSS: поки вона є, шапка винесена з кросфейду сторінки (Pekmen.css).
  document.documentElement.setAttribute("data-pekmen", "");
  window.addEventListener("resize", onResize);
  window.addEventListener("click", forwardClick, true);
  timers = [
    window.setTimeout(() => switchPage(toDark, applyTheme), time.theme),
    window.setTimeout(() => endPekmen(true), time.end),
  ];
  emit();
  return true;
}

/** Сторінка під шапкою: кросфейд старої й нової теми. Браузер не вміє — тема міняється миттєво. */
function switchPage(toDark: boolean, applyTheme: (dark: boolean) => void) {
  const start = (document as DocumentWithTransitions).startViewTransition;
  if (!start) {
    applyTheme(toDark);
    return;
  }
  try {
    const active = start.call(document, () => applyTheme(toDark));
    transition = active;
    // Пропущений перехід (повторний клік, зміна ширини) відхиляє ready з AbortError: це нормально, не помилка.
    active.ready.catch(() => {});
    active.finished
      .catch(() => {})
      .finally(() => {
        if (transition === active) transition = null;
      });
  } catch {
    applyTheme(toDark);
  }
}

/**
 * Під час кросфейду (1000–1500 мс) браузер віддає кліки групі шапки, а не кнопкам усередині неї:
 * `click` приходить на `<header>` чи `<html>`. Тут його пересилаємо кнопці або посиланню під курсором,
 * інакше повторний клік у цей проміжок (і бургер) був би мертвим.
 */
function forwardClick(event: MouseEvent) {
  const header = document.getElementById("nav");
  if (!header || (event.target !== header && event.target !== document.documentElement)) return;
  for (const element of header.querySelectorAll<HTMLElement>("a[href], button")) {
    const box = element.getBoundingClientRect();
    if (event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom) {
      event.stopPropagation();
      element.click();
      return;
    }
  }
}

function onResize() {
  // Лише ширина: на телефоні рядок адреси при прокрутці міняє висоту вікна, а це не привід обривати біг.
  if (window.innerWidth !== startWidth) endPekmen(true);
}

/**
 * Одразу доводить «Пекмена» до кінцевого стану: шар зникає, шапка бере нову тему, сторінка — теж.
 * Викликається, коли йому не можна бігти далі: відкрили меню, змінили розмір вікна, шапка зникла.
 */
export function finishPekmen() {
  endPekmen(true);
}

/** Повторний клік: прибирає «Пекмена», нову тему після цього ставить сам клік. */
export function cancelPekmen() {
  endPekmen(false);
}

function endPekmen(applyTheme: boolean) {
  if (!current) return;
  timers.forEach((timer) => window.clearTimeout(timer));
  timers = [];
  window.removeEventListener("resize", onResize);
  window.removeEventListener("click", forwardClick, true);
  transition?.skipTransition();
  transition = null;
  if (applyTheme) applyFinalTheme?.();
  applyFinalTheme = null;
  document.documentElement.removeAttribute("data-pekmen");
  current = null;
  emit();
}
