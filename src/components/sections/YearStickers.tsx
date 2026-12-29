"use client";

import { useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import "./YearStickers.css";

export interface YearStep {
  /** Рік на стікері й над описом: «До 2022». */
  label: string;
  /** Підпис від руки на стікері: «підтримка». */
  note: string;
  title: string;
  text: ReactNode;
}

export interface YearStickersProps {
  steps: YearStep[];
  /** Назва набору вкладок для скрінрідера. */
  label: string;
  /** Який рік відкрито спершу. За замовчуванням – останній. */
  defaultIndex?: number;
}

/** Скільки px провести пальцем убік, щоб змінився рік: як на сцені /work. */
const SWIPE = 48;

/** Нахил невибраних стікерів, як у макеті. Вибраний стоїть рівно. */
const tilts = ["-rotate-4", "rotate-3", "-rotate-3"];

/**
 * Стікери з роками й опис вибраного року – вкладки за WAI-ARIA: клік, ← →, Home, End, опис міняється одразу.
 * На сенсорному екрані рік міняє ще й свайп по опису: вліво – наступний, вправо – попередній, на краях нічого.
 * Вибраний – помаранчевий, більший, зі стрілкою до опису. Стікери світлі й у темній темі, як поляроїд.
 * Без JavaScript і для друку стікери сховано, а описи всіх років стоять один під одним (YearStickers.css).
 */
export function YearStickers({ steps, label, defaultIndex = steps.length - 1 }: YearStickersProps) {
  const id = useId();
  const [active, setActive] = useState(defaultIndex);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  /** Де палець торкнувся опису; `null` – не ведемо або цей рух уже змінив рік. */
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  // `touch-pan-y` лишає браузеру вертикальне гортання сторінки: воно скасовує рух (`pointercancel`).
  function onPointerDown(event: PointerEvent) {
    // Другий палець – це масштаб, а не свайп. Мишею опис виділяють, тож вона рік не міняє.
    swipeStart.current = event.isPrimary && event.pointerType === "touch" ? { x: event.clientX, y: event.clientY } : null;
  }

  function onPointerMove(event: PointerEvent) {
    const start = swipeStart.current;
    if (!start || !event.isPrimary) return;
    const x = event.clientX - start.x;
    if (Math.abs(x) < SWIPE || Math.abs(x) < Math.abs(event.clientY - start.y)) return;
    swipeStart.current = null;
    const next = active + (x < 0 ? 1 : -1);
    if (steps[next]) setActive(next);
  }

  const endSwipe = () => {
    swipeStart.current = null;
  };

  function onKeyDown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: steps.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    if (!steps[next]) return;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="flex max-w-240 flex-col gap-6 md:gap-8">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="year-stickers flex h-20 items-center gap-2 md:h-32 md:justify-around lg:h-36"
      >
        {steps.map((step, index) => {
          const selected = index === active;
          return (
            <button
              key={step.label}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-controls={`${id}-panel-${index}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={[
                "group relative min-w-0 cursor-pointer rounded-card transition-press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:flex-none",
                selected ? "h-full flex-6 md:w-60 lg:w-68" : `h-16 flex-5 md:h-26 md:w-50 lg:h-28 lg:w-56 ${tilts[index % tilts.length]}`,
              ].join(" ")}
            >
              <span
                data-theme="light"
                className={[
                  "flex size-full flex-col items-center justify-center rounded-card border-4 border-surface whitespace-nowrap transition-fade md:border-8",
                  selected ? "bg-decor-star-2 text-ink shadow-md" : "bg-decor-stone-soft text-ink-muted shadow-sm group-hover:text-ink",
                ].join(" ")}
              >
                <span className={`font-display ${selected ? "text-body md:text-heading lg:text-title-sm" : "text-small md:text-lead lg:text-heading-sm"}`}>
                  {step.label}
                </span>
                <span className={`font-hand font-bold ${selected ? "text-lead md:text-heading" : "text-body md:text-hand"}`}>
                  {step.note}
                </span>
              </span>
              {selected && (
                <svg
                  viewBox="0 0 32 20"
                  aria-hidden="true"
                  className="absolute top-full left-1/2 mt-2 h-3 w-5 -translate-x-1/2 fill-current text-decor-star-2 md:h-5 md:w-8"
                >
                  <path d="M0 0h32L16 20z" />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endSwipe}
        onPointerCancel={endSwipe}
        className="flex touch-pan-y touch-pinch-zoom flex-col gap-4"
      >
        {steps.map((step, index) => (
          <div
            key={step.label}
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            tabIndex={0}
            data-inactive={index !== active || undefined}
            className="year-panel flex flex-col gap-3 rounded-card border border-line bg-surface p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:p-8"
          >
            <p className="text-small font-semibold text-ink">{step.label}</p>
            <h3 className="text-lead font-semibold text-balance text-ink">{step.title}</h3>
            <p className="text-body text-pretty text-ink-muted">{step.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
