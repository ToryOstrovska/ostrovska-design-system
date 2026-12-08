import type { ReactNode } from "react";
import { pageContainer, pageGutters, sectionSpacing } from "./layout";

const tones = {
  canvas: "bg-canvas",
  surface: "bg-surface",
  /** `canvas` з крапками (hero): утиліта `bg-dots` з app/globals.css. */
  dots: "bg-dots",
  /** Без свого фону (contact): видно крапки обгортки сторінки, спільні з футером. */
  transparent: "",
} as const;

export interface SectionProps {
  id: string;
  /** id заголовка секції для `aria-labelledby`. */
  labelledBy: string;
  /** Фон смуги на всю ширину екрана: `canvas` (як сторінка), `surface`, `dots` (`canvas` з крапками) або `transparent` (фон обгортки). */
  tone?: keyof typeof tones;
  /** Класи на внутрішній контейнер 1296 px (розкладка вмісту секції). */
  className?: string;
  /** Декоративний шар на всю ширину секції (зірочки тощо), під вмістом. Сам він має бути `aria-hidden`. */
  decor?: ReactNode;
  children: ReactNode;
}

/**
 * Обгортка секції головної: фон на всю ширину екрана, бічні поля й відступи зверху і знизу,
 * а вміст — у контейнері `max-w-page` по центру. `scroll-mt-19 md:scroll-mt-20` — відступ на висоту
 * закріпленої шапки (76 / 80), щоб перехід за якорем не ховав заголовок секції під нею.
 */
export function Section({ id, labelledBy, tone = "canvas", className, decor, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${decor ? "relative" : ""} scroll-mt-19 md:scroll-mt-20 ${tones[tone]} ${pageGutters} ${sectionSpacing}`}
    >
      {decor}
      <div className={[pageContainer, decor ? "relative" : "", className].filter(Boolean).join(" ")}>{children}</div>
    </section>
  );
}

/** Заголовок змістової секції (services, about, process, contact): рукописний Caveat 48. */
export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="font-hand text-display font-bold text-ink">
      {children}
    </h2>
  );
}
