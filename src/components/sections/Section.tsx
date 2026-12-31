import type { ReactNode } from "react";
import { pageContainer, pageGutters, sectionSpacing } from "./layout";
import { StarLayer } from "./StarLayer";

const tones = {
  /** Без власного фону: його дає спільна обгортка кількох секцій (/about), щоб клітинка йшла без стиків. */
  none: "",
  canvas: "bg-canvas",
  surface: "bg-surface",
  /** Пісочна смуга «Відгуки» на головній: між білою process і клітинкою contact. */
  cabinet: "bg-cabinet",
  /** `canvas` у клітинку для першого екрана (hero): `bg-grid`, що починається ще під шапкою (`under-header`), app/globals.css. */
  grid: "bg-grid under-header",
  /** Клітинка посеред сторінки («Чим я працюю» на головній): не під шапкою й не біля футера. */
  "grid-middle": "bg-grid",
  /** Те саме для останньої секції (contact, about-cta): клітинка переходить у верх футера без стику. */
  "grid-end": "bg-grid-end",
} as const;

export interface SectionProps {
  id: string;
  /** id заголовка секції для `aria-labelledby`. */
  labelledBy: string;
  /** Фон смуги на всю ширину екрана: `none` (фон дає обгортка), `canvas` (як сторінка, під довгим текстом), `surface`, `cabinet` («Відгуки» на головній), `grid` (перший екран), `grid-middle` (посеред сторінки) або `grid-end` (остання секція перед футером). */
  tone?: keyof typeof tones;
  /** Класи на внутрішній контейнер 1296 px (розкладка вмісту секції). */
  className?: string;
  /** Декоративний шар на всю ширину секції (зірочки тощо), під вмістом. Сам він має бути `aria-hidden`. */
  decor?: ReactNode;
  /**
   * Піксельні зірочки (класи для `StarLayer`), відлік від країв контейнера, а не екрана: відʼємні відступи
   * ставлять їх на поля. Правило — docs/layout.md, «Зірочки»: ніколи на тексті, кнопці чи фото.
   */
  stars?: string[];
  children: ReactNode;
}

/**
 * Обгортка секції сторінки (головна, /about): фон на всю ширину екрана, бічні поля й відступи зверху і знизу,
 * а вміст — у контейнері `max-w-page` по центру. Відступ на висоту закріпленої
 * шапки (76 / 80) при переході за якорем дає `scroll-padding-top` на `<html>` (app/globals.css).
 */
export function Section({ id, labelledBy, tone = "canvas", className, decor, stars, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${decor ? "relative" : ""} ${tones[tone]} ${pageGutters} ${sectionSpacing}`}
    >
      {decor}
      <div className={[pageContainer, decor || stars ? "relative" : "", className].filter(Boolean).join(" ")}>
        {stars && <StarLayer items={stars} />}
        {children}
      </div>
    </section>
  );
}

/**
 * Заголовок змістової секції (services, process, tools, about, contact, секції /about): рукописний Caveat 48.
 * `headingLevel={1}` — для заголовка сторінки (/about), вигляд той самий; він виходить разом із першим екраном,
 * решта — при гортанні (`MotionMain`).
 */
export function SectionHeading({
  id,
  headingLevel = 2,
  children,
}: {
  id: string;
  headingLevel?: 1 | 2;
  children: ReactNode;
}) {
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <Heading
      id={id}
      {...(headingLevel === 1 ? { "data-enter": "title" } : { "data-reveal": "title" })}
      className="font-hand text-display font-bold text-balance text-ink"
    >
      {children}
    </Heading>
  );
}
