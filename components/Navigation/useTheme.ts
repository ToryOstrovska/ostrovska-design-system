"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY } from "@/app/theme";

// Збережену тему ставить скрипт у <head> layout сайту (app/theme.ts), ще до показу сторінки.
// Тут лише читаємо поточний data-theme з <html> і змінюємо його по кліку,
// тому в Storybook тему з тулбара ніщо не перебиває.

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function isDark() {
  return document.documentElement.getAttribute("data-theme") === "dark";
}

/** Перемикає тему й запамʼятовує вибір. Спільна дія кнопки теми й лисички-логотипа. */
export function toggleTheme() {
  const dark = !isDark();
  if (dark) document.documentElement.setAttribute("data-theme", "dark");
  else document.documentElement.removeAttribute("data-theme");
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch {
    // Сховище недоступне (приватне вікно): тема просто не запамʼятається.
  }
}

/** `true`, коли зараз темна тема. На сервері — завжди світла. */
export function useIsDark() {
  return useSyncExternalStore(subscribeTheme, isDark, () => false);
}
