"use client";

import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from "react";
import closeIcon from "@/assets/icon-close.svg";

/** Одразу після появи вікна натискання не рахуються: людина ще стрибає й могла б випадково натиснути кнопку. */
const GUARD_MS = 400;

/** Темна панель вікна, однакова в обох темах, як корпус гри. */
export const paneClass =
  "game-pane relative flex w-full max-w-110 flex-col items-center gap-3 rounded-field border-2 border-action bg-canvas p-4 text-center text-ink md:p-6";
export const paneTitleClass = "font-display text-heading-sm text-balance text-accent";

export interface GameWindowProps {
  open: boolean;
  title: string;
  /** Підпис хрестика для скрінрідера. */
  closeLabel: string;
  /** Хрестик. */
  onClose: () => void;
  /** Escape або «назад» на Android. */
  onEscape: () => void;
  /** Натискання поза панеллю. Без нього воно нічого не робить. */
  onOutside?: () => void;
  /** Кнопки. Фокус стає на першу; є поле й головний вказівник – миша, то на поле (на дотиковому екрані воно відкрило б клавіатуру). */
  actions: ReactNode;
  children?: ReactNode;
}

/**
 * Вікно гри: «Пауза», «Кінець гри» й кінець навчання. `<dialog>` на `showModal()`: фокус не виходить за вікно, воно поверх повного екрана.
 * Без `useDialog`: те вікно відкриває кнопка й повертає на неї фокус, а це відкриває сама гра, і фокус далі веде вона.
 */
export function GameWindow({ open, title, closeLabel, onClose, onEscape, onOutside, actions, children }: GameWindowProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const openedAt = useRef(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    openedAt.current = performance.now();
    dialog.showModal();
    const field = window.matchMedia("(pointer: fine)").matches ? dialog.querySelector("input") : null;
    (field ?? actionsRef.current?.querySelector<HTMLElement>("button, a"))?.focus({ preventScroll: true });
    return () => dialog.close();
  }, [open]);

  function guard(event: MouseEvent) {
    if (performance.now() - openedAt.current > GUARD_MS) return;
    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClickCapture={guard}
      onClick={(event) => event.target === event.currentTarget && onOutside?.()}
      // Подія є й тоді, коли вікно закрила сама гра: обробник дивиться, чи гра ще в цьому стані.
      onClose={onEscape}
      // open:grid, а не grid: інакше закрите вікно стало б видимим.
      className="game-window fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none place-items-center overflow-y-auto overscroll-contain bg-transparent p-3 open:grid backdrop:bg-scrim/45"
    >
      <div data-theme="dark" className={paneClass}>
        <button
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
          className="absolute top-1 right-1 flex size-11 cursor-pointer items-center justify-center rounded-field text-ink transition-fade hover:bg-ink/10 active:bg-ink/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
            <use href={`${closeIcon.src}#icon`} />
          </svg>
        </button>
        <h2 id={titleId} className={`px-8 ${paneTitleClass}`}>
          {title}
        </h2>
        {children}
        <div ref={actionsRef} className="flex flex-wrap justify-center gap-3">
          {actions}
        </div>
      </div>
    </dialog>
  );
}
