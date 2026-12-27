"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import closeIcon from "@/assets/icon-close.svg";
import listIcon from "@/assets/icon-list.svg";
import { FloatingSlot } from "@/components/BackToTop/FloatingSlot";
import { floatingButtonClass, TopLink } from "@/components/BackToTop/TopLink";
import { useText } from "@/i18n/client";
import { TocLinks, TocTopLink, useActiveSection, type CaseTocProps } from "./CaseToc";
import "./CaseTocButton.css";

/** Усе нижче екрана теж «перетинає»: тоді стрибок з початку одразу в кінець сторінки не губиться. */
const BELOW = "1000000px";
/** Висота шапки з `md`, px: що сховалося під нею, того вже не видно. */
const HEADER = 80;

/**
 * Де зараз читач: `start` — зміст ще видно, `toc` — рядок змісту зник, `end` — розділи скінчилися.
 * З `lg` зміст липкий, тож там одразу `start` → `end`, коли колонка поїхала вгору.
 */
function useTocPlace(slotRef: React.RefObject<HTMLDivElement | null>) {
  const [tocGone, setTocGone] = useState(false);
  const [ended, setEnded] = useState(false);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    // Зміст — у сусідньому <main>. Не document: попередні сторінки Next тримає в розмітці схованими.
    const page = slotRef.current?.previousElementSibling;
    const query = window.matchMedia("(width >= 64rem)");
    let observers: IntersectionObserver[] = [];

    const watch = () => {
      observers.forEach((observer) => observer.disconnect());
      setWide(query.matches);
      const toc = page?.querySelector(query.matches ? "[data-toc='column']" : "[data-toc='row']");
      const end = page?.querySelector("[data-toc-end]");
      const tocObserver = new IntersectionObserver(([entry]) => setTocGone(!entry.isIntersecting), {
        rootMargin: `-${HEADER}px 0px ${BELOW} 0px`,
      });
      const endObserver = new IntersectionObserver(([entry]) => setEnded(!entry.isIntersecting), {
        rootMargin: `-50% 0px ${BELOW} 0px`,
      });
      if (toc) tocObserver.observe(toc);
      if (end) endObserver.observe(end);
      observers = [tocObserver, endObserver];
    };

    watch();
    query.addEventListener("change", watch);
    return () => {
      query.removeEventListener("change", watch);
      observers.forEach((observer) => observer.disconnect());
    };
  }, [slotRef]);

  if (!tocGone) return "start";
  return wide || ended ? "end" : "toc";
}

/** Чи це клік по затемненню там, де браузер ще не знає closedby (Safari). */
function isBackdropClick(event: MouseEvent<HTMLDialogElement>) {
  const dialog = event.currentTarget;
  if ("closedBy" in HTMLDialogElement.prototype || event.target !== dialog) return false;
  return event.clientY < dialog.getBoundingClientRect().top;
}

/**
 * Плаваюча кнопка кейсу. До `lg`: рядок змісту зник — «Зміст» (відкриває панель знизу), розділи скінчилися — «Нагору».
 * З `lg` зміст липкий, тому кругла «↑» зʼявляється, лише коли його вже немає. Стоїть одразу після `<main>` кейсу.
 */
export function CaseTocButton({ items }: CaseTocProps) {
  const text = useText("work").toc;
  const common = useText("common");
  const slotRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const place = useTocPlace(slotRef);
  const active = useActiveSection(items);

  const close = () => dialogRef.current?.close();

  function open() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    // Фокус одразу на розділі, який читають: довгий зміст ще й прогортається до нього.
    dialog.querySelector<HTMLElement>("[aria-current]")?.focus();
  }

  // Екран став широким або людина пішла зі сторінки («назад»): відкрита панель блокувала б прокрутку.
  useEffect(() => {
    const dialog = dialogRef.current;
    const wide = window.matchMedia("(width >= 64rem)");
    const onChange = () => {
      if (wide.matches) dialog?.close();
    };
    wide.addEventListener("change", onChange);
    return () => {
      wide.removeEventListener("change", onChange);
      dialog?.close();
    };
  }, []);

  return (
    <>
      <FloatingSlot ref={slotRef} visible={place !== "start"}>
        {place === "end" ? (
          <TopLink labelled />
        ) : (
          <button type="button" aria-haspopup="dialog" onClick={open} className={`${floatingButtonClass} px-6 lg:hidden`}>
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
              <use href={`${listIcon.src}#icon`} />
            </svg>
            {text.open}
          </button>
        )}
      </FloatingSlot>

      <dialog
        ref={dialogRef}
        aria-label={text.label}
        closedby="any"
        onClick={(event) => {
          if (isBackdropClick(event)) close();
        }}
        // open:flex, а не flex: інакше закрита панель стала б видимою.
        className="toc-sheet fixed inset-x-0 top-auto bottom-0 mx-auto w-full max-w-form flex-col overflow-y-auto overscroll-contain rounded-t-card border-t border-line bg-canvas text-ink open:flex backdrop:bg-scrim/45 theme-dark:backdrop:bg-scrim/60"
      >
        <div className="sticky top-0 flex shrink-0 items-center justify-between gap-4 bg-canvas pt-3 pr-4 pl-6">
          <p aria-hidden="true" className="font-hand text-heading font-bold">
            {text.heading}
          </p>
          <button
            type="button"
            aria-label={common.close}
            onClick={close}
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-field border-2 border-ink transition-fade hover:bg-ink/5 active:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
              <use href={`${closeIcon.src}#icon`} />
            </svg>
          </button>
        </div>
        {/* Вибір: спершу закриваємо, далі браузер сам переходить за якорем і ставить фокус у розділ. */}
        <div className="px-6 pt-2 pb-6">
          <TocTopLink onSelect={close} />
          <TocLinks items={items} active={active} onSelect={close} />
        </div>
      </dialog>
    </>
  );
}
