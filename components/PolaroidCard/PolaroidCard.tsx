"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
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
  /** Завантажити фото одразу (картка на першому екрані). */
  preload?: boolean;
  /** Звідки почати: `false` — фото, `true` — стікер. */
  defaultFlipped?: boolean;
  /** Ширина картки й відступи ззовні, наприклад `w-67`. Висоту задають пропорції фото. */
  className?: string;
}

const face =
  "col-start-1 row-start-1 flex flex-col gap-2 border border-line bg-surface p-3 backface-hidden @3xs:gap-3 @3xs:p-4";

/**
 * Картка-поляроїд, що перевертається: на лицьовому боці фото, на зворотному — стікер.
 * Перевертає кнопка зі значком у правому нижньому куті (одна на обидва боки, тож фокус
 * не губиться). Поворот анімований лише без `prefers-reduced-motion`; інакше боки
 * просто міняються. Невидимий бік схований від скрінрідера (`aria-hidden`).
 * Підпис кнопки каже, що буде після натискання («Показати маскота» / «Показати фото»),
 * тому `aria-pressed` немає. Картка завжди світла (`data-theme="light"`), і в темній темі теж.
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
  className,
}: PolaroidCardProps) {
  const [flipped, setFlipped] = useState(defaultFlipped);

  return (
    // data-theme="light": картка лишається світлою й у темній темі, як справжній поляроїд (макет).
    <div
      data-theme="light"
      className={["@container relative rotate-4 perspective-distant", className].filter(Boolean).join(" ")}
    >
      {/* Обидва боки в одній клітинці сітки: картка завжди заввишки з більший бік. */}
      <div
        className={`grid transform-3d motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-in-out ${
          flipped ? "rotate-y-180" : "rotate-y-0"
        }`}
      >
        <figure aria-hidden={flipped || undefined} className={face}>
          <div className="relative aspect-portrait w-full overflow-hidden bg-canvas">
            <Image
              src={photo}
              alt={photoAlt}
              fill
              sizes={sizes}
              // У Next 16 `priority` замінено на `preload`.
              preload={preload}
              placeholder="blur"
              className="object-cover"
            />
          </div>
          <figcaption className="h-7 pr-8 font-hand text-hand text-ink">{caption}</figcaption>
        </figure>

        <figure aria-hidden={!flipped || undefined} className={`${face} rotate-y-180`}>
          <div className="relative aspect-portrait w-full">
            <Image src={sticker} alt={stickerAlt} fill sizes={sizes} className="object-contain" />
          </div>
          {backCaption ? (
            <figcaption className="h-7 pr-8 font-hand text-hand text-ink">{backCaption}</figcaption>
          ) : (
            <div className="h-7" />
          )}
        </figure>
      </div>

      {/* Рядок підпису поверх обох боків: кнопка стоїть у ньому праворуч, по центру висоти. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-end p-3 @3xs:p-4">
        <div className="flex h-7 items-center">
          <button
            type="button"
            aria-label={flipped ? "Показати фото" : "Показати маскота"}
            onClick={() => setFlipped((value) => !value)}
            className="pointer-events-auto flex size-6 items-center justify-center rounded-control text-ink-muted hover:bg-ink/5 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className="size-5">
              <use href={`${flipIcon.src}#icon`} />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
