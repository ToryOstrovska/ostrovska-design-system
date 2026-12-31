import Image from "next/image";
import type { ReactNode } from "react";
import { typeset } from "@/lib/typography";
import { CaseCaption, type SizedImage } from "./CaseBlocks";
import "./CaseScheme.css";

export interface SchemeItem {
  image?: SizedImage;
  /** Опис малюнка, коли в ньому є те, чого немає в підписах: «полуничний і лимонний кекс». */
  alt?: string;
  /** Від руки на нижньому полі фотокартки: «холодна». */
  handLabel?: string;
  label?: string;
  note?: string;
  /** Пояснення до 768 px: «2 дзвінки». На ширших екранах це видно з малюнка, а текст чує скрінрідер. */
  phoneNote?: string;
}

export interface CaseSchemeProps {
  steps: {
    title: string;
    text?: string;
    image?: SizedImage;
    /** Малюнки з підписами: крок тоді на цілий ряд. */
    items?: SchemeItem[];
    /** Мотузка за малюнками. */
    rope?: boolean;
  }[];
  /** Світла панель під кроками. */
  panelTitle?: string;
  panelItems?: { title: string; text: string }[];
  caption?: string;
  phoneCaption?: string;
  /** Місце під кнопку «Дивитися анімацію»: праворуч від підпису, у вузькому блоці — під ним. Поки порожнє. */
  action?: ReactNode;
  tint: string;
}

/** Малюнок зазвичай декор: зміст уже є в підписах, тож alt порожній. */
const Drawing = ({ image, alt = "", className = "" }: { image: SizedImage; alt?: string; className?: string }) => (
  <Image {...image} alt={alt} sizes="400px" className={`h-auto max-w-full object-contain object-left ${className}`} />
);

const Rope = ({ className }: { className: string }) => (
  <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" className={`scheme-rope absolute inset-x-0 w-full text-ink-muted ${className}`}>
    <path d="M0 1Q50 9 100 1" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
  </svg>
);

/** Число не відриваємо від слова після нього: «14 лютого». */
const keepNumbers = (text: string) => text.replace(/(\d) (?=\p{L})/gu, "$1\u00a0");

/** Малюнок із підписом. `compact` — підпис під малюнком і у вузькому блоці, інакше там він праворуч. */
function Item({ image, alt, handLabel, label, note, phoneNote, rope, compact }: SchemeItem & { rope?: boolean; compact: boolean }) {
  return (
    <li
      className={`relative flex items-center @lg:flex-1 @lg:flex-col @lg:gap-3 @lg:text-center ${
        compact ? "min-w-0 flex-1 flex-col gap-2 text-center" : "gap-4"
      }`}
    >
      {rope && <Rope className="@lg:hidden" />}
      {image && (
        <div className={`relative flex shrink-0 justify-center @lg:w-auto ${compact ? "" : "w-28"}`}>
          <Drawing image={image} alt={alt} />
          {handLabel && (
            // Фотокартка біла в обох темах, тож і напис на ній завжди темний.
            <p data-theme="light" className="scheme-hand absolute inset-x-0 flex items-center justify-center font-hand text-hand text-ink">
              {handLabel}
            </p>
          )}
        </div>
      )}
      {/* w-min: у вузькому ряду кожен підпис переноситься однаково, «Klaviyo ·» і «cold» під ним. */}
      <div className={`min-w-0 text-balance @lg:w-auto @lg:text-body ${compact ? "w-min text-small" : "text-body"}`}>
        {label && <p className="font-semibold">{compact ? label.replaceAll(" · ", "\u00a0· ") : typeset(label)}</p>}
        {note && <p className={`whitespace-pre-line ${label ? "text-ink-muted" : ""}`}>{typeset(keepNumbers(note))}</p>}
        {phoneNote && <p className="text-ink-muted md:sr-only">{typeset(phoneNote)}</p>}
      </div>
    </li>
  );
}

/** До трьох малюнків лише з назвою, як-от папки: вміщуються в ряд навіть на телефоні. */
const isCompact = (items: SchemeItem[]) =>
  items.length <= 3 && items.every(({ label, handLabel, note, phoneNote }) => label && !handLabel && !note && !phoneNote);

/**
 * Схема-метафора: кроки з номером, текстом і малюнками. Розкладка — за шириною самого блока (container query), не екрана.
 * Від 512 px (`@lg`) кроки без ряду малюнків стоять по два, із малюнками — на цілий ряд; вужче — один під одним,
 * малюнок ліворуч від підпису (`isCompact` — три в ряд). Усі підписи — справжній текст.
 */
export function CaseScheme({ steps, panelTitle, panelItems = [], caption, phoneCaption, action, tint }: CaseSchemeProps) {
  return (
    <figure className="@container flex flex-col gap-3">
      <div className={`flex flex-col gap-8 rounded-field p-4 text-ink @lg:p-6 @xl:p-8 ${tint}`}>
        <ol role="list" className="grid gap-8 @lg:grid-cols-2 @lg:gap-x-6">
          {steps.map(({ title, text, image, items = [], rope }, index) => (
            <li key={index} className={`flex min-w-0 flex-col gap-4 ${items.length > 0 ? "@lg:col-span-2" : ""}`}>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-control bg-ink text-body font-semibold text-canvas">
                    {index + 1}
                  </span>
                  <h3 className="min-w-0 text-body font-semibold text-balance wrap-break-word @xl:text-lead">{typeset(title)}</h3>
                </div>
                {text && <p className="text-body text-pretty whitespace-pre-line text-ink-muted">{typeset(text)}</p>}
              </div>

              {image && (
                <div className={`flex items-end @lg:order-first ${items.length > 0 ? "" : "@lg:h-42"}`}>
                  <Drawing image={image} className="max-h-42" />
                </div>
              )}

              {items.length > 0 && (
                <div className="relative">
                  {rope && <Rope className="hidden @lg:block" />}
                  <ul
                    role="list"
                    className={`relative flex @lg:flex-row @lg:gap-4 @xl:gap-6 ${isCompact(items) ? "gap-2" : "flex-col gap-4"}`}
                  >
                    {items.map((item, itemIndex) => (
                      <Item key={itemIndex} {...item} rope={rope} compact={isCompact(items)} />
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ol>

        {(panelTitle || panelItems.length > 0) && (
          <div className="flex flex-col gap-4 rounded-field bg-surface p-4 @xl:p-6">
            {panelTitle && <p className="text-body font-semibold text-balance @xl:text-lead">{typeset(panelTitle)}</p>}
            {panelItems.length > 0 && (
              <dl className="flex flex-col gap-4 text-body @lg:flex-row @xl:gap-6">
                {panelItems.map(({ title, text }, index) => (
                  <div key={index} className="min-w-0 @lg:flex-1">
                    <dt className="font-semibold">{typeset(title)}</dt>
                    <dd className="whitespace-pre-line text-ink-muted">{typeset(text)}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}
      </div>

      {(caption || phoneCaption || action) && (
        <figcaption className="flex flex-col items-start gap-3 @lg:flex-row @lg:items-center @lg:justify-between @lg:gap-6">
          <CaseCaption caption={caption} phoneCaption={phoneCaption} />
          {action}
        </figcaption>
      )}
    </figure>
  );
}
