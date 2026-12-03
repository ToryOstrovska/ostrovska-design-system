import type { ReactNode } from "react";
import { pageContainer, pageGutters, sectionSpacing } from "./layout";

const tones = {
  canvas: "bg-canvas",
  surface: "bg-surface",
} as const;

export interface SectionProps {
  id: string;
  /** id заголовка секції для `aria-labelledby`. */
  labelledBy: string;
  /** Фон смуги на всю ширину екрана: `canvas` (як сторінка) або `surface`. */
  tone?: keyof typeof tones;
  /** Класи на внутрішній контейнер 1296 px (розкладка вмісту секції). */
  className?: string;
  children: ReactNode;
}

/**
 * Обгортка секції головної: фон на всю ширину екрана, бічні поля й відступи зверху і знизу,
 * а вміст — у контейнері `max-w-page` по центру.
 */
export function Section({ id, labelledBy, tone = "canvas", className, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} ${pageGutters} ${sectionSpacing}`}>
      <div className={[pageContainer, className].filter(Boolean).join(" ")}>{children}</div>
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
