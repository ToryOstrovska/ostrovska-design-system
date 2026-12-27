"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import chevronLeft from "@/assets/icon-chevron-left.svg";
import chevronRight from "@/assets/icon-chevron-right.svg";
import { FullscreenView } from "@/components/FullscreenView/FullscreenView";
import { useText } from "@/i18n/client";
import "./BeforeAfter.css";

export interface BeforeAfterProps {
  /** Дві картинки однакового розміру. */
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  /** Мітки на картинках. */
  beforeLabel?: string;
  afterLabel?: string;
  /** Розмір картинок: задає пропорцію блока. */
  width: number;
  height: number;
  /** `sizes` для `next/image`. */
  sizes: string;
}

interface ComparisonProps extends BeforeAfterProps {
  value: number;
  onChange: (value: number) => void;
}

/** Повернута картинка на телефоні ширша за сам екран, тож беремо більшу сторону. */
const fullscreenSizes = "max(100vw, 100vh)";

/** Мітки без власного тексту — «Було» й «Стало» мовою сторінки. */
const labels = (text: { before: string; after: string }, before = text.before, after = text.after) => ({ beforeLabel: before, afterLabel: after });

const clamp = (value: number) => Math.min(100, Math.max(0, Math.round(value)));

const label = "absolute bottom-3 rounded-control bg-ink px-3 py-1 text-small font-semibold text-canvas";

/**
 * Дві картинки одна над одною. Клавіатура і скрінрідер працюють зі справжнім `<input type="range">` (він прозорий),
 * миша й палець — з усією картинкою: сам `range` стрибав би від дотику, коли людина просто гортає сторінку.
 */
function Comparison({
  before,
  after,
  beforeLabel: beforeLabelProp,
  afterLabel: afterLabelProp,
  width,
  height,
  sizes,
  value,
  onChange,
}: ComparisonProps) {
  const text = useText("work").beforeAfter;
  const { beforeLabel, afterLabel } = labels(text, beforeLabelProp, afterLabelProp);
  const boxRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  /** На весь екран на телефоні картинку повернуто на 90°: її ліво — це верх екрана. */
  const isTurned = () => {
    const full = boxRef.current?.closest(".fullscreen-fit");
    return Boolean(full) && getComputedStyle(full!).rotate !== "none";
  };

  function moveTo(event: PointerEvent) {
    const rect = boxRef.current!.getBoundingClientRect();
    onChange(
      clamp(
        100 *
          (isTurned() ? (event.clientY - rect.top) / rect.height : (event.clientX - rect.left) / rect.width),
      ),
    );
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !event.isPrimary) return;
    dragging.current = true;
    // Палець ще може виявитися гортанням сторінки: чекаємо на рух убік або відпускання.
    if (event.pointerType === "touch") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    moveTo(event);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!isTurned() || (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return;
    // Повернутий повзунок: «вниз» має вести ручку вниз, а не навпаки.
    event.preventDefault();
    onChange(clamp(value + (event.key === "ArrowDown" ? 1 : -1)));
  }

  const image = "pointer-events-none object-cover object-top";

  return (
    <div
      ref={boxRef}
      // Мітки й ручка лежать на картинках, тож однакові в обох темах.
      data-theme="light"
      onPointerDown={onPointerDown}
      onPointerMove={(event) => dragging.current && moveTo(event)}
      onPointerUp={(event) => {
        if (dragging.current) moveTo(event);
        dragging.current = false;
      }}
      onPointerCancel={() => (dragging.current = false)}
      className="comparison relative w-full cursor-ew-resize overflow-hidden bg-surface select-none"
      style={{ aspectRatio: `${width} / ${height}`, "--split": `${value}%` } as CSSProperties}
    >
      <Image src={after.src} alt={after.alt} fill sizes={sizes} draggable={false} className={image} />
      <span aria-hidden="true" className={`${label} right-3`}>
        {afterLabel}
      </span>

      <div className="comparison-before absolute inset-0">
        <Image src={before.src} alt={before.alt} fill sizes={sizes} draggable={false} className={image} />
        <span aria-hidden="true" className={`${label} left-3`}>
          {beforeLabel}
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        onKeyDown={onKeyDown}
        aria-label={text.sliderLabel(beforeLabel, afterLabel)}
        aria-valuetext={text.sliderValue(beforeLabel, afterLabel, value)}
        className="peer pointer-events-none absolute inset-0 size-full opacity-0"
      />
      <span
        aria-hidden="true"
        className="comparison-handle absolute inset-y-0 w-1 -translate-x-1/2 bg-surface"
      />
      <span
        aria-hidden="true"
        className="comparison-handle absolute top-1/2 flex size-11 -translate-1/2 items-center justify-center rounded-control bg-surface text-ink shadow-md outline-accent peer-focus-visible:outline-3 peer-focus-visible:-outline-offset-3 md:size-13"
      >
        {[chevronLeft, chevronRight].map((icon) => (
          <svg key={icon.src} viewBox="0 0 20 20" className="-mx-0.5 size-5">
            <use href={`${icon.src}#icon`} />
          </svg>
        ))}
      </span>
    </div>
  );
}

/** Повзунок «було → стало» з кнопкою «На весь екран». Там той самий повзунок: положення ручки спільне. */
export function BeforeAfter(props: BeforeAfterProps) {
  const [value, setValue] = useState(50);
  const text = useText("work").beforeAfter;
  const { beforeLabel, afterLabel } = labels(text, props.beforeLabel, props.afterLabel);
  const { width, height } = props;

  return (
    <FullscreenView
      ratio={width / height}
      label={text.fullscreenLabel(beforeLabel, afterLabel)}
      content={<Comparison {...props} sizes={fullscreenSizes} value={value} onChange={setValue} />}
    >
      {/* Рамка поза світлим острівцем повзунка: у темній темі вона світла. */}
      <div className="overflow-hidden rounded-field border border-ink-muted/40">
        <Comparison {...props} value={value} onChange={setValue} />
      </div>
    </FullscreenView>
  );
}
