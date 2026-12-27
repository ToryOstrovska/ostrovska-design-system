"use client";

import { useId, useState } from "react";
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
 * Уся картка — одна кнопка з `aria-pressed` (натиснута = видно стікер). Її назва починається з видимого підпису:
 * «це я :) — перевернути фото» (WCAG 2.5.3, голосове керування);
 * круглий значок у куті — лише підказка. Опис видимого боку скрінрідер чує через `aria-describedby`,
 * бо вміст кнопки з `aria-label` він не читає. Поворот анімований лише без `prefers-reduced-motion`.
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
  className,
}: PolaroidCardProps) {
  const text = useText("common").polaroid;
  const [flipped, setFlipped] = useState(defaultFlipped);
  const descriptionId = useId();
  // Зворотний бік без свого підпису лишає назву сталою: стан каже aria-pressed.
  const visibleCaption = (flipped && backCaption) || caption;

  return (
    <div className={["@container relative rotate-4", className].filter(Boolean).join(" ")}>
      <button
        type="button"
        aria-label={text.flip(visibleCaption)}
        aria-pressed={flipped}
        aria-describedby={descriptionId}
        onClick={() => setFlipped((value) => !value)}
        className="group relative block w-full cursor-pointer text-left perspective-distant transition-press focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {/* Усередині кнопки — лише span: figure й div у <button> заборонені.
            Обидва боки в одній клітинці сітки: картка завжди заввишки з більший бік. */}
        <span
          data-theme="light"
          className={`grid transform-3d motion-safe:transition-transform motion-safe:flip-duration motion-safe:ease-in-out ${
            flipped ? "rotate-y-180" : "rotate-y-0"
          }`}
        >
          <span aria-hidden={flipped || undefined} className={face}>
            <span className="relative block aspect-portrait w-full overflow-hidden bg-canvas">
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
            </span>
            <span className="block h-7 pr-8 font-hand text-hand text-ink">{caption}</span>
          </span>

          <span aria-hidden={!flipped || undefined} className={`${face} rotate-y-180`}>
            <span className="relative block aspect-portrait w-full">
              <Image src={sticker} alt={stickerAlt} fill sizes={sizes} className="object-contain" />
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
