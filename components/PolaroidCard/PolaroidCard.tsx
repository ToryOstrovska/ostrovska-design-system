"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { useText } from "@/i18n/client";
import flipIcon from "@/assets/icon-flip.svg";

export interface PolaroidCardProps {
  /** Фото на лицьовому боці (статичний імпорт з `src/assets/`). */
  photo: StaticImageData;
  /** Опис фото для скрінрідера. */
  photoAlt: string;
  /** Рукописний підпис під фото, наприклад «це я :)». */
  caption: string;
  /** Стікер на зворотному боці (PNG з прозорим фоном). */
  sticker: StaticImageData;
  /** Опис стікера для скрінрідера. */
  stickerAlt: string;
  /** Підпис на зворотному боці. Без нього рядок лишається порожнім. */
  backCaption?: string;
  /** Атрибут `sizes` для обох картинок: ширина картки мінус поля. */
  sizes?: string;
  /** Завантажити одразу обидва боки картки на першому екрані; якщо починаємо зі стікера, він має пріоритет. Без `defaultFlipped` — лише фото. */
  preload?: boolean;
  /** Звідки почати: `false` — фото, `true` — стікер. */
  defaultFlipped?: boolean;
  /**
   * Картка сама перевертається кожні стільки мілісекунд, завжди в один бік, доки її не натиснуть. Лише на головній
   * (docs/motion.md, «Автозміна поляроїда»). Без пропа — лише кліком.
   */
  autoFlipMs?: number;
  /** Ширина картки й відступи ззовні, наприклад `w-67`. Висоту задають пропорції фото. */
  className?: string;
}

const face =
  "col-start-1 row-start-1 flex flex-col gap-2 border border-line bg-surface p-3 backface-hidden @3xs:gap-3 @3xs:p-4";

/** Картки, автозміну яких людина вже спинила: памʼятаємо до перезавантаження сторінки, навіть якщо картку розмонтовано. */
const stopped = new Set<string>();

/**
 * Картка-поляроїд, що перевертається: на лицьовому боці фото, на зворотному — стікер.
 * Уся картка — одна кнопка з `aria-pressed` (натиснута = видно стікер). Її назва починається з видимого підпису:
 * «це я :) — перевернути фото» (WCAG 2.5.3, голосове керування);
 * круглий значок у куті — лише підказка. Опис видимого боку скрінрідер чує через `aria-describedby`,
 * бо вміст кнопки з `aria-label` він не читає. Поворот анімований лише без `prefers-reduced-motion`.
 * З `autoFlipMs` картка перевертається сама; чекає під мишкою, у фокусі, поза екраном і в прихованій вкладці,
 * а клік спиняє її до перезавантаження сторінки. Оголошень немає: у фокусі картка не міняється.
 * Картка завжди світла (`data-theme="light"`), і в темній темі теж; контур фокусу — з теми сторінки.
 */
export function PolaroidCard({
  photo,
  photoAlt,
  caption,
  sticker,
  stickerAlt,
  backCaption,
  sizes = "268px",
  preload = false,
  defaultFlipped = false,
  autoFlipMs,
  className,
}: PolaroidCardProps) {
  const text = useText("common").polaroid;
  /** Скільки пів обертів зроблено (непарне — видно стікер) і чи останній зробила сама картка. */
  const [{ turns, auto }, setTurn] = useState({ turns: defaultFlipped ? 1 : 0, auto: false });
  const flipped = turns % 2 === 1;
  const descriptionId = useId();
  const cardRef = useRef<HTMLButtonElement>(null);
  const cardKey = photo.src;
  /** Спиняє автозміну одразу, не чекаючи на новий рендер. */
  const stopRef = useRef<(() => void) | null>(null);
  // Зворотний бік без свого підпису лишає назву сталою: стан каже aria-pressed.
  const visibleCaption = (flipped && backCaption) || caption;

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !autoFlipMs || stopped.has(cardKey)) return;

    const controller = new AbortController();
    const { signal } = controller;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    let onScreen = false;
    // На дотикових екранах :hover «прилипає» після дотику, тож зважаємо лише на справжню мишку.
    let hovered = window.matchMedia("(hover: hover)").matches && card.matches(":hover");
    let focused = card === document.activeElement;

    /** Відлік щоразу починається заново: і після повороту, і коли картка знову вільна. */
    const restart = () => {
      window.clearTimeout(timer);
      if (signal.aborted || reduced.matches || document.hidden || !onScreen || hovered || focused) return;
      timer = window.setTimeout(() => {
        // Інший бік ще вантажиться — порожнього не показуємо, чекаємо ще раз.
        const ready = [...card.querySelectorAll("img")].every((image) => image.complete);
        if (ready) setTurn(({ turns }) => ({ turns: turns + 1, auto: true }));
        restart();
      }, autoFlipMs);
    };

    const observer = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      restart();
    });
    observer.observe(card);

    const hover = (value: boolean) => (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      hovered = value;
      restart();
    };
    const focus = (value: boolean) => () => {
      focused = value;
      restart();
    };
    card.addEventListener("pointerenter", hover(true), { signal });
    card.addEventListener("pointerleave", hover(false), { signal });
    card.addEventListener("focus", focus(true), { signal });
    card.addEventListener("blur", focus(false), { signal });
    document.addEventListener("visibilitychange", restart, { signal });
    reduced.addEventListener("change", restart, { signal });

    const stop = () => {
      controller.abort();
      observer.disconnect();
      window.clearTimeout(timer);
    };
    stopRef.current = stop;
    return stop;
  }, [autoFlipMs, cardKey]);

  function flip() {
    if (autoFlipMs) {
      stopped.add(cardKey);
      stopRef.current?.();
    }
    setTurn(({ turns }) => ({ turns: turns + 1, auto: false }));
  }

  return (
    <div className={["@container relative rotate-4", className].filter(Boolean).join(" ")}>
      <button
        ref={cardRef}
        type="button"
        aria-label={text.flip(visibleCaption)}
        aria-pressed={flipped}
        aria-describedby={descriptionId}
        onClick={flip}
        className="group relative block w-full cursor-pointer text-left perspective-distant transition-press focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {/* Усередині кнопки — лише span: figure й div у <button> заборонені.
            Обидва боки в одній клітинці сітки: картка завжди заввишки з більший бік. */}
        <span
          data-theme="light"
          className={`grid transform-3d motion-safe:transition-transform motion-safe:ease-in-out ${
            auto ? "motion-safe:flip-duration-auto" : "motion-safe:flip-duration"
          } ${flipped ? "rotate-y-180" : "rotate-y-0"}`}
          // З автозміною кут лише росте, тож картка завжди крутиться в один бік.
          style={autoFlipMs ? { transform: `rotateY(${turns * 180}deg)` } : undefined}
        >
          <span aria-hidden={flipped || undefined} className={face}>
            <span className="relative block aspect-portrait w-full overflow-hidden bg-canvas">
              <Image
                src={photo}
                alt={photoAlt}
                fill
                sizes={sizes}
                // У Next 16 `priority` замінено на `preload`. Фото — і тоді, коли воно на звороті: Chrome однаково вважає його
                // найбільшою картинкою екрана (LCP), тож пізніше завантаження погіршило б замір.
                preload={preload}
                placeholder="blur"
                className="object-cover"
              />
            </span>
            <span className="block h-7 pr-8 font-hand text-hand text-ink">{caption}</span>
          </span>

          <span aria-hidden={!flipped || undefined} className={`${face} rotate-y-180`}>
            <span className="relative block aspect-portrait w-full">
              <Image
                src={sticker}
                alt={stickerAlt}
                fill
                sizes={sizes}
                // Починаємо зі стікера — він має пріоритет над фото.
                preload={preload && defaultFlipped}
                fetchPriority={preload && defaultFlipped ? "high" : undefined}
                className="object-contain"
              />
            </span>
            <span className="block h-7 pr-8 font-hand text-hand text-ink">{backCaption}</span>
          </span>
        </span>

        {/* Значок-підказка поверх обох боків, у рядку підпису праворуч. */}
        <span
          aria-hidden="true"
          data-theme="light"
          className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-end p-3 @3xs:p-4"
        >
          <span className="flex h-7 items-center">
            <span className="flex size-6 items-center justify-center rounded-control text-ink-muted transition-fade group-hover:bg-ink/5 group-hover:text-ink">
              <svg viewBox="0 0 20 20" width="20" height="20" className="size-5">
                <use href={`${flipIcon.src}#icon`} />
              </svg>
            </span>
          </span>
        </span>
      </button>
      <span id={descriptionId} hidden>
        {flipped ? stickerAlt : photoAlt}
      </span>
    </div>
  );
}
