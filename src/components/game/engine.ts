import { draw, isPauseButton, type GameTexts } from "./draw";
import { createLesson, type Lesson, type LessonView } from "./lesson";
import { paintSprites } from "./sprites";
import { drop, H, jump, newWorld, step, W, type World } from "./world";

/** `learned` – навчання пройдено. */
export type GamePhase = "start" | "run" | "pause" | "end" | "learned";

export interface GameResult {
  coins: number;
  /** Секунди. */
  time: number;
  rabbits: number;
  /** Скільки сердечок лишилося: більше нуля – людина завершила гру сама. */
  lives: number;
}

export interface GameOptions {
  texts: GameTexts;
  /** Головний вказівник – палець: інша підказка на початку. */
  touch: boolean;
  /** Стан змінився. `result` – лише для `end`. */
  onPhase: (phase: GamePhase, result?: GameResult) => void;
  /** Підказка навчання змінилася. `null` – навчання скінчилося або його перервали. */
  onLesson: (view: LessonView | null) => void;
}

/** Скільки лисичка падає на місце після інтро, мс. */
const LANDING_MS = 600;

export type Game = ReturnType<typeof createGame>;

/**
 * Рушій гри на canvas, без React: цикл кадрів, розмір полотна, тема, дотик по полотну, прихована вкладка.
 * Вікна, клавіатуру й повний екран веде FoxGame.tsx. Кадри йдуть лише під час бігу; в інших станах полотно
 * перемальовується, коли щось змінилося. `destroy` зупиняє цикл і знімає всі слухачі. У браузері нічого не зберігає.
 */
export function createGame(canvas: HTMLCanvasElement, { texts, touch, onPhase, onLesson }: GameOptions) {
  const ctx = canvas.getContext("2d")!;
  const images = paintSprites();
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  // next/font дає шрифту власну назву, тож беремо її зі змінної.
  const fontFamily = [getComputedStyle(root).getPropertyValue("--font-onest").trim(), "system-ui", "sans-serif"].filter(Boolean).join(", ");
  const listeners = new AbortController();
  const { signal } = listeners;

  let world: World | null = null;
  /** Триває навчання: той самий біг, але без результату. */
  let lesson: Lesson | null = null;
  let phase: GamePhase = "start";
  let k = 1;
  let viewH = H;
  let frame = 0;
  let last = 0;
  let held = false;
  let air = 0;

  const render = () =>
    draw({
      ctx,
      images,
      world,
      k,
      viewH,
      night: root.dataset.theme === "dark",
      reduce: reduce.matches,
      running: phase === "run",
      air,
      touch,
      fontFamily,
      texts,
    });

  function fit() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    // Полотно не ширше за 6 × 360 px: більше справжніх пікселів око не помітить, а кадр став би важчим.
    k = Math.max(1, Math.min(6, Math.ceil((width * (window.devicePixelRatio || 1)) / W)));
    viewH = Math.round((W * height) / width);
    canvas.width = W * k;
    canvas.height = viewH * k;
    render();
  }

  function tick(now: number) {
    const dt = Math.min(0.033, (now - last) / 1000 || 0);
    last = now;
    if (world && step(world, Math.max(0, dt), held)) {
      finish();
      return;
    }
    if (lesson?.tick(dt)) {
      endLesson();
      setPhase("learned");
      return;
    }
    render();
    frame = requestAnimationFrame(tick);
  }

  function setPhase(next: GamePhase, result?: GameResult) {
    phase = next;
    held = false;
    air = 0;
    cancelAnimationFrame(frame);
    if (next === "run") {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else render();
    onPhase(next, result);
  }

  function endLesson() {
    if (!lesson) return;
    lesson = null;
    onLesson(null);
  }

  function start() {
    endLesson();
    world = newWorld();
    setPhase("run");
  }

  function learn() {
    lesson = createLesson(touch, onLesson);
    world = lesson.world;
    setPhase("run");
  }

  function pause() {
    if (phase === "run") setPhase("pause");
  }

  /** P або значок ІІ: на останньому кроці навчання це виконане завдання, інакше – пауза. */
  function pressPause() {
    if (phase === "run" && !lesson?.pausePressed()) pause();
  }

  function resume() {
    if (phase === "pause") setPhase("run");
  }

  /** Кінець гри: сердечка скінчились або людина завершила сама. Навчання результату не має. */
  function finish() {
    if (!world || (phase !== "run" && phase !== "pause")) return;
    if (lesson) {
      reset();
      return;
    }
    setPhase("end", { coins: world.coins, time: world.t, rabbits: world.rabbits, lives: world.lives });
  }

  /** Назад до «Готові бігти?». */
  function reset() {
    endLesson();
    world = null;
    setPhase("start");
  }

  /** Триває інтро: лисичка вже в повітрі, над своїм місцем. */
  function lift() {
    if (phase !== "start") return;
    cancelAnimationFrame(frame);
    air = 1;
    render();
  }

  /** Інтро скінчилося: лисичка приземляється. */
  function land() {
    if (!air) return;
    const from = performance.now();
    const fall = (now: number) => {
      const part = Math.min(1, Math.max(0, (now - from) / LANDING_MS));
      air = 1 - part * part;
      render();
      if (part < 1) frame = requestAnimationFrame(fall);
    };
    frame = requestAnimationFrame(fall);
  }

  /** Стрибок натиснуто: поки тримають, лисичка летить вище. */
  function press() {
    if (phase !== "run" || !world) return;
    held = true;
    jump(world);
  }

  function release() {
    held = false;
  }

  canvas.addEventListener(
    "pointerdown",
    (event) => {
      if (phase !== "run") return;
      event.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const scale = rect.width / W;
      if (isPauseButton((event.clientX - rect.left) / scale, (event.clientY - rect.top) / scale, scale, lesson !== null)) pressPause();
      else press();
    },
    { signal },
  );
  // Довгий дотик – це високий стрибок, а не меню браузера.
  canvas.addEventListener("contextmenu", (event) => event.preventDefault(), { signal });
  window.addEventListener("pointerup", release, { signal });
  window.addEventListener("pointercancel", release, { signal });
  document.addEventListener("visibilitychange", () => document.hidden && pause(), { signal });

  const resized = new ResizeObserver(fit);
  resized.observe(canvas);
  // День чи ніч – за темою сайту; під час бігу її й так читає кожен кадр.
  const themed = new MutationObserver(() => phase !== "run" && render());
  themed.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  fit();

  return {
    get phase() {
      return phase;
    },
    start,
    learn,
    pause,
    pressPause,
    resume,
    finish,
    reset,
    lift,
    land,
    press,
    release,
    /** ↓: швидко вниз. */
    drop: () => {
      if (phase === "run" && world) drop(world);
    },
    destroy: () => {
      cancelAnimationFrame(frame);
      listeners.abort();
      resized.disconnect();
      themed.disconnect();
    },
  };
}
