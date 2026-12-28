import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";

/**
 * Спільна логіка вікна `<dialog>` на `showModal()`: FullscreenView і «Відгуки» (ReviewDialog).
 * Закривають `close`, Escape, «назад» на Android і натискання поза вмістом; фокус повертається на кнопку, прокрутка сторінки не змінюється.
 * Прокрутку під вікном блокує `html:has(dialog:modal)` у globals.css.
 *
 * `dialogRef` і `dialogProps` — на `<dialog>`; `contentRef` — на вміст (решта вікна й затемнення — «поза»);
 * `openerRef` — на обгортку кнопки, яка відкриває.
 */
export function useDialog() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLDivElement>(null);
  /** Натискання почалося поза вмістом: повзунок чи виділення тексту, які відпустили за краєм, вікно не закривають. */
  const pressedOutside = useRef(false);

  const isOutside = (target: EventTarget) => !contentRef.current?.contains(target as Node);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    dialog.showModal();
    // Людина пішла зі сторінки («назад»): Next її ховає, а не видаляє, і відкрите вікно блокувало б прокрутку.
    return () => dialog.close();
  }, [open]);

  return {
    open,
    show: () => setOpen(true),
    close: () => dialogRef.current?.close(),
    dialogRef,
    contentRef,
    openerRef,
    dialogProps: {
      onPointerDown: (event: PointerEvent<HTMLDialogElement>) => {
        pressedOutside.current = isOutside(event.target);
      },
      onClick: (event: MouseEvent<HTMLDialogElement>) => {
        if (pressedOutside.current && isOutside(event.target)) dialogRef.current?.close();
      },
      onClose: () => {
        setOpen(false);
        openerRef.current?.querySelector("button")?.focus({ preventScroll: true });
      },
    },
  };
}
