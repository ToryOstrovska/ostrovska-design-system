import Image from "next/image";
import type { ReactNode } from "react";
import { typeset } from "@/lib/typography";
import { CaseCaption, type SizedImage } from "./CaseBlocks";
import "./CaseScheme.css";

export interface SchemeItem {
  image?: SizedImage;
  /** Від руки на нижньому полі фотокартки: «холодна». */
  handLabel?: string;
  label?: string;
  note?: string;
  /** Пояснення лише до 768 px: «2 дзвінки». */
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
  /** Місце під кнопку «Дивитися анімацію»: праворуч від підпису, до 768 px — під ним. Поки порожнє. */
  action?: ReactNode;
  tint: string;
}

/** Малюнок — декор: зміст уже є в підписах, тож alt порожній. */
const Drawing = ({ image, className = "" }: { image: SizedImage; className?: string }) => (
  <Image {...image} alt="" sizes="400px" className={`h-auto max-w-full object-contain object-left ${className}`} />
);

const Rope = ({ className }: { className: string }) => (
  <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" className={`scheme-rope absolute inset-x-0 w-full text-ink-muted ${className}`}>
    <path d="M0 1Q50 9 100 1" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
  </svg>
);

function Item({ image, handLabel, label, note, phoneNote, rope }: SchemeItem & { rope?: boolean }) {
  return (
    <li className="relative flex items-center gap-4 md:flex-1 md:flex-col md:gap-3 md:text-center">
      {rope && <Rope className="md:hidden" />}
      {image && (
        <div className="relative flex w-28 shrink-0 justify-center md:w-auto">
          <Drawing image={image} />
          {handLabel && (
            // Фотокартка біла в обох темах, тож і напис на ній завжди темний.
            <p data-theme="light" className="scheme-hand absolute inset-x-0 flex items-center justify-center font-hand text-hand text-ink">
              {handLabel}
            </p>
          )}
        </div>
      )}
      <div className="min-w-0 text-body text-balance">
        {label && <p className="font-semibold">{typeset(label)}</p>}
        {note && <p className={`whitespace-pre-line ${label ? "text-ink-muted" : ""}`}>{typeset(note)}</p>}
        {phoneNote && <p className="text-ink-muted md:hidden">{typeset(phoneNote)}</p>}
      </div>
    </li>
  );
}

/**
 * Схема-метафора: кроки з номером, текстом і малюнками. Кроки без ряду малюнків з `md` стоять по два,
 * із малюнками — на цілий ряд; до `md` усе стовпчиком, малюнок ліворуч від підпису. Усі підписи — справжній текст.
 */
export function CaseScheme({ steps, panelTitle, panelItems = [], caption, phoneCaption, action, tint }: CaseSchemeProps) {
  return (
    <figure className="flex flex-col gap-3">
      <div className={`flex flex-col gap-8 rounded-field p-4 text-ink md:p-8 ${tint}`}>
        <ol role="list" className="grid gap-8 md:grid-cols-2 md:gap-x-6">
          {steps.map(({ title, text, image, items = [], rope }, index) => (
            <li key={index} className={`flex min-w-0 flex-col gap-4 ${items.length > 0 ? "md:col-span-2" : ""}`}>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-control bg-ink text-body font-semibold text-canvas">
                    {index + 1}
                  </span>
                  <h3 className="min-w-0 text-body font-semibold text-balance wrap-break-word md:text-lead">{typeset(title)}</h3>
                </div>
                {text && <p className="text-body text-pretty whitespace-pre-line text-ink-muted">{typeset(text)}</p>}
              </div>

              {image && (
                <div className={`flex items-end md:order-first ${items.length > 0 ? "" : "md:h-42"}`}>
                  <Drawing image={image} className="max-h-42" />
                </div>
              )}

              {items.length > 0 && (
                <div className="relative">
                  {rope && <Rope className="hidden md:block" />}
                  <ul role="list" className="relative flex flex-col gap-4 md:flex-row md:gap-6">
                    {items.map((item, itemIndex) => (
                      <Item key={itemIndex} {...item} rope={rope} />
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ol>

        {(panelTitle || panelItems.length > 0) && (
          <div className="flex flex-col gap-4 rounded-field bg-surface p-4 md:p-6">
            {panelTitle && <p className="text-body font-semibold text-balance md:text-lead">{typeset(panelTitle)}</p>}
            {panelItems.length > 0 && (
              <dl className="flex flex-col gap-4 text-body md:flex-row md:gap-6">
                {panelItems.map(({ title, text }, index) => (
                  <div key={index} className="min-w-0 md:flex-1">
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
        <figcaption className="flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
          <CaseCaption caption={caption} phoneCaption={phoneCaption} />
          {action}
        </figcaption>
      )}
    </figure>
  );
}
