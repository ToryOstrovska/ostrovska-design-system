"use client";

import { useLayoutEffect, useRef } from "react";
import { Button } from "@/components/Button/Button";
import { useText } from "@/i18n/client";
import { inertOutside } from "./inert-outside";
import { createIntroScene, INTRO_END, INTRO_REVEAL, INTRO_SPEED } from "./intro-scene";
import "./GameIntro.css";

/** Довший проміжок між кадрами – це схована вкладка: інтро чекає, а не проскакує. */
const MAX_STEP_MS = 100;

export interface GameIntroProps {
  /** Інтро починається. `false` – не показувати (людина вже в грі). */
  onStart: () => boolean;
  /** Інтро скінчилося або його пропустили. Решта сторінки вже доступна. */
  onEnd: () => void;
}

/**
 * Інтро гри: 6 секунд на весь екран, при кожному відкритті /play. Пропустити – кнопка, натискання будь-де, Escape.
 * Стан тримає `data-state` на самому елементі: без нього – інтро ще чекає на код (GameIntro.css уже закрив ним сторінку,
 * щоб вона не блимнула), `run` – іде, `done` – закінчилося. Next сторінку при переході лише ховає, тож після повернення
 * ефект запускається знову, і стан починається спочатку.
 * Зі «Зменшити рух» і без JavaScript інтро не показує вже CSS.
 */
export function GameIntro({ onStart, onEnd }: GameIntroProps) {
  const text = useText("play");
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);

  // Саме layout: перший кадр має бути на полотні ще до показу сторінки.
  useLayoutEffect(() => {
    const root = rootRef.current!;
    const labels = labelsRef.current!;
    const scene = createIntroScene(canvasRef.current!);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let request = 0;
    let time = 0;
    let last = 0;
    let stop: (() => void) | null = null;

    function tick(now: number) {
      time += (Math.min(MAX_STEP_MS, Math.max(0, now - last)) / 1000) * INTRO_SPEED;
      last = now;
      if (time >= INTRO_END) {
        finish();
        return;
      }
      // Після оновлення чи «Назад» браузер відновлює прокрутку, а гра – вгорі сторінки.
      if (window.scrollY) window.scrollTo({ top: 0, behavior: "instant" });
      labels.hidden = time > INTRO_REVEAL;
      scene.frame(time);
      request = requestAnimationFrame(tick);
    }

    function play() {
      if (stop || reduce.matches || !onStart()) return;
      const page = document.documentElement;
      page.style.setProperty("--game-intro-scrollbar", `${window.innerWidth - page.clientWidth}px`);
      root.dataset.state = "run";
      labels.hidden = false;
      const release = inertOutside(root);
      const listeners = new AbortController();
      const { signal } = listeners;

      root.addEventListener("click", finish, { signal });
      window.addEventListener(
        "keydown",
        (event) => {
          // Гра й сторінка цих клавіш не отримують: пробіл почав би забіг за спиною інтро.
          event.stopImmediatePropagation();
          if (event.key === "Escape") {
            event.preventDefault();
            finish();
          } else if (!(event.target as Element).closest?.("button") && /^(Space|Arrow|Page|Home|End)/.test(event.code)) event.preventDefault();
        },
        { capture: true, signal },
      );
      const resized = new ResizeObserver(() => {
        scene.fit();
        scene.frame(time);
      });
      resized.observe(root);

      stop = () => {
        stop = null;
        cancelAnimationFrame(request);
        listeners.abort();
        resized.disconnect();
        release();
        page.style.removeProperty("--game-intro-scrollbar");
      };

      time = 0;
      last = performance.now();
      scene.fit();
      scene.frame(0);
      request = requestAnimationFrame(tick);
    }

    function finish() {
      if (!stop) return;
      stop();
      root.dataset.state = "done";
      onEnd();
    }

    // Код вантажився так довго, що CSS уже відкрив сторінку: людина нею користується, закривати її знову не можна.
    if (getComputedStyle(root).visibility !== "hidden") play();

    // Браузер показав збережену сторінку цілою («Назад» з іншої мови чи сайту): ефекти тоді не запускаються.
    const onPageShow = (event: PageTransitionEvent) => event.persisted && play();
    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.removeEventListener("pageshow", onPageShow);
      stop?.();
      delete root.dataset.state;
    };
  }, [onStart, onEnd]);

  return (
    <div ref={rootRef} data-theme="dark" className="game-intro bg-scrim text-ink">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
      <div ref={labelsRef}>
        <p aria-hidden="true" className="game-intro-text bg-canvas px-4 py-2 text-center text-lead font-semibold text-balance md:text-heading-sm">
          {text.intro}
        </p>
        <div className="game-intro-skip">
          <Button variant="secondary">{text.skip}</Button>
        </div>
      </div>
    </div>
  );
}
