"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY } from "@/app/theme";
import { focusRing } from "./shared";

// Збережену тему ставить скрипт у <head> layout сайту (app/theme.ts), ще до показу сторінки.
// Перемикач лише читає поточний data-theme з <html> і змінює його по кліку,
// тому в Storybook тему з тулбара ніщо не перебиває.

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function setTheme(dark: boolean) {
  if (dark) document.documentElement.setAttribute("data-theme", "dark");
  else document.documentElement.removeAttribute("data-theme");
}

function saveTheme(dark: boolean) {
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch {
    // Сховище недоступне (приватне вікно): тема просто не запамʼятається.
  }
}

/** Перемикач світлої / темної теми: кнопка `role="switch"`, ставить `data-theme="dark"` на `<html>`. */
export function ThemeSwitch() {
  const dark = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.getAttribute("data-theme") === "dark",
    () => false,
  );

  function toggle() {
    setTheme(!dark);
    saveTheme(!dark);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Темна тема"
      onClick={toggle}
      className={`flex h-7.5 w-14 shrink-0 cursor-pointer items-center rounded-control border-2 border-ink bg-surface hover:bg-ink/5 ${
        dark ? "flex-row-reverse" : ""
      } ${focusRing}`}
    >
      {/* Повзунок: ліворуч у світлій темі, праворуч у темній. Без анімації. */}
      <span aria-hidden="true" className="size-6.5 rounded-control bg-accent" />
      <span aria-hidden="true" className="flex size-6.5 items-center justify-center text-ink">
        {dark ? <SunIcon /> : <MoonIcon />}
      </span>
    </button>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 14 14" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M5.74 0.12C5.27 0.97 5 1.95 5 3c0 3.31 2.69 6 6 6 1.05 0 2.03-.27 2.88-.74C13.29 11.53 10.44 14 7 14 3.13 14 0 10.87 0 7 0 3.57 2.47.71 5.74.12Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="8" cy="8" r="3" fill="currentColor" stroke="none" />
      <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.4 1.4M11.55 11.55l1.4 1.4M3.05 12.95l1.4-1.4M11.55 4.45l1.4-1.4" strokeLinecap="round" />
    </svg>
  );
}
