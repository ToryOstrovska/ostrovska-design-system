"use client";

import Link from "next/link";
import { useEffect, useEffectEvent, useId, useRef, type MouseEvent } from "react";
import iconArrow from "@/assets/icon-arrow-right.svg";
import photoCorner from "@/assets/photo-corner.svg";
import "@/components/Button/Arrow.css";
import { DeviceMockup, type DeviceScreen } from "@/components/DeviceFrame/DeviceFrame";
import { Icon } from "@/components/SocialLinks/SocialLinks";
import { uiText } from "@/lib/ui-text";
import { CarouselControls } from "./CarouselPaws";
import { pageContainer, pageGutters } from "./layout";
import { useCarousel } from "./useCarousel";
import { useMouseDrag } from "./useMouseDrag";
import "./WorkSpreads.css";

export interface WorkSpread {
  title: string;
  href: string;
  summary: string;
  tags: string[];
  /** Рядок від руки під описом: «фонд обрав мою концепцію з 17». */
  note?: string;
  /** «UX/UI-дизайнерка · 2026». */
  meta: string;
  /** Та сама обкладинка, що в шапці кейсу. */
  cover: { desktop: DeviceScreen; phone?: DeviceScreen };
  /** Клас підкладки: `bg-tint-blue`. */
  tint: string;
}

/** Підпис лапки: положення прокрутки = розворот. */
const spreadLabel = (first: number) => uiText.work.showCase(first + 1);

const ring = "size-3 shrink-0 rounded-control border-2 border-ink-muted/50 bg-canvas";

/** Чотири кутики, у які вставлене фото. Декор. */
function PhotoCorners() {
  return ["-top-1 -left-1", "-top-1 -right-1 rotate-90", "-right-1 -bottom-1 rotate-180", "-bottom-1 -left-1 -rotate-90"].map(
    (place) => (
      <svg key={place} viewBox="0 0 44 44" aria-hidden="true" className={`photo-corner absolute size-8 text-ink-muted/60 lg:size-11 ${place}`}>
        <use href={`${photoCorner.src}#icon`} />
      </svg>
    ),
  );
}

/** Текст над посиланням-накладкою: його можна виділити мишкою. */
const selectable = "relative z-20";

/**
 * Розворот: до `md` — картка з кільцями вгорі, з `md` — дві сторінки з корінцем. Посилання одне, на назві; `::after` — на весь розворот.
 * Текст лежить над ним, щоб виділявся, а простий клік по тексту передаємо посиланню.
 */
function Spread({ spread, index }: { spread: WorkSpread; index: number }) {
  const { title, href, summary, tags, note, meta, cover, tint } = spread;
  const linkRef = useRef<HTMLAnchorElement>(null);
  /** На початку натискання щось було виділено: такий клік лише знімає виділення. */
  const hadSelection = useRef(false);

  function onClick(event: MouseEvent) {
    if (!(event.target as Element).closest("[data-selectable]")) return;
    if (hadSelection.current || !document.getSelection()?.isCollapsed) return;
    const { ctrlKey, metaKey, shiftKey } = event;
    linkRef.current?.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey, metaKey, shiftKey }));
  }

  return (
    <article
      onPointerDown={() => (hadSelection.current = document.getSelection()?.isCollapsed === false)}
      onClick={onClick}
      className="group isolate relative flex h-full flex-col rounded-field border border-line bg-surface md:grid md:grid-cols-2"
    >
      {/* Кільця: на телефоні вгорі, з `md` — на корінці. */}
      <div aria-hidden="true" className="flex justify-around px-4 pt-2 md:hidden">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className={ring} />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 hidden w-3 -translate-x-1/2 flex-col items-center justify-around bg-linear-to-r from-transparent from-40% via-line via-40% to-transparent to-60% md:flex"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className={ring} />
        ))}
      </div>

      <div className="p-4 md:self-center md:p-6 lg:py-10">
        <div className="relative bg-surface p-2 shadow-sm md:p-3">
          <div className={`flex aspect-4/3 items-center justify-center overflow-hidden ${tint}`}>
            <div className="w-5/6">
              <DeviceMockup
                {...cover}
                preload={index === 0}
                sizes={{
                  desktop: "(min-width: 1440px) 380px, (min-width: 768px) 32vw, 65vw",
                  phone: "(min-width: 1440px) 100px, (min-width: 768px) 9vw, 23vw",
                }}
              />
            </div>
          </div>
          <PhotoCorners />
        </div>
      </div>

      <div className="flex flex-1 flex-col items-start gap-3 px-4 pb-6 md:px-8 md:py-8 lg:gap-4 lg:px-12 lg:py-10">
        <p aria-hidden="true" className="font-hand text-display font-bold text-accent">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h2 className="text-lead font-bold text-balance wrap-break-word lg:text-heading">
          <Link
            ref={linkRef}
            href={href}
            className="group-hover:underline after:absolute after:inset-0 after:z-10 after:rounded-field focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-accent"
          >
            {title}
          </Link>
        </h2>
        {tags.length > 0 && (
          <ul role="list" aria-label={uiText.work.tagsLabel} data-selectable className={`${selectable} flex cursor-pointer flex-wrap gap-2`}>
            {tags.map((tag) => (
              <li key={tag} className="rounded-control border border-line px-3 py-1 text-caption font-medium">
                {tag}
              </li>
            ))}
          </ul>
        )}
        <p data-selectable className={`${selectable} cursor-text text-body text-pretty text-ink-muted`}>
          {summary}
        </p>
        {note && (
          <p data-selectable className={`${selectable} cursor-text font-hand text-hand text-balance text-accent`}>
            <span aria-hidden="true">↳ </span>
            {note}
          </p>
        )}
        <p data-selectable className={`${selectable} mt-auto cursor-text pt-2 text-small font-medium`}>
          {meta}
        </p>
        {/* Підказка для ока: скрінрідер уже чує посилання з назвою. */}
        <p aria-hidden="true" className="flex items-center gap-2 text-button text-accent">
          {uiText.common.readCase}
          <Icon src={iconArrow.src} size={20} className="arrow-nudge" />
        </p>
      </div>
    </article>
  );
}

/**
 * «Мої роботи» (Figma 511:160617, 486:155687): плашка із заголовком і лічильником, під нею — розвороти скетчбука.
 * Нативна прокрутка зі scroll-snap: свайп, трекпад, стрілки ← →, кнопки зі стрілками, лапки й перетягування мишкою. Опис — docs/work.md, «Список робіт».
 */
export function WorkSpreads({ spreads }: { spreads: WorkSpread[] }) {
  const listId = useId();
  const { listRef, stops, active, goTo } = useCarousel<HTMLUListElement>(spreads.length, spreadLabel);
  const drag = useMouseDrag(listRef, stops, active, goTo);

  // Стрілки працюють одразу, без кліку по стрічці: іншої горизонтальної прокрутки на сторінці немає.
  const onArrow = useEffectEvent((event: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (document.querySelector("dialog:modal")) return;
    event.preventDefault();
    goTo(active + step);
  });
  useEffect(() => {
    const listener = (event: KeyboardEvent) => onArrow(event);
    document.addEventListener("keydown", listener);
    return () => document.removeEventListener("keydown", listener);
  }, []);

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <div className={pageGutters}>
        <header className={`${pageContainer} flex items-center justify-between gap-4 rounded-field border border-line bg-surface px-4 py-2 md:px-6`}>
          <h1 className="font-hand text-display font-bold">{uiText.work.title}</h1>
          {spreads.length > 0 && (
            <p role="status" className="work-needs-js shrink-0 font-display text-lead">
              <span className="sr-only">{uiText.work.counterPrefix}</span>
              {uiText.work.counter(active + 1, spreads.length)}
            </p>
          )}
        </header>
      </div>

      {spreads.length === 0 ? (
        <div className={pageGutters}>
          <p className={`${pageContainer} text-lead`}>{uiText.work.empty}</p>
        </div>
      ) : (
        <ul
          id={listId}
          ref={listRef}
          role="list"
          aria-label={uiText.work.listLabel}
          {...drag}
          className="work-track relative flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scrollbar-none md:gap-8"
        >
          {spreads.map((spread, index) => (
            <li key={spread.href} className="work-spread shrink-0">
              <Spread spread={spread} index={index} />
            </li>
          ))}
        </ul>
      )}

      {spreads.length > 1 && (
        <CarouselControls
          listId={listId}
          stops={stops}
          active={active}
          goTo={goTo}
          prevLabel={uiText.work.previousCase}
          nextLabel={uiText.common.nextCase}
          groupLabel={uiText.work.controlsLabel}
          large
          className="work-needs-js"
        />
      )}
    </div>
  );
}
