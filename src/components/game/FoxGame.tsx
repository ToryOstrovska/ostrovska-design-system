"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import closeIcon from "@/assets/icon-close.svg";
import fullscreenIcon from "@/assets/icon-fullscreen.svg";
import { Button } from "@/components/Button/Button";
import { useText } from "@/i18n/client";
import { createGame, type Game, type GamePhase, type GameResult } from "./engine";
import "./FoxGame.css";
import { GameIntro } from "./GameIntro";
import { paneClass, paneTitleClass } from "./GameWindow";
import { EndWindow, LearnedWindow, PauseWindow } from "./GameWindows";
import type { LessonView } from "./lesson";
import { LessonHint } from "./LessonHint";
import { FULLSCREEN_EVENTS, fullscreenElement, useFullscreen } from "./useFullscreen";
import type { Leaderboard } from "./useLeaderboard";

const JUMP_KEYS = ["Space", "ArrowUp", "KeyW"];
const isPress = (code: string) => code === "Space" || code === "Enter";

export interface FoxGameProps {
  /** Старт забігу й запис результату. Гра на них не чекає. */
  leaderboard: Leaderboard;
  /** «Рейтинг» у вікні «Кінець гри»: гра вже вийшла з повного екрана. */
  onBoard: () => void;
  intro?: boolean;
}

/** Чи видно на екрані хоча б половину гри: лише тоді пробіл починає забіг, а не гортає сторінку. */
function isMostlyVisible(element: Element) {
  const { top, bottom, height } = element.getBoundingClientRect();
  return Math.min(bottom, window.innerHeight) - Math.max(top, 0) >= height / 2;
}

/** Чи видно хоч край гри: людину, що читає рейтинг чи правила, поворот телефона до гри не повертає. */
function isOnScreen(element: Element) {
  const { top, bottom } = element.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
}

/**
 * Гра «Лисичка-бігунка»: корпус, полотно й вікна. Саму гру веде рушій (engine.ts), тут – клавіатура, повний екран,
 * поворот телефона й фокус. Гра завжди йде на весь екран; вихід з нього – пауза.
 * `intro` – 6 секунд перед грою (GameIntro.tsx) при кожному відкритті сторінки; `false` – лише для Storybook.
 * «Пройти навчання» – та сама гра крок за кроком (lesson.ts): без забігу, рейтингу й «Кінця гри».
 * Людина пішла зі сторінки – рушій знищено, а після повернення знову «Готові бігти?».
 */
export function FoxGame({ leaderboard, onBoard, intro = true }: FoxGameProps) {
  const text = useText("play");
  const titleId = useId();
  const screenRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const startRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Game | null>(null);
  const previousPhase = useRef<GamePhase>("start");
  const introOn = useRef(false);
  const [view, setView] = useState<{ phase: GamePhase; result: GameResult | null }>({ phase: "start", result: null });
  const [lesson, setLesson] = useState<LessonView | null>(null);
  const { full, enter, leave } = useFullscreen(screenRef);
  const { startRun } = leaderboard;

  /** На низькому екрані (телефон горизонтально) «Готові бігти?» нижче краю: показуємо все вікно, разом із контуром фокусу. */
  const showPane = useCallback(() => startRef.current?.querySelector(".game-pane")?.scrollIntoView({ block: "nearest" }), []);

  // Інтро починається раніше, ніж зʼявляється рушій: тоді лисичку підніме ефект нижче.
  const onIntroStart = useCallback(() => {
    const game = gameRef.current;
    if (game && game.phase !== "start") return false;
    introOn.current = true;
    game?.lift();
    return true;
  }, []);

  const onIntroEnd = useCallback(() => {
    introOn.current = false;
    gameRef.current?.land();
    startRef.current?.querySelector("button")?.focus({ preventScroll: true });
    showPane();
  }, [showPane]);

  const run = useCallback(() => {
    gameRef.current?.start();
    startRun();
    enter();
  }, [enter, startRun]);

  /** Навчання: не забіг, тож сервер про нього не знає. */
  const learn = useCallback(() => {
    gameRef.current?.learn();
    enter();
  }, [enter]);

  const resume = useCallback(() => {
    if (gameRef.current?.phase !== "pause") return;
    gameRef.current.resume();
    enter();
  }, [enter]);

  const exit = useCallback(() => {
    gameRef.current?.pause();
    leave();
  }, [leave]);

  const quit = () => gameRef.current?.finish();

  function backToStart() {
    const game = gameRef.current;
    if (game?.phase === "end" || game?.phase === "learned") game.reset();
  }

  /** До списку під грою. Спершу звичайна сторінка: поки гра на весь екран, решта `inert` і не прокручується. */
  async function toBoard() {
    let left: Promise<void> | undefined;
    flushSync(() => {
      left = leave();
      backToStart();
    });
    await left;
    onBoard();
  }

  useEffect(() => {
    const screen = screenRef.current!;
    const coarse = window.matchMedia("(pointer: coarse)");
    const landscape = window.matchMedia("(orientation: landscape)");
    const game = createGame(canvasRef.current!, {
      texts: text,
      touch: coarse.matches,
      onPhase: (phase, result = undefined) => setView({ phase, result: result ?? null }),
      onLesson: setLesson,
    });
    gameRef.current = game;
    if (introOn.current) game.lift();
    const listeners = new AbortController();
    const { signal } = listeners;
    /** Клавішу тримали, коли зʼявилося вікно «Кінець гри» чи кінця навчання: її відпускання не має натиснути кнопку. */
    let swallowed: string | null = null;

    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const { code, repeat } = event;
      const target = event.target as Element;
      if (game.phase === "end" || game.phase === "learned") {
        // Те саме з літерою W: інакше вона лишилась би в полі ніка.
        if (repeat && (isPress(code) || JUMP_KEYS.includes(code))) {
          event.preventDefault();
          swallowed = code;
        }
        return;
      }
      if (isPress(code) && target.closest("a, button")) return;
      const jumps = JUMP_KEYS.includes(code);

      if (game.phase === "start") {
        if (code === "Escape" && screen.hasAttribute("data-full")) leave();
        const inside = screen.contains(target);
        if (!(jumps && inside) && !(code === "Space" && target === document.body && isMostlyVisible(screen))) return;
        event.preventDefault();
        if (!repeat) run();
      } else if (game.phase === "pause") {
        // Escape тут обробляє саме вікно.
        if (!jumps && code !== "KeyP") return;
        event.preventDefault();
        if (!repeat) resume();
      } else if (jumps) {
        event.preventDefault();
        if (!repeat) game.press();
      } else if (code === "ArrowDown") {
        event.preventDefault();
        game.drop();
      } else if (code === "KeyP" && !repeat) game.pressPause();
      else if (code === "Escape") {
        // Без preventDefault той самий Escape одразу закрив би вікно паузи.
        event.preventDefault();
        exit();
      }
    }

    function onKeyUp(event: KeyboardEvent) {
      if (event.code === swallowed) {
        event.preventDefault();
        swallowed = null;
      }
      if (JUMP_KEYS.includes(event.code)) game.release();
    }

    /**
     * Повернули телефон чи планшет: вертикально – пауза, горизонтально – біг триває, якщо вже йшов. Сама гра не починається
     * і пауза не знімається: це робить людина. Вікно ноутбука це не стосується.
     */
    function onTurn() {
      if (!coarse.matches || introOn.current) return;
      if (!landscape.matches) exit();
      else if (game.phase === "run") enter();
      else if (game.phase === "start" && isOnScreen(screen)) showPane();
    }

    window.addEventListener("keydown", onKeyDown, { signal });
    window.addEventListener("keyup", onKeyUp, { signal });
    landscape.addEventListener("change", onTurn, { signal });
    for (const name of FULLSCREEN_EVENTS) document.addEventListener(name, () => !fullscreenElement() && exit(), { signal });

    return () => {
      listeners.abort();
      game.destroy();
      gameRef.current = null;
      introOn.current = false;
      previousPhase.current = "start";
      setView({ phase: "start", result: null });
      setLesson(null);
    };
  }, [text, run, resume, exit, enter, leave, showPane]);

  // Фокус веде гра: під час бігу – на полотні, після «Кінця гри» – на «Бігти!». На щойно відкритій сторінці його не чіпаємо.
  useEffect(() => {
    const previous = previousPhase.current;
    previousPhase.current = view.phase;
    if (view.phase === "run") canvasRef.current?.focus({ preventScroll: true });
    else if (view.phase === "start" && previous !== "start") startRef.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [view.phase]);

  return (
    <div className="rounded-card border border-line bg-scrim p-2 md:p-4">
      {intro && <GameIntro onStart={onIntroStart} onEnd={onIntroEnd} />}
      <div className="game-frame relative">
        <div ref={screenRef} data-full={full || undefined} className="game-screen absolute inset-0 rounded-field bg-scrim">
          <div className="game-stage relative size-full overflow-hidden rounded-field">
            <canvas
              ref={canvasRef}
              role="application"
              aria-label={text.canvas}
              tabIndex={view.phase === "run" ? 0 : -1}
              className="game-canvas absolute inset-0 size-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            />

            {view.phase === "start" && (
              <div ref={startRef} role="group" aria-labelledby={titleId} className="absolute inset-0 grid place-items-center overflow-y-auto bg-scrim/45 p-3">
                <div data-theme="dark" className={paneClass}>
                  <h2 id={titleId} className={paneTitleClass}>
                    {text.ready}
                  </h2>
                  <p className="game-turn items-center gap-3 text-left text-small text-ink-muted">
                    <span aria-hidden="true" className="game-turn-phone shrink-0" />
                    <span className="game-turn-text">{text.turnPhone}</span>
                    <span className="game-turn-text-tablet">{text.turnTablet}</span>
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Button size="lg" aria-label={text.runLabel} onClick={run}>
                      {text.run}
                      <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
                        <use href={`${fullscreenIcon.src}#icon`} />
                      </svg>
                    </Button>
                    <Button variant="secondary" size="lg" onClick={learn}>
                      {text.learn}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            <LessonHint view={lesson} />

            <div data-theme="dark" data-lesson={lesson ? "" : undefined} className="game-corner absolute right-2 bottom-2 flex gap-2">
              {lesson && (
                <Button variant="secondary" className="game-skip" onClick={() => gameRef.current?.reset()}>
                  {text.tSkip}
                </Button>
              )}
              {full && (
                <button
                  type="button"
                  aria-label={text.exitFull}
                  onClick={exit}
                  className="flex size-11 cursor-pointer items-center justify-center rounded-field bg-canvas/75 text-ink transition-press hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
                    <use href={`${closeIcon.src}#icon`} />
                  </svg>
                </button>
              )}
            </div>
          </div>

          <PauseWindow open={view.phase === "pause"} onResume={resume} onQuit={quit} />
          <LearnedWindow open={view.phase === "learned"} onRun={run} onAgain={learn} onClose={backToStart} />
          <EndWindow result={view.result} leaderboard={leaderboard} onAgain={run} onBoard={toBoard} onClose={backToStart} />
        </div>
      </div>
    </div>
  );
}
