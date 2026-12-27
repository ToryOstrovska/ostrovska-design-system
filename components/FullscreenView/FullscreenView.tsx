"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import closeIcon from "@/assets/icon-close.svg";
import { Button } from "@/components/Button/Button";
import { useText } from "@/i18n/client";
import "./FullscreenView.css";

export interface FullscreenViewProps {
  /** Звичайний вигляд на сторінці. */
  children: ReactNode;
  /** Те, що показати на весь екран: картинка або повзунок, `w-full`. */
  content: ReactNode;
  /** Пропорція вмісту: ширина / висота. */
  ratio: number;
  /** Що саме відкривається: його чує скрінрідер у назві кнопки й вікна. */
  label: string;
  /** Клік по самій картинці теж відкриває. Для повзунка — ні: там клік рухає ручку. */
  openOnClick?: boolean;
}

/**
 * Перегляд на весь екран: під картинкою кнопка «На весь екран», вміст відкривається у `<dialog>`.
 * Закривають хрестик, Escape, «назад» на Android і клік поза вмістом; фокус повертається на кнопку.
 */
export function FullscreenView({ children, content, ratio, label, openOnClick }: FullscreenViewProps) {
  const text = useText("work").fullscreen;
  const { close } = useText("common");
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  /** Натискання почалося поза вмістом: повзунок, який потягли й відпустили за краєм, вікно не закриває. */
  const pressedOutside = useRef(false);

  const isOutside = (target: EventTarget) => !contentRef.current?.contains(target as Node);

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
  }, [open]);

  return (
    <div>
      {openOnClick ? (
        // З клавіатури те саме робить кнопка під картинкою, тож ще одна зупинка Tab не потрібна.
        <div onClick={() => setOpen(true)} className="cursor-zoom-in">
          {children}
        </div>
      ) : (
        children
      )}

      <div ref={openerRef} data-keep-clear="" className="mx-auto mt-3 w-fit">
        <Button variant="secondary" aria-haspopup="dialog" onClick={() => setOpen(true)}>
          <span className="whitespace-nowrap">
            {text.open}
            <span className="sr-only">: {label}</span>
          </span>
        </Button>
      </div>

      {/* Вікно займає весь екран, тож затемнення (`::backdrop`) під ним не видно і `closedby="any"` не спрацював би. */}
      <dialog
        ref={dialogRef}
        aria-label={`${text.open}: ${label}`}
        onPointerDown={(event) => (pressedOutside.current = isOutside(event.target))}
        onClick={(event) => {
          if (pressedOutside.current && isOutside(event.target)) dialogRef.current?.close();
        }}
        onClose={() => {
          setOpen(false);
          openerRef.current?.querySelector("button")?.focus({ preventScroll: true });
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none cursor-zoom-out overflow-hidden bg-scrim p-0"
      >
        {open && (
          <>
            <button
              type="button"
              aria-label={close}
              data-theme="light"
              onClick={() => dialogRef.current?.close()}
              className="absolute top-4 right-4 z-10 flex size-11 cursor-pointer items-center justify-center rounded-control bg-canvas text-ink transition-press hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
                <use href={`${closeIcon.src}#icon`} />
              </svg>
            </button>
            <div
              ref={contentRef}
              className="fullscreen-fit cursor-default overflow-hidden rounded-field"
              data-wide={ratio > 1 || undefined}
              style={{ "--ratio": ratio } as CSSProperties}
            >
              {content}
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
