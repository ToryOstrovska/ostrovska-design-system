"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, type KeyboardEvent } from "react";
import chevronLeft from "@/assets/icon-chevron-left.svg";
import chevronRight from "@/assets/icon-chevron-right.svg";
import { useText } from "@/i18n/client";
import { CarouselIcon } from "./CarouselPaws";

export interface GalleryPhoto {
  src: StaticImageData;
  alt: string;
}

export interface GalleryViewerProps {
  photos: GalleryPhoto[];
  /** Скільки фото всього, якщо показуємо ще не всі (закриті у стосику не відкриваємо). */
  total?: number;
  /** Номер фото, яке показано, або `null`, коли перегляд закритий. */
  index: number | null;
  onIndexChange: (index: number) => void;
  /** Перегляд закрито (Escape, «Закрити»): сторінка повертає фокус на фото. */
  onClose: (lastIndex: number) => void;
}

/**
 * Перегляд фото на весь екран: `<dialog>` через `showModal()`, фото повністю (`object-contain`) на темному тлі,
 * підпис — alt фото, стрілки «назад» / «далі» й клавіші ←/→. Escape і кнопка «Закрити» закривають.
 * Решту сторінки браузер робить недоступною (inert), прокрутку блокує `html:has(dialog:modal)` у globals.css.
 *
 * Тло `scrim` однакове в обох темах, тож кнопки й підпис — у світлих острівцях (`data-theme="light"`), як поляроїд у hero.
 * Контур фокусу на темному тлі — `canvas` світлого острівця, бо `accent` на `scrim` не дає контрасту 3:1.
 */
export function GalleryViewer({ photos, total = photos.length, index, onIndexChange, onClose }: GalleryViewerProps) {
  const text = useText("about").outside;
  const { close } = useText("common");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastIndex = useRef(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null) {
      lastIndex.current = index;
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [index]);

  const photo = index === null ? null : photos[index];
  const atStart = index === 0;
  const atEnd = index === photos.length - 1;

  const go = (next: number) => {
    if (next >= 0 && next < photos.length) onIndexChange(next);
  };

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (index === null) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1);
    }
  }

  const buttonClass =
    "flex min-h-11 items-center justify-center rounded-control border-2 bg-canvas text-ink transition-press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas";
  const arrowClass = (disabled: boolean) =>
    `${buttonClass} size-11 shrink-0 ${
      disabled ? "cursor-not-allowed border-dashed border-ink-muted text-ink-muted" : "cursor-pointer border-ink-muted hover:border-ink"
    }`;

  return (
    <dialog
      ref={dialogRef}
      aria-label={text.viewerLabel}
      onClose={() => onClose(lastIndex.current)}
      onKeyDown={onKeyDown}
      // open:flex, а не flex: інакше закритий діалог став би видимим.
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col bg-scrim p-0 text-ink open:flex"
    >
      <div data-theme="light" className="flex shrink-0 justify-end p-4 md:px-8">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className={`${buttonClass} cursor-pointer border-ink-muted px-6 text-button hover:border-ink`}
        >
          {close}
        </button>
      </div>

      <div className="relative min-h-0 flex-1 px-4 md:px-8">
        {photo && (
          <Image
            // key: нове фото — новий елемент, без показу попереднього під час завантаження.
            key={photo.alt}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="100vw"
            // Фото відкрили свідомо: lazy давав порожній екран, поки браузер вирішував, що воно «поруч».
            loading="eager"
            className="object-contain"
          />
        )}
      </div>

      <div data-theme="light" className="flex shrink-0 items-center justify-center gap-4 p-4 md:px-8">
        <button
          type="button"
          aria-label={text.previous}
          aria-disabled={atStart || undefined}
          onClick={() => !atStart && index !== null && go(index - 1)}
          className={arrowClass(atStart)}
        >
          <CarouselIcon href={chevronLeft.src} />
        </button>
        {/* Підпис — той самий alt, що в фото: скрінрідер його вже чує, тож тут aria-hidden. */}
        <p aria-hidden="true" className="min-w-0 flex-1 rounded-card bg-surface px-4 py-2 text-center text-body text-ink md:flex-none">
          {photo?.alt}
        </p>
        <button
          type="button"
          aria-label={text.next}
          aria-disabled={atEnd || undefined}
          onClick={() => !atEnd && index !== null && go(index + 1)}
          className={arrowClass(atEnd)}
        >
          <CarouselIcon href={chevronRight.src} />
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {index !== null && text.position(index + 1, total)}
      </p>
    </dialog>
  );
}
